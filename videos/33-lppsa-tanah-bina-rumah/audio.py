"""Campur suara + muzik + bunyi kesan. Masa bunyi ikut masa perkataan dalam fit.json.
Guna: python3 audio.py vo/final out/mix.wav
"""
import json, subprocess, sys, wave
import numpy as np
from synth import SR, VO_FX, chaching, coin, ding, noise, note_hz, pop_sfx, sigh, thud, tone, whoosh

D, OUT = sys.argv[1], sys.argv[2]
FIT = json.load(open(f"{D}/fit.json"))
PAD, HOLD_END = 0.12, 1.35                      # sama dengan scenes.js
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


# muzik ikut emosi babak, rentak kompang
def kompang(dum):
    """dum = pukulan tengah (rendah), tak = pukulan tepi (nyaring)"""
    x = np.arange(int((.28 if dum else .12) * SR)) / SR
    if dum: return np.sin(2 * np.pi * (105 + 60 * np.exp(-x * 45)) * x) * np.exp(-x * 17) + noise(.28)[:len(x)] * np.exp(-x * 90) * .35
    return (np.sin(2 * np.pi * 410 * x) * .45 + np.sin(2 * np.pi * 655 * x) * .3) * np.exp(-x * 42) + noise(.12)[:len(x)] * np.exp(-x * 60) * .6
# muzik rancak 132 bpm (sama dengan video 6)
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

def purata(x, n):                               # purata bergerak, sama hasil dengan np.convolve(..., "same") tapi jauh lebih pantas
    c = np.concatenate([[0], np.cumsum(x), np.full(n - 1, x.sum())]); m = np.arange(len(x)) + (n - 1) // 2 + 1
    return (c[m] - c[np.maximum(m - n, 0)]) / n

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

def guruh(d=1.8):
    x = ax(d); y = np.cumsum(noise(d)[:len(x)]); y = y - purata(y, 4000); return y / np.abs(y).max() * np.exp(-x * 2) * np.minimum(1, x * 60)
def kertas(d=.16):
    x = ax(d); return noise(d)[:len(x)] * np.sin(np.pi * x / d) * (.5 + .5 * np.sin(2 * np.pi * 34 * x))
def harpa(t0, nota, g=.12):
    for k, n in enumerate(nota): add(sfx, tone(note_hz(n), 1.6, decay=3, harm=(1, .3, .1)), t0 + k * .09, g, -.3 + .1 * k)
def cop(t0, g=.6): add(sfx, thud(), t0, g)
def menang(t0):
    add(sfx, ding(), t0, .24); add(sfx, chaching(), t0 + .05, .13)
def sebak(t0): add(sfx, tone(note_hz(45), 1.6, decay=2, harm=(1, .8, .5, .3)), t0, .17)
def tinta(t0, t1):
    t = t0
    while t < t1: add(sfx, kertas(.07), t, .09); t += .1

for k, s in enumerate(ST[1:], 2):                # tukar babak
    add(sfx, whoosh(.45), s - .28, .3)
nada = lambda n, t0, g=.15: add(sfx, tone(note_hz(n), .5, decay=7), t0, g)
def kira(t0, t1):
    t = t0
    while t < t1: add(sfx, tik(1200 + 600 * (t - t0)), t, .13); t += .06
