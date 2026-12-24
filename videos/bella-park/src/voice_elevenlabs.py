"""Jana dialog dengan ElevenLabs, pilih take terbaik, padankan dengan slot dalam timeline.json.
  python3 src/voice_elevenlabs.py --check          semak kredit sahaja
  python3 src/voice_elevenlabs.py                  jana take -> audio/takes/, pilih -> audio/vo/ + audio/words.json
  python3 src/voice_elevenlabs.py --only 01,15     baris tertentu sahaja
  python3 src/voice_elevenlabs.py --pick 01=v3b    guna take tertentu tanpa jana semula
Perlu ELEVENLABS_API_KEY, ffmpeg, numpy, scipy, faster-whisper."""
import argparse, base64, difflib, json, os, re, subprocess, sys, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
import numpy as np
B = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); API = 'https://api.elevenlabs.io/v1'; SR = 44100
SUARA = {'ecah': ('AHZrC3koSCQHU4zbOI0Z', 'Aisyah - Energetic Anime Character'), 'kawan': ('OKXs3meiBjKES3o87ubz', 'Aisyah - Relatable Gen Z Female'), 'bf': ('1uDSnuWUOvbosqTWAzfW', 'Shahrul - Energetic Social Media Creator')}
TAKES = {'v3a': ('eleven_v3', 0.0), 'v3b': ('eleven_v3', 0.5), 'v4a': ('eleven_v4', 0.0), 'v4b': ('eleven_v4', 0.5)}
p = argparse.ArgumentParser(); p.add_argument('--check', action='store_true'); p.add_argument('--only', default=''); p.add_argument('--pick', default=''); p.add_argument('--fit', action='store_true', help='padankan semula take sedia ada, tanpa kredit'); a = p.parse_args()
def call(path, body=None):
    r = urllib.request.Request(API + path, data=json.dumps(body).encode() if body else None, headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'content-type': 'application/json'})
    try: return json.loads(urllib.request.urlopen(r, timeout=120).read())
    except urllib.error.HTTPError as e: raise RuntimeError(f'ElevenLabs {e.code}: {e.read().decode()[:300]}')
force = dict(x.split('=') for x in a.pick.split(',') if x); only = set(a.only.split(',')) - {''} | set(force)
lines = [l for l in json.load(open(f'{B}/timeline.json'))['lines'] if not only or l['id'] in only]
if not (force or a.fit):
    s = call('/user/subscription'); left = s['character_limit'] - s['character_count']; need = sum(len(l['say']) for l in lines) * len(TAKES); print(f"pelan {s['tier']}: baki {left} kredit, perlu ~{need} ({len(TAKES)} take)")
    if a.check: sys.exit()
    if left < need: sys.exit('Kredit tak cukup. Tiada apa dijana.')
os.makedirs(f'{B}/audio/takes', exist_ok=True); os.makedirs(f'{B}/audio/vo', exist_ok=True)
def gen(job):
    l, k = job; m, st = TAKES[k]
    try: r = call(f"/text-to-speech/{SUARA[l['who']][0]}/with-timestamps?output_format=mp3_44100_128", {'text': l['say'], 'model_id': m, 'language_code': 'ms', 'voice_settings': {'stability': st, 'similarity_boost': .8}})
    except RuntimeError as e: return print(l['id'], k, e)
    f = f"{B}/audio/takes/{l['id']}_{k}"; open(f + '.mp3', 'wb').write(base64.b64decode(r['audio_base64'])); json.dump(r.get('alignment'), open(f + '.json', 'w')); os.path.exists(f + '.stt') and os.remove(f + '.stt')
if not (force or a.fit):
    with ThreadPoolExecutor(4) as ex: list(ex.map(gen, [(l, k) for l in lines for k in TAKES]))
def load(f, sr=SR, af=None): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, *(['-af', af] if af else []), '-f', 'f32le', '-ac', '1', '-ar', str(sr), '-'], capture_output=True, check=True).stdout, np.float32)
norm = lambda s: re.sub(r'[^a-z]', '', s.lower().replace('perfume', 'parfum').replace('okay', 'okey').replace('grap', 'grab'))
def bounds(x):
    e = np.sqrt(np.convolve(x ** 2, np.ones(882) / 882, 'same')); i = np.where(e > max(.012, e.max() * .035))[0]; return max(0, i[0] - 700) / SR, min(len(x), i[-1] + 2600) / SR
