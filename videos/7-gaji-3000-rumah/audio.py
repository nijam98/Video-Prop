"""Campur suara + muzik + bunyi kesan. Masa bunyi ikut masa perkataan dalam fit.json.
Guna: python3 audio.py vo/final out/mix.wav
"""
import json, subprocess, sys, wave
import numpy as np
from synth import SR, VO_FX, chaching, coin, ding, noise, note_hz, pop_sfx, sigh, thud, tone, whoosh

D, OUT = sys.argv[1], sys.argv[2]
FIT = json.load(open(f"{D}/fit.json"))
PAD, HOLD_END = 0.12, 1.5                       # sama dengan scenes.js
DUR = [x["len"] + PAD for x in FIT]; DUR[-1] += HOLD_END - PAD
ST = list(np.cumsum([0] + DUR[:-1])); TOTAL = sum(DUR); N = int(SR * TOTAL)
w = lambda s, k: ST[s - 1] + FIT[s - 1]["words"][k][0]
music, sfx, vo = np.zeros((N, 2)), np.zeros((N, 2)), np.zeros(N)


def add(bus, sig, t0, gain=1.0, pan=0.0):
    i0 = max(0, int(t0 * SR))
    if i0 >= N: return
    sig = sig[: N - i0]
    bus[i0:i0 + len(sig), 0] += sig * gain * np.sqrt(.5 * (1 - pan))
    bus[i0:i0 + len(sig), 1] += sig * gain * np.sqrt(.5 * (1 + pan))


# muzik rancak 132 bpm dengan rentak kompang
def kompang(dum):
    """dum = pukulan tengah (rendah), tak = pukulan tepi (nyaring)"""
    x = np.arange(int((.28 if dum else .12) * SR)) / SR
    if dum: return np.sin(2 * np.pi * (105 + 60 * np.exp(-x * 45)) * x) * np.exp(-x * 17) + noise(.28)[:len(x)] * np.exp(-x * 90) * .35
    return (np.sin(2 * np.pi * 410 * x) * .45 + np.sin(2 * np.pi * 655 * x) * .3) * np.exp(-x * 42) + noise(.12)[:len(x)] * np.exp(-x * 60) * .6
CH = {"C": [48, 52, 55], "G": [55, 59, 62], "Am": [57, 60, 64], "F": [53, 57, 60]}
beat = 60 / 132
POLA = "D.ttD.t.D.ttDtDt"                       # 16 langkah satu bar
for b in range(int(TOTAL / (4 * beat)) + 1):
    t0, c = b * 4 * beat, CH[["C", "Am", "F", "G"][b % 4]]
    for k in range(4):
        x = np.arange(int(.25 * SR)) / SR
        add(music, np.sin(2 * np.pi * (50 + 100 * np.exp(-x * 30)) * x) * np.exp(-x * 13), t0 + k * beat, .30)
        add(music, tone(note_hz(c[0] - 12), beat * .5, decay=5, harm=(1, .7, .3)), t0 + (k + .5) * beat, .13)
        for n in c: add(music, tone(note_hz(n + 12), .2, decay=13, harm=(1, .5, .3)), t0 + (k + .5) * beat, .035)
        if k % 2: add(music, noise(.14) * np.exp(-np.arange(int(.14 * SR)) / SR * 26), t0 + k * beat, .06)
    for e in range(16):
        p = POLA[e]
        if p != ".": add(music, kompang(p == "D"), t0 + e * beat / 4, .17 if p == "D" else .085, -.35 if e % 2 else .35)
    for e, n in enumerate([c[0] + 24, c[2] + 12, c[1] + 24, c[2] + 12, c[0] + 24, c[1] + 24, c[2] + 24, c[1] + 24]):
        add(music, tone(note_hz(n), .28, decay=11, harm=(1, .3, .15)), t0 + e * beat / 2, .038, .25 if e % 2 else -.25)

# ---- bunyi hook (dicipta sendiri, bebas hak cipta) ----
def ax(d): return np.arange(int(d * SR)) / SR
def boom(d=1.3):                                  # dentuman rendah gaya treler
    x = ax(d); return np.tanh((np.sin(2 * np.pi * (38 * x + 9 * (1 - np.exp(-x * 14)))) * np.exp(-x * 3.2) + noise(d)[:len(x)] * np.exp(-x * 22) * .7) * 2.2)
