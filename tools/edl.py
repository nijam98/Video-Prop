"""Edit decision lists for the 5 deliverables.

Each item is a dict:
  a      : list of (src, in, out) speech pieces, played back to back (the clock)
  v      : optional list of (src, in, dur) visual pieces laid over that slot;
           default = the same pieces as the audio (sync picture)
  tag    : short id used for overlays / captions / sfx anchors
Times are seconds in the 30 fps proxies (assets/video/vN.mp4 == assets/audio/vN.wav).
"""

# ---------------------------------------------------------------- shared blocks
HOOK_SCARCITY = dict(
    tag="hook",
    a=[("v4", 35.70, 38.40), ("v4", 39.30, 42.52)],
    # cold-open montage over the scarcity line: exterior -> void -> balcony view -> kitchen
    v=[("v1", 2.40, 2.1), ("v1", 44.45, 1.5), ("v4", 16.6, 1.9), ("v1", 53.0, 1.6)],
)

GROUND = [
    dict(tag="intro", a=[("v1", 0.45, 7.35)]),
    dict(tag="baki", a=[("v1", 8.05, 13.00)]),
    dict(tag="porch", a=[("v1", 13.35, 14.40), ("v1", 15.00, 17.55)]),
    dict(tag="masuk", a=[("v1", 18.85, 19.90)]),
    dict(tag="premium", a=[("v1", 21.35, 24.72)]),
    dict(tag="smartkey", a=[("v1", 25.30, 26.40), ("v1", 28.60, 29.55)]),
    dict(tag="tamu", a=[("v1", 30.55, 31.05), ("v1", 31.92, 32.60)]),
    dict(tag="bilik1", a=[("v1", 33.85, 35.42), ("v1", 36.48, 37.62), ("v1", 38.55, 39.85), ("v1", 40.88, 41.16)]),
    dict(tag="void", a=[("v1", 44.40, 45.70)]),
    dict(tag="dapur", a=[("v1", 52.08, 59.25), ("v1", 59.84, 63.22)]),
    dict(tag="guest", a=[("v1", 63.85, 67.36), ("v1", 68.12, 71.88)]),
]

UPPER = [
    dict(tag="naik", a=[("v2", 0.00, 1.62), ("v2", 1.95, 4.95)]),
    dict(tag="keluarga", a=[("v2", 7.80, 10.82), ("v2", 11.45, 12.56)]),
    dict(tag="toilet3", a=[("v2", 13.20, 14.48), ("v2", 15.02, 15.48), ("v2", 17.40, 18.75)]),
    dict(tag="bilik3", a=[("v3", 0.00, 2.45), ("v3", 4.20, 5.70), ("v3", 8.70, 10.35)]),
    dict(tag="bilik2", a=[("v3", 14.05, 15.30), ("v3", 18.20, 25.00)]),
    dict(tag="tandas", a=[("v3", 27.45, 28.45)]),
]

MASTER = [
    dict(tag="master", a=[("v4", 2.80, 4.30), ("v4", 5.30, 6.70)]),
    dict(tag="wardrobe", a=[("v4", 7.15, 9.46), ("v4", 10.10, 13.40)]),
    dict(tag="balkoni", a=[("v4", 14.04, 15.81), ("v4", 17.25, 22.35)]),
]

CTA = [
    dict(tag="cta", a=[("v4", 22.50, 32.64)]),
    dict(tag="peluang", a=[("v4", 42.55, 43.80), ("v4", 44.45, 45.28), ("v4", 47.09, 52.05)]),
]

EDL = {
    "master": [HOOK_SCARCITY] + GROUND + UPPER + MASTER + CTA,
    # Part 1: ground floor (link 1)
    "part1": [
        dict(tag="hook", a=[("v1", 21.35, 24.72)],
             v=[("v1", 44.45, 1.6), ("v1", 53.0, 1.8)]),
    ] + [g for g in GROUND if g["tag"] not in ("premium",)] + [
        dict(tag="naiknext", a=[("v1", 72.40, 74.90)]),
    ],
    # Part 2: upstairs family hall (link 2)
    "part2": [
        dict(tag="hook", a=[("v2", 0.00, 1.62), ("v2", 1.95, 4.95)]),
        dict(tag="keluarga", a=[("v2", 7.80, 10.82), ("v2", 11.45, 12.56)]),
        dict(tag="toilet3", a=[("v2", 13.20, 14.48), ("v2", 15.02, 15.48), ("v2", 17.40, 18.75)]),
    ],
    # Part 3: bedrooms 2 & 3 (link 3)
    "part3": [
        dict(tag="hook", a=[("v3", 19.90, 25.00)]),
        dict(tag="bilik3", a=[("v3", 0.00, 2.45), ("v3", 4.20, 5.70), ("v3", 8.70, 10.35)]),
        dict(tag="bilik2", a=[("v3", 14.05, 15.30), ("v3", 18.20, 19.90)]),
        dict(tag="tandas", a=[("v3", 27.45, 28.45)]),
    ],
    # Part 4: master bedroom + CTA (link 4)
    "part4": [HOOK_SCARCITY | dict(v=[("v4", 16.6, 2.2), ("v4", 19.0, 2.0), ("v4", 13.5, 2.9)])] + MASTER + CTA,
}
