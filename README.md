# Video-Prop · Rumah Taman Jelutong (Fasa 2)

Empat footage pendek 9:16 (TikTok / Reels) dan empat poster hook, dipotong dari satu video tour rumah (73 s),
dibina dengan [HyperFrames](https://hyperframes.heygen.com) (HTML → video).

| # | Projek | Hook | Durasi |
|---|--------|------|--------|
| 1 | `videos/v1-owner-tak-pernah-duduk` | "Owner beli, tak pernah duduk." → tour penuh | 45.4 s |
| 2 | `videos/v2-plastik-belum-buang` | "Plastik pun tak buang." → keadaan rumah | 23.0 s |
| 3 | `videos/v3-1600-sqft` | 1,600 sqft + model 3D lot 23' × 70' → spec | 29.0 s |
| 4 | `videos/v4-boleh-lppsa-sjkp` | "LPPSA. Loan bank. SJKP." → kenapa berbaloi | 21.8 s |

Poster: `posters/p1…p4` (1080×1920, render dengan `hyperframes snapshot --at 1.9`).

## Cara ia dibina

- `tools/transcript.json` – transkrip Whisper large-v3 (word timestamps).
- `tools/segments.py` – ayat yang disimpan, dipotong pada senyap (jeda janggal, "Tu.", ulangan dan outro CapCut dibuang).
- `tools/build.py` – susunan setiap video, overlay, caption dan SFX → menjana setiap projek HyperFrames.
- `tools/components.py` – scene: hook 3D, tag bilik, kad poin, CTA, caption, model rumah Three.js.
- `tools/posters.py` – projek poster.

Semua teks berada dalam safe zone TikTok/Reels/Shorts (y 288–1248, x 120–888; x ≤ 780 di bawah y 840).

## Jalankan semula

```bash
npm i -g hyperframes@0.10.10
python3 tools/build.py && MASTER=/path/master.mp4 python3 tools/posters.py
tools/prepare_media.sh /path/master.mp4        # footage.mp4 tidak di-commit (72 MB)
cd videos/v1-owner-tak-pernah-duduk && hyperframes preview   # Studio
hyperframes render -q delivery -o v1.mp4
```

SFX: Pixabay Content License (lihat `shared/sfx/CREDITS.md`).
