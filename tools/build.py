#!/usr/bin/env python3
"""Generate the four HyperFrames projects (and poster projects) from one source clip.

Usage: python3 tools/build.py            # writes videos/* and posters/*
Media (footage.mp4) is linked in by tools/prepare_media.sh (not committed).
"""
import json, os, re, shutil
import components as C
from segments import SEG

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORDS = json.load(open(os.path.join(os.path.dirname(__file__), "transcript.json")))
ALLW = [w for s in WORDS for w in s["words"]]

# ---------------------------------------------------------------------------
# The four edits. Segments are keys of SEG (cut on silences, pauses removed).
# Overlay anchors: (segment_key, offset_seconds) -> time in the edited timeline.
VIDEOS = [
    dict(
        slug="v1-owner-tak-pernah-duduk",
        title="Owner Beli, Tak Pernah Duduk",
        angle="Hook: rumah 'baru' yang owner tak pernah duduk -> full house tour",
        segs=["E1", "E2", "B", "C", "D", "F", "G", "H", "L", "M", "N", "O", "P", "Q", "R", "T", "U", "W", "X", "Z", "AA", "AB", "AC", "AD"],
        vis={"X": [(66.60, None, 1.0)]},
        overlays=[
            ("hook", "E1", 0, "E2", dict(kicker="Dijual · Taman Jelutong", lines=["Owner beli,", "tak pernah", "duduk."], accent_line=2, sub="Rumah kira koyak plastik je.")),
            ("points", "B", 0.05, "C", dict(eyebrow="Lokasi & lot", rows=[("pin", "Fasa 2,", "Taman Jelutong"), ("ruler", "Bukaan", "23' × 70'")], row_times=["B+0.25", "C+0.1"])),
            ("tag", "D", 0.0, "D", dict(title="Ruang Tamu", index="01", icon_name="home")),
            ("points", "F", 0.05, "F", dict(eyebrow="Kosong & bersih", rows=[("brush", "Sedia untuk", "ID sendiri")], top=300)),
            ("tag", "G", 0.0, "G", dict(title="Master Bedroom", index="02", icon_name="bed")),
            ("tag", "H", 0.0, "H", dict(title="Toilet Master", sub="Plastik masih ada", icon_name="bath")),
            ("tag", "L", 0.0, "L", dict(title="Bilik Ke-4", index="03", icon_name="bed")),
            ("tag", "M", 0.0, "N", dict(title="Ruang Dapur", sub="Macam baru", index="04", icon_name="home")),
            ("points", "O", 0.0, "O", dict(eyebrow="Bukti", rows=[("check", "Plastik pun", "belum buang")], top=470)),
            ("tag", "P", 0.0, "Q", dict(title="Bilik Ke-2", sub="Siling tinggi", index="05", icon_name="bed")),
            ("points", "Q", 0.9, "Q", dict(eyebrow="Siling tinggi", rows=[("stairs", "Sesuai buat", "loteng")], top=470)),
            ("tag", "R", 0.0, "R", dict(title="Bilik Ke-3", index="06", icon_name="bed")),
            ("tag", "T", 0.0, "T", dict(title="Toilet Ke-2", index="07", icon_name="bath")),
            ("tag", "U", 0.0, "W", dict(title="Tanah Belakang", icon_name="leaf")),
            ("points", "W", 0.1, "W", dict(eyebrow="Bonus tanah", rows=[("leaf", "Lebihan", "± 5 kaki")], top=470)),
            ("house3d", "X", 0.0, "X", dict(mode="card")),
            ("points", "Z", 0.0, "Z", dict(eyebrow="Pembiayaan", rows=[("bank", "LPPSA", "✓"), ("bank", "Loan bank", "✓"), ("bank", "SJKP", "✓")], row_times=["Z+0.25", "Z+1.05", "Z+2.1"])),
            ("points", "AB", 0.0, "AC", dict(eyebrow="Ikut citarasa", rows=[("brush", "Cat semula"), ("home", "Renovate"), ("spark", "Idea", "sendiri")], row_times=["AB+0.1", "AC+0.1", "AC+1.3"])),
            ("cta", "AD", 0.0, "AD", dict(title="Berminat?", line="Isi borang di bawah", sub="Fasa 2, Taman Jelutong · 1,600 sqft")),
        ],
    ),
    dict(
        slug="v2-plastik-belum-buang",
        title="Plastik Pun Belum Buang",
        angle="Hook: bukti rumah masih baru (plastik belum buang) -> keadaan rumah",
        segs=["O", "E1", "E2", "G", "H", "J", "M", "N", "F", "AA", "AB", "AC", "AD"],
        overlays=[
            ("hook", "O", 0, "E1", dict(kicker="Rumah dijual", lines=["Plastik pun", "belum", "buang."], accent_line=1, sub="Owner tak pernah duduk.")),
            ("points", "E2", 0.0, "E2", dict(eyebrow="Kenapa macam baru?", rows=[("check", "Owner beli,", "tak buat apa"), ("check", "Tak pernah", "diduduki")], row_times=["E2+0.2", "E2+1.9"])),
            ("tag", "G", 0.0, "G", dict(title="Master Bedroom", icon_name="bed")),
            ("tag", "H", 0.0, "J", dict(title="Toilet Master", sub="Plastik masih ada", icon_name="bath")),
            ("tag", "M", 0.0, "N", dict(title="Ruang Dapur", sub="Macam baru", icon_name="home")),
            ("points", "F", 0.05, "F", dict(eyebrow="Kosong & bersih", rows=[("brush", "Sedia untuk", "ID sendiri")], top=300)),
            ("points", "AB", 0.0, "AC", dict(eyebrow="Ikut citarasa", rows=[("brush", "Cat semula"), ("home", "Renovate"), ("spark", "Idea", "sendiri")], row_times=["AB+0.1", "AC+0.1", "AC+1.3"])),
            ("cta", "AD", 0.0, "AD", dict(title="Berminat?", line="Isi borang di bawah", sub="LPPSA · Loan bank · SJKP")),
        ],
    ),
    dict(
        slug="v3-1600-sqft",
        title="1,600 sqft · Bukaan 23x70",
        angle="Hook: angka keluasan (3D model rumah) -> spec bilik demi bilik",
        cap_skip=("X", "C"),
        segs=["X", "C", "B", "D", "G", "L", "P", "Q", "R", "T", "U", "W", "Y", "Z", "AD"],
        overlays=[
            ("house3d", "X", 0.0, "C", dict(mode="full", kicker="Total keluasan")),
            ("tag", "B", 0.0, "B", dict(title="Taman Jelutong", sub="Fasa 2", icon_name="pin")),
            ("tag", "D", 0.0, "D", dict(title="Ruang Tamu", icon_name="home")),
            ("tag", "G", 0.0, "G", dict(title="Master Bedroom", sub="Bilik 1 / 4", icon_name="bed")),
            ("tag", "L", 0.0, "L", dict(title="Bilik Ke-4", sub="Bilik 2 / 4", icon_name="bed")),
            ("tag", "P", 0.0, "Q", dict(title="Bilik Ke-2", sub="Bilik 3 / 4", icon_name="bed")),
            ("points", "Q", 0.9, "Q", dict(eyebrow="Siling tinggi", rows=[("stairs", "Sesuai buat", "loteng")], top=470)),
            ("tag", "R", 0.0, "R", dict(title="Bilik Ke-3", sub="Bilik 4 / 4", icon_name="bed")),
            ("tag", "T", 0.0, "T", dict(title="Toilet Ke-2", sub="2 bilik air", icon_name="bath")),
            ("tag", "U", 0.0, "W", dict(title="Tanah Belakang", icon_name="leaf")),
            ("points", "W", 0.1, "W", dict(eyebrow="Bonus tanah", rows=[("leaf", "Lebihan", "± 5 kaki")], top=470)),
            ("points", "Y", 0.0, "Z", dict(eyebrow="Ringkasan", rows=[("area", "1,600", "sqft"), ("bed", "4 bilik ·", "2 toilet"), ("bank", "LPPSA · Bank ·", "SJKP")], row_times=["Y+0.2", "Y+0.6", "Z+0.3"])),
            ("cta", "AD", 0.0, "AD", dict(title="Berminat?", line="Isi borang di bawah", sub="Fasa 2, Taman Jelutong")),
        ],
    ),
    dict(
        slug="v4-boleh-lppsa-sjkp",
        title="Boleh LPPSA, Loan Bank, SJKP",
        angle="Hook: pembiayaan (penjawat awam / bank / SJKP) -> kenapa rumah ni berbaloi",
        segs=["Z", "AA", "E2", "F", "Q", "AB", "AC", "X", "AD"],
        overlays=[
            ("hook", "Z", 0, "Z", dict(kicker="Rumah dijual · Taman Jelutong", lines=["LPPSA.", "Loan bank.", "SJKP."], accent_line=2, sub="Semua pun boleh.")),
            ("tag", "AA", 0.0, "AA", dict(title="Rumah memang cantik", icon_name="spark")),
            ("points", "E2", 0.0, "E2", dict(eyebrow="Keadaan", rows=[("check", "Owner tak", "pernah duduk")], top=300)),
            ("points", "F", 0.05, "F", dict(eyebrow="Kosong & bersih", rows=[("brush", "Sedia untuk", "ID sendiri")], top=300)),
            ("points", "Q", 0.2, "Q", dict(eyebrow="Bilik ke-2 · siling tinggi", rows=[("stairs", "Sesuai buat", "loteng")], top=300)),
            ("points", "AB", 0.0, "AC", dict(eyebrow="Ikut citarasa", rows=[("brush", "Cat semula"), ("home", "Renovate"), ("spark", "Idea", "sendiri")], row_times=["AB+0.1", "AC+0.1", "AC+1.3"])),
            ("house3d", "X", 0.0, "X", dict(mode="card")),
            ("cta", "AD", 0.0, "AD", dict(title="Berminat?", line="Isi borang di bawah", sub="Fasa 2, Taman Jelutong · 1,600 sqft")),
        ],
    ),
]

