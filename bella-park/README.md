# Bella Park Perfume: iklan stickman (TikTok 9:16)

Gaya sama macam iklan stickman Kitsui Belloz: watak lidi SVG, kapsyen bold ikut suara (warna ikut siapa bercakap), SFX & muzik dijana sendiri.

| Babak | Isi |
|---|---|
| 1 Romantik → pelik | Ecah & boyfriend dating di kafe, "TAK SAMPAI 10 MINIT?!", boyfriend lari balik |
| 2 Rahsia | Spotlight Ecah, "BADAN DIA BERBAU!", close-up boyfriend tutup hidung + bendera putih "SURRENDER", skrin belah "Ecah tak tahu / boyfriend saja tahu" |
| 3 Hadiah | Kotak hadiah, "AWWW!", produk Bella Park (gambar sebenar) zoom penuh skrin, Ecah spray, "MASALAH SELESAI!" |
| 4 Plot twist | "PLOT TWIST!" + hati pecah, boyfriend baru sado + kaya, duit jatuh |
| 5 Punchline + CTA | Boyfriend lama sedih bawah awan hujan, kemudian hero shot Bella Park "TETAP SETIA" + butang "DAPATKAN SEKARANG" |

Panjang video ikut suara (sekarang ~48 s). Ayat dalam `lines.json` dipendekkan supaya video bawah 1 minit.

## Jana semula
```
python3 vo_gen.py vo edge            # suara sementara (Osman / Yasmin, ms-MY) -> vo/l01..l17.mp3 + words.json
python3 vo_gen.py vo eleven          # suara ElevenLabs (perlu ELEVENLABS_API_KEY & kredit cukup, ~1,300 aksara)
python3 vo_fit.py vo 1.08            # susun baris ikut babak -> vo/track.wav + fit.json (masa babak ikut suara)
python3 build.py vo/fit.json out/bella-park.html
NODE_PATH=$(npm root -g) node render.js out/bella-park.html x - 1 --sfx > sfx.json
ffmpeg -i vo/track.wav -af "highpass=f=75,equalizer=f=180:t=q:w=1:g=2.5,equalizer=f=3000:t=q:w=1.5:g=-1.5,equalizer=f=7000:t=q:w=2:g=-3.5,aecho=0.8:0.6:23|41:0.07|0.045,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120" vo/track-warm.wav
python3 audio.py sfx.json vo/fit.json vo/track-warm.wav out/mix.wav
ffmpeg -i out/mix.wav -af loudnorm=I=-14:TP=-1.2 -ar 44100 out/mix-norm.wav
NODE_PATH=$(npm root -g) node render.js out/bella-park.html out/PREVIEW.mp4 out/mix-norm.wav 1   # 1080x1920
# final 4K: skala 2 -> 2160x3840
```

## Suara ElevenLabs
ID suara untuk setiap watak ada dalam `vo_gen.py` (`ELEVEN`): narator Shahrul, boyfriend Ashraf. Ecah: Nurin dari Voice Library (perlu tambah ke My Voices dulu). Contoh suara: `out/CONTOH-Suara-ElevenLabs.mp3`. Semua animasi, kapsyen dan SFX ikut masa perkataan dari endpoint `with-timestamps`, jadi tukar suara tak perlu ubah animasi.

`product.webp` dipotong dari gambar listing produk (botol + kotak).
