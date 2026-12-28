# Qada solat (9:16)

Format, watak dan suara Shahrul ikut `27-joint-loan-rumah` (branch `claude/awesome-euler-fp5srp`). Idea sahaja daripada video rujukan; skrip dan jalan cerita ditulis semula (`lines.json`). Tiada logo The Haus Property. CTA: simpan, kongsi, follow, kemudian tekan beg kuning untuk buku panduan solat (s10). Buku dalam lukisan ialah buku umum.
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-qada-solat.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-qada-solat.png
```
Daripada video rujukan: ajakan mula qada, dan solat yang ditinggalkan ibarat hutang. Jualan buku tidak diambil.

Sumber, disemak 28 Dis 2026:
- Fardu semasa dahulu, kemudian qada; boleh pada bila-bila masa; rakaat sama; tiada had maksimum sehari; jika jumlah tak pasti, ikut sangkaan yang berat (laman dibuka): https://emusykil.muftiselangor.gov.my/index.php/site/jawapan?id=6112
- Wajib segera jika ditinggalkan tanpa keuzuran syarie, sunat segera jika ada keuzuran; istilah "hutang solat" (laman dibuka): https://www.muftiwp.gov.my/ms/artikel/irsyad-hukum/edisi-ramadhan/4795-irsyad-fatwa-khas-ramadan-siri-ke-182-hukum-solat-tarawih-dalam-keadaan-ada-solat-fardu-yang-perlu-diqada
- Majoriti ulama termasuk empat imam mazhab mewajibkan qada, dan ada khilaf bagi yang sengaja ditinggalkan (artikel berita): https://www.therakyatpost.com/trpbm/tips/2024/01/30/ini-panduan-qada-solat-fardu-yang-pernah-ditinggalkan/
- Solat waktu haid tidak diqada, puasa diqada; Sahih Muslim 335 (ringkasan carian): https://sunnah.com/muslim:335a

"150 sebulan" ialah kiraan contoh: 5 qada x 30 hari. Skrip belum disemak oleh ustaz.
