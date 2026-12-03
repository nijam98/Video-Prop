import sys, json
from faster_whisper import WhisperModel
import wave, numpy as np
def load(p):
    w=wave.open(p); return np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
m = WhisperModel(sys.argv[1], device="cpu", compute_type="int8", cpu_threads=2)
out = {}
for i in [1,2,3,4]:
    segs, info = m.transcribe(load(f"work/audio/v{i}.wav"), language="ms", word_timestamps=True, vad_filter=False, beam_size=5)
    S=[]
    for s in segs:
        S.append({"start":round(s.start,2),"end":round(s.end,2),"text":s.text.strip(),
                  "words":[{"w":w.word,"s":round(w.start,2),"e":round(w.end,2)} for w in s.words]})
        print(f"v{i} [{s.start:6.2f}-{s.end:6.2f}] {s.text}", flush=True)
    out[f"v{i}"]=S
json.dump(out, open(f"work/transcript_{sys.argv[1].replace('/','_')}.json","w"), ensure_ascii=False, indent=1)
