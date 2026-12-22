# Taman Seri Pagi Fasa 2: 4 video HyperFrames

Bina semula daripada klip asal (iPhone, 4K60 HLG). Video dan audio tidak disimpan dalam repo.

1. `python3 lut.py` hasilkan `sdr.cube` (tukar BT.2020 ke BT.709, kecerahan asal dikekalkan). Perlu `numpy`.
2. `bash mezz.sh` tukar `src/raw.mov` kepada `mezz60.mov` (1080x1920, 60fps).
3. Dalam subfolder (contoh `comp/`, dengan `build.py` dan `style.css`): `npm i gsap @fontsource-variable/archivo`, kemudian `python3 build.py base`. Ini hasilkan projek HyperFrames `v1` hingga `v4`. Laluan SFX (`SFXD`) menunjuk ke pakej `hyperframes` dalam cache npx.
4. `cd v1 && npx hyperframes check`, kemudian `npx hyperframes render -q delivery --sdr -o ../final1.mp4`.
5. `poster/mk.js` hasilkan 4 poster daripada `p1.jpg` hingga `p4.jpg` (frame klip asal) dan `archivo.woff2`.

Senarai potongan, kapsyen dan masa sumber ada dalam `C` dan `V` di `build.py`.
