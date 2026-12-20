"""Build the Freehold vs Leasehold vertical stick-figure video.

  python3 build.py preview   -> out/preview.mp4  (720x1280, temporary voice, PREVIEW mark)
  python3 build.py final     -> out/final.mp4    (1080x1920, ElevenLabs voice in vo/final)

Voice files: vo/<mode>/s1.mp3 .. s5.mp3 with s1.words.json .. (word timings).
"""
import json, os, subprocess, sys, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
MODE = sys.argv[1] if len(sys.argv) > 1 else "preview"
VO = os.path.join(HERE, "vo", MODE)
OUT = os.path.join(HERE, "out")
SR = 44100
os.makedirs(OUT, exist_ok=True)

sb = json.load(open(os.path.join(HERE, "storyboard.json")))
ex = json.load(open(os.path.join(HERE, "extras.json")))
lib = json.load(open(os.path.join(HERE, "rig", "library.json")))
runtime = open(os.path.join(HERE, "rig", "runtime.js")).read()

durs = [s["duration"] for s in sb["scenes"]]
starts = list(np.cumsum([0] + durs[:-1]))
TOTAL = float(sum(durs))
OFF = ex["voice_offset"]


# ---------- subtitles: word chunks with keyword colours ----------
def scene_words(i):
    words = json.load(open(os.path.join(VO, f"s{i+1}.words.json")))
    for si, seq, rep in ex["merge_words"]:
        if si != i:
            continue
        low = [w["w"].lower() for w in words]
        for k in range(len(low) - len(seq) + 1):
            if low[k:k + len(seq)] == seq:
                last = words[k + len(seq) - 1]
                words[k:k + len(seq)] = [{"w": rep, "t": words[k]["t"], "d": last["t"] + last["d"] - words[k]["t"]}]
                break
    emph = set()
    for si, ws in ex["emphasis"]:
        if si == i:
            emph |= set(ws)
    out = []
    for w in words:
        text = w["w"].strip(".,!?…").upper()
        color = ex["keywords"].get(text) or ("accent" if text in emph else None)
        out.append({"w": text, "t": starts[i] + OFF + w["t"], "d": w["d"], "color": color})
    return out


chunks = []
for i in range(len(durs)):
    ws = scene_words(i)
    cur = []
    for j, w in enumerate(ws):
        gap = w["t"] - (cur[-1]["t"] + cur[-1]["d"]) if cur else 0
        chars = sum(len(x["w"]) + 1 for x in cur) + len(w["w"])
        if cur and (gap > 0.3 or len(cur) >= 3 or chars > 17):
            chunks.append(cur)
            cur = []
        cur.append(w)
    if cur:
        chunks.append(cur)
    # hold the last chunk of each scene a little, but never past the scene end
chunk_data = []
for k, c in enumerate(chunks):
    start = c[0]["t"] - 0.03
    end = c[-1]["t"] + c[-1]["d"] + 0.35
    if k + 1 < len(chunks):
        end = min(end, chunks[k + 1][0]["t"] - 0.03)
    chunk_data.append({"start": start, "end": end, "words": [{"w": w["w"], "t": w["t"], "color": w["color"]} for w in c]})

extras = dict(ex)
extras["chunks"] = chunk_data
extras["preview"] = MODE == "preview"

tpl = open(os.path.join(HERE, "video.template.html")).read()
page = (tpl.replace("__TITLE__", sb["title"])
        .replace("__STORYBOARD__", json.dumps(sb, ensure_ascii=False))
        .replace("__LIBRARY__", json.dumps(lib, ensure_ascii=False))
        .replace("__EXTRAS__", json.dumps(extras, ensure_ascii=False))
        .replace("__RUNTIME__", runtime))
page_path = os.path.join(OUT, f"video-{MODE}.html")
open(page_path, "w").write(page)
print("page:", page_path, f"{TOTAL:.1f}s", len(chunk_data), "subtitle chunks")


# ---------- audio: voice + synthesized upbeat cinematic music + sfx ----------
def load_audio(path):
    raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"])
    return np.frombuffer(raw, dtype=np.float32).copy()


N = int((TOTAL + 0.5) * SR)
voice = np.zeros(N, np.float32)
for i in range(len(durs)):
    a = load_audio(os.path.join(VO, f"s{i+1}.mp3"))
    s = int((starts[i] + OFF) * SR)
    e = min(N, s + len(a))
    voice[s:e] += a[: e - s]

rng = np.random.default_rng(7)
t_all = np.arange(N) / SR
music = np.zeros(N, np.float32)
BPM = 120.0
beat = 60.0 / BPM


def add(buf, sig, at):
    s = int(at * SR)
    if s >= len(buf):
        return
    e = min(len(buf), s + len(sig))
    buf[s:e] += sig[: e - s]


def env(n, a=0.005, r=None):
    x = np.arange(n) / SR
    e = np.minimum(1, x / a)
    if r:
        e *= np.exp(-x / r)
    return e


def kick():
    n = int(0.35 * SR); x = np.arange(n) / SR
    f = 45 + 110 * np.exp(-x / 0.04)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x / 0.12)).astype(np.float32)


