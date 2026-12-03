# Episod 1 — Rumah Sama, Bayar Kurang (stickman, BM)

Pipeline:
1. `python3 tts.py` — suara ElevenLabs per baris (`script.json`), dicache; perlu `ELEVENLABS_API_KEY`.
2. `python3 timeline.py` — susun masa babak, SFX, envelope mulut → `timeline.json`, `audio/mix.wav`.
3. `python3 build.py --render` — bundle `anim.js` → `out/render.html` (`build.py` tanpa flag → `out/player.html` dengan audio).
4. `node render.js --scale 0.5 --fps 24 --out out/preview_ep1.mp4` (preview) atau
   `node render.js --scale 1 --fps 30 --out out/final_ep1.mp4` (final 1080x1920).
