"""Mix the 30-ish s stickman video soundtrack: Malay female VO + synthetic music bed + SFX.
Music is a placeholder; swap in licensed CapCut/TikTok music for the final edit.
Usage: python3 audio.py out.wav [vo_dir]   (vo_dir holds fit1..6.wav from vo_fit.py)
"""
import sys, wave, subprocess, os
import numpy as np

SR = 44100
DURS = [4.88, 5.5, 5.71, 4.71, 5.19, 6.22, 2.8]   # must match scene.html
RAW = [False] * 5 + [True, True]
ST = list(np.cumsum([0] + DURS[:-1]))
DUR = sum(DURS)
N = int(SR * DUR)
rng = np.random.default_rng(7)
mix = np.zeros((N, 2))
music = np.zeros((N, 2))
vo = np.zeros(N)

def at(i, lt5):
    """scene i, 5-second animation clock -> absolute seconds"""
    return ST[i] + (lt5 if RAW[i] else lt5 * DURS[i] / 5)

def note_hz(n):  # midi -> Hz
    return 440.0 * 2 ** ((n - 69) / 12)

def add(sig, t0, gain=1.0, pan=0.0, bus=None):
    bus = mix if bus is None else bus
    i0 = int(t0 * SR)
    if i0 >= N: return
    sig = sig[: N - i0]
    l, r = np.sqrt(0.5 * (1 - pan)), np.sqrt(0.5 * (1 + pan))
    bus[i0:i0 + len(sig), 0] += sig * gain * l
    bus[i0:i0 + len(sig), 1] += sig * gain * r

def addm(sig, t0, gain=1.0, pan=0.0):
    add(sig, t0, gain, pan, bus=music)

def tone(hz, dur, decay=3.0, harm=(1, .5, .25, .12), attack=.005):
    t = np.arange(int(dur * SR)) / SR
    s = sum(a * np.sin(2 * np.pi * hz * (k + 1) * t) for k, a in enumerate(harm))
    env = np.minimum(1, t / attack) * np.exp(-decay * t)
    return s * env

def noise(dur):
    return rng.standard_normal(int(dur * SR))

# ---------------- music ----------------
CH = {'Am': [57, 60, 64], 'F': [53, 57, 60], 'C': [48, 52, 55, 60], 'G': [55, 59, 62], 'Em': [52, 55, 59]}
# scenes 1-2: soft, slightly sad piano (Am F C G)
SAD_END = ST[2]; step = SAD_END / 4
for i, c in enumerate(['Am', 'F', 'C', 'G']):
    t0 = i * step
    for k, n in enumerate(CH[c]):
        addm(tone(note_hz(n), step + .1, decay=1.3), t0 + k * 0.06, 0.07)
    addm(tone(note_hz(CH[c][0] - 12), step + .1, decay=1.0, harm=(1, .3)), t0, 0.09)
    for k, n in enumerate([CH[c][-1] + 12, CH[c][1] + 12]):
        addm(tone(note_hz(n), 1.2, decay=2.5, harm=(1, .2)), t0 + step / 2 + k * 0.6, 0.035)

# scene 3 onward: upbeat (120 bpm, C G Am F, one bar = 2 s)
BPM = 120; beat = 60 / BPM
prog = ['C', 'G', 'Am', 'F']
bar = 0
while SAD_END + bar * 2.0 < DUR:
    t0 = SAD_END + bar * 2.0
    c = CH[prog[bar % 4]]
    addm(tone(note_hz(c[0] - 12), 2.0, decay=1.2, harm=(1, .6, .2)), t0, 0.11)       # bass
    for e in range(8):                                                               # plucks on 8ths
        n = c[[0, 1, 2, 1, 0, 2, 1, 2][e]] + 12
        addm(tone(note_hz(n), 0.35, decay=9, harm=(1, .4, .2)), t0 + e * beat / 2, 0.045, pan=(-.3 if e % 2 else .3))
    for b in range(4):                                                               # kick + hat + clap
        tb = t0 + b * beat
        tk = np.arange(int(.25 * SR)) / SR
        kick = np.sin(2 * np.pi * (50 + 90 * np.exp(-tk * 30)) * tk) * np.exp(-tk * 14)
        addm(kick, tb, 0.30)
        hat = noise(.05) * np.exp(-np.arange(int(.05 * SR)) / SR * 90)
        addm(np.diff(hat, prepend=0), tb + beat / 2, 0.05, pan=.2)
        if b % 2 == 1:
            clap = noise(.12) * np.exp(-np.arange(int(.12 * SR)) / SR * 30)
            addm(clap, tb, 0.05)
    bar += 1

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
    add(coin(), at(0, .35 + i * .38 + .3), .10, pan=-.2 + .1 * i)
