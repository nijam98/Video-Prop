"""Scene builders. Each returns (html, sfx) where sfx is [(name, local_time_of_hit, volume)].

All scenes are transparent overlays on 1080x1920 footage. Every word sits inside the
TikTok / Reels / Shorts safe band (x 120-888 above y 840, captions end at y 1248).
Palette: dark glass, white ink, one warm gold accent. 3D comes from CSS perspective.
"""
import math, re

GOLD = "#F2C14E"
INK = "#FFFFFF"
MUTED = "#C3CAD4"

GLASS = (
    "background:linear-gradient(160deg,rgba(30,33,40,.80),rgba(10,12,16,.86));"
    "border:1px solid rgba(255,255,255,.16);"
    "box-shadow:0 28px 60px rgba(0,0,0,.38), inset 0 1px 0 rgba(255,255,255,.14);"
)


def rich(text, cls="g"):
    """'*gold*' -> <em>gold</em>"""
    return re.sub(r"\*(.+?)\*", lambda m: f'<em class="{cls}">{m.group(1)}</em>', text)


def words(text, wcls):
    """Split into word spans, keeping *gold* runs gold (punctuation after the closing * allowed)."""
    out, gold = [], False
    for tok in text.split(" "):
        start = tok.startswith("*")
        core = tok.lstrip("*")
        end = "*" in core
        t = core.replace("*", "")
        g = gold or start
        out.append(f'<span class="{wcls}{" gold" if g else ""}">{t}</span>')
        if start and not end:
            gold = True
        elif end:
            gold = False
    return " ".join(out)


def wrap(sid, css, body, js):
    return f"""<template>
  <style>
    #root {{ position: absolute; inset: 0; pointer-events: none; font-family: Inter, sans-serif; }}
    #root em {{ font-style: normal; }}
{css}
  </style>
  <div id="root" data-composition-id="{sid}" data-width="1080" data-height="1920">
{body}
  </div>
  <script>
    (function () {{
      const tl = gsap.timeline({{ paused: true }});
{js}
      window.__timelines["{sid}"] = tl;
    }})();
  </script>
</template>
"""


CHECK_SVG = ('<svg viewBox="0 0 48 48" width="{s}" height="{s}"><path d="M12 25 l8 8 l16 -18" fill="none" '
             'stroke="#F2C14E" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>')

ICONS = {
    "check": CHECK_SVG,
    "house": ('<svg viewBox="0 0 48 48" width="{s}" height="{s}"><path d="M7 23 L24 9 L41 23 M12 19 V39 H36 V19 M20 39 V28 H28 V39" '
              'fill="none" stroke="#F2C14E" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>'),
    "bed": ('<svg viewBox="0 0 48 48" width="{s}" height="{s}"><path d="M6 36 V14 M6 28 H42 V36 M42 28 V24 a5 5 0 0 0 -5 -5 H22 V28 M10 23 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0" '
            'fill="none" stroke="#F2C14E" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>'),
    "bath": ('<svg viewBox="0 0 48 48" width="{s}" height="{s}"><path d="M6 24 H42 V28 a9 9 0 0 1 -9 9 H15 a9 9 0 0 1 -9 -9 Z M12 24 V11 a4 4 0 0 1 8 0 M14 37 l-2 4 M34 37 l2 4" '
             'fill="none" stroke="#F2C14E" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>'),
    "pin": ('<svg viewBox="0 0 48 48" width="{s}" height="{s}"><path d="M24 43 C24 43 10 29 10 19 a14 14 0 0 1 28 0 C38 29 24 43 24 43 Z M19 19 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0" '
            'fill="none" stroke="#F2C14E" stroke-width="3" stroke-linejoin="round"/></svg>'),
    "gate": ('<svg viewBox="0 0 48 48" width="{s}" height="{s}"><path d="M6 40 V12 M42 40 V12 M6 16 H42 M6 36 H42 M14 16 V36 M22 16 V36 M30 16 V36 M38 16 V36" '
             'fill="none" stroke="#F2C14E" stroke-width="3" stroke-linecap="round"/></svg>'),
    "car": ('<svg viewBox="0 0 48 48" width="{s}" height="{s}"><path d="M8 32 V25 l5 -10 H35 l5 10 V32 Z M8 25 H40 M13 32 v5 M35 32 v5 M14 28 h3 M31 28 h3" '
            'fill="none" stroke="#F2C14E" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>'),
}


def icon(name, s=56):
    return ICONS[name].format(s=s)


