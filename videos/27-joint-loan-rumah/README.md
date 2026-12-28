# Joint loan rumah (9:16)

Format, watak, suara Shahrul, logo dan CTA (s10, rakaman yang sama) ikut `26-pendekkan-loan-rumah` (branch `claude/modest-gates-y2ms09`). Idea sahaja daripada video rujukan; skrip dan jalan cerita ditulis semula (`lines.json`).
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-joint-loan-rumah.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-joint-loan-rumah.png
```
Daripada video rujukan: maksud joint loan; hubungan yang diterima (suami isteri, ibu bapa dan anak, adik beradik, rakan pengarah syarikat sama); pergi seorang tak lepas, bank bagi paling tinggi 60%, 40% cari sendiri; gaji RM5,000 + RM6,000 = RM11,000; komitmen kedua-dua digabung.

Diubah atau ditambah:
- Kawan baik: skrip kata "tak boleh, bank tak iktiraf", ikut video rujukan dan permintaan pemilik. Panduan Malaysia di bawah kata ada bank yang terima kawan, jadi nota kecil minta penonton semak dengan bank.
- Seorang tak bayar, seorang lagi tanggung semua (liabiliti penuh setiap peminjam). Rekod CCRIS kedua-dua disemak.
- "35 tahun" ialah tempoh contoh. "60%" ialah contoh daripada video rujukan, bukan had rasmi.

Disemak 28 Dis 2026 melalui ringkasan carian; laman tidak dibuka terus, tiada dokumen rasmi bank atau BNM ditemui. Hubungan adik beradik dan rakan niaga ikut video rujukan dan amalan umum.
- https://www.iproperty.com.my/guides/joint-property-loan-malaysia
- https://www.propertyguru.com.my/property-guides/what-to-know-about-joint-home-loan-15289
- https://propcashflow.my/blog/joint-home-loan-malaysia-guide/
