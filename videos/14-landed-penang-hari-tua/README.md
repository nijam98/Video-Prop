# Penang, gaji 6K: landed untuk jual nanti dan hari tua (9:16)

Sambungan `13-landed-vs-apartment`, khusus Pulau Pinang. Gaya, suara (Shahrul) dan latar langit biru sama.
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-landed-penang-hari-tua-v2.mp4 out/mix.wav 1
```
Sumber dan kiraan (disemak Dis 2026):
- Purata teres Pulau Pinang RM562,831: NAPIC, Laporan MHPI Q1-Q2 2026P, Jadual 1. Laporan sama: teres Seberang Perai +2.5% setahun.
- Indeks Q1 2026 (angka JPPH dipetik Penang Property Talk; sumber sekunder): Seberang Perai teres 267.1, bertingkat 176.1; bahagian pulau teres 155.5, bertingkat 233.2.
  Dakwaan "landed menang" hanya untuk Seberang Perai. Di bahagian pulau sebaliknya, dan video menyebutnya.
  https://newswav.com/article/penang-property-market-outpaces-national-average-in-q1-2026-A2605_4PM8H8
- Tahun asas indeks tidak disahkan, jadi video tidak menyebut "sejak tahun ...".
- Contoh jual (andaian): RM350,000 x 1.025^20 = RM573,516. Loan RM315,000 (90%), 4.3%, 35 tahun: ansuran RM1,452, baki selepas 20 tahun RM192,364. Kos jual dianggar RM21,000. Bersih kira-kira RM360,000 (termasuk modal yang sudah dibayar, bukan untung bersih).
- RPGT 0% warganegara dari tahun ke-6: https://www.pwc.com/my/en/publications/mtb/real-property-gains-tax.html dan panduan iProperty/PropertyGuru 2026.

Versi 2 (`-v2.mp4`): hook amaran ("Stop! ... silap pilih area, landed pun kalah apartment") dan CTA save, hantar pada pasangan, komen A/B/C.
Hook disokong indeks bahagian pulau di atas. Fail tanpa `-v2` ialah versi asal; kodnya ada dalam commit 462eecf.
