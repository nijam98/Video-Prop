"""audio/vo/*.wav -> audio/env.json (gerak mulut) + audio/mix.wav (dialog + SFX + muzik asal). Semua SFX & muzik disintesis di sini."""
import json, os, sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve
B = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); SR = 44100
TL = json.load(open(f'{B}/timeline.json')); N = int(TL['duration'] * SR); FPS = TL['fps']; rg = np.random.default_rng(5)
tt = lambda d: np.arange(int(d * SR)) / SR
def flt(x, lo=None, hi=None, o=2):
    if lo: x = sosfilt(butter(o, lo, 'hp', fs=SR, output='sos'), x)
    if hi: x = sosfilt(butter(o, hi, 'lp', fs=SR, output='sos'), x)
    return x
noise = lambda d: rg.standard_normal(int(d * SR))
def put(bus, x, t, g=1., pan=0.):
    i = int(t * SR); x = x[:max(0, N - i)]; bus[i:i + len(x), 0] += x * g * np.cos((pan + 1) * np.pi / 4) * 1.414; bus[i:i + len(x), 1] += x * g * np.sin((pan + 1) * np.pi / 4) * 1.414
sweep = lambda f0, f1, d, k=1.: np.sin(2 * np.pi * np.cumsum(f0 * (f1 / f0) ** (np.linspace(0, 1, int(d * SR)) ** k)) / SR)
ir = noise(1.6) * np.exp(-tt(1.6) * 4.2); ir = flt(ir, 250, 6000); ir /= np.sqrt((ir ** 2).sum())
rev = lambda x, w=.25: np.concatenate([x, np.zeros(SR)]) + w * fftconvolve(x, ir)[:len(x) + SR]
midi = lambda m: 440 * 2 ** ((m - 69) / 12)

# --- SFX ---
def boom(): d = tt(1.3); return rev(np.tanh(2.2 * sweep(130, 34, 1.3, .35) * np.exp(-d * 3.2)) + flt(noise(1.3), None, 900) * np.exp(-d * 13) * 1.2, .3)
def whoosh(d=.45): u = np.linspace(0, 1, int(d * SR)); n = noise(d); return (flt(n, 400, 1800) * (1 - u) + flt(n, 1500, 7000) * u) * np.sin(np.pi * u) ** 2
def scratch():
    d = tt(.5); f = 900 * np.abs(np.sin(2 * np.pi * 4.2 * d + .5)) ** 1.2 + 140; s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .35 + flt(noise(.5), 700, 5200) * np.abs(np.sin(2 * np.pi * 4.2 * d + .5)); return flt(s, 300, 6500) * np.exp(-d * 2.6)
pop = lambda f=420: sweep(f, f * 2.6, .09) * np.exp(-tt(.09) * 26)
def tung(): d = tt(.9); return sum(np.sin(2 * np.pi * f * d) * np.exp(-d * k) * a for f, k, a in [(1180, 6, .6), (2510, 9, .35), (3970, 13, .2), (590, 8, .4)])
def heart(): d = tt(.3); th = np.tanh(2 * np.sin(2 * np.pi * (58 + 40 * np.exp(-d * 30)) * d) * np.exp(-d * 13)); o = np.zeros(int(.62 * SR)); o[:len(th)] += th; i = int(.21 * SR); o[i:i + len(th)] += th * .75; return o
def spray(): d = tt(.75); return flt(noise(.75), 3200, 12500) * (1 - np.exp(-d * 90)) * np.exp(-d * 4.4)
def shimmer(d=1.6, up=True):
    o = np.zeros(int((d + 1) * SR)); ns = [84, 86, 88, 91, 93, 96, 98, 100, 103, 105, 108]; ns = ns if up else ns[::-1]
    for i, m in enumerate(ns): e = tt(.9); x = np.sin(2 * np.pi * midi(m) * e) * np.exp(-e * 5.5) * .3; k = int(i / len(ns) * d * SR); o[k:k + len(x)] += x[:len(o) - k]
    return rev(o, .35)
