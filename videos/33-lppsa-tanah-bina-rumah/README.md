# Beli tanah + bina rumah guna LPPSA (9:16)

Format, watak, suara Shahrul, logo dan CTA (babak 11, rakaman yang sama dengan s10 video 32) ikut `32-bila-sesuai-beli-rumah` (branch `claude/funny-newton-7m0aki`). Idea sahaja daripada video rujukan; skrip dan jalan cerita ditulis semula (`lines.json`).
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-lppsa-tanah-bina-rumah.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-lppsa-tanah-bina-rumah.png
```
Disemak 29 Dis 2026 dengan Garis Panduan Pembiayaan Perumahan LPPSA Bil.1/2026 (salinan di laman pihak ketiga: https://suriadin.com/rujukan/Garis-Panduan-Pembiayaan-Perumahan-LPPSA-Bil.-1-2026.pdf):
- Jenis 4 (beli tanah), 7.4.4: Hakmilik Individu sahaja, amaun tidak melebihi 50% kelayakan maksimum semasa, satu lot sahaja.
- Jenis 6 (bina rumah), 7.4.6: geran atas nama pemohon dan telah dicagar, tiada tunggakan, pelan lulus PBT/Pejabat Daerah masih berkuat kuasa, kos pelan dan penyediaan tapak tidak dibiayai.
- 6.2: kelayakan Jenis 6 ikut baki kelayakan semasa termasuk ansuran Jenis 4. Sebab itu RM150,000 kedua ditanda "*contoh".
- Status tanah kediaman (babak 3) ditambah atas permintaan. Garis panduan tidak mewajibkannya secara jelas untuk Jenis 4; lihat 5.6.
- 5.6: tanah pertanian tertakluk kepada undang-undang tanah dan Pejabat Tanah negeri.
- Jenis 4 + Jenis 6 dikira satu kelayakan: https://www.malaysia.gov.my/my/topics/pembiayaan-perumahan-sektor-awam (melalui ringkasan carian)

"Luas tak ada had" datang daripada video rujukan; garis panduan tidak menyatakan had keluasan (nota kaki babak 6). "Kos pelan bayar sendiri" ditambah daripada garis panduan.
