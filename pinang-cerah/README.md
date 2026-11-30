# Taman Pinang Ceria, Bukit Pinang, Kedah — 4 footage TikTok / IG Reels (HyperFrames)

Sumber: walkthrough 105 s (iPhone 4K HDR). Diedit kepada 4 video menegak 1080×1920, 30 fps.

| Variasi | Hook (saat pertama) | Panjang |
| --- | --- | --- |
| `variants/v1-progress` | "Dah 70% siap" + rumah 3D terisi 70% | ~40.6 s |
| `variants/v2-loan` | "Berniaga sendiri? Cuma perlu SSM + penyata bank 6 bulan" | ~38.5 s |
| `variants/v3-tour` | "Master bedroom sangat luas" (house tour) | ~36.6 s |
| `variants/v4-lokasi` | Peta 3D "Depan jalan utama" → Kepala Batas, Hospital Sultanah Bahiyah | ~41.7 s |

Setiap variasi: EDL penuh dalam `variants/<v>/EDL.txt`.

## Apa yang dibuang
- Ayat berulang: "kuartal pertama tahun depan" (kali ke-2), "Toilet." / "Toilet yang kedua" (ulang), "Bye bye".
- Jeda janggal & filler: "Okey…", "and then kita ke ruang", jeda 1 s selepas "mencari teres", "lah", "Ok yang ni kawasan".
- Ayat tak jelas audio: "dah puak tu", "tandas belakang 3 kaki", "ada tingkat satu".

## Bina semula
```bash
# 1. sumber SDR (HLG→SDR tonemap, 1080x1920 30fps) + suara dinormalkan -15 LUFS
ffmpeg -i IMG.MOV -map 0:v:0 -map 0:a:0 -vf "fps=30,scale=1080:1920,zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=hable:desat=0:peak=4,zscale=t=bt709:m=bt709:r=tv,eq=saturation=0.9,format=yuv420p" \
  -c:v libx264 -crf 17 -g 30 -af "highpass=f=80,loudnorm=I=-15:TP=-1.5:LRA=9" -c:a aac -b:a 192k assets/video/source_sdr.mp4
# 2. jana projek
python3 build/build.py
# 3. semak & render
cd variants/v1-progress && npx hyperframes check && npx hyperframes render -q delivery -o ../../renders/v1-progress.mp4
```

Poster thumbnail (1080×1920, highlight "Bukit Pinang, Kedah"): `python3 build/posters.py` lalu `cd posters/<v> && npx hyperframes snapshot --at 0.5 --no-end`. PNG siap dalam `posters/png/`.

Edit teks / masa: `build/data.py` (segmen + caption), `build/build.py` (susunan & overlay setiap variasi), `build/scenes.py` (reka bentuk scene 3D).

## Safe zone
Semua teks dalam kawasan yang TikTok, IG Reels & YT Shorts biarkan kosong: x 120–888 px, y 288–1248 px (caption berakhir pada y 1248). Disahkan oleh `hyperframes check` (0 amaran `outside_safe_zone`).

## Sound effect
Semua CC0 (Openverse) atau perpustakaan HyperFrames — tiada kredit wajib: Deep Whoosh #1, whoosh_short_low, Impact, Riser, UI click, Camera Shutter, Thump, bundled whoosh-short.