add(chaching(), at(0, 2.25), .20)        # RM500 sticker
for i in range(1, 7):
    add(pop_sfx(), at(i, .05), .16)      # header card pops
add(pop_sfx(), at(1, 1.9), .12)          # thought bubble
add(sigh(), at(1, 2.1), .18)             # sigh
add(thud(), at(1, 3.85), .25)            # red X
add(whoosh(.8), ST[2] - .45, .30)        # mood flip
add(pop_sfx(), at(2, 2.3), .14)          # downpayment card
add(thud(), at(2, 3.5), .35)             # stamp
for t in [.6, 1.6, 2.6]:                 # checklist rows
    add(pop_sfx(), at(3, t), .16); add(coin(), at(3, t) + .02, .05)
add(chaching(), at(4, 1.3), .07)         # key sparkle
add(pop_sfx(), at(5, 1.6), .12)          # arrow
add(ding(), at(5, 1.95), .22)            # DM "RUMAH"
add(pop_sfx(), at(5, 3.65), .14)
for t in [.25, .55, .85]:                # follow / like / share icons
    add(pop_sfx(), at(6, t), .18)
add(ding(), at(6, 1.0), .12)

# ---------------- VO ----------------
vo_dir = sys.argv[2] if len(sys.argv) > 2 else None
# clarity chain: cut rumble, dip mud, lift presence, gentle compression
VO_FX = 'highpass=f=90,equalizer=f=280:t=q:w=1:g=-2.5,equalizer=f=3200:t=q:w=1.2:g=3.5,equalizer=f=7000:t=q:w=1:g=1.5,acompressor=threshold=-22dB:ratio=3:attack=5:release=90:makeup=2'
if vo_dir:
    for i in range(6):
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(vo_dir, f"fit{i+1}.wav"), "-af", VO_FX, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
        v = np.frombuffer(raw, np.int16).astype(np.float64) / 32768
        i0 = int(ST[i] * SR); v = v[: N - i0]
        vo[i0:i0 + len(v)] += v
    vo *= 0.92 / max(np.abs(vo).max(), 1e-6)
    # duck music under speech (smoothed envelope)
    env = np.convolve(np.abs(vo), np.ones(int(.05 * SR)) / int(.05 * SR), mode='same')
    speaking = np.clip(env / 0.03, 0, 1)
    k = int(.25 * SR); speaking = np.convolve(speaking, np.ones(k) / k, mode='same')
    music *= (1 - 0.7 * speaking)[:, None]
    mix *= (0.65 * (1 - 0.35 * speaking))[:, None]
mix += music * (1.5 if vo_dir else 1.0)
mix = np.tanh(mix * 1.4) / np.tanh(1.4) * 0.55 if vo_dir else mix
mix[:, 0] += vo; mix[:, 1] += vo

# master: fades, soft limit
fade = np.ones(N)
fi = int(.3 * SR); fo = int(1.0 * SR)
fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo)
mix *= fade[:, None]
mix = np.tanh(mix * 1.2) / np.tanh(1.2)
peak = np.abs(mix).max()
mix = mix / peak * 0.89
out = (mix * 32767).astype(np.int16)
with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
print('wrote', sys.argv[1])
