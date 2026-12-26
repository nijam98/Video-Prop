# SJKP: rumah RM300 ribu, loan sampai RM360 ribu (9:16)

Format, watak, suara Shahrul, logo dan CTA (s10, suara yang sama) ikut `21-rumah-siap-vs-projek-baru` (branch `claude/trusting-archimedes-wxvsis`). Idea sahaja daripada video rujukan; skrip dan jalan cerita ditulis semula (`lines.json`).
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-sjkp-120.mp4 out/mix.wav 1
node cover.js
```
Fakta (disemak 26 Dis 2026):
- SJKP MADANI: had RM360,000; jaminan sehingga 120% harga rumah = 100% harga rumah + 20% untuk MRTA/MRTT, LTHOT, guaman, penilaian, ubah suai dan perabot: https://www.sjkp.com.my/skim-my/skim-sjkp-madani
- Rumah mampu milik bawah RM300,000, sasaran B40 dan M40; kategori Rumah Inklusif 110%, had RM500,000: Ucapan Belanjawan 2027 ms. 120, https://belanjawan.mof.gov.my/pdf/belanjawan2027/ucapan/ub27.pdf
- Gaji tetap dan bekerja sendiri, warganegara 18 tahun ke atas, rumah pertama untuk didiami: https://www.sjkp.com.my/skim-my/kelayakan
- Ansuran (4% setahun, 35 tahun): RM300,000 = RM1,328; RM360,000 = RM1,594 sebulan.

Beza dengan video rujukan:
- Rujukan kata kerajaan keluarkan bajet melalui bank. SJKP ialah jaminan; duit pinjaman datang dari bank.
- Rujukan kata rumah pusaka membatalkan status rumah pertama. Tiada sumber rasmi SJKP ditemui, jadi video hanya suruh semak dengan bank.
