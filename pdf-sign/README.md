# TandaPDF

App web satu fail untuk mengisi dan menandatangani PDF, seperti Adobe Fill & Sign.
Semua kerja berlaku dalam pelayar: PDF anda tidak dimuat naik ke mana-mana pelayan.

## Pasang di homescreen

Buka laman app dalam pelayar telefon, kemudian:
- **iPhone (Safari)**: butang Kongsi → *Add to Home Screen*.
- **Android (Chrome)**: menu ⋮ → *Add to Home screen* / *Install app*.

Selepas dipasang, app dibuka skrin penuh dengan ikon sendiri dan masih boleh digunakan tanpa internet.
Di telefon, butang **Muat turun** membuka menu kongsi supaya PDF boleh terus disimpan ke Fail atau dihantar melalui WhatsApp.

## Cara guna

1. Buka `index.html` dalam pelayar (Chrome, Edge, Safari atau Firefox).
2. Klik **Buka PDF** atau seret fail PDF ke dalam tetingkap.
3. Pilih alat, kemudian klik pada halaman untuk meletakkannya:
   - **Teks**: klik dan terus menaip. Klik sekali lagi pada teks yang dipilih untuk menyunting.
   - **Tandatangan / Parap**: lukis, taip (4 gaya tulisan tangan) atau muat naik gambar.
     Latar putih pada gambar boleh dibuang secara automatik. Tandatangan disimpan dalam pelayar untuk guna semula.
   - **Tarikh**: tarikh hari ini (dd/mm/yyyy).
   - **Tanda ✓, Pangkah ✗, Titik**: boleh diletak berulang kali sehingga tekan Esc.
   - **Garisan**: untuk memotong atau menggaris.
4. Seret untuk mengalih, tarik bulatan biru di sudut untuk mengubah saiz.
   Bar kecil di atas objek: tukar warna, saiz teks, salin, padam.
5. Klik **Muat turun** untuk menyimpan `nama-fail-ditandatangani.pdf`.

## Pintasan papan kekunci

| Kekunci | Tindakan |
| --- | --- |
| `V` `T` `S` `I` `D` `C` `X` | Pilih, Teks, Tandatangan, Parap, Tarikh, ✓, ✗ |
| `Ctrl+Z` / `Ctrl+Shift+Z` | Buat asal / buat semula |
| `Delete` | Padam objek dipilih |
| Anak panah (`Shift` = 10pt) | Alih objek sedikit |
| `+` / `-` | Zum |
| `Ctrl+O` / `Ctrl+S` | Buka / muat turun |
| `Esc` | Berhenti alat semasa |

## Teknikal

- Paparan PDF: [pdf.js](https://mozilla.github.io/pdf.js/) 3.11.174
- Penulisan PDF: [pdf-lib](https://pdf-lib.js.org/) 1.17.1 (kedua-duanya dari cdnjs)
- Teks, ✓/✗, titik dan garisan ditulis sebagai vektor; tandatangan sebagai imej PNG lut sinar.
- Halaman berputar (90°/180°/270°) dan CropBox disokong.
- Had: teks menggunakan fon Helvetica standard, jadi aksara bukan Latin (cth. Jawi, Cina) akan jadi `?`.
  PDF yang dikunci kata laluan perlu dibuka kuncinya dahulu.
