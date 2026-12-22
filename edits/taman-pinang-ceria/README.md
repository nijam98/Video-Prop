# Taman Pinang Ceria: 4 video HyperFrames

Gaya sama dengan `edits/taman-seri-pagi` (branch `claude/bold-darwin-lra76b`): plat besar Archivo, kapsyen karaoke, kamera snap/whip, SFX, laju 1.15x.
Setiap video bermula di depan rumah dengan shot dan hook berlainan. Video dan audio tidak disimpan dalam repo.

1. Sediakan `../src/source.mp4` (1080x1920, 60fps) dan `../src/voice.wav` daripada klip iPhone HLG. Tiada tone mapping, hanya gamut ditukar. Final dicerahkan kemudian oleh `LIFT` dan `SAT` dalam `build.py` (video sahaja, teks tak berubah).

```bash
ffmpeg -i IMG_1908.MOV -map 0:v:0 -map 0:a:0 -vf "scale=1080:1920:flags=lanczos,zscale=tin=2020_10:min=2020_ncl:pin=2020:rin=tv:t=709:m=709:p=709:r=tv,format=yuv420p" \
  -fps_mode cfr -r 60000/1001 -c:v libx264 -preset veryfast -crf 14 -g 30 -bf 0 -c:a aac -b:a 256k ../src/source.mp4
ffmpeg -i IMG_1908.MOV -map 0:a:0 -af "highpass=f=85,afftdn=nr=10:nf=-42:tn=1,equalizer=f=3200:t=q:w=1:g=2" -ar 48000 -ac 2 ../src/voice.wav
```

2. `npm i gsap @fontsource-variable/archivo hyperframes@0.10.63`, kemudian `python3 build.py base` untuk hasilkan projek `v1` hingga `v4`.
3. `cd v1 && npx hyperframes check`, kemudian `npx hyperframes render -q delivery --sdr -o ../final1.mp4`, dan `finalize.sh final1.mp4 V1.mp4 copy` untuk paras bunyi -14 LUFS.
4. Poster: frame klip asal pada 24.8 s, 9.9 s, 26.6 s, 0.35 s disimpan sebagai `poster/p1.jpg` hingga `p4.jpg`, guna gred yang sama (`build.grade()`), letak `archivo.woff2`, kemudian `node poster/mk.js`.

Zon selamat: semua teks di x 120-888, y 300-1240. Potongan dan kapsyen ada dalam `C` dan `V` di `build.py`; sebab setiap potongan ada dalam `TRANSKRIP.md`.
