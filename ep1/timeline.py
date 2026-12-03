"""Lay the voice lines out in time, add synthesized SFX, write timeline.json
(scene/line timing + mouth-open envelopes for lip sync) and the mixed audio."""
import json, os, subprocess
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 44100
ENV_HZ = 30

# per-scene lead-in before first line and hold after last line (seconds)
SCENE_PAD = {
    1: (0.3, 1.6),   # spit take after "Hah?!"
    2: (0.5, 0.6),
    3: (0.6, 0.9),
    4: (0.3, 0.6),
    5: (0.3, 0.9),
    6: (0.3, 1.0),
    7: (0.3, 1.0),
    8: (0.6, 1.8),   # cliffhanger hangs
    9: (0.3, 0.8),
    10: (0.4, 2.2),
}
GAP = 0.3

def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1",
                          "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()

def envelope(x):
    hop = SR // ENV_HZ
    n = len(x) // hop + 1
    e = np.array([np.sqrt(np.mean(x[i*hop:(i+1)*hop]**2)) if len(x[i*hop:(i+1)*hop]) else 0 for i in range(n)])
    e = e / (np.percentile(e, 95) + 1e-9)
    return [round(float(min(1, v)), 2) for v in e]

def trim(x, thr=0.01):
    idx = np.where(np.abs(x) > thr)[0]
    if not len(idx):
        return x
    a = max(0, idx[0] - int(0.03*SR)); b = min(len(x), idx[-1] + int(0.08*SR))
    return x[a:b]

# ---------- synthesized sound effects ----------
rng = np.random.default_rng(7)
def sfx_spit():
    n = int(0.55*SR); t = np.arange(n)/SR
    noise = rng.standard_normal(n)
    # crude band-pass: differentiate then smooth
    hp = np.diff(noise, prepend=0)
    k = np.ones(6)/6; bp = np.convolve(hp, k, "same")
    env = np.exp(-t*7) * np.minimum(1, t*200)
    burst = bp*env*0.9
    pf = np.sin(2*np.pi*120*t)*np.exp(-t*30)*0.4   # lip "p"
    return (burst + pf).astype(np.float32)

def sfx_whoosh():
    n = int(0.45*SR); t = np.arange(n)/SR
    noise = rng.standard_normal(n)
    k = np.ones(25)/25; lp = np.convolve(noise, k, "same")
    env = np.sin(np.pi*t/t[-1])**2
    return (lp*env*1.6).astype(np.float32)

def sfx_click():
    n = int(0.25*SR); t = np.arange(n)/SR
    return (np.sin(2*np.pi*1800*t)*np.exp(-t*60)*0.5 + np.sin(2*np.pi*900*t)*np.exp(-t*40)*0.3).astype(np.float32)

def sfx_sting():
    n = int(2.2*SR); t = np.arange(n)/SR
    out = np.zeros(n)
    for f in (110, 130.8, 155.6, 220):   # minor-ish stab
        out += np.sin(2*np.pi*f*t) + 0.3*np.sin(2*np.pi*2*f*t)
    env = np.minimum(1, t*80) * np.exp(-t*1.4)
    boom = np.sin(2*np.pi*55*t)*np.exp(-t*3)*1.2
    return ((out*0.12 + boom*0.4)*env).astype(np.float32)

def sfx_ding():
    n = int(1.0*SR); t = np.arange(n)/SR
    return ((np.sin(2*np.pi*1318*t) + 0.5*np.sin(2*np.pi*1975*t))*np.exp(-t*5)*0.25).astype(np.float32)

def sfx_pop():
    n = int(0.12*SR); t = np.arange(n)/SR
    f = 600 + 900*t/t[-1]
    return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*35)*0.35).astype(np.float32)

SFX = {"spit": sfx_spit, "whoosh": sfx_whoosh, "click": sfx_click, "sting": sfx_sting,
       "ding": sfx_ding, "pop": sfx_pop}

def main():
    script = json.load(open(os.path.join(HERE, "script.json")))
    lines = script["lines"]
    t = 0.0
    scenes, out_lines = [], []
    audio = {}
    for sc in sorted({l["scene"] for l in lines}):
        pre, post = SCENE_PAD[sc]
        start = t
        t += pre
        first = True
        for l in [l for l in lines if l["scene"] == sc]:
            x = trim(load(os.path.join(HERE, "audio", "lines", l["id"] + ".mp3")))
            if not first:
                t += l.get("gap_before", GAP)
            first = False
            dur = len(x)/SR
            out_lines.append({"id": l["id"], "who": l["who"], "text": l["text"], "sub": l.get("sub", l["text"]), "scene": sc,
                              "start": round(t, 3), "dur": round(dur, 3), "env": envelope(x)})
            audio[l["id"]] = (t, x)
            t += dur
        t += post
        scenes.append({"n": sc, "start": round(start, 3), "end": round(t, 3)})
    total = t

    def S(n): return next(s for s in scenes if s["n"] == n)
    def L(i): return next(l for l in out_lines if l["id"] == i)
    sfx = [
        {"name": "spit",   "at": L("s1b")["start"] + 0.05},
        {"name": "whoosh", "at": S(2)["start"]},
        {"name": "click",  "at": S(2)["start"] + 0.25},
        {"name": "whoosh", "at": S(3)["start"]},
        {"name": "whoosh", "at": S(4)["start"]},
        {"name": "pop",    "at": S(5)["start"] + 0.5},
        {"name": "pop",    "at": L("s6a")["start"] + 1.0},
        {"name": "pop",    "at": L("s6b")["start"] + 0.6},
        {"name": "ding",   "at": L("s6c")["start"] + L("s6c")["dur"] - 0.4},
        {"name": "ding",   "at": L("s7c")["start"] - 0.2},
        {"name": "sting",  "at": L("s8a")["start"] + L("s8a")["dur"] + 0.05},
        {"name": "ding",   "at": S(9)["start"] + 0.2},
        {"name": "whoosh", "at": S(10)["start"]},
    ]
    mix = np.zeros(int((total + 0.5)*SR), dtype=np.float32)
    for st, x in audio.values():
        i = int(st*SR); mix[i:i+len(x)] += x
    for s in sfx:
        x = SFX[s["name"]](); i = int(s["at"]*SR); mix[i:i+len(x)] += x[:len(mix)-i]
    peak = np.max(np.abs(mix))
    if peak > 0.98:
        mix *= 0.98/peak
    wav = os.path.join(HERE, "audio", "mix.wav")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                    "-c:a", "pcm_s16le", wav], input=mix.tobytes(), check=True)
    tl = {"title": script["title"], "total": round(total, 3), "env_hz": ENV_HZ,
          "scenes": scenes, "lines": out_lines, "sfx": sfx}
    json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"))
    for s in scenes:
        print(f"scene {s['n']:2d}: {s['start']:6.2f} - {s['end']:6.2f}")
    print("total", round(total, 2), "s")

if __name__ == "__main__":
    main()
