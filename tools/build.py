#!/usr/bin/env python3
"""Generate the four HyperFrames projects (footage-1..4) from one source clip.

Inputs (tools/):
  segs.json  source in/out seconds per spoken segment (snapped to silences)
  edl.json   which segments each footage plays, in order
Overlay cards are defined below in SOURCE time, so one definition serves every
footage that keeps that segment; each project maps it onto its own timeline.

Run:  python3 tools/build.py      (re-run after any edit; it rewrites the projects)
"""
import json, os, re, shutil, html
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOOLS = ROOT / "tools"
W, H, FPS = 1080, 1920, 30
CARD_Y = 300          # top band: sky / ceiling, clear of the presenter, inside TikTok+IG safe zone
TAIL = 0.6            # end-card hold after the last word

segs = json.load(open(TOOLS / "segs.json"))
segs["E"] = [segs["E1"][0], segs["E2"][1]]
segs["NO"] = [segs["N"][0], segs["O"][1]]
segs["PQ"] = [segs["P"][0], segs["Q"][1]]
segs["XYZ"] = [segs["X"][0], segs["Z"][1]]
segs["CTA6b"] = [segs["CTA6b"][0], min(segs["CTA6b"][1] + TAIL, 93.4)]  # hold before "syetel"
EDL = json.load(open(TOOLS / "edl.json"))

# ------------------------------------------------------------------ icons (lucide-style, 24px grid)
ICON = {
    "gate": '<path d="M3 21V4M21 21V4M3 8h18M3 21h18M7.5 8v13M12 8v13M16.5 8v13"/>',
    "bed": '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
    "height": '<path d="M3 3h18M3 21h18"/><path d="M12 6v12M8.5 9.5 12 6l3.5 3.5M8.5 14.5 12 18l3.5-3.5"/>',
    "dining": '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    "door": '<path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20h9"/><path d="M10 12v.01"/><path d="M13 4.56v16.16a1 1 0 0 1-1.24.97L5 20V5.56a2 2 0 0 1 1.52-1.94l4-1A2 2 0 0 1 13 4.56Z"/>',
    "shirt": '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
    "star": '<path d="M11.53 2.3a.53.53 0 0 1 .95 0l2.31 4.68a2.12 2.12 0 0 0 1.6 1.16l5.16.76a.53.53 0 0 1 .3.9l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0L6.4 21.01a.53.53 0 0 1-.77-.56l.88-5.14a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .3-.91l5.16-.75a2.12 2.12 0 0 0 1.6-1.16z"/>',
    "map": '<path d="M14.1 5.55a2 2 0 0 0 1.79 0l3.66-1.83A1 1 0 0 1 21 4.62v12.76a1 1 0 0 1-.55.9l-4.56 2.27a2 2 0 0 1-1.78 0l-4.22-2.1a2 2 0 0 0-1.78 0l-3.66 1.83A1 1 0 0 1 3 19.38V6.62a1 1 0 0 1 .55-.9l4.56-2.27a2 2 0 0 1 1.78 0z"/><path d="M15 5.76v15"/><path d="M9 3.24v15"/>',
    "link": '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    "check": '<path d="M20 6 9 17l-5-5"/>',
    "hourglass": '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22"/><path d="M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>',
    "bank": '<path d="M10 18v-7"/><path d="M11.12 2.2a2 2 0 0 1 1.76 0l7.87 3.85c.47.23.31.95-.22.95H3.47c-.53 0-.69-.72-.22-.95z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>',
    "bath": '<path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.68 3 4 3.68 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><path d="M10 5 8 7"/><path d="M2 12h20"/><path d="M7 19v2M17 19v2"/>',
}


def svg(name, size=40, stroke="#17181d"):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{stroke}" '
            f'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">{ICON[name]}</svg>')


def words(markup, cls="w"):
    """Wrap each word in a span for per-word reveals; <hl>…</hl> marks the accent word(s)."""
    out = []
    for tok in re.split(r"(<hl>.*?</hl>)", markup):
        if not tok:
            continue
        if tok.startswith("<hl>"):
            for w in tok[4:-5].split():
                out.append(f'<span class="{cls} hl">{html.escape(w)}</span>')
        else:
            for w in tok.split():
                out.append(f'<span class="{cls}">{html.escape(w)}</span>')
    return " ".join(out)


