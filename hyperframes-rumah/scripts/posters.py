"""Hook posters (TikTok/IG cover, 1080x1920). Key content kept inside the 3:4 profile-grid crop (y 240-1680)."""
import html, os, sys
sys.path.insert(0, os.path.dirname(__file__))
import gen

PROJ = "/home/user/Video-Prop/hyperframes-rumah/posters"
P = {
 1: {"bg": 1, "eyebrow": "RUMAH TERES DIJUAL", "lines": ["BULANAN", "RM1,100", "JE?"], "gold": 1,
     "sub": "Taman Samudera · dekat Ujana Peremba & Billion", "badge": ("HARGA", "RM225K"), "chips": ["3 Bilik", "1+1 Tandas", "Full Loan"]},
 2: {"bg": 2, "eyebrow": "PELUANG JARANG ADA", "lines": ["HARGA", "BAWAH", "MARKET VALUE"], "gold": 2,
     "sub": "Taman Samudera · dekat Ujana Peremba & Billion", "badge": ("HARGA", "RM225K"), "chips": ["3 Bilik", "1+1 Tandas", "Strategik"]},
 3: {"bg": 3, "eyebrow": "RUMAH TERES LOW COST", "lines": ["BOLEH", "FULL LOAN", "TAK ADA MASALAH"], "gold": 1,
     "sub": "Taman Samudera · dekat Ujana Peremba & Billion", "badge": ("HARGA", "RM225K"), "chips": ["Full Loan", "3 Bilik", "Low Cost"]},
 4: {"bg": 4, "eyebrow": "LOKASI STRATEGIK", "lines": ["CARI RUMAH", "MAMPU BELI?"], "gold": 1,
     "sub": "Taman Samudera · dekat Ujana Peremba & Billion", "badge": ("HARGA", "RM225K"), "chips": ["Dekat Billion", "3 Bilik", "1+1 Tandas"]},
 5: {"bg": 5, "eyebrow": "TAMAN SAMUDERA", "lines": ["RUMAH TERES", "PALING MURAH?"], "gold": 1,
     "sub": "Taman Samudera · dekat Ujana Peremba & Billion", "badge": ("HARGA", "RM225K"), "chips": ["3 Bilik", "1+1 Tandas", "Full Loan"]},
}

CSS = gen.CSS + r"""
.bg{position:absolute;inset:0;width:1080px;height:1920px;object-fit:cover;transform:scale(1.04)}
.pgrade{position:absolute;inset:0;background:
 linear-gradient(180deg,rgba(6,8,12,.86) 0%,rgba(6,8,12,.72) 26%,rgba(6,8,12,.25) 46%,rgba(6,8,12,0) 58%,rgba(6,8,12,.35) 72%,rgba(6,8,12,.9) 100%),
 radial-gradient(120% 70% at 50% 50%,rgba(0,0,0,0) 60%,rgba(0,0,0,.45) 100%)}
.p-eyebrow{position:absolute;left:90px;top:300px;display:flex;align-items:center;gap:14px;font:800 30px/1 "Inter Display",sans-serif;letter-spacing:.22em;color:var(--gold1)}
.p-eyebrow i{width:56px;height:3px;background:var(--gold1)}
.p-head{position:absolute;left:84px;top:362px;width:912px;perspective:1600px}
.p-head .hline{opacity:1;font-size:168px;transform:rotateX(10deg) rotateY(-8deg);transform-origin:0 50%}
.p-head .hline.small{font-size:122px} .p-head .hline.xsmall{font-size:94px}
.p-sub{position:absolute;left:90px;display:inline-flex;align-items:center;gap:14px;padding:18px 26px;border-radius:18px;background:rgba(12,15,22,.66);
 border:1px solid rgba(255,255,255,.2);backdrop-filter:blur(14px);font:700 31px/1.1 "Inter Display",sans-serif}
.p-sub svg{color:var(--gold1)}
.p-h3d{position:absolute;left:760px;top:1225px;width:240px;height:240px;transform:scale(1.1);opacity:1}
.p-badgewrap{position:absolute;left:90px;top:1230px;perspective:1200px}
.p-badge{transform:rotateY(18deg) rotateX(6deg);transform-origin:0 50%;padding:26px 34px 24px;border-radius:26px;
 background:linear-gradient(140deg,var(--gold1),var(--gold2));color:#15110a;box-shadow:-18px 30px 60px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.6),12px 0 0 #9a6f22}
.p-badge small{display:block;font:800 26px/1 "Inter Display",sans-serif;letter-spacing:.18em;opacity:.8}
.p-badge b{display:block;margin-top:10px;font:900 92px/1 "Inter Display",sans-serif;letter-spacing:-.03em}
.p-badge em{display:block;margin-top:10px;font:800 30px/1 "Inter Display",sans-serif;font-style:normal;opacity:.85}
.p-badge em s{text-decoration-thickness:3px}
.p-chips{position:absolute;left:90px;top:1500px;display:flex;gap:14px}
.p-chip{display:flex;align-items:center;gap:10px;padding:16px 22px;border-radius:16px;background:rgba(12,15,22,.7);border:1px solid rgba(255,255,255,.22);
 backdrop-filter:blur(12px);font:800 32px/1 "Inter Display",sans-serif}
.p-chip svg{color:var(--gold1)}
.p-play{position:absolute;right:90px;top:1272px;width:150px;height:150px;border-radius:50%;display:grid;place-items:center;
 background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.55);backdrop-filter:blur(10px);box-shadow:0 20px 50px rgba(0,0,0,.35)}
.p-play svg{margin-left:10px}
.p-foot{position:absolute;left:90px;right:90px;top:1612px;height:2px;background:linear-gradient(90deg,var(--gold1),rgba(247,213,138,0))}
"""