def riser(d):                                     # bunyi naik menuju hentakan
    x = ax(d); p = x / d; ph = 2 * np.pi * np.cumsum(180 * 2 ** (p * 2.6)) / SR
    return (np.sin(ph) * .4 + np.sign(np.sin(ph * 1.007)) * .10 + noise(d)[:len(x)] * p * .55) * p ** 2 * (1 - .5 * (np.sin(2 * np.pi * (6 + 14 * p) * x) > 0))
def scratch(d=.34):                               # geseran piring hitam
    x = ax(d); fr = 500 + 1900 * np.abs(np.sin(2 * np.pi * 4.6 * x)); return (np.sign(np.sin(2 * np.pi * np.cumsum(fr) / SR)) * .3 + noise(d)[:len(x)] * .7) * np.sin(np.pi * x / d) ** .5
def clang(hz, d=.9):                              # dentingan besi
    x = ax(d); return sum(np.sin(2 * np.pi * hz * r * x) * np.exp(-x * (5 + 3 * k)) for k, r in enumerate((1, 1.48, 2.13, 2.76, 3.9))) * .3
def loceng(d=1.0):                                # loceng gelanggang
    return clang(820, d) + clang(1235, d) * .6
def tik(hz=1500):                                 # klik gelendong slot
    x = ax(.035); return (np.sin(2 * np.pi * hz * x) * .6 + noise(.035)[:len(x)] * .5) * np.exp(-x * 140)
def buzzer(d=.42):                                # bunyi salah
    x = ax(d); return np.sign(np.sin(2 * np.pi * 118 * x)) * .5 * np.exp(-x * 2.2) + np.sign(np.sin(2 * np.pi * 156 * x)) * .3 * np.exp(-x * 2.2)
def krek(d=.26):                                  # tuil ditarik
    x = ax(d); return noise(d)[:len(x)] * (np.sin(2 * np.pi * 46 * x) > .3) * np.exp(-x * 6)
def gunting():
    x = ax(.09); return noise(.09)[:len(x)] * np.exp(-x * 45)
def hon(d=.32):                                   # hon kereta
    x = ax(d); return (np.sign(np.sin(2 * np.pi * 392 * x)) + np.sign(np.sin(2 * np.pi * 494 * x))) * .25 * np.minimum(1, (d - x) * 30)
def turun(d=.6):                                  # nombor jatuh
    x = ax(d); return np.sin(2 * np.pi * np.cumsum(900 * 2 ** (-2.4 * x / d)) / SR) * .5 * (1 - x / d)

# babak 1: mesin slot
g = [w(1, 5) - .02, w(1, 5) + .16, w(1, 6) + .1]; no, jom = w(1, 7), w(1, 9)
add(sfx, boom(.9), 0, .5); add(sfx, krek(), .04, .4)
t = .12
while t < g[2]: add(sfx, tik(1300 + 500 * (int(t * 40) % 2)), t, .2, .3 if int(t * 20) % 2 else -.3); t += .062
add(sfx, riser(g[2] - .1), .1, .26)
for n, h in enumerate(g): add(sfx, ding(), h, .26, -.4 + .4 * n); add(sfx, thud(), h, .42)
i0, i1 = int((no - .12) * SR), int((jom - .08) * SR); music[i0:i1] *= .05              # muzik putus pada JANGAN TEKA
add(sfx, scratch(.2), no - .22, .32); add(sfx, buzzer(), w(1, 8) + .38, .16)
add(sfx, boom(.9), jom + .22, .45); add(sfx, chaching(), jom + .05, .2)
for n in range(6): add(sfx, coin(), jom + .1 + n * .07, .1, -.5 + .2 * n)

# bunyi kesan ikut aksi
for s in ST[1:]: add(sfx, whoosh(.45), s - .28, .3); add(sfx, pop_sfx(), s + .05, .16)
def cop(t0, g=.6): add(sfx, thud(), t0, g)
def menang(t0):
    add(sfx, ding(), t0, .24); add(sfx, chaching(), t0 + .05, .15)
    for i in range(5): add(sfx, coin(), t0 + .1 + i * .09, .09, -.4 + .2 * i)
