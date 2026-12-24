# Video Bella Park

Animasi blok 3D 45 saat (1080×1920, 30 fps). Skrip dan prompt penuh: [SKRIP.md](SKRIP.md).

```bash
npm install                                   # three.js, esbuild, font (perlu Playwright + Chromium)
python3 src/voice_elevenlabs.py --check       # semak kredit
python3 src/voice_elevenlabs.py               # jana 4 take setiap baris, pilih yang terbaik (~3,700 kredit)
python3 src/audio.py                          # muzik + SFX + mix, dan data gerak mulut (perlu numpy, scipy, faster-whisper)
python3 src/audio.py --tanpa-suara            # pilihan: mix tanpa dialog
npm run video -- out/bella-park.mp4 4         # render (4 = bilangan proses)
npm run still -- 0.6,21.4,42.9 out/still      # gambar pegun pada saat tertentu
```

- `timeline.json`: dialog, emosi dan masa setiap baris.
- `src/main.js`: shot, lakonan, kamera, teks. `src/characters.js`: watak. `src/set.js`: kafe, studio, produk, kesan.
- `assets/`: botol dan kotak dipotong terus daripada gambar produk (`src/cut_product.py`).
- `audio/vo/` tak disimpan dalam git.
