# Rumah subsale vs projek baru (9:16)

Latar langit biru muda berawan sama dengan `18-refinance`. Suara Shahrul, muzik, logo The Haus Property dan CTA (s11) sama dengan `20-lppsa-upgrade` (branch `claude/ecstatic-ride-e0e3ip`). Idea sahaja daripada video rujukan; skrip, contoh kiraan, watak dan jalan cerita ditulis semula (`lines.json`).
```
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-rumah-subsale-vs-projek-baru.mp4 out/mix.wav 1
```
Kiraan (4% setahun, 35 tahun, loan RM400,000):
- Ansuran penuh RM1,771 sebulan (disebut ±RM1,800).
- Faedah progresif bila 50% dilepaskan: RM200,000 x 4% / 12 = RM667 (disebut ±RM700). Naik ikut peringkat pembinaan.
- Campur sewa contoh RM1,200 = RM1,867 (disebut ±RM1,900).

Fakta (disemak 26 Dis 2026):
- Subsale: tempoh 3+1 bulan lazim; kes mudah 3 hingga 4 bulan, consent atau leasehold tambah 1 hingga 3 bulan: https://dnh.com.my/?p=6883 dan https://iqiglobal.com/blog/posts/market-insights/sub-sale-property-7-steps-to-buy-a-second-hand-house-in-malaysia. "3 ke 6 bulan" ialah anggaran daripada sumber ini. Video rujukan menyebut "bulan depan"; tidak digunakan.
- Tempoh baiki kecacatan 24 bulan dari milikan kosong: https://www.edgeprop.my/guides/buying/malaysian-property-buyers-guide-defect-liability-period-and-developer-accountability
- Video tunjuk projek landed: siap 24 bulan (Jadual G). Strata 36 bulan (Jadual H), tidak disebut: https://www.hba.org.my/laws/housing_reg/2002/schedule_g.htm dan https://www.hba.org.my/laws/housing_reg/2002/schedule_h.htm
- Kos guaman percuma ialah promosi pemaju, bukan hak pembeli; tiada sumber rasmi ditemui.