def squeeze(x, gap=.09):
    """Buang jeda kosong di tengah ayat. Pulangkan audio dan fungsi masa lama -> masa baru."""
    h = int(.01 * SR); n = len(x) // h; e = np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1)); q = e < max(.008, e.max() * .03); keep = np.ones(n, bool); i = 0
    while i < n:
        j = i
        while j < n and q[j]: j += 1
        k = int(gap / .01)
        if j - i > k: keep[i + k // 2:j - (k - k // 2)] = False
        i = max(j, i + 1)
    cum = np.concatenate([[0], np.cumsum(keep)]) * .01; out = []; g = int(.004 * SR); ed = np.flatnonzero(np.diff(np.concatenate([[0], keep.astype(int), [0]])))
    for u, v in zip(ed[::2], ed[1::2]): c = x[u * h:v * h].copy(); c[:g] *= np.linspace(0, 1, g); c[-g:] *= np.linspace(1, 0, g); out.append(c)
    return np.concatenate(out), lambda t: float(np.interp(t, np.arange(n + 1) * .01, cum))
W = None
def dengar(f):
    global W
    if os.path.exists(f + '.stt'): return open(f + '.stt').read()
    if W is None:
        from faster_whisper import WhisperModel
        W = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4)
    seg, _ = W.transcribe(np.pad(load(f + '.mp3', 16000), 4000), language='ms', beam_size=3); h = ' '.join(q.text for q in seg); open(f + '.stt', 'w').write(h); return h
wp = f'{B}/audio/words.json'; words = json.load(open(wp)) if os.path.exists(wp) else {}
from scipy.io import wavfile
for l in lines:
    best = None
    for k in ([force[l['id']]] if l['id'] in force else TAKES):
        f = f"{B}/audio/takes/{l['id']}_{k}"
        if not os.path.exists(f + '.mp3'): continue
        x = load(f + '.mp3'); s0, s1 = bounds(x); y, tmap = squeeze(x[int(s0 * SR):int(s1 * SR)], 9 if l.get('kekal_jeda') else .09); d = len(y) / SR; h = dengar(f)
        r = difflib.SequenceMatcher(None, norm(l['text']), norm(h)).ratio(); score = r - max(0, d / l['slot'] - 1.1) * 1.0
        print(f"  {l['id']} {k} jelas {r:.2f} {s1 - s0:.2f}->{d:.2f}s/{l['slot']} skor {score:.2f} |{h}")
        if best is None or score > best[0]: best = (score, k, s0, y, tmap, d)
    _, k, s0, y, tmap, d = best; T = min(1.35, max(1, d / l['slot'])); f = f"{B}/audio/takes/{l['id']}_{k}"; tmp = f + '.wav'; wavfile.write(tmp, SR, (np.clip(y, -1, 1) * 32767).astype(np.int16))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-af', f'afade=t=in:d=0.01,areverse,afade=t=in:d=0.04,areverse,rubberband=tempo={T}:pitchq=quality,acompressor=threshold=-22dB:ratio=2.5:attack=5:release=90,equalizer=f=3500:t=q:w=1:g=2,loudnorm=I=-15:TP=-1.5:LRA=9', '-ar', str(SR), '-ac', '1', f"{B}/audio/vo/{l['id']}.wav"], check=True); os.remove(tmp)
    al = json.load(open(f + '.json')); st = []  # masa mula setiap perkataan (abaikan [tag]) untuk sari kata
    if al:
        inside = False; prev = True
        for c, t in zip(al['characters'], al['character_start_times_seconds']):
            if c == '[': inside = True
            if not inside:
                if not c.isspace() and prev: st.append(round(tmap(max(0, t - s0)) / T, 3))
                prev = c.isspace()
            if c == ']': inside = False; prev = True
    words[l['id']] = st if len(st) == len(l['text'].split()) else None
    print(f"{l['id']} -> {k} ({SUARA[l['who']][1]}) {d:.2f}s x{T:.2f}", words[l['id']], '<- PANJANG' if d / T > l['slot'] + .1 else '')
json.dump(words, open(wp, 'w'))
