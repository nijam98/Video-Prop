"""Jana suara final ElevenLabs + masa setiap perkataan -> vo/final.

  ELEVENLABS_API_KEY=... python3 tts_elevenlabs.py [voice_id] [model_id]

Perlu pelan berbayar: akaun free tak boleh guna suara Voice Library (suara Melayu) melalui API.
"""
import base64, json, os, sys, urllib.error, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "vo", "final")
VOICE = sys.argv[1] if len(sys.argv) > 1 else "4tIOhnhjaEJdOZjaiV4G"  # Zain - Smooth Malay Commercial Ads
MODEL = sys.argv[2] if len(sys.argv) > 2 else "eleven_multilingual_v2"


def words_from_alignment(al):
    words, cur, t0, t1 = [], "", 0, 0
    for c, s, e in zip(al["characters"] + [" "], al["character_start_times_seconds"] + [0], al["character_end_times_seconds"] + [0]):
        if c.isalnum() or c == "-":
            if not cur: t0 = s
            cur += c; t1 = e
        elif cur:
            words.append({"w": cur, "t": t0, "d": t1 - t0}); cur = ""
    return words


def main():
    os.makedirs(OUT, exist_ok=True)
    for i, line in enumerate(json.load(open(os.path.join(HERE, "lines.json"))), 1):
        body = {"text": line["teks"], "model_id": MODEL,
                "voice_settings": {"stability": .4, "similarity_boost": .8, "style": .45, "use_speaker_boost": True, "speed": 1.08}}
        req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128",
                                     data=json.dumps(body).encode(), headers={"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"})
        try:
            d = json.load(urllib.request.urlopen(req))
        except urllib.error.HTTPError as e:
            sys.exit(f"ElevenLabs {e.code}: {e.read().decode()[:400]}")
        open(os.path.join(OUT, f"s{i}.mp3"), "wb").write(base64.b64decode(d["audio_base64"]))
        json.dump(words_from_alignment(d["alignment"]), open(os.path.join(OUT, f"s{i}.words.json"), "w"), ensure_ascii=False)
        print("siap", i)


if __name__ == "__main__":
    main()
