"""Cover / thumbnail posters (1080x1920 PNG), one per variant, highlighting the area.

    python3 build/posters.py         -> posters/<variant>/index.html (HyperFrames still)
then: cd posters/<variant> && npx hyperframes snapshot --at 0.5 --no-end

Words stay inside the TikTok/Reels safe band (x 120-888, y 288-1248) and the key
lines sit in the centre 3:4 area the profile grid shows.
"""
import json, os, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from data import ESTATE, AREA, CCC_LABEL  # noqa: E402
from scenes import icon, rich  # noqa: E402

ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, "posters")

POSTERS = {
    "v1-progress": dict(hero="hero_0.6.jpg", kicker="PROGRES TERKINI", head="Dah *70%*<br>siap!",
                        chips=[f"CCC {CCC_LABEL}", "Depan jalan utama"]),
    "v2-loan": dict(hero="hero_101.jpg", kicker="BERNIAGA SENDIRI?", head="Pun *layak*<br>beli rumah",
                    chips=["SSM + penyata 6 bulan", "LPPSA & loan bank"]),
    "v3-tour": dict(hero="hero_69.6.jpg", kicker="HOUSE TOUR", head="Teres<br>*3 bilik*",
                    chips=["2 tandas", "Master bedroom luas", "Fully tiled"]),
    "v4-lokasi": dict(hero="hero_80.6.jpg", kicker="LOKASI STRATEGIK", head="Depan<br>*jalan utama*",
                      chips=["Dekat Kepala Batas", "Hospital Sultanah Bahiyah"]),
}


def page(p):
    chips = "".join(f'<div class="chip">{icon("check", 34)}<span>{c}</span></div>' for c in p["chips"])
    # extruded gold slab: stacked shadows give it real thickness under the 3D tilt
    depth = ", ".join(f"0 {i}px 0 #b8862a" for i in range(1, 13)) + ", 0 30px 40px rgba(0,0,0,.55)"
    return f"""<!doctype html>
<html lang="ms" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ width: 1080px; height: 1920px; overflow: hidden; background: #0b0c0f; }}
      #root {{ position: relative; width: 1080px; height: 1920px; overflow: hidden; font-family: Inter, sans-serif; }}
      #root em {{ font-style: normal; color: #F2C14E; }}
      #hero {{ position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; object-fit: cover; }}
      #shade {{ position: absolute; inset: 0;
        background: linear-gradient(180deg, rgba(6,7,10,.70) 0px, rgba(6,7,10,.50) 640px, rgba(6,7,10,.12) 820px,
                                    rgba(6,7,10,.25) 960px, rgba(6,7,10,.66) 1200px, rgba(6,7,10,.80) 1920px); }}
      #kick {{ position: absolute; left: 120px; top: 330px; display: inline-flex; align-items: center; gap: 14px;
        font: 900 30px/1 Inter; letter-spacing: .22em; color: #fff; }}
      #kick i {{ width: 46px; height: 4px; background: #F2C14E; display: block; }}
      #head {{ position: absolute; left: 124px; top: 392px; width: 772px; font: 900 118px/1.0 Inter; letter-spacing: -.035em;
        color: #fff; text-shadow: 0 6px 30px rgba(0,0,0,.45); }}
      #stage {{ position: absolute; left: 120px; top: 720px; width: 768px; perspective: 1300px; }}
      #slab {{ display: inline-flex; align-items: center; gap: 18px; padding: 28px 38px 28px 26px; border-radius: 28px;
        background: linear-gradient(160deg, #FFD978, #F2C14E 55%, #E2A93A); color: #15171c;
        transform: rotateX(16deg) rotateY(-14deg) rotateZ(-3deg); transform-origin: 0 50%;
        box-shadow: {depth}; }}
      #slab .t {{ white-space: nowrap; }}
      #slab .a {{ display: block; font: 900 80px/0.95 Inter; letter-spacing: -.03em; }}
      #slab .b {{ display: block; font: 900 36px/1 Inter; letter-spacing: .34em; margin-top: 10px; }}
      #slab svg path {{ stroke: #15171c; }}
      #estate {{ position: absolute; left: 124px; top: 968px; font: 900 56px/1.1 Inter; color: #fff; letter-spacing: -.02em;
        text-shadow: 0 4px 22px rgba(0,0,0,.55); }}
      #chips {{ position: absolute; left: 120px; top: 1070px; width: 768px; display: flex; flex-wrap: wrap; gap: 14px; }}
      .chip {{ display: inline-flex; align-items: center; gap: 10px; padding: 14px 22px 14px 16px; border-radius: 18px;
        background: rgba(14,16,20,.82); border: 1px solid rgba(255,255,255,.18); font: 700 32px/1 Inter; color: #fff; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="1" data-width="1080" data-height="1920">
      <img id="hero" class="clip" data-start="0" data-duration="1" src="assets/{p['hero']}" alt="" />
      <div id="shade"></div>
      <div id="kick"><i></i>{p['kicker']}</div>
      <div id="head">{rich(p['head'])}</div>
      <div id="stage"><div id="slab">{icon('pin', 64)}<span class="t"><span class="a">{AREA.split(',')[0].strip().upper()}</span><span class="b">{AREA.split(',')[1].strip().upper()}</span></span></div></div>
      <div id="estate">{ESTATE}</div>
      <div id="chips">{chips}</div>
    </div>
    <script>
      const tl = gsap.timeline({{ paused: true }});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
"""


if __name__ == "__main__":
    for name, p in POSTERS.items():
        d = os.path.join(OUT, name)
        if os.path.exists(d):
            shutil.rmtree(d)
        os.makedirs(os.path.join(d, "assets"))
        shutil.copy(os.path.join(ROOT, "assets", "stills", p["hero"]), os.path.join(d, "assets", p["hero"]))
        open(os.path.join(d, "index.html"), "w").write(page(p))
        shutil.copy(os.path.join(ROOT, "hyperframes.json"), d)
        json.dump({"id": f"poster-{name}", "name": f"Poster {name}"}, open(os.path.join(d, "meta.json"), "w"))
        print(d)