# ---------------------------------------------------------------- hook / title card
def hook(sid, kicker, title, dur, frame0=False, top=300, size=80):
    css = f"""
    #{sid}-stage {{ position: absolute; left: 120px; top: {top}px; width: 768px; perspective: 1400px; }}
    #{sid}-card {{ position: relative; padding: 34px 40px 42px; border-radius: 30px; overflow: hidden; {GLASS} }}
    .{sid}-kick {{ font: 700 28px/1 Inter; letter-spacing: .2em; color: {GOLD}; text-transform: uppercase; margin-bottom: 20px; }}
    .{sid}-title {{ font: 900 {size}px/1.04 Inter; letter-spacing: -.025em; color: {INK}; perspective: 900px; }}
    .{sid}-w {{ display: inline-block; }}
    .{sid}-w.gold {{ color: {GOLD}; }}
    #{sid}-shine {{ position: absolute; top: -30%; left: 0; width: 34%; height: 160%;
      background: linear-gradient(100deg, rgba(255,255,255,0), rgba(255,255,255,.16), rgba(255,255,255,0)); }}
    #{sid}-rule {{ height: 4px; width: 120px; background: {GOLD}; border-radius: 2px; margin-top: 26px; transform-origin: 0 50%; }}"""
    body = f"""    <div id="{sid}-stage">
      <div id="{sid}-card">
        <div id="{sid}-shine"></div>
        <div class="{sid}-kick" id="{sid}-kick">{kicker}</div>
        <div class="{sid}-title">{words(title, sid + "-w")}</div>
        <div id="{sid}-rule"></div>
      </div>
    </div>"""
    if frame0:
        js = f"""
      tl.fromTo("#{sid}-card", {{ rotationX: 16, scale: 1.05, y: -14, transformOrigin: "50% 0%" }},
                {{ rotationX: 0, scale: 1, y: 0, duration: 0.9, ease: "power3.out" }}, 0);
      tl.fromTo("#{sid}-rule", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.6, ease: "expo.out" }}, 0.25);"""
        sfx = []
    else:
        js = f"""
      tl.fromTo("#{sid}-card", {{ rotationX: -82, opacity: 0, y: -40, filter: "blur(10px)", transformOrigin: "50% 0%" }},
                {{ rotationX: 0, opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7, ease: "expo.out" }}, 0.04);
      tl.fromTo(".{sid}-w", {{ rotationX: -90, opacity: 0, transformOrigin: "50% 100%" }},
                {{ rotationX: 0, opacity: 1, duration: 0.5, ease: "expo.out", stagger: 0.06 }}, 0.18);
      tl.fromTo("#{sid}-rule", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.6, ease: "expo.out" }}, 0.45);"""
        sfx = [("whoosh_deep", 0.30, 0.42)]
    js += f"""
      tl.fromTo("#{sid}-shine", {{ x: -300 }}, {{ x: 1050, duration: 1.0, ease: "power2.inOut" }}, 0.5);
      tl.to("#{sid}-card", {{ rotationX: 55, opacity: 0, y: -24, duration: 0.3, ease: "power3.in" }}, {dur - 0.34:.3f});"""
    return wrap(sid, css, body, js), sfx


# ---------------------------------------------------------------- spec tiles
def specs(sid, dur):
    tiles = [("house", None, "TERES"), (None, "3", "BILIK TIDUR"), (None, "2", "TANDAS")]
    css = f"""
    #{sid}-row {{ position: absolute; left: 120px; top: 310px; width: 768px; display: flex; gap: 28px; perspective: 1100px; }}
    .{sid}-tile {{ flex: 1; height: 272px; border-radius: 26px; display: flex; flex-direction: column;
      align-items: center; justify-content: center; {GLASS} }}
    .{sid}-big {{ font: 900 118px/1 Inter; color: {INK}; letter-spacing: -.03em; height: 118px; }}
    .{sid}-ico {{ height: 118px; display: flex; align-items: center; }}
    .{sid}-lab {{ font: 700 28px/1 Inter; letter-spacing: .14em; color: {MUTED}; margin-top: 18px; }}"""
    cells = []
    for i, (ic, big, lab) in enumerate(tiles):
        top = f'<div class="{sid}-ico">{icon(ic, 104)}</div>' if ic else f'<div class="{sid}-big">{big}</div>'
        cells.append(f'      <div class="{sid}-tile" id="{sid}-t{i}">{top}<div class="{sid}-lab">{lab}</div></div>')
    body = f'    <div id="{sid}-row">\n' + "\n".join(cells) + "\n    </div>"
    js, sfx = "", []
    for i in range(3):
        t0 = 0.08 + i * 0.16
        js += f"""
      tl.fromTo("#{sid}-t{i}", {{ rotationY: -105, opacity: 0, z: -120, transformOrigin: "0% 50%" }},
                {{ rotationY: 0, opacity: 1, z: 0, duration: 0.75, ease: "expo.out" }}, {t0:.3f});"""
        sfx.append(("thump", t0 + 0.22, 0.38))
    for i in range(3):
        js += f"""
      tl.to("#{sid}-t{i}", {{ rotationX: 75, opacity: 0, duration: 0.26, ease: "power3.in", transformOrigin: "50% 0%" }}, {dur - 0.36 + i * 0.04:.3f});"""
    return wrap(sid, css, body, js), sfx


