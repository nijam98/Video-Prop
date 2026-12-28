# LPPSA: cara betul bayar lebih (9:16)

Format, watak, suara Shahrul, logo dan CTA (s10, rakaman yang sama) ikut `26-pendekkan-loan-rumah` dan `27-joint-loan-rumah`. Idea sahaja daripada video rujukan; skrip dan jalan cerita ditulis semula (`lines.json`).
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-lppsa-pendekkan-tempoh.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-lppsa-pendekkan-tempoh.png
```
Daripada video rujukan: loan bank ada yang terima bayaran prinsipal setiap bulan; LPPSA tidak; kumpul 6 bulan ansuran (RM1,000 x 6 = RM6,000), bayar sekali gus ke prinsipal, setahun sekali.

Disemak 28 Dis 2026 (laman dibuka; laman rasmi LPPSA tidak dapat dibaca dari sini, jadi semak semula dengan LPPSA):
- https://lagendaarmada.com.my/soalan-lazim-lppsa/penjadualan-penangguhan-bayaran-balik-pembiayaan/ : minimum 6 bulan; kurang daripada itu dikira lebihan bayaran dan tidak mengurangkan baki pokok; baki hanya dikurangkan selepas permohonan rasmi diterima; sekali setahun; tiada tunggakan; APG atau APP telah terlaksana; pilihan "kekal bayaran bulanan, tempoh dikurangkan".
- https://ecentral.my/tips-bayaran-lppsa/ : minimum 6 bulan; contoh 35 tahun jadi 23 tahun jika tambah 6 bulan ansuran setiap tahun.
- https://www.malaysia.gov.my/en/categories/finance-tax-and-zakat/managing-financial-loans/public-sector-housing-financing-pppsa : 4% setahun atas baki berkurang bulanan.

Diubah:
- Video rujukan kata "4% flat" dan interest tak berubah. Yang tetap ialah kadar; portal kerajaan kata dikira atas baki berkurang, jadi jumlah faedah berkurang bila baki pokok berkurang.
- "Lebih 10 tahun awal": kiraan sendiri (4%, 420 bulan, ansuran RM1,000, tambah RM6,000 setiap 12 bulan) dapat 215 bulan, awal ± 17 tahun, jimat ± RM103,000. eCentral dapat 12 tahun. Skrip guna angka yang selamat untuk kedua-duanya.
- Hook "LPPSA, nak bayar principal macam mana?" ikut permintaan pemilik. "Bayar lebih tiap bulan" merujuk lebihan yang dibayar sendiri. Pelanggan juga boleh mohon rasmi untuk naikkan bayaran bulanan (pilihan iii dan iv dalam laman pertama).
