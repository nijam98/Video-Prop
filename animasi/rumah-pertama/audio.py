"""Muzik dan kesan bunyi asli, disintesis penuh (tiada sampel, tiada isu hak cipta). 120 BPM."""
import sys, wave
import numpy as np
SR, D = 44100, 46
N = SR * D; rng = np.random.default_rng(4)
mus, fx, rev = np.zeros((N, 2)), np.zeros((N, 2)), np.zeros((N, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
T = lambda d: np.arange(int(d * SR)) / SR
def put(bus, s, at, v=1, pan=0, wet=0):
    i = int(at * SR); s = s[:max(0, N - i)] * v
    st = np.stack([s * np.sqrt((1 - pan) / 2), s * np.sqrt((1 + pan) / 2)], 1)
    bus[i:i + len(s)] += st; rev[i:i + len(s)] += st * wet
def lp(x, f):  # penapis lulus rendah dalam domain frekuensi
    X = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X / (1 + (q / f) ** 4) ** .5, len(x))
def bp(x, a, b): return lp(x, b) - lp(x, a)
noise = lambda d: rng.uniform(-1, 1, int(d * SR))
def mar(m, d=.9): t = T(d); f = hz(m); return (np.sin(2*np.pi*f*t) * np.exp(-5*t) + .35*np.sin(2*np.pi*f*3.93*t) * np.exp(-18*t) + .12*np.sin(2*np.pi*f*9.2*t)*np.exp(-45*t)) * np.minimum(1, t/.002)
def bass(m, d): t = T(d); f = hz(m); return np.tanh(1.6*np.sin(2*np.pi*f*t) + .3*np.sin(4*np.pi*f*t)) * np.minimum(1, t/.008) * np.minimum(1, (d-t)/.04) * np.exp(-1.2*t)
def pad(ms, d):
    t = T(d); s = sum(np.sin(2*np.pi*hz(m)*k*t + m) * (.5 if k > 1 else 1) / k for m in ms for k in (1, 1.004, 2)); return s * np.minimum(1, t/.35) * np.minimum(1, (d-t)/.4) / len(ms)
def kick(): t = T(.32); return np.sin(2*np.pi*(48*t + 95*(1-np.exp(-32*t))/32)) * np.exp(-11*t)
def clap(): t = T(.22); return bp(noise(.22), 900, 5200) * (np.exp(-22*t) + .6*np.exp(-160*np.abs(t-.012)))
def shk(): t = T(.07); x = noise(.07); return (x - lp(x, 6500)) * np.exp(-55*t)
def whoosh(d=.6, a=300, b=5000): t = T(d); return bp(noise(d), a, b) * np.sin(np.pi*t/d)**2
def thud(v=1): t = T(.4); return np.sin(2*np.pi*(52*t + 70*(1-np.exp(-28*t))/28)) * np.exp(-10*t) + .5*lp(noise(.4), 900) * np.exp(-28*t)
def pop(f=520): t = T(.13); return np.sin(2*np.pi*(f*t + 900*t*t*2)) * np.exp(-26*t)
def bell(m, d=1.8): t = T(d); f = hz(m); return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-c*t) for a, r, c in ((1,1,2.6),(.5,2.76,5),(.25,5.4,9)))

ch = [([60,64,67,71],36),([59,62,67,74],43),([57,60,64,67],45),([57,60,65,69],41)]
mel = [76,None,79,76,None,74,72,None, 74,None,79,74,None,71,74,None, 72,None,76,79,None,76,72,None, 77,None,76,72,None,69,72,74]
put(mus, pad([45,52,57,60], 4.2), 0, .16, wet=.4)                     # pembuka muram
for i in range(8): put(mus, mar(45 + (i % 2)*7), i*.5, .16, wet=.3)
for bar in range(2, 22):
    t0 = bar*2.0; notes, root = ch[(bar-2) % 4]; brk = bar in (17, 18); end = bar >= 21
    full = bar >= 4 and not brk and not end
    put(mus, pad(notes, 2.3), t0, .13 if not brk else .19, wet=.5)
    if end: continue
    for e in range(8):
        t = t0 + e*.25
        put(mus, mar(notes[[0,2,1,3,2,1,3,2][e]] + 12), t, .11 if full else .08, pan=.4*(-1)**e, wet=.25)
        m = mel[((bar-2) % 4)*8 + e]
        if m and full and bar % 4 in (0, 1, 3): put(mus, mar(m + (12 if bar >= 19 else 0), 1.2), t, .2, pan=-.1, wet=.35)
        if full: put(mus, shk(), t + (.012 if e % 2 else 0), .16 if e % 2 else .08, pan=.3)
    if not brk:
        for b, d in ((0,.7),(.75,.22),(1,.45),(1.5,.45)): put(mus, bass(root + (12 if b == 1.5 else 0), d), t0+b, .27)
        for b in ((0,.5,1,1.5) if full else (0,1)): put(mus, kick(), t0+b, .5)
        if full:
            for b in (.5, 1.5): put(mus, clap(), t0+b, .3, wet=.2)
