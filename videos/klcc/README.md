# Video pembinaan Menara Berkembar KLCC

Video menegak 1080×1920, 32 saat: satu penerbangan dron mengelilingi tapak, dari korekan tanah hingga lampu malam.
Semuanya model 3D prosedur (Blender/Cycles) dan bunyi yang disintesis, tanpa footage atau muzik luar.

| Fail | Fungsi |
|---|---|
| `scene.py` | Model menara, tapak, bandar, laluan dron dan jadual masa |
| `audio.py` | Runut bunyi |
| `post.py` | Warna, kapsyen dan gabungan akhir |

```bash
pip install bpy numpy scipy pillow opencv-python-headless   # Python 3.13, ffmpeg, font Inter
python scene.py --frames 0:768 --spp 6 --out frames         # boleh disambung semula jika terhenti
python audio.py audio.wav
python post.py frames audio.wav klcc.mp4
```

Laluan dron: `CAM` dalam `scene.py`. Kapsyen: `CAPS` dalam `post.py`.
Susunan bangunan sekeliling dan butiran tapak ialah gambaran, bukan rakaman sejarah yang tepat.
