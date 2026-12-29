"""Jana suara final ElevenLabs + masa setiap perkataan -> vo/final.

  ELEVENLABS_API_KEY=... python3 tts_elevenlabs.py [voice_id] [model_id] [baris,baris]

Jimat kredit: model turbo guna separuh kredit, dan baris yang tak berubah tidak dijana semula.

Perlu pelan berbayar: akaun free tak boleh guna suara Voice Library (suara Melayu) melalui API.
"""
import base64, hashlib, json, os, sys, urllib.error, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "vo", "final")
VOICE = sys.argv[1] if len(sys.argv) > 1 else "iDLd1iCiCUviVhd4jQoA"  # Shahrul - Smooth, Confident Sales (suara salesman)
MODEL = sys.argv[2] if len(sys.argv) > 2 else "eleven_v4_turbo"
ONLY = {int(x) for x in sys.argv[3].split(",")} if len(sys.argv) > 3 else None


def words_from_alignment(al):
    words, cur, t0, t1, tag = [], "", 0, 0, False
    for c, s, e in zip(al["characters"] + [" "], al["character_start_times_seconds"] + [0], al["character_end_times_seconds"] + [0]):
        if c == "[": tag = True          # tanda gaya seperti [excited] bukan perkataan
        if tag:
            tag = c != "]"; continue
        if c.isalnum() or c == "-":
            if not cur: t0 = s
            cur += c; t1 = e
        elif cur:
            words.append({"w": cur, "t": t0, "d": t1 - t0}); cur = ""
    return words


def main():
    os.makedirs(OUT, exist_ok=True)
    for i, line in enumerate(json.load(open(os.path.join(HERE, "lines.json"))), 1):
        if ONLY and i not in ONLY: continue
        suara = line.get("suara", VOICE)          # suara buku lain daripada pencerita
        body = {"text": line.get("gaya", "") + line["teks"], "model_id": MODEL, "language_code": "ms",
                "voice_settings": {"stability": .3, "similarity_boost": .8, "style": .6, "use_speaker_boost": True, "speed": line.get("laju", 1.18)}}
        cap, kunci = os.path.join(OUT, f"s{i}.key"), hashlib.sha256((suara + json.dumps(body, sort_keys=True)).encode()).hexdigest()
        if os.path.exists(cap) and open(cap).read() == kunci:
            print("sama, langkau", i); continue
        req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{suara}/with-timestamps?output_format=mp3_44100_128",
                                     data=json.dumps(body).encode(), headers={"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"})
        try:
            res = urllib.request.urlopen(req); d = json.load(res)
        except urllib.error.HTTPError as e:
            sys.exit(f"ElevenLabs {e.code}: {e.read().decode()[:400]}")
        open(os.path.join(OUT, f"s{i}.mp3"), "wb").write(base64.b64decode(d["audio_base64"]))
        json.dump(words_from_alignment(d["alignment"]), open(os.path.join(OUT, f"s{i}.words.json"), "w"), ensure_ascii=False)
        open(cap, "w").write(kunci)
        print("siap", i, "kredit:", res.headers.get("character-cost"))


if __name__ == "__main__":
    main()