# ---------------------------------------------------------------- 3D house filling to 70 %
def _faces(prefix, W, D, H, cls, lid=False, roof=0, inset=0):
    """Return divs for a box (walls) of W x D x H standing on the origin, CSS y up = negative."""
    w, d, h = W - inset * 2, D - inset * 2, H
    f = []
    f.append(f'<div class="{cls}" style="width:{w}px;height:{h}px;transform:translate3d({-w/2}px,{-h}px,{d/2}px)"></div>')
    f.append(f'<div class="{cls}" style="width:{w}px;height:{h}px;transform:translate3d({-w/2}px,{-h}px,{-d/2}px) rotateY(180deg)"></div>')
    f.append(f'<div class="{cls}" style="width:{d}px;height:{h}px;transform:translate3d({-w/2 - d/2}px,{-h}px,0) rotateY(-90deg)"></div>')
    f.append(f'<div class="{cls}" style="width:{d}px;height:{h}px;transform:translate3d({w/2 - d/2}px,{-h}px,0) rotateY(90deg)"></div>')
    if lid:
        f.append(f'<div class="{cls} lid" style="width:{w}px;height:{d}px;transform:translate3d({-w/2}px,{-h - d/2}px,0) rotateX(90deg)"></div>')
    return f


def progress(sid, dur, kicker, title, count_at=0.45):
    W, D, H, R = 210, 160, 112, 66
    L = math.hypot(W / 2, R) + 14
    ang = math.degrees(math.atan2(R, W / 2))
    house = _faces(sid, W, D, H, f"{sid}-face")
    # front details: door + window
    house.append(f'<div class="{sid}-det" style="width:34px;height:62px;transform:translate3d(-17px,-62px,{D/2 + 1}px)"></div>')
    house.append(f'<div class="{sid}-det" style="width:44px;height:30px;transform:translate3d(40px,-82px,{D/2 + 1}px)"></div>')
    house.append(f'<div class="{sid}-det" style="width:44px;height:30px;transform:translate3d(-84px,-82px,{D/2 + 1}px)"></div>')
    # gables
    for z, ry in ((D / 2, 0), (-D / 2, 180)):
        house.append(
            f'<svg class="{sid}-gab" width="{W}" height="{R}" viewBox="0 0 {W} {R}" style="transform:translate3d({-W/2}px,{-H - R}px,{z}px) rotateY({ry}deg)">'
            f'<polygon points="1,{R - 1} {W/2},1 {W - 1},{R - 1}" fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.85)" stroke-width="2"/></svg>')
    # roof planes
    for sgn in (-1, 1):
        cx, cy = sgn * W / 4, -H - R / 2
        house.append(
            f'<div class="{sid}-roof" style="width:{L:.1f}px;height:{D + 24}px;'
            f'transform:translate3d({cx - L/2:.1f}px,{cy - (D + 24)/2:.1f}px,0) rotateZ({-sgn * ang:.2f}deg) rotateX(90deg)"></div>')
    fill = _faces(sid + "f", W, D, H, f"{sid}-fill", lid=True, inset=6)
    shadow = f'<div class="{sid}-shadow" style="width:{W + 140}px;height:{D + 140}px;transform:translate3d({-(W + 140)/2}px,{-(D + 140)/2}px,0) rotateX(90deg)"></div>'
    css = f"""
    #{sid}-card {{ position: absolute; left: 120px; top: 300px; width: 768px; height: 540px; border-radius: 30px; overflow: hidden; {GLASS} }}
    .{sid}-kick {{ position: absolute; left: 40px; top: 36px; font: 700 28px/1 Inter; letter-spacing: .2em; color: {GOLD}; }}
    .{sid}-title {{ position: absolute; left: 40px; top: 78px; font: 900 70px/1.02 Inter; letter-spacing: -.025em; color: {INK}; }}
    .{sid}-title .gold {{ color: {GOLD}; }}
    #{sid}-view {{ position: absolute; left: 10px; top: 170px; width: 380px; height: 360px; perspective: 900px; perspective-origin: 50% 30%; }}
    #{sid}-rot {{ position: absolute; left: 190px; top: 270px; width: 0; height: 0; transform-style: preserve-3d; }}
    #{sid}-rot div, #{sid}-rot svg {{ position: absolute; left: 0; top: 0; transform-style: preserve-3d; }}
    .{sid}-face {{ border: 2px solid rgba(255,255,255,.85); background: rgba(255,255,255,.05); box-sizing: border-box; }}
    .{sid}-det {{ border: 2px solid rgba(255,255,255,.55); box-sizing: border-box; }}
    .{sid}-roof {{ border: 2px solid rgba(255,255,255,.9); background: rgba(255,255,255,.13); box-sizing: border-box; }}
    #{sid}-fillbox {{ width: 0; height: 0; }}
    .{sid}-fill {{ background: rgba(242,193,78,.42); border: 1.5px solid rgba(242,193,78,.95); box-sizing: border-box; }}
    .{sid}-fill.lid {{ background: rgba(242,193,78,.55); }}
    .{sid}-shadow {{ background: radial-gradient(closest-side, rgba(0,0,0,.45), rgba(0,0,0,0)); }}
    #{sid}-num {{ position: absolute; left: 410px; top: 205px; height: 168px; display: flex; font: 900 168px/168px Inter;
      letter-spacing: -.04em; color: {INK}; overflow: hidden; }}
    #{sid}-tens {{ display: flex; flex-direction: column; }}
    #{sid}-tens span {{ height: 168px; }}
    #{sid}-pct {{ color: {GOLD}; font-size: 110px; line-height: 190px; margin-left: 4px; }}
    #{sid}-lab {{ position: absolute; left: 414px; top: 392px; font: 700 28px/1.2 Inter; letter-spacing: .14em; color: {MUTED}; }}
    #{sid}-track {{ position: absolute; left: 414px; top: 468px; width: 310px; height: 10px; border-radius: 5px; background: rgba(255,255,255,.16); }}
    #{sid}-bar {{ width: 310px; height: 10px; border-radius: 5px; background: {GOLD}; transform-origin: 0 50%; }}"""
    tens = "".join(f"<span>{i}</span>" for i in range(8))
    body = f"""    <div id="{sid}-card">
      <div class="{sid}-kick">{kicker}</div>
      <div class="{sid}-title">{rich(title, "gold")}</div>
      <div id="{sid}-view">
        <div id="{sid}-rot">
          {shadow}
          {''.join(house)}
          <div id="{sid}-fillbox">{''.join(fill)}</div>
        </div>
      </div>
      <div id="{sid}-num" data-layout-allow-overflow><div id="{sid}-tens" data-layout-ignore>{tens}</div><span>0</span><span id="{sid}-pct">%</span></div>
      <div id="{sid}-lab">PROGRES BINAAN</div>
      <div id="{sid}-track"><div id="{sid}-bar"></div></div>
    </div>"""
    c = count_at
    js = f"""
      tl.fromTo("#{sid}-card", {{ rotationX: 14, scale: 1.04, y: -12, transformOrigin: "50% 0%" }},
                {{ rotationX: 0, scale: 1, y: 0, duration: 0.8, ease: "power3.out" }}, 0);
      tl.fromTo("#{sid}-rot", {{ rotationX: -18, rotationY: -38 }}, {{ rotationX: -18, rotationY: 28, duration: {dur:.3f}, ease: "none" }}, 0);
      tl.fromTo("#{sid}-fillbox", {{ scaleY: 0.001, transformOrigin: "0px 0px" }}, {{ scaleY: 0.7, duration: 1.5, ease: "power2.inOut" }}, {c:.3f});
      tl.fromTo("#{sid}-tens", {{ y: 0 }}, {{ y: -1176, duration: 1.5, ease: "power2.inOut" }}, {c:.3f});
      tl.fromTo("#{sid}-bar", {{ scaleX: 0 }}, {{ scaleX: 0.7, duration: 1.5, ease: "power2.inOut" }}, {c:.3f});
      tl.to("#{sid}-card", {{ rotationX: 55, opacity: 0, y: -24, duration: 0.3, ease: "power3.in" }}, {dur - 0.34:.3f});"""
    sfx = [("riser", c + 1.5, 0.22), ("thump", c + 1.52, 0.5)]
    return wrap(sid, css, body, js), sfx


