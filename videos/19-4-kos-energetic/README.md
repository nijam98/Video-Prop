# 4 Kos Tersembunyi Beli Rumah: versi energetic (9:16)

Lukisan semula penuh dalam canvas. Suara, muzik dan SFX daripada video asal; CTA (suara + muzik) daripada `18-refinance` (branch `claude/relaxed-volta-lzh544`). Logo The Haus Property di sudut kanan atas.
```
node render.js full     # 1699 bingkai JPG ke fr/
ffmpeg -framerate 30 -i fr/%05d.jpg -i audio/mix.m4a -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a copy -shortest -movflags +faststart out/FINAL-4-kos-energetic.mp4
node render.js s 0,12.5,53.7   # bingkai contoh ke st/
```
- `scenes.js`: babak, kad atas, sari kata (`CAP`), nota kaki. `lib.js`: watak, prop, kamera, kesan. `env.js`: gerakan mulut ikut suara.
