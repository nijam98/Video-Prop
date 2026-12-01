#!/usr/bin/env python3
"""Generate one cover/thumbnail poster per footage as a still HyperFrames composition.

  python3 tools/posters.py          # writes posters/<footage>/index.html (+ assets)
  then, in each folder:  npx hyperframes snapshot --at 0 --no-end
Text stays inside y 290–760 and x 120–888: clear of the TikTok/IG UI and of the 3:4 grid crop.
"""
import shutil, subprocess, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from build import svg, words  # noqa: E402  (shared icons + highlight markup)

ROOT = Path(__file__).resolve().parent.parent
LOCATION = "Taman Seri Pagi Fasa 2, Alor Setar"

POSTERS = {
    "footage-1-rare": dict(frame=78.9, kicker="Jarang jumpa", title="Semi-D paling|<hl>RARE</hl>",
                           sub="Ada ruang teras belakang", chips=["4 Bilik", "2 Tandas"]),
    "footage-2-loteng": dict(frame=53.2, kicker="Semi-D", title="4 bilik jadi|<hl>5 BILIK</hl>",
                             sub="Bila buat loteng", chips=["Siling tinggi", "2 Tandas"]),
    "footage-3-lokasi": dict(frame=6.8, kicker="Rumah Semi-D", title="4 Bilik|<hl>2 Tandas</hl>",
                             sub="Dekat Alor Setar Mall", house=True, chips=["Auto gate", "Bukaan luas"]),
    "footage-4-loan": dict(frame=88.3, kicker="Semi-D · Pembiayaan", title="Loan LPPSA|& Bank <hl>boleh</hl>",
                           sub="Peniaga pun boleh mohon", chips=["4 Bilik", "2 Tandas"]),
}

CSS = """
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#000}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:Montserrat,Inter,sans-serif}
#bg{position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover}
#shade{position:absolute;left:0;right:0;top:0;height:1000px;background:linear-gradient(180deg,rgba(6,7,10,.40) 0%,rgba(6,7,10,.18) 50%,rgba(6,7,10,0) 100%)}
.stage{position:absolute;left:120px;width:768px;top:300px;perspective:1600px;display:flex;flex-direction:column;align-items:flex-start;gap:22px}
.loc{display:inline-flex;align-items:center;gap:14px;padding:14px 26px 14px 14px;border-radius:999px;
  background:linear-gradient(145deg,#ffd885,#e0a12e);color:#15161b;font-weight:800;font-size:36px;letter-spacing:-.005em;
  box-shadow:0 18px 34px rgba(0,0,0,.45),inset 0 2px 0 rgba(255,255,255,.5);transform:rotateY(-10deg) rotateX(6deg)}
.loc .pi{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:#15161b}
.slab{position:relative;transform-style:preserve-3d;transform:rotateY(-11deg) rotateX(7deg)}
.face{position:relative;padding:26px 36px 28px;border-radius:30px;background:linear-gradient(140deg,rgba(30,32,40,.93),rgba(12,13,18,.9));
  border:1.5px solid rgba(255,255,255,.18);box-shadow:0 46px 80px -26px rgba(0,0,0,.75),inset 0 1px 0 rgba(255,255,255,.16);display:flex;gap:26px;align-items:center}
.edge{position:absolute;left:22px;right:22px;bottom:-14px;height:18px;border-radius:0 0 22px 22px;background:linear-gradient(180deg,#c08c2c,#5a3f0f);box-shadow:0 20px 30px rgba(0,0,0,.45)}
.kicker{font-weight:800;font-size:32px;letter-spacing:.16em;text-transform:uppercase;color:#f4b942;margin-bottom:8px}
.title{font-weight:800;font-size:80px;line-height:1.0;letter-spacing:-.02em;color:#fff}
.sub{font-weight:700;font-size:38px;color:rgba(255,255,255,.88);margin-top:14px}
.hl{color:#f4b942}.w{display:inline-block}
.chips{display:flex;gap:14px;margin-top:4px;transform:rotateY(-10deg) rotateX(6deg)}
.chip{display:inline-flex;align-items:center;gap:12px;padding:12px 22px 12px 14px;border-radius:16px;background:rgba(14,15,20,.82);
  border:1.5px solid rgba(255,255,255,.2);font-weight:800;font-size:34px;color:#fff;box-shadow:0 14px 26px rgba(0,0,0,.4)}
.chip .ci{width:42px;height:42px;border-radius:11px;display:grid;place-items:center;background:linear-gradient(145deg,#ffd885,#dc9b25)}
.flipt{width:150px;height:184px;flex:none;border-radius:26px;display:grid;place-items:center;font-weight:800;font-size:132px;color:#15161b;
  background:linear-gradient(150deg,#ffd885,#dc9b25);box-shadow:0 22px 36px rgba(0,0,0,.5),inset 0 3px 0 rgba(255,255,255,.5);transform:translateZ(40px)}
canvas{display:block;flex:none;transform:translateZ(30px)}
"""


def html(name, p):
    head_extra = ""
    visual = ""
    if p.get("flip"):
        visual = f'<div class="flipt">{p["flip"]}</div>'
    if p.get("house"):
        visual = '<canvas id="cv" data-w="230" data-h="200" style="width:230px;height:200px"></canvas>'
        head_extra = '<script src="assets/lib/three.min.js"></script><script src="assets/lib/hf3d.js"></script>'
    title = "<br>".join(words(part) for part in p["title"].split("|"))
    if p.get("flip"):
        title += ' <span class="w hl">BILIK</span>'
    chips = "".join(f'<div class="chip"><span class="ci">{svg("check", 26)}</span>{c}</div>' for c in p["chips"])
    script = ('<script>HF3D.house(document.getElementById("cv"))(2.2);</script>' if p.get("house") else "")
    return f"""<!doctype html>
<html lang="ms">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>{name} poster</title>
    {head_extra}
    <style>{CSS}</style>
  </head>
  <body>
    <div id="root" data-composition-id="poster" data-width="1080" data-height="1920" data-no-timeline>
      <img id="bg" src="assets/bg.jpg" alt="" />
      <div id="shade"></div>
      <div class="stage">
        <div class="loc"><span class="pi">{svg("map", 30, "#f4b942")}</span>{LOCATION}</div>
        <div class="slab">
          <div class="face">{visual}
            <div><div class="kicker">{p["kicker"]}</div><div class="title">{title}</div><div class="sub">{p["sub"]}</div></div>
          </div>
          <div class="edge"></div>
        </div>
      </div>
    </div>
    {script}
  </body>
</html>
"""


for name, p in POSTERS.items():
    d = ROOT / "posters" / name
    (d / "assets" / "lib").mkdir(parents=True, exist_ok=True)
    for f in ("three.min.js", "hf3d.js"):
        shutil.copy(ROOT / "shared" / "lib" / f, d / "assets" / "lib" / f)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(p["frame"]), "-i", str(ROOT / "media" / "source.mp4"),
                    "-frames:v", "1", "-q:v", "2", str(d / "assets" / "bg.jpg")], check=True)
    (d / "index.html").write_text(html(name, p))
    print("poster", name)
