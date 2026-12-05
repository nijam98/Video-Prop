# PART 1: "Gaji RM8K Kena Reject" — Versi Stick Man 3D + Background Real

Gaya: **watak stick man 3D (CGI)** diletakkan dalam **persekitaran sebenar yang fotorealistik** (macam live-action + watak animasi, gaya "Roger Rabbit / iklan CGI").
Format: 9:16 menegak · Jumlah: 35 saat · 8 scene

---

## 🔒 BLOK WATAK (copy-paste dalam SETIAP prompt supaya watak konsisten)

> **[WATAK]** = `a 3D stick man character, smooth glossy white matte-plastic body, round spherical head with simple black oval eyes and an expressive line mouth, thin cylindrical arms and legs with soft rounded joints, small round hands with simple fingers, Pixar-quality 3D render, subsurface lighting, casting realistic shadows and reflections on the real environment`

**Watak pasangan (Scene 3):**
- Lelaki: guna [WATAK] + `wearing a small navy blue polo shirt`
- Perempuan: guna [WATAK] + `wearing a soft pink hijab and a long beige baju kurung`

## 🌏 BLOK BACKGROUND REAL (tambah di hujung setiap prompt)

> `photorealistic real-world background, live-action footage look, shot on Sony FX3 35mm lens, natural lighting, shallow depth of field, realistic textures, the CGI stick man is seamlessly composited into the real scene, 9:16 vertical, cinematic`

## 🚫 NEGATIVE PROMPT (kalau tool support — Kling, Hailuo, dll.)

> `cartoon background, 2D, flat drawing, illustrated environment, anime, low poly, blurry, distorted limbs, extra limbs, extra fingers, melting face, text, watermark, subtitles, logo`

---

## 🎙️ SUARA BAHASA MELAYU

Dua cara untuk dapat suara Melayu:

**Cara A — Fail suara siap (paling stabil):** Folder `vo/` mengandungi suara narator lelaki Melayu (Microsoft neural voice `ms-MY-OsmanNeural`), setiap klip dah dipotong ikut panjang scene:

| Fail | Panjang | Skrip |
|---|---|---|
| `vo/scene1.mp3` | 4s | Gaji RM8,000… REJECT. |
| `vo/scene2.mp3` | 4s | Gaji RM3,500… LULUS rumah RM300K. |
| `vo/scene3.mp3` | 5s | Kau nak rumah sendiri. Penat bayar sewa rumah orang. |
| `vo/scene4.mp3` | 4s | Satu, hutang kereta dan kad kredit buat DSR tinggi. |
| `vo/scene5.mp3` | 4s | Dua, bayaran tertunggak rosakkan rekod kredit. |
| `vo/scene6.mp3` | 4s | Tiga, bayar booking dulu, loan reject, duit hangus. |
| `vo/scene7.mp3` | 5s | Jadi buat terbalik. Lulus loan dulu, baru cari rumah. |
| `vo/scene8.mp3` | 5s | Komen RUMAH, aku semak kelayakan kau free. |
| `vo/VO-FULL-35s.mp3` | 35s | Semua scene bersambung ikut timing |

Dalam CapCut: letak `VO-FULL-35s.mp3` di track audio, susun klip video 4-4-5-4-4-4-5-5 saat — terus sync. Generate video **tanpa audio** (atau mute) supaya tak bertindih.

**Cara B — Suara dijana terus oleh AI video:** Untuk Veo 3 / Kling (versi ada audio) / Sora, tampal baris 🔊 *Audio prompt* di hujung prompt video setiap scene. Nota: AI video kadang-kadang lari loghat (jadi Indonesia) — kalau jadi, guna Cara A.

---

## Scene 1 (HOOK) · 4s

- 🎥 **Prompt:**
  `A 3D stick man character, smooth glossy white matte-plastic body, round spherical head with simple black oval eyes and an angry frowning line mouth, thin cylindrical arms and legs, angrily slams a white A4 document letter onto a real wooden office desk, close-up, dramatic, slight handheld camera shake, papers jump from the impact. Real Malaysian office setting: wooden desk with laptop, coffee mug, stacked files, fluorescent ceiling lights, blinds on the window. Photorealistic real-world background, live-action footage look, 35mm lens, shallow depth of field, the CGI stick man casts realistic shadows on the desk, 9:16 vertical, cinematic.`
- 🎙️ **VO:** "Gaji RM8,000… REJECT."
- 🔊 **Audio prompt (Veo 3 / Kling / Sora — tampal di hujung prompt video):**
  `Voiceover in Bahasa Melayu with a natural Malaysian accent, energetic young Malaysian male narrator, clear and punchy: "Gaji lapan ribu ringgit... REJECT." No English narration, no subtitles, no background music.`
- 🎧 **Fail suara siap:** `vo/scene1.mp3`
- 📝 **Teks:** ❌ GAJI RM8K KENA REJECT