# ------------------------------------------------------------------ shared scene CSS
CSS = """
#root{position:absolute;inset:0;pointer-events:none;font-family:Montserrat,Inter,sans-serif}
.ov-wrap{position:absolute;left:0;right:0;display:flex;justify-content:center;perspective:1300px;perspective-origin:50% 20%}
.ov-slab{position:relative;transform-style:preserve-3d;max-width:690px}
.ov-face{position:relative;display:flex;align-items:center;gap:22px;padding:22px 32px 22px 22px;border-radius:26px;
  background:linear-gradient(140deg,rgba(30,32,40,.90),rgba(12,13,18,.86));border:1px solid rgba(255,255,255,.16);
  box-shadow:0 34px 60px -24px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.14);transform-style:preserve-3d}
.ov-edge{position:absolute;left:18px;right:18px;bottom:-9px;height:12px;border-radius:0 0 18px 18px;
  background:linear-gradient(180deg,#b9862b,#5e4210);box-shadow:0 14px 24px rgba(0,0,0,.35)}
.ov-ico{width:78px;height:78px;flex:none;border-radius:20px;display:grid;place-items:center;
  background:linear-gradient(145deg,#ffd885,#dc9b25);box-shadow:0 14px 26px rgba(0,0,0,.4),inset 0 2px 0 rgba(255,255,255,.45)}
.ov-txt{display:flex;flex-direction:column;min-width:0}
.ov-kicker{font-weight:700;font-size:28px;letter-spacing:.14em;color:#f4b942;text-transform:uppercase;margin-bottom:6px}
.ov-title{font-weight:800;font-size:46px;line-height:1.08;color:#fff;letter-spacing:-.01em}
.ov-sub{font-weight:600;font-size:30px;line-height:1.2;color:rgba(255,255,255,.84);margin-top:8px}
.w{display:inline-block}
.hl{color:#f4b942}
.chips{display:flex;gap:12px;margin-top:12px;transform-style:preserve-3d}
.chip{display:inline-flex;align-items:center;gap:10px;padding:9px 18px 9px 12px;border-radius:14px;
  background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.2);font-weight:700;font-size:32px;color:#fff}
.chip .ci{width:38px;height:38px;border-radius:10px;display:grid;place-items:center;background:linear-gradient(145deg,#ffd885,#dc9b25)}
.rows{display:flex;flex-direction:column;gap:12px;margin-top:14px;transform-style:preserve-3d}
.row{display:flex;align-items:center;white-space:nowrap;gap:14px;padding:10px 18px 10px 10px;border-radius:16px;
  background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);font-weight:700;font-size:32px;color:#fff}
.row small{font-weight:600;font-size:28px;color:rgba(255,255,255,.8)}
.row .ci{width:44px;height:44px;flex:none;border-radius:12px;display:grid;place-items:center;background:linear-gradient(145deg,#ffd885,#dc9b25)}
.pill{display:inline-flex;align-items:center;gap:14px;margin-top:14px;padding:14px 26px 14px 16px;border-radius:999px;position:relative;overflow:hidden;
  background:linear-gradient(145deg,#ffd885,#e2a32c);color:#15161b;font-weight:800;font-size:36px;box-shadow:0 16px 30px rgba(0,0,0,.4)}
.pill .pi{width:50px;height:50px;border-radius:50%;display:grid;place-items:center;background:#15161b}
.sheen{position:absolute;top:0;bottom:0;left:0;width:120px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent)}
.flip-tile{width:112px;height:140px;flex:none;perspective:700px}
.flipper{position:relative;width:100%;height:100%;transform-style:preserve-3d}
.ff,.fb{position:absolute;inset:0;display:grid;place-items:center;border-radius:20px;font-weight:800;font-size:96px;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.ff{background:linear-gradient(160deg,#3d4350,#1b1e25);color:#fff;border:1px solid rgba(255,255,255,.2)}
.fb{background:linear-gradient(150deg,#ffd885,#dc9b25);color:#15161b;transform:rotateX(180deg)}
.cv{flex:none;display:block}
"""


