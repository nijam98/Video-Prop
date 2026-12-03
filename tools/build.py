"""Generate the HyperFrames root compositions (index.html = master, part1-4.html)
from the EDL, corrected caption text, key-point chips, 3D scenes and SFX cues."""
import json, re, sys, difflib, html
GRADE = html.escape(open("tools/grade.json").read().strip(), quote=True)
sys.path.insert(0, "tools")
from edl import EDL

PROJ = "hf"
FPS = 30
END_DUR = 4.2

def q(x):  # snap to frame grid
    return round(round(x * FPS) / FPS, 4)

# ------------------------------------------------------------------ corrected captions (per tag)
CAPS = {
    "hook": "Rumah ini freehold, tapi yang available Bumi Lot, Bumi Lot 2 unit saja yang lagi available.",
    "intro": "Depan saya ni ada satu unit bungalow, The Ridge Garden, bungalow yang eksklusif dekat dengan Bukit Banyan.",
    "baki": "Untuk kawasan sini, berbaki lagi 2 unit bungalow dan satu lagi semi-D.",
    "porch": "Sekarang kita berada di porch ni.",
    "masuk": "Jom kita masuk tengok dalam.",
    "premium": "Yang penting rumah ni, dalam sangat-sangat premium, sangat eksklusif.",
    "smartkey": "Dapat dengan smart key ni.",
    "tamu": "Yang ni ruang tamu.",
    "bilik1": "Sebelah sini kita ada bilik bawah, built-in satu tandas.",
    "void": "",
    "dapur": "Dan sini ruang makan, ruang dapur. Minimalis, cantik. Kalau ID lebih kurang dalam RM100-200 ribu, memang meletup. Wah, ni memang cantik.",
    "guest": "Ini bilik bawah satu lagi, ini sebagai guest room. Okey, sini tandas yang kedua di tingkat bawah.",
    "naiknext": "Jom kita naik tingkat atas pula.",
    "naik": "Sekarang kita naik tingkat atas. Bawah ni, atas ni full SPC.",
    "keluarga": "Sini ruang keluarga yang kedua.",
    "toilet3": "Built-in ada satu toilet. Dah 3 toilet.",
    "bilik3": "Ini bilik yang ketiga, built-in juga satu, tandas full tile sampai ke atas.",
    "bilik2": "Kita ada bilik yang kedua, nampak view yang menawan, view yang eksklusif di mana? Di Bukit Banyan.",
    "tandas": "Built-in satu tandas lagi.",
    "master": "Kita panggil master bedroom.",
    "wardrobe": "Sebelah sini kita boleh buat ruang wardrobe. Sini boleh muat katil super king, ada set balkoni yang",
    "balkoni": "yang penting open facing, menghadap taman permainan.",
    "cta": "Jadi yang mana mencari bungalow di The Ridge Garden, kawasan yang premium di Bukit Banyan, boleh isi link dekat bawah ni.",
    "peluang": "Jangan lepaskan peluang untuk menikmati keindahan kehidupan di mana? Di Bukit Banyan.",
}
CAPS_OVR = {}