def clack(p=1.): d = tt(.16); f = rg.uniform(280, 620) * p; return (np.sin(2 * np.pi * f * d) * .7 + np.sin(2 * np.pi * f * 2.41 * d) * .35) * np.exp(-d * 34) + flt(noise(.16), 900, 5000) * np.exp(-d * 85) * .7
def buzz(d): e = tt(d); f = 205 + 28 * np.sin(2 * np.pi * 3.1 * e) + 16 * np.sin(2 * np.pi * 7 * e) - 110 * np.clip((e - d * .62) / (d * .38), 0, 1) ** 2; ph = np.cumsum(f) / SR; return flt((ph % 1) * 2 - 1, 200, 3400) * (.6 + .4 * np.sin(2 * np.pi * 4.3 * e))
def sniff(): u = np.linspace(0, 1, int(.2 * SR)); return flt(noise(.2), 900, 4600) * np.sin(np.pi * u) * (0.4 + u)
def cricket(d): e = tt(d); return np.sin(2 * np.pi * 4300 * e) * (np.sin(2 * np.pi * 27 * e) > 0) * ((e * 2.6) % 1 < .45)
def gasp(): o = np.zeros(int(.6 * SR)); [o.__iadd__(flt(noise(.6), f, f * 1.9) * np.sin(np.pi * np.linspace(0, 1, len(o))) ** 1.5 * .5) for f in (650, 1100, 1900)]; return rev(o, .3)
def riser(d): u = np.linspace(0, 1, int(d * SR)); return (sweep(180, 900, d) * .25 + flt(noise(d), 900, 6000) * .5) * u ** 2.4
def boing(): d = tt(.5); return np.sin(2 * np.pi * np.cumsum(190 + 130 * np.sin(2 * np.pi * 9 * d) * np.exp(-d * 5) + 160 * d) / SR) * np.exp(-d * 6)

# --- alat muzik ---
def pluck(m, d=.4, k=11): e = tt(d); f = midi(m); return (np.sin(2 * np.pi * f * e) + .45 * np.sin(4 * np.pi * f * e) * np.exp(-e * 14) + .18 * np.sin(6 * np.pi * f * e) * np.exp(-e * 24)) * np.exp(-e * k) * np.minimum(1, e * 500)
def piano(m, d=2.2): e = tt(d); f = midi(m); return sum(np.sin(2 * np.pi * f * h * (1 + .0004 * h * h) * e) * a * np.exp(-e * (1.5 + h * 1.1)) for h, a in [(1, 1), (2, .45), (3, .22), (4, .1), (5, .05)]) * np.minimum(1, e * 260)
def pad(ms, d, a=.5, r=.6):
    e = tt(d); o = sum(((midi(m) * dt * e) % 1 - .5) for m in ms for dt in (.996, 1.0, 1.005)); return flt(o, 120, 1700) * np.minimum(1, e / a) * np.minimum(1, (d - e) / r) / len(ms)
def brass(m, d, vib=0): e = tt(d); f = midi(m) * (1 + vib * np.sin(2 * np.pi * 5.6 * e) * np.minimum(1, e * 2)); p = np.cumsum(f) / SR; return flt(p % 1 - .5, 90, 1500) * np.minimum(1, e * 22) * np.minimum(1, (d - e) * 14)
kick = lambda: np.tanh(2 * sweep(165, 44, .28, .4) * np.exp(-tt(.28) * 11))
clap = lambda: flt(noise(.2), 900, 7500) * (np.exp(-tt(.2) * 26) + .6 * (tt(.2) > .012) * np.exp(-np.abs(tt(.2) - .02) * 60))
hat = lambda: flt(noise(.06), 7500) * np.exp(-tt(.06) * 75)

