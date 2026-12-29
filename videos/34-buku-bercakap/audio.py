"""Campur suara + muzik + bunyi kesan. Masa bunyi ikut masa perkataan dalam fit.json.
Guna: python3 audio.py vo/final out/mix.wav
"""
import json, subprocess, sys, wave
import numpy as np
from synth import SR, VO_FX, chaching, coin, ding, noise, note_hz, pop_sfx, sigh, thud, tone, whoosh

D, OUT = sys.argv[1], sys.argv[2]
FIT = json.load(open(f"{D}/fit.json"))
PAD, HOLD_END = 0.08, 0.75                      # sama dengan scenes.js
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


# muzik ikut emosi: babak 1-2 petikan lembut dan perlahan; babak 3 ke atas ceria macam lagu kanak-kanak; babak 5 senyap untuk suara buku
CH = {"C": [48, 52, 55], "G": [55, 59, 62], "Am": [57, 60, 64], "F": [53, 57, 60], "Em": [52, 55, 59]}
petik = lambda n, d=1.4, k=3.2: tone(note_hz(n), d, decay=k, harm=(1, .35, .12))
T3 = ST[2]                                       # buku mula muncul
nb = 4; bar = T3 / nb                            # empat bar lembut, habis tepat bila buku muncul
for b in range(nb):
    c = CH[["Am", "F", "C", "G"][b % 4]]; t0 = b * bar
    add(music, tone(note_hz(c[0] - 12), bar, decay=.9, harm=(1, .3)), t0, .20)
    for e, n in enumerate([c[0], c[1], c[2], c[0] + 12, c[2], c[1]]):
        add(music, petik(n + 12), t0 + e * bar / 6, .11, .3 if e % 2 else -.3)
beat = 60 / 120
for b in range(int((TOTAL - T3) / (4 * beat)) + 1):
    t0, c = T3 + b * 4 * beat, CH[["C", "G", "Am", "F"][b % 4]]
    if t0 > TOTAL: break
    for k in range(4):
        x = np.arange(int(.22 * SR)) / SR
        if k % 2 == 0: add(music, np.sin(2 * np.pi * (52 + 80 * np.exp(-x * 30)) * x) * np.exp(-x * 14), t0 + k * beat, .22)
        else: add(music, noise(.09) * np.exp(-np.arange(int(.09 * SR)) / SR * 45), t0 + k * beat, .07)
        add(music, tone(note_hz(c[0] - 12), beat * .8, decay=4.5, harm=(1, .5, .2)), t0 + k * beat, .12)
        for n in c: add(music, tone(note_hz(n + 12), .22, decay=12, harm=(1, .5, .3)), t0 + (k + .5) * beat, .045)
    for e, n in enumerate([c[0] + 24, c[1] + 24, c[2] + 24, c[1] + 24, c[0] + 24, c[2] + 24, c[1] + 24, c[2] + 12]):
        add(music, tone(note_hz(n), .35, decay=9, harm=(1, .12, .3)), t0 + e * beat / 2, .05, .25 if e % 2 else -.25)
gt = np.arange(N) / SR                           # rendahkan muzik semasa buku bersuara dan semasa CTA
music *= np.interp(gt, [ST[4] - .25, ST[4] - .05, ST[5] - .1, ST[5] + .15, ST[7] - .2, ST[7] + .3], [1, .12, .12, 1, 1, .72])[:, None]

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

P = lambda s, *ks: [add(sfx, pop_sfx(), w(s, k) - .04, .26) for k in ks]
nada = lambda n, t0, g=.15: add(sfx, tone(note_hz(n), .5, decay=7), t0, g)
def lega(t0, g=.2): add(sfx, ding(), t0, g); harpa(t0 + .04, (67, 72, 76), .09)
def selak(t0, g=.35): add(sfx, kertas(.3), t0, g); add(sfx, whoosh(.3), t0 - .04, .15)
def tekan(t0): add(sfx, tik(900), t0, .5)
def mainan(t0, g=.2):                            # nada mainan sebelum buku bersuara
    for k, n in enumerate((79, 84)): add(sfx, tone(note_hz(n), .3, decay=10, harm=(1, .1, .25)), t0 + k * .1, g)
