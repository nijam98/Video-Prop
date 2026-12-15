import json, os, subprocess, sys, wave
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from spec import SRC, LINES, VIDEOS, ENDCARD

MEDIA = "/home/user/media_src"
AUD = "/home/user/work/audio"
PROJ = "/home/user/Video-Prop/hyperframes-rumah"
FPS = 30
SR = 48000
GAP = 0.06  # default breath after a line
ONLY = set(int(x) for x in os.environ.get("ONLY", "").split(",") if x)
SKIP_CLIPS = os.environ.get("SKIP_CLIPS") == "1"

os.makedirs(f"{PROJ}/assets/clips", exist_ok=True)
os.makedirs(f"{PROJ}/assets/audio", exist_ok=True)
os.makedirs(f"{PROJ}/data", exist_ok=True)

def load(name, suf="_dr"):
    w = wave.open(f"{AUD}/{name}_48k{suf}.wav")
    a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    return a.reshape(-1, 2)
AUDIO = {k: load(v) for k, v in SRC.items()}

def rms_env(a, hop=0.01):
    m = a.mean(1); n = int(hop * SR)
    k = len(m) // n
    return np.sqrt((m[:k * n].reshape(k, n) ** 2).mean(1) + 1e-12)
# cut points are snapped on the original audio (dereverbed audio is only used for the VO sound)
ENV = {k: rms_env(load(v, "")) for k, v in SRC.items()}

def snap(src, t, lo, hi):
    e = ENV[src]; i0 = max(0, int((t + lo) * 100)); i1 = min(len(e) - 1, int((t + hi) * 100))
    if i1 <= i0: return t
    seg = e[i0:i1 + 1]
    # prefer the quietest 10ms frame; ties -> closest to t
    best = min(range(len(seg)), key=lambda j: (round(float(20 * np.log10(seg[j])), 0), abs((i0 + j) / 100 - t)))
    return (i0 + best) / 100

NOSNAP_IN = {'cta4', 'murah', 'loc1b', 'loc2b'}
NOSNAP_OUT = {'cta1', 'loc1b', 'loc2a'}
SN = {}
for key, (src, a, b, caps) in LINES.items():
    sa = snap(src, a, -0.12, 0.04) if a > 0.05 and key not in NOSNAP_IN else a
    sb = snap(src, b, -0.04, 0.12) if key not in NOSNAP_OUT else b
    SN[key] = (src, sa, sb, caps)

TM = ("zscale=t=linear:npl=150,format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=hable:desat=0,"
      "zscale=t=bt709:m=bt709:r=tv,format=yuv420p")
GRADE = "eq=saturation=1.0:contrast=1.06:brightness=0.03,colorbalance=rm=0.015:bm=-0.015,unsharp=5:5:0.35"

used = []  # (src, a, b, video) for overlap check

def render_clip(out, src, vin, vlen, speed, crop=None):
    used.append((src, vin, vin + vlen * speed, out))
    if SKIP_CLIPS and os.path.exists(out): return
    vf = [TM]
    if crop:
        vf.append(f"crop=iw/{crop}:ih/{crop}:iw-iw/{crop}:(ih-ih/{crop})/2")
    vf += ["scale=1080:1920:flags=lanczos", f"setpts=(PTS-STARTPTS)/{speed:.5f}", f"fps={FPS}", GRADE]
    src_len = vlen * speed + 0.1
    cmd = ["ffmpeg", "-v", "error", "-y", "-ss", f"{vin:.3f}", "-t", f"{src_len:.3f}", "-i", f"{MEDIA}/{SRC[src]}.MOV",
           "-vf", ",".join(vf), "-an", "-t", f"{vlen:.3f}", "-c:v", "libx264", "-preset", "medium", "-crf", "17",
           "-pix_fmt", "yuv420p", "-g", "15", "-movflags", "+faststart", out]
    subprocess.run(cmd, check=True)

