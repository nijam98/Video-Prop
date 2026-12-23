"""Runut bunyi asal untuk video KLCC (disintesis, tiada sampel luar). 120 BPM, 32 saat."""
import sys
import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt

SR, D = 48000, 32.0
N = int(SR * D)
r = np.random.default_rng(1)
dry, wet = np.zeros((N, 2)), np.zeros((N, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
filt = lambda x, f, kind: sosfilt(butter(2, f, kind, fs=SR, output='sos'), x, axis=0)


def put(x, at, gain=1., pan=0., send=.3):
    i = int(at * SR)
    x = x[:max(0, N - i)]
    st = np.stack([x * np.cos((pan + 1) * np.pi / 4), x * np.sin((pan + 1) * np.pi / 4)], 1) * gain
    dry[i:i + len(x)] += st * (1 - send * .5)
    wet[i:i + len(x)] += st * send


def env(n, a, rel):
    t = np.arange(n) / SR
    return np.clip(t / a, 0, 1) * np.clip((n / SR - t) / rel, 0, 1)


def pad(m, at, d, g):
    n = int((d + 1.2) * SR)
    t = np.arange(n) / SR
    for pan, det in ((-.7, -.06), (0, 0), (.7, .07)):
        f = hz(m + det)
        x = sum(np.sin(2 * np.pi * f * k * t + r.uniform(0, 6)) / k ** 1.7 for k in range(1, 8))
        put(x * env(n, .9, 1.2), at, g / 3, pan, .6)


def pluck(m, at, g, pan):
    t = np.arange(int(.9 * SR)) / SR
    x = (np.sin(2*np.pi*hz(m)*t) + .35*np.sin(4*np.pi*hz(m)*t) * np.exp(-t*9)) * np.exp(-t*5) * np.clip(t/.003, 0, 1)
    put(x, at, g, pan, .6)


def bass(m, at, g):
    t = np.arange(int(.24 * SR)) / SR
    x = np.tanh(2 * np.sin(2*np.pi*hz(m)*t) + .5*np.sin(4*np.pi*hz(m)*t)) * np.exp(-t*7) * np.clip(t/.004, 0, 1)
    put(x, at, g, 0, .08)


def drum(at, g, f=52, dec=5., send=.3):
    t = np.arange(int(1.2 * SR)) / SR
    x = np.sin(2*np.pi*(f*t + 5*(1-np.exp(-t*22)))) * np.exp(-t*dec)
    x += filt(r.normal(size=len(t)), 900, 'low') * np.exp(-t*45) * .8
    put(np.tanh(x * 1.5), at, g, 0, send)


def boom(at, g):
    t = np.arange(int(3.5 * SR)) / SR
    x = np.sin(2*np.pi*(36*t + 9*(1-np.exp(-t*9)))) * np.exp(-t*1.5) + filt(r.normal(size=len(t)), 300, 'low') * np.exp(-t*4) * 1.2
    put(np.tanh(x * 1.6), at, g, 0, .5)


def clank(at, g, pan):                                    # besi bertemu besi
    t = np.arange(int(.5 * SR)) / SR
    f0 = r.uniform(900, 1500)
    x = sum(np.sin(2*np.pi*f0*k*t) * np.exp(-t*(16+6*k)) for k in (1, 1.71, 2.43, 3.87)) / 3
    put(x, at, g, pan, .5)


def riser(a, b, g):
    n = int((b - a) * SR)
    t = np.linspace(0, 1, n)
    x = np.zeros(n)
    z = r.normal(size=n)
    for f, w in ((500, np.clip(1-t*2, 0, 1)), (1500, 1-abs(t*2-1)), (4500, np.clip(t*2-1, 0, 1))):
        x += filt(z, [f*.6, f*1.6], 'band') * w
    put(x * t**2.2, a, g, 0, .5)


CH = [(38, (50, 57, 62, 65))] * 2 + [(34, (50, 53, 58, 65)), (36, (52, 55, 60, 67))]     # Dm Dm Bb C
CH += [(38, (50, 57, 62, 65)), (41, (53, 57, 60, 69)), (34, (50, 53, 58, 70)), (36, (52, 55, 60, 67))]
CH += [(43, (50, 55, 58, 70)), (34, (53, 58, 62, 74)), (36, (55, 60, 64, 76)), (36, (55, 60, 64, 76))]
CH += [(34, (53, 58, 62, 74)), (36, (55, 60, 64, 72)), (38, (54, 57, 62, 78)), (38, (54, 57, 62, 78))]
for i, (b, ch) in enumerate(CH):
    at = i * 2.
    lift = np.interp(i, [0, 3, 8, 10, 11, 14, 15], [.05, .07, .10, .13, .12, .10, .09])
    for m in ch:
        pad(m, at, 2., lift)
    pad(b, at, 2., lift * 1.6)
    if 1 <= i < 12:
        g = np.interp(i, [1, 3, 8, 11], [.08, .22, .30, .30])
        for k in range(8):
            if not (i == 9 and k > 5):
                bass(b + (12 if k % 4 == 3 else 0), at + k * .25, g * (1 if k % 2 == 0 else .65))
    if 3 <= i < 12:
        g = np.interp(i, [3, 8, 11], [.35, .6, .62])
        for k in ((0, 1.5) if i < 6 else (0, .75, 1.5) if i < 9 else (0, .5, .75, 1.25, 1.5)):
            drum(at + k, g * (1 if k == 0 else .6), 52 if k == 0 else 74)
    if i >= 5:
        g = np.interp(i, [5, 9, 12, 15], [.03, .07, .08, .055])
        for k in range(8):
            pluck(ch[(k * 3) % 4] + 12 + 12 * (k % 4 == 3), at + k * .25, g, .6 * (-1) ** k)
for at in np.arange(1, 20.5, .25):
    if r.random() < .42:
        clank(at + r.uniform(-.01, .01), r.uniform(.015, .05), r.uniform(-.9, .9))
for at, g in ((0.1, .45), (6, .6), (16, .55), (20, .85), (24, .5), (28, .7)):
    boom(at, g)
riser(4.2, 6, .16), riser(13.8, 16, .16), riser(17.6, 20, .3), riser(26.4, 28, .16)

t = np.arange(N) / SR                                     # dengung dron + angin
f = 118 + 7*np.sin(t*.9) + 4*np.sin(t*2.3)
ph = 2 * np.pi * np.cumsum(f) / SR
hum = sum(np.sin(ph * k * d + k) / k for k in (1, 2, 3, 5) for d in (1, 1.013))
put(filt(hum, 900, 'low') * (.7 + .3*np.sin(t*1.1)), 0, .010, 0, .1)
for p in (-.8, .8):
    put(filt(r.normal(size=N), [180, 900], 'band') * (.6 + .4*np.sin(t*.7 + p)), 0, .022, p, .1)

n = int(2.6 * SR)
ir = r.normal(size=(n, 2)) * np.exp(-np.arange(n) / SR * 2.4)[:, None]
ir = filt(filt(ir, 5000, 'low'), 180, 'high')
rev = np.stack([fftconvolve(wet[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
mix = dry + rev * .035
mix = filt(mix, 28, 'high')
mix = np.tanh(mix / np.percentile(np.abs(mix), 99.7) * .95) * .84
mix *= (np.clip(t / .3, 0, 1) * np.clip((D - t) / 1.4, 0, 1) ** 1.3)[:, None]

from scipy.io import wavfile
wavfile.write(sys.argv[1] if len(sys.argv) > 1 else 'audio.wav', SR, (mix * 32767).astype(np.int16))
