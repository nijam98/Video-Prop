# Refinance LPPSA ke bank, kemudian LPPSA kali kedua (9:16)

Format, kit, watak, logo dan CTA ikut `38-rumah-pusaka-terjual` (branch `claude/practical-ritchie-373vyu`). Isi penting daripada video rujukan; skrip ditulis semula dalam `lines.json`.

Versi tanpa suara (muzik, bunyi kesan, kapsyen):
```
python3 anggar_masa.py && python3 audio.py vo/tanpa-suara out/mix.wav
node render.js video out/FINAL-refinance-lppsa-bank.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-refinance-lppsa-bank.png
```
Versi dengan suara Shahrul (perlu ELEVENLABS_API_KEY dan akses api.elevenlabs.io). Semua aksi ikut masa perkataan, jadi scenes.js tak perlu diubah:
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-refinance-lppsa-bank.mp4 out/mix.wav 1
```

## Isi video rujukan (dibaca daripada sari kata dalam video)
- LPPSA: pembiayaan 100%, kadar 4% tetap. Ramai pindahkan loan LPPSA ke bank, hutang LPPSA jadi kosong, rumah pertama tak perlu dijual, dan boleh guna LPPSA semula untuk rumah lain.

## Semakan fakta (31 Dis 2026)
- Video rujukan menggambarkan LPPSA perlu kosong dulu. Sejak 4 Okt 2026 pembiayaan kedua boleh dimohon tanpa selesaikan yang pertama: margin sampai 90% jika belum selesai, sampai 100% jika sudah. Skrip ikut peraturan baharu: https://ecentral.my/lppsa-kedua-2026/ dan https://perakejenhartanah.com/pembiayaan-kedua-lppsa-2026/
- Kadar 4% sampai RM750,000 (dua pembiayaan dikira bersama), 4.5% untuk bahagian selebihnya: https://ecentral.my/lppsa-kedua-2026/
- Belum disahkan dengan LPPSA sendiri: sumber di atas bukan laman rasmi, dan tiada yang menyebut khusus kes "selesai melalui refinance bank".