summary = {}
for vid, V in VIDEOS.items():
    if ONLY and vid not in ONLY: continue
    t = 0.0
    shots_out, caps_out, vo_place = [], [], []
    n = len(V["shots"])
    for si, sh in enumerate(V["shots"]):
        last = si == n - 1
        lead = sh.get("lead", 0.0)
        segs = []
        if sh.get("vo"):
            src, a, b, caps = SN[sh["vo"]]
            vol = b - a
            hold = sh.get("hold", GAP)
            D = lead + vol + hold + (ENDCARD if last else 0)
            vo_place.append((t + lead, src, a, b))
            for ci, (ct, txt) in enumerate(caps):
                c0 = t + lead + max(0.0, ct - a)
                c1 = t + lead + ((caps[ci + 1][0] - a) if ci + 1 < len(caps) else vol + 0.05)
                caps_out.append({"t0": round(c0, 3), "t1": round(c1, 3), "text": txt})
        else:
            D = sh["dur"] + (ENDCARD if last else 0)
        if sh.get("sync"):
            src, a, b, _ = SN[sh["vo"]]
            if last and "tail" in sh:
                d1 = lead + (b - a) + sh.get("hold", GAP)
                tail_src, tail_t = sh["tail"]
                rest = D - d1
                vstart = a - lead + d1
                if tail_t - vstart > 0.3:
                    segs.append((src, a - lead, d1, 1.0))
                    segs.append((src, vstart, rest, min(1.0, (tail_t - vstart) / rest)))
                else:
                    segs.append((src, a - lead, D, min(1.0, (tail_t - (a - lead)) / D)))
            else:
                segs.append((src, a - lead, D, 1.0))
        else:
            src, vin, vout = sh["vis"]
            L = vout - vin
            sp = min(1.0, L / D)
            if sp < 0.5: print(f"WARN v{vid} shot{si} speed {sp:.2f}")
            segs.append((src, vin, D, sp))
        clips = []
        tt = t
        for k, (src, vin, vlen, sp) in enumerate(segs):
            name = f"v{vid}_s{si}{'abc'[k]}.mp4"
            render_clip(f"{PROJ}/assets/clips/{name}", src, vin, vlen, sp, sh.get("crop"))
            clips.append({"file": f"assets/clips/{name}", "start": round(tt, 3), "dur": round(vlen, 3), "speed": round(sp, 3)})
            tt += vlen
        shots_out.append({"start": round(t, 3), "dur": round(D, 3), "clips": clips, "label": sh.get("label"),
                          "tag": sh.get("tag"), "vo": sh.get("vo")})
        t += D
    total = round(t, 3)
    # ---- build VO track
    buf = np.zeros((int(total * SR) + SR, 2), np.float32)
    fade = int(0.012 * SR)
    for (p, src, a, b) in vo_place:
        seg = AUDIO[src][int(a * SR):int(b * SR)].copy()
        ramp = np.linspace(0, 1, fade)[:, None]
        seg[:fade] *= ramp; seg[-fade:] *= ramp[::-1]
        i = int(p * SR); buf[i:i + len(seg)] += seg
    buf = buf[:int(total * SR)]
    raw = f"/home/user/work/audio/v{vid}_vo_raw.wav"
    w = wave.open(raw, "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(buf, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af",
                    "highpass=f=90,afftdn=nf=-30:nr=14,equalizer=f=320:t=q:w=1.0:g=-3,equalizer=f=3000:t=q:w=1.2:g=2,"
                    "agate=threshold=0.012:ratio=1.6:range=0.35:attack=5:release=180,acompressor=threshold=-22dB:ratio=3:attack=4:release=90:makeup=2,"
                    "loudnorm=I=-15:TP=-1.5:LRA=8", "-ar", "48000", "-ac", "2",
                    f"{PROJ}/assets/audio/v{vid}_vo.wav"], check=True)
    data = {"id": vid, "title": V["title"], "duration": total, "shots": shots_out, "captions": caps_out}
    json.dump(data, open(f"{PROJ}/data/v{vid}.json", "w"), indent=1, ensure_ascii=False)
    summary[vid] = total
    print(f"v{vid}: {total:.2f}s, {len(shots_out)} shots, {len(caps_out)} captions", flush=True)

# overlap check across all videos
used.sort()
for i in range(len(used) - 1):
    a, b = used[i], used[i + 1]
    if a[0] == b[0] and b[1] < a[2] - 0.02:
        print(f"OVERLAP {a[3]} [{a[1]:.2f}-{a[2]:.2f}] vs {b[3]} [{b[1]:.2f}-{b[2]:.2f}]")
json.dump({k: v for k, v in SN.items()}, open("/home/user/work/snapped_lines.json", "w"), indent=1, ensure_ascii=False)
print("done", summary)
