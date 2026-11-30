"""Generate the four HyperFrames projects (variants/v1..v4) from data.py + scenes.py.

    python3 build/build.py
"""
import json, os, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from data import SEGMENTS, ESTATE, AREA, CCC_LABEL  # noqa: E402
import scenes as S  # noqa: E402

ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, "variants")
FPS = 30
FRAME = 1 / FPS

# where each sound's audible hit sits inside its file (from `hyperframes audio --json`)
SFX_PEAK = {"whoosh_deep": 0.449, "whoosh_short": 0.162, "whoosh_low": 0.218, "impact": 0.255,
            "riser": 1.975, "click": 0.071, "shutter": 0.11, "thump": 0.014}
SFX_LEN = {"whoosh_deep": 1.75, "whoosh_short": 0.6, "whoosh_low": 1.5, "impact": 2.1,
           "riser": 2.04, "click": 0.45, "shutter": 0.34, "thump": 0.18}

# a gentle punch-in on the word that carries the point (source time)
EMPHASIS = {"D": 11.84, "A": 4.84, "G": 14.20, "I": 35.20, "T": 100.52, "Q": 84.48, "C": 8.94}

VARIANTS = {
    "v1-progress": {
        "title": "70% siap",
        "order": ["D", "G", "B", "A", "C", "E", "I", "J1", "J2", "Q", "S", "T", "U", "TAIL"],
        "overlays": [
            ("progress", dict(kicker="PROGRES TERKINI", title="Dah *70%* siap"), ("D", "start"), ("D", "end")),
            ("ccc", {}, ("G", "start"), ("G", "end")),
            ("hook", dict(kicker="BUKIT PINANG, KEDAH", title=f"*{ESTATE}*"), ("B", "start"), ("B", "end")),
            ("map", dict(kicker="BUKIT PINANG, KEDAH", title="Depan *jalan utama*",
                         pins=[("Kepala Batas", (205, 300), ("A", 4.84)), ("Hospital<br>Sultanah Bahiyah", (575, 330), ("A", 6.44))]),
             ("A", "start"), ("A", "end")),
            ("specs", {}, ("C", "start"), ("C", "end")),
            ("chip", dict(kicker="DAH SIAP DIPASANG", title="Autogate & *pagar solid*", ic="gate"), ("E", 19.70), ("E", "end")),
            ("chip", dict(kicker="MASTER BEDROOM", title="*Sangat luas*, siling tinggi", ic="bed"), ("I", "start"), ("I", "end")),
            ("chip", dict(kicker="BILIK AIR", title="*Fully tiled* sampai atas", ic="bath"), ("J1", "start"), ("J2", "end")),
            ("chip", dict(kicker="PILIHAN UNIT", title="Menghadap *taman permainan* atau *jalan utama*", ic="pin"), ("Q", "start"), ("Q", "end")),
            ("cta", dict(rows=[(("S", 97.42), "Loan *LPPSA*"), (("S", 98.46), "Loan *bank*"),
                               (("T", 99.80), "Berniaga: *SSM* + penyata bank *6 bulan*")],
                         end_at=("U", "start")), ("S", "start"), ("TAIL", "end")),
        ],
    },
    "v2-loan": {
        "title": "Berniaga pun layak",
        "order": ["T", "U", "S", "C", "D", "G", "A", "I", "J2", "M", "R1", "R2", "R3", "TAIL"],
        "overlays": [
            ("hook", dict(kicker="BERNIAGA SENDIRI?", title="Cuma perlu *SSM* + penyata bank *6 bulan*", frame0=True, size=74),
             ("T", "start"), ("U", "end")),
            ("chip", dict(kicker="PEMBIAYAAN", title="*LPPSA* & loan bank boleh", ic="check"), ("S", "start"), ("S", "end")),
            ("specs", {}, ("C", "start"), ("C", "end")),
            ("progress", dict(kicker="PROGRES BINAAN", title="Hampir *siap*", count_at=0.3), ("D", "start"), ("D", "end")),
            ("ccc", {}, ("G", "start"), ("G", "end")),
            ("map", dict(kicker="BUKIT PINANG, KEDAH", title="Depan *jalan utama*",
                         pins=[("Kepala Batas", (205, 300), ("A", 4.84)), ("Hospital<br>Sultanah Bahiyah", (575, 330), ("A", 6.44))]),
             ("A", "start"), ("A", "end")),
            ("chip", dict(kicker="MASTER BEDROOM", title="*Sangat luas*, siling tinggi", ic="bed"), ("I", "start"), ("I", "end")),
            ("chip", dict(kicker="BILIK AIR", title="*Fully tiled* sampai atas", ic="bath"), ("J2", "start"), ("J2", "end")),
            ("chip", dict(kicker="3 BILIK TIDUR", title="Ini *bilik ketiga*", ic="bed"), ("M", "start"), ("M", "end")),
            ("chip", dict(kicker="DAH NAK SIAP", title="Dekat *segala kemudahan*", ic="pin"), ("R1", "start"), ("R2", "end")),
            ("cta", dict(rows=[], end_at=("R3", "start"), end_kicker="TERES DAH NAK SIAP"), ("R3", "start"), ("TAIL", "end")),
        ],
    },
    "v3-tour": {
        "title": "House tour",
        "order": ["I", "C", "F", "J1", "J2", "K", "M", "E", "D", "G", "S", "T", "U", "TAIL"],
        "overlays": [
            ("hook", dict(kicker="HOUSE TOUR · TERES", title="Master bedroom *sangat luas*", frame0=True), ("I", "start"), ("I", "end")),
            ("specs", {}, ("C", "start"), ("C", "end")),
            ("chip", dict(kicker="LUAR RUMAH", title="Ini *ruang parking*", ic="car"), ("F", "start"), ("F", "end")),
            ("chip", dict(kicker="BILIK AIR", title="Tinggi, *fully tiled* sampai atas", ic="bath"), ("J1", "start"), ("J2", "end")),
            ("chip", dict(kicker="BILIK KEDUA", title="Luas, tinggi, ada *ruang pencahayaan*", ic="bed"), ("K", "start"), ("K", "end")),
            ("chip", dict(kicker="3 BILIK TIDUR", title="Ini *bilik ketiga*", ic="bed"), ("M", "start"), ("M", "end")),
            ("chip", dict(kicker="DAH SIAP DIPASANG", title="Autogate & *pagar solid*", ic="gate"), ("E", "start"), ("E", "end")),
            ("progress", dict(kicker="PROGRES BINAAN", title="Hampir *siap*", count_at=0.3), ("D", "start"), ("D", "end")),
            ("ccc", {}, ("G", "start"), ("G", "end")),
            ("cta", dict(rows=[(("S", 97.42), "Loan *LPPSA*"), (("S", 98.46), "Loan *bank*"),
                               (("T", 99.80), "Berniaga: *SSM* + penyata bank *6 bulan*")],
                         end_at=("U", "start")), ("S", "start"), ("TAIL", "end")),
        ],
    },
    "v4-lokasi": {
        "title": "Lokasi strategik",
        "order": ["A", "B", "Q", "C", "D", "G", "I", "R1", "R2", "R3", "S", "T", "U", "TAIL"],
        "overlays": [
            ("map", dict(kicker="BUKIT PINANG, KEDAH", title="Depan *jalan utama*", frame0=True,
                         pins=[("Kepala Batas", (205, 300), ("A", 4.84)), ("Hospital<br>Sultanah Bahiyah", (575, 330), ("A", 6.44))]),
             ("A", "start"), ("A", "end")),
            ("hook", dict(kicker="BUKIT PINANG, KEDAH", title=f"*{ESTATE}*"), ("B", "start"), ("B", "end")),
            ("chip", dict(kicker="PILIHAN UNIT", title="Menghadap *taman permainan* atau *jalan utama*", ic="pin"), ("Q", "start"), ("Q", "end")),
            ("specs", {}, ("C", "start"), ("C", "end")),
            ("progress", dict(kicker="PROGRES BINAAN", title="Dah *70%* siap", count_at=0.3), ("D", "start"), ("D", "end")),
            ("ccc", {}, ("G", "start"), ("G", "end")),
            ("chip", dict(kicker="MASTER BEDROOM", title="*Sangat luas*, siling tinggi", ic="bed"), ("I", "start"), ("I", "end")),
            ("chip", dict(kicker="DAH NAK SIAP", title="Dekat *segala kemudahan*", ic="pin"), ("R1", "start"), ("R2", "end")),
            ("hook", dict(kicker="BUKIT PINANG, KEDAH", title=f"*{ESTATE}*"), ("R3", "start"), ("R3", "end")),
            ("cta", dict(rows=[(("S", 97.42), "Loan *LPPSA*"), (("S", 98.46), "Loan *bank*"),
                               (("T", 99.80), "Berniaga: *SSM* + penyata bank *6 bulan*")],
                         end_at=("U", "start")), ("S", "start"), ("TAIL", "end")),
        ],
    },
}


