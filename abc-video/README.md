# Video ABC untuk beg kuning

Video menegak 1080×1920, 85 saat. Dua watak blok 3D (Adi dan Mia) melompat dari platform ke platform, A sampai Z, kemudian mengajak ibu bapa tekan beg kuning. Watak dan dunia ini reka bentuk asal; tiada logo atau aset Roblox.

Video siap: `out/abc-beg-kuning.mp4`

## Ubah dan render semula

```bash
npm install
python3 voice.py A cta2    # jana semula klip tertentu sahaja (perlu ELEVENLABS_API_KEY, guna kredit)
python3 audio.py           # timeline.json + audio/mix.wav
node render.mjs            # lebih kurang 5 minit
node render.mjs stills semak 9 41.6 84    # gambar semakan pada saat tertentu
```

- `script.json`: ayat, perkataan setiap huruf dan suara. Padam klip lama dalam `audio/voice/` atau beri id-nya kepada `voice.py` selepas mengubah ayat.
- `models.js`: objek 3D setiap huruf dan watak. Jika tukar perkataan, tukar objeknya juga.
- `scene.js`: gerakan, kamera, dunia dan teks pada skrin.

Perlu `ffmpeg`, Python dengan `numpy`, dan Playwright.
