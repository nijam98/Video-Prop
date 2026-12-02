#!/usr/bin/env python3
"""Hook posters (1080x1920 covers) as HyperFrames compositions.
Render each with: hyperframes snapshot --at 1.9 --no-end  (see tools/render_posters.sh)"""
import os, shutil, subprocess
import components as C

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MASTER = os.environ.get("MASTER", "")

POSTERS = [
    dict(slug="p1-owner-tak-pernah-duduk", bg=15.4, bg_scale=1.1,
         hook=dict(kicker="Dijual · Taman Jelutong", lines=["Owner beli,", "tak pernah", "duduk."], accent_line=2, sub="Rumah kira koyak plastik."),
         chips=[("bed", "4 bilik"), ("bath", "2 toilet"), ("area", "1,600 sqft")], chips_top=1000),
    dict(slug="p2-plastik-belum-buang", bg=33.2, bg_scale=1.45,
         hook=dict(kicker="Rumah dijual", lines=["Plastik pun", "belum", "buang."], accent_line=1, sub="Owner tak pernah duduk."),
         chips=[("check", "Macam baru"), ("brush", "Sedia ID sendiri"), ("area", "1,600 sqft")], chips_top=1000),
    dict(slug="p3-1600-sqft", bg=43.0,
         hook=dict(kicker="Rumah dijual · Taman Jelutong", lines=["Rumah", "4 bilik,", "1,600 sqft."], accent_line=2, sub="Kosong, bersih, boleh terus masuk."),
         chips=[("ruler", "Lot 23' × 70'"), ("leaf", "Tanah lebih ± 5 kaki"), ("bank", "LPPSA · Bank · SJKP")], chips_top=1000),
    dict(slug="p4-boleh-lppsa-sjkp", bg=2.0,
         hook=dict(kicker="Rumah dijual · Taman Jelutong", lines=["LPPSA.", "Loan bank.", "SJKP."], accent_line=2, sub="Semua pun boleh."),
         chips=[("pin", "Fasa 2, Taman Jelutong"), ("area", "1,600 sqft"), ("bed", "4 bilik · 2 toilet")], chips_top=1000),
]


def chips_html(chips, top):
    items = "".join(f'<div class="chip">{C.icon(ic, 34)}<span>{C.esc(t)}</span></div>' for ic, t in chips)
    return f'<div id="chips" style="top:{top}px">{items}</div>'


def build(p):
    d = os.path.join(ROOT, "posters", p["slug"])
    os.makedirs(os.path.join(d, "compositions"), exist_ok=True)
    os.makedirs(os.path.join(d, "assets", "lib"), exist_ok=True)
    for f in os.listdir(os.path.join(ROOT, "shared", "lib")):
        shutil.copy(os.path.join(ROOT, "shared", "lib", f), os.path.join(d, "assets", "lib", f))
    hosts = []
    if p["bg"] is not None and MASTER:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(p["bg"]), "-i", MASTER, "-frames:v", "1", "-q:v", "2",
                        os.path.join(d, "assets", "bg.jpg")], check=True)
    if "hook" in p:
        open(os.path.join(d, "compositions", "hook.html"), "w").write(C.hook("hook", 10, **p["hook"]))
        hosts.append("hook")
    if "house" in p:
        open(os.path.join(d, "compositions", "house3d1.html"), "w").write(C.house3d("house3d1", 4.0, 0.0, **p["house"]))
        hosts.append("house3d1")
    bg = ('<img id="bg" class="clip" src="assets/bg.jpg" data-start="0" data-duration="2" data-track-index="0" '
          'style="position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover;transform:scale(%s);transform-origin:50%% 0%%" />' % p.get("bg_scale", 1.0)) if p["bg"] is not None else ""
    host_html = "\n".join(
        f'      <div id="{h}" data-composition-id="{h}" data-composition-src="compositions/{h}.html" data-start="0" data-duration="2" '
        f'data-track-index="{i+1}" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index:{10+i}"></div>'
        for i, h in enumerate(hosts))
    three = '    <script src="assets/lib/three.iife.js"></script>\n' if "house" in p else ""
    html = f"""<!doctype html>
<html lang="ms">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>Poster {p['slug']}</title>
    <script src="assets/lib/gsap.min.js"></script>
{three}    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ width: 1080px; height: 1920px; overflow: hidden; background: #0b0c0e; }}
      #root {{ position: relative; width: 1080px; height: 1920px; overflow: hidden; }}
      #shade {{ position:absolute; inset:0; background: linear-gradient(180deg, rgba(6,7,9,.35) 0%, rgba(6,7,9,0) 55%, rgba(6,7,9,.12) 100%); }}
      #chips {{ position:absolute; left:120px; width:660px; display:flex; flex-wrap:wrap; gap:16px; z-index:30; }}
      #chips .chip {{ display:inline-flex; align-items:center; gap:14px; padding:16px 24px; border-radius:16px;
        font:800 34px Montserrat; color:#fff; {C.GLASS} }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="2" data-width="1080" data-height="1920">
      {bg}
      <div id="shade"></div>
{host_html}
      {chips_html(p['chips'], p['chips_top'])}
    </div>
    <script>
      const tl = gsap.timeline({{ paused: true }});
      tl.fromTo("#chips", {{ opacity: 0, y: 20 }}, {{ opacity: 1, y: 0, duration: .5, ease: "power2.out" }}, .2);
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
"""
    open(os.path.join(d, "index.html"), "w").write(html)
    open(os.path.join(d, "hyperframes.json"), "w").write('{\n  "name": "%s",\n  "skill": "hyperframes"\n}\n' % p["slug"])
    print("poster", p["slug"])


if __name__ == "__main__":
    for p in POSTERS:
        build(p)
