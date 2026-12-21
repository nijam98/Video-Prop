"""Soundtrack for the Ecah x Bella Park stickman ad: VO + synthetic music bed + SFX (all generated here,
no third-party samples). Music follows the mood of each scene and ducks under the voice.
Usage: python3 audio.py sfx.json vo/fit.json vo/track.wav out.wav"""
import json, subprocess, sys, wave
import numpy as np

FIT = json.load(open(sys.argv[2]))
SR = 44100; DUR = FIT['dur']; N = int(SR * DUR)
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

def sparkle():
    out = np.zeros(int(1.0 * SR))
    for k, m in enumerate([96, 100, 103, 108]):
        s = tone(hz(m), .6, 7, (1, .25)); i = int(k * .05 * SR); out[i:i + len(s)] += s[: len(out) - i]
    return out * .4
def tick3():
    out = np.zeros(int(1.0 * SR))
    for k in range(6):
        s = tick(); i = int(k * .14 * SR); out[i:i + len(s)] += s
    return out
def run():
    out = np.zeros(int(1.2 * SR))
    for k in range(9):
        t = T(.06); s = np.sin(2 * np.pi * (220 + 60 * (k % 2)) * t) * np.exp(-t * 60); i = int(k * .12 * SR); out[i:i + len(s)] += s
    w = whoosh(1.2); return out * .8 + np.pad(w, (0, len(out)))[:len(out)] * .3
def suspense():
    d = 2.2; t = T(d); return sweep(110, 82, d) * .4 * np.minimum(1, t / .3) * np.minimum(1, (d - t) / .5) + tone(hz(40), d, .6, (1, .5)) * .4
def stinky():
    d = 1.4; t = T(d); f = 70 + 18 * np.sin(2 * np.pi * 5 * t)
    return lp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)), 10) * np.minimum(1, t / .05) * np.exp(-t * 1.5) * .45 + np.pad(buzz(), (0, int(d * SR)))[:int(d * SR)] * .6
def gag():
    d = .7; t = T(d); f = 260 + 60 * np.sin(2 * np.pi * 14 * t)
    return lp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.abs(np.sin(2 * np.pi * 4.5 * t)), 8) * np.exp(-t * 2) * .5
def aww():
    d = .9; t = T(d); f = hz(76) * (1 + .25 * np.sin(np.pi * t / d)) ; s = np.sin(2 * np.pi * np.cumsum(f) / SR)
    return (s + .3 * np.sin(4 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * t / d) * .35 + np.pad(sparkle(), (0, int(d * SR)))[:int(d * SR)] * .5
def open_():
    return np.concatenate([pop(), np.zeros(int(.05 * SR))]) [:int(.15 * SR)]
def spray():
    d = .5; t = T(d); x = noise(d); return (x - lp(x, 2)) * np.minimum(1, t / .02) * np.exp(-t * 4) * .6
def thunder():
    d = 2.0; t = T(d); return lp(noise(d), 60) * (np.exp(-t * 2.5) + .5 * np.exp(-np.abs(t - .3) * 8)) * 2.5 + np.pad(boom(), (0, int(d * SR)))[:int(d * SR)] * .5
def crack():
    d = .35; t = T(d); return (noise(d) * np.exp(-t * 25) * .8 + np.sin(2 * np.pi * 180 * t) * np.exp(-t * 18)) * .9
def stomp():
    out = np.zeros(int(1.0 * SR))
    for k in range(3):
        s = thud(); i = int(k * .3 * SR); out[i:i + len(s)] += s
    return out
def gasp():
    d = .45; t = T(d); x = lp(noise(d), 3); return x * np.sin(np.pi * t / d) * (t / d) * .8
def flex():
    return np.concatenate([riser() * .7, impact()])
def cash():
    out = np.zeros(int(1.2 * SR)); a = tone(hz(100), .8, 5, (1, .4, .2)) * .6; b = tone(hz(105), .9, 4, (1, .4)) * .6
    out[:len(a)] += a; i = int(.08 * SR); out[i:i + len(b)] += b[: len(out) - i]
    out[:int(.1 * SR)] += lp(noise(.1), 2) * .5; return out
def wahwah():
    out = np.zeros(int(2.6 * SR))
    for k, m in enumerate([58, 57, 56]):
        s = tone(hz(m), .5, 1.5, (1, .7, .5, .3)); i = int(k * .45 * SR); out[i:i + len(s)] += s
    t = T(1.1); f = hz(55) * (1 + .03 * np.sin(2 * np.pi * 6 * t)); s = sum(a * np.sin(2 * np.pi * f * (k + 1) * t) for k, a in enumerate((1, .7, .5, .3))) * np.exp(-t * 1.2)
    i = int(1.35 * SR); out[i:i + len(s)] += s[: len(out) - i]
    return lp(out, 4) * .5
def shutter():
    out = np.zeros(int(.35 * SR)); t = T(.03)
    for k, d in enumerate([0, .09]):
        s = noise(.03) * np.exp(-t * 160) + np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 200) * .5; i = int(d * SR); out[i:i + len(s)] += s
    return out * .8
