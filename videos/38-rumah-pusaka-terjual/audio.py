"""Campur suara + muzik + bunyi kesan. Masa bunyi ikut masa perkataan dalam fit.json.
Guna: python3 audio.py vo/final out/mix.wav
"""
import json, os, subprocess, sys, wave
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
# 1 hook depan: korang ada rumah pusaka / busuk? saya boleh settle
add(sfx, boom(1.2), 0, .65); cop(.04, 1); add(sfx, scratch(.3), .08, .24); cop(w(1, 2), .8); cop(w(1, 3), 1); add(sfx, clang(420, .7), w(1, 3), .2); cop(w(1, 5), .8); cop(w(1, 6), 1); add(sfx, buzzer(.35), w(1, 6), .2); P(1, 7); cop(w(1, 8), .9); cop(w(1, 10), 1); add(sfx, ding(), w(1, 10), .2); add(sfx, whoosh(.35), w(1, 11) - .12, .32); cop(w(1, 12), .8); add(sfx, riser(.4), w(1, 13) - .4, .24); cop(w(1, 13), 1); add(sfx, boom(1.2), w(1, 13), .5); menang(w(1, 13)); add(sfx, whoosh(.5), w(1, 14) - .1, .36); [add(sfx, tik(1500), w(1, 14) + k * .1, .4) for k in range(6)]; cop(w(1, 15), 1)
# 2 hook: rumah hantu, tak boleh jual, terjual!
def seram(t0, d=1.6):                             # nada seram menggeletar
    x = ax(d); hz = 520 + 60 * np.sin(2 * np.pi * 1.1 * x); add(sfx, np.sin(2 * np.pi * np.cumsum(hz * (1 + .02 * np.sin(2 * np.pi * 6 * x))) / SR) * np.sin(np.pi * x / d) * .5, t0, .2)
