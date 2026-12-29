# Dividen ASB bayar principal rumah, berbaloi ke tak? (9:16)

Format, watak, suara Shahrul, logo dan CTA (s10, rakaman yang sama) ikut `32-bila-sesuai-beli-rumah` (branch `claude/funny-newton-7m0aki`). Skrip dalam `lines.json`.
```
python3 kira.py    # semak semua nombor
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-dividen-asb-bayar-principal.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-dividen-asb-bayar-principal.png
```

## Fakta (disemak 29 Dis 2026)
- ASB 2026: 6.00 sen seunit, diumumkan 17 Dis 2026, tertinggi dalam tujuh tahun, dikredit 1 Jan 2027. Dikira atas purata baki minimum bulanan.
  - https://ringgitplus.com/ms/blog/berita-kewangan-peribadi/asb-umum-dividen-6-sen-seunit-simpanan-rm10000-dapat-rm600.html
  - https://thesun.my/business/asb-declares-income-distribution-of-6-sen-per-unit-for-2026-highest-in-7-years/
- ASB 2018 hingga 2025: 7.00, 5.50, 4.25, 5.00, 4.60, 5.25, 5.75, 5.75. Bonus tambahan 2020 (0.75) dan 2022 (0.50) hanya untuk 30,000 unit pertama (RinggitPlus di atas; jumlah sama dengan https://www.stashaway.my/r/ultimate-guide-amanah-saham-bumiputera-asb).
- Kadar loan rumah yang diiklankan: 3.55% hingga 4.75%, 12 bank, median lebih kurang 4.2% (https://rates.my/pinjaman-perumahan).
- Bayaran lebih pada term loan tidak semestinya terus potong principal; perlu arahan kepada bank, syarat ikut bank: https://www.stashaway.my/r/pay-off-home-loan-early-malaysia dan https://ecentral.my/bayar-prinsipal-loan/

## Kiraan (contoh)
- RM50,000 x 6 sen = RM3,000, disimpan penuh setahun, sebelum zakat.
- Loan RM300,000, 4.2%, 30 tahun: RM3,000 di awal loan jimat faedah RM7,440, habis 7 bulan awal. Kalau dibayar lewat, jimatnya kurang.
- RM3,000 dalam ASB 30 tahun: 5% untung RM9,966; 6% RM14,230; 4.25% RM7,457 (hampir seri).

## Had semakan
Laman ASNB, BNM dan LPPSA menolak akses automatik, jadi fakta di atas daripada media dan laman kewangan, bukan terus daripada ASNB. "Dividen tak dijamin" ialah kesimpulan daripada kadar yang berubah setiap tahun; sumber di atas tidak menyebutnya secara terus.
