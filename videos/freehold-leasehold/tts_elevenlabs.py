"""Generate the final ElevenLabs voice (one file per scene) with word timings.

  ELEVENLABS_API_KEY=... python3 tts_elevenlabs.py [voice_id] [model_id]

Writes vo/final/s1.mp3 .. s5.mp3 and s1.words.json .. s5.words.json, which
build.py final then uses. Needs a paid ElevenLabs plan: free accounts cannot
use Voice Library voices through the API. About 640 characters in total.
"""
import base64, json, os, sys, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "vo", "final")
VOICE = sys.argv[1] if len(sys.argv) > 1 else "4tIOhnhjaEJdOZjaiV4G"  # Zain - Smooth Malay Commercial Ads
MODEL = sys.argv[2] if len(sys.argv) > 2 else "eleven_multilingual_v2"
KEY = os.environ["ELEVENLABS_API_KEY"]

# (text, stability, style, speed): lower stability + higher style = more expressive
SCENES = [
    ("Rumah freehold dengan leasehold... nampak macam sama. Tapi sebenarnya, ada SATU PERBEZAAN BESAR, yang pembeli wajib tahu!", 0.35, 0.55, 1.0),
    ("Freehold bermaksud pegangan bebas, tanpa had tempoh pajakan tertentu. Maksudnya, tiada tarikh tamat pajakan, macam leasehold.", 0.45, 0.4, 1.08),
    ("Leasehold pula, ialah pegangan pajakan untuk tempoh tertentu. Kebiasaannya, sembilan puluh sembilan tahun! Bila tempoh semakin pendek, urusan jual beli dan pembiayaan, boleh jadi lebih mencabar.", 0.35, 0.55, 1.1),
    ("Tapi, JANGAN SALAH FAHAM! Bukan semua rumah leasehold tak bagus. Kau kena tengok baki pajakan, lokasi, harga, dan potensi hartanah.", 0.4, 0.5, 1.08),
    ("Jadi, kalau kau ada pilihan... freehold, atau leasehold? Mana satu pilihan kau? Cuba komen dekat bawah!", 0.3, 0.6, 1.08),
]


def words_from_alignment(al):
    chars, st, en = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
    words, cur, t0, t1 = [], "", None, None
    for c, s, e in zip(chars, st, en):
        if c.isalnum() or c in "-'":
            if not cur:
                t0 = s
            cur += c
            t1 = e
        elif cur:
            words.append({"w": cur, "t": t0, "d": t1 - t0})
            cur = ""
    if cur:
        words.append({"w": cur, "t": t0, "d": t1 - t0})
    return words


os.makedirs(OUT, exist_ok=True)
for i, (text, stab, style, speed) in enumerate(SCENES, 1):
    body = {"text": text, "model_id": MODEL,
            "voice_settings": {"stability": stab, "similarity_boost": 0.8, "style": style,
                               "use_speaker_boost": True, "speed": speed}}
    if MODEL != "eleven_multilingual_v2":
        body["language_code"] = "ms"
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128",
        data=json.dumps(body).encode(), headers={"xi-api-key": KEY, "Content-Type": "application/json"})
    with urllib.request.urlopen(req) as r:
        d = json.load(r)
    open(os.path.join(OUT, f"s{i}.mp3"), "wb").write(base64.b64decode(d["audio_base64"]))
    words = words_from_alignment(d.get("normalized_alignment") or d["alignment"])
    json.dump(words, open(os.path.join(OUT, f"s{i}.words.json"), "w"), ensure_ascii=False)
    print(f"s{i}: {len(words)} words, ends {words[-1]['t'] + words[-1]['d']:.2f}s")
