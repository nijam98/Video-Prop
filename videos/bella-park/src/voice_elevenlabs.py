"""Jana dialog dengan ElevenLabs -> audio/vo/*.wav (dipadankan dengan slot masa dalam timeline.json).
  python3 src/voice_elevenlabs.py --check          semak kredit sahaja, tak guna kredit
  python3 src/voice_elevenlabs.py                  jana semua baris
  python3 src/voice_elevenlabs.py --only 01,15     jana semula baris tertentu
  python3 src/voice_elevenlabs.py --premade        guna suara asas (pelan Free; loghat Melayu kurang asli)
Perlu ELEVENLABS_API_KEY dan ffmpeg."""
import argparse, json, os, subprocess, sys, urllib.request, urllib.error
B = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); API = 'https://api.elevenlabs.io/v1'
MELAYU = {'ecah': ('OKXs3meiBjKES3o87ubz', 'Aisyah - Relatable Gen Z Female'), 'kawan': ('AHZrC3koSCQHU4zbOI0Z', 'Aisyah - Energetic Anime Character'), 'bf': ('NHFTLozDZneDWyQjRGAO', 'Ashraf - Conversational Malay')}
PREMADE = {'ecah': ('cgSgspJ2msm6clMCkdW9', 'Jessica'), 'kawan': ('FGY2WhTYpPnrIDTdsKH5', 'Laura'), 'bf': ('bIHbv24MWmeRgasZH58o', 'Will')}
p = argparse.ArgumentParser(); p.add_argument('--check', action='store_true'); p.add_argument('--premade', action='store_true'); p.add_argument('--only', default=''); p.add_argument('--model', default='eleven_v3'); a = p.parse_args()
def call(path, body=None):
    r = urllib.request.Request(API + path, data=json.dumps(body).encode() if body else None, headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'content-type': 'application/json'})
    try: return urllib.request.urlopen(r, timeout=120).read()
    except urllib.error.HTTPError as e: sys.exit(f'ElevenLabs {e.code}: {e.read().decode()[:400]}')
lines = [l for l in json.load(open(f'{B}/timeline.json'))['lines'] if not a.only or l['id'] in a.only.split(',')]
say = lambda l: l.get('say') or f"{l['tag']} {l['text']}"; need = sum(len(say(l)) for l in lines)
s = json.loads(call('/user/subscription')); left = s['character_limit'] - s['character_count']; print(f"pelan {s['tier']}: baki {left} kredit, perlu ~{need}")
if a.check: sys.exit()
if left < need: sys.exit('Kredit tak cukup. Tiada apa dijana.')
V = PREMADE if a.premade else MELAYU; os.makedirs(f'{B}/audio/vo', exist_ok=True)
for l in lines:
    vid, name = V[l['who']]; raw = f"{B}/audio/vo/{l['id']}.mp3"
    open(raw, 'wb').write(call(f'/text-to-speech/{vid}?output_format=mp3_44100_128', {'text': say(l), 'model_id': a.model, 'language_code': 'ms'}))
    trim = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'; wav = f"{B}/audio/vo/{l['id']}.wav"
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af', trim, '-ar', '44100', '-ac', '1', wav + '.t.wav'], check=True)
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav + '.t.wav'])); T = min(1.35, max(1, d / l['slot']))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav + '.t.wav', '-af', f'atempo={T},loudnorm=I=-15:TP=-1.5:LRA=9', '-ar', '44100', '-ac', '1', wav], check=True); os.remove(wav + '.t.wav'); os.remove(raw)
    print(l['id'], name, f'{d:.2f}s -> slot {l["slot"]}s (x{T:.2f})', '  <- PANJANG SANGAT, jana semula' if d / T > l['slot'] + .1 else '')
