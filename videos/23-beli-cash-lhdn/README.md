# Beli rumah cash, LHDN tahu ke? (9:16)

Format, watak, suara Shahrul, logo dan CTA (s10, rakaman yang sama) ikut `22-apa-itu-sjkp` (branch `claude/modest-keller-9bjxjb`). Cover ikut siri poster (branch `claude/exciting-hopper-imr7tw`). Idea sahaja daripada video rujukan; skrip dan jalan cerita ditulis semula (`lines.json`).
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-beli-cash-lhdn.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-beli-cash-lhdn.png
```
Fakta (disemak 26 Dis 2026 melalui petikan carian halaman LHDN):
- Surat cara perlu disetem dalam 30 hari dari tarikh disempurnakan di Malaysia: https://www.hasil.gov.my/duti-setem/penalti-duti-setem/
- Seksyen 113(1)(a) ACP 1967: denda RM1,000 hingga RM10,000 dan 200% cukai terkurang: https://www.hasil.gov.my/en/individual/others/offences/
- Seksyen 112(1), tidak hantar borang nyata: denda RM200 hingga RM20,000, penjara hingga 6 bulan, atau kedua-duanya: https://www.hasil.gov.my/individu/lain-lain/kesalahan/
- LHDN boleh buat taksiran anggaran berdasarkan aset dan gaya hidup (kenyataan peguam): https://www.sinarharian.com.my/ampArticle/759295

Beza dengan video rujukan:
- Rujukan bayangkan pembelian cash terus mencetuskan "red flag". Tiada sumber rasmi tentang pencetus automatik, jadi video kata "bila diorang semak" dan nota bawah kata rekod tak selari tak semestinya salah.
- Ditambah: bukti punca duit (simpanan, jual tanah, hadiah).
