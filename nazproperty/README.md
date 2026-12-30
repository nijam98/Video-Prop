# Website NAZ Property

Website katalog hartanah untuk **nazproperty.my**.

- **Tambah projek sendiri** di `/admin`: gambar, harga, penerangan, kata kunci. Boleh simpan sebagai draf dahulu.
- **Mesra Google**: setiap projek dapat halaman, tajuk, ringkasan dan data berstruktur sendiri, dan masuk ke `/sitemap.xml` secara automatik. Halaman kawasan (`/kawasan/changlun`) juga dibuat sendiri.
- **Banyak projek** dengan carian dan tapisan: bajet, kawasan, jenis, bilik, kategori, Rizab Melayu, LPPSA.
- **Dashboard lead**: lead baru, susulan, sumber (TikTok, Google, Facebook), peringkat, prestasi setiap projek dan muat turun CSV.

Dihoskan di Cloudflare Workers. Pangkalan data (D1) dan gambar (KV) disimpan di akaun Cloudflare anda.

## Cara pasang

### 1. Sambungkan domain ke Cloudflare
1. Daftar akaun percuma di [cloudflare.com](https://dash.cloudflare.com/sign-up).
2. Tambah domain `nazproperty.my` dan pilih pelan **Free**. Cloudflare beri dua nameserver.
3. Di akaun Yeahhost, buka domain `nazproperty.my` dan tukar nameserver kepada dua nameserver itu.
4. Tunggu e-mel Cloudflare yang mengatakan domain sudah aktif. Biasanya dalam beberapa jam, kadang-kadang sehingga 24 jam.

### 2. Pasang website
1. Di Cloudflare, buka **Workers & Pages → Create** dan import repo GitHub `Video-Prop`.
2. Nama Worker: `nazproperty`. Root directory: `nazproperty`. Pilih cawangan yang mengandungi folder ini. Deploy command: `npx wrangler deploy`.
3. Selepas siap, buka Worker itu → **Settings → Variables and Secrets** → tambah **Secret** bernama `ADMIN_PASSWORD`. Guna sekurang-kurangnya 12 aksara dan jangan guna semula kata laluan lain.
4. Di **Settings → Domains & Routes**, tambah Custom Domain `nazproperty.my`, dan satu lagi `www.nazproperty.my`.

### 3. Isi maklumat
1. Buka `https://nazproperty.my/admin` dan log masuk.
2. **Tetapan**: isi nama, nombor WhatsApp, REN, agensi dan logo.
3. **Projek → + Projek baru**: tambah projek pertama.

### 4. Beritahu Google (sekali sahaja)
Ikut tiga langkah di **Tetapan → Google Search Console**. Selepas sitemap dihantar, projek baru akan ditemui oleh Google sendiri. Untuk percepatkan satu projek, tampal alamatnya di Search Console dan tekan **Request indexing**.

Tiada website yang boleh menjamin tempat pertama di Google. Yang membantu: penerangan yang ditulis sendiri, gambar sebenar, nama kawasan dalam tajuk, dan pautan ke website dari TikTok, Facebook dan Google Business Profile.

## Had percuma Cloudflare
100,000 permintaan sehari, 500 MB pangkalan data, dan 1 GB gambar dengan 1,000 kali simpan sehari. Setiap gambar disimpan dalam dua saiz.

## Pautan iklan
Untuk tahu kempen mana yang bawa lead, tambah hujung ini pada pautan: `?utm_source=tiktok&utm_campaign=nama-kempen`.

## Untuk pembangun
```bash
npm install
cp .dev.vars.example .dev.vars   # isi ADMIN_PASSWORD
npm run dev                      # http://localhost:8787
npm test
```
`src/public.js` halaman awam, `src/admin.js` admin, `src/db.js` data, `public/shared.js` tajuk dan ringkasan Google. Fon Archivo di bawah lesen SIL OFL (`public/fonts/LICENSE.txt`).
