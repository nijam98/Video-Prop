"""Campur suara/penuh.mp3 ke dalam rumah-pertama.mp4 -> rumah-pertama-suara.mp4 (gambar tidak dirender semula)."""
import json, os, subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
A = json.load(open("suara/masa.json")); n = len(A)
cut = [0] + [(A[i]["hingga"] + A[i+1]["dari"]) / 2 for i in range(n - 1)] + [A[-1]["hingga"] + .3]
f = f"[1:a]aresample=44100,asplit={n}" + "".join(f"[s{i}]" for i in range(n)) + ";"
for i, a in enumerate(A):
    d = cut[i+1] - cut[i]; ms = round(a["mula"] * 1000)
    f += f"[s{i}]atrim={cut[i]}:{cut[i+1]},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={d-.03}:d=0.03,atempo=0.92,adelay={ms}[v{i}];"
f += "".join(f"[v{i}]" for i in range(n)) + f"amix={n}:normalize=0,highpass=f=80,apad=whole_dur=46,aformat=channel_layouts=stereo,asplit[vo][kunci];"
f += "[0:a]volume=0.62[m];[m][kunci]sidechaincompress=threshold=0.02:ratio=8:attack=15:release=350[md];"
f += "[md][vo]amix=2:normalize=0,volume=1.1,alimiter=limit=0.89:level=0[a]"
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "rumah-pertama.mp4", "-i", "suara/penuh.mp3", "-filter_complex", f, "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", "46", "-movflags", "+faststart", "rumah-pertama-suara.mp4"], check=True)