def cricket():
    out = np.zeros(int(2.4 * SR))
    for k in range(5):
        t = T(.22); s = np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 30 * t) > 0) * np.sin(np.pi * t / .22); i = int(k * .48 * SR); out[i:i + len(s)] += s
    return out * .35
GAIN = {'boom': .75, 'slam': .6, 'impact': .6, 'whoosh': .35, 'riser': .4, 'pop': .3, 'boing': .35, 'scratch': .45, 'buzz': .18,
        'fart': .55, 'inflate': .35, 'groan': .3, 'alarm': .3, 'shine': .35, 'ding': .3, 'chime': .4, 'tick': .25, 'tick2': .28, 'thud': .55,
        'sparkle': .3, 'tick3': .3, 'run': .45, 'suspense': .5, 'stinky': .45, 'gag': .3, 'aww': .4, 'open': .5, 'spray': .4, 'thunder': .55,
        'crack': .5, 'stomp': .5, 'gasp': .3, 'flex': .5, 'cash': .45, 'wahwah': .55, 'shutter': .35, 'cricket': .3}
FN = {**{k: globals()[k] for k in GAIN if k != 'open'}, 'open': open_}
cues = json.load(open(sys.argv[1]))
for i, c in enumerate(cues):
    add(sfx_bus, FN[c['type']](), c['t'], GAIN[c['type']], pan=((i % 3) - 1) * .25)

# ---------------- music (by mood) ----------------
def kick(g=1): t = T(.28); return np.sin(2 * np.pi * (48 + 100 * np.exp(-t * 32)) * t) * np.exp(-t * 11) * g
def hat(): t = T(.05); x = noise(.05); return (x - lp(x, 3)) * np.exp(-t * 90)
def clap(): t = T(.16); return lp(noise(.16), 2) * (np.exp(-t * 30) + .5 * np.exp(-np.abs(t - .012) * 400))
def pluck(m, d=.35): return tone(hz(m), d, 9, (1, .5, .25, .1))
def pad(ch, d, g=.5): return sum(tone(hz(x), d, .5, (1, .25), attack=.15) for x in ch) * g

