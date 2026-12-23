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


# muzik ikut emosi babak, rentak kompang
def kompang(dum):
    """dum = pukulan tengah (rendah), tak = pukulan tepi (nyaring)"""
    x = np.arange(int((.28 if dum else .12) * SR)) / SR
    if dum: return np.sin(2 * np.pi * (105 + 60 * np.exp(-x * 45)) * x) * np.exp(-x * 17) + noise(.28)[:len(x)] * np.exp(-x * 90) * .35
    return (np.sin(2 * np.pi * 410 * x) * .45 + np.sin(2 * np.pi * 655 * x) * .3) * np.exp(-x * 42) + noise(.12)[:len(x)] * np.exp(-x * 60) * .6
CH = {"Am": [57, 60, 64], "F": [53, 57, 60], "C": [48, 52, 55], "G": [55, 59, 62], "Dm": [50, 53, 57], "E": [52, 56, 59]}
BPM = 108; beat = 60 / BPM; BAR = 4 * beat
# setiap babak: (tenaga dram, piano lembut, pad, progresi)
RASA = [(1, .5, .3, "C G Am F"), (.95, .4, .3, "C G Am F"), (.6, .9, .6, "Am F C G"), (.95, .5, .3, "C G Am F"), (1, .5, .3, "F G C Am"),
        (.8, .5, .6, "Am F Dm E"), (.75, .3, .9, "Am Am Dm E"), (.7, 1.1, .8, "F G C Am"), (1, .6, .3, "C G Am F")]
POLA = "D.ttD.t.D.ttDtDt"
for b in range(int(TOTAL / BAR) + 1):
    t0 = b * BAR; i = max(k for k in range(len(ST)) if ST[k] <= t0 + BAR * .35)
    dr, pn, pad, prog = RASA[i]; c = CH[prog.split()[b % 4]]
    for n in c:                                  # pad perlahan
        add(music, tone(note_hz(n), BAR * 1.15, decay=.5, harm=(1, .25, .08), attack=.35), t0, .045 * pad)
    for e, n in enumerate([c[0], c[1], c[2], c[0] + 12, c[2], c[1], c[2], c[0] + 12]):
        add(music, tone(note_hz(n + 12), .9, decay=4.5, harm=(1, .35, .12, .05)), t0 + e * beat / 2, .075 * pn, .25 if e % 2 else -.25)
    if dr:
        for k in range(4):
            x = np.arange(int(.25 * SR)) / SR
            add(music, np.sin(2 * np.pi * (50 + 100 * np.exp(-x * 30)) * x) * np.exp(-x * 13), t0 + k * beat, .28 * dr)
            add(music, tone(note_hz(c[0] - 12), beat * .5, decay=5, harm=(1, .7, .3)), t0 + (k + .5) * beat, .12 * dr)
            if k % 2: add(music, noise(.14) * np.exp(-np.arange(int(.14 * SR)) / SR * 26), t0 + k * beat, .055 * dr)
        for e in range(16):
            p = POLA[e]
            if p != ".": add(music, kompang(p == "D"), t0 + e * beat / 4, (.15 if p == "D" else .075) * dr, -.35 if e % 2 else .35)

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
    add(sfx, whoosh(.45), s - .28, .16 if k == 3 else .3)