# ---------------------------------------------------------------- CCC calendar flip
def ccc(sid, dur, label):
    css = f"""
    #{sid}-card {{ position: absolute; left: 120px; top: 310px; width: 768px; height: 300px; border-radius: 30px; {GLASS} }}
    #{sid}-view {{ position: absolute; left: 36px; top: 40px; width: 220px; height: 220px; perspective: 900px; }}
    #{sid}-tile {{ position: absolute; inset: 0; transform-style: preserve-3d; }}
    .{sid}-face {{ position: absolute; inset: 0; border-radius: 22px; backface-visibility: hidden; overflow: hidden; }}
    #{sid}-front {{ background: #F7F4EC; }}
    #{sid}-back {{ background: linear-gradient(160deg,#2b2f38,#15171c); border: 1px solid rgba(255,255,255,.18); transform: rotateY(180deg); }}
    #{sid}-band {{ height: 62px; background: {GOLD}; font: 900 30px/62px Inter; letter-spacing: .18em; color: #15171c; text-align: center; }}
    #{sid}-q {{ font: 900 112px/150px Inter; color: #15171c; text-align: center; letter-spacing: -.03em; }}
    #{sid}-col {{ position: absolute; left: 292px; top: 48px; width: 440px; }}
    .{sid}-kick {{ font: 700 28px/1 Inter; letter-spacing: .2em; color: {GOLD}; }}
    #{sid}-title {{ font: 900 92px/1.05 Inter; color: {INK}; letter-spacing: -.03em; margin-top: 18px; }}
    #{sid}-sub {{ font: 700 28px/1.2 Inter; color: {MUTED}; margin-top: 10px; }}"""
    q, yr = label.split(" ")
    body = f"""    <div id="{sid}-card">
      <div id="{sid}-view"><div id="{sid}-tile">
        <div class="{sid}-face" id="{sid}-front"><div id="{sid}-band">CCC</div><div id="{sid}-q">{q}</div></div>
        <div class="{sid}-face" id="{sid}-back"></div>
      </div></div>
      <div id="{sid}-col">
        <div class="{sid}-kick" id="{sid}-kick">ANGGARAN CCC</div>
        <div id="{sid}-title">{q}<span style="margin-left:22px">{yr}</span></div>
        <div id="{sid}-sub">Suku pertama tahun depan</div>
      </div>
    </div>"""
    js = f"""
      tl.fromTo("#{sid}-card", {{ rotationY: -70, opacity: 0, transformOrigin: "0% 50%", transformPerspective: 1400 }},
                {{ rotationY: 0, opacity: 1, duration: 0.65, ease: "expo.out" }}, 0.04);
      tl.fromTo("#{sid}-tile", {{ rotationY: 180, rotationX: 10 }}, {{ rotationY: 0, rotationX: 0, duration: 1.1, ease: "power3.inOut" }}, 0.25);
      tl.fromTo(["#{sid}-kick", "#{sid}-title", "#{sid}-sub"], {{ opacity: 0, filter: "blur(8px)" }},
                {{ opacity: 1, filter: "blur(0px)", duration: 0.2, ease: "power2.out", stagger: 0.09 }}, 0.55);
      tl.to("#{sid}-card", {{ rotationY: 40, opacity: 0, duration: 0.28, ease: "power3.in" }}, {dur - 0.32:.3f});"""
    sfx = [("whoosh_short", 0.22, 0.4), ("thump", 1.32, 0.42)]
    return wrap(sid, css, body, js), sfx


