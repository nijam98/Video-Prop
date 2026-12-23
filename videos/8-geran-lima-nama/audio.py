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
RASA = [(1, .5, .3, "Am F C G"), (.75, .6, .4, "Am F C G"), (0, 1, 1, "Am F Dm E"), (1.15, .2, .5, "Am Am Dm E"), (0, 1, .9, "F C G Am"),
        (.35, .8, .8, "Am F Dm E"), (0, 1.15, 1.15, "F G C Am"), (.85, .8, .5, "C G Am F"), (1, .6, .3, "C G Am F")]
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
    add(sfx, whoosh(.45), s - .28, .16 if k in (3, 5, 7) else .3)
# 1 hook
add(sfx, boom(.9), 0, .5)
for k in range(5): add(sfx, pop_sfx(), .02 + k * .09, .18, -.5 + .25 * k)
add(sfx, kertas(.25), w(1, 2), .3); cop(w(1, 3), .5); add(sfx, pop_sfx(), w(1, 6), .24); add(sfx, chaching(), w(1, 8), .22)
for n in range(6): add(sfx, coin(), w(1, 8) + .1 + n * .1, .09, -.5 + .2 * n)
no = w(1, 12); music[int((no - .1) * SR):int((no + .5) * SR)] *= .1; add(sfx, scratch(.22), no - .22, .3); add(sfx, boom(1.2), no + .1, .7); add(sfx, buzzer(), no + .12, .14)
for d in (0, .14): add(sfx, tone(note_hz(76 + d * 40), .16, decay=9), w(1, 15) + d, .16)
# 2 lima sign, Angah hilang
for k in range(5): add(sfx, kertas(.12), w(2, 4) + k * .07, .22)
add(sfx, ding(), w(2, 6), .2); cop(w(2, 8), .5); cop(w(2, 10), .5); add(sfx, turun(), w(2, 13), .2)
for k in range(5): add(sfx, tik(420), w(2, 12) + k * .16, .2, .2 + .12 * k)
add(sfx, boom(1.1), w(2, 15), .5); add(sfx, buzzer(.25), w(2, 16), .1)
# 3 Acik
sebak(w(3, 3)); add(sfx, clang(520, 1.6), w(3, 3), .12); add(sfx, pop_sfx(), w(3, 4), .16); cop(w(3, 8), .4); cop(w(3, 9) + .06, .85); add(sfx, kertas(.2), w(3, 9) + .06, .2)
# 4 gaduh
add(sfx, guruh(), w(4, 2) - .05, .75); add(sfx, boom(1.0), w(4, 2), .5); add(sfx, guruh(1.2), w(4, 5), .4)
cop(w(4, 6), .55); cop(w(4, 8), .6); cop(w(4, 12), .7)
for n in range(22): add(sfx, kertas(.13), w(4, 14) + n * (w(4, 17) - w(4, 14) + .1) / 22, .2, -.4 + .8 * ((n * 7) % 22) / 22); add(sfx, tik(800 + 40 * n), w(4, 14) + n * (w(4, 17) - w(4, 14) + .1) / 22, .13)
add(sfx, boom(1.1), w(4, 17), .7)
# 5 bengkel
for d in (0, .3, .62): add(sfx, clang(1150, .5), ST[4] + .15 + d, .1, .5)
harpa(w(5, 3), [65, 69, 72, 77]); add(sfx, pop_sfx(), w(5, 6), .2); add(sfx, pop_sfx(), w(5, 9), .2); sebak(w(5, 11))
# 6 pengakuan
add(sfx, tik(1800), w(6, 2), .22); tinta(w(6, 5) - .1, w(6, 6) - .05)
st = w(6, 6); music[int((st - .05) * SR):int((st + .7) * SR)] *= .1; add(sfx, scratch(.2), st - .12, .22); cop(st + .06, .8); sebak(w(6, 8))
for n in range(3): add(sfx, whoosh(.25), w(6, 9) + n * .08, .12)
add(sfx, boom(1.4), w(6, 12), .8); cop(w(6, 15), .6); harpa(w(6, 16), [57, 60, 64, 69], .1)
# 7 surat Abah
add(sfx, clang(700, .5), w(7, 1), .16); add(sfx, kertas(.35), w(7, 4), .3); harpa(w(7, 5), [60, 64, 67, 72, 76], .1)
tinta(w(7, 6), w(7, 10) - .15); tinta(w(7, 10), w(7, 14) - .15); tinta(w(7, 14), w(7, 17) + .2); harpa(w(7, 17), [60, 64, 67, 72, 76, 79], .13)
# 8 tak jual
for k in range(4): add(sfx, tik(380), ST[7] + .1 + k * .18, .2, .5 - .1 * k)
add(sfx, pop_sfx(), w(8, 5), .2); cop(w(8, 7) + .06, .9); add(sfx, boom(1), w(8, 7) + .06, .5); add(sfx, whoosh(.5), w(8, 9) - .4, .25, .6); cop(w(8, 9), .4)
for k in range(5): add(sfx, tone(note_hz([72, 74, 76, 79, 84][k]), .4, decay=7), w(8, 11) + k * .07, .15, -.4 + .2 * k)
cop(w(8, 13) + .06, .8); menang(w(8, 13) + .06)
# 9 komen + follow
t = w(9, 1)
while t < w(9, 5) + .4: add(sfx, tik(2100), t, .07, .2); t += .11
cop(w(9, 6), .6); add(sfx, pop_sfx(), w(9, 10) + .1, .3); menang(w(9, 10) + .13)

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
