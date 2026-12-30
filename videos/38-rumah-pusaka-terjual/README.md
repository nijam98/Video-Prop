# Rumah pusaka: dari rumah hantu ke TERJUAL (9:16)

Format, watak, suara Shahrul, logo dan CTA (s10, rakaman yang sama) ikut `37-siapa-layak-sjkp` (branch `claude/nice-goodall-qqpyw1`). Isi penting daripada video rujukan; skrip ditulis semula dalam `lines.json`.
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

## Semakan (30 Dis 2026, melalui ringkasan carian)
- Pusaka kecil: nilai harta tak melebihi RM5 juta, diurus JKPTG, hasilnya perintah pembahagian untuk pendaftaran di Pejabat Tanah: https://www.malaysia.gov.my/my/categories/kematian-pusaka/pembahagian-harta-pusaka/prosedur-permohonan-pusaka-kecil
- Pewarisan perlu selesai sebelum harta dipindah atau dijual: https://iqiglobal.com/blog/posts/probate-and-inheritance-property-malaysia
