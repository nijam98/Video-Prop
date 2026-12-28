# Video Prop: Mesin Buat Video AI

Aplikasi peribadi untuk buat video AI dari phone. Dikunci dengan PIN supaya hanya anda boleh guna, dan semua teks boleh ditukar ke loghat:

- **Baku**: Bahasa Melayu standard
- **Utara**: Kedah, Penang, Perlis
- **Selatan**: Johor, Melaka
- **Pantai Timur**: Kelantan, Terengganu

Anda boleh tulis prompt dalam loghat sendiri. Aplikasi akan terjemahkan ke English dahulu (menggunakan Muse Ember dengan key Meta, atau Claude Haiku di Replicate), kerana model video faham English paling baik. Prompt asal dan versi English kedua-duanya dipaparkan. Dialog dalam tanda petikan kekal dalam bahasa asal.

## Model video

| Model | Kelebihan | Gambar mula | Audio |
|---|---|---|---|
| **Muse Video 2 (Meta)** | Model utama: 4 hingga 30 saat, 720p, gambar rujukan | Ya | Ya |
| Google Veo 3.1 Fast | Kualiti tinggi, pantas | Ya | Ya |
| Google Veo 3.1 | Kualiti terbaik Veo | Ya | Ya |
| Kling 2.5 Turbo Pro | Pergerakan realistik | Ya | Tidak |
| MiniMax Hailuo 02 | Pergerakan yang baik | Ya | Tidak |
| Seedance 1 Pro Fast | Banyak pilihan nisbah | Ya | Tidak |
| Seedance 1 Lite | Murah, sesuai untuk mencuba | Ya | Tidak |
| Wan 2.5 | Model terbuka | Tidak | Tidak |

Muse Video 2 menggunakan key Meta. Model lain menggunakan token Replicate. Anda hanya perlu key untuk model yang anda guna.

## Supaya video nampak real

- **Nampak Real** (sedia aktif) menambah arahan cahaya semula jadi, tekstur sebenar dan gerakan biasa di hujung prompt. Prompt anda sendiri tidak diubah. Tutup untuk kartun atau fantasi.
- **Mula dengan gambar sebenar.** Nisbah video dipilih mengikut bentuk gambar.
- **Gambar rujukan** (Muse sahaja, sehingga 5): beri gambar orang atau produk yang sama dari sudut berbeza, dan tulis siapa atau apa. Rupa akan lebih konsisten, tetapi tidak semestinya sama tepat.
- **Satu aksi kecil bagi setiap video**, lebih kurang 10 saat, biasanya memberi hasil terbaik.
- Guna gambar orang lain dengan izin mereka sahaja, dan label video sebagai AI bila disiarkan. Meta menyekat selebriti dan ahli politik terkenal.

## Satu gambar, banyak video

1. Pilih satu gambar.
2. Tekan **Cadangkan idea dari gambar**: AI melihat gambar dan mengisi beberapa idea gerakan yang berbeza (kamera, aksi, cuaca, cahaya). Anda juga boleh tulis sendiri dan tekan **+ Tambah prompt lain** (sehingga 6 prompt).
3. Pilih **bilangan video bagi setiap prompt** (1 hingga 4 variasi).
4. Tekan **Jana N video**. Semua video dijana serentak daripada gambar yang sama.

Contoh: 3 prompt × 2 variasi = 6 video. Had sekali jalan ialah 12 video. Setiap video dicaj berasingan, jadi jumlahnya dipaparkan sebelum anda tekan butang.

## Ciri-ciri

- Reka untuk skrin phone: tab bawah, butang besar, boleh dipasang ke Skrin Utama seperti app
- Kunci PIN (sesi kekal 90 hari; 5 kali PIN salah = dikunci 15 minit)
- Muat naik gambar dari galeri sebagai babak pertama
- Notifikasi bila video siap, butang Simpan dan Kongsi (contohnya ke WhatsApp)
- Gambar dikecilkan dalam phone sebelum dihantar, dan maklumat tersembunyi seperti lokasi GPS dibuang
- Video disimpan dalam `data/videos/` bila app dibuka selepas video siap. Replicate menyimpan video lebih kurang sejam sahaja, Meta 30 hari

## Sediakan dahulu

1. Dapatkan sekurang-kurangnya satu key, dan tambah kaedah bayaran:
   - **Meta** (Muse Video 2): daftar di [dev.meta.ai](https://dev.meta.ai), buka tab API keys dan cipta key.
   - **Replicate** (model lain): daftar di [replicate.com](https://replicate.com) dan salin token di [halaman token](https://replicate.com/account/api-tokens).
2. Salin `.env.example` ke `.env` dan isi `META_API_KEY` dan/atau `REPLICATE_API_TOKEN`, serta `APP_PIN` (contoh: 4 hingga 8 nombor).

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
3. Isi `META_API_KEY` dan/atau `REPLICATE_API_TOKEN`, serta `APP_PIN` bila diminta, kemudian tekan **Apply**.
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

**Muse Video 2:** US$0.08 sesaat (Disember 2026), jadi video 10 saat berharga US$0.80. Anggaran dipaparkan di atas butang Jana. Video yang sudah dihantar tidak boleh dibatalkan.

**Replicate** mengecaj setiap video mengikut model, tempoh dan resolusi. Veo, Seedance 1 Pro Fast dan Wan bermula pada 1080p, jadi pilih resolusi lebih rendah untuk percubaan murah. Seedance 1 Lite dan Wan 2.5 paling murah; Veo 3.1 paling mahal. Terjemahan prompt kosnya sangat kecil (kurang dari satu sen setiap kali). Semak harga di halaman setiap model di Replicate.

## Untuk pembangun

```bash
npm test   # ujian menggunakan pelayan Meta dan Replicate palsu, tiada token diperlukan
```

- `src/server.js`: pelayan HTTP, kunci PIN, terjemahan, cadangan dari gambar, API `/api/jobs` dan `/api/suggest`
- `src/models.js`: senarai model dan pemetaan input. Tambah model baharu di sini.
- `src/meta.js`: klien Meta Model API (Muse Video 2 dan Muse Ember)
- `src/replicate.js`: klien API Replicate
- `public/i18n.js`: semua teks dalam empat loghat. Betulkan perkataan loghat di sini.
- `public/`: antara muka web, manifest PWA dan service worker

Pembolehubah persekitaran: `META_API_KEY`, `REPLICATE_API_TOKEN`, `APP_PIN`, `PORT` (lalai 3000), `HOST` (lalai 127.0.0.1), `DATA_DIR` (lalai `./data`), `TRANSLATE_MODEL` (lalai `anthropic/claude-4.5-haiku`), `META_TEXT_MODEL` (lalai `muse-ember-1.1`).
