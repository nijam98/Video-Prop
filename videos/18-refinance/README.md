# Refinance tu apa? (9:16)

Gaya, watak, suara (Shahrul), logo The Haus Property dan CTA sama dengan `17-sewa-atau-beli` (branch `claude/brave-tesla-wh298m`). Idea daripada video rujukan; skrip ditulis semula (`lines.json`).
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-refinance.mp4 out/mix.wav 1
```
Fakta (disemak 25 Dis 2026):
- Cash out = loan baru yang lebih besar daripada baki; bezanya wang tunai: https://loanstreet.com.my/learning-centre/cash-out-refinancing-malaysia
- Mulai 1 Jan 2027, cash out untuk kegunaan peribadi dikira pembiayaan peribadi, maksimum 10 tahun (Dasar Pembiayaan Peribadi BNM, perenggan 10.3 hingga 10.5, dipetik oleh iMoney). Hanya jumlah tambahan yang kena. Dikecualikan antaranya: ubah suai rumah, pendidikan, bisnes, MRTA/MRTT, yuran guaman: https://www.imoney.my/articles/home-loan-top-up-2027-bnm-rule . Dokumen asal BNM belum dapat dibuka dari sini: https://www.bnm.gov.my/-/pd-pf-925
- Kos guaman, duti setem dan penalti lock-in: https://www.imoney.my/articles/refinance-home-loan-worth-it-malaysia
- Video rujukan menyebut cash out dengan "tempoh lebih panjang"; tidak digunakan kerana had 10 tahun di atas.
- Contoh RM200,000 / RM300,000 / RM100,000 ialah angka ilustrasi.
