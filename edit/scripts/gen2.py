"""45-second build: one HyperFrames project per video from edl2.json + specs2.py.

    PYTHONPATH=. python3 gen2.py ../projects [names]
"""
import json, os, re, shutil, subprocess, sys, html
import gen
from gen import (ICON, SFX, SFX_DIR, W, H, FPS, fr, f3, span, scene, hook_scene, chips_scene, cta_scene, SIG)

ROOT = gen.ROOT
EDL = json.load(open(f"{ROOT}/work/edl2.json"))
OUT = sys.argv[1] if len(sys.argv) > 1 else f"{ROOT}/projects"
SRCFILE = {"v1": "v1p", "v2": "v2p", "slow_a": "slow_a", "slow_b": "slow_b"}
FLOOR_TXT = {"BAWAH": "Tingkat bawah", "ATAS": "Tingkat atas", None: ""}


def icon_for(text):
    t = text.lower()
    for k, ic in [("tamu", "sofa"), ("makan", "pot"), ("dapur", "pot"), ("master", "bed"), ("bilik", "bed"),
                  ("tandas", "bath"), ("balkoni", "sun"), ("tangga", "stairs"), ("pintu", "door"), ("tingkat", "home")]:
        if k in t:
            return ic
    return "home"


# ---------------------------------------------------------------- room labels, one look per video
LABEL_CSS = {
 "pill": """
  .lb { position:absolute; left:120px; top:1108px; display:flex; align-items:center; gap:16px; padding:12px 26px 12px 12px;
        border-radius:999px; opacity:0; white-space:nowrap; }
  .lb .ib { width:60px; height:60px; border-radius:50%; background:#E9C27A; color:#111; display:grid; place-items:center; flex:none; }
  .lb .ib .ic { width:32px; height:32px; display:block; }
  .lb .tx small { display:block; font: 700 28px/1.05 'Inter'; letter-spacing:.12em; text-transform:uppercase; color:rgba(255,255,255,.7); }
  .lb .tx b { display:block; font: 800 40px/1.05 'Inter'; letter-spacing:-.02em; }
  .lb .nt { margin-left:6px; padding:8px 14px; border-radius:12px; background:#4FD1C1; color:#0d1114; font: 800 28px 'Inter'; letter-spacing:.02em; }
""",
 "counter": """
  .lb { position:absolute; left:120px; top:1090px; display:flex; align-items:flex-end; gap:16px; opacity:0; white-space:nowrap;
        padding:12px 22px 12px 18px; border-radius:22px; background:rgba(10,12,16,.62); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px);
        text-shadow: 0 2px 6px rgba(0,0,0,.5); }
  .lb .num { height:80px; overflow:hidden; display:flex; align-items:flex-end; }
  .lb .num span { display:block; font: 900 86px/80px 'Inter'; letter-spacing:-.06em; color:#E9C27A; }
  .lb .tot { font: 800 30px 'Inter'; color:rgba(255,255,255,.8); margin-left:6px; padding-bottom:8px; }
  .lb .bar { width:4px; height:72px; border-radius:2px; background:#fff; transform-origin:50% 100%; }
  .lb .tx small { display:block; font: 700 28px/1.1 'Inter'; letter-spacing:.14em; text-transform:uppercase; color:#4FD1C1; }
  .lb .tx b { display:block; font: 900 38px/1.05 'Inter'; letter-spacing:-.02em; text-transform:uppercase; }
  .lb .nt { color:#E9C27A; }
""",
 "serif": """
  .lb { position:absolute; left:120px; top:1070px; width:660px; opacity:0; white-space:nowrap; padding:14px 26px 16px 22px; border-radius:20px;
        background:linear-gradient(90deg, rgba(8,10,14,.7) 0%, rgba(8,10,14,.5) 70%, rgba(8,10,14,0) 100%);
        text-shadow: 0 2px 6px rgba(0,0,0,.6); }
  .lb .ey { display:flex; align-items:center; gap:14px; font: 800 28px 'Inter'; letter-spacing:.18em; text-transform:uppercase; color:#E9C27A; }
  .lb .ey i { display:block; width:64px; height:4px; border-radius:2px; background:#E9C27A; transform-origin:0 50%; }
  .lb .nm { margin-top:4px; font-family:'Playfair Display', serif; font-style:italic; font-weight:700; font-size:72px; line-height:1.08; letter-spacing:-.01em; }
  .lb .ey .nt { font: 800 28px 'Inter'; letter-spacing:.18em; color:#fff; }
""",
 "index": """
  .lb { position:absolute; left:120px; top:1110px; display:flex; align-items:stretch; opacity:0; white-space:nowrap; }
  .lb .no { display:flex; align-items:center; padding:10px 20px; background:#E9C27A; color:#111; border-radius:10px 0 0 10px;
            font-family:'Playfair Display', serif; font-style:italic; font-weight:700; font-size:46px; }
  .lb .nm { display:flex; flex-direction:column; justify-content:center; padding:10px 26px 10px 22px; border-radius:0 10px 10px 0; }
  .lb .nm small { font: 700 28px/1.1 'Inter'; letter-spacing:.14em; text-transform:uppercase; color:rgba(255,255,255,.7); }
  .lb .nm b { font: 900 38px/1.1 'Inter'; letter-spacing:.02em; text-transform:uppercase; }
  .lb .nm b em { font-style:normal; color:#4FD1C1; }
""",
}


