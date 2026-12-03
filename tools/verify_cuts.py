import sys, subprocess, wave, numpy as np
sys.path.insert(0,'tools')
from edl import EDL
from faster_whisper import WhisperModel
SR=48000
src={k:None for k in ['v1','v2','v3','v4']}
def load(k):
    if src[k] is None:
        w=wave.open(f'hf/shared/assets/audio/{k}.wav'); src[k]=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    return src[k]
names=sys.argv[2:] or list(EDL)
m=WhisperModel(sys.argv[1],device='cpu',compute_type='int8',cpu_threads=4)
for name in names:
    out=[];marks=[];t=0
    for it in EDL[name]:
        for (k,a,b) in it['a']:
            x=load(k)[int(a*SR):int(b*SR)].copy(); f=int(0.012*SR)
            x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f)
            out.append(x); marks.append((round(t,2),it['tag'],k,a,b)); t+=len(x)/SR
    y=np.concatenate(out)
    wave_out=wave.open(f'work/cut_{name}.wav','wb'); wave_out.setnchannels(1); wave_out.setsampwidth(2); wave_out.setframerate(SR)
    wave_out.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes()); wave_out.close()
    y16=y[::3]
    segs,_=m.transcribe(y16,language='ms',word_timestamps=True,beam_size=5,condition_on_previous_text=False)
    W=[w for s in list(segs) for w in s.words]; words=[(w.start,w.word) for w in W]
    import json
    json.dump([{'s':float(w.start),'e':float(w.end),'w':w.word} for w in W],open(f'work/words_{name}.json','w'),ensure_ascii=False)
    print(f'===== {name}  {t:.1f}s')
    mi=0
    line=''
    for (ws,ww) in words:
        while mi<len(marks) and marks[mi][0]<=ws+0.05:
            line+=f' |{marks[mi][1]}:{marks[mi][3]}| '; mi+=1
        line+=ww
    print(line)
