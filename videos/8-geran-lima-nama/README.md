# Satu geran, lima nama (9:16)

Kisah rekaan tentang tanah pusaka yang ramai nama. Watak, latar dan suara (Shahrul) sama dengan siri `7-gaji-3000-rumah`.
Muzik dalam `audio.py` berubah ikut emosi setiap babak (`RASA`).
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/PREVIEW-geran-lima-nama.mp4 out/mix.wav 0.6667     # preview
node render.js video out/FINAL-geran-lima-nama.mp4 out/mix.wav 1            # final
```
Fakta: jual keseluruhan tanah perlu tandatangan semua pemilik atau kuasa wakil; pecah bahagian tertakluk kelulusan pejabat tanah.
Sumber: https://siakapkeli.my/articles/ramai-yang-masih-keliru-ini-beza-pecah-bahagian-dengan-pecah-sempadan-dikongsikan-peguam-hartanah
dan https://ptg.penang.gov.my/images/artikel/Pembangunan_Tanah/PecahBahagian.pdf