P = lambda s, *ks: [add(sfx, pop_sfx(), w(s, k) - .04, .26) for k in ks]
# 1 hook: beli tanah, bina rumah, guna LPPSA, boleh ke tak?
add(sfx, boom(1.1), 0, .6); cop(0, 1); cop(w(1, 1), .9); add(sfx, riser(.45), w(1, 2) - .4, .18); cop(w(1, 2), 1); kira(w(1, 2), w(1, 3) + .2); menang(w(1, 3)); cop(w(1, 4) + .05, .9); add(sfx, loceng(.8), w(1, 5), .2)
P(1, 6, 8); add(sfx, riser(.6), w(1, 9) - .6, .24); cop(w(1, 9), 1); menang(w(1, 9)); harpa(w(1, 9), (60, 64, 67, 72)); add(sfx, scratch(.3), w(1, 10) - .05, .36); cop(w(1, 11), 1); cop(w(1, 13), .9); add(sfx, boom(1.2), w(1, 14), .55); cop(w(1, 14), 1); add(sfx, buzzer(.4), w(1, 14), .22); cop(w(1, 15), .9)
# 2 dua langkah, satu kelayakan
P(2, 0, 1); cop(w(2, 1), .8); cop(w(2, 3), .9); add(sfx, coin(), w(2, 4), .2); cop(w(2, 6), .9); menang(w(2, 8)); P(2, 9, 10); cop(w(2, 10), .8); add(sfx, riser(.45), w(2, 13) - .45, .2); cop(w(2, 13), 1); add(sfx, loceng(.9), w(2, 13), .24); harpa(w(2, 14), (60, 64, 67, 72))
# 3 langkah 1: geran individu
add(sfx, loceng(.9), ST[2] + .03, .28); cop(w(3, 1), 1); cop(w(3, 3), .8); tinta(w(3, 4) - .1, w(3, 5)); cop(w(3, 4), 1); cop(w(3, 6), .8); menang(w(3, 7)); cop(w(3, 8), .8); cop(w(3, 10), .9); menang(w(3, 10)); add(sfx, scratch(.26), w(3, 11) - .05, .32); cop(w(3, 12), .8); cop(w(3, 13), 1); add(sfx, buzzer(.4), w(3, 13), .24); add(sfx, boom(1.0), w(3, 14), .45)
# 4 maksimum 50%
add(sfx, scratch(.28), ST[3] + .02, .3); cop(w(4, 1), 1); cop(w(4, 3), .9); P(4, 4); cop(w(4, 5), .8); kira(w(4, 6), w(4, 9)); cop(w(4, 7), 1); add(sfx, boom(1.1), w(4, 9), .5); add(sfx, loceng(.8), w(4, 9), .22); cop(w(4, 11), .8)
# 5 contoh RM300,000
P(5, 0, 1); cop(w(5, 4), .9); add(sfx, chaching(), w(5, 4), .2); P(5, 5); cop(w(5, 6), .8); cop(w(5, 10), .9); add(sfx, coin(), w(5, 10), .24); P(5, 11); kira(w(5, 11), w(5, 14) + .2); cop(w(5, 13), .9); menang(w(5, 14)); harpa(w(5, 14), (60, 64, 67, 72))
# 6 luas tanah, satu lot, pertanian
P(6, 0, 1); add(sfx, riser(.5), w(6, 4) - .5, .2); cop(w(6, 2), .9); harpa(w(6, 4), (60, 64, 67)); add(sfx, scratch(.24), w(6, 5) - .04, .3); cop(w(6, 6), 1); add(sfx, buzzer(.3), w(6, 7), .18); add(sfx, ding(), w(6, 6), .2); P(6, 9); cop(w(6, 10), .8); cop(w(6, 11), .9); P(6, 12); add(sfx, loceng(.7), w(6, 14), .2)
# 7 langkah 2: geran dan cagaran
add(sfx, loceng(.9), ST[6] + .03, .28); cop(w(7, 1), 1); cop(w(7, 3), .8); tinta(w(7, 4) - .1, w(7, 5)); cop(w(7, 6), .9); menang(w(7, 6)); add(sfx, whoosh(.45), w(7, 10) - .2, .28); cop(w(7, 10), .9); cop(w(7, 12), 1); add(sfx, clang(900, .5), w(7, 12), .24)
# 8 pelan
tinta(ST[7] + .02, w(8, 2)); P(8, 0); cop(w(8, 3), 1); menang(w(8, 3)); cop(w(8, 4), .8); add(sfx, scratch(.26), w(8, 5) - .05, .32); cop(w(8, 7), .9); cop(w(8, 8), 1); add(sfx, buzzer(.35), w(8, 8), .22); P(8, 9, 10); cop(w(8, 12), 1); add(sfx, chaching(), w(8, 12), .22); add(sfx, boom(1.0), w(8, 13), .4)
# 9 rumusan
for k, q in ((0, 1), (1, 3), (2, 4)): cop(w(9, q), .8); nada(67 + 4 * k, w(9, q), .2)
menang(w(9, 4)); cop(w(9, 5), .8); cop(w(9, 7), 1); add(sfx, tik(), w(9, 7), .4); add(sfx, boom(1.0), w(9, 7), .35)
# 10 cari tanah kawasan utara
P(10, 0, 1); cop(w(10, 2), .9); add(sfx, riser(.5), w(10, 7) - .5, .2); cop(w(10, 7), 1); add(sfx, loceng(.8), w(10, 7), .2)
for k in range(3): add(sfx, pop_sfx(), w(10, 6) + k * .13, .28)
add(sfx, whoosh(.35), w(10, 8) - .2, .26); cop(w(10, 9), .9); cop(w(10, 10), 1); menang(w(10, 10)); harpa(w(10, 10), (60, 64, 67, 72))
# 11 bio + follow
add(sfx, whoosh(.35), ST[10], .16); add(sfx, tik(), w(11, 4) + .12, .5); menang(w(11, 4) + .15); add(sfx, tik(), w(11, 9) + .12, .5); add(sfx, pop_sfx(), w(11, 9) + .12, .3); menang(w(11, 9) + .15)

for i in range(len(FIT)):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{D}/fit{i+1}.wav", "-af", VO_FX, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.int16) / 32768
    i0 = int(ST[i] * SR); v = v[: N - i0]; vo[i0:i0 + len(v)] += v
vo *= .9 / np.abs(vo).max()
k = int(.25 * SR)
env = purata(np.abs(vo), k // 5)
talk = purata(np.clip(env / .03, 0, 1), k)[:, None]
mix = np.tanh(music * 1.35 * (1 - .62 * talk) + sfx * (1 - .35 * talk)) * .6 + vo[:, None]
fo = int(1.0 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix * 1.15); mix *= .89 / np.abs(mix).max()
with wave.open(OUT, "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype(np.int16).tobytes())
print("siap", OUT, round(TOTAL, 2), "saat; mula babak", [round(x, 2) for x in ST])
