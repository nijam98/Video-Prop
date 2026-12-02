"""HTML builders for the HyperFrames scenes (1080x1920, TikTok/Reels safe zone).

Safe zone (from `hyperframes check`): y 288-1248, x 120-888, narrowing to
x 120-780 below y 840. Every readable element below stays inside it.
"""
import html

W, H = 1080, 1920
GOLD = "#E3B866"

FONTS_CSS = """
  font-family: Montserrat, Inter, sans-serif;
"""


def esc(s):
    return html.escape(s, quote=True)


def scene(cid, body, css, script, variables=None):
    var_attr = ""
    if variables:
        import json
        var_attr = " data-composition-variables='" + json.dumps(variables).replace("'", "&#39;") + "'"
    return f"""<template>
  <style>
    #root {{ position: absolute; inset: 0; }}
{css}
  </style>
  <div id="root" data-composition-id="{cid}" data-width="{W}" data-height="{H}"{var_attr}>
{body}
  </div>
  <script>
    (function () {{
      const tl = gsap.timeline({{ paused: true }});
{script}
      window.__timelines["{cid}"] = tl;
    }})();
  </script>
</template>
"""


GLASS = """background: linear-gradient(160deg, rgba(28,31,37,.86), rgba(12,13,16,.80));
      border: 1px solid rgba(255,255,255,.14);
      box-shadow: 0 30px 80px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.10);
      backdrop-filter: blur(20px);"""

# --- line icons (stroke only, no cartoon fills) -----------------------------
ICON = {
    "pin": '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/>',
    "ruler": '<path d="M3 17 17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
    "check": '<path d="M4 12.5l5 5L20 6.5"/>',
    "home": '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    "bed": '<path d="M3 18V8M3 14h18v4M21 18v-5a3 3 0 0 0-3-3h-7v4"/><circle cx="7" cy="11" r="1.6"/>',
    "bath": '<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M6 12V6a2 2 0 0 1 4 0"/><path d="M7 19l-1 2M17 19l1 2"/>',
    "stairs": '<path d="M3 20h5v-4h4v-4h4V8h5"/>',
    "leaf": '<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"/><path d="M5 19 13 11"/>',
    "bank": '<path d="M3 10 12 4l9 6"/><path d="M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',
    "brush": '<path d="M14 4l6 6-8 8-6-6z"/><path d="M6 12l-3 7 7-3"/>',
    "spark": '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
    "area": '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 9h16M9 4v16"/>',
    "down": '<path d="M12 4v15M6 13l6 6 6-6"/>',
}


def icon(name, size=44, color=GOLD, sw=2):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{color}" '
            f'stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round">{ICON[name]}</svg>')


