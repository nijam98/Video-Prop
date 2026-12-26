# SJKP untuk peniaga khemah dan pasar malam (9:16)

Gaya, suara (Shahrul) dan latar langit biru sama dengan `13-landed-vs-apartment` (video gaji 6K). Skrip penuh dalam `SKRIP.md`.
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-sjkp-peniaga.mp4 out/mix.wav 1
```
Sumber (disemak 24 Dis 2026):
- RM20 bilion, 80,000 pembeli rumah pertama, "individu bekerja sendiri serta usahawan mikro": Ucapan Belanjawan 2027, perenggan 55 dan ms. 119-120. https://belanjawan.mof.gov.my/pdf/belanjawan2027/ucapan/ub27.pdf
- Had RM500,000 (Rumah Inklusif) dan RM360,000 (SJKP MADANI, rumah bawah RM300,000): dokumen sama, ms. 120. Tempoh 35 tahun: https://www.sjkp.com.my/skim-my/skim-hcgs
- Warganegara, 18 tahun, rumah pertama untuk didiami, CCRIS, 65% pendapatan kasar: https://www.sjkp.com.my/skim-my/kelayakan
- Dokumen dan pihak yang boleh sahkan surat: https://www.sjkp.com.my/skim-my/dokumen-diperlukan
- Mohon di cawangan bank, bukan di pejabat SJKP: https://www.sjkp.com.my/soalan-lazim
- "Peniaga pasar malam" tidak disebut khusus dalam sumber; kelayakan datang daripada kategori bekerja sendiri / pendapatan tidak tetap.
- Income tax: sjkp.com.my menyenaraikan "Cukai Pendapatan/ Penyata KWSP Terkini" dan tidak menyebut SSM. Tiada sumber yang mengesahkan penyata bank + SSM sahaja memadai, jadi video guna ayat "masih boleh cuba" dan nota kecil bahawa bank mungkin minta dokumen lain.

Cover TikTok: `node cover.js` -> `out/COVER-tiktok-sjkp.png` / `.jpg` (teks utama dalam potongan 3:4 grid profil).
