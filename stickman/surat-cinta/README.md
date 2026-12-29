# Animasi stickman: Surat Cinta dari Tuhan

Video jualan TikTok 9:16 (57 saat). Hasil akhir: `surat-cinta-stickman.mp4`.

- `rig.js`: watak stickman dan prop
- `scenes.js`: 8 babak, kapsyen dan masa potongan
- `timing.json`: masa setiap perkataan dalam suara
- `audio/`: suara dan muzik (dijana dengan ElevenLabs)

Render semula (perlu Playwright dan ffmpeg):

```bash
NODE_PATH=$(npm root -g) node render.js video surat-cinta-stickman.mp4 audio/suara.mp3 audio/muzik.mp3
```
