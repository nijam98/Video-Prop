"""Jana suara dengan ElevenLabs. Guna: ELEVENLABS_API_KEY=... python3 voice.py [id ...]"""
import base64, json, os, sys, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
here = os.path.dirname(os.path.abspath(__file__))
cfg = json.load(open(f"{here}/script.json"))
MODEL = os.environ.get("TTS_MODEL", "eleven_v4")
OUT = os.environ.get("OUT", f"{here}/audio/voice")
os.makedirs(OUT, exist_ok=True)
jobs = [(x["id"], x["who"], x["say"]) for x in cfg["lines"]]
for i, x in enumerate(cfg["letters"]):
    jobs.append((x["l"], "adi" if i % 2 == 0 else "mia", x.get("say") or f'{x["name"]}! {x["word"]}!'))
want = set(sys.argv[1:])
jobs = [j for j in jobs if (j[0] in want if want else not os.path.exists(f"{OUT}/{j[0]}.mp3"))]

def make(job):
    id_, who, text = job
    body = {"text": text, "model_id": MODEL}
    if MODEL != "eleven_multilingual_v2": body["language_code"] = "ms"
    r = urllib.request.Request(
        f'https://api.elevenlabs.io/v1/text-to-speech/{cfg["voices"][who]}/with-timestamps?output_format=mp3_44100_128',
        json.dumps(body).encode(), {"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"})
    try: d = json.load(urllib.request.urlopen(r, timeout=90))
    except urllib.error.HTTPError as e: raise RuntimeError(f"{id_}: {e.code} {e.read()[:400]}")
    open(f"{OUT}/{id_}.mp3", "wb").write(base64.b64decode(d["audio_base64"]))
    a = d["alignment"]
    json.dump({"text": text, "who": who, "chars": a["characters"], "start": a["character_start_times_seconds"], "end": a["character_end_times_seconds"]},
              open(f"{OUT}/{id_}.json", "w"), ensure_ascii=False)
    print(id_, who, text, round(a["character_end_times_seconds"][-1], 2), flush=True)

with ThreadPoolExecutor(4) as ex: list(ex.map(make, jobs))