# ---------------------------------------------------------------- 3D map with pins
def _qlen(p0, p1, p2, n=60):
    pts = [((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
            (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]) for t in [i / n for i in range(n + 1)]]
    return sum(math.dist(pts[i], pts[i + 1]) for i in range(n))


def mapscene(sid, dur, kicker, title, pins, frame0=False, here_label="LOKASI PROJEK"):
    """pins: [(label, (x,y) on 760 plane, local_time)]"""
    TX = 58
    here = (380, 470)
    pin_html, route_html, js_pins, sfx = [], [], "", []

    def pin(pid, x, y, label, gold):
        chip_bg = GOLD if gold else "rgba(14,16,20,.88)"
        chip_fg = "#15171c" if gold else INK
        return (f'<div class="{sid}-pin" style="left:{x}px;top:{y}px"><div class="{sid}-pz" id="{sid}-pz{pid}">'
                f'<div class="{sid}-px"><div class="{sid}-stand" id="{sid}-st{pid}">'
                f'<div class="{sid}-chip" style="background:{chip_bg};color:{chip_fg}{"" if gold else ";bottom:54px"}">{label}</div>'
                f'<div class="{sid}-stem"{"" if gold else ' style="height:48px"'}></div><div class="{sid}-dot" style="background:{GOLD if gold else INK}"></div>'
                f'</div></div></div></div>')

    pin_html.append(pin("h", *here, here_label, True))
    for i, (label, (x, y), t) in enumerate(pins):
        pin_html.append(pin(str(i), x, y, label, False))
        ctrl = ((here[0] + x) / 2 + (y - here[1]) * 0.25, (here[1] + y) / 2 - (x - here[0]) * 0.25)
        ln = _qlen(here, ctrl, (x, y))
        route_html.append(f'<path id="{sid}-r{i}" d="M{here[0]},{here[1]} Q{ctrl[0]:.0f},{ctrl[1]:.0f} {x},{y}" '
                          f'stroke-dasharray="{ln:.0f}" stroke-dashoffset="{ln:.0f}"/>')
        js_pins += f"""
      tl.fromTo("#{sid}-r{i}", {{ strokeDashoffset: {ln:.0f} }}, {{ strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" }}, {max(0.05, t - 0.55):.3f});
      tl.fromTo("#{sid}-st{i}", {{ scaleY: 0, opacity: 0, transformOrigin: "0px 0px" }}, {{ scaleY: 1, opacity: 1, duration: 0.55, ease: "expo.out" }}, {t:.3f});"""
        sfx.append(("click", t + 0.05, 0.55))

    css = f"""
    #{sid}-card {{ position: absolute; left: 120px; top: 290px; width: 768px; height: 540px; border-radius: 30px; overflow: hidden; {GLASS} }}
    .{sid}-kick {{ position: absolute; left: 40px; top: 36px; font: 700 28px/1 Inter; letter-spacing: .2em; color: {GOLD}; z-index: 2; }}
    .{sid}-title {{ position: absolute; left: 40px; top: 76px; font: 900 66px/1.02 Inter; letter-spacing: -.025em; color: {INK}; z-index: 2; }}
    .{sid}-title .gold {{ color: {GOLD}; }}
    #{sid}-view {{ position: absolute; left: 0; top: 150px; width: 768px; height: 390px; overflow: hidden; perspective: 900px; perspective-origin: 50% -10%; }}
    #{sid}-tilt {{ position: absolute; left: 384px; top: 205px; width: 0; height: 0; transform-style: preserve-3d; transform: rotateX({TX}deg); }}
    #{sid}-spin {{ position: absolute; left: 0; top: 0; width: 0; height: 0; transform-style: preserve-3d; }}
    #{sid}-plane {{ position: absolute; left: -380px; top: -380px; width: 760px; height: 760px; transform-style: preserve-3d; }}
    #{sid}-grid {{ position: absolute; inset: 0; border-radius: 50%;
      background-image: linear-gradient(rgba(255,255,255,.09) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(255,255,255,.09) 1.5px, transparent 1.5px);
      background-size: 48px 48px; -webkit-mask-image: radial-gradient(closest-side, #000 55%, transparent); mask-image: radial-gradient(closest-side, #000 55%, transparent); }}
    .{sid}-road {{ position: absolute; height: 40px; background: rgba(255,255,255,.20); border-top: 2px solid rgba(255,255,255,.35); border-bottom: 2px solid rgba(255,255,255,.35); }}
    .{sid}-road i {{ position: absolute; left: 0; right: 0; top: 18px; height: 0; border-top: 3px dashed rgba(255,255,255,.55); }}
    #{sid}-rlab {{ position: absolute; left: 470px; top: 520px; font: 900 28px/1 Inter; letter-spacing: .2em; color: rgba(255,255,255,.75); }}
    #{sid}-svg {{ position: absolute; left: 0; top: 0; }}
    #{sid}-svg path {{ fill: none; stroke: {GOLD}; stroke-width: 6; stroke-linecap: round; }}
    .{sid}-pin {{ position: absolute; width: 0; height: 0; transform-style: preserve-3d; }}
    .{sid}-pz {{ position: absolute; transform-style: preserve-3d; }}
    .{sid}-px {{ position: absolute; transform-style: preserve-3d; transform: rotateX(-{TX}deg); transform-origin: 0 0; }}
    .{sid}-stand {{ position: absolute; left: 0; top: 0; width: 0; height: 0; transform-style: preserve-3d; }}
    .{sid}-chip {{ position: absolute; bottom: 84px; left: 0; transform: translateX(-50%); white-space: nowrap; text-align: center; line-height: 1.15 !important; padding: 12px 20px;
      border-radius: 14px; font: 900 34px/1 Inter; letter-spacing: .04em; border: 1px solid rgba(255,255,255,.22); box-shadow: 0 12px 26px rgba(0,0,0,.4); }}
    .{sid}-stem {{ position: absolute; left: -2px; bottom: 6px; width: 4px; height: 80px; background: linear-gradient(rgba(255,255,255,.9), rgba(255,255,255,.2)); }}
    .{sid}-dot {{ position: absolute; left: -9px; bottom: -9px; width: 18px; height: 18px; border-radius: 50%; box-shadow: 0 0 0 8px rgba(242,193,78,.22); }}"""
    body = f"""    <div id="{sid}-card">
      <div class="{sid}-kick">{kicker}</div>
      <div class="{sid}-title">{rich(title, "gold")}</div>
      <div id="{sid}-view"><div id="{sid}-tilt"><div id="{sid}-spin"><div id="{sid}-plane">
        <div id="{sid}-grid"></div>
        <div class="{sid}-road" style="left:-80px;top:500px;width:920px"><i></i></div>
        <div class="{sid}-road" style="left:300px;top:-60px;width:40px;height:560px;border:0;border-left:2px solid rgba(255,255,255,.3);border-right:2px solid rgba(255,255,255,.3)"></div>
        <div id="{sid}-rlab" data-layout-ignore>JALAN UTAMA</div>
        <svg id="{sid}-svg" width="760" height="760" viewBox="0 0 760 760">{''.join(route_html)}</svg>
        {''.join(pin_html)}
      </div></div></div></div>
    </div>"""
    z0, z1 = -24, -8
    if frame0:
        js = f"""
      tl.fromTo("#{sid}-card", {{ rotationX: 14, scale: 1.04, y: -12, transformOrigin: "50% 0%" }},
                {{ rotationX: 0, scale: 1, y: 0, duration: 0.8, ease: "power3.out" }}, 0);"""
    else:
        js = f"""
      tl.fromTo("#{sid}-card", {{ rotationX: -80, opacity: 0, y: -30, transformOrigin: "50% 0%", transformPerspective: 1400 }},
                {{ rotationX: 0, opacity: 1, y: 0, duration: 0.7, ease: "expo.out" }}, 0.04);"""
        sfx.append(("whoosh_low", 0.28, 0.5))
    js += f"""
      tl.fromTo("#{sid}-spin", {{ rotationZ: {z0}, scale: 0.86 }}, {{ rotationZ: {z1}, scale: 1, duration: {dur:.3f}, ease: "power1.out" }}, 0);
      tl.fromTo(".{sid}-pz", {{ rotationZ: {-z0} }}, {{ rotationZ: {-z1}, duration: {dur:.3f}, ease: "power1.out" }}, 0);
      {'' if frame0 else f'tl.fromTo("#{sid}-sth", {{ scaleY: 0, opacity: 0, transformOrigin: "0px 0px" }}, {{ scaleY: 1, opacity: 1, duration: 0.55, ease: "expo.out" }}, 0.3);'}
{js_pins}
      tl.to("#{sid}-card", {{ rotationX: 55, opacity: 0, y: -24, duration: 0.3, ease: "power3.in" }}, {dur - 0.34:.3f});"""
    return wrap(sid, css, body, js), sfx


# ---------------------------------------------------------------- feature chip
def chip(sid, dur, kicker, title, ic="check", top=320):
    css = f"""
    #{sid}-stage {{ position: absolute; left: 120px; top: {top}px; width: 768px; perspective: 1200px; }}
    #{sid}-card {{ display: inline-flex; align-items: center; gap: 28px; max-width: 768px; padding: 28px 40px 30px 30px;
      border-radius: 28px; overflow: hidden; position: relative; {GLASS} }}
    #{sid}-ico {{ flex: none; width: 96px; height: 96px; border-radius: 50%; border: 2px solid rgba(242,193,78,.6);
      display: flex; align-items: center; justify-content: center; background: rgba(242,193,78,.08); }}
    .{sid}-kick {{ font: 700 28px/1 Inter; letter-spacing: .18em; color: {GOLD}; margin-bottom: 12px; }}
    .{sid}-title {{ font: 900 52px/1.08 Inter; color: {INK}; letter-spacing: -.02em; }}
    .{sid}-w {{ display: inline-block; }}
    .{sid}-w.gold {{ color: {GOLD}; }}
    #{sid}-shine {{ position: absolute; top: -30%; left: 0; width: 30%; height: 160%;
      background: linear-gradient(100deg, rgba(255,255,255,0), rgba(255,255,255,.14), rgba(255,255,255,0)); }}"""
    body = f"""    <div id="{sid}-stage">
      <div id="{sid}-card">
        <div id="{sid}-shine"></div>
        <div id="{sid}-ico">{icon(ic, 54)}</div>
        <div><div class="{sid}-kick">{kicker}</div><div class="{sid}-title">{words(title, sid + "-w")}</div></div>
      </div>
    </div>"""
    js = f"""
      tl.fromTo("#{sid}-card", {{ rotationY: -78, opacity: 0, x: -30, filter: "blur(8px)", transformOrigin: "0% 50%" }},
                {{ rotationY: 0, opacity: 1, x: 0, filter: "blur(0px)", duration: 0.65, ease: "expo.out" }}, 0.04);
      tl.fromTo("#{sid}-ico", {{ rotationY: 180, scale: 0.6 }}, {{ rotationY: 0, scale: 1, duration: 0.7, ease: "power3.out" }}, 0.14);
      tl.fromTo(".{sid}-w", {{ opacity: 0, filter: "blur(6px)" }}, {{ opacity: 1, filter: "blur(0px)", duration: 0.14, stagger: 0.067 }}, 0.24);
      tl.fromTo("#{sid}-shine", {{ x: -300 }}, {{ x: 900, duration: 0.9, ease: "power2.inOut" }}, 0.55);
      tl.to("#{sid}-card", {{ rotationY: 38, opacity: 0, x: 20, duration: 0.26, ease: "power3.in" }}, {dur - 0.3:.3f});"""
    return wrap(sid, css, body, js), []


# ---------------------------------------------------------------- financing rows + end card
def cta(sid, dur, rows, end_at, estate, area, end_kicker="ANDA LAYAK MEMOHON"):
    """rows: [(local_time, html_text)]; end_at: local time the end card lands."""
    css = f"""
    #{sid}-list {{ position: absolute; left: 120px; top: 300px; width: 768px; perspective: 1200px; }}
    .{sid}-kick {{ font: 700 28px/1 Inter; letter-spacing: .2em; color: {GOLD}; margin: 0 0 20px 6px; }}
    .{sid}-row {{ display: flex; align-items: center; gap: 22px; padding: 22px 30px; margin-bottom: 16px; border-radius: 24px; {GLASS} }}
    .{sid}-row .t {{ font: 900 44px/1.1 Inter; color: {INK}; letter-spacing: -.015em; }}
    .{sid}-row .t em {{ font-style: normal; color: {GOLD}; }}
    .{sid}-ck {{ flex: none; width: 64px; height: 64px; border-radius: 50%; background: rgba(242,193,78,.12); border: 2px solid rgba(242,193,78,.6);
      display: flex; align-items: center; justify-content: center; }}
    #{sid}-end {{ position: absolute; left: 120px; top: 360px; width: 768px; text-align: center; perspective: 1400px; }}
    #{sid}-endcard {{ padding: 46px 36px 50px; border-radius: 34px; {GLASS} position: relative; overflow: hidden; }}
    #{sid}-ek {{ font: 700 28px/1 Inter; letter-spacing: .22em; color: {GOLD}; }}
    #{sid}-et {{ font: 900 96px/1 Inter; color: {INK}; letter-spacing: -.03em; margin-top: 22px; }}
    #{sid}-es {{ font: 700 30px/1.25 Inter; color: {MUTED}; margin-top: 22px; }}
    #{sid}-area {{ display: flex; justify-content: center; align-items: center; gap: 10px; font: 900 40px/1 Inter; color: {GOLD}; margin-bottom: 14px; }}
    #{sid}-line {{ width: 180px; height: 4px; margin: 26px auto 0; background: {GOLD}; border-radius: 2px; transform-origin: 50% 50%; }}
    #{sid}-shine {{ position: absolute; top: -30%; left: 0; width: 30%; height: 160%;
      background: linear-gradient(100deg, rgba(255,255,255,0), rgba(255,255,255,.16), rgba(255,255,255,0)); }}"""
    est = estate.split(" ")
    est_html = " ".join(est[:1]) + "<br>" + " ".join(est[1:]) if len(est) > 2 else estate
    rows_html = "".join(
        f'<div class="{sid}-row" id="{sid}-r{i}"><div class="{sid}-ck">{CHECK_SVG.format(s=40)}</div><div class="t">{rich(t)}</div></div>'
        for i, (_, t) in enumerate(rows))
    body = f"""    <div id="{sid}-list">
      {'<div class="' + sid + '-kick" id="' + sid + '-kick">PEMBIAYAAN</div>' if rows else ''}
      {rows_html}
    </div>
    <div id="{sid}-end"><div id="{sid}-endcard">
      <div id="{sid}-shine"></div>
      <div id="{sid}-ek">{end_kicker}</div>
      <div id="{sid}-et">{est_html}</div>
      <div id="{sid}-line"></div>
      <div id="{sid}-es"><div id="{sid}-area">{icon("pin", 40)}<span>{area}</span></div>Teres 3 bilik · 2 tandas</div>
    </div></div>"""
    js, sfx = "", []
    if rows:
        js += f"""
      tl.fromTo("#{sid}-kick", {{ opacity: 0, filter: "blur(8px)" }}, {{ opacity: 1, filter: "blur(0px)", duration: 0.2 }}, {max(0.02, rows[0][0] - 0.2):.3f});"""
    for i, (t, _) in enumerate(rows):
        js += f"""
      tl.fromTo("#{sid}-r{i}", {{ rotationX: -95, opacity: 0, transformOrigin: "50% 0%" }}, {{ rotationX: 0, opacity: 1, duration: 0.6, ease: "expo.out" }}, {t:.3f});"""
        sfx.append(("thump", t + 0.18, 0.42))
    if rows:
        js += f"""
      tl.to("#{sid}-list", {{ opacity: 0, y: -30, filter: "blur(8px)", duration: 0.25, ease: "power3.in" }}, {end_at - 0.45:.3f});"""
    js += f"""
      tl.fromTo("#{sid}-endcard", {{ rotationX: -70, rotationY: 18, opacity: 0, scale: 0.92, z: -200, transformOrigin: "50% 50%" }},
                {{ rotationX: 0, rotationY: 0, opacity: 1, scale: 1, z: 0, duration: 0.9, ease: "expo.out" }}, {end_at - 0.2:.3f});
      tl.fromTo("#{sid}-line", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.6, ease: "expo.out" }}, {end_at + 0.3:.3f});
      tl.fromTo("#{sid}-es", {{ opacity: 0, filter: "blur(6px)" }}, {{ opacity: 1, filter: "blur(0px)", duration: 0.25 }}, {end_at + 0.45:.3f});
      tl.fromTo("#{sid}-shine", {{ x: -300 }}, {{ x: 900, duration: 1.0, ease: "power2.inOut" }}, {end_at + 0.4:.3f});"""
    sfx += [("riser", end_at + 0.05, 0.25), ("impact", end_at + 0.05, 0.42)]
    return wrap(sid, css, body, js), sfx


# ---------------------------------------------------------------- captions
def captions(sid, groups):
    """groups: [(start, end, text)] in this scene's local time (scene spans whole film)."""
    css = f"""
    #{sid}-wrap {{ position: absolute; left: 120px; width: 660px; bottom: 672px; height: 0; perspective: 800px; }}
    .{sid}-g {{ position: absolute; left: 0; bottom: 0; width: 660px; text-align: center; opacity: 0; }}
    .{sid}-g span.box {{ display: inline-block; padding: 12px 24px 14px; border-radius: 18px; background: rgba(8,10,14,.46);
      font: 900 54px/1.16 Inter; letter-spacing: -.01em; color: #fff; text-shadow: 0 3px 14px rgba(0,0,0,.45); }}
    .{sid}-g em {{ font-style: normal; color: {GOLD}; }}"""
    items, js = [], ""
    for i, (s, e, text) in enumerate(groups):
        items.append(f'      <div class="{sid}-g" id="{sid}-g{i}"><span class="box">{rich(text)}</span></div>')
        js += f"""
      tl.fromTo("#{sid}-g{i}", {{ opacity: 0, rotationX: -60, y: 16, transformOrigin: "50% 100%" }},
                {{ opacity: 1, rotationX: 0, y: 0, duration: 0.2, ease: "power3.out" }}, {s:.3f});
      tl.to("#{sid}-g{i}", {{ opacity: 0, duration: 0.1, ease: "power2.in" }}, {e - 0.1:.3f});
      tl.set("#{sid}-g{i}", {{ opacity: 0, visibility: "hidden" }}, {e:.3f});"""
    body = f'    <div id="{sid}-wrap">\n' + "\n".join(items) + "\n    </div>"
    return wrap(sid, css, body, js), []
