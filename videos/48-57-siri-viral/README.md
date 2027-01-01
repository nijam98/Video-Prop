# Siri 48-57: idea daripada content yang blow up

Skrip dan lukisan setiap video dalam `isi/vNN.js`; alat bersama dalam `kit/`.

    node kit/sedia.js NN
    python3 kit/tts_elevenlabs.py NN && python3 kit/vo_fit.py isi/vNN/vo 1.04
    kit/helaian.sh NN                                  # gambar semakan
    python3 kit/audio.py isi/vNN/vo mix.wav
    node kit/render.js NN video keluar.mp4 mix.wav 1
    node kit/render.js NN cover cover.png

## Sumber fakta (disemak 1 Jan 2027)
- 48: had RM1 juta mulai 4 Okt 2026, jadual ikut pendapatan: ecentral.my/lppsa-kedua-2026, edgeprop.my/content/1917674, The Star 30 Sep 2026
- 49-52: Garis Panduan LPPSA Bil. 1/2022 (7.8, 11.3-11.5, 12.1, 12.3, 12.7.2, 17)
- 53: ecentral.my/deposit-rumah-lelong, Utusan, iProperty
- 54: MRTT lawan MLTT (takaful): edgeprop.my, StashAway. Baki selepas 20 tahun dikira: RM300,000, 30 tahun, 4.5% = lebih kurang RM146,700
- 55: kadar CKHT daripada PwC dan LHDN. Contoh: (100,000 - 10%) x 30% = RM27,000
- 56: pindah milik kasih sayang, PwC dan LHDN
- 57: RinggitPlus, iqiglobal
