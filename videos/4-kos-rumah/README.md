# Video stickman: 4 kos tersembunyi beli rumah (9:16)

Gaya, watak dan font sama dengan video "RM500 Zero Deposit". Semua aksi, sari kata dan bunyi ikut masa perkataan, jadi tukar suara tak perlu ubah animasi.

- `lines.json`: skrip suara. `scenes.js`: babak, kad angka, sari kata, nota kaki. `rig.js`: watak dan latar.

Preview (suara sementara Osman):
```
python3 vo/preview/tts_edge.py          # perlu pip install edge-tts
python3 vo_fit.py vo/preview && python3 audio.py vo/preview out/mix.wav
node render.js video out/PREVIEW-4-kos-rumah.mp4 out/mix.wav 0.6667
```
Final (ElevenLabs, perlu pelan berbayar):
```
python3 tts_elevenlabs.py               # Shahrul, eleven_v4_turbo (separuh kredit, ~155 satu skrip); baris sama dilangkau
python3 vo_fit.py vo/final 1.12 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-4-kos-rumah.mp4 out/mix.wav 1
```
Angka ialah anggaran untuk rumah RM500,000 dengan pinjaman 90%, belum SST. Semak syarat duti setem terkini sebelum post.
