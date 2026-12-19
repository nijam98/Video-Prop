"""Five hook posters (1080x1920 covers) as HTML, screenshot with Playwright."""
import os, base64, sys
sys.path.insert(0, os.path.dirname(__file__))
from gen import ICON

ROOT = "/tmp/claude-0/s/703554415033/scratchpad/poster"


def img(name):
    return "data:image/jpeg;base64," + base64.b64encode(open(f"{ROOT}/cand/{name}.jpg", "rb").read()).decode()


CSS = """
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,700;1,800&display=block');
* { margin:0; padding:0; box-sizing:border-box; }
html, body { width:1080px; height:1920px; overflow:hidden; background:#000; font-family:'Inter', sans-serif; color:#fff; }
.bg { position:absolute; inset:0; background-size:cover; background-position:center; }
.shade { position:absolute; inset:0;
  background: linear-gradient(180deg, rgba(0,0,0,.70) 0%, rgba(0,0,0,.35) 32%, rgba(0,0,0,.05) 55%, rgba(0,0,0,.35) 78%, rgba(0,0,0,.78) 100%),
              radial-gradient(130% 90% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,.45) 100%); }
.serif { font-family:'Playfair Display', serif; font-style:italic; font-weight:800; text-transform:none; color:#E9C27A; letter-spacing:-.01em; }
.glass { background: rgba(14,16,20,.62); backdrop-filter: blur(18px); border:1.5px solid rgba(255,255,255,.18); box-shadow:0 20px 60px rgba(0,0,0,.4); }
.kick { position:absolute; left:110px; top:300px; display:inline-flex; align-items:center; gap:14px; padding:12px 26px 12px 18px; border-radius:999px;
        font:800 30px 'Inter'; letter-spacing:.14em; text-transform:uppercase; }
.kick i { width:14px; height:14px; border-radius:50%; background:#E9C27A; box-shadow:0 0 18px #E9C27A; }
.hl { position:absolute; left:104px; top:380px; font:900 150px/.9 'Inter'; letter-spacing:-.045em; text-transform:uppercase;
      text-shadow:0 8px 40px rgba(0,0,0,.5); }
.hl .serif { font-size:168px; text-shadow:0 4px 8px rgba(0,0,0,.5), 0 10px 40px rgba(0,0,0,.55); }
.ul { display:block; height:22px; margin-top:-6px; }
.ul path { fill:none; stroke:#E9C27A; stroke-width:8; stroke-linecap:round; }
.ic svg { width:100%; height:100%; fill:none; stroke:currentColor; stroke-width:2.2; stroke-linecap:round; stroke-linejoin:round; }
.pin { position:absolute; left:110px; top:1176px; display:flex; align-items:center; gap:12px; padding:14px 24px 14px 16px; border-radius:999px; font:700 30px 'Inter'; }
.pin .ic { width:34px; height:34px; color:#E9C27A; display:block; }
.chip { display:inline-flex; align-items:center; gap:14px; padding:14px 28px 14px 14px; border-radius:999px; font:800 36px 'Inter'; }
.chip .ib { width:56px; height:56px; border-radius:50%; background:#E9C27A; color:#111; display:grid; place-items:center; }
.chip .ib .ic { width:30px; height:30px; display:block; }
.chip.teal .ib { background:#4FD1C1; }
.chip b { color:#E9C27A; }
"""


def page(bg, body, pos="center"):
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head>
<body><div class="bg" style="background-image:url('{img(bg)}'); background-position:{pos}"></div><div class="shade"></div>{body}</body></html>"""


UL = '<svg class="ul" viewBox="0 0 300 22" preserveAspectRatio="none"><path d="M4 15 C 80 5, 200 5, 296 12"/></svg>'


def chip(icon, html, tone=""):
    return f'<div class="chip glass {tone}"><span class="ib"><span class="ic">{ICON[icon]}</span></span><span>{html}</span></div>'


PIN = f'<div class="pin glass"><span class="ic">{ICON["pin"]}</span>Taman Ulu Melaka Indah, Langkawi</div>'

P = {}

P["v1_rare"] = page("v1_13.0", f"""
<div class="kick glass"><i></i>Langkawi • Dual key</div>
<div class="hl">Rumah ni<br>paling<br><span class="serif" style="display:inline-block">rare{UL}</span></div>
<div style="position:absolute; left:110px; top:960px; display:flex; gap:16px;">
  {chip('door', '<b>2 pintu</b>, 2 unit')}
