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
RASA = [(1, .5, .4, "C G Am F"), (.95, .5, .3, "Am F C G"), (1, .6, .3, "F G C Am"), (1, .6, .4, "C G Am F"), (1, .6, .4, "F G C Am"),
        (.85, .7, .6, "F G C Am"), (.95, .7, .5, "C G Am F"), (.75, .4, .8, "Am F Dm E"), (1, .6, .3, "C G Am F")]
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
    add(sfx, whoosh(.45), s - .28, .3)
nada = lambda n, t0, g=.15: add(sfx, tone(note_hz(n), .5, decay=7), t0, g)
# 1 hook amaran
add(sfx, scratch(), 0, .24); add(sfx, boom(.9), w(1, 0), .4); cop(w(1, 0) + .02, .8); cop(w(1, 3) - .25, .5); cop(w(1, 6), .9); add(sfx, buzzer(), w(1, 9), .1)
add(sfx, whoosh(.35), w(1, 10) - .15, .18); cop(w(1, 10), .7); cop(w(1, 15), .9); add(sfx, turun(.4), w(1, 15) + .08, .12); add(sfx, thud(), w(1, 16), .5)
def kira(t0, t1):
    t = t0
    while t < t1: add(sfx, tik(1200 + 600 * (t - t0)), t, .13); t += .06
def naik(t0, t1, hi): x = ax(t1 - t0); add(sfx, np.sin(2 * np.pi * np.cumsum(240 * 2 ** (hi * x / (t1 - t0))) / SR) * np.sin(np.pi * x / (t1 - t0)) ** .5, t0, .1)
# 2 harga lawan bajet
add(sfx, kertas(.2), ST[1] + .04, .3); kira(w(2, 3), w(2, 7)); cop(w(2, 7), .5); add(sfx, pop_sfx(), w(2, 8), .28); kira(w(2, 10), w(2, 14)); cop(w(2, 14), .8); add(sfx, buzzer(), w(2, 14) + .05, .12)
add(sfx, whoosh(.4), w(2, 15) - .1, .18); add(sfx, whoosh(.4), w(2, 16), .16); cop(w(2, 18), .8); harpa(w(2, 19), [72, 76, 79], .1)
# 3 indeks: dua bar
cop(w(3, 2), .8); menang(w(3, 3) + .05); naik(w(3, 6), w(3, 11), 1.8); cop(w(3, 11), .9); add(sfx, ding(), w(3, 11), .22); naik(w(3, 12), w(3, 16), 1.1); cop(w(3, 16), .7); add(sfx, turun(.35), w(3, 16) + .1, .1)
# 4 contoh 20 tahun
add(sfx, pop_sfx(), w(4, 1), .28); kira(w(4, 2), w(4, 6)); cop(w(4, 6), .5)
t, k = w(4, 7), 0
while t < w(4, 12): add(sfx, tik(1500 if k % 2 else 1100), t, .16); t += .11; k += 1
add(sfx, whoosh(.35), w(4, 12) - .15, .18); kira(w(4, 13), w(4, 17)); cop(w(4, 17), .8); add(sfx, chaching(), w(4, 17) + .05, .26)
# 5 jual, cukai
add(sfx, coin(), w(5, 1), .18); cop(w(5, 3), .5); add(sfx, kertas(.18), w(5, 3) + .3, .3); kira(w(5, 5), w(5, 11)); cop(w(5, 11), .8); add(sfx, chaching(), w(5, 11) + .05, .26); add(sfx, pop_sfx(), w(5, 12), .3); cop(w(5, 15), 1); menang(w(5, 15) + .05)
# 6 hari tua
harpa(w(6, 3), [72, 76, 79], .1); cop(w(6, 5), .7); cop(w(6, 7), .7); add(sfx, tik(900), w(6, 8), .2); cop(w(6, 10), .6); add(sfx, buzzer(), w(6, 11), .12); cop(w(6, 12), .7); cop(w(6, 15), .7)
for k in range(3): add(sfx, pop_sfx(), w(6, 15) + .25 + k * .4, .16)
# 7 senarai
for k in (2, 6, 10): add(sfx, pop_sfx(), w(7, k), .28); add(sfx, ding(), w(7, k) + .05, .15)
add(sfx, whoosh(.35), w(7, 12), .16); cop(w(7, 16), .8); menang(w(7, 16) + .05)
# 8 amaran
hit = w(8, 1); music[int((hit - .1) * SR):int((hit + .2) * SR)] *= .2; add(sfx, scratch(), hit - .1, .2); cop(hit, .8)
naik(w(8, 4), w(8, 6), .8); naik(w(8, 7), w(8, 10), 1.6); cop(w(8, 10), .7); add(sfx, boom(.6), w(8, 11), .25); cop(w(8, 14), .9); add(sfx, turun(.5), w(8, 14), .13)
# 9 CTA: save, hantar, komen
add(sfx, pop_sfx(), w(9, 0) + .3, .32); add(sfx, ding(), w(9, 0) + .32, .22); cop(w(9, 4), .6)
cop(w(9, 7), .6); add(sfx, whoosh(.45), w(9, 7) + .1, .2); add(sfx, pop_sfx(), w(9, 9) + .15, .3); harpa(w(9, 9) + .15, [76, 79, 84], .1)
for k in (11, 12, 15): cop(w(9, k), .5)
cop(w(9, 16), .6); menang(w(9, 16) + .1)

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
