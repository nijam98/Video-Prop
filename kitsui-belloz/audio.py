"""Soundtrack for the Kitsui Belloz stickman ad: VO + synthetic music bed + SFX (all generated here,
no third-party samples). Music ducks under the voice.
Usage: python3 audio.py sfx.json vo/track.wav out.wav"""
import json, subprocess, sys, wave
import numpy as np

SR = 44100; DUR = 30.0; N = int(SR * DUR)
rng = np.random.default_rng(11)
sfx_bus = np.zeros((N, 2)); music = np.zeros((N, 2))

def add(bus, sig, t0, gain=1.0, pan=0.0):
    i0 = int(t0 * SR)
    if i0 >= N or i0 < 0: return
    sig = sig[: N - i0]
    l, r = np.sqrt(.5 * (1 - pan)), np.sqrt(.5 * (1 + pan))
    bus[i0:i0 + len(sig), 0] += sig * gain * l; bus[i0:i0 + len(sig), 1] += sig * gain * r
T = lambda d: np.arange(int(d * SR)) / SR
def tone(hz, dur, decay=3.0, harm=(1, .5, .25, .12), attack=.005):
    t = T(dur); s = sum(a * np.sin(2 * np.pi * hz * (k + 1) * t) for k, a in enumerate(harm))
    return s * np.minimum(1, t / attack) * np.exp(-decay * t)
def sweep(f0, f1, dur, decay=0.0, shape='sin'):
    t = T(dur); f = f0 * (f1 / f0) ** (t / dur); ph = 2 * np.pi * np.cumsum(f) / SR
    w = np.sin(ph) if shape == 'sin' else np.sign(np.sin(ph)) * .6 + np.sin(ph) * .4
    return w * np.exp(-decay * t)
noise = lambda d: rng.standard_normal(int(d * SR))
def lp(x, k): return np.convolve(x, np.ones(k) / k, mode='same')
hz = lambda m: 440.0 * 2 ** ((m - 69) / 12)

# ---------------- SFX ----------------
def boom():
    t = T(1.6); s = np.sin(2 * np.pi * (38 + 70 * np.exp(-t * 6)) * t) * np.exp(-t * 2.2)
    return s + lp(noise(1.6), 40) * np.exp(-t * 5) * 1.2
def slam():
    t = T(.5); return np.sin(2 * np.pi * (60 + 140 * np.exp(-t * 30)) * t) * np.exp(-t * 9) + noise(.5) * np.exp(-t * 28) * .5
def impact():
    return boom() * .7 + np.pad(tone(hz(84), 1.2, 3, (1, .5, .3)), (0, int(.4 * SR))) * .25
def whoosh(d=.55):
    x = noise(d); t = T(d); env = np.sin(np.pi * t / d) ** 2; l = lp(x, 25)
    return (l * (1 - t / d) * 2 + (x - l) * (t / d) * .7) * env
def riser():
    d = .45; t = T(d); return (lp(noise(d), 6) * .6 + sweep(300, 2400, d) * .25) * (t / d) ** 2
def pop():
    t = T(.1); return np.sin(2 * np.pi * (350 + 1100 * t / .1) * t) * np.exp(-t * 38)
def boing():
    t = T(.7); f = 180 + 120 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 3); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4)
def scratch():
    t = T(.38); f = 900 * (1 + .8 * np.sin(2 * np.pi * 7 * t)); return (lp(noise(.38), 3) * .5 + .4 * np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR))) * np.exp(-t * 3) * .6
def buzz():
    d = 2.0; t = T(d); f = 220 + 25 * np.sin(2 * np.pi * 3 * t)
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .3 * (.5 + .5 * np.sin(2 * np.pi * 1.6 * t) ** 2)
    return lp(s, 6) * np.minimum(1, t / .2) * np.minimum(1, (d - t) / .4)
def fart():
    d = .75; t = T(d); f = 95 + 30 * np.sin(2 * np.pi * 13 * t) - 30 * t / d
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .5 + np.sin(2 * np.pi * np.cumsum(f) / SR) * .5
    return lp(s * (1 + .4 * np.sin(2 * np.pi * 31 * t)), 4) * np.minimum(1, t / .03) * np.exp(-t * 1.8) * .8
def inflate():
    d = .7; t = T(d); return (sweep(200, 700, d) * .3 + lp(noise(d), 4) * .2) * np.minimum(1, t / .1)
def groan():
    d = .8; t = T(d); f = 160 * np.exp(-t * .9) * (1 + .03 * np.sin(2 * np.pi * 6 * t))
    return lp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)), 12) * np.sin(np.pi * t / d) * .5
def alarm():
    out = np.zeros(int(.9 * SR))
    for k in range(3):
        s = tone(hz(88), .22, 4, (1, .4, .2)) + tone(hz(83), .22, 4, (1, .4)) * .6; i = int(k * .28 * SR); out[i:i + len(s)] += s[: len(out) - i]
    return out * .6
