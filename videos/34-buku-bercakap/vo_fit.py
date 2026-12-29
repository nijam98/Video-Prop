# Decode each scene VO, shrink long pauses using word boundaries, write wav + timing json.
import json, subprocess, sys, wave, numpy as np
D = sys.argv[1]; LINES = json.load(open("lines.json"))  # tempo = laju tanpa ubah nada, tanpa kredit; babak sedih lebih perlahan
SR = 44100; GAP = 0.24; LEAD = 0.10; TAIL = 0.22
def load(i):
    """s<i>.words.json -> [t, d, teks]; huruf tunggal (S P A) digabung jadi satu perkataan."""
    TEMPO = LINES[i - 1].get("tempo", 1)
    ws = []
    for w in json.load(open(f"{D}/s{i}.words.json")):
        if len(w["w"]) == 1 and ws and ws[-1][2].isupper() and w["w"].isupper() and ws[-1][3]:
            ws[-1][1] = w["t"] + w["d"] - ws[-1][0]; ws[-1][2] += w["w"]
        else:
            ws.append([w["t"], w["d"], w["w"], len(w["w"]) == 1])
    return [[t / TEMPO, d / TEMPO, w] for t, d, w, _ in ws]
words = [load(i) for i in range(1, len(json.load(open("lines.json"))) + 1)]
out = []
for i, ws in enumerate(words):
    opt = LINES[i]; TEMPO, MAXGAP = opt.get("tempo", 1), opt.get("jeda", GAP)
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{D}/s{i+1}.mp3", "-af", f"atempo={TEMPO}", "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
    a = np.frombuffer(raw, np.int16).astype(np.float32)
    # segments to keep: start..end of speech with gaps capped
    fr = int(.01 * SR); nfr = len(a) // fr
    rms = np.sqrt(np.mean(a[:nfr * fr].reshape(nfr, fr) ** 2, axis=1))
    quiet = rms < max(rms.max() * 0.03, 60)
    cuts, k = [], 0
    first = ws[0][0]; last = ws[-1][0]
    while k < nfr:
        if quiet[k]:
            j = k
            while j < nfr and quiet[j]: j += 1
            t0, t1 = k * .01, j * .01
            if t1 - t0 > MAXGAP and t0 > first and t1 < last + 0.05:
                cuts.append((t0 + MAXGAP / 2, t1 - MAXGAP / 2))
            k = j
        else: k += 1
    start = max(0, ws[0][0] - LEAD); stop = min(len(a) / SR, ws[-1][0] + ws[-1][1] + TAIL)
    keep, pos = [], start
    if "nafas" in opt: keep.append(tuple(x / TEMPO for x in opt["nafas"]))   # keluhan sebelum perkataan pertama
    for c0, c1 in cuts: keep.append((pos, c0)); pos = c1
    keep.append((pos, stop))
    def remap(t):
        acc = 0
        for k0, k1 in keep:
            if t < k0: return acc
            if t <= k1: return acc + t - k0
            acc += k1 - k0
        return acc
    pieces = []
    for k0, k1 in keep:
        seg = a[int(k0 * SR):int(k1 * SR)].copy()
        f = min(len(seg), int(.01 * SR))
        if f: seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
        pieces.append(seg)
    s0, s1 = opt.get("sunyi", (0, 0)); y = np.concatenate([np.zeros(int(s0 * SR)), *pieces, np.zeros(int(s1 * SR))])
    with wave.open(f"{D}/fit{i+1}.wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.astype(np.int16).tobytes())
    out.append({"len": len(y) / SR, "words": [[round(remap(t) + s0, 3), txt] for t, d, txt in ws]})
json.dump(out, open(f"{D}/fit.json", "w"), ensure_ascii=False)
open("timing.js", "w").write("const FIT = " + json.dumps(out, ensure_ascii=False) + ";\nconst PREVIEW = " + json.dumps("preview" in D) + ";\n")
for i, o in enumerate(out): print(i + 1, round(o["len"], 2), len(o["words"]), " ".join(w[1] for w in o["words"]))
print("total", round(sum(o["len"] for o in out), 2))
