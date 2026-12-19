# Edit video Langkawi dual key (HyperFrames)

- `transcripts/`: transkrip Whisper large-v3 (masa setiap perkataan) bagi IMG_1648.MOV dan IMG_1649.MOV
- `scripts/edl.py` → `edl.json`: senarai potongan 5 video (potongan disnap ke senyap, tiada footage berulang antara video)
- `scripts/specs.py`: overlay, grafik dan sound effect setiap video (masa dalam saat)
- `scripts/gen.py`: jana projek HyperFrames (`index.html` + `compositions/`) bagi setiap video
- `scripts/posters.py` + `shoot.cjs`: 5 poster hook 1080x1920
- Poster: `output/poster/`. Video MP4 (draf/akhir) disimpan di `output/preview/`, tidak dimasukkan dalam git kerana saiznya besar.