sfx = np.zeros((N, 2)); mus = np.zeros((N, 2)); vo = np.zeros((N, 2)); S = lambda x, t, g=1., p=0.: put(sfx, x, t, g, p); M = lambda x, t, g=1., p=0.: put(mus, x, t, g, p)
# 1 romantik -> scratch
S(boom(), .0, .75); S(gasp(), .0, .35); S(shimmer(.9), .4, .28)
for i, t in enumerate(np.arange(.42, 2.8, .14)): M(piano([60, 64, 67, 72, 76, 79, 84, 79, 76, 72][i % 10], 1.2), t, .15, np.sin(i) * .4)
M(pad([60, 64, 67, 72], 2.45, .3, .05), .4, .32); S(whoosh(), .82, .35); [S(pop(380 + i * 70), .98 + i * .06, .25, (i % 3 - 1) * .6) for i in range(7)]
S(scratch(), 2.8, .8); S(boing(), 3.05, .28)
# 2-3 pizzicato kelakar
def pizz(a, b, bpm=112, tr=0, g=.2):
    q = 60 / bpm / 2; P = [48, None, 55, None, 52, 55, None, 57, 48, None, 55, None, 53, 52, 50, None]; H = [None, 64, None, 67, None, None, 71, None, None, 64, None, 67, None, 69, None, 68]
    for i, t in enumerate(np.arange(a, b - .05, q)):
        for s, gg, pn in ((P, 1, -.25), (H, .6, .3)):
            m = s[i % 16]
            if m: M(pluck(m + tr), t, g * gg, pn)
pizz(3.35, 5.35); S(whoosh(.3), 4.05, .25); S(pop(), 4.3, .4); S(cricket(.62), 5.42, .1); S(pop(300), 5.42, .35)
pizz(6.05, 10.3); [S(sniff(), t, .4) for t in (8.22, 8.5, 11.42, 11.62, 28.02, 28.3)]; S(whoosh(.25), 10.27, .4); S(boom(), 10.36, .32)
S(whoosh(.5), 11.8, .4, .6); [S(clack(.6), 12.0 + i * .21, .28, .5 - i * .1) for i in range(4)]; pizz(12.05, 14.45, 120, 2)
# 3B drama
for m, t in ((38, 14.5), (41, 15.05), (44, 15.6)): M(brass(m, .5), t, .34); M(brass(m + 12, .5, .01), t, .25)
M(pad([50, 53, 56, 62], 1.65, .1, .1), 14.5, .3); S(boom(), 14.5, .5); pizz(16.2, 17.7, 100, -2, .16)
S(buzz(.98), 17.72, .2); S(sweep(1500, 330, .3) * .5, 18.4, .3); S(tung(), 18.67, .5); S(boom(), 18.67, .22)
# 4 produk
S(riser(1.4), 19.46, .32); S(heart(), 19.6, .3); S(boom(), 20.86, .6); S(shimmer(1.5), 20.9, .4); S(whoosh(.5), 22.35, .3); S(shimmer(1.1), 23.3, .22)
for k, (ch, t) in enumerate(zip([[53, 60, 64, 69], [55, 59, 62, 67], [52, 59, 62, 67], [57, 60, 64, 72], [53, 60, 65, 69]], np.arange(20.86, 27.8, 1.4))):
    M(pad(ch, 1.6, .35, .45), t, .34); M(piano(ch[0] - 12, 2.2), t, .24)
    for i in range(7): M(piano((ch + [ch[1] + 12, ch[2] + 12, ch[3] + 12])[i], 1.8), t + i * .2, .15, np.sin(i * 1.3) * .4)
