"""Build the single-file animation: fonts + timing + word-synced captions + anim.js.
Usage: python3 build.py vo/fit.json out/bella-park.html"""
import base64, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
fit = json.load(open(sys.argv[1])); lines = json.load(open(f"{here}/lines.json"))
SHOW = {"SEPULUH": "10"}  # spoken -> shown
capw, cid = [], 0
for li, (ln, meta) in enumerate(zip(fit["lines"], lines)):
    toks = meta["text"].split(); words = ln["words"]
    assert len(toks) == len(words), (li, len(toks), len(words), toks, [w[2] for w in words])
    count = chars = 0
    for (st, du, _), tok in zip(words, toks):
        clean = re.sub(r"[,]", "", tok).upper()
        core = re.sub(r"[^A-Z]", "", clean)
        if core in SHOW: clean = clean.replace(core, SHOW[core])
        capw.append([st, round(st + du, 3), clean, cid, ln["who"]]); count += 1; chars += len(clean)
        if re.search(r"[,.!?]$", tok) or count >= 3 or chars >= 15:
            cid += 1; count = chars = 0
    if count: cid += 1
fonts = open(f"{here}/fonts.css").read()
js = open(f"{here}/anim.js").read().replace("/*CAPW*/[]", json.dumps(capw, ensure_ascii=False)).replace("/*FIT*/null", json.dumps(fit, ensure_ascii=False))
if os.path.exists(f"{here}/product.webp"):
    js = js.replace("/*PRODUCT_IMG*/null", '"data:image/webp;base64,' + base64.b64encode(open(f"{here}/product.webp", "rb").read()).decode() + '"')
html = f"""<!DOCTYPE html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ecah & Kain Langsir – Animasi Stickman</title>
<style>
{fonts}
html,body{{margin:0;height:100%;overflow:hidden;background:#151515}}
#wrap{{position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:0 0}}
svg{{display:block}}
</style></head><body><div id="wrap"><svg id="s" xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"></svg></div>
<script>{js}</script></body></html>"""
os.makedirs(os.path.dirname(sys.argv[2]) or ".", exist_ok=True)
open(sys.argv[2], "w").write(html); print("chunks", cid, "words", len(capw), "dur", fit["dur"])
