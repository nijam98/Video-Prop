# LPPSA vs SJKP: 4 pusingan di KLCC (9:16)

Versi baru `6-sjkp-vs-lppsa`. Watak, kad, kapsyen dan CTA ikut siri yang sama. Tiada logo (permintaan pemilik). Yang baru:
- `klcc.js`: latar Menara Berkembar KLCC (tetap untuk semua babak), Menara KL, awan dan air pancut bergerak. `klcc(1)` = versi malam (belum diguna).
- Suara: Shahrul - Smooth, Confident Sales (ElevenLabs), pilihan pemilik. Video lain guna Shahrul - Energetic Social Media Creator.
- Mulut watak ikut suara: `mulut.js` dijana oleh `audio.py`; aktif bila `look` ada nilai ketiga (`[x, y, 1]`).
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.1 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-lppsa-vs-sjkp-klcc.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-lppsa-vs-sjkp-klcc.png
```
Fakta, disemak 28 Dis 2026 melalui ringkasan carian (laman rasmi LPPSA dan SJKP tidak dibuka, jadi sahkan semula):
- LPPSA RM1 juta dan permohonan kedua mulai 4 Okt 2026; 4% bagi RM750k pertama, 4.5% bagi baki: https://ecentral.my/lppsa-kedua-2026/ , https://www.thestar.com.my/business/business-news/2026/09/30/higher-lppsa-financing-ceiling-seen-supporting-homeownership-property-market
- SJKP: jaminan pinjaman bank untuk rumah pertama yang didiami, pendapatan tetap atau bekerja sendiri: https://www.sjkp.com.my/skim-my/kelayakan (disemak dalam `22-apa-itu-sjkp`)
- Had SJKP ikut skim: SJKP MADANI RM360k, kategori lain sampai RM500k (rujukan dalam `22-apa-itu-sjkp`). Skrip sebut had paling tinggi, nota kaki babak 4 jelaskan.
- Susunan "SJKP dulu, LPPSA simpan" daripada skrip `6-sjkp-vs-lppsa`. "LPPSA juara" ialah pandangan, bukan fakta.
