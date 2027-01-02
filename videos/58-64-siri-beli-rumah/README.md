# Siri 58-64: cara beli rumah pertama, part 1 sampai 7

Topik setiap part ikut siri rujukan di TikTok; skrip, contoh kiraan dan lukisan ditulis baharu. Skrip dalam `isi/vNN.js`, alat bersama dalam `kit/` (alat khas siri ini: `kit/alat3.js`).

    node kit/sedia.js NN
    python3 kit/tts_elevenlabs.py NN && python3 kit/vo_fit.py isi/vNN/vo 1.04
    kit/helaian.sh NN                                  # gambar semakan
    python3 kit/audio.py isi/vNN/vo mix.wav
    node kit/render.js NN video keluar.mp4 mix.wav 1
    node kit/render.js NN cover cover.png

## Sumber fakta (disemak 2 Jan 2027)
- 59: semakan REN di lpeph.gov.my (speedhome.com)
- 61: deposit 2-3% dahulu, baki 7% masa SPA, akaun klien, syarat pulangan: propertyguru.com.my/property-guides/what-is-an-earnest-deposits-815. Angka 3.24% (termasuk SST) hanya daripada video rujukan
- 62: ansuran RM270,000, 35 tahun, 4% = lebih kurang RM1,195. Loan 90% atas nilaian RM280,000 = RM252,000
- 63: duti setem rumah pertama sampai RM500,000, SPA 1 Jan 2027 hingga 31 Dis 2030 (Bajet 2027): The Star 9 Okt 2026, PropertyGuru
- 64: tempoh 3 bulan; kes kebenaran negeri 6-9 bulan: starproperty.my
