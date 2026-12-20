# Freehold vs Leasehold: video stickman 9:16

Video TikTok menegak (1080×1920), animasi stickman 2D gaya "Bold poster", 5 scene, ~43 saat.

| Fail | Kegunaan |
|---|---|
| `storyboard.json` | Watak, pose, prop dan masa setiap scene (koordinat pentas 720×1280) |
| `extras.json` | Header setiap scene, gerakan kamera, warna kata kunci subtitle, bunyi impak |
| `video.template.html` | Pemain menegak: kamera zoom, header, subtitle tebal ikut perkataan |
| `build.py` | Bina halaman video + audio (suara, muzik upbeat sintetik, SFX) |
| `render.js` | Render bingkai dengan Playwright dan gabung audio dengan ffmpeg |
| `tts_elevenlabs.py` | Jana suara akhir ElevenLabs (perlu pelan berbayar) |
| `preview.mp4` | Preview 720×1280 dengan suara sementara (Microsoft Osman, ms-MY) |

## Cara render

```bash
python3 build.py preview && node render.js preview     # out/preview.mp4
python3 tts_elevenlabs.py                              # vo/final/*
python3 build.py final && node render.js final         # out/final.mp4
node render.js mix final                               # ubah audio sahaja
```

Tempoh scene dalam `storyboard.json` ditetapkan ikut suara preview. Selepas suara
ElevenLabs dijana, semak masa perkataan dalam `vo/final/*.words.json` dan laraskan
`duration` serta masa `at`/`appear` supaya animasi kekal sync dengan suara.