def seg(mood, a, b):
    bus = np.zeros((N, 2))
    def put(sig, t0, gain, pan=0.):
        if a <= t0 < b: add(bus, sig, t0, gain, pan)
    if mood in ('happy', 'sweet', 'cta'):
        BPM = {'happy': 116, 'sweet': 100, 'cta': 124}[mood]; beat = 60 / BPM; bar = 4 * beat
        PROG = [[60, 64, 67], [65, 69, 72], [67, 71, 74], [57, 60, 64]] if mood != 'cta' else [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]]
        k = 0
        while a + k * bar < b:
            tb0 = a + k * bar; ch = PROG[k % 4]
            for q in range(4):
                tb = tb0 + q * beat
                if mood != 'sweet' or q % 2 == 0: put(kick(.8 if mood == 'happy' else 1), tb, .45 if mood != 'cta' else .55)
                put(hat(), tb + beat / 2, .12, .25)
                if q % 2 == 1 and mood != 'sweet': put(clap(), tb, .2, -.1)
                put(tone(hz(ch[0] - 24), beat * .9, 3, (1, .6, .25)), tb + (beat / 2 if mood == 'cta' else 0), .2)
            for e in range(8):
                m = ch[[0, 1, 2, 1, 2, 0, 1, 2][e]] + (12 if mood != 'sweet' else 24)
                put(pluck(m), tb0 + e * beat / 2, .08 if mood != 'sweet' else .06, -.35 if e % 2 else .35)
            put(pad(ch, bar), tb0, .07 if mood != 'sweet' else .1)
            k += 1
    elif mood == 'sneaky':
        beat = 60 / 96; line_ = [45, 48, 52, 51, 50, 48, 47, 44]
        k = 0
        while a + k * beat / 2 < b:
            put(tone(hz(line_[k % 8]), .16, 14, (1, .6, .3)), a + k * beat / 2, .28, -.2 if k % 2 else .2)
            if k % 4 == 0: put(kick(.5), a + k * beat / 2, .35)
            if k % 8 == 6: put(pluck(line_[k % 8] + 24, .2), a + k * beat / 2, .06)
            k += 1
        put(pad([45, 52, 57], b - a + .3), a, .1)
    elif mood == 'drama':
        put(pad([38, 45, 50, 53], b - a + .3, .7), a, .16)
        beat = 60 / 70; k = 0
        while a + k * beat < b:
            put(thud(), a + k * beat, .45 if k % 2 == 0 else .25); k += 1
        d = b - a; t = T(d); trem = lp(noise(d), 20) * (.5 + .5 * np.sin(2 * np.pi * 9 * t)) * np.minimum(1, t / 1.5)
        put(trem, a, .05)
    elif mood == 'hype':
        beat = 60 / 140; k = 0
        while a + k * beat < b:
            put(kick(1.2), a + k * beat, .6)
            if k % 2 == 1: put(clap(), a + k * beat, .3)
            put(hat(), a + k * beat + beat / 2, .15, .3); put(hat(), a + k * beat + beat / 4, .08, -.3)
            k += 1
        put(sweep(55, 41, min(1.5, b - a), 1.2), a, .45)
    elif mood == 'sad':
        beat = 60 / 72; bar = 4 * beat; PROG = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]; k = 0
        while a + k * bar < b:
            ch = PROG[k % 4]; put(pad(ch, bar, .6), a + k * bar, .14)
            for e in range(4): put(tone(hz(ch[e % 3] + 12), 1.2, 2.5, (1, .4)), a + k * bar + e * beat, .07)
            k += 1
    # fade edges
    ia, ib = int(a * SR), min(N, int(b * SR)); f = int(.12 * SR)
    env = np.zeros(N); env[ia:ib] = 1
    env[ia:ia + f] = np.linspace(0, 1, len(env[ia:ia + f])); env[max(ia, ib - f):ib] = np.linspace(1, 0, len(env[max(ia, ib - f):ib]))
    return bus * env[:, None]

S = FIT['scenes']; L = FIT['lines']
SEGS = [('drama', S[0][0], S[0][1]), ('sad', S[1][0], S[1][1]),
        ('sneaky', S[2][0], L[6]['start']), ('happy', L[6]['start'], S[2][1]), ('sweet', S[3][0], S[3][1]),
        ('sweet', S[4][0], L[12]['start']), ('hype', L[12]['start'], L[14]['start'] - .1), ('cta', L[14]['start'] - .1, S[4][1])]
for mood, a, b in SEGS: music += seg(mood, a, b)
fade = np.ones(N); fi = int((DUR - 1.2) * SR); fade[fi:] = np.linspace(1, 0, N - fi)
music *= fade[:, None]

# ---------------- VO + duck ----------------
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[3], "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
vo = np.frombuffer(raw, np.float32)[:N]; vo = np.pad(vo, (0, N - len(vo)))
env = np.convolve(np.abs(vo), np.ones(int(.12 * SR)) / int(.12 * SR), mode='same')
duck = 1 - .55 * np.clip(env / .05, 0, 1)
MUSIC_GAIN = .38  # background music level (halved for the final)
SFX_GAIN = .5     # sound effects level (halved for the final)
mix = music * duck[:, None] * MUSIC_GAIN + sfx_bus * SFX_GAIN + np.stack([vo, vo], 1) * 1.05
mix /= max(1e-6, np.max(np.abs(mix))) / .97
with wave.open(sys.argv[4], "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype(np.int16).tobytes())
print("ok", sys.argv[4])