def shine():
    out = np.zeros(int(1.4 * SR))
    for k, m in enumerate([84, 88, 91, 96, 100]):
        s = tone(hz(m), 1.0, 4, (1, .3)); i = int(k * .06 * SR); out[i:i + len(s)] += s[: len(out) - i]
    return out * .45
def ding(): return tone(hz(91), 1.2, 3, (1, .5, .2)) * .6 + tone(hz(98), 1.2, 3.5, (1, .3)) * .4
def chime(): return shine() * 1.1 + np.pad(ding(), (0, int(.2 * SR)))[: int(1.4 * SR)] * .6
def tick(): t = T(.05); return np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 120) * .7
def tick2(): a = tone(hz(96), .25, 14, (1, .3)) * .5; a[:int(.1 * SR)] += pop() * .6; return a
def thud(): t = T(.4); return np.sin(2 * np.pi * (70 + 90 * np.exp(-t * 25)) * t) * np.exp(-t * 10)
GAIN = {'boom': .75, 'slam': .6, 'impact': .6, 'whoosh': .35, 'riser': .4, 'pop': .3, 'boing': .35, 'scratch': .4, 'buzz': .18,
        'fart': .55, 'inflate': .35, 'groan': .3, 'alarm': .3, 'shine': .35, 'ding': .3, 'chime': .4, 'tick': .25, 'tick2': .28, 'thud': .55}
cues = json.load(open(sys.argv[1]))
for i, c in enumerate(cues):
    add(sfx_bus, globals()[c['type']](), c['t'], GAIN[c['type']], pan=((i % 3) - 1) * .25)

# ---------------- music ----------------
BPM = 124; beat = 60 / BPM; bar = 4 * beat
def kick(g=1): t = T(.28); return np.sin(2 * np.pi * (48 + 100 * np.exp(-t * 32)) * t) * np.exp(-t * 11) * g
def hat(): t = T(.05); x = noise(.05); return (x - lp(x, 3)) * np.exp(-t * 90)
def clap(): t = T(.16); return lp(noise(.16), 2) * (np.exp(-t * 30) + .5 * np.exp(-np.abs(t - .012) * 400))
# 0–11 s: tense (minor drone + pulse); 11–30 s: bright upbeat
for k in range(int(11 / beat)):
    tb = k * beat
    add(music, kick(.8 if k % 2 == 0 else .45), tb, .5)
    if k % 2 == 1: add(music, hat(), tb, .12, .2)
for c0, m in [(0, 40), (5, 38), (8, 41)]:
    d = {0: 5, 5: 3, 8: 3}[c0]
    s = sum(tone(hz(x), d + .3, .25, (1, .35, .15), attack=.25) for x in (m, m + 7, m + 12, m + 15)) * .7
    add(music, s, c0, .22)
for k in range(int(11 / (beat / 2))):  # ticking staccato
    add(music, tone(hz([64, 64, 67, 63][k % 4] + 12), .12, 25, (1, .3)), k * beat / 2, .05, .3 if k % 2 else -.3)
PROG = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]]  # C G Am F
t0 = 11.0; b = 0
while t0 + b * bar < DUR:
    tb0 = t0 + b * bar; ch = PROG[b % 4]
    for q in range(4):
        tb = tb0 + q * beat
        add(music, kick(), tb, .55)
        add(music, hat(), tb + beat / 2, .14, .25)
        if q % 2 == 1: add(music, clap(), tb, .22, -.1)
        add(music, tone(hz(ch[0] - 24), beat * .9, 3, (1, .6, .25)), tb + beat / 2, .22)  # offbeat bass
    for e in range(8):
        m = ch[[0, 1, 2, 1, 2, 0, 1, 2][e]] + 12
        add(music, tone(hz(m), .3, 10, (1, .45, .2)), tb0 + e * beat / 2, .07, -.35 if e % 2 else .35)
    s = sum(tone(hz(x), bar, .6, (1, .2), attack=.02) for x in ch) * .5
    add(music, s, tb0, .08)
    b += 1
fade = np.ones(N); fi = int(29.2 * SR); fade[fi:] = np.linspace(1, 0, N - fi)
music *= fade[:, None]

# ---------------- VO + duck ----------------
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[2], "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
vo = np.frombuffer(raw, np.float32)[:N]; vo = np.pad(vo, (0, N - len(vo)))
env = np.convolve(np.abs(vo), np.ones(int(.12 * SR)) / int(.12 * SR), mode='same')
duck = 1 - .55 * np.clip(env / .05, 0, 1)
mix = music * duck[:, None] * 1.0 + sfx_bus + np.stack([vo, vo], 1) * 1.05
mix /= max(1e-6, np.max(np.abs(mix))) / .97
with wave.open(sys.argv[3], "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype(np.int16).tobytes())
print("ok", sys.argv[3])