def entrance_js(cid, enter, instant, has_ico=True):
    S, Wr = f"#{cid}-slab", f"#{cid}-wrap"
    js = []
    if instant:
        # Frame 0 is the thumbnail: the card is already readable, it only settles in depth.
        js.append(f'tl.fromTo("{S}",{{rotationX:18,z:-90,transformOrigin:"50% 0%"}},{{rotationX:0,z:0,duration:0.9,ease:"expo.out"}},0);')
    elif enter == "flipX":
        js.append(f'tl.fromTo("{Wr}",{{opacity:0}},{{opacity:1,duration:0.3,ease:"power2.out"}},0);')
        js.append(f'tl.fromTo("{S}",{{rotationX:-84,z:-170,transformOrigin:"50% 0%"}},{{rotationX:0,z:0,duration:0.8,ease:"expo.out"}},0);')
    elif enter == "swingY":
        js.append(f'tl.fromTo("{Wr}",{{opacity:0}},{{opacity:1,duration:0.3,ease:"power2.out"}},0);')
        js.append(f'tl.fromTo("{S}",{{rotationY:-72,x:-50,transformOrigin:"0% 50%"}},{{rotationY:0,x:0,duration:0.75,ease:"power4.out"}},0);')
    else:  # rise
        js.append(f'tl.fromTo("{Wr}",{{opacity:0}},{{opacity:1,duration:0.3,ease:"power2.out"}},0);')
        js.append(f'tl.fromTo("{S}",{{rotationX:62,y:60,z:-240,transformOrigin:"50% 100%"}},{{rotationX:0,y:0,z:0,duration:0.8,ease:"expo.out"}},0);')
    if has_ico:
        if instant:
            js.append(f'tl.set("#{cid}-ico",{{z:34,rotationY:0}},0);')
        else:
            js.append(f'tl.fromTo("#{cid}-ico",{{z:150,rotationY:-35}},{{z:34,rotationY:0,duration:0.85,ease:"expo.out"}},0.04);')
    if not instant:
        js.append(f'tl.fromTo("#{cid}-title .w",{{opacity:0,filter:"blur(6px)"}},{{opacity:1,filter:"blur(0px)",duration:0.15,stagger:0.065,ease:"power2.out"}},0.16);')
    return js


def exit_js(cid, enter, dur):
    S, Wr = f"#{cid}-slab", f"#{cid}-wrap"
    t = round(dur - 0.36, 3)
    if enter == "swingY":
        return [f'tl.to("{S}",{{rotationY:55,x:40,transformOrigin:"100% 50%",duration:0.3,ease:"power3.in"}},{t});',
                f'tl.to("{Wr}",{{opacity:0,filter:"blur(6px)",duration:0.3,ease:"power3.in"}},{t});']
    return [f'tl.to("{S}",{{rotationX:72,transformOrigin:"50% 0%",duration:0.3,ease:"power3.in"}},{t});',
            f'tl.to("{Wr}",{{opacity:0,filter:"blur(6px)",duration:0.3,ease:"power3.in"}},{t});']


def sub_js(sel, at):
    return f'tl.fromTo("{sel}",{{opacity:0,filter:"blur(8px)",y:8}},{{opacity:1,filter:"blur(0px)",y:0,duration:0.22,ease:"power3.out"}},{at:.3f});'


def scene_file(cid, dur, body, js, y):
    return f"""<template>
  <style>{CSS}
    #{cid}-wrap{{top:{y}px}}
  </style>
  <div id="root" data-composition-id="{cid}" data-width="{W}" data-height="{H}">
    <div id="{cid}-wrap" class="ov-wrap">
      <div id="{cid}-slab" class="ov-slab">
{body}
      </div>
    </div>
  </div>
  <script>
    (function () {{
      const tl = gsap.timeline({{ paused: true }});
      {chr(10).join('      ' + l for l in js).strip()}
      window.__timelines["{cid}"] = tl;
    }})();
  </script>
</template>
"""


# ------------------------------------------------------------------ card kinds
def k_card(cid, o, dur, rel):
    enter, inst = o.get("enter", "flipX"), o.get("instant", False)
    sub = f'<div id="{cid}-sub" class="ov-sub">{html.escape(o["sub"])}</div>' if o.get("sub") else ""
    kick = f'<div class="ov-kicker">{html.escape(o["kicker"])}</div>' if o.get("kicker") else ""
    body = f"""        <div class="ov-face">
          <div id="{cid}-ico" class="ov-ico">{svg(o["icon"])}</div>
          <div class="ov-txt">{kick}<div id="{cid}-title" class="ov-title">{words(o["title"])}</div>{sub}</div>
        </div>
        <div class="ov-edge" data-layout-ignore></div>"""
    js = entrance_js(cid, enter, inst)
    if o.get("sub"):
        js.append(sub_js(f"#{cid}-sub", max(0.45, rel(o["subAt"]))))
    js += exit_js(cid, enter, dur)
    return body, js


