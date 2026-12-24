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

## Status Clear: gambar dan video untuk status WhatsApp

Buka tab **Status clear** dalam app, atau terus ke `/status.html`. Halaman ini boleh diletak di skrin utama sebagai ikon sendiri dan tidak perlukan token Replicate.

1. Pilih satu atau beberapa gambar/video.
2. Pilih susunan: **Asal** (tiada potongan), **Latar kabur** (penuhkan 9:16) atau **Penuh** (9:16, tepi terpotong).
3. Tekan **Jadikan clear**, kemudian **Hantar ke WhatsApp** dan pilih **Status saya**.

Apa yang dibuat:

| | Hasil |
|---|---|
| Gambar | JPEG kualiti tinggi, maksimum 1080×1920, ditajamkan sedikit (boleh dimatikan) |
| Video | MP4 H.264 + AAC, maksimum 720×1280, sehingga 30 fps, lebih kurang 4.5 Mbps |
| Video panjang | Dipotong kepada bahagian 90, 60 atau 30 saat |
| Video yang sudah sesuai | Tidak dimampatkan semula, jadi kualiti asal kekal |

Fail diproses dalam pelayar phone dan tidak dihantar ke pelayan. Lokasi dan maklumat peranti dalam fail asal dibuang, kecuali nama fail.

Had:

- WhatsApp tetap memampatkan setiap status. App ini mengurangkan kesannya, bukan menghapuskannya, dan tidak boleh menambah detail yang tiada dalam fail asal.
- Video dan butang kongsi perlukan alamat `https://` (Pilihan C) atau `localhost` (Pilihan B). Melalui `http://192.168…` (Pilihan A), hanya gambar dan butang Simpan berfungsi.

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

### Pilihan C: Render (alamat tetap, boleh guna di mana-mana)

Cara paling mudah untuk dapat shortcut di skrin utama yang berfungsi walaupun anda di luar rumah.

1. Daftar di [render.com](https://render.com) dengan akaun GitHub anda.
2. Pilih **New → Blueprint**, kemudian pilih repo `Video-Prop`. Render akan membaca fail `render.yaml`.
3. Isi `REPLICATE_API_TOKEN` dan `APP_PIN` bila diminta, kemudian tekan **Apply**.
4. Selepas beberapa minit, anda dapat alamat seperti `https://video-prop-xxxx.onrender.com`. Buka di phone dan letak di skrin utama (lihat bawah).

Pelan percuma Render:
- Pelayan tidur selepas tiada pengguna untuk seketika. Bila dibuka semula, ambil masa lebih kurang satu minit untuk bangun.
- Fail tidak kekal: video dan sejarah hilang bila pelayan dimulakan semula. Tekan **Simpan** untuk simpan video ke phone, atau naik taraf ke pelan dengan cakera kekal dan tetapkan `DATA_DIR` ke cakera itu.

## Letak shortcut di skrin utama

Buka alamat app di phone. App akan tunjuk kad **"Letak app ini di Skrin Utama"**. Anda juga boleh buka Tetapan ⚙ dan tekan **📲 Cara letak di Skrin Utama**.

- **iPhone (Safari):** tekan butang Kongsi ⬆ (dalam iOS terbaru, ia mungkin di bawah menu ⋯), kemudian pilih **Tambah ke Skrin Utama**.
- **Android (Chrome):** tekan **Pasang** pada kad itu, atau tekan menu ⋮ dan pilih **Tambah ke skrin utama**.

Ikon Video Prop akan muncul di skrin utama dan dibuka dalam skrin penuh seperti app biasa. Di iPhone, app di skrin utama menyimpan data berasingan daripada Safari, jadi anda perlu masukkan PIN dan pilih loghat sekali lagi. Letak token dalam `.env` atau tetapan Render supaya tidak perlu masukkan token di phone.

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
- `public/status.*`: Status Clear. Saiz, kadar bit dan panjang potongan ada dalam `public/status-plan.mjs`.
- `public/vendor/`: pustaka [Mediabunny](https://mediabunny.dev) untuk membaca dan menulis video
- `public/`: antara muka web, manifest PWA dan service worker

Pembolehubah persekitaran: `REPLICATE_API_TOKEN`, `APP_PIN`, `PORT` (lalai 3000), `HOST` (lalai 127.0.0.1), `DATA_DIR` (lalai `./data`), `TRANSLATE_MODEL` (lalai `anthropic/claude-4.5-haiku`).
