# Kitsui Belloz – iklan stickman 30s (TikTok 9:16)

Gaya sama macam iklan stickman Rumah Kampung: watak lidi SVG, kapsyen bold ikut suara, SFX & muzik dijana sendiri.

| Babak | Masa | Isi |
|---|---|---|
| 1 Hook | 0–5s | Close-up mangkuk tandas (najis kartun), "NAJIS KAU NORMAL KE TAK?!" |
| 2 Risau | 5–11s | Lelaki atas tandas pegang perut, kembung, berangin, "JANGAN ABAIKAN!" |
| 3 Produk | 11–19s | Kotak Kitsui Belloz berpusing, rutin 7 hari |
| 4 Desakan | 19–25s | Lelaki pegang produk, pandang kamera, "JANGAN TUNGGU" |
| 5 CTA | 25–30s | Hero shot spotlight, "KLIK LINK SEKARANG" |

## Jana semula
```
python3 vo_gen.py vo                 # suara sementara (Osman, ms-MY) -> vo/s1..5.mp3 + words.json
python3 vo_fit.py vo                 # muatkan dalam babak -> vo/track.wav + fit.json
python3 build.py vo/fit.json out/kitsui-belloz-30s.html
NODE_PATH=$(npm root -g) node render.js out/kitsui-belloz-30s.html x - 1 --sfx > sfx.json
python3 audio.py sfx.json vo/track.wav out/mix.wav
ffmpeg -i out/mix.wav -af loudnorm=I=-14:TP=-1.2 out/mix-norm.wav
NODE_PATH=$(npm root -g) node render.js out/kitsui-belloz-30s.html out/PREVIEW.mp4 out/mix-norm.wav 1   # 1080x1920
# final 4K: skala 2 -> 2160x3840
```

## Untuk final
- Suara ElevenLabs: ganti vo/s1..5.mp3 (guna endpoint with-timestamps untuk words.json), kemudian ulang dari vo_fit.py.
- Pembungkusan sebenar: letak gambar produk sebagai data URI dalam `PRODUCT_IMG` (anim.js). Kotak sekarang ialah placeholder.
