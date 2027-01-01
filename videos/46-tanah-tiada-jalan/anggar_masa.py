"""Masa anggaran untuk versi tanpa suara (muzik + kapsyen) -> timing.js dan vo/tanpa-suara/fit.json. vo_fit.py akan menggantikan timing.js bila suara ada."""
import json, os, re
K = 1.12                                        # lebih perlahan sikit supaya kapsyen sempat dibaca
out = []
for l in json.load(open("lines.json")):
    t, ws = .1, []
    for tok in l["teks"].split():
        core = re.sub(r"[^\w-]", "", tok)
        ws.append([round(t, 3), core]); t += (.07 + .052 * len(core)) * K
        t += .32 if tok[-1] in "!?" else .18 if tok[-1] == "," else 0
    out.append({"len": round(t + .1, 3), "words": ws})
os.makedirs("vo/tanpa-suara", exist_ok=True)
json.dump(out, open("vo/tanpa-suara/fit.json", "w"))
open("timing.js", "w").write("const FIT = " + json.dumps(out) + ";\nconst PREVIEW = false;\n")
print("jumlah", round(sum(o["len"] for o in out), 2))