def k_spec(cid, o, dur, rel):
    inst = o.get("instant", False)
    body = f"""        <div class="ov-face" style="padding-left:12px">
          <canvas id="{cid}-cv" class="cv" data-w="190" data-h="170" style="width:190px;height:170px"></canvas>
          <div class="ov-txt">
            <div id="{cid}-title" class="ov-title">{words("Rumah <hl>Semi-D</hl>")}</div>
            <div class="chips">
              <div id="{cid}-c1" class="chip"><span class="ci">{svg("bed", 24)}</span>4 Bilik</div>
              <div id="{cid}-c2" class="chip"><span class="ci">{svg("bath", 24)}</span>2 Tandas</div>
            </div>
            <div id="{cid}-sub" class="ov-sub">Taman Seri Pagi, Alor Setar</div>
          </div>
        </div>
        <div class="ov-edge" data-layout-ignore></div>"""
    js = entrance_js(cid, "rise", inst, has_ico=False)
    off = 1.0 if inst else 0.0  # a frame-0 hook shows the house already landed
    js.append(f'const R = HF3D.house(document.getElementById("{cid}-cv")); const st = {{ t: {off} }}; R({off});')
    js.append(f'tl.fromTo(st,{{t:{off}}},{{t:{dur + off:.3f},duration:{dur:.3f},ease:"none",onUpdate:()=>R(st.t)}},0);')
    for n, key in ((1, "c1At"), (2, "c2At")):
        at = 0 if inst and n == 1 else max(0.3, rel(o[key]))
        if at == 0:
            js.append(f'tl.set("#{cid}-c{n}",{{rotationX:0,opacity:1}},0);')
            continue
        js.append(f'tl.fromTo("#{cid}-c{n}",{{rotationX:-90,opacity:0,transformOrigin:"50% 0%"}},{{rotationX:0,opacity:1,duration:0.5,ease:"back.out(1.4)"}},{at:.3f});')
    js.append(sub_js(f"#{cid}-sub", max(0.6, rel(o["subAt"]))))
    js += exit_js(cid, "rise", dur)
    return body, js


def k_pin(cid, o, dur, rel):
    sub = f'<div id="{cid}-sub" class="ov-sub">{html.escape(o["sub"])}</div>' if o.get("sub") else ""
    body = f"""        <div class="ov-face" style="padding-left:8px">
          <canvas id="{cid}-cv" class="cv" data-w="130" data-h="150" style="width:130px;height:150px"></canvas>
          <div class="ov-txt"><div id="{cid}-title" class="ov-title">{words(o["title"])}</div>{sub}</div>
        </div>
        <div class="ov-edge" data-layout-ignore></div>"""
    js = entrance_js(cid, "swingY", False, has_ico=False)
    js.append(f'const R = HF3D.pin(document.getElementById("{cid}-cv")); const st = {{ t: 0 }}; R(0);')
    js.append(f'tl.to(st,{{t:{dur:.3f},duration:{dur:.3f},ease:"none",onUpdate:()=>R(st.t)}},0);')
    if o.get("sub"):
        js.append(sub_js(f"#{cid}-sub", max(0.5, rel(o["subAt"]))))
    js += exit_js(cid, "swingY", dur)
    return body, js


def k_flip(cid, o, dur, rel):
    inst = o.get("instant", False)
    kick = f'<div class="ov-kicker">{html.escape(o["kicker"])}</div>' if o.get("kicker") else ""
    body = f"""        <div class="ov-face">
          <div id="{cid}-ico" class="flip-tile"><div id="{cid}-flipper" class="flipper"><div class="ff" data-layout-ignore>4</div><div class="fb" data-layout-ignore>5</div></div></div>
          <div class="ov-txt">{kick}<div id="{cid}-title" class="ov-title">{words("<hl>BILIK</hl>")}</div>
            <div id="{cid}-sub" class="ov-sub">Bila buat loteng</div></div>
        </div>
        <div class="ov-edge" data-layout-ignore></div>"""
    js = entrance_js(cid, "flipX", inst)
    land = rel(o["flipAt"]) + 0.12
    js.append(f'tl.fromTo("#{cid}-flipper",{{rotationX:0}},{{rotationX:-180,duration:0.62,ease:"back.out(1.25)"}},{land - 0.42:.3f});')
    if not inst:
        js.append(sub_js(f"#{cid}-sub", 0.4))
    js += exit_js(cid, "flipX", dur)
    o["_land"] = land
    return body, js


