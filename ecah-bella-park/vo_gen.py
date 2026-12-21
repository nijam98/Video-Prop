"""Voice lines for the Ecah x Bella Park stickman ad, with free Microsoft Edge voices (ms-MY).
Usage: python3 vo_gen.py vo
Each line in lines.json can set "rate" and "pitch" to push the emotion of that line.
Writes vo/l01.mp3 .. vo/lNN.mp3 and vo/words.json  ([[start, dur, word], ...] per line)."""
import os, ssl, sys, json, asyncio

HERE = os.path.dirname(os.path.abspath(__file__))
LINES = json.load(open(f"{HERE}/lines.json"))
out = sys.argv[1]
os.makedirs(out, exist_ok=True)

VOICE = {"E": "ms-MY-YasminNeural",   # Ecah (free Malay female voice)
         "BF": "ms-MY-OsmanNeural",    # abang (free Malay male voice)
         "M": "ms-MY-YasminNeural"}    # mak mertua: same free voice, lower and slower (see lines.json)


async def edge_one(i, ln):
    import edge_tts.communicate as _ec
    ca = "/root/.ccr/ca-bundle.crt"
    if os.path.exists(ca): _ec.SSL_CTX = ssl.create_default_context(cafile=ca)
    import edge_tts
    c = edge_tts.Communicate(ln["text"], VOICE[ln["who"]], rate=ln.get("rate", "+0%"), pitch=ln.get("pitch", "+0Hz"),
                             boundary="WordBoundary", proxy=os.environ.get("HTTPS_PROXY"))
    words = []
    with open(f"{out}/l{i+1:02d}.mp3", "wb") as fh:
        async for ch in c.stream():
            if ch["type"] == "audio": fh.write(ch["data"])
            elif ch["type"] == "WordBoundary": words.append([round(ch["offset"] / 1e7, 3), round(ch["duration"] / 1e7, 3), ch["text"]])
    return words


async def main():
    res = []
    for i, ln in enumerate(LINES):
        w = await edge_one(i, ln)
        print(i + 1, ln["who"], len(w), "words", [x[2] for x in w])
        res.append(w)
    json.dump(res, open(f"{out}/words.json", "w"), ensure_ascii=False)

asyncio.run(main())
