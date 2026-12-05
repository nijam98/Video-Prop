"""Re-time scene durations and caption cues to a fitted VO (vo/fit.json).
Usage: python3 sync.py vo/fit.json
Patches `dur:` and caption start times in scene.html and DURS in audio.py.
"""
import json, re, sys

fit = json.load(open(sys.argv[1]))
# caption chunk -> index of its first word in the VO line (same order as caps in scene.html)
CHUNKS = [[0, 4, 8, 11], [0, 2, 4, 7, 9], [0, 3, 5, 8], [0, 2, 7, 9], [0, 2, 4, 7, 8], [0, 3, 6, 9, 11]]
PAD, LAST_HOLD, END_CARD = 0.1, 0.7, 2.8

durs = [round(f["len"] + PAD, 2) for f in fit]
durs[-1] = round(durs[-1] + LAST_HOLD - PAD, 2)

src = open("scene.html").read()
lines = src.split("\n")
si = 0
for n, line in enumerate(lines):
    if si < 6 and re.search(r"\bdur: [\d.]+, (raw: true, )?caps: \[\[", line):
        times = [round(fit[si]["words"][w][0], 2) for w in CHUNKS[si]]
        line = re.sub(r"dur: [\d.]+", f"dur: {durs[si]}", line, count=1)
        it = iter(times)
        line = re.sub(r"\[\[?[\d.]+, '", lambda m: m.group(0)[: m.group(0).index("[") + (2 if m.group(0).startswith("[[") else 1)] + f"{next(it)}, '", line)
        lines[n] = line
        si += 1
assert si == 6, si
open("scene.html", "w").write("\n".join(lines))

a = open("audio.py").read()
a = re.sub(r"DURS = \[[^\]]*\]", "DURS = [" + ", ".join(map(str, durs + [END_CARD])) + "]", a, count=1)
open("audio.py", "w").write(a)
print("durations", durs, "+ end card", END_CARD, "total", round(sum(durs) + END_CARD, 2))
