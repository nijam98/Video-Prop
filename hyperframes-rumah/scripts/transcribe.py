import sys, json, wave, numpy as np
def load(p):
    w=wave.open(p); a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768; return a
from faster_whisper import WhisperModel
m = WhisperModel("large-v3", device="cpu", compute_type="int8", cpu_threads=4)
out = {}
for name in ["IMG_1086","IMG_1087","IMG_1088"]:
    segs, info = m.transcribe(load(f"/home/user/work/audio/{name}.wav"), language="ms", word_timestamps=True, vad_filter=False, beam_size=5,
        initial_prompt="Rumah teres setingkat untuk dijual. Bilik tidur, dapur, ruang tamu, porch, geran, harga.")
    S=[]
    for s in segs:
        S.append({"start":s.start,"end":s.end,"text":s.text,"words":[{"w":w.word,"s":w.start,"e":w.end,"p":w.probability} for w in s.words]})
        print(name, f"[{s.start:6.2f}-{s.end:6.2f}]", s.text, flush=True)
    out[name]=S
json.dump(out, open("/home/user/work/transcript.json","w"), ensure_ascii=False, indent=1)