# ---------------------------------------------------------------------------
def hook(cid, dur, kicker, lines, sub=None, accent_line=None, top=330, size=106):
    """Full-width 3D headline. Visible from frame 0 (thumbnail = hook)."""
    rows = []
    for i, ln in enumerate(lines):
        cls = "hl gold" if accent_line == i else "hl"
        rows.append(f'<div class="hl-line"><div id="{cid}-l{i}" class="{cls}">{esc(ln)}</div></div>')
    sub_html = f'<div id="{cid}-sub" class="sub">{esc(sub)}</div>' if sub else ""
    body = f"""    <div id="{cid}-scrim" class="scrim"></div>
    <div id="{cid}-box" class="box">
      <div id="{cid}-kick" class="kick"><span class="dot"></span>{esc(kicker)}</div>
      <div class="stack">{''.join(rows)}</div>
      <div id="{cid}-rule" class="rule"></div>
      {sub_html}
    </div>"""
    css = f"""    #{cid}-scrim {{ position:absolute; left:0; top:0; width:{W}px; height:1250px;
      background: linear-gradient(180deg, rgba(6,7,9,.82) 0%, rgba(6,7,9,.62) 45%, rgba(6,7,9,0) 100%); }}
    #{cid}-box {{ position:absolute; left:134px; top:{top}px; width:740px; perspective:1100px; }}
    #{cid}-box .kick {{ display:inline-flex; align-items:center; gap:14px; padding:12px 22px; border-radius:999px;
      font:700 28px Montserrat; letter-spacing:.14em; color:#fff; text-transform:uppercase;
      background:rgba(255,255,255,.10); border:1px solid rgba(255,255,255,.22); }}
    #{cid}-box .dot {{ width:12px; height:12px; border-radius:50%; background:{GOLD}; box-shadow:0 0 16px {GOLD}; }}
    #{cid}-box .stack {{ margin-top:28px; transform-style:preserve-3d; }}
    #{cid}-box .hl-line {{ transform-style:preserve-3d; }}
    #{cid}-box .hl {{ font:900 {size}px/1.0 Montserrat; letter-spacing:-.02em; color:#fff; text-transform:uppercase;
      text-shadow:0 10px 40px rgba(0,0,0,.45); transform-origin:50% 100%; }}
    #{cid}-box .hl.gold {{ color:{GOLD}; }}
    #{cid}-box .rule {{ margin-top:30px; height:6px; width:240px; border-radius:3px;
      background:linear-gradient(90deg,{GOLD},rgba(227,184,102,0)); transform-origin:left center; }}
    #{cid}-box .sub {{ margin-top:24px; font:600 38px/1.25 Inter; color:rgba(255,255,255,.86); }}
"""
    s = []
    s.append(f'tl.fromTo("#{cid}-kick", {{opacity:1, y:-10}}, {{opacity:1, y:0, duration:.35, ease:"power3.out"}}, 0);')
    for i in range(len(lines)):
        s.append(f'tl.fromTo("#{cid}-l{i}", {{rotationX:16, z:-40, opacity:1, y:14}}, '
                 f'{{rotationX:0, z:0, opacity:1, y:0, duration:.55, ease:"expo.out"}}, {0.0 + i*0.07:.2f});')
    s.append(f'tl.fromTo("#{cid}-rule", {{scaleX:0.25}}, {{scaleX:1, duration:.6, ease:"expo.out"}}, .05);')
    if sub:
        s.append(f'tl.fromTo("#{cid}-sub", {{opacity:1, y:12}}, {{opacity:1, y:0, duration:.45, ease:"power2.out"}}, .05);')
    # gentle 3D drift while holding
    s.append(f'tl.fromTo("#{cid}-box .stack", {{rotationY:-6, rotationX:4}}, {{rotationY:4, rotationX:0, duration:{max(dur-0.9,0.5):.2f}, ease:"sine.inOut"}}, .4);')
    out = dur - 0.42
    for i in range(len(lines)):
        s.append(f'tl.to("#{cid}-l{i}", {{rotationX:-75, opacity:0, y:-30, duration:.32, ease:"power3.in"}}, {out + i*0.04:.2f});')
    s.append(f'tl.to(["#{cid}-kick","#{cid}-rule"{",\"#"+cid+"-sub\"" if sub else ""}], {{opacity:0, duration:.25}}, {out:.2f});')
    s.append(f'tl.to("#{cid}-scrim", {{opacity:0, duration:.35, ease:"power1.in"}}, {dur-0.36:.2f});')
    return scene(cid, body, css, "      " + "\n      ".join(s))


