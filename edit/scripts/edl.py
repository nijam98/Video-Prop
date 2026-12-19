"""Edit decision lists for the 5 videos.

Each segment: audio range (src, in, out) snapped to quiet points, and the
visual source/in-point (defaults to the same as the audio = synced).
`vfile` overrides the visual with a pre-baked slow-motion clip.
"""
import json, sys, wave
import numpy as np

SR = 16000
HOP = 0.01
FPS = 30


def env(path):
    w = wave.open(path)
    a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    n = int(HOP * SR)
    frames = len(a) // n
    rms = np.sqrt((a[: frames * n].reshape(frames, n) ** 2).mean(axis=1) + 1e-12)
    return 20 * np.log10(rms)


E = {"v1": env(sys.argv[1]), "v2": env(sys.argv[2])}


FLOOR = {k: float(np.percentile(v, 10)) for k, v in E.items()}
RUN = 8  # 80 ms of quiet


def quiet(src, i):
    e = E[src]
    thr = FLOOR[src] + 9
    return i >= 0 and i + RUN <= len(e) and bool((e[i:i + RUN] < thr).all())


def snap_in(src, t):
    """Latest quiet run ending at or before the word start (search back 0.35 s)."""
    i0 = int(round(t / HOP))
    for k in range(0, 36):
        i = i0 - k
        if quiet(src, i - RUN + 1):
            return (i + 1) * HOP - 0.03
    e = E[src]
    a = max(0, i0 - 25)
    return (a + int(np.argmin(e[a:i0 + 3]))) * HOP


def snap_out(src, t):
    """First quiet run after the word end (search forward 0.4 s)."""
    i0 = int(round(t / HOP)) - 3
    for k in range(0, 44):
        i = i0 + k
        if quiet(src, i):
            return i * HOP + 0.05
    e = E[src]
    b = min(len(e) - 1, i0 + 40)
    return (i0 + int(np.argmin(e[i0:b]))) * HOP


def snap(src, t, lo, hi):
    return snap_in(src, t) if lo < -0.1 else snap_out(src, t)


def fr(x):
    return round(x * FPS) / FPS


def seg(src, a_in, a_out, vsrc=None, vin=None, vfile=None, rate=1.0, tag="", raw_in=False):
    i = a_in if raw_in else snap(src, a_in, -0.14, 0.03)
    o = snap(src, a_out, -0.03, 0.14)
    i, o = fr(i), fr(o)
    return dict(asrc=src, ain=i, dur=fr(o - i), vsrc=vsrc or src,
                vin=fr(vin) if vin is not None else i, vfile=vfile, tag=tag)


def broll(vsrc, vin, dur, vfile=None, tag=""):
    return dict(asrc=None, ain=None, dur=fr(dur), vsrc=vsrc, vin=fr(vin), vfile=vfile, tag=tag)


