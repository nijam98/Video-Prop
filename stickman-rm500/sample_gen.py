import os, ssl, sys, asyncio, aiohttp, edge_tts, edge_tts.communicate as _ec
_ec.SSL_CTX = ssl.create_default_context(cafile="/root/.ccr/ca-bundle.crt")
_orig = aiohttp.ClientWebSocketResponse.send_str
async def _send(self, d, *a, **k): return await _orig(self, d.replace("audio-24khz-48kbitrate-mono-mp3", "audio-24khz-96kbitrate-mono-mp3"), *a, **k)
aiohttp.ClientWebSocketResponse.send_str = _send
TXT = "R M lima ratus. Itu je modal awal untuk mula beli rumah sendiri. Nak tahu awak layak ke tak? DM RUMAH sekarang. Semak kelayakan, percuma."
OPTS = [  # name, voice, rate, pitch
 ("1-yasmin-standard", "ms-MY-YasminNeural", "+0%", "+0Hz"),
 ("2-yasmin-ceria", "ms-MY-YasminNeural", "+4%", "+12Hz"),
 ("3-emma-multilingual", "en-US-EmmaMultilingualNeural", "+0%", "+0Hz"),
 ("4-ava-multilingual", "en-US-AvaMultilingualNeural", "+0%", "+0Hz"),
 ("5-gadis-indonesia", "id-ID-GadisNeural", "+0%", "+0Hz"),
 ("6-osman-lelaki", "ms-MY-OsmanNeural", "+0%", "+0Hz"),
]
async def main(out):
    for name, v, r, p in OPTS:
        for attempt in range(3):
            try:
                await edge_tts.Communicate(TXT, v, rate=r, pitch=p, proxy=os.environ.get("HTTPS_PROXY")).save(f"{out}/{name}.mp3"); break
            except Exception as e: print(name, "retry", type(e).__name__); await asyncio.sleep(2)
asyncio.run(main(sys.argv[1]))
