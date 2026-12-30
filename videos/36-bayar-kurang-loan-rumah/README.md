# Bayar loan rumah kurang RM200, apa jadi? (9:16)

Format, watak, suara Shahrul, logo dan CTA (s10, rakaman yang sama) ikut `33-dividen-asb-bayar-principal` (branch `claude/affectionate-hamilton-rj69mp`). Isi penting daripada video rujukan; skrip ditulis semula dalam `lines.json`.
```
# versi tanpa suara: python3 anggar_masa.py && python3 audio.py vo/tanpa-suara out/mix.wav, kemudian render ke out/TANPA-SUARA-...mp4
python3 tts_elevenlabs.py && python3 vo_fit.py vo/final 1.04 && python3 audio.py vo/final out/mix.wav
node render.js video out/FINAL-bayar-kurang-loan-rumah.mp4 out/mix.wav 1
node poster.js poster.html out/COVER-bayar-kurang-loan-rumah.png
```

## Isi daripada video rujukan
- Ansuran RM1,200 tetapi dibayar RM1,000: salah di mata bank.
- Perjanjian pinjaman sudah ada jadual (contoh RM1,200, kemudian RM1,100) sampai habis 30 tahun.
- Bayar kurang: bulan itu belum sempurna, jadi tertunggak 1 bulan.
- Bayar lebih tanpa maklum bank: masuk satu floating account; bila ada bulan tertunggak, bank ambil duit itu.
- Nak tolak principal: maklum bank.

## Semakan (30 Dis 2026, melalui ringkasan carian)
- Bank Muamalat: bayaran bulanan kurang daripada jumlah sepatutnya menjadikan bulan itu tertunggak; caj lewat (ta'widh) 1%; boleh jejas rekod kredit. https://www.muamalat.com.my/downloads/TipsBayarTipTop-Personal-Financing.pdf (dokumen pembiayaan peribadi, bukan rumah)
- Bayaran lebih boleh direkod sebagai advance, offset atau prepayment: https://www.stashaway.my/r/pay-off-home-loan-early-malaysia
- UOB: maklumkan bank dahulu untuk kurangkan principal: https://www.imoney.my/home-loan/uob/intelligent-home-loan
- Tidak ditemui: sumber rasmi yang sahkan bayaran separa direkod sebagai satu bulan penuh dalam CCRIS. "Tertunggak satu bulan" ikut video rujukan.
