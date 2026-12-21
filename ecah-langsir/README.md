# Ecah & Kain Langsir: komedi stickman (TikTok 9:16)

Gaya sama macam iklan stickman Bella Park / Kitsui Belloz: watak lidi SVG, kapsyen bold ikut suara, SFX & muzik dijana sendiri.
Suara **percuma**: Microsoft Edge TTS `ms-MY-YasminNeural` (Ecah) dan `ms-MY-OsmanNeural` (abang). Tiada API key.

Watak: Ecah, wanita Melayu 25-28 tahun, rambut gelap paras bahu, anting-anting gelung, baju kasual (top ungu + seluar jeans lebar + kasut putih).

| Babak | Emosi | Isi |
|---|---|---|
| 1 | Terkejut, geram | Buka parcel: order dress, dapat "kain langsir". Kamera zoom ke muka, "HAH?!", kad ORDER vs DAPAT, "SELLER!!!" (asap telinga, skrin bergegar) |
| 2 | Sedih, nak menangis | Duduk di sofa dalam gelap, hujan, bibir menggeletar, fikir bakal mak mentua (8 MLM), kalendar 14 hari, hati patah |
| 3 | Curiga → terkejut | Kanta pembesar, zoom ke zip, lengan & butang muncul, kain berpusing jadi dress: "RUPANYA MEMANG DRESS!" |
| 4 | Glamor, yakin | Pentas, flash kamera, kibas rambut, kenyit mata: CANTIK / ANGGUN / MACAM ARTIS, "CONFIRM TERPIKAT!" |
| 5 | Menggoda → terkejut lawak | Di rumah mak mentua, Ecah berdiri depan langsir... corak sama! Abang tak nampak dia. "SEDONDON DENGAN LANGSIR MAK!" |

Panjang ikut suara (sekarang ~43 s). Emosi setiap baris dikawal dengan `rate` / `pitch` / `pause` dalam `lines.json`.

## Jana semula
```
pip install edge-tts
python3 vo_gen.py vo                 # suara percuma -> vo/l01..l14.mp3 + words.json
python3 vo_fit.py vo 1.04            # susun baris ikut babak -> vo/track.wav + fit.json
python3 build.py vo/fit.json out/ecah.html
NODE_PATH=$(npm root -g) node render.js out/ecah.html x - 1 --sfx > sfx.json
ffmpeg -i vo/track.wav -af "highpass=f=75,equalizer=f=180:t=q:w=1:g=2.5,equalizer=f=3000:t=q:w=1.5:g=-1.5,equalizer=f=7000:t=q:w=2:g=-3.5,aecho=0.8:0.6:23|41:0.07|0.045,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120" vo/track-warm.wav
python3 audio.py sfx.json vo/fit.json vo/track-warm.wav out/mix.wav
ffmpeg -i out/mix.wav -af loudnorm=I=-14:TP=-1.2 -ar 44100 out/mix-norm.wav
NODE_PATH=$(npm root -g) node render.js out/ecah.html out/PREVIEW-Ecah-Kain-Langsir.mp4 out/mix-norm.wav 1   # 1080x1920
# final 4K: skala 2 -> 2160x3840
```