add(sfx, whoosh(.4), ST[1] - .2, .10); add(sfx, whoosh(.45), ST[2] - .28, .32); add(sfx, whoosh(.35), ST[3] - .2, .2); add(sfx, whoosh(.4), ST[6] - .25, .25); add(sfx, whoosh(.4), ST[7] - .25, .14)
# 1 hook: jaga, cari telefon, letak atas meja, meragam
P(1, 4); add(sfx, pop_sfx(), w(1, 8) + .05, .22); add(sfx, tone(note_hz(88), .2, decay=16), w(1, 9), .10); cop(w(1, 13) + .35, .35)
add(sfx, turun(.5), w(1, 14), .16); cop(w(1, 14), .6); sebak(w(1, 15))
# 2 serba salah: telefon ditolak perlahan
x = ax(1.3); add(sfx, noise(1.3)[:len(x)] * np.sin(np.pi * x / 1.3) ** 2, w(2, 3), .035); sebak(w(2, 9)); add(sfx, pop_sfx(), w(2, 12), .14); add(sfx, pop_sfx(), w(2, 15) - .04, .16)
# 3 buku muncul, buka, boleh bercakap
add(sfx, riser(.7), max(0, ST[2] - .7), .14); cop(ST[2] + .06, .6); add(sfx, whoosh(.35), w(3, 3) - .12, .3); lega(w(3, 4), .26); add(sfx, chaching(), w(3, 4) + .05, .07); selak(w(3, 6)); cop(w(3, 11), .8); mainan(w(3, 11) + .05, .15); harpa(w(3, 11) + .1, (72, 76, 79, 84))
# 4 jari menuju gambar
add(sfx, whoosh(.5), ST[3] + .15, .12); P(4, 5)
# 5 tekan: bunyi klik + nada mainan, kemudian suara buku
tekan(ST[4] + .0); mainan(ST[4] + .06, .24)
# 6 dua bahasa, ikut sebut
tekan(w(6, 2) - .03); cop(w(6, 2), .6); nada(72, w(6, 2), .16); tekan(w(6, 5) - .03); cop(w(6, 5), .6); nada(76, w(6, 5), .16); mainan(w(6, 9) - .1, .1); P(6, 11, 12); lega(w(6, 12), .16)
# 7 selak tema, cas
selak(w(7, 2)); P(7, 2); selak(w(7, 3) + .1); cop(w(7, 4), .5); add(sfx, whoosh(.45), w(7, 8), .2); tekan(w(7, 10)); cop(w(7, 10), .6)
for k, n in enumerate((67, 71, 74, 79)): nada(n, w(7, 10) + .06 + k * .11, .15)
lega(w(7, 11) + .1, .22)
# 8 CTA lembut
add(sfx, turun(.6), w(8, 6), .10); add(sfx, pop_sfx(), w(8, 10), .22); lega(w(8, 13), .14); harpa(w(8, 14), (60, 64, 67, 72)); add(sfx, whoosh(.4), w(8, 18), .2); cop(w(8, 20) + .1, .5); lega(w(8, 25) + .1, .2)

BUKU = {5}                                       # baris yang disebut oleh buku: bunyi macam pembesar suara kecil
FX_BUKU = 'highpass=f=420,lowpass=f=5200,equalizer=f=1900:t=q:w=1:g=5,acompressor=threshold=-22dB:ratio=4:attack=3:release=60:makeup=2'
for i in range(len(FIT)):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{D}/fit{i+1}.wav", "-af", FX_BUKU if i + 1 in BUKU else VO_FX, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.int16) / 32768
    m = np.abs(v) > .02; v = v * np.interp(i + 1, [1, 2, 3, 5, 8], [.095, .09, .128, .10, .112]) / np.sqrt(np.mean(v[m] ** 2))   # samakan kelantangan; babak sedih sedikit perlahan
    i0 = int(ST[i] * SR); v = v[: N - i0]; vo[i0:i0 + len(v)] += v
vo *= .9 / np.abs(vo).max()
k = int(.25 * SR)
env = purata(np.abs(vo), k // 5)
talk = purata(np.clip(env / .03, 0, 1), k)[:, None]
mix = np.tanh(music * 1.35 * (1 - .62 * talk) + sfx * (1 - .35 * talk)) * .6 + vo[:, None]
fo = int(.5 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix * 1.15); mix *= .89 / np.abs(mix).max()
with wave.open(OUT, "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype(np.int16).tobytes())
print("siap", OUT, round(TOTAL, 2), "saat; mula babak", [round(x, 2) for x in ST])
