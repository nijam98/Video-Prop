# Video-Prop — siri stickman BM (Ali, Abu, Halimah)

- `shared/` — enjin dikongsi: `lib.js` (watak, prop, sari kata), `tts.py` (ElevenLabs), `timeline.py`, `build.py`, `render.js`, fon.
- `ep1/`, `ep2/` — setiap episod: `script.json` (dialog, suara, pad babak, SFX) dan `scenes.js`.

Langkah untuk episod `epN` (perlu `ELEVENLABS_API_KEY`):
```
python3 shared/tts.py epN
python3 shared/timeline.py epN
python3 shared/build.py epN --render
node shared/render.js epN --scale 0.5 --fps 24 --out out/preview_epN.mp4   # preview
node shared/render.js epN --scale 1 --fps 30 --out out/final_epN.mp4       # final 1080x1920
```
