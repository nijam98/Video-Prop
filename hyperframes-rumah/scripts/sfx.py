# Synthesised, subtle "premium" sound effects (no third-party samples -> no licensing issues).
import numpy as np, wave, os
from scipy import signal

SR = 48000
OUT = "/home/user/Video-Prop/hyperframes-rumah/assets/sfx"
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)

def save(name, x, peak=0.89):
    if x.ndim == 1: x = np.stack([x, x], 1)
    x = x / (np.abs(x).max() + 1e-9) * peak
    w = wave.open(f"{OUT}/{name}.wav", "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype(np.int16).tobytes()); w.close()

def t_(d): return np.arange(int(d * SR)) / SR

def reverb(x, decay=1.2, mix=0.25):
    n = int(decay * SR); ir = rng.standard_normal(n) * np.exp(-t_(decay) * 6 / decay)
    ir = signal.lfilter(*signal.butter(2, 6000 / (SR / 2)), ir)
    n = len(ir); wet = np.concatenate([signal.fftconvolve(x, ir), [0.0]])[:len(x) + n]
    dry = np.concatenate([x, np.zeros(n)])
    wet = wet / (np.abs(wet).max() + 1e-9) * np.abs(x).max()
    return dry * (1 - mix) + wet * mix

def sweep_noise(d, f0, f1, q=1.2, shape=None):
    """band-passed noise whose centre sweeps f0->f1 (block-wise SVF approximation)"""
    n = int(d * SR); x = rng.standard_normal(n); y = np.zeros(n)
    blk = 256
    zi = None
    for i in range(0, n, blk):
        frac = i / n
        fc = f0 * (f1 / f0) ** frac
        lo, hi = max(40, fc / (1 + 1 / q)), min(SR / 2 - 100, fc * (1 + 1 / q))
        b, a = signal.butter(2, [lo / (SR / 2), hi / (SR / 2)], "band")
        if zi is None or len(zi) != max(len(a), len(b)) - 1: zi = np.zeros(max(len(a), len(b)) - 1)
        y[i:i + blk], zi = signal.lfilter(b, a, x[i:i + blk], zi=zi)
    return y

def env_ar(n, a_frac, curve=2.0):
    a = int(n * a_frac); e = np.ones(n)
    e[:a] = np.linspace(0, 1, a) ** curve
    e[a:] = np.linspace(1, 0, n - a) ** curve
    return e

# 1) whoosh (transition) — airy sweep with stereo travel
d = 0.65; n = int(d * SR)
w = sweep_noise(d, 350, 5200, q=1.0) * env_ar(n, 0.62, 2.2)
w += 0.35 * sweep_noise(d, 160, 900, q=0.8) * env_ar(n, 0.55, 2.5)
pan = np.linspace(-0.7, 0.7, n)
save("whoosh", np.stack([w * (1 - pan) / 2, w * (1 + pan) / 2], 1), 0.8)

# 2) soft swish for label chips
d = 0.35; n = int(d * SR)
s = sweep_noise(d, 1800, 7000, q=1.6) * env_ar(n, 0.4, 2.0)
save("swish", s, 0.55)

# 3) cinematic impact for hook headline (sub drop + soft transient + tail)
d = 1.6; tt = t_(d)
f = 62 * np.exp(-tt * 1.6) + 34
ph = 2 * np.pi * np.cumsum(f) / SR
sub = np.sin(ph) * np.exp(-tt * 3.2)
click = signal.lfilter(*signal.butter(2, 2500 / (SR / 2)), rng.standard_normal(len(tt))) * np.exp(-tt * 45)
body = signal.lfilter(*signal.butter(2, [120 / (SR / 2), 900 / (SR / 2)], "band"), rng.standard_normal(len(tt))) * np.exp(-tt * 9)
imp = sub * 1.0 + click * 0.5 + body * 0.35
save("impact", reverb(imp, 1.4, 0.22)[:int(2.0 * SR)], 0.92)

# 4) glassy tick for key-point cards
d = 0.25; tt = t_(d)
tick = (np.sin(2 * np.pi * 2350 * tt) * 0.6 + np.sin(2 * np.pi * 3520 * tt) * 0.3) * np.exp(-tt * 38)
tick += signal.lfilter(*signal.butter(2, 4000 / (SR / 2), "high"), rng.standard_normal(len(tt))) * np.exp(-tt * 160) * 0.4
save("tick", reverb(tick, 0.5, 0.18), 0.6)

# 5) price "ding" — bell with inharmonic partials
d = 2.0; tt = t_(d)
partials = [(1318.5, 1.0, 3.2), (2637, 0.45, 4.5), (3301, 0.22, 6), (3951, 0.18, 7), (5274, 0.08, 9)]
bell = sum(a * np.sin(2 * np.pi * fr * tt) * np.exp(-tt * k) for fr, a, k in partials)
bell *= np.minimum(1, tt / 0.003)
save("ding", reverb(bell, 1.2, 0.25)[:int(2.4 * SR)], 0.5)

# 6) riser into CTA
d = 1.2; n = int(d * SR); tt = t_(d)
r = sweep_noise(d, 400, 9000, q=2.0) * (tt / d) ** 2.2
tone = np.sin(2 * np.pi * np.cumsum(220 * 2 ** (2 * tt / d)) / SR) * (tt / d) ** 3 * 0.25
save("riser", r + tone, 0.6)

# 7) soft shimmer / end card pad
d = 2.2; tt = t_(d)
chord = sum(np.sin(2 * np.pi * fr * tt + i) for i, fr in enumerate([523.25, 659.25, 783.99, 1046.5]))
chord *= np.minimum(1, tt / 0.25) * np.exp(-tt * 1.4)
chord += sweep_noise(d, 6000, 9000, q=3) * np.exp(-tt * 2.5) * 0.4
save("shimmer", reverb(chord, 1.5, 0.35)[:int(2.6 * SR)], 0.45)

# 8) camera shutter-ish snap for price/3D flip
d = 0.18; tt = t_(d)
snap = signal.lfilter(*signal.butter(2, [1500 / (SR / 2), 8000 / (SR / 2)], "band"), rng.standard_normal(len(tt)))
snap *= (np.exp(-tt * 90) + 0.6 * np.exp(-((tt - 0.06) ** 2) / 0.00002))
save("snap", snap, 0.55)
print(sorted(os.listdir(OUT)))