</div>
<div style="position:absolute; left:110px; top:1056px;">{chip('spark', 'Tak pernah ada lagi', 'teal')}</div>
{PIN}""")

P["v2_500k"] = page("v1_2.6", f"""
<div class="kick glass"><i></i>Langkawi • Investment</div>
<div class="hl" style="top:390px;">Bawah<br><span style="color:#E9C27A">RM500K</span><span style="font-size:120px">?</span></div>
<div style="position:absolute; left:640px; top:330px; padding:12px 24px; border:6px solid #4FD1C1; border-radius:16px; color:#4FD1C1;
     font:900 44px 'Inter'; letter-spacing:.12em; transform:rotate(-8deg); background:rgba(10,12,16,.6);">FREEHOLD</div>
<div style="position:absolute; left:110px; top:700px; font:700 44px/1.25 'Inter'; text-shadow:0 4px 20px rgba(0,0,0,.6);">
  Teres 2 tingkat <span class="serif" style="font-size:50px">dual key</span><br>sesuai sewa atas + bawah</div>
<div style="position:absolute; left:110px; top:1060px;">{chip('key', '1 rumah, <b>2 unit sewa</b>')}</div>
{PIN}""", pos="40% center")

P["v3_bawah"] = page("v1_28.9", f"""
<div class="kick glass"><i></i>Tour • Tingkat bawah</div>
<div class="hl" style="top:390px; font-size:170px;">5 bilik<br>3 <span class="serif" style="font-size:186px; display:inline-block">tandas{UL}</span></div>
<div style="position:absolute; left:110px; top:780px; font:700 44px/1.25 'Inter'; text-shadow:0 4px 20px rgba(0,0,0,.6);">Teres 2 tingkat • Langkawi</div>
<div style="position:absolute; left:110px; top:1060px; display:flex; gap:14px;">{chip('sofa', 'Ruang tamu')}{chip('pot', 'Dapur', 'teal')}</div>
{PIN}""")

P["v4_atas"] = page("v2_17.3", f"""
<div class="kick glass"><i></i>Dual key • Tingkat atas</div>
<div class="hl" style="top:390px; font-size:122px;">Rumah atas<br>ada ruang tamu<br><span class="serif" style="font-size:150px; display:inline-block">sendiri{UL}</span></div>
<div style="position:absolute; left:110px; top:900px; display:flex; flex-direction:column; gap:16px; align-items:flex-start;">
  {chip('bed', '<b>3 bilik</b> • 2 tandas')}{chip('sun', 'Balkoni <b>end lot</b>', 'teal')}</div>
{PIN}""")

P["v5_fakta"] = page("v2_13.2", f"""
<div class="kick glass"><i></i>Langkawi • Fakta pantas</div>
<div class="hl" style="top:390px;">Nak cari<br><span class="serif" style="display:inline-block">mana?{UL}</span></div>
<div class="glass" style="position:absolute; left:110px; top:720px; width:700px; padding:26px 28px 18px; border-radius:30px;">
  {''.join(f'<div style="display:flex; align-items:center; gap:16px; margin-bottom:12px; padding:10px 14px; border-radius:16px; background:rgba(255,255,255,.07); font:800 40px Inter;"><span style="width:54px;height:54px;border-radius:50%;background:#4FD1C1;color:#111;display:grid;place-items:center"><span class="ic" style="width:30px;height:30px;display:block">{ICON["check"]}</span></span>{t}</div>' for t in ['CCC dah dapat', 'Freehold', 'Bumi Lot', 'Teres &amp; Semi-D available'])}
</div>
{PIN}""")

os.makedirs(f"{ROOT}/html", exist_ok=True)
for k, v in P.items():
    open(f"{ROOT}/html/{k}.html", "w").write(v)
print("ok")