# Picture for each sentence, always full frame (no crop, no zoom).
# Default is the footage under the words. Rooms piled with the owner's things or
# floor litter are swapped for clean full-frame shots of the house:
#   VIS     fixed replacement (media_start, out_duration|None=rest, playback_rate)
#   SWAP    segments filled from CLEAN_POOL, skipping footage already on screen in that video
VIS = {
    "E1": [(0.30, None, 1.0)],           # was: door onto a pile of boxes
    "L":  [(41.60, None, 1.0)],          # was: room full of boxes -> empty bedroom
    "P":  [(24.45, None, 1.0)],          # was: cluttered room -> clean corridor
    "U":  [(47.0, None, 1.0)],           # was: cloth on the floor
    "X":  [(0.30, None, 1.0)],
    "Y":  [(63.5, None, 1.0)],
    "Z":  [(57.40, None, 1.0)],          # was: corridor with clutter in view
}
SWAP = {"E2", "F", "G", "Q"}             # plastic scraps / cloth on the floor / boxes in bilik 2
# Clean full-frame windows (src_in, src_out) per swapped segment, in order of preference.
# Labelled rooms only get footage of that kind of room (G = master bedroom, Q = tall bedroom).
_ANY = [(40.40, 43.50), (61.00, 63.70), (64.00, 67.80), (2.00, 7.40), (28.40, 32.00),
        (55.40, 60.90), (24.00, 25.40), (68.00, 70.10), (18.40, 21.40), (44.00, 46.00), (7.40, 8.20)]