# 1 hook: satu jadi lima
add(sfx, boom(.9), 0, .45); add(sfx, kertas(.25), .02, .3)
for k in range(5): add(sfx, pop_sfx(), w(1, 2) + k * .06, .16, -.4 + .2 * k)
add(sfx, riser(w(1, 8) - w(1, 5)), w(1, 5), .24)
for k in range(4): add(sfx, kertas(.15), w(1, 5) + k * .17, .3)
bo = w(1, 8); music[int((bo - .15) * SR):int((bo + .1) * SR)] *= .1; add(sfx, boom(1), bo, .55); menang(bo + .05)
for k in range(5): add(sfx, tone(note_hz([72, 76, 79, 84, 88][k]), .4, decay=7), bo + .05 + k * .07, .13, -.4 + .2 * k)
cop(w(1, 10) + .06, .8)
# 2 sempadan lawan bahagian
add(sfx, buzzer(.25), w(2, 0), .12); cop(ST[1] + .1, .5); cop(w(2, 2), .5)
for k in range(5): add(sfx, tik(700 + 80 * k), w(2, 4) + k * .07, .24, -.4 + .2 * k)
add(sfx, buzzer(.3), w(2, 8), .1); cop(w(2, 11), .55)
for k in range(5): add(sfx, pop_sfx(), w(2, 13) + k * .12, .22, -.4 + .2 * k)
menang(w(2, 17))
# 3 kumpul nama, pusaka
cop(w(3, 0) + .14, .5)
for k in range(4): add(sfx, ding(), w(3, 2) + .08 + k * .28, .1); add(sfx, tik(1500), w(3, 2) + .08 + k * .28, .2)
sebak(w(3, 7)); cop(w(3, 9) + .06, .8); add(sfx, kertas(.2), w(3, 9) + .06, .2); add(sfx, tik(1800), w(3, 13), .2); harpa(w(3, 14), [60, 64, 67, 72], .11)
# 4 juruukur
cop(w(4, 0) + .14, .5)
for k in range(5): add(sfx, tik(420), w(4, 2) - .05 + k * .13, .2, -.6 + .15 * k)
add(sfx, clang(900, .4), w(4, 3), .12)
t = w(4, 5)
while t < w(4, 8): add(sfx, tone(note_hz(88), .06, decay=20), t, .12, .3); t += .17
for k in range(5): add(sfx, kertas(.1), w(4, 8) - .1 + k * .12, .25, -.4 + .2 * k)
for d in (0, .14): add(sfx, tone(note_hz(82), .13, decay=12), w(4, 10) + d, .15)
for k in range(5): add(sfx, pop_sfx(), w(4, 12) + k * .08, .18, -.4 + .2 * k)
cop(w(4, 14) + .06, .7)
# 5 dokumen
cop(w(5, 0) + .14, .5)
for k in (3, 7, 9, 13): add(sfx, kertas(.16), w(5, k) - .05, .3); add(sfx, tik(1500), w(5, k) + .15, .22); add(sfx, ding(), w(5, k) + .15, .1)
for k in range(4): add(sfx, whoosh(.3), w(5, 16) - .1 + k * .08, .14, .1 * k)
cop(w(5, 18) + .06, .9); menang(w(5, 18) + .1)
# 6 majoriti dan 28 hari
add(sfx, buzzer(), w(6, 3), .14); cop(w(6, 5), .4)
for k in range(3): add(sfx, tone(note_hz([67, 71, 74][k]), .4, decay=7), w(6, 7) + k * .08, .14)
cop(w(6, 9) + .06, .7); add(sfx, kertas(.25), w(6, 11), .3)
h0, h1 = w(6, 14), w(6, 17) + .1
for k in range(28): add(sfx, tik(900 + 25 * k), h0 + k * (h1 - h0) / 28, .15)
add(sfx, loceng(.8), h1, .16)
# 7 mahkamah
sebak(ST[6] + .1); add(sfx, boom(1.1), w(7, 4), .6)
for k in range(3): cop(w(7, 6) + .12 + k * .16, .7); add(sfx, chaching(), w(7, 6) + .12 + k * .16, .08)
cop(w(7, 7) + .06, .6)
hit = w(7, 13); music[int((hit - .1) * SR):int((hit + .3) * SR)] *= .15; cop(hit, 1); add(sfx, clang(260, .5), hit, .2); add(sfx, boom(1.1), hit, .5); cop(hit + .22, .5)
# 8 geran siap, pagar tak payah
for k in range(5): add(sfx, tone(note_hz([72, 74, 76, 79, 84][k]), .4, decay=7), w(8, 1) + k * .12, .14, -.4 + .2 * k)
menang(w(8, 3)); add(sfx, pop_sfx(), w(8, 6), .2)
for k in range(4): cop(w(8, 7) + k * .07, .3)
cop(w(8, 12), .5); add(sfx, turun(.4), w(8, 12) + .05, .16); harpa(w(8, 16), [60, 64, 67, 72, 76, 79], .13); add(sfx, ding(), w(8, 18), .2)
# 9 komen + follow
t = w(9, 0)
while t < w(9, 9) - .1: add(sfx, tik(2100), t, .07, .2); t += .1
cop(w(9, 9), .6); add(sfx, pop_sfx(), w(9, 13) + .1, .3); menang(w(9, 13) + .13)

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
