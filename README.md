# Video Prop: Mesin Buat Video AI

Aplikasi peribadi untuk buat video AI dari phone. Dikunci dengan PIN supaya hanya anda boleh guna, dan semua teks boleh ditukar ke loghat:

- **Baku**: Bahasa Melayu standard
- **Utara**: Kedah, Penang, Perlis
- **Selatan**: Johor, Melaka
- **Pantai Timur**: Kelantan, Terengganu

Anda boleh tulis prompt dalam loghat sendiri. Aplikasi akan terjemahkan ke English dahulu (menggunakan Claude Haiku di Replicate), kerana model video faham English paling baik. Prompt asal dan versi English kedua-duanya dipaparkan.

## Model video

| Model | Kelebihan | Gambar mula | Audio |
|---|---|---|---|
| Google Veo 3.1 Fast | Kualiti tinggi, pantas | Ya | Ya |
| Google Veo 3.1 | Kualiti terbaik Veo | Ya | Ya |
| Kling 2.5 Turbo Pro | Pergerakan realistik | Ya | Tidak |
| MiniMax Hailuo 02 | Pergerakan yang baik | Ya | Tidak |
| Seedance 1 Pro Fast | Banyak pilihan nisbah | Ya | Tidak |
| Seedance 1 Lite | Murah, sesuai untuk mencuba | Ya | Tidak |
| Wan 2.5 | Model terbuka | Tidak | Tidak |

## Satu gambar, banyak video

1. Pilih satu gambar.
2. Tekan **Cadangkan idea dari gambar**: AI melihat gambar dan mengisi beberapa idea gerakan yang berbeza (kamera, aksi, cuaca, cahaya). Anda juga boleh tulis sendiri dan tekan **+ Tambah prompt lain** (sehingga 6 prompt).
3. Pilih **bilangan video bagi setiap prompt** (1 hingga 4 variasi).
4. Tekan **Jana N video**. Semua video dijana serentak daripada gambar yang sama.

Contoh: 3 prompt × 2 variasi = 6 video. Had sekali jalan ialah 12 video. Setiap video dicaj berasingan oleh Replicate, jadi jumlahnya dipaparkan sebelum anda tekan butang.

## Ciri-ciri

- Reka untuk skrin phone: tab bawah, butang besar, boleh dipasang ke Skrin Utama seperti app
- Kunci PIN (sesi kekal 90 hari; 5 kali PIN salah = dikunci 15 minit)
- Muat naik gambar dari galeri sebagai babak pertama
- Notifikasi bila video siap, butang Simpan dan Kongsi (contohnya ke WhatsApp)
- Video disimpan dalam `data/videos/`, kerana pautan Replicate luput selepas lebih kurang sejam

## Sediakan dahulu

1. Daftar di [replicate.com](https://replicate.com), tambah kaedah bayaran, salin API token di [halaman token](https://replicate.com/account/api-tokens).
2. Salin `.env.example` ke `.env` dan isi `REPLICATE_API_TOKEN` serta `APP_PIN` (contoh: 4 hingga 8 nombor).

Perlu [Node.js](https://nodejs.org) versi 18 atau lebih baharu. Tiada pakej lain perlu dipasang.

## Cara guna di phone

### Pilihan A: Komputer di rumah + phone (iPhone atau Android)

Aplikasi berjalan di komputer, anda guna dari phone melalui Wi-Fi yang sama.

1. Dalam `.env`, tetapkan `HOST=0.0.0.0` dan isi `APP_PIN`.
2. Jalankan `npm start`. Terminal akan tunjuk alamat seperti `http://192.168.1.20:3000`.
3. Buka alamat itu di phone, masukkan PIN, pilih loghat.
4. Pasang sebagai app:
   - **iPhone (Safari)**: tekan Kongsi, kemudian **Tambah ke Skrin Utama**
   - **Android (Chrome)**: tekan menu ⋮, kemudian **Tambah ke skrin utama**

Komputer perlu terus hidup semasa anda menjana video. Tanpa PIN, pelayan tidak akan mula bila `HOST=0.0.0.0`.

### Pilihan B: Android sahaja, berjalan terus dalam phone

Guna [Termux](https://f-droid.org/packages/com.termux/) (pasang dari F-Droid):

```bash
pkg install nodejs
# salin folder projek ini ke phone (contohnya muat turun ZIP dari GitHub), kemudian:
cd Video-Prop
cp .env.example .env   # isi token dan PIN
npm start
```

Buka `http://localhost:3000` di Chrome dan pasang ke skrin utama. Termux mesti dibiarkan terbuka semasa menjana video.

### Pilihan C: Pelayan awan (boleh guna di mana-mana)

Aplikasi boleh dihoskan di Render, Railway, VPS dan seumpamanya. Tetapkan pembolehubah `REPLICATE_API_TOKEN`, `APP_PIN`, `HOST=0.0.0.0`, dan arahan mula `npm start`. Gunakan cakera kekal (persistent disk) untuk `DATA_DIR` jika mahu video kekal selepas pelayan dimulakan semula.

## Kos

Replicate mengecaj setiap video mengikut model, tempoh dan resolusi. Seedance 1 Lite dan Wan 2.5 paling murah; Veo 3.1 paling mahal. Terjemahan prompt kosnya sangat kecil (kurang dari satu sen setiap kali). Semak harga di halaman setiap model di Replicate.

## Untuk pembangun

```bash
npm test   # ujian menggunakan pelayan Replicate palsu, tiada token diperlukan
```

- `src/server.js`: pelayan HTTP, kunci PIN, terjemahan, cadangan dari gambar, API `/api/jobs` dan `/api/suggest`
- `src/models.js`: senarai model dan pemetaan input. Tambah model baharu di sini.
- `src/replicate.js`: klien API Replicate
- `public/i18n.js`: semua teks dalam empat loghat. Betulkan perkataan loghat di sini.
- `public/`: antara muka web, manifest PWA dan service worker

Pembolehubah persekitaran: `REPLICATE_API_TOKEN`, `APP_PIN`, `PORT` (lalai 3000), `HOST` (lalai 127.0.0.1), `DATA_DIR` (lalai `./data`), `TRANSLATE_MODEL` (lalai `anthropic/claude-4.5-haiku`).
