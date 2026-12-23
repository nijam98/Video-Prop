"""Suara sementara untuk preview (Microsoft Osman, ms-MY). Bukan ElevenLabs."""
import asyncio, json, os, sys
if os.path.exists("/root/.ccr/ca-bundle.crt"):
    import certifi; certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts
HERE = os.path.dirname(os.path.abspath(__file__))
SCENES = [(f"s{i}", x["teks"], x["edge_rate"], x["edge_pitch"]) for i, x in enumerate(json.load(open(os.path.join(HERE, "..", "..", "lines.json"))), 1)]
async def one(sid, text, rate, pitch):
    c = edge_tts.Communicate(text, "ms-MY-OsmanNeural", rate=rate, pitch=pitch, boundary="WordBoundary")
    words = []
    with open(os.path.join(HERE, sid + ".mp3"), "wb") as f:
        async for ch in c.stream():
            if ch["type"] == "audio": f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                words.append({"w": ch["text"], "t": round(ch["offset"]/1e7, 3), "d": round(ch["duration"]/1e7, 3)})
    json.dump(words, open(os.path.join(HERE, sid + ".words.json"), "w"), ensure_ascii=False)
    print(sid, " ".join(f"{w['w']}@{w['t']:.1f}" for w in words), "| end", round(words[-1]["t"]+words[-1]["d"], 2))
async def main(): await asyncio.gather(*(one(*s) for s in SCENES))
asyncio.run(main())