def kira(t0, t1, naik=True):                      # detik pembilang
    t = t0
    while t < t1: p = (t - t0) / (t1 - t0); add(sfx, tik(900 + 900 * (p if naik else 1 - p)), t, .16); t += .055
cop(w(2, 2), .5)
for h in (w(2, 5), w(2, 5) + .16, w(2, 6), w(2, 6) + .2): add(sfx, pop_sfx(), h, .22)
add(sfx, riser(max(.3, w(2, 10) - w(2, 8))), w(2, 8), .2); add(sfx, ding(), w(2, 10), .24); cop(w(2, 10), .6)
cop(w(3, 5), .55); add(sfx, pop_sfx(), w(3, 9), .24); kira(w(3, 12), w(3, 13) + .3); menang(w(3, 13) + .3)
hit = w(4, 6) + .04
add(sfx, hon(), w(4, 2) + .3, .14, .5); add(sfx, whoosh(.3), hit - .3, .3, .5); add(sfx, boom(1.2), hit, .85); add(sfx, clang(430, .7), hit, .28); add(sfx, turun(), hit + .1, .2); cop(w(4, 8), .6)
music[int((hit - .1) * SR):int((hit + .35) * SR)] *= .1
cop(w(5, 1) + .1, .7); add(sfx, pop_sfx(), w(5, 2), .24); kira(w(5, 5), w(5, 8) + .3, False); add(sfx, turun(), w(5, 6), .14); add(sfx, tone(note_hz(45), .5, decay=4, harm=(1, .8, .6, .5)), w(5, 8) + .3, .16); cop(w(5, 8) + .3, .5)
for d in (0, .14): add(sfx, tone(note_hz(82), .13, decay=12), w(6, 0) + d, .14)
cop(w(6, 2), .5); add(sfx, buzzer(.25), w(6, 4), .07); cop(w(6, 5), .5); menang(w(6, 11)); add(sfx, pop_sfx(), w(6, 14) - .1, .24); add(sfx, pop_sfx(), w(6, 14) + .18, .24)
for i, k in enumerate((3, 7, 11)): add(sfx, whoosh(.25), w(7, k) - .18, .24, .5); cop(w(7, k) + .1, .5); add(sfx, tone(note_hz(67 + 4 * i), .5, decay=6), w(7, k) + .1, .14)
for d in (0, .12): add(sfx, gunting(), w(7, 6) + .1 + d, .3, .3)
add(sfx, buzzer(.25), w(7, 10), .08); menang(w(7, 15))
t = w(8, 1)
while t < w(8, 8): add(sfx, tik(2100), t, .07, .2); t += .11
cop(w(8, 3), .6); add(sfx, ding(), w(8, 7), .2)
add(sfx, pop_sfx(), w(8, 11) + .1, .3); menang(w(8, 11) + .13)

for i in range(len(FIT)):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{D}/fit{i+1}.wav", "-af", VO_FX, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.int16) / 32768
    i0 = int(ST[i] * SR); v = v[: N - i0]; vo[i0:i0 + len(v)] += v
vo *= .9 / np.abs(vo).max()
k = int(.25 * SR)
def purata(x, n):                               # purata bergerak, sama hasil dengan np.convolve(..., "same") tapi jauh lebih pantas
    c = np.concatenate([[0], np.cumsum(x), np.full(n - 1, x.sum())]); m = np.arange(len(x)) + (n - 1) // 2 + 1
    return (c[m] - c[np.maximum(m - n, 0)]) / n
env = purata(np.abs(vo), k // 5)
talk = purata(np.clip(env / .03, 0, 1), k)[:, None]
mix = np.tanh(music * 1.35 * (1 - .62 * talk) + sfx * (1 - .35 * talk)) * .6 + vo[:, None]
fo = int(1.0 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix * 1.15); mix *= .89 / np.abs(mix).max()
with wave.open(OUT, "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype(np.int16).tobytes())
print("siap", OUT, round(TOTAL, 2), "saat; mula babak", [round(x, 2) for x in ST])
