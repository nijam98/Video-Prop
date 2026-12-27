# Kenapa beli rumah kena guna peguam (9:16)

Format, watak, suara Shahrul, logo dan CTA (s10, rakaman yang sama) ikut `24-conventional-vs-islamic` (branch `claude/sharp-mayer-hntbpf`). Idea sahaja daripada video rujukan; skrip dan jalan cerita ditulis semula (`lines.json`).
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-kenapa-guna-peguam.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-kenapa-guna-peguam.png
```
Daripada video rujukan: kereta lawan rumah RM300 ribu, aset kekal, tanggungjawab pembeli dan penjual, draf guna AI, proses subsale, peguam urus sampai dapat kunci.

Ditambah (disemak 27 Dis 2026 melalui petikan carian; laman tidak dibuka terus):
- Yuran RM3,750 = 1.25% x RM300,000 (kadar daripada ringkasan carian, belum disahkan dengan teks warta P.U.(A) 207/2023), perjanjian jual beli sahaja, sebelum SST, diskaun dan kos lain (SRO 2023, berkuat kuasa 15 Julai 2023): https://www.edgeprop.my/content/1906620/property-legal-fees-set-rise-saturday
- Kaveat persendirian: pembeli masukkan selepas tandatangan perjanjian, sebelum pindah milik, untuk halang urusan ke atas geran: https://www.utusan.com.my/ringgit/2024/07/kaveat-persendirian-dan-penggunaan-ke-atas-hartanah/
- Lepas gadaian guna Borang 16N: https://ecentral.my/borang-pelepasan-gadaian/

Beza dengan video rujukan: tempoh pinjaman 35 tahun (rujukan kata 30). Video tidak kata peguam wajib di sisi undang-undang; hook ialah gambaran risiko.
