"""Placeholder VO for the preview (Microsoft Osman, ms-MY). Final render swaps in ElevenLabs.
Usage: python3 vo_gen.py vo [rate] [pitch]"""
import os, ssl, sys, json, asyncio
import edge_tts.communicate as _ec
_ec.SSL_CTX = ssl.create_default_context(cafile="/root/.ccr/ca-bundle.crt")
import edge_tts
LINES = json.load(open(os.path.join(os.path.dirname(__file__), "lines.json")))
out = sys.argv[1]; rate = sys.argv[2] if len(sys.argv) > 2 else "+12%"; pitch = sys.argv[3] if len(sys.argv) > 3 else "+6Hz"
async def one(i, text):
    c = edge_tts.Communicate(text, "ms-MY-OsmanNeural", rate=rate, pitch=pitch, boundary="WordBoundary", proxy=os.environ.get("HTTPS_PROXY"))
    words = []
    with open(f"{out}/s{i+1}.mp3", "wb") as fh:
        async for ch in c.stream():
            if ch["type"] == "audio": fh.write(ch["data"])
            elif ch["type"] == "WordBoundary": words.append([round(ch["offset"]/1e7, 3), round(ch["duration"]/1e7, 3), ch["text"]])
    return words
async def main():
    res = [await one(i, t) for i, t in enumerate(LINES)]
    json.dump(res, open(f"{out}/words.json", "w"), ensure_ascii=False)
asyncio.run(main())
