"""python3 mix.py voice.mp3 timeline.json AUDIODIR out.wav : suara ikut babak + muzik (ducking) + bunyi kesan."""
import json, sys, subprocess
v, tl, d, out = sys.argv[1:]; t = json.load(open(tl)); names = ["pop", "thud", "whoosh", "ding"]; vol = dict(pop=.35, thud=.7, whoosh=.35, ding=.28)
c = ["ffmpeg", "-v", "error", "-y", "-i", v, "-i", f"{d}/music60.mp3"] + sum([["-i", f"{d}/{n}.mp3"] for n in names], [])
F = "aformat=sample_rates=48000:channel_layouts=stereo"; g = []; n = len(t["segs"])
g.append(f"[0:a]{F},asplit={n}" + "".join(f"[v{i}]" for i in range(n)))
for i, s in enumerate(t["segs"]):
    lo, L = max(0, s["src"] - .03), s["srcEnd"] - s["src"] + .1
    g.append(f"[v{i}]atrim={lo}:{lo + L},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st={L - .04}:d=0.04,adelay={int((s['at'] - (s['src'] - lo)) * 1000)}:all=1[w{i}]")
g.append("".join(f"[w{i}]" for i in range(n)) + f"amix={n}:normalize=0,apad,atrim=0:60,loudnorm=I=-15:TP=-2:LRA=7,aresample=48000,asplit[vo][key]")
g.append(f"[1:a]{F},volume=0.36,apad,atrim=0:60,afade=t=out:st=59.3:d=0.7[m]")
g.append("[m][key]sidechaincompress=threshold=0.03:ratio=5:attack=30:release=450[md]")
tags = []
for j, nm in enumerate(names):
    ts = [x for a, x in t["sfx"] if a == nm]
    g.append(f"[{j + 2}:a]{F},silenceremove=start_periods=1:start_threshold=-45dB,volume={vol[nm]},asplit={len(ts)}" + "".join(f"[{nm}{k}]" for k in range(len(ts))))
    for k, x in enumerate(ts): g.append(f"[{nm}{k}]adelay={int(x * 1000)}:all=1[{nm}o{k}]"); tags.append(f"[{nm}o{k}]")
g.append("[vo][md]" + "".join(tags) + f"amix={len(tags) + 2}:normalize=0:duration=longest,atrim=0:60,alimiter=limit=0.8:level=0[o]")
subprocess.run(c + ["-filter_complex", ";".join(g), "-map", "[o]", "-ar", "48000", out], check=True)
