# Rumah Teres Taman Samudera — 5 video (HyperFrames)

5 video TikTok/IG Reels (1080×1920, 30fps) + 5 poster hook, dibina dengan **HyperFrames v0.10.46**
daripada 3 klip asal (IMG_1086, IMG_1087, IMG_1088; link no. 2 dan no. 4 ialah fail yang sama).

| Video | Hook | Tempoh | Pembukaan (depan rumah) | CTA |
|---|---|---|---|---|
| 1 | **BULANAN RM1,100 JE?** | 25.0s | Depan rumah, sudut 1 (0–3s) | Isi borang di bawah |
| 2 | **HARGA BAWAH MARKET VALUE** | 17.0s | Depan rumah, sudut 2 (8.6–11s) | Isi borang di bawah |
| 3 | **BOLEH FULL LOAN** | 19.0s | Depan rumah + tangan tunjuk (5.3–8.4s) | Berminat? |
| 4 | **CARI RUMAH MAMPU BELI?** | 13.3s | Depan rumah, crop (11.2–15s) | Klik WhatsApp |
| 5 | **RUMAH TERES PALING MURAH?** | 12.3s | Depan rumah, sudut akhir (19.6–22.3s) | Isi borang / WhatsApp |

**Harga dalam setiap video:** Harga **RM225K** · Market value ~~RM250K~~ (hook + end card + poster),
bulanan lebih kurang RM1,100.

**Lokasi dalam setiap video:** Taman Samudera, Ujana Peremba (belakang) dan Market Billion (sebelah kanan)
muncul dalam setiap video — kad 3D "LOKASI" + baris lokasi di end card. Suara asal yang menyebut lokasi:
V1 ("Belakang ni Ujana Peremba, sebelah kanan… market Billion, depan ni Taman Samudera"), V2 ("Taman Samudera
dekat dengan Ujana Peremba… market Billion pun dekat"), V3 (Ujana Peremba + Taman Samudera), V4 (market Billion).

**Tiada footage berulang:** setiap shot diambil dari julat masa yang berbeza (`scripts/build.py` menyemak
pertindihan antara semua 5 video). Suara yang berulang (lokasi disebut 3 kali, "ruang depan" ×4,
"berbaloi dengan harga" ×2), sebutan tergagap ("nak, nak") dan jeda janggal sudah dibuang.

## Transkrip (dibersihkan)

**IMG_1086 (luar rumah):** "Okey, belakang ni Ujana Peremba, sebelah kanan ni kita nak ke market Billion,
depan ni Taman Samudera… harga bawah market value. Nak tengok lah kita… depan rumah macam mana ni."

**IMG_1087 (porch → dalam):** "Okey, yang ni kawasan porch. … Okey, yang ni ruang tamu. Ruang ni, tiga bilik dan
satu tandas. Ni bilik yang pertama. Bilik yang kedua. Dan ni bilik yang ketiga. Dan ni ruang makan, ruang dapur
belakang. Tandas sebelah sini satu, and then belah sana satu. Satu tambah satu tandas. … Jadi yang mana nak cari
rumah mampu beli, dekat dengan semua kemudahan. Taman Samudera, dekat dengan Ujana Peremba belakang ni. And then market
Billion pun dekat. Kawasan yang sangat best, sangat strategik. Paling murah. … Untuk harga ni, bulanan lebih kurang
dalam RM1,100 sahaja. Berminat, isi borang dekat bawah ni ataupun boleh klik WhatsApp."

**IMG_1088 (dalam → porch):** "Okey, yang mana nak cari rumah teres low cost, dekat dengan Ujana Peremba belakang ni.
And then sebelah tepi ni, belah kanan, kita nak pergi ke sana ni, market Billion. Kawasan yang sangat best, sangat
strategik, dekat dengan semua kemudahan. Taman Samudera, tiga bilik, satu tambah satu tandas. … Ha, ni facing rumah.
Memang sangat-sangat berbaloi dengan harga. … Sangat berbaloi dengan harga, berminat. Boleh buat full loan, tak ada
masalah. Isi sahaja [borang] kat bawah ni."

## Reka bentuk
- **3D premium, tak kartun:** tajuk hook 3D (extrude + rotateX masuk), ikon rumah wireframe 3D berputar,
  kad "point penting" kaca (glassmorphism) yang flip 3D, end card 3D dengan harga emas. Palet: hitam kaca + emas.
- **Transisi:** sapuan cahaya (light leak) + punch-in zoom pada setiap potongan.
- **SFX: DIBUANG atas permintaan** (`SFX_ON = False` dalam `scripts/gen.py`; fail asal masih di `assets/sfx/`). Dulu: whoosh (setiap cut), impact (tajuk hook), ding (harga/point utama),
  swish (label bilik), tick (kad point), riser + snap + shimmer (end card). `assets/sfx/`.
- **Warna:** HDR iPhone (HLG) → SDR tonemap Hable + grade ringan.
- **Suara:** buang gema dulu (`scripts/dereverb.py`: WPE 2-mic + penindasan gema lewat), kemudian high-pass, denoise,
  potong 'boom' bilik (−3 dB @ 320 Hz), EQ kejelasan (+2 dB @ 3 kHz), expander lembut, compressor, loudness ≈ −15 LUFS.
- **Safe zone:** semua teks dalam zon selamat TikTok + IG Reels (disemak `hyperframes check`: atas ≥ y288,
  bawah ≤ y1248, kanan ≤ x780 di bahagian bawah kerana ikon TikTok).
- **Poster:** 1080×1920, teks utama dalam potongan 3:4 grid profil (y 240–1680).

## Struktur
```
video1..video5/index.html   komposisi HyperFrames (satu projek setiap video)
posters/poster1..5.html     poster hook (snapshot → PNG)
previews/                   PREVIEW_videoN.mp4 (draft) + POSTER_videoN.png
scripts/                    transcribe / dereverb / build (cut + grade + VO) / gen (HTML) / sfx / posters
data/                       timeline setiap video + transkrip mentah
```

## Render akhir
```
npx hyperframes render video1 -q delivery -o renders/video1.mp4   # ulang untuk video2..5
```
Media (klip, audio) tidak di-commit — jana semula dengan `scripts/build.py` daripada fail .MOV asal.
