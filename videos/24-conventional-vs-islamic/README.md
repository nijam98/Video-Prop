# Conventional loan lawan Islamic financing (9:16)

Format, watak, suara Shahrul, logo dan CTA (s10, rakaman yang sama) ikut `23-beli-cash-lhdn` (branch `claude/dazzling-galileo-2hg7li`). Idea sahaja daripada video rujukan; skrip dan jalan cerita ditulis semula (`lines.json`).
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-conventional-vs-islamic.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-conventional-vs-islamic.png
```
Kiraan hook (andaian, bukan kadar semasa): RM300,000, 420 bulan, ansuran tetap. 12% = RM3,046.65; 10% = RM2,579.02; beza RM467.63 sebulan.

Fakta (disemak 27 Dis 2026 melalui petikan carian; laman tidak dapat dibuka terus):
- Ceiling rate: harga jual dikira pada kadar siling, beza dengan kadar efektif diberi sebagai rebat (Maybank PDS): https://www.maybank2u.com.my/iwov-resources/pdf/personal/loans/home/mortgage-islamic_PDS.pdf
- Contoh siling 10.50% setahun (Bank Muamalat PDS): https://www.muamalat.com.my/wp-content/uploads/2025/12/PDS-Property-Financing-i-Tawarruq-ENG.pdf
- 1998: BLR maksimum bank perdagangan turun daripada 12% kepada 8.9% pada akhir Ogos (ucapan Gabenor BNM): https://www.bnm.gov.my/-/governor-tan-sri-ali-abul-hassan-s-speech-at-the-national-congress-on-economic-recovery-the-way-forward-

Beza dengan video rujukan:
- Rujukan kata kadar 1998 "hampir 14%". Tiada sumber dijumpai, jadi video guna 12% (BLR maksimum, BNM).
- Rujukan kata bank beli rumah untuk pembeli. Produk biasa sekarang guna Tawarruq (jual beli komoditi), jadi video kata "akad jual beli" sahaja.
- Ditambah: ansuran Islamic kadar berubah pun boleh naik bila OPR naik, sehingga had siling.
