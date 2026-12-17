# Ayra @ Yarra Park: 5 video sosial (HyperFrames)

Sumber suntingan untuk 5 video 1080x1920 (TikTok / IG Reels) dan 5 poster hook.
Media (footage, audio, hasil render) tidak disimpan dalam git.

- `edl.py`: senarai suntingan (edit decision list) setiap video: potongan footage, suara, overlay.
- `build.py`: jana satu projek HyperFrames bagi setiap video (`index.html` + `compositions/ov.html`)
  dan semak bahawa tiada footage digunakan dua kali.
- `posters.py`: jana 5 poster hook (komposisi still HyperFrames).

```bash
python3 build.py <out>            # projek di <out>/<slug>/, letak A.mp4 B.mp4 A.m4a B.m4a whoosh.wav dalam assets/
python3 posters.py <out_posters>  # letak still.jpg dalam assets/ setiap poster
cd <out>/<slug> && npx hyperframes render -q delivery -o video.mp4
```

Penyediaan footage (sudah dibuat): HDR HLG iPhone ditukar ke SDR bt709 (tone-map mobius),
teks asal yang terbakar pada video A dibuang dengan AI inpainting (LaMa ONNX, frame demi frame) dan diganti dengan title animasi baharu, dan audio dinormalkan ke -14 LUFS.


Shot slow-motion (kelajuan < 1x) dirender dulu sebagai klip 30 fps sendiri (ffmpeg, motion interpolation kecuali tepat 0.5x) supaya renderer memainkannya pada 1x. Ini mengelakkan frame berulang/melompat (lag) dalam slow-mo.