CLEAN_POOL = {
    "G": [(15.40, 17.30), (12.20, 13.30), (40.40, 43.50)],
    "Q": [(40.40, 43.50), (12.20, 13.30), (15.40, 17.30)],
    "E2": _ANY,
    "F": _ANY,
}
SWAP_ORDER = ["G", "Q", "E2", "F"]   # room-specific picks first


def _free(a, b, used):
    free = [(a, b)]
    for ua, ub in used:
        nxt = []
        for fa, fb in free:
            if ub <= fa or ua >= fb:
                nxt.append((fa, fb))
            else:
                if ua > fa: nxt.append((fa, ua))
                if ub < fb: nxt.append((ub, fb))
        free = nxt
    return free


def pick_pictures(v, place):
    """Return {seg: [(media_start, out_duration, rate), ...]} for one video.
    Swapped segments take clean footage not yet on screen in this video; if a long
    cut runs out, footage is only reused when it was last seen several cuts away."""
    segs = v["segs"]
    out, used = {}, []          # used: (src_in, src_out, cut_index)
    for i, k in enumerate(segs):
        if k in SWAP:
            continue
        s, e, _ = SEG[k]
        d = place[k][1]
        pieces = v.get("vis", {}).get(k) or VIS.get(k) or [(s, None, 1.0)]
        t, res = 0.0, []
        for ms, pd, rate in pieces:
            pd = round(d - t, 3) if pd is None else pd
            res.append((ms, pd, rate)); used.append((ms, ms + pd * rate, i)); t += pd
        out[k] = res
    for i, k in sorted(((i, k) for i, k in enumerate(segs) if k in SWAP), key=lambda x: SWAP_ORDER.index(x[1])):
        need, res = place[k][1], []
        for gap in (None, 4, 3, 2):   # None = never reuse; else reuse footage last seen >= gap cuts away
            block = [(a, b) for a, b, j in used if gap is None or abs(j - i) < gap]
            for a, b in CLEAN_POOL[k]:
                for fa, fb in _free(a, b, sorted(block)):
                    if fb - fa < 0.8 or need <= 0.01:
                        continue
                    take = need if fb - fa >= need else fb - fa
                    if need - take < 0.8 and take < need:   # never leave a sliver of a shot
                        take = need - 0.8
                        if take < 0.8:
                            continue
                    take = round(take, 3)
                    res.append((round(fa, 3), take, 1.0)); used.append((fa, fa + take, i)); block.append((fa, fa + take))
                    need = round(need - take, 3)
                if need <= 0.01:
                    break
            if need <= 0.01:
                break
        assert need <= 0.01, (v["slug"], k, need)
        out[k] = res
    return out


