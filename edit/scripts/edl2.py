"""45-second beat-based edit lists for the 5 videos.

A beat is one stop of the tour: voice lines from a named line library, the shots
laid under them, and the room label. Beat length = lead + voice + gaps + pad,
never shorter than `min` so every room is on screen long enough to read.

    python3 -I edl2.py v1_a.wav v2_a.wav edl2.json > edl2.txt
"""
import json, sys, wave
import numpy as np

SR, HOP, FPS = 16000, 0.01, 30
GAP = 0.08


def env(path):
    w = wave.open(path)
    a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    n = int(HOP * SR)
    k = len(a) // n
    return 20 * np.log10(np.sqrt((a[: k * n].reshape(k, n) ** 2).mean(axis=1) + 1e-12))


E = {"v1": env(sys.argv[1]), "v2": env(sys.argv[2])}
FLOOR = {k: float(np.percentile(v, 10)) for k, v in E.items()}
RUN = 8


def quiet(src, i):
    e = E[src]
    return i >= 0 and i + RUN <= len(e) and bool((e[i:i + RUN] < FLOOR[src] + 9).all())


def snap_in(src, t):
    i0 = int(round(t / HOP))
    for k in range(36):
        i = i0 - k
        if quiet(src, i - RUN + 1):
            return (i + 1) * HOP - 0.03
    a = max(0, i0 - 25)
    return (a + int(np.argmin(E[src][a:i0 + 3]))) * HOP


def snap_out(src, t):
    i0 = int(round(t / HOP)) - 3
    for k in range(44):
        if quiet(src, i0 + k):
            return (i0 + k) * HOP + 0.05
    b = min(len(E[src]) - 1, i0 + 40)
    return (i0 + int(np.argmin(E[src][i0:b]))) * HOP


def fr(x):
    return round(x * FPS) / FPS


# ------------------------------------------------------------------ line library (whisper word times)
RAW = {
    # tingkat bawah / depan (IMG_1648)
    "invest": ("v1", 0.00, 2.62), "taman": ("v1", 2.64, 5.64), "avail": ("v1", 7.34, 11.04),
    "ccc": ("v1", 11.14, 12.10), "free_bumi": ("v1", 12.58, 13.68),
    "rare": ("v1", 14.74, 15.66), "takpernah": ("v1", 16.16, 17.24), "dualkey": ("v1", 17.60, 18.58),
    "duapintu": ("v1", 19.02, 20.36), "pintu_ba": ("v1", 20.78, 23.12, None, 23.14),
    "teres5b3t": ("v1", 23.80, 26.08, "raw"), "kitaada": ("v1", 26.44, 27.68),
    "rtamu_b": ("v1", 28.58, 30.94), "rmakan": ("v1", 32.48, 33.52), "bilik1": ("v1", 39.30, 40.36),
    "bilik2": ("v1", 41.96, 43.80), "tandas_conn": ("v1", 44.22, 46.18), "tandas_b": ("v1", 46.84, 47.90),
    "fullytile": ("v1", 48.38, 49.30), "rmakan2": ("v1", 51.90, 52.76), "dapur_laundry": ("v1", 53.04, 55.06),
    "rare_conn": ("v1", 55.60, 58.98), "sewa": ("v1", 59.44, 62.26), "bawah500": ("v1", 62.34, 64.68),
    "inipintu": ("v1", 67.26, 68.20), "tangga": ("v1", 70.02, 71.06), "tengokatas": ("v1", 72.14, 73.04),
    # tingkat atas / penutup (IMG_1649)
    "atas3b2t": ("v2", 1.64, 5.02), "balkoni_m": ("v2", 5.46, 6.26), "tandas1": ("v2", 6.78, 8.88),
    "fulldetail_atas": ("v2", 8.94, 10.24), "master": ("v2", 11.80, 12.86), "luas": ("v2", 13.76, 14.76),
    "rtamu_a": ("v2", 15.00, 18.90), "balkoni": ("v2", 19.36, 20.98), "endlot": ("v2", 21.46, 23.14),
    "tengah": ("v2", 23.60, 24.86), "bilik2a": ("v2", 33.04, 34.36), "cantik": ("v2", 34.44, 36.02),
    "bilik3": ("v2", 36.98, 40.54), "toilet_fd": ("v2", 42.06, 43.26), "cantik_invest": ("v2", 44.16, 47.78), "sesuai_invest": ("v2", 45.66, 47.78),
    "cta": ("v2", 55.86, 60.42), "nakcari": ("v2", 66.39, 67.08), "rumah2t": ("v2", 68.52, 69.70),
    "konsep": ("v2", 70.62, 74.54, "raw"), "langkawi": ("v2", 75.02, 76.92), "bye": ("v2", 77.20, 78.58),
}
LINES = {}
for k, (src, a, b, *flag) in RAW.items():
    i = a if flag and flag[0] == "raw" else snap_in(src, a)
    o = flag[1] if len(flag) > 1 else snap_out(src, b)
    LINES[k] = dict(src=src, ain=fr(i), dur=fr(fr(o) - fr(i)))