def tag(cid, dur, title, sub=None, index=None, icon_name="home"):
    """Room label, top-left of the safe zone, flips in on X."""
    idx = f'<div class="idx">{esc(index)}</div>' if index else ""
    sub_html = f'<div id="{cid}-s" class="s">{esc(sub)}</div>' if sub else ""
    body = f"""    <div id="{cid}-wrap" class="wrap">
      <div id="{cid}-pill" class="pill">
        <div class="ic">{icon(icon_name, 40)}</div>
        <div><div class="t">{esc(title)}</div>{sub_html}</div>{idx}
      </div>
    </div>"""
    css = f"""    #{cid}-wrap {{ position:absolute; left:120px; top:300px; perspective:900px; }}
    #{cid}-pill {{ display:flex; align-items:center; gap:20px; padding:20px 30px 20px 22px; border-radius:18px;
      {GLASS} transform-origin:50% 0%; }}
    #{cid}-pill .ic {{ width:64px; height:64px; border-radius:14px; display:flex; align-items:center; justify-content:center;
      background:rgba(227,184,102,.12); border:1px solid rgba(227,184,102,.35); }}
    #{cid}-pill .t {{ font:800 40px/1.05 Montserrat; color:#fff; letter-spacing:.03em; text-transform:uppercase; }}
    #{cid}-pill .s {{ font:600 28px/1.2 Inter; color:{GOLD}; margin-top:6px; }}
    #{cid}-pill .idx {{ margin-left:8px; font:800 28px Montserrat; color:#121317; background:{GOLD};
      border-radius:10px; padding:8px 12px; }}
"""
    s = [f'tl.fromTo("#{cid}-pill", {{rotationX:-95, opacity:0, transformPerspective:900}}, {{rotationX:0, opacity:1, duration:.55, ease:"expo.out"}}, .02);']
    if sub:
        s.append(f'tl.fromTo("#{cid}-s", {{opacity:0, x:-14}}, {{opacity:1, x:0, duration:.35, ease:"power2.out"}}, .30);')
    s.append(f'tl.to("#{cid}-pill", {{rotationX:80, opacity:0, duration:.28, ease:"power2.in"}}, {dur-0.3:.2f});')
    return scene(cid, body, css, "      " + "\n      ".join(s))


def points(cid, dur, eyebrow, rows, top=440, row_times=None):
    """Glass card with icon rows; swings in on Y like a door, rows flip on X.
    rows: list of (icon, text[, gold_text])."""
    items = []
    for i, r in enumerate(rows):
        ic, txt = r[0], r[1]
        g = f' <span class="g">{esc(r[2])}</span>' if len(r) > 2 and r[2] else ""
        items.append(f'<div id="{cid}-r{i}" class="row"><div class="ic">{icon(ic, 38)}</div><div class="tx">{esc(txt)}{g}</div></div>')
    body = f"""    <div id="{cid}-wrap" class="wrap">
      <div id="{cid}-card" class="card">
        <div class="eb">{esc(eyebrow)}</div>
        {''.join(items)}
      </div>
    </div>"""
    css = f"""    #{cid}-wrap {{ position:absolute; left:120px; top:{top}px; width:768px; perspective:1400px; }}
    #{cid}-card {{ padding:34px 38px 26px; border-radius:26px; {GLASS} transform-origin:0% 50%; }}
    #{cid}-card .eb {{ font:700 28px Montserrat; letter-spacing:.16em; color:{GOLD}; text-transform:uppercase; margin-bottom:14px; }}
    #{cid}-card .row {{ display:flex; align-items:center; gap:22px; padding:16px 0; border-top:1px solid rgba(255,255,255,.08);
      transform-origin:50% 0%; }}
    #{cid}-card .row:first-of-type {{ border-top:none; }}
    #{cid}-card .ic {{ flex:0 0 62px; height:62px; border-radius:14px; display:flex; align-items:center; justify-content:center;
      background:rgba(227,184,102,.12); border:1px solid rgba(227,184,102,.30); }}
    #{cid}-card .tx {{ font:800 44px/1.12 Montserrat; color:#fff; letter-spacing:-.005em; }}
    #{cid}-card .tx .g {{ color:{GOLD}; }}
"""
    s = [f'tl.fromTo("#{cid}-card", {{rotationY:-70, x:-60, opacity:0, transformPerspective:1400}}, {{rotationY:0, x:0, opacity:1, duration:.7, ease:"expo.out"}}, .02);']
    times = row_times or [0.22 + i * 0.22 for i in range(len(rows))]
    for i, t in enumerate(times):
        if t <= 0.8:
            s.append(f'tl.fromTo("#{cid}-r{i}", {{rotationX:-90, opacity:0}}, {{rotationX:0, opacity:1, duration:.45, ease:"expo.out"}}, {t:.2f});')
        else:  # waiting rows sit dimmed, then light up on the spoken word
            s.append(f'tl.fromTo("#{cid}-r{i}", {{rotationX:-90, opacity:0}}, {{rotationX:0, opacity:.26, duration:.45, ease:"expo.out"}}, {0.22 + i*0.12:.2f});')
            s.append(f'tl.to("#{cid}-r{i}", {{opacity:1, duration:.25, ease:"power2.out"}}, {t:.2f});')
            s.append(f'tl.fromTo("#{cid}-r{i} .ic", {{rotationY:-180, scale:.8}}, {{rotationY:0, scale:1, duration:.5, ease:"back.out(1.6)", immediateRender:false}}, {t:.2f});')
    s.append(f'tl.fromTo("#{cid}-card", {{rotationX:0}}, {{rotationX:4, duration:{max(dur-1.0,0.4):.2f}, ease:"sine.inOut"}}, .7);')
    s.append(f'tl.to("#{cid}-card", {{rotationY:55, x:40, opacity:0, duration:.32, ease:"power2.in"}}, {dur-0.34:.2f});')
    return scene(cid, body, css, "      " + "\n      ".join(s))


