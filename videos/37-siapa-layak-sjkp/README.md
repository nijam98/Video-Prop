# Siapa layak mohon SJKP? (9:16)

Format, watak, suara Shahrul, logo dan CTA (s10, rakaman yang sama) ikut `36-bayar-kurang-loan-rumah` (branch `claude/vigilant-ride-a0p0bt`). Isi penting daripada video rujukan; skrip ditulis semula dalam `lines.json`.
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-siapa-layak-sjkp.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-siapa-layak-sjkp.png
```

## Isi daripada video rujukan
- SJKP = Skim Jaminan Kredit Perumahan: bantu rakyat Malaysia beli rumah pertama dengan pinjaman sampai 100%.
- Syarat 1: pembeli rumah pertama. Dah ada rumah, nak tambah atau jadi investor: tak layak.
- Syarat 2: ada pendapatan. Tetap (payslip, bank statement) atau tidak tetap (komisen, Lalamove, Grab, foodpanda, unit trust, ejen insurans/takaful).
- Tambahan pemilik: ejen hartanah (pendapatan komisen) dalam babak 7.
- Ketiga: boleh beli projek baru, subsale atau rumah lelong.

## Semakan (30 Dis 2026, melalui ringkasan carian; laman sjkp.com.my tidak dapat dibuka terus)
- Rumah baru, subsale dan lelong untuk rumah pertama: https://sjkp.com.my/en/faq , https://sjkp.com.my/en/hcgs/eligibility
- Warganegara 18 tahun ke atas, rumah pertama untuk didiami, pekerja gig dan bekerja sendiri boleh mohon, pelaburan tidak layak: https://ringgitplus.com/ms/blog/berita-kewangan-peribadi/tiada-slip-gaji-pekerja-gig-boleh-mohon-pembiayaan-rumah-sehingga-rm500000.html
- Tidak dapat disahkan: had pendapatan semasa (sumber bercanggah), jadi video tidak menyebutnya.
