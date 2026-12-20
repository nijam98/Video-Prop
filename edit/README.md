# Edit video Langkawi dual key (HyperFrames)

- `transcripts/`: transkrip Whisper large-v3 (masa setiap perkataan) bagi IMG_1648.MOV dan IMG_1649.MOV
- `scripts/edl.py` → `edl.json`: senarai potongan 5 video (potongan disnap ke senyap, tiada footage berulang antara video)
- `scripts/specs.py`: overlay, grafik dan sound effect setiap video (masa dalam saat)
- `scripts/gen.py`: jana projek HyperFrames (`index.html` + `compositions/`) bagi setiap video
- **Versi 45 saat (semasa):** `scripts/edl2.py` → `edl2.json` (beat setiap ruang, semua ruang tingkat bawah + atas),
  `scripts/specs2.py` (overlay/SFX dengan masa relatif kepada beat, cth. `@bilik3+0.2`), `scripts/gen2.py` (jana projek, label ruang gaya berbeza setiap video:
  V1 pil, V2 kaunter 01/13, V3 senarai semak tingkat, V4 serif, V5 indeks No.01). Setiap video bermula dengan shot hadapan rumah yang berbeza.
  Jalankan: `python3 -I edl2.py v1_a.wav v2_a.wav edl2.json` kemudian `PYTHONPATH=. python3 gen2.py <folder projek>`
- `scripts/posters.py` + `shoot.cjs`: 5 poster hook 1080x1920
- Poster: `output/poster/`. Video MP4 (draf/akhir) disimpan di `output/preview/`, tidak dimasukkan dalam git kerana saiznya besar.
- **Pencahayaan & suara (versi akhir):** `scripts/regrade.sh` jana semula footage daripada sumber 4K HDR dengan tonemap lebih terang
  (mobius + kontras/saturasi + penajaman). `scripts/voice_clean.sh` bersihkan suara daripada audio asal 48 kHz: potong frekuensi rendah yang
  "bergema", tambah kejelasan 3–6 kHz, buang bunyi latar, expander untuk pendekkan gema bilik, dan kompresor; kelantangan −15 LUFS.
  `scripts/render_final.sh` render akhir (`-q delivery`) ke `output/final/`.