## Scene 2 · 4s

- 🎥 **Prompt:**
  `A 3D stick man character, smooth glossy white matte-plastic body, round spherical head with wide surprised black oval eyes and an open "O" mouth, thin cylindrical arms and legs, holds up two fingers toward the camera, surprised expression, medium close-up. Standing in a real Malaysian bank branch: customer service counters, queue number display, bank chairs, glass partitions, soft daylight from the entrance, blurred people in the background. Photorealistic real-world background, live-action footage look, 35mm lens, shallow depth of field, the CGI stick man is seamlessly composited with realistic shadows, 9:16 vertical, cinematic.`
- 🎙️ **VO:** "Gaji RM3,500… LULUS rumah RM300K."
- 🔊 **Audio prompt (Veo 3 / Kling / Sora — tampal di hujung prompt video):**
  `Voiceover in Bahasa Melayu with a natural Malaysian accent, energetic young Malaysian male narrator, clear and punchy: "Gaji tiga ribu lima ratus... LULUS rumah tiga ratus ribu." No English narration, no subtitles, no background music.`
- 🎧 **Fail suara siap:** `vo/scene2.mp3`
- 📝 **Teks:** ✅ RM3.5K LULUS?!

## Scene 3 (WANT) · 5s

- 🎥 **Prompt:**
  `Two 3D stick man characters as a young Malaysian couple, smooth glossy white matte-plastic bodies, round spherical heads with simple black oval eyes and hopeful smiles; the man wears a small navy blue polo shirt, the woman wears a soft pink hijab and long beige baju kurung. They stand side by side on the road holding hands, looking at a real modern double-storey terrace house in a Malaysian taman perumahan, with a gate, porch, potted plants and neighbouring houses. Golden hour sunlight, warm lens flare, slow cinematic push-in from behind the couple. Photorealistic real-world background, live-action footage look, 35mm lens, the CGI characters cast long realistic shadows on the asphalt, 9:16 vertical.`
- 🎙️ **VO:** "Kau nak rumah sendiri. Penat bayar sewa rumah orang."
- 🔊 **Audio prompt (Veo 3 / Kling / Sora — tampal di hujung prompt video):**
  `Voiceover in Bahasa Melayu with a natural Malaysian accent, energetic young Malaysian male narrator, clear and punchy: "Kau nak rumah sendiri. Penat bayar sewa rumah orang." No English narration, no subtitles, no background music.`
- 🎧 **Fail suara siap:** `vo/scene3.mp3`
- 📝 **Teks:** 🏠 PENAT BAYAR SEWA?

## Scene 4 (TAPI 1) · 4s

- 🎥 **Prompt:**
  `Close-up of the round white 3D stick man hands (smooth glossy matte-plastic, simple fingers) holding a real car key and two real credit cards above a messy pile of real paper bills, invoices and loan statements on a dark wooden desk at night. Moody low-key lighting from a single desk lamp, warm highlights and deep shadows, slow subtle camera drift. Photorealistic real-world objects and background, live-action footage look, macro 50mm lens, shallow depth of field, the CGI hands cast realistic shadows on the papers, 9:16 vertical, cinematic.`
- 🎙️ **VO:** "Satu, hutang kereta dan kad kredit buat DSR tinggi."
- 🔊 **Audio prompt (Veo 3 / Kling / Sora — tampal di hujung prompt video):**
  `Voiceover in Bahasa Melayu with a natural Malaysian accent, energetic young Malaysian male narrator, clear and punchy: "Satu, hutang kereta dan kad kredit buat D S R tinggi." No English narration, no subtitles, no background music.`
- 🎧 **Fail suara siap:** `vo/scene4.mp3`
- 📝 **Teks:** 1️⃣ DSR TINGGI

## Scene 5 (TAPI 2) · 4s

- 🎥 **Prompt:**
  `A 3D stick man character, smooth glossy white matte-plastic body, round spherical head with wide shocked black oval eyes and a trembling open mouth, sitting on a real sofa in a Malaysian apartment living room at night, staring in shock at a smartphone in his hand; the phone screen glows red with a warning alert, red light reflecting on his glossy face. Close-up, slight slow zoom-in. Real background: fabric sofa, cushions, TV glow, ceiling fan, window with city lights. Photorealistic real-world background, live-action footage look, 35mm lens, shallow depth of field, 9:16 vertical, cinematic.`
- 🎙️ **VO:** "Dua, bayaran tertunggak rosakkan rekod kredit."
- 🔊 **Audio prompt (Veo 3 / Kling / Sora — tampal di hujung prompt video):**
  `Voiceover in Bahasa Melayu with a natural Malaysian accent, energetic young Malaysian male narrator, clear and punchy: "Dua, bayaran tertunggak rosakkan rekod kredit." No English narration, no subtitles, no background music.`