def k_loan(cid, o, dur, rel):
    inst = o.get("instant", False)
    rows = []
    for i, (txt, small, _) in enumerate(o["rows"]):
        sm = f" <small>{html.escape(small)}</small>" if small else ""
        rows.append(f'<div id="{cid}-r{i}" class="row"><span class="ci">{svg("check", 28)}</span><span>{html.escape(txt)}{sm}</span></div>')
    body = f"""        <div class="ov-face" style="align-items:flex-start;padding:24px 30px">
          <div class="ov-txt"><div class="ov-kicker">{html.escape(o["kicker"])}</div>
            <div id="{cid}-title" class="ov-title">{words(o["title"])}</div>
            <div class="rows">{''.join(rows)}</div></div>
        </div>
        <div class="ov-edge" data-layout-ignore></div>"""
    js = entrance_js(cid, "flipX", inst, has_ico=False)
    o["_rows"] = []
    for i, (_, _, at) in enumerate(o["rows"]):
        t = 0 if (inst and i == 0) else max(0.35, rel(at))
        o["_rows"].append(t)
        if t == 0:
            js.append(f'tl.set("#{cid}-r{i}",{{rotationX:0,opacity:1}},0);')
            continue
        js.append(f'tl.fromTo("#{cid}-r{i}",{{rotationX:-90,opacity:0,transformOrigin:"50% 0%"}},{{rotationX:0,opacity:1,duration:0.5,ease:"back.out(1.3)"}},{t:.3f});')
    js += exit_js(cid, "flipX", dur)
    return body, js


def k_cta(cid, o, dur, rel):
    body = f"""        <div class="ov-face" style="flex-direction:column;align-items:flex-start;gap:0;padding:24px 30px">
          <div id="{cid}-k" class="ov-kicker" style="display:flex;align-items:center;gap:10px">{svg(o.get("kicon","hourglass"), 30, "#f4b942")}{html.escape(o["kicker"])}</div>
          <div id="{cid}-title" class="ov-title">{words(o["title"])}</div>
          <div id="{cid}-pill" class="pill"><span class="pi">{svg("link", 28, "#f4b942")}</span>Tekan link di bio<span id="{cid}-sheen" class="sheen"></span></div>
        </div>
        <div class="ov-edge" data-layout-ignore></div>"""
    js = entrance_js(cid, "rise", False, has_ico=False)
    js.append(sub_js(f"#{cid}-k", max(0.25, rel(o["kickerAt"]))))
    p = max(0.6, rel(o["pillAt"]))
    o["_pill"] = p
    js.append(f'tl.fromTo("#{cid}-pill",{{rotationY:-80,opacity:0,transformOrigin:"0% 50%"}},{{rotationY:0,opacity:1,duration:0.6,ease:"power4.out"}},{p:.3f});')
    js.append(f'tl.fromTo("#{cid}-sheen",{{x:-140}},{{x:520,duration:0.7,ease:"power2.inOut"}},{p + 0.45:.3f});')
    js += exit_js(cid, "rise", dur) if not o.get("last") else []
    return body, js


def k_hook(cid, o, dur, rel):
    body = f"""        <div class="ov-face" style="flex-direction:column;align-items:flex-start;gap:0;padding:24px 34px">
          <div class="ov-kicker">{html.escape(o["kicker"])}</div>
          <div id="{cid}-title" class="ov-title" style="font-size:56px">{words(o["title"])}</div>
        </div>
        <div class="ov-edge" data-layout-ignore></div>"""
    js = entrance_js(cid, "flipX", True, has_ico=False)
    js.append(f'tl.fromTo("#{cid}-title .hl",{{color:"#ffffff"}},{{color:"#f4b942",duration:0.25,ease:"power2.out"}},0.5);')
    js += exit_js(cid, "flipX", dur)
    return body, js


KINDS = {"card": k_card, "spec": k_spec, "pin": k_pin, "flip": k_flip, "loan": k_loan, "cta": k_cta, "hook": k_hook}

