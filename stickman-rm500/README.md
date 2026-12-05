# Video stickman 2D: "RM500 Je, Dah Boleh Mula Beli Rumah Zero Deposit"

Animasi 9:16 (1080x1920, 30 fps, 30 s) ikut skrip `skrip/video-30s-rm500-zero-deposit.md`
(branch `claude/stoic-ptolemy-7tg4hn`), gaya kartun flat macam video rujukan "Rumah Bukit".

- `scene.html`: semua babak, watak dan teks (buka dalam browser untuk main terus)
- `render.js`: render frame ke MP4 (Playwright + ffmpeg)
- `audio.py`: muzik + SFX sintetik (placeholder; tukar dengan muzik berlesen + VO)
- `out/PREVIEW-RM500-Zero-Deposit-Stickman.mp4`: preview

Bina semula:
```
python3 audio.py /tmp/audio.wav
NODE_PATH=$(npm root -g) node render.js video /tmp/silent.mp4 30
ffmpeg -i /tmp/silent.mp4 -i /tmp/audio.wav -c:v copy -c:a aac -shortest out/PREVIEW-RM500-Zero-Deposit-Stickman.mp4
```
Font: Fredoka (SIL OFL).