- 🎧 **Fail suara siap:** `vo/scene5.mp3`
- 📝 **Teks:** 2️⃣ REKOD KREDIT MERAH

## Scene 6 (TAPI 3) · 4s

- 🎥 **Prompt:**
  `Real Malaysian ringgit banknotes (blue RM50 and red RM100 notes) flying away in strong wind, slow motion, dramatic. A 3D stick man character, smooth glossy white matte-plastic body, round spherical head with a desperate sad expression, runs and reaches out trying to catch the flying money but misses. Setting: a real housing property sales gallery entrance outdoors, overcast sky, show-unit banners blurred in the background. Photorealistic real-world background, live-action footage look, 35mm lens, shallow depth of field, the CGI stick man casts realistic shadows, 9:16 vertical, cinematic slow motion.`
- 🎙️ **VO:** "Tiga, bayar booking dulu, loan reject, duit hangus."
- 🔊 **Audio prompt (Veo 3 / Kling / Sora — tampal di hujung prompt video):**
  `Voiceover in Bahasa Melayu with a natural Malaysian accent, energetic young Malaysian male narrator, clear and punchy: "Tiga, bayar booking dulu, loan reject, duit hangus." No English narration, no subtitles, no background music.`
- 🎧 **Fail suara siap:** `vo/scene6.mp3`
- 📝 **Teks:** 3️⃣ BOOKING HANGUS 💸

## Scene 7 (SO) · 5s

- 🎥 **Prompt:**
  `A 3D stick man character, smooth glossy white matte-plastic body, round spherical head with confident black oval eyes and a smirking smile, leans toward the camera and points his finger directly at the viewer, close-up, bright clean lighting. Real background: a bright modern Malaysian café or co-working space with plants, wooden tables, large windows and natural daylight. Photorealistic real-world background, live-action footage look, 35mm lens, shallow depth of field, the CGI stick man is seamlessly composited with soft realistic shadows, 9:16 vertical, cinematic.`
- 🎙️ **VO:** "Jadi buat terbalik. Lulus loan dulu, baru cari rumah."
- 🔊 **Audio prompt (Veo 3 / Kling / Sora — tampal di hujung prompt video):**
  `Voiceover in Bahasa Melayu with a natural Malaysian accent, energetic young Malaysian male narrator, clear and punchy: "Jadi buat terbalik. Lulus loan dulu, baru cari rumah." No English narration, no subtitles, no background music.`
- 🎧 **Fail suara siap:** `vo/scene7.mp3`
- 📝 **Teks:** 🔑 LULUS DULU, BARU SURVEY

## Scene 8 (CTA) · 5s

- 🎥 **Prompt:**
  `A 3D stick man character, smooth glossy white matte-plastic body, round spherical head with friendly black oval eyes and a big warm smile, stands in front of a real modern terrace house porch with a "SOLD" feel, smiling and pointing downward with both hands toward the bottom of the frame, friendly, medium shot, gentle nod. Bright afternoon daylight, real Malaysian housing area background with green grass and blue sky. Photorealistic real-world background, live-action footage look, 35mm lens, shallow depth of field, the CGI stick man casts realistic shadows on the porch tiles, 9:16 vertical, cinematic.`
- 🎙️ **VO:** "Komen RUMAH, aku semak kelayakan kau free."
- 🔊 **Audio prompt (Veo 3 / Kling / Sora — tampal di hujung prompt video):**
  `Voiceover in Bahasa Melayu with a natural Malaysian accent, energetic young Malaysian male narrator, clear and punchy: "Komen RUMAH, aku semak kelayakan kau free." No English narration, no subtitles, no background music.`
- 🎧 **Fail suara siap:** `vo/scene8.mp3`
- 📝 **Teks:** 💬 KOMEN "RUMAH"

---

## 💡 Tips Supaya Hasil Lebih Cantik

1. **Konsistensi watak:** Generate dulu satu gambar stick man (Midjourney / Nano Banana / ChatGPT image) guna Blok Watak, kemudian guna sebagai **reference image** (image-to-video) dalam Kling / Veo / Hailuo / Runway untuk setiap scene. Watak akan kekal sama dari scene 1 hingga 8.
2. **Jangan minta AI tulis teks dalam video** — AI selalu salah eja. Masukkan 📝 Teks guna CapCut selepas render.
3. **Duit ringgit (Scene 6):** Kalau AI tak tepat lukis RM50/RM100, tukar kepada `colorful paper banknotes` dan letak overlay emoji 💸 dalam CapCut.
4. **Kalau background jadi kartun:** tambah `real live-action plate, NOT animated background` di awal prompt dan guna negative prompt di atas.
5. **Durasi:** Kebanyakan tool generate 5s — trim ke 4s untuk scene 1, 2, 4, 5, 6.
