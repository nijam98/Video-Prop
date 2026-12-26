# Sewa atau beli rumah? (9:16)

Gaya, watak, suara (Shahrul), logo The Haus Property dan CTA sama dengan `16-sjkp-vs-deposit` (branch `claude/admiring-pascal-lae7ed`). Idea daripada video rujukan; skrip ditulis semula (`lines.json`).
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/PREVIEW-sewa-atau-beli.mp4 out/mix.wav 1
```
Cover TikTok: `node cover.js` -> `out/COVER-sewa-atau-beli.png` (susun atur sama dengan cover video 21).

Fakta (disemak 24 Dis 2026):
- Tempoh maksimum 35 tahun: https://www.bnm.gov.my/news/measures-to-further-promote-a-sound-and-sustainable-household-sector/
- Harga MRTT/MRTA naik ikut umur dan risiko kesihatan: https://www.propertyguru.com.my/property-guides/the-complete-guide-to-mrta-mlta-mrtt-mltt-25012
- Ansuran RM300,000 pada 4% setahun: 420 bulan = RM1,328; 240 bulan = RM1,818. Kadar 4% ialah andaian. Jumlah bayaran 35 tahun lebih tinggi (± RM558 ribu lawan RM436 ribu), sebab itu ada nota kecil dalam video.
