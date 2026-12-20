"""Build the single-file animation: fonts + word-synced captions + anim.js.
Usage: python3 build.py vo/fit.json out/kitsui-belloz-30s.html"""
import json, re, sys, os
here = os.path.dirname(os.path.abspath(__file__))
fit = json.load(open(sys.argv[1])); lines = json.load(open(f"{here}/lines.json"))
capw, cid = [], 0
for li, (words, text) in enumerate(zip(fit, lines)):
    toks = text.split()
    assert len(toks) == len(words), (li, len(toks), len(words), toks, [w[2] for w in words])
    count = 0
    for (st, du, _), tok in zip(words, toks):
        clean = re.sub(r"[,]", "", tok).upper()
        capw.append([st, round(st + du, 3), clean, cid]); count += 1
        chars = sum(len(w[2]) for w in capw if w[3] == cid)
        if re.search(r"[,.!?]$", tok) or count >= 3 or chars >= 15:
            cid += 1; count = 0
    if count: cid += 1
fonts = open(f"{here}/fonts.css").read()
js = open(f"{here}/anim.js").read().replace("/*CAPW*/[]", json.dumps(capw, ensure_ascii=False))
import base64
if os.path.exists(f"{here}/product.webp"):
    js = js.replace("/*PRODUCT_IMG*/null", '"data:image/webp;base64,' + base64.b64encode(open(f"{here}/product.webp", "rb").read()).decode() + '"')
html = f"""<!DOCTYPE html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kitsui Belloz – Animasi Stickman 30s</title>
<style>
{fonts}
html,body{{margin:0;height:100%;overflow:hidden;background:#151515}}
#wrap{{position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:0 0}}
svg{{display:block}}
</style></head><body><div id="wrap"><svg id="s" xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"></svg></div>
<script>{js}</script></body></html>"""
os.makedirs(os.path.dirname(sys.argv[2]) or ".", exist_ok=True)
open(sys.argv[2], "w").write(html); print("chunks", cid, "words", len(capw))