# ------------------------------------------------------------------ overlay library (source seconds)
O = {
    "spec": dict(kind="spec", at=0.62, end=[5.3, 4.28], c1At=1.26, c2At=1.96, subAt=2.4),
    "pin": dict(kind="pin", at=5.62, end=8.28, title="Dekat <hl>Alor Setar Mall</hl>", sub="Lokasi strategik", subAt=7.1),
    "road": dict(kind="card", icon="map", enter="flipX", at=11.7, end=17.95, title="Taman Seri Pagi <hl>Fasa 2</hl>",
                 sub="Dekat Lencong Barat", subAt=14.3),
    "gate": dict(kind="card", icon="gate", enter="flipX", at=18.62, end=22.7, title="Bukaan sangat <hl>luas</hl>",
                 sub="Siap dengan auto gate", subAt=20.95),
    "bed": dict(kind="card", icon="bed", enter="swingY", at=35.9, end=40.0, title="<hl>Master</hl> bedroom",
                sub="Bilik air sendiri", subAt=38.35),
    "ceiling": dict(kind="card", icon="height", enter="rise", at=44.45, end=48.54, title="Bilik 2: luas & <hl>tinggi</hl>",
                    sub="Boleh buat loteng", subAt=47.1),
    "flip": dict(kind="flip", at=48.64, end=50.85, flipAt=49.94),
    "dining": dict(kind="card", icon="dining", enter="swingY", at=52.75, end=58.75, title="Ruang makan & <hl>dapur</hl>",
                   sub="+ Tandas kedua", subAt=57.4),
    "dining3": dict(kind="card", icon="dining", enter="swingY", at=52.75, end=56.02, title="Ruang makan & <hl>dapur</hl>",
                    sub="Ada sliding door", subAt=54.35),
    "rooms": dict(kind="card", icon="door", enter="flipX", at=59.3, end=63.9, title="Bilik <hl>3 & 4</hl>",
                  sub="Sama luas, sama cantik", subAt=61.0),
    "rare": dict(kind="card", icon="star", enter="rise", at=67.7, end=69.98, title="Jarang jumpa di <hl>Alor Setar</hl>"),
    "terrace": dict(kind="card", icon="shirt", enter="flipX", at=70.75, end=76.3, title="Ruang teras <hl>belakang</hl>",
                    sub="Untuk laundry · ±10 kaki", subAt=74.55),
    "cta1": dict(kind="cta", at=77.0, end=82.55, kicker="Unit sangat terhad", kickerAt=79.1, title="Nak semi-D <hl>macam ni?</hl>",
                 pillAt=80.0),
    "cta1s": dict(kind="cta", at=77.0, end=81.62, kicker="Unit sangat terhad", kickerAt=79.1, title="Nak semi-D <hl>macam ni?</hl>",
                  pillAt=80.0),
    "loan": dict(kind="loan", at=82.66, end=87.8, kicker="Pembiayaan", title="Semua <hl>boleh</hl> mohon",
                 rows=[("Loan LPPSA", "", 82.7), ("Loan Bank", "", 83.66), ("Peniaga", "SSM + statement 6 bulan", 84.7)]),
    "loan2": dict(kind="loan", at=82.66, end=84.4, kicker="Pembiayaan", title="Semua <hl>boleh</hl> mohon",
                  rows=[("Loan LPPSA", "", 82.7), ("Loan Bank", "", 83.66)]),
    "cta2": dict(kind="cta", at=88.0, end=92.92, kicker="Jangan lepaskan peluang", kicon="star", kickerAt=88.1,
                 title="Nak visit <hl>showhouse?</hl>", pillAt=90.0, last=True),
}

PLAN = {
    "footage-1-rare": [
        dict(O["rare"], kind="hook", kicker="Alor Setar", title="Semi-D paling <hl>RARE</hl>", instant=True, at=67.58),
        O["spec"], O["pin"], O["gate"], O["bed"], O["ceiling"], dict(O["flip"]), O["dining"], O["rooms"],
        O["terrace"], O["cta1"], O["loan"], O["cta2"]],
    "footage-2-loteng": [
        dict(O["flip"], instant=True, kicker="Semi-D · Alor Setar", at=48.6, end=52.1),
        O["spec"], O["ceiling"], O["bed"], O["rooms"], O["rare"], O["terrace"], O["cta1s"], O["loan2"], O["cta2"]],
    "footage-3-lokasi": [
        dict(O["spec"], instant=True, at=0.545),
        O["pin"], O["road"], O["gate"], O["bed"], O["dining3"], O["rooms"], O["cta1"], O["loan"], O["cta2"]],
    "footage-4-loan": [
        dict(O["loan"], instant=True, at=82.63, kicker="Semi-D Alor Setar"),
        O["spec"], O["gate"], O["bed"], dict(O["flip"]), O["rooms"], O["rare"], O["cta1s"], O["cta2"]],
}
HOOK_LINE = {  # one-line description used in the README / preview page
    "footage-1-rare": "“Dekat Alor Setar pun takkan jumpa lah semi-D macam ni.”",
    "footage-2-loteng": "“Bila buat loteng, akan jadi lima bilik. Takkan tak style lagi.”",
    "footage-3-lokasi": "“Semi-D, empat bilik, dua tandas, dekat Taman Seri Pagi, Alor Setar.”",
    "footage-4-loan": "“Loan LPPSA boleh, loan bank boleh. Peniaga pun boleh.”",
}


