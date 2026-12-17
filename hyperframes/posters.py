"""Hook posters (1080x1920 covers) as HyperFrames still compositions.

usage: python posters.py <out_dir>   (expects <out_dir>/<slug>/assets/still.jpg)
"""
import os, sys, html
POSTERS = {
 "v1-ruang-bawah":   dict(still=("A", 0.55), kicker="KERJA DI", big=["KULIM &", "PENANG?"],
                          sub="Teres 2 tingkat, mampu milik", chips=["4 BILIK", "3 BILIK AIR", "TYPE A2"]),
 "v2-laman-belakang": dict(still=("A", 26.9), kicker="RUMAH BERLAMAN, DEKAT", big=["KULIM &", "PENANG"],
                          sub="Sliding door terus ke laman belakang", chips=["LAMAN SENDIRI", "2 TINGKAT", "MAMPU MILIK"]),
 "v3-master-bedroom": dict(still=("B", 12.6), kicker="PILIHAN WARGA KERJA", big=["KULIM /", "PENANG"],
                          sub="Master bedroom luas, bilik air fully tiled", chips=["MASTER BEDROOM", "FULLY TILED", "TYPE A2"]),
 "v4-bilik-anak":    dict(still=("A", 49.6), kicker="RUMAH KELUARGA DI", big=["KULIM &", "PENANG"],
                          sub="4 bilik, selesa untuk anak-anak", chips=["4 BILIK", "3 BILIK AIR", "2 TINGKAT"]),
 "v5-6-lot-bumi":    dict(still=("A", 31.0), kicker="KERJA DI KULIM & PENANG?", big=["HANYA", "6 LOT BUMI"],
                          sub="Semua boleh beli. Unit pun tak banyak dah.", chips=["6 LOT BUMI", "SEMUA BOLEH BELI", "UNIT TERHAD"]),
}
e = lambda s: html.escape(s, quote=True)

def page(p):
    big = "".join(f'<div class="bl">{e(l)}</div>' for l in p["big"])
    chips = "".join(f'<span class="chip">{e(c)}</span>' for c in p["chips"])
    return f'''<!doctype html>
<html lang="ms"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" />
<style>
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:1080px;height:1920px;overflow:hidden;background:#000}}
#root{{position:absolute;inset:0;font-family:"Inter",sans-serif;color:#fff}}
#bg{{position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover}}
.shade{{position:absolute;inset:0;background:
  linear-gradient(180deg,rgba(8,9,12,.78) 0%,rgba(8,9,12,.62) 30%,rgba(8,9,12,.08) 52%,rgba(8,9,12,0) 60%,rgba(8,9,12,.25) 72%,rgba(8,9,12,.75) 100%)}}
.brand{{position:absolute;top:300px;left:120px;width:768px;display:flex;align-items:center;gap:16px;
  font:800 28px/1 "Montserrat";letter-spacing:.1em}}
.brand i{{flex:0 0 46px;height:3px;background:#E9C57E;border-radius:3px}}
.brand span{{color:#E9C57E}}
.kicker{{position:absolute;top:380px;left:120px;width:768px;font:800 34px/1.15 "Montserrat";letter-spacing:.14em;color:rgba(255,255,255,.92)}}
.big{{position:absolute;top:440px;left:112px;width:780px}}
.bl{{font:900 128px/0.98 "Montserrat";letter-spacing:-.02em;
  background:linear-gradient(100deg,#E2B866 0%,#F7E3B5 48%,#E2B866 100%);-webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 6px 22px rgba(0,0,0,.35))}}
.rule{{position:absolute;top:720px;left:120px;width:140px;height:6px;border-radius:6px;background:#fff}}
.sub{{position:absolute;top:752px;left:120px;width:760px;hyphens:manual;font:700 42px/1.22 "Inter";text-shadow:0 2px 14px rgba(0,0,0,.45)}}
.chips{{position:absolute;top:1080px;left:120px;width:768px;display:flex;flex-wrap:nowrap;gap:10px}}
.chip{{font:800 23px/1 "Inter";letter-spacing:.08em;white-space:nowrap;padding:15px 17px;border-radius:999px;
  background:rgba(14,16,20,.62);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.22)}}
.cta{{position:absolute;top:1160px;left:120px;width:660px;display:flex;align-items:center;gap:18px;
  background:#2F6BFF;border-radius:20px;padding:20px 26px;font:900 30px/1.1 "Montserrat";letter-spacing:.02em;
  box-shadow:0 14px 40px rgba(47,107,255,.45)}}
.cta small{{display:block;font:700 22px/1.2 "Inter";letter-spacing:.06em;opacity:.92;margin-top:4px}}
.cta .ar{{margin-left:auto;font:900 40px/1 "Inter"}}
</style></head><body>
<div id="root" data-composition-id="poster" data-start="0" data-duration="1" data-width="1080" data-height="1920" data-no-timeline>
  <img id="bg" src="assets/still.jpg" alt="" />
  <div class="shade"></div>
  <div class="brand"><i></i>AYRA <span>@</span> YARRA PARK</div>
  <div class="kicker">{e(p["kicker"])}</div>
  <div class="big">{big}</div>
  <div class="rule"></div>
  <div class="sub">{e(p["sub"])}</div>
  <div class="chips">{chips}</div>
  <div class="cta"><div>ISI BORANG BIRU<small>atau tekan link di bio</small></div><div class="ar">&#8599;</div></div>
</div>
</body></html>
'''

if __name__ == "__main__":
    out = sys.argv[1]
    for slug, p in POSTERS.items():
        d = os.path.join(out, slug); os.makedirs(os.path.join(d, "assets"), exist_ok=True)
        open(os.path.join(d, "index.html"), "w").write(page(p))
        print(slug, *p["still"])