def r3(x):
    return round(x + 1e-9, 3)


def build(name, spec):
    order = spec["order"]
    # ---- edit list: each segment's place on the output clock
    place, fr = {}, 0
    for sid in order:
        a, b, _ = SEGMENTS[sid]
        # land every cut on a frame; clip ends equal the next clip's start exactly
        n = round((b - a) * FPS)
        o, e = round(fr / FPS, 4), round((fr + n) / FPS, 4)
        place[sid] = (o, round(e - o, 4), a)
        fr += n
    total = round(fr / FPS, 4)

    def at(anchor):
        seg, what = anchor
        o, d, a = place[seg]
        if what == "start":
            return o
        if what == "end":
            return r3(o + d)
        return r3(o + (what - a))

    pdir = os.path.join(OUT, name)
    if os.path.exists(pdir):
        shutil.rmtree(pdir)
    os.makedirs(os.path.join(pdir, "compositions"))
    # assets: hard links to the shared files (no extra disk)
    for sub in ("video", "sfx"):
        os.makedirs(os.path.join(pdir, "assets", sub))
        for f in os.listdir(os.path.join(ROOT, "assets", sub)):
            os.link(os.path.join(ROOT, "assets", sub, f), os.path.join(pdir, "assets", sub, f))

    hosts, sfx_events, edl = [], [], []
    # ---- overlays
    for i, (kind, params, a0, a1) in enumerate(spec["overlays"]):
        s0, s1 = at(a0), at(a1)
        dur = r3(s1 - s0)
        sid = f"o{i + 1:02d}-{kind}"
        p = dict(params)
        if kind == "hook":
            html, sfx = S.hook(sid, p.pop("kicker"), p.pop("title"), dur, **p)
        elif kind == "progress":
            html, sfx = S.progress(sid, dur, p["kicker"], p["title"], p.get("count_at", 0.45))
        elif kind == "ccc":
            html, sfx = S.ccc(sid, dur, CCC_LABEL)
        elif kind == "map":
            pins = [(lab, xy, r3(at(anc) - s0)) for lab, xy, anc in p["pins"]]
            html, sfx = S.mapscene(sid, dur, p["kicker"], p["title"], pins, frame0=p.get("frame0", False))
        elif kind == "specs":
            html, sfx = S.specs(sid, dur)
        elif kind == "chip":
            html, sfx = S.chip(sid, dur, p["kicker"], p["title"], p.get("ic", "check"))
        elif kind == "cta":
            rows = [(r3(at(anc) - s0), txt) for anc, txt in p["rows"]]
            html, sfx = S.cta(sid, dur, rows, r3(at(p["end_at"]) - s0), ESTATE, AREA, p.get("end_kicker", "ANDA LAYAK MEMOHON"))
        else:
            raise ValueError(kind)
        with open(os.path.join(pdir, "compositions", f"{sid}.html"), "w") as fh:
            fh.write(html)
        hosts.append((sid, s0, dur))
        for nm, lt, vol in sfx:
            sfx_events.append((nm, s0 + lt, vol))
        edl.append(f"{s0:7.2f}-{s1:7.2f}  overlay {kind:8s} {params.get('title', params.get('kicker', ''))}")

    # ---- captions: map source-time groups onto the output clock
    groups = []
    for sid in order:
        o, d, a = place[sid]
        for gs, ge, text in SEGMENTS[sid][2]:
            s = max(o, o + gs - a - 0.06)
            e = min(o + d, o + ge - a + 0.12)
            if e - s > 0.25:
                groups.append([r3(s), r3(e), text])
    groups.sort()
    for g, nxt in zip(groups, groups[1:]):
        g[1] = min(g[1], nxt[0])
    if groups and groups[0][0] < 0.12:
        groups[0][0] = 0.12  # a caption at 0 s reads as pre-existing
    cap_html, _ = S.captions("captions", [tuple(g) for g in groups])
    with open(os.path.join(pdir, "compositions", "captions.html"), "w") as fh:
        fh.write(cap_html)

    # ---- root
    vids, js = [], []
    for k, sid in enumerate(order):
        o, d, a = place[sid]
        muted = sid == "TAIL"
        audio_attr = 'muted' if muted else 'data-has-audio="true" data-fade-in="0.03" data-fade-out="0.05"'
        vids.append(
            f'      <div class="vwrap" id="w{k}" style="z-index:{k + 1}"><video id="v{k}" class="clip" src="assets/video/source_sdr.mp4" '
            f'data-start="{o}" data-duration="{d}" data-media-start="{r3(a)}" data-track-index="0" playsinline {audio_attr}></video></div>')
        base = 1.0 if k % 2 == 0 else 1.1
        oy = "42%" if k % 2 else "50%"
        js.append(f'      tl.set("#w{k}", {{ scale: {base}, transformOrigin: "50% {oy}" }}, 0);')
        if sid in EMPHASIS and a <= EMPHASIS[sid] < SEGMENTS[sid][1]:
            te = r3(o + EMPHASIS[sid] - a)
            js.append(f'      tl.fromTo("#w{k}", {{ scale: {base} }}, {{ scale: {base + 0.08:.2f}, duration: 0.35, ease: "power3.out" }}, {te});')
        edl.append(f"{o:7.2f}-{o + d:7.2f}  video   src {a:6.2f}-{a + d:6.2f}  [{sid}]")

    host_html = []
    for sid, s0, dur in hosts:
        host_html.append(
            f'      <div id="{sid}" data-composition-id="{sid}" data-composition-src="compositions/{sid}.html" data-start="{s0}" '
            f'data-duration="{dur}" data-track-index="2" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index:60"></div>')
    host_html.append(
        f'      <div id="captions" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" '
        f'data-duration="{total}" data-track-index="3" data-track-kind="captions" data-width="1080" data-height="1920" style="z-index:70"></div>')

    # ---- sound effects: the file's hit lands one frame after the picture
    sfx_events.sort(key=lambda e: e[1])
    lanes_end, audio_html = [], []
    for j, (nm, hit, vol) in enumerate(sfx_events):
        start = hit + FRAME - SFX_PEAK[nm]
        mstart = 0.0
        if start < 0:
            mstart, start = -start, 0.0
        dur = min(SFX_LEN[nm] - mstart, total - start)
        if dur <= 0.05:
            continue
        lane = next((li for li, le in enumerate(lanes_end) if le <= start), None)
        if lane is None:
            lanes_end.append(0)
            lane = len(lanes_end) - 1
        lanes_end[lane] = start + dur
        audio_html.append(
            f'      <audio id="sfx{j + 1:02d}" class="clip" src="assets/sfx/{nm}.wav" data-start="{r3(start)}" data-duration="{r3(dur)}" '
            f'data-media-start="{r3(mstart)}" data-volume="{vol}" data-track-index="{5 + lane}"></audio>')
        edl.append(f"{start:7.2f}          sfx     {nm} vol {vol}")

    index = f"""<!doctype html>
<html lang="ms" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: #000; }}
      #root {{ width: 100%; height: 100%; position: relative; overflow: hidden; font-family: Inter, sans-serif; }}
      #ground {{ position: absolute; inset: 0; background: #0b0c0f; }}
      .vwrap {{ position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; overflow: hidden; }}
      .vwrap video {{ position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; object-fit: cover; }}
      #scrim {{ position: absolute; inset: 0; z-index: 50; pointer-events: none;
        background: linear-gradient(180deg, rgba(0,0,0,.42) 0px, rgba(0,0,0,.16) 760px, rgba(0,0,0,0) 900px,
                                    rgba(0,0,0,0) 1000px, rgba(0,0,0,.30) 1250px, rgba(0,0,0,.18) 1920px); }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{total}" data-width="1080" data-height="1920">
      <div id="ground"></div>
{chr(10).join(vids)}
      <div id="scrim"></div>
{chr(10).join(host_html)}
{chr(10).join(audio_html)}
    </div>
    <script>
      const tl = gsap.timeline({{ paused: true }});
{chr(10).join(js)}
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
"""
    with open(os.path.join(pdir, "index.html"), "w") as fh:
        fh.write(index)
    for f in ("hyperframes.json",):
        shutil.copy(os.path.join(ROOT, f), os.path.join(pdir, f))
    with open(os.path.join(pdir, "meta.json"), "w") as fh:
        json.dump({"id": f"pinang-cerah-{name}", "name": f"{ESTATE} — {spec['title']}"}, fh, indent=2)
    with open(os.path.join(pdir, "package.json"), "w") as fh:
        json.dump({"name": f"pinang-cerah-{name}", "private": True, "type": "module", "scripts": {
            "check": "npx --yes hyperframes@0.10.2 check",
            "render": "npx --yes hyperframes@0.10.2 render"}}, fh, indent=2)
    with open(os.path.join(pdir, "EDL.txt"), "w") as fh:
        fh.write(f"{name}: {total:.2f}s\n" + "\n".join(sorted(edl)) + "\n\nCAPTIONS\n" +
                 "\n".join(f"{s:7.2f}-{e:7.2f}  {t}" for s, e, t in groups) + "\n")
    return total


if __name__ == "__main__":
    only = sys.argv[1:]
    for n, sp in VARIANTS.items():
        if only and n not in only:
            continue
        print(f"{n}: {build(n, sp):.2f}s")