def labels_scene(cid, labels, style):
    n = len(labels)
    els, js = [], ""
    for i, L in enumerate(labels):
        lid = f"{cid}-l{i}"
        fl = FLOOR_TXT[L.get("fl")]
        note = L.get("note")
        if style == "pill":
            els.append(f'<div class="lb glass" id="{lid}"><span class="ib"><span class="ic">{ICON[icon_for(L["text"])]}</span></span>'
                       f'<span class="tx">{f"<small>{fl}</small>" if fl else ""}<b>{L["text"]}</b></span>'
                       + (f'<span class="nt">{note}</span>' if note else "") + '</div>')
        elif style == "counter":
            els.append(f'<div class="lb" id="{lid}"><span class="num"><span>{i + 1:02d}</span></span><span class="tot">/{n:02d}</span>'
                       f'<span class="bar"></span><span class="tx"><small>{fl}</small><b>{L["text"]}'
                       + (f' <span class="nt">• {note}</span>' if note else "") + '</b></span></div>')
        elif style == "serif":
            els.append(f'<div class="lb" id="{lid}"><div class="ey"><i></i><span>{fl}' + (f' <b class="nt">• {note}</b>' if note else "")
                       + f'</span></div><div class="nm">{L["text"]}</div></div>')
        elif style == "index":
            els.append(f'<div class="lb" id="{lid}"><span class="no">No.{i + 1:02d}</span><span class="nm glass"><small>{fl}</small>'
                       f'<b>{L["text"]}' + (f' <em>• {note}</em>' if note else "") + '</b></span></div>')
        a, o = L["t"] + 0.12, L["out"] - 0.22
        s = f"#{lid}"
        if style == "pill":
            js += f"""
tl.fromTo(q('{s}'), {{ opacity: 0, clipPath: 'inset(0 100% 0 0 round 999px)', x: -12 }}, {{ opacity: 1, clipPath: 'inset(0 0% 0 0 round 999px)', x: 0, duration: 0.5, ease: 'expo.out' }}, {f3(a)});
tl.fromTo(q('{s} .ib'), {{ scale: 0.3, rotation: -45 }}, {{ scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(2.2)' }}, {f3(a + 0.05)});
"""
            if note:
                js += f"tl.fromTo(q('{s} .nt'), {{ opacity: 0, scale: 0.5 }}, {{ opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2.4)' }}, {f3(a + 0.45)});\n"
        elif style == "counter":
            js += f"""
tl.fromTo(q('{s}'), {{ opacity: 0 }}, {{ opacity: 1, duration: 0.2, ease: 'none' }}, {f3(a)});
tl.fromTo(q('{s} .num span'), {{ y: 80 }}, {{ y: 0, duration: 0.55, ease: 'expo.out' }}, {f3(a)});
tl.fromTo(q('{s} .bar'), {{ scaleY: 0 }}, {{ scaleY: 1, duration: 0.4, ease: 'power3.out' }}, {f3(a + 0.1)});
tl.fromTo(q('{s} .tx'), {{ opacity: 0, x: -18 }}, {{ opacity: 1, x: 0, duration: 0.45, ease: 'expo.out' }}, {f3(a + 0.18)});
"""
        elif style == "serif":
            js += f"""
tl.fromTo(q('{s}'), {{ opacity: 0 }}, {{ opacity: 1, duration: 0.2, ease: 'none' }}, {f3(a)});
tl.fromTo(q('{s} .ey i'), {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.45, ease: 'power3.out' }}, {f3(a)});
tl.fromTo(q('{s} .ey span'), {{ opacity: 0, x: -10 }}, {{ opacity: 1, x: 0, duration: 0.4, ease: 'power3.out' }}, {f3(a + 0.12)});
tl.fromTo(q('{s} .nm'), {{ opacity: 0, y: 34, clipPath: 'inset(0 0 100% 0)' }}, {{ opacity: 1, y: 0, clipPath: 'inset(0 0 -20% 0)', duration: 0.6, ease: 'expo.out' }}, {f3(a + 0.08)});
"""
        elif style == "index":
            js += f"""
tl.fromTo(q('{s}'), {{ opacity: 0 }}, {{ opacity: 1, duration: 0.15, ease: 'none' }}, {f3(a)});
tl.fromTo(q('{s} .no'), {{ clipPath: 'inset(100% 0 0 0 round 10px 0 0 10px)' }}, {{ clipPath: 'inset(0% 0 0 0 round 10px 0 0 10px)', duration: 0.4, ease: 'expo.out' }}, {f3(a)});
tl.fromTo(q('{s} .nm'), {{ opacity: 0, x: -30 }}, {{ opacity: 1, x: 0, duration: 0.5, ease: 'expo.out' }}, {f3(a + 0.12)});
"""
        js += f"tl.to(q('{s}'), {{ opacity: 0, y: 10, filter: 'blur(6px)', duration: 0.2, ease: 'power2.in' }}, {f3(o)});\n"
    return scene(cid, LABEL_CSS[style], "\n".join(els), js)


