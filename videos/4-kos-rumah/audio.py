"""Campur suara + muzik + bunyi kesan. Masa bunyi ikut masa perkataan dalam fit.json.
Guna: python3 audio.py vo/preview out/mix.wav
"""
import json, subprocess, sys, wave
import numpy as np
from synth import SR, VO_FX, chaching, coin, ding, noise, note_hz, pop_sfx, sigh, thud, tone, whoosh

D, OUT = sys.argv[1], sys.argv[2]
FIT = json.load(open(f"{D}/fit.json"))
PAD, HOLD_END = 0.12, 1.7                       # sama dengan scenes.js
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


# muzik ceria 112 bpm (C G Am F)
CH = {"C": [48, 52, 55], "G": [55, 59, 62], "Am": [57, 60, 64], "F": [53, 57, 60]}
beat = 60 / 112
for b in range(int(TOTAL / (4 * beat)) + 1):
    t0, c = b * 4 * beat, CH[["C", "G", "Am", "F"][b % 4]]
    add(music, tone(note_hz(c[0] - 12), 4 * beat, decay=1.2, harm=(1, .6, .2)), t0, .11)
    for e in range(8):
        add(music, tone(note_hz(c[[0, 1, 2, 1, 0, 2, 1, 2][e]] + 12), .35, decay=9, harm=(1, .4, .2)), t0 + e * beat / 2, .045, -.3 if e % 2 else .3)
    for k in range(4):
        x = np.arange(int(.25 * SR)) / SR
        add(music, np.sin(2 * np.pi * (50 + 90 * np.exp(-x * 30)) * x) * np.exp(-x * 14), t0 + k * beat, .28)
        if k % 2: add(music, noise(.12) * np.exp(-np.arange(int(.12 * SR)) / SR * 30), t0 + k * beat, .045)

# bunyi kesan ikut aksi
for s in ST[1:-1]:
    add(sfx, whoosh(.5), s - .3, .22); add(sfx, pop_sfx(), s + .05, .16)
add(sfx, thud(), w(1, 4), .3)
for i in range(4): add(sfx, thud(), w(1, 8) + i * .3, .45, -.3 + .2 * i)
add(sfx, chaching(), w(2, 1) + .9, .12)
for i in range(3): add(sfx, coin(), w(2, 3) + i * .16, .08)
for k in (6, 8, 11): add(sfx, pop_sfx(), w(2, k), .18)
add(sfx, thud(), w(3, 5), .6); add(sfx, pop_sfx(), w(3, 9), .2); add(sfx, ding(), w(3, 15), .22); add(sfx, chaching(), w(3, 15), .08)
for k in (5, 6): add(sfx, pop_sfx(), w(4, k), .16)
for i in range(4): add(sfx, coin(), w(4, 10) + i * .22, .08)
add(sfx, thud(), w(4, 11), .5); add(sfx, sigh(), w(4, 11) + .25, .15)
add(sfx, pop_sfx(), w(5, 1), .18)
for i, k in enumerate((7, 8, 9)): add(sfx, tone(note_hz(64 + 5 * i), .4, decay=7), w(5, k), .10)
for k in (12, 14): add(sfx, pop_sfx(), w(5, k), .18)
for d in (.3, .52): add(sfx, thud(), w(5, 17) + d, .35)
add(sfx, ding(), w(5, 19), .16); add(sfx, whoosh(.45), w(5, 20), .2); add(sfx, thud(), w(5, 24), .5)
for i in range(4): add(sfx, thud(), w(6, 3) + i * .2, .3, -.2 + .15 * i)
add(sfx, chaching(), w(6, 3) + .85, .14)
for i in range(4): add(sfx, coin(), w(7, 4) + i * .12, .12, -.2 + .15 * i)
add(sfx, ding(), w(7, 4), .2); add(sfx, pop_sfx(), w(7, 8), .2)
for i in range(10): add(sfx, pop_sfx(), w(7, 9) + i * (w(7, 10) + .3 - w(7, 9)) / 10, .05)
add(sfx, whoosh(.35), w(7, 11), .2); add(sfx, ding(), w(7, 13), .16)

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
mix = np.tanh(music * 1.3 * (1 - .68 * talk) + sfx * (1 - .35 * talk)) * .6 + vo[:, None]
fo = int(1.0 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix * 1.15); mix *= .89 / np.abs(mix).max()
with wave.open(OUT, "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype(np.int16).tobytes())
print("siap", OUT, round(TOTAL, 2), "saat; mula babak", [round(x, 2) for x in ST])