def cta(cid, dur, title, line, sub):
    body = f"""    <div id="{cid}-scrim" class="scrim"></div>
    <div id="{cid}-wrap" class="wrap">
      <div id="{cid}-card" class="card">
        <div class="eb">{esc(title)}</div>
        <div id="{cid}-big" class="big">{esc(line)}</div>
        <div class="sub">{esc(sub)}</div>
        <div class="arrows"><div id="{cid}-a0" class="ar">{icon('down', 54)}</div><div id="{cid}-a1" class="ar">{icon('down', 54)}</div></div>
      </div>
    </div>"""
    css = f"""    #{cid}-scrim {{ position:absolute; inset:0; background:rgba(6,7,9,.42); }}
    #{cid}-wrap {{ position:absolute; left:120px; top:420px; width:768px; perspective:1400px; }}
    #{cid}-card {{ padding:44px 44px 30px; border-radius:30px; {GLASS} text-align:center; }}
    #{cid}-card .eb {{ font:700 30px Montserrat; letter-spacing:.2em; color:{GOLD}; text-transform:uppercase; }}
    #{cid}-card .big {{ margin-top:16px; font:900 84px/1.02 Montserrat; color:#fff; text-transform:uppercase; letter-spacing:-.01em; }}
    #{cid}-card .sub {{ margin-top:18px; font:600 34px/1.3 Inter; color:rgba(255,255,255,.82); }}
    #{cid}-card .arrows {{ margin-top:18px; height:96px; position:relative; }}
    #{cid}-card .ar {{ position:absolute; left:50%; margin-left:-27px; top:0; }}
"""
    s = [f'tl.fromTo("#{cid}-scrim", {{opacity:0}}, {{opacity:1, duration:.4}}, 0);',
         f'tl.fromTo("#{cid}-card", {{rotationX:70, y:80, z:-200, opacity:0, transformPerspective:1400}}, {{rotationX:0, y:0, z:0, opacity:1, duration:.75, ease:"expo.out"}}, .02);',
         f'tl.fromTo("#{cid}-big", {{scale:1.12}}, {{scale:1, duration:.9, ease:"expo.out"}}, .1);']
    s.append(f'tl.set(["#{cid}-a0","#{cid}-a1"], {{y:0, opacity:0}}, 0);')
    n = max(1, int((dur - 0.6) / 0.6))
    for k in range(n):
        t0 = 0.5 + k * 0.6
        s.append(f'tl.fromTo("#{cid}-a0", {{y:0, opacity:1}}, {{y:34, opacity:0, duration:.55, ease:"power2.in", immediateRender:false}}, {t0:.2f});')
        s.append(f'tl.fromTo("#{cid}-a1", {{y:-30, opacity:0}}, {{y:0, opacity:1, duration:.55, ease:"power2.out", immediateRender:false}}, {t0:.2f});')
    return scene(cid, body, css, "      " + "\n      ".join(s))


