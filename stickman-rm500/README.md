# Video stickman 2D: "RM500 Je, Dah Boleh Mula Beli Rumah Zero Deposit"

Animasi 9:16 (1080x1920, 30 fps, ±37 s, dengan VO wanita Melayu + penutup follow/like/share) ikut skrip `skrip/video-30s-rm500-zero-deposit.md`
(branch `claude/stoic-ptolemy-7tg4hn`), gaya kartun flat macam video rujukan "Rumah Bukit".

- `scene.html`: semua babak, watak dan teks (buka dalam browser untuk main terus)
- `render.js`: render frame ke MP4 (Playwright + ffmpeg)
- `vo_gen.py`: jana VO Bahasa Melayu (suara ms-MY-YasminNeural, edge-tts, kelajuan +6%, 96 kbps)
- `vo_fit.py`: pendekkan jeda VO + kira masa setiap perkataan (`vo/fit.json`)
- `vo/fit1..6.wav`: VO setiap babak (dah dipadankan)
- `audio.py`: campur VO + muzik + SFX sintetik (muzik placeholder; tukar dengan muzik berlesen)
- `out/PREVIEW-RM500-Zero-Deposit-Stickman-VO.mp4`: preview dengan suara

Durasi babak ikut panjang VO: 5.15 / 5.7 / 6.1 / 5.0 / 5.95 / 6.65 s + penutup 2.8 s (`dur` dalam `scene.html`, `DURS` dalam `audio.py`).

Bina semula:
```
python3 vo_gen.py /tmp/vo +6%  && python3 vo_fit.py /tmp/vo   # atau guna vo/ sedia ada
python3 audio.py /tmp/audio.wav vo
NODE_PATH=$(npm root -g) node render.js video /tmp/silent.mp4 30
ffmpeg -i /tmp/silent.mp4 -i /tmp/audio.wav -c:v copy -c:a aac -shortest out/PREVIEW-RM500-Zero-Deposit-Stickman-VO.mp4
```
Font: Fredoka (SIL OFL).