for i, m in enumerate([60,67,72,76,79,84]): put(mus, bell(m, 3), 44 + i*.09, .09, pan=(i-2.5)/4, wet=.6)

# kesan bunyi, waktu mesti sama dengan L dan babak dalam scene.js
for i in range(9): put(fx, bp(noise(.13), 1500, 7000) * np.sin(2*np.pi*42*T(.13)), i*.238 + .04, .28, pan=-.2); put(fx, pop(900), i*.238 + .17, .07)
put(fx, whoosh(.9), 3.8, .75, wet=.2)
for t in (8, 14, 20, 26, 34): put(fx, whoosh(.45, 700, 6000), t-.15, .3)
for i in range(5): put(fx, pop(420+i*70), 5.65+i*.12, .16)
for t in (9.5, 10, 10.5): put(fx, thud(), t+.2, .7)
for c in range(8): put(fx, mar(84 + [0,2,4,5,7,9,11,12][c], .3), 15+c*.05, .1, pan=c/6-.6)
for r in range(9): put(fx, thud()[:6000], 16+r*.13, .22); put(fx, pop(300+r*35), 16.05+r*.13, .1)
put(fx, whoosh(.95, 1500, 6000), 18.35, .3)
for i, t in enumerate((21.5, 22.5, 23.5)): put(fx, thud(), t+.2, .7); put(fx, bell(79+[0,4,7][i], .9), t, .12, wet=.4)
for i in range(14): put(fx, pop(500+i*30), 26.85+i*.065, .07)
put(fx, whoosh(.35, 300, 4000), 28.68, .5); put(fx, thud(), 29, 1.2, wet=.25); put(fx, clap(), 29, .5, wet=.3)
for i, m in enumerate((79, 84, 88)): put(fx, bell(m, 1.4), 29.08+i*.07, .12, wet=.5)
for i in range(5): put(fx, pop(480+i*60), 30+i*.5, .22, pan=[-.4,0,.4,-.4,.4][i])
put(fx, thud(), 32.5, .4)
sc = bp(noise(1), 2500, 7500); put(fx, sc * np.abs(np.sin(2*np.pi*4.2*T(1))), 35.2, .22, pan=-.4)
put(fx, bell(91, 1), 36.25, .14, wet=.5); put(fx, whoosh(.8, 800, 7000), 36.9, .3, wet=.2)
for t in (37.76, 37.86): put(fx, bp(noise(.05), 1200, 6000) * np.exp(-70*T(.05)), t, .9)
put(fx, thud(), 38, .5)
for i, m in enumerate((72,76,79,84,88,91)): put(fx, bell(m, 2), 38+i*.06, .11, pan=(i-2.5)/3, wet=.6)
for i in range(6): put(fx, bp(noise(.05), 300, 1800) * np.exp(-60*T(.05)), 38.75+i*.3, .3)

L = int(1.6*SR); ir = rng.normal(size=(L, 2)) * np.exp(-4.2*T(1.6))[:L, None]; ir /= np.sqrt((ir**2).sum(0))
n = 1 << 22; wet = np.fft.irfft(np.fft.rfft(rev, n, 0) * np.fft.rfft(ir, n, 0), n, 0)[:N]
x = np.tanh((mus + .85*fx + .5*wet) * 1.35); x *= np.clip((D - np.arange(N)/SR) / 1.2, 0, 1)[:, None]; x *= .89 / np.abs(x).max()
with wave.open(sys.argv[1], "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype("<i2").tobytes())
