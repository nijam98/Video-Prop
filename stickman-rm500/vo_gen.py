import os, ssl, edge_tts.communicate as _ec
_ec.SSL_CTX = ssl.create_default_context(cafile="/root/.ccr/ca-bundle.crt")
import aiohttp
_orig_send = aiohttp.ClientWebSocketResponse.send_str
async def _send(self, data, *a, **k):  # ask for the higher-bitrate stream (clearer voice)
    return await _orig_send(self, data.replace("audio-24khz-48kbitrate-mono-mp3", "audio-24khz-96kbitrate-mono-mp3"), *a, **k)
aiohttp.ClientWebSocketResponse.send_str = _send
import asyncio, json, sys, edge_tts
LINES = [
 "RM500. Itu je modal awal untuk mula beli rumah sendiri.",
 "Gaji habis bayar sewa. Nak kumpul deposit puluh ribu? Memang tak sempat.",
 "Rupanya ada projek zero deposit. Downpayment 10% tu, ditanggung pemaju.",
 "Bayar booking RM500 je. Kos guaman pun ditanggung.",
 "Ansuran bulanan lebih kurang sama dengan sewa. Bezanya, rumah tu awak punya.",
 "Nak tahu awak layak ke tak? DM RUMAH sekarang. Semak kelayakan, percuma.",
]
out = sys.argv[1]; rate = sys.argv[2] if len(sys.argv) > 2 else "+0%"; VOICE = sys.argv[3] if len(sys.argv) > 3 else "ms-MY-OsmanNeural"
async def one(i, text):
    c = edge_tts.Communicate(text.replace("RM500", "R M lima ratus"), VOICE, rate=rate, boundary="WordBoundary", proxy=os.environ.get("HTTPS_PROXY"))
    words = []
    with open(f"{out}/s{i+1}.mp3", "wb") as fh:
        async for ch in c.stream():
            if ch["type"] == "audio": fh.write(ch["data"])
            elif ch["type"] == "WordBoundary": words.append([ch["offset"]/1e7, ch["duration"]/1e7, ch["text"]])
    return words
async def main():
    res = [await one(i, t) for i, t in enumerate(LINES)]
    json.dump(res, open(f"{out}/words.json", "w"), ensure_ascii=False, indent=0)
asyncio.run(main())
