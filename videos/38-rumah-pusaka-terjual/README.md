# Rumah pusaka: dari rumah hantu ke TERJUAL (9:16)

Format, watak, suara Shahrul, logo dan CTA (s13, rakaman yang sama) ikut `37-siapa-layak-sjkp` (branch `claude/nice-goodall-qqpyw1`). Isi penting daripada video rujukan; skrip ditulis semula dalam `lines.json`.
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-rumah-pusaka-terjual.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-rumah-pusaka-terjual.png
```

## Isi daripada video rujukan (dibaca daripada sari kata dalam video)
- Kes: pelanggan nak jual rumah buruk, tapi tak boleh kerana dua keadaan.
- 1: pewarisan tak selesai, tak ada duit untuk kos guaman dan pindah milik. 2: rumah dalam keadaan buruk.
- Penyelesaian: duduk berbincang, susun strategi, selesaikan pewarisan, kemaskan rumah. Rumah terjual, hasil jualan untuk ahli keluarga.
- Masalah lain yang disebut: hutang tertunggak, bebanan, dokumen tak selesai.
- Dalam video kita ia dilabel "Kisah contoh", kerana kes itu milik pencipta video rujukan.

## Versi 2 (permintaan pengguna: "detailkan solusi", "saya boleh buat semua", "rumah busuk bagi wangi")
13 babak: hook depan "korang ada rumah pusaka atau busuk" (s0 dalam scenes.js, s1 dalam vo/final), hook rumah hantu, 2 masalah, "saya boleh buat semua", 5 langkah (dokumen, mohon pusaka kecil, tukar nama geran, renovate, cari pembeli), hasil, ajakan save, CTA. "SAYA" ialah ejen baju biru.

## Semakan (31 Dis 2026, melalui ringkasan carian)
- Dokumen (sijil kematian, kad pengenalan pemohon dan waris, bukti hubungan, geran, cukai), notis perbicaraan kepada semua waris, kemudian perintah pembahagian: pautan malaysia.gov.my di bawah. Borang A: https://ecentral.my/pembahagian-harta-pusaka/
- Belum disahkan sumber: hutang tertunggak dilangsaikan daripada hasil jualan (pengetahuan umum). Sebab itu nota skrin berkata "Jika hasil jualan mencukupi. Semak baki hutang dulu."
- Pusaka kecil: nilai harta tak melebihi RM5 juta, diurus JKPTG, hasilnya perintah pembahagian untuk pendaftaran di Pejabat Tanah: https://www.malaysia.gov.my/my/categories/kematian-pusaka/pembahagian-harta-pusaka/prosedur-permohonan-pusaka-kecil
- Pewarisan perlu selesai sebelum harta dipindah atau dijual: https://iqiglobal.com/blog/posts/probate-and-inheritance-property-malaysia