def captions(cid, chunks):
    """chunks: list of dict(start, end, words=[(text, t0, t1)]) in composition time."""
    items = []
    script = []
    for ci, ch in enumerate(chunks):
        spans = []
        for wi, (w, t0, t1) in enumerate(ch["words"]):
            spans.append(f'<span id="{cid}-c{ci}w{wi}" class="w">{esc(w)}</span>')
            script.append(f'tl.fromTo("#{cid}-c{ci}w{wi}", {{color:"#ffffff"}}, {{color:"{GOLD}", duration:.06}}, {t0:.3f});')
            script.append(f'tl.to("#{cid}-c{ci}w{wi}", {{color:"#ffffff", duration:.08}}, {t1:.3f});')
        d = ch["end"] - ch["start"]
        items.append(f'<div id="{cid}-c{ci}" class="clip cap" data-start="{ch["start"]:.3f}" data-duration="{d:.3f}" data-track-index="0">'
                     f'<div id="{cid}-p{ci}" class="pill">{" ".join(spans)}</div></div>')
        script.append(f'tl.fromTo("#{cid}-p{ci}", {{y:16, opacity:0}}, {{y:0, opacity:1, duration:.14, ease:"power2.out"}}, {ch["start"]:.3f});')
    body = "    " + "\n    ".join(items)
    css = f"""    #root .cap {{ position:absolute; left:120px; width:660px; top:1080px; height:170px; display:flex; align-items:flex-end; justify-content:center; }}
    #root .pill {{ display:inline-block; text-align:center; padding:12px 22px 14px; border-radius:16px; background:rgba(8,9,11,.62);
      font:800 46px/1.22 Montserrat; color:#fff; letter-spacing:-.005em; }}
    #root .w {{ display:inline; }}
"""
    return scene(cid, body, css, "      " + "\n      ".join(script))


