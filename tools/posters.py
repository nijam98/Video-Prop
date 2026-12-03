"""4 hook posters (1080x1920) as one HyperFrames project; poster N shows at second N-1."""
import os
P = [
    dict(bg="p1.jpg", pos="50% 50%", k="Part 1 · Tingkat Bawah",
         h="Bungalow<br><em>Eksklusif</em>", s="Tinggal 2 unit sahaja",
         pts=["Porch luas · smart key", "Dapur konsep minimalis", "Bilik tetamu + bilik air"], tag="Tonton sampai habis"),
    dict(bg="p2.jpg", pos="50% 60%", k="Part 2 · Tingkat Atas",
         h="Atas Ni<br><em>Full SPC</em>", s="Ruang keluarga kedua",
         pts=["Lantai SPC penuh", "Sudah 3 bilik air", "Tangga kaca moden"], tag="Jom naik atas"),
    dict(bg="p3b.jpg", pos="50% 45%", k="Part 3 · Bilik Tidur",
         h="Bangun Pagi,<br><em>View Bukit</em>", s="Tinggal 2 unit sahaja",
         pts=["Setiap bilik ada bilik air", "Full tile hingga siling", "Pemandangan menawan"], tag="Tengok view dia"),
    dict(bg="p4.jpg", pos="50% 50%", k="Part 4 · Master Bedroom",
         h="Tinggal<br><em>2 Unit</em> Je!", s="The Ridge Garden · Bukit Banyan",
         pts=["Master bedroom + balkoni", "Menghadap taman permainan", "Muat katil super king"], tag="Isi link di bio"),
]
CHECK = '<svg viewBox="0 0 24 24" width="34" height="34"><circle cx="12" cy="12" r="11" fill="none" stroke="#d4b26a" stroke-width="1.6"/><path d="M7 12.4l3.2 3.1L17.2 8.6" fill="none" stroke="#d4b26a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'

def card(i, p):
    pts = "".join(f'<li>{CHECK}<span>{t}</span></li>' for t in p["pts"])
    return f'''<div class="poster clip" id="p{i}" data-start="{i}" data-duration="1" data-track-index="0">
  <div class="pbg" style="background-image:url(assets/posters/{p["bg"]});background-position:{p["pos"]}"></div>
  <div class="pshade"></div>
  <div class="pbrand">THE RIDGE GARDEN · BUKIT BANYAN</div>
  <div class="pbody">
    <div class="pk">{p["k"]}</div>
    <div class="ph">{p["h"]}</div>
    <div class="prule"></div>
    <div class="pfh">FREEHOLD<i></i>BUMI LOT</div>
    <div class="ps">{p["s"]}</div>
    <ul class="ppts">{pts}</ul>
    <div class="ptag">{p["tag"]} <span>&rarr;</span></div>
  </div>
</div>'''

doc = f'''<!doctype html>
<html lang="ms" data-resolution="portrait">
<head>
<meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>
  * {{ margin:0; padding:0; box-sizing:border-box; }}
  html, body {{ width:1080px; height:1920px; overflow:hidden; background:#000; }}
  #root {{ position:relative; width:1080px; height:1920px; overflow:hidden; background:#000; }}
  .poster {{ position:absolute; left:0; top:0; width:1080px; height:1920px; overflow:hidden; }}
  .pbg {{ position:absolute; inset:0; background-size:cover; }}
  .pshade {{ position:absolute; inset:0;
    background: linear-gradient(180deg, rgba(8,8,10,.86) 0%, rgba(8,8,10,.72) 26%, rgba(8,8,10,.32) 50%, rgba(8,8,10,.08) 66%, rgba(8,8,10,.55) 86%, rgba(8,8,10,.85) 100%); }}
  .pbrand {{ position:absolute; left:0; top:200px; width:1080px; text-align:center; font:600 24px/1 "Montserrat",sans-serif; letter-spacing:.32em; color:rgba(255,255,255,.75); }}
  .pbody {{ position:absolute; left:120px; top:300px; width:768px; text-align:center; }}
  .pk {{ display:inline-block; padding:12px 24px; border:1.5px solid #d4b26a; border-radius:999px; font:600 26px/1 "Montserrat",sans-serif; letter-spacing:.2em; text-transform:uppercase; color:#d4b26a; }}
  .ph {{ margin-top:34px; font:700 128px/1.0 "Playfair Display",serif; font-variant-numeric: lining-nums; color:#fff; text-shadow:0 8px 40px rgba(0,0,0,.45); }}
  .ph em {{ font-style:italic; color:#f1d38f; }}
  .prule {{ margin:34px auto 0; width:200px; height:2px; background:#d4b26a; }}
  .pfh {{ margin:30px auto 0; display:flex; align-items:center; justify-content:center; gap:20px; width:740px; padding:24px 0 22px; border:2.5px solid #d4b26a; border-radius:20px; background:rgba(10,10,12,.66); font:800 48px/1 "Montserrat",sans-serif; letter-spacing:.06em; color:#f6dfa6; white-space:nowrap; }}
  .pfh i {{ width:14px; height:14px; border-radius:50%; background:#d4b26a; display:block; }}
  .ps {{ margin-top:24px; font:500 38px/1.3 "Montserrat",sans-serif; color:rgba(255,255,255,.92); }}
  .ppts {{ list-style:none; margin:36px auto 0; width:700px; padding:26px 34px; border-radius:22px; text-align:left;
    background:rgba(12,12,15,.55); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); border:1px solid rgba(212,178,106,.35); }}
  .ppts li {{ display:flex; align-items:center; gap:18px; padding:12px 0; font:600 34px/1.2 "Montserrat",sans-serif; color:#fff; }}
  .ppts li svg {{ flex:none; }}
  .ptag {{ display:inline-block; margin-top:40px; padding:20px 38px; border-radius:999px; background:#d4b26a; font:700 38px/1 "Montserrat",sans-serif; color:#16130c; }}
</style>
</head>
<body>
<div id="root" data-composition-id="posters" data-start="0" data-duration="4" data-width="1080" data-height="1920">
{chr(10).join(card(i, p) for i, p in enumerate(P))}
</div>
<script>
  const tl = gsap.timeline({{ paused: true }});
  tl.set({{}}, {{}}, 4);
  window.__timelines = window.__timelines || {{}};
  window.__timelines["posters"] = tl;
</script>
</body>
</html>
'''
os.makedirs("hf/posters", exist_ok=True)
open("hf/posters/index.html", "w").write(doc)
print("ok")