S(spray(), 25.5, .5, -.1); S(spray(), 26.0, .3, -.1); S(shimmer(1.6), 25.75, .3)
# 5 twist
S(scratch(), 27.8, .4); pizz(28.35, 30.25, 92, -3, .17); [S(heart(), t, g) for t, g in ((30.35, .55), (30.97, .7), (31.5, .85))]; M(pad([38, 44, 50], 1.65, .5, .05), 30.3, .4)
S(whoosh(.35), 31.85, .55); S(boom(), 32.22, .85); S(buzz(1.3), 32.25, .1)
for i, (m, d) in enumerate([(58, .36), (57, .36), (56, .36), (55, .75)]): M(brass(m, d, .02 if i == 3 else 0), 33.62 + i * .4, .36)
S(boom(), 35.35, .5); [S(clack(rg.uniform(.6, 1.5)), 35.36 + (i / 24) ** 1.5 * 1.35, .55 * (1 - i / 34), rg.uniform(-.6, .6)) for i in range(24)]; S(boing(), 35.8, .22); [S(flt(noise(.12), None, 420) * np.exp(-tt(.12) * 28), 35.6 + i * .08, .6, (i % 3 - 1) * .5) for i in range(5)]
pizz(36.35, 38.3, 126, 0, .2)
# 6 CTA beat
S(riser(.75), 37.65, .2); q = 60 / 126
for i, t in enumerate(np.arange(38.35, 44.85, q)):
    M(kick(), t, .55); M(hat(), t + q / 2, .16, .3); M(hat(), t + q / 4, .07, -.3); M(hat(), t + q * .75, .07, -.3)
    if i % 2: M(clap(), t, .3)
    ch = [[53, 57, 60, 65], [55, 59, 62, 67], [57, 60, 64, 69], [60, 64, 67, 72]][(i // 4) % 4]
    M(pluck(ch[0] - 12, .3, 7), t, .3); M(pluck(ch[0] - 12, .2, 9), t + q * .5, .22)
    for m in ch: M(flt(pluck(m + 12, .22, 13), 300), t + q * .5, .1, .2)
    for j, m in enumerate([ch[3] + 12, ch[2] + 12, ch[3] + 12, ch[1] + 24]): M(pluck(m, .25, 12), t + j * q / 4, .07, (-1) ** j * .5)
S(whoosh(.35), 39.6, .35); S(boom(), 41.12, .7); S(shimmer(1.2), 41.15, .32); S(pop(340), 42.0, .6); S(pop(460), 42.4, .6); [S(clack(.7), 43.85 + i * .13, .35, .5 - i * .25) for i in range(5)]; S(boom(), 44.72, .4)

env = {}; duck = np.zeros(N)
for l in TL['lines']:
    sr, w = wavfile.read(f"{B}/audio/vo/{l['id']}.wav"); assert sr == SR; w = w.astype(float) / 32768; w = w if w.ndim == 1 else w.mean(1); i = int(l['start'] * SR)
    if len(w) / SR > l['slot'] + .08: print('AMARAN: baris', l['id'], round(len(w) / SR, 2), 's melebihi slot', l['slot'])
    x = rev(w, .035); x = x * (.62 if l['id'] == '18' else 1); put(vo, x, l['start'], .95, {'ecah': -.08, 'kawan': .08, 'bf': 0}[l['who']]); duck[i:i + len(w)] = 1
    n = int(np.ceil(len(w) / SR * FPS)); r = np.array([np.sqrt((w[int(k * SR / FPS):int((k + 1) * SR / FPS)] ** 2).mean() + 1e-9) for k in range(n)]); r = np.clip(r / np.percentile(r, 92), 0, 1.1) ** .8; env[l['id']] = [round(float(v), 3) for v in np.maximum(r, .6 * np.concatenate([[0], r[:-1]]))]
NOVO = '--tanpa-suara' in sys.argv  # muzik + SFX sahaja -> audio/mix_tanpa_suara.wav
if NOVO: vo[:] = 0; duck[:] = 0
OUT = 'mix_tanpa_suara' if NOVO else 'mix'
k = int(.09 * SR); duck = np.convolve(np.pad(duck, k), np.ones(k) / k, 'same')[k:-k][:N, None]
out = vo + sfx * (1 - .42 * duck) * .8 + mus * (1 - .55 * duck) * .95; out[-int(.08 * SR):] *= np.linspace(1, 0, int(.08 * SR))[:, None]
out = np.tanh(out / np.abs(out).max() * 1.7) / np.tanh(1.7) * .93
json.dump(env, open(f'{B}/audio/env.json', 'w')); wavfile.write(f'{B}/audio/mix_raw.wav', SR, (out * 32767).astype(np.int16))
db = lambda x: round(10 * np.log10((x ** 2).mean() + 1e-12), 1); m = duck[:, 0] > .9; NOVO or print('semasa dialog  VO', db(vo[m]), 'muzik+sfx', db((sfx * .464 + mus * .43)[m]))
os.system(f'ffmpeg -y -loglevel error -i {B}/audio/mix_raw.wav -af loudnorm=I=-14:TP=-1:LRA=11 -ar 44100 {B}/audio/{OUT}.wav'); os.remove(f'{B}/audio/mix_raw.wav')