# ------------------------------------------------------------------ key-point chips: tag -> [(offset, kicker, text, dur)]
CHIPS = {
    "intro": [(4.4, "Lokasi", "The Ridge Garden · Bukit Banyan", 2.6)],
    "baki": [(0.9, "Baki unit", "2 bungalow + 1 semi-D", 3.2)],
    "naik": [(1.6, "Tingkat atas", "Lantai SPC penuh", 2.4)],
    "bilik3": [(0.4, "Bilik 3", "Bilik air sendiri", 2.2), (3.3, "Bilik air", "Full tile hingga siling", 2.3)],
    "porch": [(0.4, "Luar rumah", "Porch luas", 1.5)],
    "premium": [(0.4, "Kemasan", "Premium & eksklusif", 2.6)],
    "smartkey": [(0.3, "Akses", "Smart key lock", 1.6)],
    "bilik1": [(1.4, "Tingkat bawah", "Bilik + bilik air sendiri", 2.6)],
    "void": [(0.15, "Ruang", "Siling tinggi · terang", 1.15)],
    "dapur": [(0.8, "Ruang makan & dapur", "Luas · konsep minimalis", 3.2), (6.6, "Bajet ID", "± RM100K – 200K", 3.4)],
    "guest": [(1.6, "Tingkat bawah", "Guest room + tandas ke-2", 3.2)],
    "keluarga": [(0.7, "Tingkat atas", "Ruang keluarga ke-2", 2.8)],
    "toilet3": [(1.2, "Setakat ini", "3 bilik air", 2.0)],
    "bilik2": [(0.3, "Bilik 2", "View bukit menawan", 3.0)],
    "tandas": [(0.1, "Bilik 2", "Bilik air sendiri", 1.6)],
    "wardrobe": [(0.3, "Master bedroom", "Ruang wardrobe", 2.0), (2.6, "Master bedroom", "Muat katil super king", 2.6)],
    "balkoni": [(0.6, "Balkoni", "Menghadap taman permainan", 3.4)],
    "cta": [(0.8, "Status hak milik", "Freehold · Bumi Lot", 3.6), (5.2, "Tindakan", "Isi link di bio", 3.4)],
}
CHIPS_OVR = {}

# ------------------------------------------------------------------ per-variant set pieces
B = "The Ridge Garden · Bukit Banyan"
HOOKS = {
    "master": dict(k=B, h="Bungalow<br><em>Freehold</em>", s="Tinggal 2 unit sahaja"),
    "part1": dict(k=B, h="Bungalow<br><em>Eksklusif</em>", s="Tinggal 2 unit sahaja"),
    "part2": dict(k=B, h="Tinggal<br><em>2 Unit</em> Je!", s="Part 2 · Tingkat atas"),
    "part3": dict(k=B, h="Bilik Dengan<br><em>View Bukit</em>", s="Tinggal 2 unit sahaja"),
    "part4": dict(k=B, h="Tinggal<br><em>2 Unit</em> Je!", s="Part 4 · Master bedroom"),
}
ENDS = {
    "master": dict(k=B, h="Tinggal<br><em>2 Unit</em>", s="Freehold · Bumi Lot", cta="Isi link di bio"),
    "part4": dict(k=B, h="Tinggal<br><em>2 Unit</em>", s="Freehold · Bumi Lot", cta="Isi link di bio"),
    "part1": dict(k="Bersambung · Part 2", h="Tingkat<br><em>Atas</em>", s="Freehold · Bumi Lot", cta="Follow untuk sambungan"),
    "part2": dict(k="Bersambung · Part 3", h="Bilik<br><em>Tidur</em>", s="Freehold · Bumi Lot", cta="Follow untuk sambungan"),
    "part3": dict(k="Bersambung · Part 4", h="Master<br><em>Bedroom</em>", s="Freehold · Bumi Lot", cta="Follow untuk sambungan"),
}
# intro sting over the first seconds of the "intro" item (title lands with "The Ridge Garden")
STING = {"master": 3.9, "part1": 3.9}
# floor-locator badges: (tag, floor index, kicker, title)
BADGES = {
    "master": [("porch", 0, "Lokasi", "Tingkat bawah"), ("naik", 1, "Lokasi", "Tingkat atas"), ("master", 2, "Lokasi", "Master bedroom")],
    "part1": [("porch", 0, "Lokasi", "Tingkat bawah")],
    "part2": [("keluarga", 1, "Lokasi", "Tingkat atas")],
    "part3": [("bilik3", 1, "Lokasi", "Tingkat atas")],
    "part4": [("master", 2, "Lokasi", "Master bedroom")],
}
BADGE_DUR = 3.2

# ------------------------------------------------------------------ helpers
def norm(w):
    return re.sub(r"[^a-z0-9]", "", w.lower())