SFX_VOL = {"whoosh": 0.30, "whoosh-short": 0.24, "click-soft": 0.85, "pop": 0.55, "impact-bass-1": 0.13, "riser": 0.09, "sparkle": 0.16}
SFX_PEAK = {"whoosh": 0.162, "whoosh-short": 0.162, "click-soft": 0.073, "pop": 0.12, "impact-bass-1": 0.073, "riser": 3.472, "sparkle": 0.027}
SFX_LEN = {"whoosh": 0.575, "whoosh-short": 0.575, "click-soft": 0.37, "pop": 0.72, "impact-bass-1": 2.12, "riser": 10.03, "sparkle": 1.8}


def layout(segs):
    t, out = 0.0, {}
    for k in segs:
        s, e, _ = SEG[k]
        out[k] = (round(t, 3), round(e - s, 3))
        t += e - s
    return out, round(t, 3)


def caption_chunks(segs, place, skip=()):
    chunks = []
    for k in segs:
        if k in skip:
            continue
        s, e, text = SEG[k]
        T0, _ = place[k]
        ws = [w for w in ALLW if w["s"] >= s - 0.25 and w["e"] <= e + 0.25]
        sp0 = max(s + 0.02, ws[0]["s"] if ws else s)
        sp1 = min(e - 0.04, ws[-1]["e"] if ws else e)
        words = text.split()
        wt = [len(re.sub(r"[^\w]", "", w)) + 1.5 for w in words]
        tot = sum(wt)
        acc, timed = 0.0, []
        for w, x in zip(words, wt):
            a = sp0 + (sp1 - sp0) * acc / tot
            acc += x
            b = sp0 + (sp1 - sp0) * acc / tot
            timed.append((w, T0 + a - s, T0 + b - s))
        # chunk: <= 4 words, break after punctuation
        cur = []
        for i, item in enumerate(timed):
            cur.append(item)
            if len(cur) >= 4 or re.search(r"[.,?!]$", item[0]) and len(cur) >= 2 or i == len(timed) - 1:
                chunks.append(cur)
                cur = []
    out = []
    for i, ch in enumerate(chunks):
        st = ch[0][1] - 0.04
        en = ch[-1][2] + 0.25
        if i + 1 < len(chunks):
            en = min(en, chunks[i + 1][0][1] - 0.04)
        out.append(dict(start=max(0, st), end=en, words=ch))
    return out


