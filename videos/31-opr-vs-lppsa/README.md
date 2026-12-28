# OPR naik, kenapa LPPSA tak naik? (9:16)

Format, watak, suara Shahrul, logo dan CTA (s10, rakaman yang sama) ikut `29-lppsa-pendekkan-tempoh` (branch `claude/fervent-thompson-xjqsre`). Idea sahaja daripada video rujukan; skrip dan jalan cerita ditulis semula (`lines.json`).
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-opr-vs-lppsa.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-opr-vs-lppsa.png
```
Daripada video rujukan: LPPSA kadar tetap 4%; loan bank kadar terapung ikut OPR; OPR ialah penanda aras Bank Negara dan bank tambah untung di atasnya; OPR turun bila ekonomi lemah; duit terlalu banyak menaikkan harga (nasi lemak RM2 jadi RM4); OPR naik untuk kawal inflasi; masa COVID loan bank pernah lebih rendah daripada 4%.

Disemak 28 Dis 2026 melalui ringkasan carian (laman tidak dibuka terus, jadi sahkan semula):
- OPR 2.75%, dikekalkan 5 Nov 2026: https://www.malaymail.com/news/money/2026/11/05/no-rate-change-from-bnm-as-years-final-mpc-meeting-wraps-up/242067
- OPR 1.75% pada 7 Julai 2020, paling rendah dalam rekod: https://www.nst.com.my/amp/business/home/2020/07/606624/bnm-reduces-opr-175pc-accelerate-economic-recovery
- Contoh loan rumah bawah 4% pada 2020 (3.60% turun ke 3.35%): https://www.imoney.my/articles/?p=25212
- LPPSA 4% tetap atas baki berkurang: https://www.malaysia.gov.my/en/categories/finance-tax-and-zakat/managing-financial-loans/public-sector-housing-financing-pppsa
- 4% sehingga RM750,000 dan 4.5% bagi bahagian yang melebihi: rujukan dalam `20-lppsa-upgrade`

Beza dengan video rujukan:
- Contoh "OPR 1%" dan "personal loan 7% jadi 3%" tidak digunakan: OPR paling rendah ialah 1.75% (rekod sejak 2004) dan angka personal loan tiada sumber.
- Contoh OPR 2.5% diganti dengan 2.75%, kadar semasa.
- Teks pembuka ialah "BILA OPR NAIK", bukan berita kenaikan. OPR belum naik setakat 28 Dis 2026.
- Graf babak 8 dan harga nasi lemak ialah ilustrasi.