# rooms in the footage (for the audit printout)
ROOMS = [
    ("v1", 0.0, 7.2, "DEPAN"), ("v1", 7.2, 11.5, "DEPAN-jalan"), ("v1", 11.5, 23.5, "DEPAN-pintu"),
    ("v1", 23.5, 28.2, "MASUK"), ("v1", 28.2, 31.0, "rtamu_b"), ("v1", 31.0, 35.0, "rmakan"),
    ("v1", 35.0, 40.8, "bilik1"), ("v1", 40.8, 44.0, "bilik2"), ("v1", 44.0, 50.0, "tandas_b"),
    ("v1", 50.0, 51.7, "DINDING!"), ("v1", 51.7, 55.5, "dapur"), ("v1", 55.5, 61.0, "rmakan/koridor"),
    ("v1", 61.0, 66.9, "rtamu_b2"), ("v1", 66.9, 68.9, "pintu-conn"), ("v1", 68.9, 71.3, "tangga"),
    ("v1", 71.3, 73.3, "rtamu_b3"),
    ("v2", 0.0, 1.6, "balkoni_dpn"), ("v2", 1.6, 4.6, "master"), ("v2", 4.6, 7.4, "cermin/balkoni_m"),
    ("v2", 7.4, 11.6, "tandas_master"), ("v2", 11.6, 15.0, "master"), ("v2", 15.0, 20.5, "rtamu_a"),
    ("v2", 20.5, 27.9, "balkoni"), ("v2", 27.9, 31.8, "lorong"), ("v2", 31.8, 36.4, "bilik2a"),
    ("v2", 36.4, 44.2, "bilik3/toilet"), ("v2", 44.2, 48.0, "bilik3"), ("v2", 48.0, 55.6, "lorong/tangga"),
    ("v2", 55.6, 58.6, "rtamu_a2"), ("v2", 58.6, 68.5, "master2"), ("v2", 68.5, 79.4, "lorong2"),
]
SLOW = {"slow_a": ("v1", 0.0, 0.455), "slow_b": ("v1", 11.65, 0.6)}  # file -> (src, src_in, speed)


def B(name, lines, shots="S", lab=None, note=None, fl=None, lead=0.0, pad=0.2, mn=1.8, dur=None):
    return dict(name=name, lines=lines if isinstance(lines, list) else [lines], shots=shots, lab=lab,
                note=note, fl=fl, lead=lead, pad=pad, mn=mn, dur=dur)