# ---------------------------------------------------------------- highlight: Langkawi sesuai untuk investment
def sig_invest(cid, t):
    """Gold-edged card: LANGKAWI (letter rise) / SESUAI UNTUK / *investment* (underline + trend arrow) / proof pills."""
    css = """
  .inv { position:absolute; left:120px; top:330px; width:720px; padding:28px 32px 28px; border-radius:30px; overflow:hidden;
         box-shadow: inset 0 0 0 2px rgba(233,194,122,.55), 0 24px 60px rgba(0,0,0,.4); opacity:0; }
  .inv .glow { position:absolute; right:-140px; top:-160px; width:420px; height:420px; border-radius:50%;
               background: radial-gradient(circle, rgba(233,194,122,.45) 0%, rgba(233,194,122,0) 65%); opacity:0; }
  .inv .k { position:relative; display:flex; align-items:center; gap:12px; font: 800 30px 'Inter'; letter-spacing:.3em; color:#E9C27A; }
  .inv .k .ic { width:34px; height:34px; display:block; }
  .inv .k .ch { display:inline-block; }
  .inv .t1 { position:relative; margin-top:14px; font: 900 56px/1 'Inter'; letter-spacing:-.03em; text-transform:uppercase; }
  .inv .t2 { position:relative; display:inline-flex; align-items:flex-end; gap:16px; margin-top:2px; }
  .inv .w { position:relative; font-family:'Playfair Display', serif; font-style:italic; font-weight:700; font-size:98px; line-height:1.08; color:#E9C27A; }
  .inv .ul { position:absolute; left:0; bottom:2px; width:100%; height:22px; overflow:visible; }
  .inv .ul path { fill:none; stroke:#E9C27A; stroke-width:7; stroke-linecap:round; stroke-dasharray:100 120; stroke-dashoffset:110; }
  .inv .tr { width:86px; height:70px; margin-bottom:22px; overflow:visible; }
  .inv .tr path { fill:none; stroke:#4FD1C1; stroke-width:7; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:100 120; stroke-dashoffset:110; }
  .inv .pills { position:relative; margin-top:18px; display:flex; gap:12px; }
  .inv .pill { display:flex; align-items:center; gap:10px; padding:10px 18px 10px 12px; border-radius:999px; background:rgba(255,255,255,.1);
               font: 800 28px 'Inter'; white-space:nowrap; }
  .inv .pill .ib { width:34px; height:34px; border-radius:50%; background:#4FD1C1; color:#111; display:grid; place-items:center; }
  .inv .pill .ib .ic { width:22px; height:22px; display:block; }
  .inv .shine { position:absolute; inset:0; pointer-events:none; overflow:hidden; border-radius:30px; }
  .inv .shine i { position:absolute; top:-20%; left:-30%; width:18%; height:140%; transform:skewX(-20deg);
                  background:linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.28), rgba(255,255,255,0)); }
"""
    pills = t.get("pills", ["2 unit sewa", "Freehold", "CCC siap"])
    body = f"""<div class="inv glass" data-layout-allow-overflow>
  <div class="glow"></div>
  <div class="k"><span class="ic">{ICON['pin']}</span><span>{''.join(f'<span class="ch">{c}</span>' for c in 'LANGKAWI')}</span></div>
  <div class="t1">Sesuai untuk</div>
  <div class="t2"><span class="w">investment<svg class="ul" viewBox="0 0 300 22" preserveAspectRatio="none"><path pathLength="100" d="M4 14 C 90 4, 210 4, 296 12"/></svg></span>
    <svg class="tr" viewBox="0 0 86 70"><path pathLength="100" d="M4 62 L28 38 L44 50 L80 10 M58 10 H80 V32"/></svg></div>
  <div class="pills">{''.join(f'<span class="pill"><span class="ib"><span class="ic">{ICON["check"]}</span></span>{p}</span>' for p in pills)}</div>
  <div class="shine"><i data-layout-ignore></i></div>
</div>"""
    a, w = t["in"], t["word"]
    js = f"""
tl.fromTo(q('.inv'), {{ opacity: 0, y: 44, scale: .94, clipPath: 'inset(0 0 100% 0 round 30px)' }},
  {{ opacity: 1, y: 0, scale: 1, clipPath: 'inset(0 0 0% 0 round 30px)', duration: 0.65, ease: 'expo.out' }}, {f3(a)});
tl.fromTo(q('.glow'), {{ opacity: 0, scale: .6 }}, {{ opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' }}, {f3(a + 0.1)});
tl.fromTo(q('.k .ic'), {{ opacity: 0, y: -14 }}, {{ opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2.4)' }}, {f3(a + 0.15)});
tl.fromTo(qa('.k .ch'), {{ opacity: 0, y: 22 }}, {{ opacity: 1, y: 0, duration: 0.4, stagger: 0.035, ease: 'expo.out' }}, {f3(a + 0.2)});
tl.fromTo(q('.t1'), {{ opacity: 0, x: -24 }}, {{ opacity: 1, x: 0, duration: 0.45, ease: 'expo.out' }}, {f3(a + 0.35)});
tl.fromTo(q('.w'), {{ opacity: 0, y: 34, scale: .9, transformOrigin: '0% 100%' }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.6)' }}, {f3(min(w - 0.35, a + 0.6))});
tl.to(q('.ul path'), {{ strokeDashoffset: 0, duration: 0.5, ease: 'power2.inOut', autoRound: false }}, {f3(w)});
tl.to(q('.tr path'), {{ strokeDashoffset: 0, duration: 0.6, ease: 'power2.out', autoRound: false }}, {f3(w + 0.15)});
tl.fromTo(q('.shine i'), {{ x: 0 }}, {{ x: 1100, duration: 0.9, ease: 'power2.inOut' }}, {f3(w + 0.1)});
tl.fromTo(qa('.pill'), {{ opacity: 0, y: 16, scale: .85 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.12, ease: 'back.out(2)' }}, {f3(t.get('pills_t', w + 0.3))});
tl.to(q('.glow'), {{ opacity: 0.45, duration: 0.8, ease: 'sine.inOut' }}, {f3(a + 1.05)});
"""
    if t.get("out") is not None:
        js += f"tl.to(q('.inv'), {{ opacity: 0, y: -24, filter: 'blur(8px)', duration: 0.3, ease: 'power3.in' }}, {f3(t['out'] - 0.32)});\n"
    return scene(cid, css, body, js)