add(sfx, boom(1.2), ST[1], .5); add(sfx, guruh(1.8), ST[1], .3); seram(ST[1] + .1, 1.7); cop(w(2, 1), .9); P(2, 4); cop(w(2, 5), 1); add(sfx, boom(1.0), w(2, 5), .5); P(2, 6); cop(w(2, 8), 1); add(sfx, buzzer(.45), w(2, 8), .26); add(sfx, riser(.55), w(2, 12) - .55, .26); cop(w(2, 12), 1); add(sfx, boom(1.3), w(2, 12), .55); menang(w(2, 12)); harpa(w(2, 12), (60, 64, 67, 72)); cop(w(2, 13), .9)
# 3 masalah 1
add(sfx, loceng(.8), ST[2] + .05, .2); cop(ST[2] + .1, 1); cop(w(3, 3), .9); add(sfx, clang(420, .7), w(3, 3), .2); add(sfx, kertas(), w(3, 5), .3); cop(w(3, 7), .9); cop(w(3, 8), .8); P(3, 9); add(sfx, kertas(), w(3, 9), .3); cop(w(3, 12), .8); cop(w(3, 13), .9); add(sfx, turun(.6), w(3, 14), .24)
# 4 masalah 2
add(sfx, loceng(.8), ST[3] + .05, .2); cop(ST[3] + .1, 1); cop(w(4, 4), .9); [add(sfx, tone(note_hz(84 - 3 * k), .12, decay=22), w(4, 5) + k * .13, .16) for k in range(3)]; cop(w(4, 5), .8); add(sfx, kertas(.3), w(4, 6), .3); cop(w(4, 6), .8); P(4, 8); seram(w(4, 10), .8); cop(w(4, 10), .7); add(sfx, scratch(.25), w(4, 11) - .05, .3); cop(w(4, 11), 1); add(sfx, whoosh(.7), w(4, 11), .42)
# 5 jangan pening, saya boleh buat semua
cop(ST[4] + .08, .9); add(sfx, scratch(.3), w(5, 2) - .06, .3); cop(w(5, 2), 1); add(sfx, whoosh(.4), w(5, 3) - .15, .35); cop(w(5, 5), 1); add(sfx, boom(1.0), w(5, 5), .45); menang(w(5, 6)); harpa(w(5, 6), (60, 64, 67, 72)); add(sfx, kertas(), w(5, 7), .3); cop(w(5, 8), .8); cop(w(5, 10), .8); cop(w(5, 11), 1); add(sfx, chaching(), w(5, 11), .18); [add(sfx, tik(1300 + 150 * k), w(5, 12) + k * .06, .4) for k in range(5)]; cop(w(5, 13), 1)
# 6 langkah 1 dokumen
add(sfx, loceng(.8), ST[5] + .05, .2); cop(ST[5] + .1, 1); P(6, 2); cop(w(6, 3), .8); [cop(w(6, k), .8) for k in (4, 6, 9)]; add(sfx, kertas(), w(6, 4), .3); add(sfx, kertas(), w(6, 6), .3); add(sfx, kertas(), w(6, 9), .3); [add(sfx, tik(1400 + 200 * k), w(6, 11) + k * .07, .4) for k in range(3)]; menang(w(6, 11))
# 7 langkah 2 mohon pusaka
add(sfx, loceng(.8), ST[6] + .05, .2); cop(ST[6] + .1, 1); P(7, 2); cop(w(7, 3), .9); add(sfx, kertas(), w(7, 3), .3); P(7, 5); [add(sfx, thud(), w(7, 7) + k * .17, .8) for k in range(2)]; add(sfx, whoosh(.3), w(7, 8) - .1, .25); add(sfx, kertas(.2), w(7, 10), .3); cop(w(7, 11), 1); cop(w(7, 12), 1); menang(w(7, 12))
# 8 langkah 3 tukar nama
add(sfx, loceng(.8), ST[7] + .05, .2); cop(ST[7] + .1, 1); P(8, 2); cop(w(8, 3), .8); add(sfx, kertas(), w(8, 5), .3); cop(w(8, 7), .9); add(sfx, riser(.35), w(8, 10) - .35, .2); cop(w(8, 10), 1); menang(w(8, 10)); harpa(w(8, 10), (60, 64, 67, 72)); cop(w(8, 12), .8); cop(w(8, 14), 1); add(sfx, ding(), w(8, 14), .2)
# 9 langkah 4 renovate, busuk jadi wangi
add(sfx, loceng(.8), ST[8] + .05, .2); cop(ST[8] + .1, 1); P(9, 2); cop(w(9, 3), .8); [add(sfx, thud(), w(9, 4) + k * .2, .7) for k in range(3)]; add(sfx, ding(), w(9, 5), .16); [add(sfx, kertas(.2), w(9, 6) + k * .22, .26) for k in range(3)]; add(sfx, ding(), w(9, 7), .16); [add(sfx, gunting(), w(9, 8) + k * .13, .4) for k in range(5)]; cop(w(9, 11), 1); add(sfx, buzzer(.4), w(9, 11), .22); [add(sfx, kertas(.12), w(9, 12) + k * .15, .3) for k in range(3)]; cop(w(9, 14), 1); menang(w(9, 14)); harpa(w(9, 14), (64, 67, 71, 76))
# 10 langkah 5 pembeli, hutang langsai
add(sfx, loceng(.8), ST[9] + .05, .2); cop(ST[9] + .1, 1); P(10, 2); [add(sfx, pop_sfx(), w(10, 3) + k * .12, .26) for k in range(3)]; cop(w(10, 4), 1); add(sfx, ding(), w(10, 4), .2); cop(w(10, 5), 1); add(sfx, clang(420, .7), w(10, 5), .2); cop(w(10, 6), .8); [add(sfx, coin(), w(10, 7) + k * .09, .14) for k in range(4)]; cop(w(10, 8), 1); menang(w(10, 8)); add(sfx, chaching(), w(10, 10), .16)
# 11 terjual, waris lega
P(11, 0); cop(w(11, 2), 1); add(sfx, boom(1.1), w(11, 2), .5); menang(w(11, 2)); P(11, 3); add(sfx, chaching(), w(11, 4), .2); [add(sfx, coin(), w(11, 4) + .1 + k * .1, .14) for k in range(4)]; cop(w(11, 6), .8); harpa(w(11, 7), (60, 64, 67, 72)); cop(w(11, 10), 1); add(sfx, ding(), w(11, 10), .2)
# 12 rumah korang + save
P(12, 0); cop(w(12, 3), 1); add(sfx, buzzer(.3), w(12, 3), .18); [cop(w(12, k), .8) for k in (4, 6, 7)]; add(sfx, whoosh(.3), w(12, 8) - .1, .28); cop(w(12, 10), 1); menang(w(12, 11)); harpa(w(12, 11), (60, 64, 67, 72)); add(sfx, scratch(.25), w(12, 12) - .05, .3); cop(w(12, 12), 1); cop(w(12, 14), 1); add(sfx, tik(), w(12, 15), .4); cop(w(12, 15), 1); menang(w(12, 15)); add(sfx, boom(1.0), w(12, 15), .35)
# 13 bio + follow
add(sfx, whoosh(.35), ST[12], .16); add(sfx, tik(), w(13, 4) + .12, .5); menang(w(13, 4) + .15); add(sfx, tik(), w(13, 9) + .12, .5); add(sfx, pop_sfx(), w(13, 9) + .12, .3); menang(w(13, 9) + .15)

for i in range(len(FIT)):
    if not os.path.exists(f"{D}/fit{i+1}.wav"): continue      # versi tanpa suara
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{D}/fit{i+1}.wav", "-af", VO_FX, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.int16) / 32768
    i0 = int(ST[i] * SR); v = v[: N - i0]; vo[i0:i0 + len(v)] += v
vo *= .9 / max(np.abs(vo).max(), 1e-9)
k = int(.25 * SR)
env = purata(np.abs(vo), k // 5)
talk = purata(np.clip(env / .03, 0, 1), k)[:, None]
mix = np.tanh(music * 1.35 * (1 - .62 * talk) + sfx * (1 - .35 * talk)) * .6 + vo[:, None]
fo = int(1.0 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix * 1.15); mix *= .89 / np.abs(mix).max()
with wave.open(OUT, "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype(np.int16).tobytes())
print("siap", OUT, round(TOTAL, 2), "saat; mula babak", [round(x, 2) for x in ST])