def build(beats):
    t = 0.0
    shots, voices, marks, labels = [], [], {}, []
    for b in beats:
        bs = fr(t)
        p = bs + b["lead"]
        pos = []
        for k, ln in enumerate(b["lines"]):
            L = LINES[ln]
            pos.append(fr(p))
            voices.append(dict(start=fr(p), dur=L["dur"], asrc=L["src"], ain=L["ain"], line=ln))
            p += L["dur"] + GAP
        vend = p - GAP
        be = fr(b["dur"] if b["dur"] else max(vend + b["pad"], bs + b["mn"]) - bs) + bs
        be = fr(be)
        if b["shots"] == "S":
            for k, ln in enumerate(b["lines"]):
                L = LINES[ln]
                s0 = bs if k == 0 else pos[k]
                s1 = be if k == len(b["lines"]) - 1 else pos[k + 1]
                shots.append(dict(start=fr(s0), dur=fr(s1 - s0), src=L["src"], vin=fr(L["ain"] - (pos[k] - s0)), beat=b["name"]))
        else:
            sl = [s if len(s) == 3 else (s[0], s[1], None) for s in b["shots"]]
            fixed = sum(s[2] for s in sl if s[2])
            free = [s for s in sl if not s[2]]
            each = (be - bs - fixed) / len(free) if free else 0
            c = bs
            for k, (src, vin, d) in enumerate(sl):
                d = d or each
                e_ = be if k == len(sl) - 1 else fr(c + d)
                shots.append(dict(start=fr(c), dur=fr(e_ - c), src=src, vin=fr(vin), beat=b["name"]))
                c = e_
        marks[b["name"]] = [fr(bs), fr(be)]
        if b["lab"]:
            labels.append(dict(t=fr(bs), out=fr(be), text=b["lab"], note=b["note"], fl=b["fl"], beat=b["name"]))
        t = be
    return dict(duration=fr(t), shots=shots, voices=voices, beats=marks, labels=labels)