SIG["invest"] = sig_invest


# ---------------------------------------------------------------- '@beat+0.3' / '@beat$-0.2' time references
REF = re.compile(r"^@([a-z0-9_]+)(\$?)([+-][0-9.]+)?$")


def resolver(beats, voices):
    vstart = {}
    for v in voices:
        vstart.setdefault(v["line"], v["start"])

    def R(x):
        if isinstance(x, str) and x.startswith("@"):
            m = REF.match(x)
            assert m, x
            nm, end, off = m.groups()
            base = vstart[nm[2:]] if nm.startswith("v_") else beats[nm][1 if end else 0]
            return round(base + float(off or 0), 3)
        if isinstance(x, dict):
            return {k: R(v) for k, v in x.items()}
        if isinstance(x, (list, tuple)):
            return type(x)(R(v) for v in x)
        return x
    return R


def build(name, spec):
    e = EDL[name]
    R = resolver(e["beats"], e["voices"])
    spec = dict(spec)
    for k in ("hook", "sigs", "chips", "cta", "sfx", "pushes"):
        if k in spec:
            spec[k] = R(spec[k])
    D = fr(e["duration"])
    P = f"{OUT}/{name}"
    if os.path.exists(P):
        shutil.rmtree(P)
    os.makedirs(f"{P}/assets/sfx")
    os.makedirs(f"{P}/compositions")
    for f in ["v1p.mp4", "v2p.mp4", "slow_a.mp4", "slow_b.mp4", "v1_voice.wav", "v2_voice.wav"]:
        os.link(f"{ROOT}/assets/{f}", f"{P}/assets/{f}")
    for s in SFX:
        shutil.copy(f"{SFX_DIR}/{s}.mp3", f"{P}/assets/sfx/{s}.mp3")
    json.dump({"$schema": "https://hyperframes.heygen.com/schema/hyperframes.json",
               "paths": {"blocks": "compositions", "components": "compositions/components", "assets": "assets"},
               "media": {"autoProxy": False}, "authoringSkill": "hyperframes"}, open(f"{P}/hyperframes.json", "w"), indent=2)
    json.dump({"id": name, "name": spec["title"]}, open(f"{P}/meta.json", "w"), indent=2)

    shots = e["shots"]
    vids, auds, sfx_tags, hosts = [], [], [], []
    for i, s in enumerate(shots):
        du = fr(D - s["start"]) if i == len(shots) - 1 else s["dur"]
        vs, vd = span(s["start"], du)
        vids.append(f'<video id="shot{i}" class="clip shot" src="assets/{SRCFILE[s["src"]]}.mp4" data-start="{vs}" data-duration="{vd}" '
                    f'data-media-start="{f3(s["vin"])}" data-track-index="0" muted playsinline></video>')
    for i, v in enumerate(e["voices"]):
        as_, ad = span(v["start"], v["dur"])
        auds.append(f'<audio id="vo{i}" class="clip" src="assets/{v["asrc"]}_voice.wav" data-start="{as_}" data-duration="{ad}" '
                    f'data-media-start="{f3(v["ain"])}" data-volume="1" data-fade-in="0.03" data-fade-out="0.05" data-track-index="1"></audio>')

    # sound: spec list + one soft cue per room label
    sfx = list(spec["sfx"])
    if spec.get("label_sfx"):
        nm, gain, off = spec["label_sfx"]
        sfx += [(L["t"] + off, nm, gain) for L in e["labels"]]
    lane_end = {2: -1, 3: -1, 4: -1, 5: -1}
    for k, (t, nm, *vol) in enumerate(sorted(sfx, key=lambda x: x[0])):
        onset, gain = SFX[nm]
        gain = vol[0] if vol else gain
        start, mstart = t + 1 / FPS - onset, 0.0
        if start < 0:
            mstart, start = -start, 0.0
        dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                             f"{SFX_DIR}/{nm}.mp3"]).decode()) - mstart
        dur = min(dur, D - start)
        lane = next(l for l in (2, 3, 4, 5) if lane_end[l] <= start)
        lane_end[lane] = start + dur
        sfx_tags.append(f'<audio id="fx{k}" class="clip" src="assets/sfx/{nm}.mp3" data-start="{f3(start)}" data-duration="{f3(dur)}" '
                        f'data-media-start="{f3(mstart)}" data-volume="{gain}" data-track-index="{lane}"></audio>')

    # overlays
    files = {}
    hk = spec["hook"]
    files["hook"] = (hook_scene("hook", hk, hk["end"]), 0, hk["end"], 6)
    if e["labels"] and spec.get("label_style"):
        files["rooms"] = (labels_scene("rooms", e["labels"], spec["label_style"]), 0, D, 7)
    if spec.get("chips"):
        files["points"] = (chips_scene("points", spec["chips"]), 0, D, 8)
    for j, (kind, t) in enumerate(spec["sigs"]):
        files[f"sig{j}"] = (SIG[kind](f"sig{j}", t), 0, D, 9 + j)
    c = spec["cta"]
    files["cta"] = (cta_scene("cta", c, D - c["t"]), c["t"], fr(D - c["t"]), 12)
    for cid, (src, st, du, lane) in files.items():
        open(f"{P}/compositions/{cid}.html", "w").write(src)
        hosts.append(f'<div id="{cid}" data-composition-id="{cid}" data-composition-src="compositions/{cid}.html" '
                     f'data-start="{f3(st)}" data-duration="{f3(du)}" data-track-index="{lane}" data-track-kind="graphics" '
                     f'data-width="{W}" data-height="{H}" style="z-index:{10 + lane}"></div>')

    # camera: zoom-through + flash into each floor, punch-in on same-take jump cuts, slow drift on every shot
    zoom_at = {fr(e["beats"][b][0]) for b in spec.get("zoom_cuts", [])}
    pushes = spec.get("pushes", [])
    cam = ""
    cam_base = []
    for i, s in enumerate(shots):
        st, en = s["start"], s["start"] + s["dur"]
        if i == len(shots) - 1:
            en = D
        a, b = st, en
        if fr(st) in zoom_at:
            cam += f"tl.to('#cam', {{ scale: 1.22, duration: 0.2, ease: 'power3.in' }}, {f3(max(0, st - 0.2))});\n"
            cam += f"tl.fromTo('#cam', {{ scale: 1.22 }}, {{ scale: 1.0, duration: 0.42, ease: 'expo.out', immediateRender: false }}, {f3(st)});\n"
            cam += f"tl.to('#flash', {{ opacity: 0.55, duration: 0.12, ease: 'power2.in' }}, {f3(max(0, st - 0.12))});\n"
            cam += f"tl.to('#flash', {{ opacity: 0, duration: 0.3, ease: 'power2.out' }}, {f3(st)});\n"
            a, base = st + 0.42, 1.0
        else:
            prev = shots[i - 1] if i else None
            same = prev and prev["src"] == s["src"] and abs(prev["vin"] + prev["dur"] - s["vin"]) < 0.6
            base = (1.0 if cam_base and cam_base[-1] > 1.04 else 1.08) if same else 1.0
        nxt = shots[i + 1]["start"] if i + 1 < len(shots) else None
        if nxt is not None and fr(nxt) in zoom_at:
            b = en - 0.2
        if any(p[0] < en and p[1] > st for p in pushes):
            cam_base.append(1.0)
            continue
        cam += f"tl.fromTo('#cam', {{ scale: {base} }}, {{ scale: {base + 0.035:.3f}, duration: {f3(max(0.1, b - a - 0.004))}, ease: 'none', immediateRender: false }}, {f3(a)});\n"
        cam_base.append(base)
    for (a, b, s0, s1) in pushes:
        cam += f"tl.fromTo('#cam', {{ scale: {s0} }}, {{ scale: {s1}, duration: {f3(b - a)}, ease: 'none', immediateRender: false }}, {f3(a)});\n"

    idx = f"""<!doctype html>
<html lang="ms">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width={W}, height={H}" />
<title>{html.escape(spec['title'])}</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>
  * {{ margin:0; padding:0; box-sizing:border-box; }}
  html, body {{ width:{W}px; height:{H}px; overflow:hidden; background:#000; }}
  #bg {{ position:absolute; inset:0; background:#000; }}
  #cam {{ position:absolute; left:0; top:0; width:{W}px; height:{H}px; overflow:hidden; transform-origin:50% 45%; }}
  .shot {{ position:absolute; left:0; top:0; width:{W}px; height:{H}px; object-fit:cover; }}
  #grade {{ position:absolute; inset:0; pointer-events:none;
           background: radial-gradient(120% 80% at 50% 45%, rgba(0,0,0,0) 62%, rgba(0,0,0,.12) 100%); z-index:5; }}
  #lowfade {{ position:absolute; left:0; bottom:0; width:{W}px; height:900px; pointer-events:none; z-index:5;
             background: linear-gradient(0deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.32) 45%, rgba(0,0,0,0) 100%); }}
  #flash {{ position:absolute; inset:0; background:#FFF6E6; opacity:0; z-index:30; pointer-events:none; }}
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{f3(D)}" data-width="{W}" data-height="{H}">
  <div id="bg"></div>
  <div id="cam">
    {chr(10).join('    ' + v for v in vids).strip()}
  </div>
  <div id="grade" data-layout-ignore></div>
  <div id="lowfade" data-layout-ignore></div>
  {chr(10).join('  ' + a for a in auds).strip()}
  {chr(10).join('  ' + a for a in sfx_tags).strip()}
  {chr(10).join('  ' + h for h in hosts).strip()}
  <div id="flash" data-layout-ignore></div>
</div>
<script>
  const tl = gsap.timeline({{ paused: true }});
{cam}
  window.__timelines["main"] = tl;
</script>
</body>
</html>
"""
    open(f"{P}/index.html", "w").write(idx)
    print(name, "->", P, f"{D:.2f}s")


if __name__ == "__main__":
    from specs2 import SPECS
    only = sys.argv[2:] if len(sys.argv) > 2 else list(SPECS)
    for n in only:
        build(n, SPECS[n])