def build(name, keys):
    proj = ROOT / name
    (proj / "compositions").mkdir(parents=True, exist_ok=True)
    for old in (proj / "compositions").glob("*.html"):
        old.unlink()
    assets = proj / "assets"
    for sub in ("lib", "sfx"):
        if (assets / sub).exists():
            shutil.rmtree(assets / sub)
        shutil.copytree(ROOT / "shared" / sub, assets / sub)
    src = assets / "source.mp4"
    if not src.exists():
        os.link(ROOT / "media" / "source.mp4", src)

    # timeline map
    clips, t = [], 0.0
    for k in keys:
        s, e = segs[k]
        clips.append(dict(key=k, s=s, e=e, at=round(t, 3), d=round(e - s, 3)))
        t += e - s
    total = round(t, 3)

    def to_out(src_t, prefer_end=False):
        for c in sorted(clips, key=lambda c: 0 if c["s"] <= src_t <= c["e"] else 1):  # exact hit first
            if c["s"] - 0.06 <= src_t <= c["e"] + 0.06:
                return round(c["at"] + min(max(src_t - c["s"], 0), c["d"]), 3)
        raise ValueError(f"{name}: source {src_t} not in edit")

    vids = []
    for i, c in enumerate(clips, 1):
        # alternate punch-in hides the jump cuts; never on the close talking shots (keeps the head clear of the cards)
        scale = "1.07" if (i % 2 == 0 and not c["key"].startswith(("CTA", "W"))) else "1.0"
        vids.append(
            f'      <div class="vw" style="transform:scale({scale})"><video id="v{i:02d}" class="clip" src="assets/source.mp4" '
            f'data-start="{c["at"]}" data-duration="{c["d"]}" data-media-start="{c["s"]}" data-track-index="0" '
            f'data-has-audio="true" data-fade-in="0.02" data-fade-out="0.03" playsinline></video></div>'
            f'  <!-- {c["key"]} -->')

    hosts, sfx = [], []
    for n, o in enumerate(PLAN[name], 1):
        o = dict(o)
        start = to_out(o["at"])
        ends = o["end"] if isinstance(o["end"], list) else [o["end"]]
        end = None
        for cand in ends:
            try:
                end = min(to_out(cand), total)
                break
            except ValueError:
                pass
        if end is None:
            raise ValueError(f"{name}: no end for {o}")
        if o.get("instant"):
            start = 0.0
        dur = round(end - start, 3)
        cid = f"c{n:02d}"
        rel = lambda src_t, _s=start: round(to_out(src_t) - _s, 3)
        body, js = KINDS[o["kind"]](cid, o, dur, rel)
        label = o["kind"] if o["kind"] != "card" else o["icon"]
        fname = f"{cid}-{label}.html"
        (proj / "compositions" / fname).write_text(scene_file(cid, dur, body, js, o.get("y", CARD_Y)))
        hosts.append(
            f'      <div id="{cid}" data-composition-id="{cid}" data-composition-src="compositions/{fname}" '
            f'data-start="{start}" data-duration="{dur}" data-track-index="1" data-track-kind="graphics" '
            f'data-width="{W}" data-height="{H}" style="z-index:{20 + n}"></div>')
        # ---- sound: one cause on screen per effect
        if o.get("instant"):
            if o["kind"] == "hook":
                sfx.append(("whoosh-cinematic", 0.0, 1.6, 0.30, 2.36))
        else:
            take = "whoosh" if n % 2 else "whoosh-cinematic"
            if take == "whoosh":
                sfx.append(("whoosh", max(0, start - 0.04), 0.57, 0.30, 0))
            else:  # trimmed so its peak (2.5 s in the file) lands 0.12 s after the card starts
                sfx.append(("whoosh-cinematic", max(0, start - 0.26), 1.2, 0.22, 2.12))
        if o["kind"] == "spec":
            for key in ("c1At", "c2At"):
                at = start + max(0.3, rel(o[key]))
                if not (o.get("instant") and key == "c1At"):
                    sfx.append(("pop", at + 0.08, 0.5, 0.32, 0))
        if o["kind"] == "pin":
            sfx.append(("pop", start + 0.42 - 0.1, 0.5, 0.34, 0))
        if o["kind"] == "flip":
            sfx.append(("impact-bass-1", start + o["_land"] - 0.06, 1.6, 0.42, 0))
        if o["kind"] == "loan":
            for rt in o["_rows"]:
                if rt > 0.36:
                    sfx.append(("pop", start + rt + 0.08, 0.5, 0.30, 0))
        if o["kind"] == "cta":
            sfx.append(("sparkle" if o.get("last") else "ping",
                        start + o["_pill"] + (0.05 if o.get("last") else -0.2), 1.3, 0.24, 0))

    # lanes: an effect overlapping a previous one goes one lane down
    sfx.sort(key=lambda x: x[1])
    lanes_end, auds = [], []
    for i, (f, at, d, vol, ms) in enumerate(sfx, 1):
        at = round(max(0, at), 3)
        d = round(min(d, total - at), 3)
        lane = next((j for j, le in enumerate(lanes_end) if le <= at), len(lanes_end))
        if lane == len(lanes_end):
            lanes_end.append(0)
        lanes_end[lane] = at + d
        ms_attr = f' data-media-start="{ms}"' if ms else ""
        auds.append(f'      <audio id="sfx{i:02d}" class="clip" src="assets/sfx/{f}.mp3" data-start="{at}" data-duration="{d}"'
                    f'{ms_attr} data-track-index="{2 + lane}" data-volume="{vol}" data-fade-out="0.08"></audio>')

    index = f"""<!doctype html>
<html lang="ms">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width={W}, height={H}" />
    <title>{name}</title>
    <script src="assets/lib/gsap.min.js"></script>
    <script src="assets/lib/three.min.js"></script>
    <script src="assets/lib/hf3d.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ width: {W}px; height: {H}px; overflow: hidden; background: #000; }}
      #root {{ position: relative; width: {W}px; height: {H}px; overflow: hidden; background: #000; }}
      .vw {{ position: absolute; inset: 0; transform-origin: 50% 42%; }}
      .vw video {{ position: absolute; left: 0; top: 0; width: {W}px; height: {H}px; object-fit: cover; }}
    </style>
  </head>
  <body>
    <!-- Generated by tools/build.py — edit the plan there and re-run, or edit here in the HyperFrames app. -->
    <div id="root" data-composition-id="main" data-start="0" data-duration="{total}" data-width="{W}" data-height="{H}" data-fps="{FPS}">
      <!-- edit: {len(clips)} cuts from one take (repeats and dead air removed) -->
{chr(10).join(vids)}
      <!-- key-point cards (3D) -->
{chr(10).join(hosts)}
      <!-- sound effects -->
{chr(10).join(auds)}
    </div>
    <script>
      window.__timelines = window.__timelines || {{}};
      window.__timelines["main"] = gsap.timeline({{ paused: true }});
    </script>
  </body>
</html>
"""
    (proj / "index.html").write_text(index)
    for f in ("package.json", "hyperframes.json"):
        if not (proj / f).exists():
            tmpl = {"package.json": {"name": name, "private": True, "type": "module", "scripts": {
                "dev": "npx --yes hyperframes@0.10.4 preview", "check": "npx --yes hyperframes@0.10.4 check",
                "render": "npx --yes hyperframes@0.10.4 render"}},
                "hyperframes.json": {"$schema": "https://hyperframes.heygen.com/schema/hyperframes.json",
                                     "paths": {"blocks": "compositions", "components": "compositions/components", "assets": "assets"},
                                     "media": {"autoProxy": False}, "authoringSkill": "hyperframes"}}[f]
            (proj / f).write_text(json.dumps(tmpl, indent=2) + "\n")
    print(f"{name}: {len(clips)} cuts, {len(hosts)} cards, {len(auds)} sfx, {total:.2f}s")
    return dict(name=name, total=total, clips=clips)


if __name__ == "__main__":
    info = [build(n, k) for n, k in EDL.items()]
    json.dump(info, open(TOOLS / "timelines.json", "w"), indent=1)