BA, AT = "BAWAH", "ATAS"
VIDEOS = {
 # V1 — "paling rare": front door story -> dual-key diagram -> ground -> connecting door -> upstairs -> balcony close
 "v1_rare": [
  B("front", ["rare", "takpernah"], mn=0),
  B("dualkey", ["dualkey", "pintu_ba"], [("v1", 17.57, 1.1), ("v1", 20.6)], mn=0, pad=0.15),
  B("rtamu_b", "rtamu_b", lab="Ruang tamu", fl=BA),
  B("rmakan", "rmakan", [("v1", 31.9)], lab="Ruang makan", fl=BA, lead=0.15),
  B("bilik1", "bilik1", [("v1", 38.8)], lab="Bilik 1", fl=BA, lead=0.15),
  B("bilik2", "bilik2", lab="Bilik 2", fl=BA),
  B("tandas_b", "fullytile", [("v1", 47.4)], lab="Tandas", note="Fully tiled", fl=BA),
  B("dapur", "dapur_laundry", [("v1", 52.1, 1.0), ("v1", 53.9)], lab="Dapur & laundry", fl=BA),
  B("conn", "rare_conn", [("v1", 67.2, 1.8), ("v1", 69.2)], lab="Pintu connecting", fl=BA),
  B("rtamu_a", "rtamu_a", lab="Ruang tamu", note="Sendiri", fl=AT),
  B("master", "luas", [("v2", 12.4)], lab="Master bedroom", note="Sangat luas", fl=AT),
  B("tandas1", "tandas1", [("v2", 7.6)], lab="Tandas master", note="Tiada sharing", fl=AT),
  B("bilik2a", "bilik2a", lab="Bilik 2", fl=AT, lead=0.2),
  B("bilik3", "bilik3", lab="Bilik 3", note="Connecting toilet", fl=AT),
  B("balkoni", "endlot", [("v2", 19.8)], lab="Balkoni", note="End lot", fl=AT),
  B("close", ["konsep", "sesuai_invest"], [("v2", 23.6, 2.0), ("v2", 25.8, 2.4), ("v2", 75.6)], pad=1.0),
 ],
 # V2 — price / investment angle, counter labels 01/12
 "v2_500k": [
  B("hook", ["bawah500", "taman"], [("slow_a", 0.0)], mn=0, pad=0.15),
  B("rtamu_b", "rtamu_b", [("v1", 61.2)], lab="Ruang tamu", fl=BA),
  B("rmakan", "rmakan2", [("v1", 55.6)], lab="Ruang makan", fl=BA, lead=0.1),
  B("bilik1", "bilik1", [("v1", 35.9)], lab="Bilik 1", fl=BA, lead=0.1),
  B("bilik2", "bilik2", [("v1", 42.3)], lab="Bilik 2", fl=BA),
  B("tandas_b", "tandas_b", [("v1", 47.6)], lab="Tandas", fl=BA),
  B("dapur", "dapur_laundry", [("v1", 53.3)], lab="Dapur & laundry", fl=BA),
  B("sewa", "sewa", [("v1", 58.6)]),
  B("naik", "tengokatas", [("v1", 69.8)], lab="Tangga", fl=BA, lead=0.2, mn=1.3),
  B("rtamu_a", "rtamu_a", [("v2", 55.7, 2.6), ("v2", 18.0)], lab="Ruang tamu", fl=AT),
  B("master", "luas", [("v2", 59.0, 1.0), ("v2", 62.0)], lab="Master bedroom", fl=AT),
  B("tandas1", ["tandas1"], [("v2", 9.0)], lab="Tandas master", fl=AT),
  B("bilik2a", ["bilik2a"], [("v2", 34.2)], lab="Bilik 2", fl=AT),
  B("bilik3", ["cantik_invest"], [("v2", 38.4, 1.6), ("v2", 44.4)], lab="Bilik 3", fl=AT),
  B("balkoni", "endlot", [("v2", 24.6)], lab="Balkoni", note="End lot", fl=AT),
  B("cta", "cta", [("v2", 64.5)], pad=1.3),
 ],
 # V3 — full walkthrough in order, floor checklists
 "v3_bawah": [
  B("hook", "teres5b3t", [("v1", 3.2)], mn=0, pad=0.2),
  B("rtamu_b", "rtamu_b", lead=0.15),
  B("rmakan", "rmakan", lead=0.1, mn=1.6),
  B("bilik1", "bilik1", [("v1", 37.0)], lead=0.3, mn=1.6),
  B("bilik2", "bilik2", mn=1.6),
  B("tandas_b", ["tandas_b", "fullytile"]),
  B("dapur", "dapur_laundry", [("v1", 52.6)]),
  B("naik", ["inipintu", "tangga"], [("v1", 67.4, 1.2), ("v1", 69.9)], pad=0.1),
  B("atas", "atas3b2t", pad=0.15),
  B("master", "master", [("v2", 64.0)], mn=1.6),
  B("tandas1", "tandas1", pad=0.15),
  B("rtamu_a", "rtamu_a", [("v2", 15.6, 2.0), ("v2", 56.6)]),
  B("bilik2a", ["bilik2a", "cantik"], pad=0.15),
  B("bilik3", "bilik3", pad=0.15),
  B("balkoni", "endlot", [("v2", 20.6)], pad=0.15),
  B("cta", ["sesuai_invest", "bye"], [("v2", 17.8)], pad=1.6),
 ],
 # V4 — upstairs first ("unit atas sendiri"), then the ground floor montage
 "v4_atas": [
  B("hook", "rtamu_a", [("slow_b", 0.0)], mn=0, pad=0.1),
  B("pintu", "pintu_ba", [("v1", 24.3)], pad=0.15),
  B("naik", "tengokatas", [("v1", 70.3)], mn=1.3, pad=0.1),
  B("atas", "atas3b2t", [("v2", 0.0, 1.6), ("v2", 2.0)]),
  B("tandas1", "tandas1", [("v2", 7.0)], lab="Tandas master", note="Tiada sharing", fl=AT),
  B("master", ["master", "luas"], [("v2", 12.0)]),
  B("balkoni", "endlot", [("v2", 21.0)], lab="Balkoni", note="End lot", fl=AT),
  B("bilik2a", ["bilik2a", "cantik"], [("v2", 32.0)], lab="Bilik 2", fl=AT),
  B("bilik3", "bilik3", [("v2", 36.6, 2.0), ("v2", 41.2)], lab="Bilik 3", note="Toilet dalam", fl=AT),
  B("rtamu_b", "rtamu_b", [("v1", 71.35, 1.85), ("v1", 64.0)], lab="Ruang tamu", fl=BA),
  B("rmakan", "rmakan", [("v1", 56.4)], lab="Ruang makan", fl=BA, lead=0.3),
  B("bilik1", "bilik1", [("v1", 36.6)], lab="Bilik 1", fl=BA, lead=0.3),
  B("bilik2", "bilik2", [("v1", 41.0)], lab="Bilik 2", fl=BA),
  B("tandas_b", "fullytile", [("v1", 48.9)], lab="Tandas", note="Fully tiled", fl=BA),
  B("dapur", "dapur_laundry", [("v1", 52.4)], lab="Dapur & laundry", fl=BA),
  B("close", ["konsep", "sesuai_invest"], [("v2", 15.2, 5.0), ("v2", 44.6)], pad=1.0),
 ],
 # V5 — fact sheet + "Bilik No." editorial index
 "v5_fakta": [
  B("hook", ["nakcari", "avail"], [("v1", 6.45)], mn=0, pad=0.0),
  B("fakta", ["ccc", "free_bumi"], [("v1", 26.0)], pad=0.25),
  B("rtamu_b", "rtamu_b", [("v1", 29.4)], lab="Ruang tamu", fl=BA),
  B("rmakan", "rmakan", [("v1", 32.0)], lab="Ruang makan", fl=BA, lead=0.2, mn=1.8),
  B("bilik1", "bilik1", [("v1", 39.6)], lab="Bilik 1", fl=BA, lead=0.2, mn=1.8),
  B("bilik2", "bilik2", [("v1", 43.0)], lab="Bilik 2", fl=BA, mn=1.8),
  B("tandas_b", ["tandas_b"], [("v1", 46.6)], lab="Tandas", fl=BA, mn=1.8),
  B("dapur", "dapur_laundry", [("v1", 54.2)], lab="Dapur & laundry", fl=BA),
  B("naik", "tangga", [("v1", 69.6)], lab="Tangga", fl=BA, mn=1.4, pad=0.1),
  B("atas", "atas3b2t", [("v2", 0.3, 1.4), ("v2", 3.0)], lab="3 bilik • 2 tandas", fl=AT),
  B("master", "master", [("v2", 60.5, 1.0), ("v2", 66.0)], lab="Master bedroom", fl=AT),
  B("tandas1", ["toilet_fd"], [("v2", 9.6)], lab="Tandas", note="Full detail", fl=AT, mn=1.8),
  B("rtamu_a", ["rtamu_a"], [("v2", 16.2)], lab="Ruang tamu", fl=AT),
  B("balkoni", ["balkoni"], [("v2", 21.0)], lab="Balkoni", fl=AT, mn=1.8),
  B("bilik2a", ["cantik"], [("v2", 32.4)], lab="Bilik 2", fl=AT, mn=1.8),
  B("bilik3", ["bilik3"], [("v2", 41.0, 1.9), ("v2", 45.6)], lab="Bilik 3", fl=AT),
  B("cta", ["invest", "bye"], [("v2", 49.8)], pad=1.6),
 ],
}