def clap():
    n = int(0.2 * SR)
    no = rng.standard_normal(n)
    no = np.diff(no, prepend=0)  # crude high-pass
    return (0.35 * no * env(n, 0.002, 0.05)).astype(np.float32)


def hat():
    n = int(0.06 * SR)
    no = np.diff(np.diff(rng.standard_normal(n), prepend=0), prepend=0)
    return (0.06 * no * env(n, 0.001, 0.015)).astype(np.float32)


def tone(freq, dur, kind="saw", a=0.01, r=0.25, det=0.0):
    n = int(dur * SR); x = np.arange(n) / SR
    out = np.zeros(n)
    for d in ([0] if not det else [-det, 0, det]):
        ph = (freq * (1 + d)) * x
        if kind == "saw":
            out += 2 * (ph - np.floor(ph + 0.5))
        else:
            out += np.sin(2 * np.pi * ph)
    out /= (1 if not det else 3)
    e = np.minimum(1, x / a) * np.minimum(1, (dur - x) / 0.05)
    if r:
        e *= np.exp(-x / r)
    return (out * e).astype(np.float32)


def lowpass(sig, k=8):
    return np.convolve(sig, np.ones(k) / k, mode="same").astype(np.float32)


def nf(m):
    return 440.0 * 2 ** ((m - 69) / 12)


# Am - F - C - G, one chord per bar (2 s)
prog = [(57, [57, 60, 64]), (53, [53, 57, 60]), (48, [48, 52, 55]), (55, [55, 59, 62])]
drop1 = starts[0] + 4.8                       # beat drops on "satu perbezaan besar"
break_s, break_e = starts[2], starts[2] + 4.45  # tension in scene 3 until "99 tahun"
bar = 4 * beat
nbars = int(TOTAL / bar) + 2
for b in range(nbars):
    t0 = b * bar
    root, chord = prog[b % 4]
    # pad (soft, wide) — always on
    pad = sum(lowpass(tone(nf(m + 12), bar, "saw", a=0.4, r=None, det=0.004), 24) for m in chord) * 0.05
    add(music, pad, t0)
    for k in range(8):  # eighth notes
        tt = t0 + k * beat / 2
        full = (tt >= drop1 and not (break_s <= tt < break_e)) and tt < TOTAL - 0.3
        # bass pulse
        bass = lowpass(tone(nf(root - 12), beat / 2 * 0.9, "saw", a=0.005, r=0.12), 12) * (0.22 if full else 0.12)
        add(music, bass, tt)
        if full:
            add(music, hat(), tt + (beat / 4 if k % 2 == 0 else 0))
            if k % 2 == 0:
                add(music, kick() * 0.55, tt)
            if k in (2, 6):
                add(music, clap(), tt)
        elif tt >= break_s and tt < break_e and k % 2 == 0:
            add(music, kick() * 0.45, tt)  # heartbeat kick in the tension break
        elif tt < drop1 and k % 4 == 0:
            add(music, kick() * 0.25, tt)


# sfx: whoosh into each cut, boom on impacts, riser before the first drop
def whoosh(d=0.45):
    n = int(d * SR); x = np.arange(n) / SR
    no = lowpass(rng.standard_normal(n), 6)
    e = np.sin(np.pi * x / d) ** 2
    return (0.25 * no * e).astype(np.float32)


def boom():
    n = int(1.6 * SR); x = np.arange(n) / SR
    f = 38 + 60 * np.exp(-x / 0.08)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x / 0.5)
    no = lowpass(rng.standard_normal(n), 20) * np.exp(-x / 0.25)
    return (0.6 * sub + 0.25 * no).astype(np.float32)


def riser(d=2.0):
    n = int(d * SR); x = np.arange(n) / SR
    f = 200 + 1400 * (x / d) ** 2
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.05 + lowpass(rng.standard_normal(n), 4) * 0.08
    return (s * (x / d) ** 2).astype(np.float32)


sfx = np.zeros(N, np.float32)
for i in range(1, len(durs)):
    add(sfx, whoosh(), starts[i] - 0.3)
for si, at in ex["impacts"]:
    add(sfx, boom(), starts[si] + at)
add(sfx, riser(2.0), drop1 - 2.0)
add(sfx, boom() * 0.6, TOTAL - 1.0)

# fade music in/out
fade = np.ones(N, np.float32)
fi = int(0.6 * SR); fo = int(1.2 * SR)
fade[:fi] = np.linspace(0, 1, fi)
end_i = int(TOTAL * SR)
fade[end_i - fo:end_i] = np.linspace(1, 0, fo)
fade[end_i:] = 0
music *= fade


def write_wav(path, sig):
    sig = np.clip(sig, -1, 1)
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((sig * 32767).astype(np.int16).tobytes())


write_wav(os.path.join(OUT, f"voice-{MODE}.wav"), voice / max(1e-6, np.abs(voice).max()) * 0.9)
write_wav(os.path.join(OUT, "music.wav"), music / max(1e-6, np.abs(music).max()) * 0.9)
write_wav(os.path.join(OUT, "sfx.wav"), sfx / max(1e-6, np.abs(sfx).max()) * 0.9)
print("audio written")