def house():
    return ('<div class="h3d p-h3d"><div class="glow"></div><div class="rot" style="transform:rotateX(-16deg) rotateY(-32deg)">'
            '<div class="f fr"><div class="door"></div><div class="win" style="left:14px"></div><div class="win" style="right:14px"></div></div>'
            '<div class="f bk"></div><div class="f lf"></div><div class="f rt"></div><div class="f bt"></div>'
            '<div class="f rf1"></div><div class="f rf2"></div><div class="f gb gb1"></div><div class="f gb gb2"></div></div></div>')

def build(n):
    c = P[n]
    lines = []
    for i, ln in enumerate(c["lines"]):
        cls = "hline" + (" gold" if i == c["gold"] else "") + (" xsmall" if len(ln) > 10 else " small" if len(ln) > 7 else "")
        lines.append(f'<span class="{cls}">{html.escape(ln)}</span>')
    # sub bar sits right under the headline block
    sizes = [94 if len(l) > 10 else 122 if len(l) > 7 else 168 for l in c["lines"]]
    sub_top = 362 + int(sum(s * 0.98 for s in sizes)) + 40
    chips = "".join(f'<div class="p-chip">{gen.icon("check", 32)}{html.escape(x)}</div>' for x in c["chips"])
    doc = f"""<!doctype html>
<html lang="ms" data-resolution="portrait"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" />
<title>Poster {n}</title><script src="gsap.min.js"></script>
<style>{CSS.replace('url("../assets/', 'url("assets/')}</style></head>
<body><div id="root" data-composition-id="poster{n}" data-start="0" data-duration="1" data-width="1080" data-height="1920">
<img class="bg" src="assets/img/bg{c['bg']}.jpg" alt="" />
<div class="pgrade"></div>
{house()}
<div class="p-eyebrow"><i></i>{html.escape(c['eyebrow'])}</div>
<div class="p-head">{''.join(lines)}</div>
<div class="p-sub" style="top:{sub_top}px">{gen.icon("pin", 36)}<span>{html.escape(c['sub'])}</span></div>
<div class="p-badgewrap"><div class="p-badge"><small>{html.escape(c['badge'][0])}</small><b>{html.escape(c['badge'][1])}</b><em>Market value <s>RM250K</s></em></div></div>
<div class="p-chips">{chips}</div>
<div class="p-foot"></div>
</div>
<script>const tl = gsap.timeline({{ paused: true }}); window.__timelines = window.__timelines || {{}}; window.__timelines["poster{n}"] = tl;</script>
</body></html>"""
    open(f"{PROJ}/poster{n}.html", "w").write(doc)

for n in P: build(n)
print("ok")
