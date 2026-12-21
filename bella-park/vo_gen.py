"""Voice lines for the Bella Park stickman ad.
Usage:
  python3 vo_gen.py vo edge     # temporary preview voices (Microsoft ms-MY Osman / Yasmin)
  python3 vo_gen.py vo eleven   # ElevenLabs (needs ELEVENLABS_API_KEY + enough characters)
Writes vo/l01.mp3 .. vo/lNN.mp3 and vo/words.json  ([[start, dur, word], ...] per line)."""
import os, ssl, sys, json, base64, asyncio, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
LINES = json.load(open(f"{HERE}/lines.json"))
out, engine = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else "edge")
os.makedirs(out, exist_ok=True)

# ---- temporary preview voices (edge-tts) ----
EDGE = {  # who: (voice, rate, pitch). No big pitch shifts: they make the voice sound synthetic.
    "N":  ("ms-MY-OsmanNeural",  "+6%",  "+0Hz"),   # narrator
    "BF": ("ms-MY-OsmanNeural",  "-2%",  "-3Hz"),   # boyfriend: a touch slower and lower
    "E":  ("ms-MY-YasminNeural", "+4%",  "+3Hz"),   # Ecah
}
# ---- ElevenLabs voices (final). Change ids here. ----
ELEVEN = {
    "N":  "1uDSnuWUOvbosqTWAzfW",  # Shahrul - Energetic Social Media Creator (Malay)
    "BF": "NHFTLozDZneDWyQjRGAO",  # Ashraf - Conversational Malay
    "E":  "INmScOFtmeMGA4p0XRr1",  # Nurin - Friendly, Youthful and Cheerful (Malay; add to My Voices first)
}
ELEVEN_MODEL = "eleven_multilingual_v2"
SETTINGS = {"N": (0.35, 0.8, 0.55), "BF": (0.4, 0.8, 0.5), "E": (0.35, 0.8, 0.6)}  # stability, similarity, style


async def edge_one(i, ln):
    import edge_tts.communicate as _ec
    _ec.SSL_CTX = ssl.create_default_context(cafile="/root/.ccr/ca-bundle.crt")
    import edge_tts
    v, rate, pitch = EDGE[ln["who"]]
    c = edge_tts.Communicate(ln["text"], v, rate=rate, pitch=pitch, boundary="WordBoundary", proxy=os.environ.get("HTTPS_PROXY"))
    words = []
    with open(f"{out}/l{i+1:02d}.mp3", "wb") as fh:
        async for ch in c.stream():
            if ch["type"] == "audio": fh.write(ch["data"])
            elif ch["type"] == "WordBoundary": words.append([round(ch["offset"] / 1e7, 3), round(ch["duration"] / 1e7, 3), ch["text"]])
    return words


def eleven_one(i, ln):
    key = os.environ["ELEVENLABS_API_KEY"]
    st, sim, sty = SETTINGS[ln["who"]]
    body = json.dumps({"text": ln["text"], "model_id": ELEVEN_MODEL, "language_code": "ms",
                       "voice_settings": {"stability": st, "similarity_boost": sim, "style": sty, "use_speaker_boost": True}}).encode()
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{ELEVEN[ln['who']]}/with-timestamps?output_format=mp3_44100_128",
                                 data=body, headers={"xi-api-key": key, "Content-Type": "application/json"})
    d = json.load(urllib.request.urlopen(req, timeout=120))
    open(f"{out}/l{i+1:02d}.mp3", "wb").write(base64.b64decode(d["audio_base64"]))
    al = d["alignment"]; ch, s, e = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
    words, cur, w0, w1 = [], "", None, None
    for c, a, b in zip(ch + [" "], s + [0], e + [0]):
        if c.isspace():
            if cur: words.append([round(w0, 3), round(w1 - w0, 3), cur])
            cur = ""
        else:
            if not cur: w0 = a
            cur += c; w1 = b
    return words


async def main():
    res = []
    for i, ln in enumerate(LINES):
        w = await edge_one(i, ln) if engine == "edge" else eleven_one(i, ln)
        print(i + 1, ln["who"], len(w), "words")
        res.append(w)
    json.dump(res, open(f"{out}/words.json", "w"), ensure_ascii=False)

asyncio.run(main())
