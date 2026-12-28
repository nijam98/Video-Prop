# Pendekkan tempoh loan rumah (9:16)

Format, watak, suara Shahrul, logo dan CTA (s10, rakaman yang sama) ikut `25-kenapa-guna-peguam` (branch `claude/nice-goodall-ysygzx`). Idea sahaja daripada video rujukan; skrip dan jalan cerita ditulis semula (`lines.json`).
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-pendekkan-loan-rumah.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-pendekkan-loan-rumah.png
```
Daripada video rujukan: 3 jenis loan, fokus semi flexi dan full flexi; contoh RM2,500 lawan RM3,000; tak maklum bank jadi advance payment yang tergantung dan cover tunggakan; maklum bank supaya potong prinsipal.

Ditambah:
- "Jimat 10 tahun, ± RM160,000" ialah kiraan sendiri: kadar tetap 4%, 420 bulan, ansuran RM2,500 (pinjaman ± RM564,600), bayar RM3,000 setiap bulan dari awal. Habis dalam ± 297 bulan (24 tahun 9 bulan); jumlah bayaran RM1,050,000 lawan ± RM889,900.
- Minta bukti bertulis.
- Hook: RM500 x 120 bulan = RM60,000. "Habis hutang 2061" = loan 35 tahun bermula 2026. "Tak pendek sehari pun" merujuk kes bayaran lebih direkod sebagai advance payment sahaja (nota kecil dalam video).

Disemak 28 Dis 2026 melalui ringkasan carian; laman tidak dibuka terus. Amalan bank berbeza: ada semi flexi yang potong prinsipal tanpa permohonan, ada yang perlu permohonan atau notis. Sebab itu skrip kata "boleh kira", dan nota kecil minta penonton semak surat tawaran.
- https://www.imoney.my/articles/understanding-home-loan
- https://www.starproperty.my/news/settle-your-home-loan-early/22591
- https://www.propertyguru.com.my/property-guides/reduce-housing-loan-interest-malaysia-18659
