"""Trim each voice line, squeeze long pauses, speed up a little, then lay the lines
one after another scene by scene. Scene lengths follow the voice.
Writes vo/track.wav and vo/fit.json:
  {"dur": total, "scenes": [[start, end], ...], "lines": [{"who", "scene", "start", "end", "words": [[st, dur, w], ...]}]}
Usage: python3 vo_fit.py vo [tempo]
A line in lines.json may set "pause" (s) to keep longer dramatic pauses."""
import json, os, subprocess, sys, wave
import numpy as np

SR = 44100
d = sys.argv[1]; TEMPO = float(sys.argv[2]) if len(sys.argv) > 2 else 1.08
HERE = os.path.dirname(os.path.abspath(__file__))
LINES = json.load(open(f"{HERE}/lines.json"))
words = json.load(open(f"{d}/words.json"))
LEAD = 0.25        # pause at the start of a scene
GAP_SAME = 0.10    # between two lines of the same speaker
GAP_SWAP = 0.22    # when the speaker changes
TAIL = 0.45        # after the last line of a scene
END_TAIL = 2.2     # hold on the final CTA
MAX_PAUSE = 0.16   # internal pauses longer than this are cut down to it


def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768


def tempo(x, k):
    if abs(k - 1) < 1e-3: return x
    p = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-filter:a", f"atempo={k:.4f}", "-f", "f32le", "-"],
                       input=x.astype(np.float32).tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, np.float32)


def squeeze(x, ws, max_pause=MAX_PAUSE):
    """Remove leading/trailing silence and shorten long pauses. Returns audio and remapped words."""
    hop = int(.01 * SR)
    fr = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2)) for i in range(0, len(x) - hop, hop)])
    on = fr > max(0.008, fr.max() * 0.03)
    idx = np.where(on)[0]
    a, b = max(0, idx[0] - 2), min(len(on), idx[-1] + 6)
    keep = []  # list of (src_start_s, src_end_s)
    i = a
    while i < b:
        if on[i]:
            j = i
            while j < b and on[j]: j += 1
            keep.append([i, j]); i = j
        else:
            j = i
            while j < b and not on[j]: j += 1
            L = j - i
            if L * .01 > max_pause:
                h = int(max_pause / .01 / 2)
                keep.append([i, i + h]); keep.append([j - h, j])
            else:
                keep.append([i, j])
            i = j
    segs, mp, t_out = [], [], 0.0
    for s, e in keep:
        segs.append(x[s * hop:e * hop]); mp.append((s * .01, e * .01, t_out)); t_out += (e - s) * .01
    y = np.concatenate(segs)

    def remap(t):
        for s, e, o in mp:
            if t < s: return o
            if t <= e: return o + (t - s)
        return t_out
    nw = [[remap(st), max(.06, remap(st + du) - remap(st)), w] for st, du, w in ws]
    return y, nw


lines_out, scenes, chunks = [], [], []
t = 0.0
cur_scene, prev_who = None, None
for i, (ln, ws) in enumerate(zip(LINES, words)):
    x = load(f"{d}/l{i+1:02d}.mp3")
    x, ws = squeeze(x, ws, ln.get("pause", MAX_PAUSE))
    x = tempo(x, TEMPO)
    ws = [[st / TEMPO, du / TEMPO, w] for st, du, w in ws]
    if ln["scene"] != cur_scene:
        if cur_scene is not None:
            t += TAIL; scenes[-1][1] = round(t, 3)
        scenes.append([round(t, 3), None]); cur_scene = ln["scene"]; t += LEAD; prev_who = None
    elif prev_who is not None:
        t += GAP_SAME if ln["who"] == prev_who else GAP_SWAP
    st = t
    chunks.append((st, x))
    dur = len(x) / SR
    lines_out.append({"who": ln["who"], "scene": ln["scene"], "start": round(st, 3), "end": round(st + dur, 3),
                      "words": [[round(st + a, 3), round(b, 3), w] for a, b, w in ws]})
    t = st + dur; prev_who = ln["who"]
    print(f"line {i+1:2d} {ln['who']:>2} s{ln['scene']} {st:6.2f}-{t:6.2f} ({dur:.2f}s)")
t += END_TAIL; scenes[-1][1] = round(t, 3)
DUR = round(t, 3)
track = np.zeros(int(SR * DUR) + SR, np.float32)
for st, x in chunks:
    i0 = int(st * SR); track[i0:i0 + len(x)] += x
track = track[:int(SR * DUR)]
track = track / np.max(np.abs(track)) * 0.95
with wave.open(f"{d}/track.wav", "wb") as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((track * 32767).astype(np.int16).tobytes())
json.dump({"dur": DUR, "scenes": scenes, "lines": lines_out}, open(f"{d}/fit.json", "w"), ensure_ascii=False)
print("scenes", scenes, "total", DUR)