def resolve(expr, place, base_seg):
    if isinstance(expr, (int, float)):
        return place[base_seg][0] + expr
    m = re.match(r"(\w+)\+([\d.]+)", expr)
    return place[m.group(1)][0] + float(m.group(2))


def build_video(v):
    pdir = os.path.join(ROOT, "videos", v["slug"])
    os.makedirs(os.path.join(pdir, "compositions"), exist_ok=True)
    os.makedirs(os.path.join(pdir, "assets", "sfx"), exist_ok=True)
    os.makedirs(os.path.join(pdir, "assets", "lib"), exist_ok=True)
    for f in os.listdir(os.path.join(ROOT, "shared", "sfx")):
        shutil.copy(os.path.join(ROOT, "shared", "sfx", f), os.path.join(pdir, "assets", "sfx", f))
    for f in os.listdir(os.path.join(ROOT, "shared", "lib")):
        shutil.copy(os.path.join(ROOT, "shared", "lib", f), os.path.join(pdir, "assets", "lib", f))
    for f in os.listdir(os.path.join(pdir, "compositions")):
        os.remove(os.path.join(pdir, "compositions", f))

    place, total = layout(v["segs"])
    hosts, sfx = [], []
    uses3d = False
    counts = {}

    def add_sfx(name, t_hit):
        st = max(0.0, t_hit - SFX_PEAK[name] + 1 / 30)
        sfx.append((name, round(st, 3)))

    for kind, a_seg, a_off, end_seg, params in v["overlays"]:
        counts[kind] = counts.get(kind, 0) + 1
        cid = f"{kind}{counts[kind]}" if kind != "hook" else "hook"
        start = place[a_seg][0] + a_off
        end = place[end_seg][0] + place[end_seg][1]
        if kind in ("tag",):
            end = min(end, start + max(1.3, end - start))
        dur = round(end - start, 3)
        p = dict(params)
        if "row_times" in p:
            p["row_times"] = [resolve(x, place, a_seg) - start for x in p["row_times"]]
        if kind == "hook":
            html = C.hook(cid, dur, **p)
            add_sfx("impact-bass-1", 0.0 + 1 / 30)
        elif kind == "tag":
            html = C.tag(cid, dur, **p)
            add_sfx("click-soft", start + 0.15)
            add_sfx("whoosh-short" if counts[kind] % 2 else "whoosh", start + 0.08)
        elif kind == "points":
            html = C.points(cid, dur, **p)
            add_sfx("whoosh", start + 0.2)
            for rt in (p.get("row_times") or [0.22 + i * 0.22 for i in range(len(p["rows"]))])[1:]:
                add_sfx("pop", start + rt + 0.1)
        elif kind == "cta":
            html = C.cta(cid, dur, **p)
            add_sfx("riser", start + 0.2)
            add_sfx("pop", start + 0.35)
        elif kind == "house3d":
            uses3d = True
            html = C.house3d(cid, dur, start, **p)
            add_sfx("whoosh", start + 0.1)
            add_sfx("sparkle", start + 1.4)
        open(os.path.join(pdir, "compositions", f"{cid}.html"), "w").write(html)
        hosts.append((cid, start, dur))

    # captions: everything except the CTA line (the card says it)
    caps = caption_chunks(v["segs"], place, skip=("AD",) + tuple(v.get("cap_skip", ())))
    open(os.path.join(pdir, "compositions", "captions.html"), "w").write(C.captions("captions", caps))

    # ---------------- root ----------------
    vids, voice = [], []
    pics = pick_pictures(v, place)
    for i, k in enumerate(v["segs"]):
        s, e, _ = SEG[k]
        T0, d = place[k]
        # clean voice track (RNNoise + EQ/compression), cut exactly like the speech
        voice.append(
            f'      <audio id="vo{i+1:02d}" class="clip" src="assets/voice.wav" data-start="{T0:.3f}" data-duration="{d:.3f}" '
            f'data-media-start="{s:.3f}" data-track-index="3" data-volume="0.72" data-fade-in="0.015" data-fade-out="0.03"></audio>')
        # picture: full frame, clean shots only (see VIS / SWAP)
        t = T0
        for j, (ms, pd, rate) in enumerate(pics[k]):
            rate_attr = "" if rate == 1.0 else f' data-playback-rate="{rate}"'
            vids.append(
                f'        <video id="seg{i+1:02d}{chr(97+j)}" class="clip" src="assets/footage.mp4" data-start="{t:.3f}" data-duration="{pd:.3f}" '
                f'data-media-start="{ms:.3f}"{rate_attr} data-track-index="0" muted playsinline '
                f'style="position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover;"></video>')
            t += pd
    host_html = []
    for z, (cid, st, d) in enumerate(hosts):
        host_html.append(
            f'      <div id="{cid}" data-composition-id="{cid}" data-composition-src="compositions/{cid}.html" '
            f'data-start="{st:.3f}" data-duration="{d:.3f}" data-track-index="1" data-track-kind="graphics" '
            f'data-width="1080" data-height="1920" style="z-index:{10+z}"></div>')
    # sfx lanes: avoid overlaps per lane
    lanes, sfx_html = [], []
    for n, (name, st) in enumerate(sorted(sfx, key=lambda x: x[1])):
        en = st + SFX_LEN[name]
        li = next((i for i, le in enumerate(lanes) if le <= st), None)
        if li is None:
            lanes.append(en); li = len(lanes) - 1
        else:
            lanes[li] = en
        if st >= total - 0.05:
            continue
        dur_attr = f' data-duration="{min(SFX_LEN[name], total - st):.3f}"'
        sfx_html.append(f'      <audio id="sfx{n+1:02d}" class="clip" src="assets/sfx/{name}.mp3" data-start="{st:.3f}"{dur_attr} '
                        f'data-track-index="{4+li}" data-volume="{SFX_VOL[name]}"></audio>')

    js = []  # no punch-ins / zoom: footage stays at its original framing

    three_tag = '    <script src="assets/lib/three.iife.js"></script>\n' if uses3d else ""
    index = f"""<!doctype html>
<html lang="ms">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>{C.esc(v['title'])}</title>
    <script src="assets/lib/gsap.min.js"></script>
{three_tag}    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ width: 1080px; height: 1920px; overflow: hidden; background: #000; }}
      #root {{ position: relative; width: 1080px; height: 1920px; overflow: hidden; font-family: Montserrat, Inter, sans-serif; }}
      #vwrap {{ position: absolute; inset: 0; transform-origin: 50% 45%; }}
      #shade {{ position: absolute; inset: 0; pointer-events: none;
        background: linear-gradient(180deg, rgba(0,0,0,.28) 0%, rgba(0,0,0,0) 18%, rgba(0,0,0,0) 66%, rgba(0,0,0,.38) 100%); }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{total:.3f}" data-width="1080" data-height="1920">
      <div id="vwrap">
{chr(10).join(vids)}
      </div>
      <div id="shade"></div>
{chr(10).join(host_html)}
      <div id="captions" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="{total:.3f}" data-track-index="2" data-track-kind="captions" data-width="1080" data-height="1920" style="z-index:60"></div>
{chr(10).join(voice)}
{chr(10).join(sfx_html)}
    </div>
    <script>
      const tl = gsap.timeline({{ paused: true }});
      {chr(10).join('      ' + j for j in js).lstrip()}
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
"""
    open(os.path.join(pdir, "index.html"), "w").write(index)
    hf = {"name": v["slug"], "skill": "hyperframes"}
    open(os.path.join(pdir, "hyperframes.json"), "w").write(json.dumps(hf, indent=2) + "\n")
    edl = {"title": v["title"], "angle": v["angle"], "duration": total,
           "segments": [dict(key=k, out_start=place[k][0], src_in=SEG[k][0], src_out=SEG[k][1], text=SEG[k][2]) for k in v["segs"]],
           "overlays": [dict(id=c, start=round(s, 2), duration=d) for c, s, d in hosts]}
    open(os.path.join(pdir, "edit-decision-list.json"), "w").write(json.dumps(edl, indent=2, ensure_ascii=False) + "\n")
    print(f"{v['slug']}: {total:.2f}s, {len(v['segs'])} cuts, {len(hosts)} overlays, {len(sfx_html)} sfx")
    return pdir, place, total


if __name__ == "__main__":
    for v in VIDEOS:
        build_video(v)
