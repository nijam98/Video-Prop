import certifi; certifi.where=lambda: '/root/.ccr/ca-bundle.crt'
import asyncio, json, edge_tts
SCENES = [
 ("s1", "Rumah freehold dengan leasehold... nampak macam sama. Tapi sebenarnya, ada satu perbezaan besar, yang pembeli wajib tahu!", "+20%", "-3Hz"),
 ("s2", "Freehold bermaksud pegangan bebas, tanpa had tempoh pajakan tertentu. Maksudnya, tiada tarikh tamat pajakan, macam leasehold.", "+28%", "+0Hz"),
 ("s3", "Leasehold pula, ialah pegangan pajakan untuk tempoh tertentu. Kebiasaannya, sembilan puluh sembilan tahun! Bila tempoh semakin pendek, urusan jual beli dan pembiayaan, boleh jadi lebih mencabar.", "+32%", "-2Hz"),
 ("s4", "Tapi, jangan salah faham! Bukan semua rumah leasehold tak bagus. Kau kena tengok baki pajakan, lokasi, harga, dan potensi hartanah.", "+30%", "+0Hz"),
 ("s5", "Jadi, kalau kau ada pilihan... freehold, atau leasehold? Mana satu pilihan kau? Cuba komen dekat bawah!", "+28%", "+4Hz"),
]
async def one(sid, text, rate, pitch):
    c = edge_tts.Communicate(text, "ms-MY-OsmanNeural", rate=rate, pitch=pitch, boundary="WordBoundary")
    words = []
    with open(f"{sid}.mp3", "wb") as f:
        async for ch in c.stream():
            if ch["type"] == "audio": f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                words.append({"w": ch["text"], "t": ch["offset"]/1e7, "d": ch["duration"]/1e7})
    json.dump(words, open(f"{sid}.words.json", "w"), ensure_ascii=False)
async def main():
    for s in SCENES: await one(*s)
asyncio.run(main())