def room_of(src, t):
    for s, a, b, n in ROOMS:
        if s == src and a <= t < b:
            return n
    return "?"


def src_range(sh):
    if sh["src"] in SLOW:
        s, a, sp = SLOW[sh["src"]]
        return s, a + sh["vin"] * sp, a + (sh["vin"] + sh["dur"]) * sp
    return sh["src"], sh["vin"], sh["vin"] + sh["dur"]


out = {}
for name, beats in VIDEOS.items():
    r = build(beats)
    out[name] = r
    print(f"\n{name}: {r['duration']:.2f}s")
    for sh in r["shots"]:
        s, a, b = src_range(sh)
        rooms = sorted({room_of(s, x) for x in np.arange(a, b, 0.2)})
        print(f"  V @{sh['start']:6.2f} +{sh['dur']:5.2f} {sh['src']:6s} {sh['vin']:6.2f}  [{s} {a:5.2f}-{b:5.2f}] {','.join(rooms):28s} {sh['beat']}")
    print("  voice:", " ".join(f"{v['line']}@{v['start']:.2f}" for v in r["voices"]))

# cross-video front-of-house check: the opening shot of each video must not share footage with any other video
print("\nopening shots:")
opens = {n: src_range(out[n]["shots"][0]) for n in out}
for n, (s, a, b) in opens.items():
    clash = []
    for m in out:
        if m == n:
            continue
        for sh in out[m]["shots"]:
            s2, a2, b2 = src_range(sh)
            if s2 == s and min(b, b2) - max(a, a2) > 0.05:
                clash.append(f"{m}@{sh['start']:.1f}")
    print(f"  {n}: {s} {a:.2f}-{b:.2f}  clashes: {clash or 'none'}")
json.dump(out, open(sys.argv[3], "w"), indent=1)
