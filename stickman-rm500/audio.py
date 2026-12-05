"""Synthesize a placeholder music bed + SFX for the 30 s stickman preview.
Replace with licensed CapCut/TikTok music and a real VO in the final edit.
Usage: python3 audio.py out.wav
"""
import sys, wave
import numpy as np

SR = 44100
DUR = 30.0
N = int(SR * DUR)
rng = np.random.default_rng(7)
mix = np.zeros((N, 2))

def note_hz(n):  # midi -> Hz
    return 440.0 * 2 ** ((n - 69) / 12)

def add(sig, t0, gain=1.0, pan=0.0):
    i0 = int(t0 * SR)
    if i0 >= N: return
    sig = sig[: N - i0]
    l, r = np.sqrt(0.5 * (1 - pan)), np.sqrt(0.5 * (1 + pan))
    mix[i0:i0 + len(sig), 0] += sig * gain * l
    mix[i0:i0 + len(sig), 1] += sig * gain * r

def tone(hz, dur, decay=3.0, harm=(1, .5, .25, .12), attack=.005):
    t = np.arange(int(dur * SR)) / SR
    s = sum(a * np.sin(2 * np.pi * hz * (k + 1) * t) for k, a in enumerate(harm))
    env = np.minimum(1, t / attack) * np.exp(-decay * t)
    return s * env

def noise(dur):
    return rng.standard_normal(int(dur * SR))

# ---------------- music ----------------
CH = {'Am': [57, 60, 64], 'F': [53, 57, 60], 'C': [48, 52, 55, 60], 'G': [55, 59, 62], 'Em': [52, 55, 59]}
# 0-10 s: soft, slightly sad piano (Am F C G, 2.5 s each)
for i, c in enumerate(['Am', 'F', 'C', 'G']):
    t0 = i * 2.5
    for k, n in enumerate(CH[c]):
        add(tone(note_hz(n), 2.6, decay=1.3), t0 + k * 0.06, 0.07)
    add(tone(note_hz(CH[c][0] - 12), 2.6, decay=1.0, harm=(1, .3)), t0, 0.09)
    for k, n in enumerate([CH[c][-1] + 12, CH[c][1] + 12]):
        add(tone(note_hz(n), 1.2, decay=2.5, harm=(1, .2)), t0 + 1.25 + k * 0.6, 0.035)

# 10-30 s: upbeat (120 bpm, C G Am F, one bar = 2 s)
BPM = 120; beat = 60 / BPM
prog = ['C', 'G', 'Am', 'F']
for bar in range(10):
    t0 = 10 + bar * 2.0
    c = CH[prog[bar % 4]]
    add(tone(note_hz(c[0] - 12), 2.0, decay=1.2, harm=(1, .6, .2)), t0, 0.11)       # bass
    for e in range(8):                                                               # plucks on 8ths
        n = c[[0, 1, 2, 1, 0, 2, 1, 2][e]] + 12
        add(tone(note_hz(n), 0.35, decay=9, harm=(1, .4, .2)), t0 + e * beat / 2, 0.045, pan=(-.3 if e % 2 else .3))
    for b in range(4):                                                               # kick + hat + clap
        tb = t0 + b * beat
        tk = np.arange(int(.25 * SR)) / SR
        kick = np.sin(2 * np.pi * (50 + 90 * np.exp(-tk * 30)) * tk) * np.exp(-tk * 14)
        add(kick, tb, 0.30)
        hat = noise(.05) * np.exp(-np.arange(int(.05 * SR)) / SR * 90)
        add(np.diff(hat, prepend=0), tb + beat / 2, 0.05, pan=.2)
        if b % 2 == 1:
            clap = noise(.12) * np.exp(-np.arange(int(.12 * SR)) / SR * 30)
            add(clap, tb, 0.05)

# ---------------- SFX ----------------
def pop_sfx():
    t = np.arange(int(.12 * SR)) / SR
    return np.sin(2 * np.pi * (300 + 900 * t / .12) * t) * np.exp(-t * 35)

def chaching():
    s = np.zeros(int(.9 * SR))
    t = np.arange(len(s)) / SR
    for hz, d in [(2637, .0), (3136, .08), (3951, .16)]:
        seg = tone(hz, .8, decay=6, harm=(1, .3, .1))
        i = int(d * SR); m = min(len(seg), len(s) - i); s[i:i + m] += seg[:m]
    clank = noise(.08) * np.exp(-np.arange(int(.08 * SR)) / SR * 50)
    s[: len(clank)] += clank * .6
    return s

def coin():
    a = tone(2093, .35, decay=12, harm=(1, .4))
    b = np.concatenate([np.zeros(int(.06 * SR)), tone(2794, .29, decay=12, harm=(1, .4))])
    m = min(len(a), len(b))
    return a[:m] + b[:m]

def whoosh(d=.7):
    n = noise(d)
    t = np.arange(len(n)) / SR
    env = np.sin(np.pi * t / d) ** 2
    # crude rising band: blend low-passed and high-passed noise over time
    lp = np.convolve(n, np.ones(30) / 30, mode='same')
    hp = n - lp
    return (lp * (1 - t / d) * 2 + hp * (t / d)) * env

def ding():
    return tone(1568, 1.5, decay=3, harm=(1, .5, .2, .1)) + .6 * tone(2349, 1.5, decay=3.5, harm=(1, .3))

def thud():
    t = np.arange(int(.3 * SR)) / SR
    return np.sin(2 * np.pi * (90 + 120 * np.exp(-t * 25)) * t) * np.exp(-t * 12) + noise(.3) * np.exp(-t * 40) * .3

def sigh():
    n = noise(1.0); t = np.arange(len(n)) / SR
    lp = np.convolve(n, np.ones(60) / 60, mode='same')
    return lp * np.sin(np.pi * t) ** 2

for i in range(5):                       # notes landing (scene 1)
    add(coin(), .35 + i * .38 + .3, .10, pan=-.2 + .1 * i)
add(chaching(), 2.25, .22)               # RM500 sticker
for t in [5.05, 10.05, 15.05, 20.05, 25.05]:
    add(pop_sfx(), t, .16)               # header card pops
add(sigh(), 7.0, .25)                    # sigh
add(pop_sfx(), 6.9, .12)                 # thought bubble
add(thud(), 8.85, .25)                   # red X
add(whoosh(.8), 9.6, .30)                # mood flip
add(pop_sfx(), 12.3, .14)                # downpayment card
add(thud(), 13.5, .35)                   # stamp
for t in [15.6, 16.6, 17.6]:
    add(pop_sfx(), t, .16); add(coin(), t + .02, .05)
add(chaching(), 21.3, .08)               # key sparkle
add(ding(), 26.9, .22)                   # DM "RUMAH"
add(pop_sfx(), 28.2, .14)

# master: fades, soft limit
fade = np.ones(N)
fi = int(.3 * SR); fo = int(1.0 * SR)
fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo)
mix *= fade[:, None]
mix = np.tanh(mix * 1.6) / np.tanh(1.6)
peak = np.abs(mix).max()
mix = mix / peak * 0.89
out = (mix * 32767).astype(np.int16)
with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
print('wrote', sys.argv[1])
