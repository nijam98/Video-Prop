"""Bina timeline.json (masa, suara, gerakan mulut) dan audio/mix.wav daripada klip suara + muzik."""
import json, os, subprocess, wave
import numpy as np
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here)
SR, FPS, BEAT = 44100, 30, 0.6
cfg = json.load(open("script.json"))

def load(p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()

def voice(id_):
    x, meta = load(f"audio/voice/{id_}.mp3"), json.load(open(f"audio/voice/{id_}.json"))
    rms = np.sqrt(np.convolve((x.mean(1)) ** 2, np.ones(441) / 441, "same"))
    loud = np.where(rms > rms.max() * 0.04)[0]
    a, b = max(0, loud[0] - 900), min(len(x), loud[-1] + 4000)     # buang senyap di awal/akhir
    x = x[a:b]
    active = rms[a:b][rms[a:b] > rms.max() * 0.15]
    x *= 0.16 / np.sqrt((active ** 2).mean())                        # samakan kelantangan
    x[-1500:] *= np.linspace(1, 0, 1500)[:, None]
    meta["trim"] = a / SR
    return x, meta

slots, cues, t = [], [], 0.0
def slot(kind, beats, **k):
    global t
    slots.append(dict(kind=kind, t=round(t, 4), dur=round(beats * BEAT, 4), **k)); t += beats * BEAT
    return slots[-1]
def cue(id_, at):
    x, m = voice(id_)
    cues.append(dict(id=id_, who=m["who"], t=round(at, 4), dur=round(len(x) / SR, 4), x=x))
    return m, len(x) / SR

s = slot("intro", 12); _, d = cue("intro1", s["t"] + 0.1); cue("intro2", s["t"] + 0.1 + d + 0.12)
for i, L in enumerate(cfg["letters"]):
    s = slot("letter", 4, letter=L["l"], word=L["word"])
    m, d = cue(L["l"], s["t"] + 0.22)
    k = m["text"].index(L["word"])
    s["wordAt"] = round(0.22 + m["start"][k] - m["trim"], 3)
    if L["l"] == "M": s = slot("mid", 6); cue("mid", s["t"] + 0.35)
s = slot("end", 6); cue("end1", s["t"] + 0.3)
s = slot("cta", 14); _, d = cue("cta1", s["t"] + 0.1); s["tapAt"] = round(0.1 + d + 0.15, 3); cue("cta2", s["t"] + s["tapAt"])
total = round(t, 3); N = int(total * SR)

for a, b in zip(cues, cues[1:]):
    if a["t"] + a["dur"] > b["t"] + 0.03: print("BERTINDIH", a["id"], b["id"], round(a["t"] + a["dur"] - b["t"], 2))

v = np.zeros((N, 2), np.float32); mouth = {"adi": np.zeros(int(total * FPS) + 1), "mia": np.zeros(int(total * FPS) + 1)}
for c in cues:
    x = c.pop("x"); i = int(c["t"] * SR); n = min(len(x), N - i); v[i:i + n] += x[:n]
    for f in range(int(c["t"] * FPS), min(int((c["t"] + c["dur"]) * FPS) + 1, len(mouth["adi"]))):
        j = int((f / FPS - c["t"]) * SR); seg = x[max(0, j - 700):j + 700]
        if len(seg): mouth[c["who"]][f] = round(float(min(1, np.sqrt((seg ** 2).mean()) / 0.22)), 3)

# kesan bunyi ringkas
def env(n, k): return np.exp(-np.arange(n) / SR * k)
def sweep(f0, f1, d, k):
    n = int(d * SR); f = np.geomspace(f0, f1, n); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, k)
def bell(f, d=0.7): 
    n = int(d * SR); tt = np.arange(n) / SR
    return sum(a * np.sin(2 * np.pi * f * m * tt) * np.exp(-tt * k) for m, a, k in [(1, 1, 6), (2, .4, 9), (3.01, .2, 14)])
def noise(d, k): 
    n = int(d * SR); return np.convolve(np.random.default_rng(1).standard_normal(n), np.ones(12) / 12, "same") * env(n, k)
fx = np.zeros(N + SR * 2, np.float32)
def put(x, at, g): i = int(at * SR); fx[i:i + len(x)] += (x * g).astype(np.float32)
scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]
li = 0
for s in slots:
    if s["kind"] != "intro" and s["kind"] != "cta":
        put(sweep(280, 760, .22, 6), s["t"], .07); put(sweep(170, 60, .16, 18), s["t"] + .48, .28); put(noise(.12, 40), s["t"] + .48, .12)
    if s["kind"] == "letter": put(bell(scale[li % 6]), s["t"] + s["wordAt"], .05); li += 1
    if s["kind"] in ("mid", "end"):
        for j, f in enumerate([523.25, 659.25, 783.99, 1046.5]): put(bell(f, 1), s["t"] + .5 + j * .1, .07)
    if s["kind"] == "cta":
        put(sweep(170, 50, .25, 12), s["t"] + .5, .35)
        for j in range(2): put(bell(1046.5 * (1 + j * .335), 1), s["t"] + s["tapAt"] + .1 + j * .12, .07)

m = np.zeros((N, 2), np.float32)
if os.path.exists("audio/music.mp3"):
    x = load("audio/music.mp3")
    bar, cut, xf = int(4 * BEAT * SR), int((16 * 4 * BEAT + 0.04) * SR), 900       # ulang satu bar supaya muzik cukup panjang
    k = np.linspace(0, 1, xf)[:, None]; join = x[cut:cut + xf] * (1 - k) + x[cut - bar:cut - bar + xf] * k
    x = np.concatenate([x[:cut], join, x[cut - bar + xf:]])[:N]; m[:len(x)] = x; m *= 0.12 / np.sqrt((m ** 2).mean())
    e = np.convolve(np.abs(v).max(1), np.ones(6615) / 6615, "same"); m *= (1 - 0.55 * np.clip(e / 0.06, 0, 1))[:, None]
    f = int(1.2 * SR); m[-f:] *= np.linspace(1, 0, f)[:, None]
mix = v + m + fx[:N, None]
mix = np.tanh(mix * 1.15)
with wave.open("audio/mix.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32000).astype("<i2").tobytes())
json.dump(dict(fps=FPS, beat=BEAT, total=total, slots=slots, cues=cues, mouth={k: list(x) for k, x in mouth.items()}), open("timeline.json", "w"))
print("jumlah", total, "s;", len(slots), "slot; wordAt", [s["wordAt"] for s in slots if "wordAt" in s])
