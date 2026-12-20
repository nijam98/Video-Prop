"""Trim each VO line, fit it into its scene window (atempo if needed) and write
vo/track.wav (30 s) + vo/fit.json (absolute word timings for captions).
Usage: python3 vo_fit.py vo"""
import json, subprocess, sys, wave
import numpy as np
SR = 44100; DUR = 30.0
SCENES = [0, 5, 11, 19, 25, 30]
LEAD = [0.0, 0.15, 0.25, 0.2, 0.1]   # start offset inside each scene
d = sys.argv[1]
words = json.load(open(f"{d}/words.json"))
def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
def tempo(x, k):
    if abs(k - 1) < 1e-3: return x
    p = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-filter:a", f"atempo={k:.4f}", "-f", "f32le", "-"], input=x.tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, np.float32)
track = np.zeros(int(SR * DUR), np.float32); out = []
for i, w in enumerate(words):
    x = load(f"{d}/s{i+1}.mp3")
    env = np.abs(x) > 0.01
    a = max(0, np.argmax(env) - int(.02 * SR)); b = len(x) - np.argmax(env[::-1]) + int(.06 * SR)
    x = x[a:b]; t0 = a / SR
    win = SCENES[i + 1] - SCENES[i] - LEAD[i] - 0.25
    k = max(1.0, (len(x) / SR) / win)
    x = tempo(x, k)
    st = SCENES[i] + LEAD[i]
    i0 = int(st * SR); track[i0:i0 + len(x)] += x[: len(track) - i0]
    out.append([[round(st + (o - t0) / k, 3), round(du / k, 3), tx] for o, du, tx in w])
    print(f"line {i+1}: {len(x)/SR:.2f}s tempo {k:.3f} start {st} end {st+len(x)/SR:.2f}")
peak = np.max(np.abs(track)); track = track / peak * 0.95
with wave.open(f"{d}/track.wav", "wb") as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((track * 32767).astype(np.int16).tobytes())
json.dump(out, open(f"{d}/fit.json", "w"), ensure_ascii=False)
