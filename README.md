# Video Prop: Penjana Video AI

Aplikasi web ringkas untuk menjana video daripada teks (atau daripada gambar) menggunakan model AI terkini melalui [Replicate](https://replicate.com).

## Model yang disokong

| Model | Kelebihan | Gambar mula | Audio |
|---|---|---|---|
| Google Veo 3.1 Fast | Kualiti tinggi, pantas | Ya | Ya |
| Google Veo 3.1 | Kualiti terbaik Veo | Ya | Ya |
| Kling 2.5 Turbo Pro | Pergerakan realistik | Ya | Tidak |
| MiniMax Hailuo 02 | Fizik yang baik | Ya | Tidak |
| Seedance 1 Pro Fast | Banyak pilihan nisbah | Ya | Tidak |
| Seedance 1 Lite | Murah, sesuai untuk mencuba | Ya | Tidak |
| Wan 2.5 | Model terbuka | Tidak | Tidak |

## Ciri-ciri

- Tulis prompt, pilih model, nisbah (16:9, 9:16, 1:1 dan lain-lain), tempoh dan resolusi
- Muat naik gambar sebagai bingkai pertama (image-to-video)
- Prompt negatif, seed dan pilihan audio (untuk model yang menyokongnya)
- Status kerja dipaparkan secara langsung; kerja boleh dibatalkan
- Setiap video yang siap disimpan dalam folder `data/videos/`, kerana pautan Replicate tamat tempoh selepas lebih kurang sejam
- Galeri sejarah: tonton semula, muat turun, guna semula prompt atau padam
- Antara muka dalam Bahasa Melayu

## Cara guna

Perlu [Node.js](https://nodejs.org) versi 18 atau lebih baharu. Tiada pakej lain perlu dipasang.

1. Daftar di [replicate.com](https://replicate.com), tambah kaedah bayaran, kemudian salin API token di [halaman token](https://replicate.com/account/api-tokens).
2. Salin `.env.example` ke `.env` dan isi token:
   ```bash
   cp .env.example .env
   # edit .env: REPLICATE_API_TOKEN=r8_...
   ```
   Atau langkau langkah ini dan masukkan token melalui butang **Tetapan** dalam aplikasi.
3. Jalankan:
   ```bash
   npm start
   ```
4. Buka http://localhost:3000

## Kos

Setiap video dicaj oleh Replicate mengikut model, tempoh dan resolusi. Seedance 1 Lite dan Wan 2.5 paling murah; Veo 3.1 paling mahal. Semak harga semasa di halaman setiap model di Replicate sebelum menjana banyak video.

## Untuk pembangun

```bash
npm test   # ujian menggunakan pelayan Replicate palsu, tiada token diperlukan
```

- `src/server.js`: pelayan HTTP, API `/api/jobs`, simpanan sejarah dan video
- `src/models.js`: senarai model dan cara medan borang dipetakan ke input setiap model. Tambah model baharu di sini.
- `src/replicate.js`: klien API Replicate
- `public/`: antara muka web

Pembolehubah persekitaran: `REPLICATE_API_TOKEN`, `PORT` (lalai 3000), `HOST` (lalai 127.0.0.1), `DATA_DIR` (lalai `./data`).

Jika `HOST=0.0.0.0`, sesiapa dalam rangkaian anda boleh menjana video menggunakan token pada pelayan. Jangan dedahkan aplikasi ini ke internet tanpa perlindungan kata laluan.
