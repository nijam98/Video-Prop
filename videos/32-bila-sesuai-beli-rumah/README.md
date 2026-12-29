# Bila sesuai beli rumah pertama? 3 ujian (9:16)

Format, watak, suara Shahrul, logo dan CTA (s10, rakaman yang sama) ikut `31-opr-vs-lppsa` (branch `claude/relaxed-davinci-d5gh7z`). Idea sahaja daripada video rujukan; skrip dan jalan cerita ditulis semula (`lines.json`).
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-bila-sesuai-beli-rumah.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-bila-sesuai-beli-rumah.png
```
Daripada video rujukan: masa sesuai bukan ikut tahun atau ekonomi; (1) kewangan ready untuk kos masuk: deposit, yuran peguam, valuation, MRTA/MRTT, dan kos rumah baru, subsale, lelong berbeza; ramai terkejut bila bil datang selepas loan lulus; (2) ansuran bulanan mampu, contoh gaji bersih RM5,000 bayar RM1,500, bukan 70-80% gaji; ditambah maintenance, cukai pintu, cukai tanah, Indah Water; (3) objektif jelas: duduk sendiri (dekat kerja, sekolah) atau pelaburan (sewa, untung jual).

Disemak 29 Dis 2026 melalui ringkasan carian (laman tidak dibuka terus, jadi sahkan semula):
- RM1,500 / RM5,000 = 30%. Panduan ansuran tidak melebihi 30% gaji bersih: https://ringgitplus.com/ms/blog/sudut-pakar/cara-kira-harga-rumah-yang-anda-mampu-beli-mengikut-realiti-hidup.html
- Kos masuk (deposit, guaman, penilaian, MRTA; MRTA tidak diwajibkan semua bank): https://www.edgeprop.my/content/1914174/costs-involved-buying-property-malaysia

Duti setem tidak disebut dalam video rujukan. Ia hanya ada dalam nota kaki babak 3, sebab pembeli rumah pertama mungkin layak pengecualian.
