# Beli rumah siap atau bina sendiri (9:16)

Format, kit, watak, logo dan CTA ikut `40-jenis-jenis-rumah` (branch `claude/project-thread-vbjcyv`). Suara Shahrul; CTA: klik website di bio. Skrip dalam `lines.json`.

```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node helaian.js                                   # semak gambar setiap babak
node render.js video out/FINAL-beli-atau-bina.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-beli-atau-bina.png
```

## Sumber fakta
- Kos bina RM170 hingga RM300 sekaki persegi: PKPM dalam Free Malaysia Today, 21 Mei 2026 (Kelantan RM170-180, Kuala Lumpur boleh cecah RM250-300). RumahHQ 2026: RM180-250 di Selangor dan KL.
  https://www.freemalaysiatoday.com/category/nation/2026/05/21/higher-diesel-prices-raise-construction-costs-up-to-15
  https://blog.rumahhq.com/?p=104750
- 9 hingga 18 bulan dari kelulusan sampai CCC, dan bayaran loan ikut peringkat: https://blog.nextsix.com/building-on-your-own-land-in-malaysia-approvals-ccc-financing-guide
- Contoh kiraan (andaian sendiri): tanah RM80,000 + 1,000 kps x RM200 = RM200,000, baki RM20,000.