def align_caption(text, t0, t1, words):
    toks = text.split()
    ww = [w for w in words if t0 - 0.15 <= w["s"] < t1 - 0.05]
    A = [norm(t) for t in toks]
    B = [norm(w["w"]) for w in ww]
    times = [None] * len(toks)
    sm = difflib.SequenceMatcher(a=A, b=B, autojunk=False)
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            w = ww[blk.b + k]
            times[blk.a + k] = (max(t0, w["s"]), min(t1, w["e"]))
    # fuzzy pass for near matches (whisper spelling)
    for i, t in enumerate(times):
        if t is None:
            best = None
            for w in ww:
                r = difflib.SequenceMatcher(a=A[i], b=norm(w["w"])).ratio()
                if r > 0.6 and (best is None or r > best[0]):
                    best = (r, w)
            if best:
                cand = (max(t0, best[1]["s"]), min(t1, best[1]["e"]))
                prev = next((times[j] for j in range(i - 1, -1, -1) if times[j]), None)
                nxt = next((times[j] for j in range(i + 1, len(times)) if times[j]), None)
                if (not prev or cand[0] >= prev[0]) and (not nxt or cand[0] <= nxt[0]):
                    times[i] = cand
    # interpolate the rest
    idx = [i for i, t in enumerate(times) if t]
    if not idx:
        n = len(toks)
        return [(toks[i], t0 + (t1 - t0) * i / n, t0 + (t1 - t0) * (i + 1) / n) for i in range(n)]
    for i in range(len(toks)):
        if times[i] is None:
            p = max([j for j in idx if j < i], default=None)
            n_ = min([j for j in idx if j > i], default=None)
            a = times[p][1] if p is not None else t0
            b = times[n_][0] if n_ is not None else t1
            pi = p if p is not None else -1
            ni = n_ if n_ is not None else len(toks)
            frac = (i - pi) / (ni - pi)
            s = a + (b - a) * frac
            times[i] = (s, s + max(0.12, (b - a) / (ni - pi)))
    out = []
    for i, t in enumerate(times):
        s = max(t[0], out[-1][1] - 0.001 if out else t0)
        out.append((toks[i], s, max(s + 0.1, t[1])))
    return out

def groups(words, maxw=4):
    G, cur = [], []
    for i, (w, s, e) in enumerate(words):
        cur.append((w, s, e))
        gap = words[i + 1][1] - e if i + 1 < len(words) else 9
        txt = " ".join(x[0] for x in cur)
        if len(cur) >= maxw or (w[-1] in ".,?!" and len(cur) >= 2) or gap > 0.3 or (len(cur) >= 3 and len(txt) > 20):
            G.append(cur); cur = []
    if cur: G.append(cur)
    return G

