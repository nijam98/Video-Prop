# Buku bercakap (9:16, affiliate)

Format dan watak ikut `28-qada-solat` (branch `claude/wonderful-heisenberg-wv7f8y`), latar ruang tamu. Skrip daripada pengguna, dalam `lines.json`.
Suara: Shahrul - Smooth, Confident Sales, dengan tanda emosi, laju dan jeda sendiri untuk setiap babak. Baris 5 ialah suara buku (Aisyah), contoh sahaja; ganti dengan rakaman buku sebenar jika ada.
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final && python3 audio.py vo/final out/mix.wav
node render.js video out/PREVIEW-buku-bercakap.mp4 out/mix.wav 0.6667   # preview (ada label PREVIEW)
node render.js video out/FINAL-buku-bercakap.mp4 out/mix.wav 1          # 1080x1920
node poster.js poster.html out/COVER-buku-bercakap.png
```
Buku dalam lukisan ialah buku umum: kulit, tema dan kedudukan port cas belum disamakan dengan produk sebenar.
