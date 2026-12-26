"""Bunyi sintetik: nota, SFX (dari stickman-rm500/audio.py)."""
import numpy as np
SR = 44100
rng = np.random.default_rng(7)

def note_hz(n):  # midi -> Hz
    return 440.0 * 2 ** ((n - 69) / 12)

def tone(hz, dur, decay=3.0, harm=(1, .5, .25, .12), attack=.005):
    t = np.arange(int(dur * SR)) / SR
    s = sum(a * np.sin(2 * np.pi * hz * (k + 1) * t) for k, a in enumerate(harm))
    env = np.minimum(1, t / attack) * np.exp(-decay * t)
    return s * env

def noise(dur):
    return rng.standard_normal(int(dur * SR))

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

VO_FX = 'highpass=f=90,equalizer=f=280:t=q:w=1:g=-2.5,equalizer=f=3200:t=q:w=1.2:g=3.5,equalizer=f=7000:t=q:w=1:g=1.5,acompressor=threshold=-22dB:ratio=3:attack=5:release=90:makeup=2'
