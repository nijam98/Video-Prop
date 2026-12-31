# Jom kenali jenis-jenis rumah (9:16)

Format, kit, watak, logo dan CTA ikut `39-refinance-lppsa-bank` (branch `claude/project-thread-qu5lar`). Suara Shahrul; babak CTA guna rakaman yang sama. Skrip dalam `lines.json` ditulis semula daripada isi video rujukan.

```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node helaian.js                                   # semak gambar setiap babak
node render.js video out/FINAL-jenis-jenis-rumah.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-jenis-jenis-rumah.png
```

## Isi video rujukan
Landed (rumah bertanah), teres (kongsi dinding kiri kanan; intermediate, end lot, corner lot), semi-D (satu dinding), kluster (kumpulan unit, ada yang kongsi sisi dan belakang), banglo (tiada dinding kongsi), townhouse (ada yang dua kediaman satu bangunan), flat/apartment/kondo (kemudahan bersama). Landed boleh juga hak milik strata. Semak geran, keluasan, pelan dan yuran sebelum beli.