def house3d(cid, dur, host_start, mode="full", sqft="1,600", lot="23' × 70'", headline=None, kicker=None, view_shift=0.0):
    """Three.js architectural model: lot plate -> walls extrude -> roof lands.
    Drawn as a pure function of time (hf-seek + timeline onUpdate)."""
    full = mode == "full"
    if full:
        box_css = f"left:0; top:0; width:{W}px; height:{H}px;"
        cw, ch = W, H
    else:
        box_css = "left:120px; top:300px; width:768px; height:520px; border-radius:28px; overflow:hidden;"
        cw, ch = 768, 520
    head_html = ""
    if full:
        head_html = f"""
      <div id="{cid}-head" class="head">
        <div id="{cid}-kick" class="kick"><span class="dot"></span>{esc(kicker or 'TOTAL KELUASAN')}</div>
        <div class="num"><span id="{cid}-n" class="n">0</span><span class="u">SQFT</span></div>
        <div id="{cid}-lot" class="lot">{icon('area', 34)}<span>BUKAAN {esc(lot)}</span></div>
      </div>"""
    else:
        head_html = f"""
      <div id="{cid}-head" class="head mini">
        <div class="num"><span id="{cid}-n" class="n">0</span><span class="u">SQFT</span></div>
        <div id="{cid}-lot" class="lot">BUKAAN {esc(lot)}</div>
      </div>"""
    body = f"""    <div id="{cid}-box" class="box">
      <div class="bg"></div>
      <div id="{cid}-gl" class="gl" data-layout-ignore></div>
      <div id="{cid}-d1" class="dim">23'</div>
      <div id="{cid}-d2" class="dim">70'</div>{head_html}
    </div>"""
    css = f"""    #{cid}-box {{ position:absolute; {box_css} }}
    #{cid}-box .bg {{ position:absolute; inset:0; background: radial-gradient(120% 70% at 50% 62%, #262a31 0%, #121418 55%, #08090b 100%); }}
    #{cid}-box .gl {{ position:absolute; inset:0; }}
    #{cid}-box .gl canvas {{ width:100%; height:100%; display:block; }}
    #{cid}-box .dim {{ position:absolute; left:0; top:0; font:800 {34 if full else 28}px Montserrat; color:{GOLD};
      padding:6px 12px; border-radius:10px; background:rgba(10,11,13,.75); border:1px solid rgba(227,184,102,.45); }}
    #{cid}-box .head {{ position:absolute; left:120px; top:320px; width:768px; }}
    #{cid}-box .head.mini {{ left:30px; top:24px; width:700px; }}
    #{cid}-box .kick {{ display:inline-flex; align-items:center; gap:14px; padding:12px 22px; border-radius:999px;
      font:700 30px Montserrat; letter-spacing:.14em; color:#fff; background:rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.2); }}
    #{cid}-box .dot {{ width:12px; height:12px; border-radius:50%; background:{GOLD}; box-shadow:0 0 16px {GOLD}; }}
    #{cid}-box .num {{ margin-top:18px; display:flex; align-items:baseline; gap:18px; }}
    #{cid}-box .n {{ font:900 {176 if full else 92}px/0.95 Montserrat; color:#fff; letter-spacing:-.03em; font-variant-numeric:tabular-nums; }}
    #{cid}-box .u {{ font:800 {54 if full else 34}px Montserrat; color:{GOLD}; letter-spacing:.06em; }}
    #{cid}-box .lot {{ margin-top:16px; display:inline-flex; align-items:center; gap:14px; font:700 {36 if full else 28}px Montserrat; color:rgba(255,255,255,.9); letter-spacing:.06em; }}
"""
    script = f"""      const HOST = {host_start:.3f}, DUR = {dur:.3f}, CW = {cw}, CH = {ch}, FULL = {str(full).lower()};
      const T3 = window.THREE;
      const holder = document.getElementById("{cid}-gl");
      const renderer = new T3.WebGLRenderer({{ antialias: true, alpha: true, preserveDrawingBuffer: true }});
      renderer.setPixelRatio(1); renderer.setSize(CW, CH, false);
      renderer.shadowMap.enabled = true; renderer.shadowMap.type = T3.PCFSoftShadowMap;
      renderer.outputColorSpace = T3.SRGBColorSpace; renderer.toneMapping = T3.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
      holder.appendChild(renderer.domElement);
      const scene3 = new T3.Scene();
      const cam = new T3.PerspectiveCamera(FULL ? 30 : 34, CW / CH, 0.1, 400);
      scene3.add(new T3.HemisphereLight(0xdfe6ff, 0x1a1712, 0.55));
      const key = new T3.DirectionalLight(0xffe2b8, 2.6); key.position.set(-30, 55, 35); key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, {{ left:-60, right:60, top:60, bottom:-60, near:1, far:200 }});
      scene3.add(key);
      const rim = new T3.DirectionalLight(0xcfdcff, 0.45); rim.position.set(40, 25, -50); scene3.add(rim);
      // ground
      const ground = new T3.Mesh(new T3.PlaneGeometry(400, 400), new T3.ShadowMaterial({{ opacity: 0.45 }}));
      ground.rotation.x = -Math.PI / 2; ground.position.y = -0.01; ground.receiveShadow = true; scene3.add(ground);
      // lot plate 23 x 70 ft (1 unit = 1 ft)
      const S = 0.5; const LW = 23 * S, LD = 70 * S;
      const lot = new T3.Group(); scene3.add(lot);
      const plate = new T3.Mesh(new T3.BoxGeometry(LW, 0.4, LD), new T3.MeshStandardMaterial({{ color: 0x1d2128, roughness: 0.9 }}));
      plate.position.y = 0.2; plate.receiveShadow = true; lot.add(plate);
      const edge = new T3.LineSegments(new T3.EdgesGeometry(new T3.BoxGeometry(LW, 0.42, LD)), new T3.LineBasicMaterial({{ color: 0xe3b866 }}));
      edge.position.y = 0.2; lot.add(edge);
      // back yard (extra land) strip
      const yardD = 14 * S;
      const yard = new T3.Mesh(new T3.BoxGeometry(LW - 0.6, 0.12, yardD), new T3.MeshStandardMaterial({{ color: 0x3b4a35, roughness: 1 }}));
      yard.position.set(0, 0.46, -LD / 2 + yardD / 2 + 0.3); yard.receiveShadow = true; lot.add(yard);
      // house body
      const HW = 21 * S, HD = 48 * S, HH = 10 * S;
      const white = new T3.MeshStandardMaterial({{ color: 0xf1efe9, roughness: 0.62 }});
      const house = new T3.Group(); lot.add(house);
      const body = new T3.Mesh(new T3.BoxGeometry(HW, HH, HD), white); body.castShadow = true; body.receiveShadow = true;
      body.position.y = HH / 2; const bodyPivot = new T3.Group(); bodyPivot.position.set(0, 0.4, LD / 2 - HD / 2 - 4 * S); bodyPivot.add(body); house.add(bodyPivot);
      // windows + door on the front facade
      const dark = new T3.MeshStandardMaterial({{ color: 0x20262e, roughness: 0.25, metalness: 0.2 }});
      const wood = new T3.MeshStandardMaterial({{ color: 0x6b4128, roughness: 0.6 }});
      const zF = HD / 2 + 0.06;
      [[-HW * 0.28, HH * 0.52, 4.2 * S, 4.6 * S, dark], [HW * 0.26, HH * 0.52, 4.2 * S, 4.6 * S, dark], [0, HH * 0.38, 3.2 * S, 7 * S, wood]].forEach(function (o) {{
        const m = new T3.Mesh(new T3.BoxGeometry(o[2], o[3], 0.12), o[4]); m.position.set(o[0], o[1], zF); body.add(m);
        m.position.y -= HH / 2;
      }});
      // gable roof running front-to-back
      const rh = 5 * S, ov = 1.2 * S;
      const shape = new T3.Shape(); shape.moveTo(-HW / 2 - ov, 0); shape.lineTo(HW / 2 + ov, 0); shape.lineTo(0, rh); shape.closePath();
      const roofGeo = new T3.ExtrudeGeometry(shape, {{ depth: HD + 2 * ov, bevelEnabled: false }});
      const roof = new T3.Mesh(roofGeo, new T3.MeshStandardMaterial({{ color: 0x34373d, roughness: 0.55 }}));
      roof.castShadow = true; roof.position.set(0, 0, -(HD + 2 * ov) / 2);
      const roofPivot = new T3.Group(); roofPivot.add(roof); house.add(roofPivot);
      const fasc = new T3.LineSegments(new T3.EdgesGeometry(roofGeo), new T3.LineBasicMaterial({{ color: 0xe3b866, transparent: true, opacity: 0.8 }}));
      roof.add(fasc);
      // porch slab
      const porch = new T3.Mesh(new T3.BoxGeometry(HW, 0.25, 4 * S), new T3.MeshStandardMaterial({{ color: 0x9a9aa0, roughness: 0.9 }}));
      porch.position.set(0, 0.52, LD / 2 - 2 * S); porch.receiveShadow = true; lot.add(porch);

      const clamp = (v) => Math.min(1, Math.max(0, v));
      const eo = (v) => 1 - Math.pow(1 - clamp(v), 3);
      const eio = (v) => {{ v = clamp(v); return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; }};
      const dim1 = document.getElementById("{cid}-d1"), dim2 = document.getElementById("{cid}-d2");
      const numEl = document.getElementById("{cid}-n");
      const v = new T3.Vector3();
      function place(el, x, y, z, a) {{
        v.set(x, y, z).project(cam);
        const px = (v.x * 0.5 + 0.5) * CW, py = (-v.y * 0.5 + 0.5) * CH;
        el.style.transform = "translate(" + px.toFixed(1) + "px," + py.toFixed(1) + "px) translate(-50%,-50%)";
        el.style.opacity = a.toFixed(3);
      }}
      function render(t) {{
        t = Math.max(0, Math.min(DUR, t));
        const pLot = eo(t / 0.6), pWall = eo((t + 0.12) / 0.8), pRoof = eo((t - 0.55) / 0.6);
        lot.scale.set(0.6 + 0.4 * pLot, 1, 0.6 + 0.4 * pLot); plate.material.opacity = 1;
        bodyPivot.scale.y = Math.max(0.001, pWall); bodyPivot.visible = pWall > 0.01;
        roofPivot.position.set(0, 0.4 + HH * pWall + (1 - pRoof) * 14 * S, LD / 2 - HD / 2 - 4 * S);
        roofPivot.visible = pRoof > 0.001;
        roofPivot.rotation.z = (1 - pRoof) * 0.25;
        yard.material.color.setHex(0x3b4a35);
        // camera: slow dive + yaw sweep
        const k = eio(t / DUR);
        const yaw = (FULL ? 0.72 : 0.8) - (FULL ? 0.3 : 0.4) * k, pitch = 0.58 - 0.1 * k, dist = (FULL ? 158 : 74) - 14 * k;
        const tgt = new T3.Vector3(0, 2.5, 0);
        cam.position.set(tgt.x + dist * Math.cos(pitch) * Math.sin(yaw), tgt.y + dist * Math.sin(pitch), tgt.z + dist * Math.cos(pitch) * Math.cos(yaw));
        cam.lookAt(tgt);
        if (FULL) {{ cam.setViewOffset(CW, CH, 0, CH * {view_shift}, CW, CH); }}
        cam.updateProjectionMatrix();
        renderer.render(scene3, cam);
        const pd = clamp((t - 0.5) / 0.4);
        place(dim1, 0, 0.6, LD / 2 + 2.2, pd);
        place(dim2, LW / 2 + 2.2, 0.6, 0, clamp((t - 0.7) / 0.4));
        if (!FULL) {{
          const pn = eo((t - 0.2) / 1.6);
          numEl.textContent = Math.round(1600 * pn).toLocaleString("en-US");
        }} else {{ numEl.textContent = "1,600"; }}
      }}
      window.addEventListener("hf-seek", function (e) {{ render(e.detail.time - HOST); }});
      const proxy = {{ t: 0 }};
      tl.fromTo(proxy, {{ t: 0 }}, {{ t: DUR, duration: DUR, ease: "none", onUpdate: function () {{ render(proxy.t); }} }}, 0);
      tl.fromTo("#{cid}-head", {{ opacity: FULL ? 1 : 0, y: 24, rotationX: -30, transformPerspective: 1000 }}, {{ opacity: 1, y: 0, rotationX: 0, duration: .6, ease: "expo.out" }}, 0.05);
      tl.fromTo("#{cid}-lot", {{ opacity: 0, x: -20 }}, {{ opacity: 1, x: 0, duration: .45, ease: "power2.out" }}, 0.6);
      tl.to("#{cid}-box", {{ opacity: 0, duration: .3, ease: "power1.in" }}, DUR - 0.32);
      render(0);"""
    return scene(cid, body, css, script)