VIDEOS = {
    "v1_rare": [
        seg("v1", 14.74, 15.66, tag="front"),            # Rumah ni paling rare.
        seg("v1", 16.16, 17.24, tag="front"),            # Tak pernah ada lagi.
        seg("v1", 17.60, 18.58, tag="front"),            # Dual key.
        seg("v1", 19.02, 20.36, tag="front"),            # Dia ada dua pintu sini.
        seg("v1", 20.78, 23.12, tag="front"),            # Pintu tu bawah / atas.
        seg("v1", 55.60, 58.98, vin=68.00),              # rare sebab pintu connecting atas  (over the door + stairs)
        seg("v2", 68.52, 69.70),                         # Rumah dua tingkat.
        seg("v2", 71.26, 74.54),                         # Konsep dual key yang sangat-sangat rare
        seg("v2", 75.02, 76.92),                         # Dekat Langkawi.
    ],
    "v2_500k": [
        # hook + intro over the slow-motion porch (v1 0-4 s at 0.5x = 8 s)
        seg("v1", 62.34, 64.68, vsrc="v1", vin=0.0, vfile="slow_a", tag="front"),   # Rumah bawah 500, nak cari mana? Freehold.
        seg("v1", 0.00, 2.62, vsrc="v1", vin=None, vfile="slow_a", tag="front"),    # investment dekat Langkawi
        seg("v1", 2.64, 5.64, vsrc="v1", vin=None, vfile="slow_a", tag="front"),    # Taman Ulu Melaka Indah
        seg("v1", 59.44, 62.26),                         # sewa atas bawah, sangat sesuai
        seg("v2", 44.16, 47.78),                         # cantik, sesuai investment
        seg("v2", 55.86, 60.42),                         # yang mana berminat macam biasa, tekan link dekat bawah
    ],
    "v3_bawah": [
        seg("v1", 23.80, 26.08, vin=4.00, tag="front", raw_in=True),  # Terrace dua tingkat. 5 bilik. 3 tandas.
        seg("v1", 28.58, 30.94),                         # Sini ruang tamu bawah.
        seg("v1", 32.48, 33.52),                         # Sini ruang makan.
        seg("v1", 39.30, 40.36),                         # Ni bilik yang pertama.
        seg("v1", 41.96, 43.80),                         # Ni bilik yang kedua.
        seg("v1", 46.84, 47.90),                         # Ini tandas bawah.
        seg("v1", 48.38, 49.30),                         # Fully tiled.
        seg("v1", 53.04, 55.06),                         # Ruang dapur dan ruang laundry.
        broll("v2", 16.20, 2.4, tag="teaser"),           # tingkat atas teaser
    ],
    "v4_atas": [
        seg("v2", 15.00, 18.90, vsrc="v1", vin=0.0, vfile="slow_b", tag="front"),  # Atas pun ada ruang tamu sendiri
        seg("v2", 1.64, 5.02),                           # 3 bilik 2 tandas
        seg("v2", 5.46, 6.26),                           # ini bahagian balkoni
        seg("v2", 6.78, 8.88),                           # tandas satu, takde sharing
        seg("v2", 11.80, 12.86),                         # ini master bedroom
        seg("v2", 13.76, 14.76),                         # sangat-sangat luas
        seg("v2", 19.36, 20.98),                         # ada ruang balkoni
        seg("v2", 21.46, 23.14),                         # untuk unit end lot
        seg("v2", 23.60, 24.86),                         # kalau unit tengah takde
    ],
    "v5_fakta": [
        seg("v2", 66.39, 67.08, vsrc="v1", vin=6.65, tag="front"),   # Nak cari mana?
        seg("v1", 7.34, 11.04, vin=7.68, tag="front"),               # terrace & semi-D available
        seg("v1", 11.14, 12.10, vin=23.60, tag="front"),             # CCC dah dapat
        seg("v1", 12.58, 13.68, vin=None, tag="front"),              # Freehold dan Bumi lot (visual continues)
        seg("v2", 33.04, 34.36),                         # ni bilik yang kedua
        seg("v2", 34.44, 36.02),                         # cantik, luas
        seg("v2", 36.98, 40.54),                         # connecting toilet bilik ketiga
        seg("v2", 42.06, 43.26),                         # toilet full detail
        seg("v2", 77.20, 78.58),                         # bye-bye jumpa lagi
    ],
}

# visual continuity fix-ups: segments whose visual follows the previous one
for name, segs in VIDEOS.items():
    for k, s in enumerate(segs):
        if s["vfile"] and k > 0 and segs[k - 1]["vfile"] == s["vfile"] and s["vin"] == s["ain"]:
            p = segs[k - 1]
            s["vin"] = fr(p["vin"] + p["dur"])
    if name == "v5_fakta":
        segs[3]["vsrc"] = "v1"
        segs[3]["vin"] = fr(segs[2]["vin"] + segs[2]["dur"])

out = {}
for name, segs in VIDEOS.items():
    t = 0
    for s in segs:
        s["start"] = fr(t)
        t += s["dur"]
    out[name] = dict(duration=fr(t), segments=segs)
    print(f"{name}: {t:.2f}s")
    for s in segs:
        print(f"   @{s['start']:6.2f} +{s['dur']:.2f}  A:{s['asrc']} {s['ain']}  V:{s['vfile'] or s['vsrc']} {s['vin']}  {s['tag']}")
json.dump(out, open(sys.argv[3], "w"), indent=1)
