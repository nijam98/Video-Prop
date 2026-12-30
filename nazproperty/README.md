# Website NAZ Property

Website katalog hartanah untuk **nazproperty.my**, dihoskan di Cloudflare Workers. Pangkalan data (D1) dan gambar (KV) disimpan dalam akaun Cloudflare pemilik.

- **Tambah listing sendiri** di `/admin`: gambar, harga, penerangan. Boleh simpan sebagai draf, tanda terjual, ubah dan padam.
- **Mesra Google**: setiap listing dapat halaman, tajuk, penerangan, kata kunci dan data berstruktur sendiri, dan terus masuk `/sitemap.xml`. Halaman kawasan dan jenis hartanah juga dibuat sendiri.
- **Carian** ikut kawasan, jenis, bajet, atau ansuran sebulan.
- **Lead**: borang di muka depan, halaman hubungi, setiap listing dan semua semakan kelayakan masuk ke satu dashboard dengan tarikh follow-up, nota, status, sejarah, sumber (TikTok, Google, Facebook) dan muat turun CSV.

Tiada maklumat peribadi dalam repo ini. Nama, nombor telefon, REN dan gambar diisi di **Admin → Tetapan**, dan website dibuka kepada umum hanya selepas nama, nombor WhatsApp, REN dan firma lengkap.

## Cara pasang

### 1. Domain
1. Daftar akaun percuma di Cloudflare, pilih **Onboard a domain**, masukkan `nazproperty.my`, pilih pelan **Free**.
2. Semak senarai rekod DNS yang dijumpai. Kalau ada e-mel @nazproperty.my, pastikan rekod MX dan TXT ada.
3. Di tempat domain didaftarkan, matikan DNSSEC jika ada, kemudian tukar nameserver kepada dua nameserver Cloudflare. Tunggu sehingga 24 jam.

### 2. Website
1. Di Cloudflare, buka **Workers & Pages**, cipta Worker daripada repo GitHub ini. Nama `nazproperty`, root directory `nazproperty`, deploy command `npx wrangler deploy`. Pangkalan data dan storan gambar dicipta sendiri.
2. Buka Worker itu, **Settings → Variables and Secrets**, tambah Secret `ADMIN_PASSWORD` (sekurang-kurangnya 12 aksara).
3. **Settings → Domains & Routes → Add → Custom Domain**: tambah `nazproperty.my` dan `www.nazproperty.my`.

### 3. Isi maklumat
Buka `/admin`, log masuk, pergi ke **Tetapan**. Isi sendiri, atau pilih fail data dalam **Pindah data dari draft**.

### 4. Google
Tambah `nazproperty.my` di Google Search Console, tampal kod pengesahan di **Tetapan**, kemudian hantar `sitemap.xml`. Listing baru akan ditemui sendiri selepas itu. Tiada siapa boleh menjamin tempat pertama di Google.

## Pautan iklan
Tambah `?utm_source=tiktok&utm_campaign=nama-kempen` di hujung pautan supaya dashboard tahu lead datang dari mana.

## Untuk pembangun
```bash
npm install
cp .dev.vars.example .dev.vars   # isi ADMIN_PASSWORD
npm run dev                      # http://localhost:8787
npm test
```
`src/halaman.js` halaman awam, `src/rangka.js` susun atur, `src/panduan.js` panduan, `src/admin.js` admin, `src/api.js` lead dan gambar, `src/db.js` data, `public/shared.js` dikongsi pelayan dan pelayar. Fon di bawah lesen SIL OFL (`public/fonts/LICENSE.txt`). Lagu ialah gubahan asal untuk website ini.

## Sambungan pembantu (tambah listing dari luar)

Tetapan, bahagian "Sambung dengan Claude", mencipta satu kunci. Hantar sebagai `Authorization: Bearer <kunci>`.

| Laluan | Guna |
| --- | --- |
| `GET /pembantu/listing` | baca semua listing |
| `POST /pembantu/gambar?saiz=l` | gambar 1600px, pulangkan `id`; kemudian `?saiz=s&id=<id>` untuk 800px |
| `POST /pembantu/video?n=0` | video MP4 berpotong 2MB, pulangkan `id`; kemudian `?n=1&id=<id>` dan seterusnya. Simpan dalam `r.fm` sebagai `<id>-<saiz bait>-<id gambar muka>` |
| `POST /pembantu/listing` | `{ id?, r, im, o }`, sama seperti borang admin. Untuk ubah, hantar semula semua medan `r` |
| `POST /pembantu/status` | `{ id, o }`: 0 dipaparkan, 1 draf, 2 terjual |

Kunci ini tidak boleh baca lead, ubah tetapan atau padam listing. Jangan simpan kunci dalam repo.