# ------------------------------------------------------------------ build one variant
def build(name):
    items = EDL[name]
    words = json.load(open(f"work/words_{name}.json"))
    caps = dict(CAPS, **CAPS_OVR.get(name, {}))
    chips = dict(CHIPS, **CHIPS_OVR.get(name, {}))
    body, js, sfx = [], [], []
    vid_n = aud_n = 0
    t = 0.0
    item_t = {}
    z_vid = 1
    for it in items:
        dur = sum(b - a for (_, a, b) in it["a"])
        t0 = t
        item_t[it["tag"]] = (t0, t0 + dur)
        # speech
        for (src, a, b) in it["a"]:
            aud_n += 1
            body.append(f'<audio id="sp{aud_n}" class="clip" src="assets/audio/{src}.wav" data-start="{q(t)}" data-duration="{round(q(t+b-a)-q(t),4)}" data-media-start="{a}" data-volume="1" data-fade-in="0.015" data-fade-out="0.025" data-track-index="20"></audio>')
            t += b - a
        # picture
        vis = it.get("v") or [(s, a, b - a) for (s, a, b) in it["a"]]
        tv = t0
        for i, (src, a, d) in enumerate(vis):
            if i == len(vis) - 1:
                d = t0 + dur - tv
            if d <= 0.02:
                continue
            vid_n += 1
            vs, ve = q(tv), q(tv + d)
            body.append(f'<div class="vwrap" id="vw{vid_n}" style="z-index:{z_vid}"><video id="v{vid_n}" class="clip" src="assets/video/{src}.mp4" data-start="{vs}" data-duration="{round(ve-vs,4)}" data-media-start="{a}" muted playsinline data-color-grading="{GRADE}" data-track-index="0"></video></div>')
            s0, s1 = (1.0, 1.05) if vid_n % 2 else (1.05, 1.0)
            js.append(f'tl.fromTo("#vw{vid_n}",{{scale:{s0}}},{{scale:{s1},duration:{q(ve-vs)},ease:"none"}},{vs});')
            tv += d
    total_speech = t
    total = q(total_speech + END_DUR)

    # ---------------- captions
    cap_n = 0
    for it in items:
        txt = caps.get(it["tag"], "")
        if not txt:
            continue
        t0, t1 = item_t[it["tag"]]
        aw = align_caption(txt, t0, t1, words)
        G = groups(aw)
        for gi, g in enumerate(G):
            cap_n += 1
            gs = q(max(t0, g[0][1] - 0.06))
            nxt = G[gi + 1][0][1] - 0.06 if gi + 1 < len(G) else t1
            ge = q(min(max(g[-1][2] + 0.25, gs + 0.5), nxt, t1 + 0.2))
            if ge - gs < 0.2:
                ge = q(gs + 0.2)
            KW = ("freehold", "bumi", "lot")
            spans = " ".join(f'<span class="w{" kw" if norm(w) in KW else ""}" id="c{cap_n}w{k}">{html.escape(w)}</span>' for k, (w, s, e) in enumerate(g))
            body.append(f'<div class="cap clip" id="c{cap_n}" data-start="{gs}" data-duration="{q(ge-gs)}" data-track-index="5"><div class="cap-in" id="c{cap_n}i">{spans}</div></div>')
            js.append(f'tl.fromTo("#c{cap_n}i",{{opacity:0,y:10}},{{opacity:1,y:0,duration:0.14,ease:"power2.out"}},{gs});')
            for k, (w, s, e) in enumerate(g):
                js.append(f'tl.set("#c{cap_n}w{k}",{{color:"#f1d38f"}},{q(max(s, gs))});')
                if norm(w) not in KW:
                    js.append(f'tl.set("#c{cap_n}w{k}",{{color:"#ffffff"}},{q(min(max(e, s + 0.12), ge - 0.02))});')
            js.append(f'tl.to("#c{cap_n}i",{{opacity:0,duration:0.08,ease:"power2.in"}},{q(max(ge-0.08, gs+0.15))});')

    # ---------------- hook title (visible from frame 0)
    hk = HOOKS[name]
    h0, h1 = item_t["hook"]
    hd = q(h1 - 0.02)
    body.append(f'<div class="hook-scrim clip" id="hks" data-start="0" data-duration="{hd}" data-track-index="6"></div>')
    body.append(f'''<div class="hook clip" id="hook" data-start="0" data-duration="{hd}" data-track-index="7"><div class="hook-in" id="hooki">
  <div class="hook-k" id="hookk">{hk["k"]}</div><div class="hook-h" id="hookh">{hk["h"]}</div>
  <div class="hook-rule" id="hookr"></div>
  <div class="hook-fh" id="hookfh"><span>FREEHOLD</span><i></i><span>BUMI LOT</span><b id="hookfhb"></b></div>
  <div class="hook-s" id="hooksub">{hk["s"]}</div></div></div>''')
    js += [
        'tl.fromTo("#hookh",{scale:1.06},{scale:1,duration:1.4,ease:"power3.out"},0);',
        'tl.fromTo("#hookr",{scaleX:0.35},{scaleX:1,duration:1.0,ease:"power2.out"},0);',
        'tl.fromTo("#hooksub",{scale:0.96},{scale:1.0,duration:0.6,ease:"back.out(2)"},0.05);',
        'tl.fromTo("#hookfh",{scale:1.18,opacity:0},{scale:1,opacity:1,duration:0.45,ease:"back.out(2.2)"},0.55);',
        'tl.fromTo("#hookfhb",{x:0},{x:1000,duration:0.9,ease:"power2.inOut"},1.3);',
        f'tl.to("#hooki",{{opacity:0,y:-20,duration:0.3,ease:"power2.in"}},{q(hd-0.32)});',
        f'tl.to("#hks",{{opacity:0,duration:0.3,ease:"power2.in"}},{q(hd-0.32)});',
    ]
    sfx += [("impact-bass-1", 0.55, 0.16), ("sparkle", 1.35, 0.08)]
    # persistent Freehold · Bumi Lot tag from end of hook to the end card (stage layers cover it)
    fs = q(hd + 0.1)
    body.append(f'<div class="fhtag clip" id="fht" data-start="{fs}" data-duration="{q(total_speech-fs)}" data-track-index="12"><div class="fhtag-in" id="fhti"><span>Freehold</span><i></i><span>Bumi Lot</span></div></div>')
    js += [f'tl.fromTo("#fhti",{{opacity:0,x:-16}},{{opacity:1,x:0,duration:0.45,ease:"power2.out"}},{fs});',
           f'tl.to("#fhti",{{opacity:0,duration:0.25}},{q(total_speech-0.3)});']
    # hook cuts get a soft whoosh (rotate takes)
    hook_vis = [x for x in items[0].get("v", [])]
    tv = 0
    for i, (src, a, d) in enumerate(hook_vis[:-1]):
        tv += d
        if i % 2 == 0:
            sfx.append(("whoosh", tv - 0.15, 0.14))

    # ---------------- 3D scenes
    threed = []  # (canvas id, mode, floor, start, dur, w, h)
    if name in STING:
        s0, _ = item_t["intro"]
        sd = STING[name]
        threed.append(("g_sting", "build", -1, q(s0), sd, 1080, 1920))
        body.append(f'''<div class="stage clip" id="sting" data-start="{q(s0)}" data-duration="{q(sd)}" data-track-index="8"><div class="stage-bg"></div><div class="stage-glow"></div>
  <canvas id="g_sting" width="1080" height="1920"></canvas>
  <div class="st-txt" id="stt" style="top:330px"><div class="st-k" id="sttk">Bukit Banyan</div><div class="st-rule" id="sttr"></div><div class="st-h" id="stth">The Ridge<br><em>Garden</em></div></div>
  <div class="lsweep"><b class="lsw" id="stsw" style="position:absolute;inset:0;display:block"><i></i></b></div></div>''')
        title_t = 2.75
        js += [
            f'tl.fromTo("#sttk",{{opacity:0,scale:1.12}},{{opacity:1,scale:1,duration:0.9,ease:"power2.out"}},{q(s0+0.9)});',
            f'tl.fromTo("#sttr",{{scaleX:0}},{{scaleX:1,duration:0.8,ease:"power2.out"}},{q(s0+1.2)});',
            f'tl.fromTo("#stth",{{opacity:0,y:30}},{{opacity:1,y:0,duration:0.7,ease:"power3.out"}},{q(s0+title_t)});',
            f'tl.fromTo("#stsw",{{x:0}},{{x:2200,duration:0.75,ease:"power2.inOut"}},{q(s0+sd-0.75)});',
            f'tl.to("#stt",{{opacity:0,duration:0.3}},{q(s0+sd-0.4)});',
        ]
        sfx += [("whoosh-cinematic", s0 - 2.4, 0.10), ("sparkle", s0 + title_t, 0.10), ("whoosh", s0 + sd - 0.3, 0.18)]

    for bi, (tag, floor, k, title) in enumerate(BADGES[name]):
        if tag not in item_t:
            continue
        b0 = q(item_t[tag][0] + 0.15)
        cid = f"g_badge{bi}"
        threed.append((cid, "badge", floor, b0, BADGE_DUR, 640, 640))
        body.append(f'''<div class="badge clip" id="badge{bi}" data-start="{b0}" data-duration="{BADGE_DUR}" data-track-index="9"><div class="badge-in" id="badge{bi}i">
  <canvas id="{cid}" width="640" height="640"></canvas><div class="badge-k">{k.upper()}</div><div class="badge-t">{title}</div></div></div>''')
        js += [f'tl.fromTo("#badge{bi}i",{{opacity:0,y:24,scale:0.96}},{{opacity:1,y:0,scale:1,duration:0.5,ease:"power3.out"}},{b0});',
               f'tl.to("#badge{bi}i",{{opacity:0,y:-12,duration:0.35,ease:"power2.in"}},{q(b0+BADGE_DUR-0.4)});']
        sfx += [("whoosh", b0, 0.14), ("click-soft", b0 + 0.45, 0.25)]

    # ---------------- chips
    chip_n = 0
    badge_tags = {b[0] for b in BADGES[name]}
    for it in items:
        if it["tag"] == "hook":
            continue
        t0, t1 = item_t[it["tag"]]
        for (off, k, txt, d) in chips.get(it["tag"], []):
            cs = q(t0 + off)
            ce = q(min(cs + d, t1 + 0.6, total_speech))
            if ce - cs < 0.9:
                continue
            chip_n += 1
            body.append(f'''<div class="chip clip" id="ch{chip_n}" data-start="{cs}" data-duration="{q(ce-cs)}" data-track-index="10"><div class="chip-in" id="ch{chip_n}i">
  <span class="chip-line" id="ch{chip_n}l"></span><span class="chip-k">{k}</span><span class="chip-t">{txt}</span></div></div>''')
            js += [f'tl.fromTo("#ch{chip_n}i",{{opacity:0,y:16}},{{opacity:1,y:0,duration:0.42,ease:"power2.out"}},{cs});',
                   f'tl.fromTo("#ch{chip_n}l",{{scaleY:0}},{{scaleY:1,duration:0.5,ease:"power2.out"}},{q(cs+0.1)});',
                   f'tl.to("#ch{chip_n}i",{{opacity:0,y:-8,duration:0.32,ease:"power2.in"}},{q(ce-0.34)});']
            sfx.append(("pop", cs + 0.05, 0.30))

    # chapter light sweeps on floor changes (subtle)
    sw_n = 0
    for tag in ("naik", "master"):
        if tag in item_t and item_t[tag][0] > 0.5:
            sw_n += 1
            s = q(item_t[tag][0] - 0.25)
            body.append(f'<div class="lsweep clip" id="lsw{sw_n}" data-start="{s}" data-duration="0.7" data-track-index="11"><b id="lsw{sw_n}b" style="position:absolute;inset:0;display:block"><i></i></b></div>')
            js.append(f'tl.fromTo("#lsw{sw_n}b",{{x:0}},{{x:2100,duration:0.66,ease:"power2.inOut"}},{s});')

    # ---------------- end card
    en = ENDS[name]
    es = q(total_speech)
    threed.append(("g_end", "end", -1, es, END_DUR, 1080, 1920))
    body.append(f'''<div class="stage clip" id="endc" data-start="{es}" data-duration="{q(total-es)}" data-track-index="8"><div class="stage-bg"></div><div class="stage-glow"></div>
  <canvas id="g_end" width="1080" height="1920"></canvas>
  <div class="st-txt" id="ett" style="top:300px"><div class="st-k" id="etk">{en["k"]}</div><div class="st-rule" id="etr"></div><div class="st-h" id="eth">{en["h"]}</div>
  <div class="st-s" id="ets" style="margin-top:22px">{en["s"]}</div><div class="st-cta" id="etc">{en["cta"]}</div></div></div>''')
    js += [f'tl.fromTo("#endc",{{opacity:0}},{{opacity:1,duration:0.35,ease:"power2.out"}},{es});',
           f'tl.fromTo("#etk",{{opacity:0}},{{opacity:1,duration:0.6}},{q(es+0.2)});',
           f'tl.fromTo("#etr",{{scaleX:0}},{{scaleX:1,duration:0.7,ease:"power2.out"}},{q(es+0.3)});',
           f'tl.fromTo("#eth",{{opacity:0,y:30}},{{opacity:1,y:0,duration:0.7,ease:"power3.out"}},{q(es+0.35)});',
           f'tl.fromTo("#ets",{{opacity:0,y:14}},{{opacity:1,y:0,duration:0.5,ease:"power2.out"}},{q(es+0.8)});',
           f'tl.fromTo("#etc",{{opacity:0,scale:0.9}},{{opacity:1,scale:1,duration:0.5,ease:"back.out(2)"}},{q(es+1.15)});']
    sfx += [("riser", es - 3.47, 0.07), ("impact-bass-1", es + 0.3, 0.22), ("sparkle", es + 1.15, 0.10)]

    # ---------------- sfx elements
    sfx_html = []
    lengths = {"whoosh": 0.575, "whoosh-cinematic": 5.5, "riser": 10.0, "impact-bass-1": 2.1, "pop": 0.72, "sparkle": 1.8, "click-soft": 0.37}
    lanes_end = []
    for i, (nm, st, vol) in enumerate(sorted(sfx, key=lambda x: x[1])):
        ms = 0.0
        if st < 0:
            ms, st = -st, 0.0
        d = min(lengths[nm] - ms, total - st)
        if d <= 0.05:
            continue
        lane = next((k for k, e in enumerate(lanes_end) if e <= st), None)
        if lane is None:
            lanes_end.append(0); lane = len(lanes_end) - 1
        lanes_end[lane] = st + d
        lane += 30
        sfx_html.append(f'<audio id="fx{i+1}" class="clip" src="assets/sfx/{nm}.mp3" data-start="{q(st)}" data-duration="{q(d)}" data-media-start="{round(ms,3)}" data-volume="{vol}" data-track-index="{lane}"></audio>')

    # ---------------- assemble
    three_cfg = json.dumps([dict(id=c, mode=m, floor=f, start=s, dur=d) for (c, m, f, s, d, _, _) in threed])
    doc = f'''<!doctype html>
<html lang="ms" data-resolution="portrait">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=1080, height=1920" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<link rel="stylesheet" href="assets/style.css" />
<script>
  window.__hf = window.__hf || {{}};
  window.__hf.buildReady = window.__hf.buildReady || {{}};
  window.__hf.buildReady.house3d = new Promise((r) => (window.__house3dResolve = r));
  window.__house3dLastT = 0;
</script>
</head>
<body>
<div id="root" data-composition-id="{name}" data-start="0" data-duration="{total}" data-width="1080" data-height="1920">
{chr(10).join(body)}
<div class="scrim-top"></div><div class="scrim-bot"></div>
{chr(10).join(sfx_html)}
</div>
<script>
  const tl = gsap.timeline({{ paused: true }});
  {chr(10).join("  " + j for j in js)}
  window.__timelines = window.__timelines || {{}};
  window.__timelines["{name}"] = tl;
  tl.seek(0);
  window.addEventListener("hf-seek", (e) => {{
    window.__house3dLastT = e.detail.time;
    if (window.__house3dDraw) window.__house3dDraw(e.detail.time);
  }});
</script>
<script>
  window.__house3dCfg = {three_cfg};
  if (window.__house3dBoot) window.__house3dBoot();
</script>
<script src="assets/house3d.js"></script>
</body>
</html>
'''
    fn = f"{name}/index.html"
    open(f"{PROJ}/{fn}", "w").write(doc)
    print(f"{fn}: {total:.2f}s  videos={vid_n} speech={aud_n} captions={cap_n} chips={chip_n} sfx={len(sfx_html)} 3d={len(threed)}")

def bundle3d():
    three = open(f"{PROJ}/shared/assets/lib/three.min.js").read()
    house = open(f"{PROJ}/shared/assets/house3d.src.js").read()
    boot = open("tools/house3d_boot.js").read()
    open(f"{PROJ}/shared/assets/house3d.js", "w").write(three + "\n;\n" + house + "\n;\n" + boot)

if __name__ == "__main__":
    bundle3d()
    for n in (sys.argv[1:] or list(EDL)):
        build(n)
