# Part 1 — "Gaji RM8K Kena Reject" (versi kartun 2D, dunia kampung bukit)

Gaya: stickman kartun flat 2D (garis hitam tebal, kepala bulat, pipi merah), kad info putih di atas,
caption karaoke di jalur beige bawah — ikut gaya video rujukan. Latar: kampung bukit fantasi
(rumah pintu bulat dalam bukit, jambatan batu, hutan gelap, gunung naga, kedai kopi kayu).

| # | Latar | Visual | VO | Kad |
|---|---|---|---|---|
| 1 | Kampung bukit, "BANK BUKIT" | Hero pegang skrol, cop merah DITOLAK | Gaji RM8,000. Mohon rumah... REJECT. | ❌ GAJI RM8K KENA REJECT |
| 2 | Rumah pintu bulat jiran | Jiran bertudung lompat gembira pegang kunci emas | Jiran kau, gaji RM3,500. LULUS rumah RM300K! | ✅ RM3.5K LULUS?! |
| 3 | Bilik sewa sempit, bocor | Hero bayar syiling sewa kepada tuan rumah, mimpi rumah bukit | Kau pun nak rumah bukit sendiri. Penat bayar sewa rumah orang. | 🏠 PENAT BAYAR SEWA? |
| 4 | Jambatan batu | Peta 3 perangkap → hero pikul guni HUTANG, meter DSR naik ke merah | Tapi dalam perjalanan, ada tiga perangkap. Satu, hutang kereta dan kad kredit, buat DSR kau tinggi. | 1️⃣ DSR TINGGI |
| 5 | Hutan gelap | Skrol REKOD KREDIT bercahaya merah | Dua, bayaran tertunggak, rosakkan rekod kredit. | 2️⃣ REKOD KREDIT MERAH |
| 6 | Gunung naga | Naga bakar guni BOOKING RM10,000 jadi abu | Tiga, bayar booking dulu, loan reject, duit hangus! | 3️⃣ BOOKING HANGUS 🔥 |
| 7 | Kedai Kopi Bukit | Orang tua bijak tunjuk peta: 1 SEMAK KELAYAKAN → 2 BARU CARI RUMAH | Jadi buat terbalik! Semak kelayakan dulu, baru cari rumah! | 🔑 SEMAK KELAYAKAN DULU! |
| 8 | Sunburst kuning | Hero + orang tua bijak tunjuk ke bawah | Komen RUMAH, aku semak kelayakan kau, free. | 💬 KOMEN "RUMAH" |

Render semula: `npm install && python3 tts.py && FMT=png node render.mjs video`, kemudian enkod `frames/%04d.png` + `vo/VO-FULL.mp3` (lihat `story.js`). Video akhir: `FINAL-Part1-Rumah-Bukit.mp4` di akar repo.
