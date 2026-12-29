// Buku bercakap: anak asyik nak telefon -> buku yang boleh ditekan dan bersuara.
// w(i) = saat perkataan ke-i dalam babak itu. Format sama dengan video 28; latar ruang tamu, bukan langit.

/* ---------- watak ---------- */
const goyang = t => Math.sin(t * 9) * 4;
const tunjuk = (t, k = 0) => ({ front: [130, -90 + Math.sin(t * 11 + k) * 22, -1], back: [-80, 40, 1], tilt: goyang(t + k) });
const pegang = { front: [36, -96, 1], back: [-36, -96, -1] };                  // dua tangan di kepala
const ayahO = o => man({ shirt: JINGGA, pants: '#4A5A6A', ...o });
const ayah = o => ayahO(o).svg;
const ibu = o => siti(o);
const adik = o => man({ shirt: YEL, pants: '#2F6FD0', rambut: '#4A3428', kepala: 1.42, ...o }).svg;   // budak: kepala besar, badan kecil
const hentak = (t, h) => t < h - .02 ? 0 : 1 + 1.5 * (1 - easeOut(clamp((t - h) / .16)));
const warna = (c, a) => `<rect x="-200" y="-200" width="1480" height="1800" fill="${c}" opacity="${f(a * 100) / 100}"/>`;
const soal = (t, arr) => arr.map(([x, y, z, p = 1], i) => G(x, y + Math.sin(t * 5 + i * 2) * 14, p, T(0, z * .36, '?', z * 1.8, i % 2 ? BIRU : DARAH, `stroke="#fff" stroke-width="22" paint-order="stroke" stroke-linejoin="round"`))).join('');
const jari = (x, y, o = 1, s = 1) => o <= 0 ? '' : `<g transform="translate(${f(x)},${f(y)}) rotate(-18) scale(${s})" opacity="${f(o * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
const betul = (x, y, p, r = 90) => G(x, y, p, `<circle r="${r}" fill="#2EB872" stroke="${INK}" stroke-width="13"/><path d="M${-r * .45},${r * .04} L${-r * .12},${r * .38} L${r * .48},${-r * .36}" stroke="#fff" stroke-width="${r * .26}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);

/* ---------- latar ---------- */
function bilik(t, pagi = false) {            // ruang tamu: dinding, tingkap, rak, lantai
  const a = pagi ? '#FFE3B0' : '#BFE6FF';
  return `<rect x="-200" y="-200" width="1480" height="1400" fill="#FBEFD9"/>` + Array.from({ length: 13 }, (_, i) => `<path d="M${-160 + i * 110},-200 V1180" stroke="#F4E4C6" stroke-width="26"/>`).join('') +
    `<rect x="60" y="360" width="300" height="330" rx="14" fill="${a}" stroke="${INK}" stroke-width="10"/><circle cx="${pagi ? 150 : 280}" cy="${pagi ? 590 : 440}" r="46" fill="${YEL}"/><path d="M64,686 V640 Q140,570 210,630 T356,610 V686 Z" fill="#9BD586"/><path d="M210,360 V690 M60,525 H360" stroke="${INK}" stroke-width="8"/><rect x="40" y="684" width="340" height="22" rx="8" fill="#B57B4B" stroke="${INK}" stroke-width="8"/>` +
    `<path d="M40,346 H380 Q372,470 330,540 Q318,430 322,346 M98,346 Q102,430 90,540 Q48,470 40,346" fill="#F3B6A0" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    `<g transform="translate(850,470)"><rect x="-120" y="-90" width="240" height="180" rx="12" fill="#fff" stroke="${INK}" stroke-width="10"/><circle cx="-46" cy="-8" r="26" fill="#F6D7B8" stroke="${INK}" stroke-width="6"/><circle cx="16" cy="-14" r="28" fill="#6CC7B4" stroke="${INK}" stroke-width="6"/><circle cx="66" cy="20" r="20" fill="#F6D7B8" stroke="${INK}" stroke-width="6"/><path d="M-92,86 Q-46,10 0,86 M-30,86 Q18,8 60,86" fill="none" stroke="${INK}" stroke-width="7"/></g>` +
    `<rect x="-200" y="1180" width="1480" height="420" fill="#D9A871"/><path d="M-200,1180 H1280" stroke="${INK}" stroke-width="8"/><rect x="-200" y="1150" width="1480" height="30" fill="#fff" stroke="${INK}" stroke-width="7"/>` + [1246, 1312].map((y, k) => `<path d="M-200,${y} H1280" stroke="#C08E58" stroke-width="6"/>`).join('') +
    `<ellipse cx="540" cy="1330" rx="520" ry="76" fill="#6CC7B4" stroke="${INK}" stroke-width="8"/><ellipse cx="540" cy="1330" rx="460" ry="58" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="26 18"/>`;
}
const ceria = t => rays(t, '#FFE9A8', '#FFD977').replace('#EAD9B8', '#D9A871') + `<ellipse cx="540" cy="1330" rx="520" ry="76" fill="#6CC7B4" stroke="${INK}" stroke-width="8"/>`;

/* ---------- alat ---------- */
// Telefon: (x, y) = tengah
function fon(x, y, s, rot = 0, t = 0) {
  const app = [DARAH, '#2EB872', BIRU, YEL, UNGU, JINGGA];
  return G(x, y, s, `<rect x="-88" y="-158" width="176" height="316" rx="30" fill="${INK}"/><rect x="-72" y="-138" width="144" height="276" rx="16" fill="#8FD3FF"/><path d="M-72,-60 V-122 q0,-16 16,-16 H56 q16,0 16,16 V-60 Z" fill="#fff"/><path d="M-18,-126 V-72 L30,-99 Z" fill="${DARAH}" transform="translate(${f(Math.sin(t * 6) * 3)},0)"/>` +
    app.map((c, i) => `<rect x="${-56 + (i % 3) * 40}" y="${-34 + Math.floor(i / 3) * 48}" width="32" height="32" rx="9" fill="${c}"/>`).join('') + `<rect x="-26" y="114" width="52" height="9" rx="5" fill="#fff"/>`, rot);
}
const meja = (x, y, w = 560) => `<path d="M${x - w / 2 + 50},${y} V1330 M${x + w / 2 - 50},${y} V1330" stroke="${INK}" stroke-width="42" stroke-linecap="round"/><path d="M${x - w / 2 + 50},${y} V1330 M${x + w / 2 - 50},${y} V1330" stroke="#B57B4B" stroke-width="22" stroke-linecap="round"/><rect x="${x - w / 2}" y="${y - 24}" width="${w}" height="52" rx="18" fill="#C98F55" stroke="${INK}" stroke-width="10"/>`;
const katil = (x, y) => `<g transform="translate(${x},${y})"><rect x="196" y="-250" width="38" height="280" rx="14" fill="#B57B4B" stroke="${INK}" stroke-width="10"/><rect x="-250" y="-130" width="450" height="130" rx="30" fill="#8FB8E8" stroke="${INK}" stroke-width="11"/><path d="M-246,-84 H196" stroke="#fff" stroke-width="20"/>${[-180, -90, 0, 90].map(k => star(k, -38, 20, '#fff')).join('')}<path d="M-220,0 V34 M170,0 V34" stroke="${INK}" stroke-width="26" stroke-linecap="round"/></g>`;
// Gambar kecil dalam buku, setiap satu muat dalam kotak +-70
const O = `stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
const IKON = {
  KUCING: ['CAT', '#FFE3C2', `<path d="M-52,-14 L-46,-66 L-16,-44 H16 L46,-66 L52,-14 Q56,50 0,54 Q-56,50 -52,-14 Z" fill="${JINGGA}" ${O}/><circle cx="-20" cy="-4" r="8" fill="${INK}"/><circle cx="20" cy="-4" r="8" fill="${INK}"/><path d="M-7,14 H7 L0,22 Z M0,22 Q-10,34 -18,26 M0,22 Q10,34 18,26 M-34,16 H-66 M-34,26 L-62,34 M34,16 H66 M34,26 L62,34" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill-opacity="1"/>`],
  IKAN: ['FISH', '#CDEBFF', `<path d="M34,0 L70,-34 V34 Z" fill="#2F6FD0" ${O}/><path d="M-66,0 Q-20,-56 42,0 Q-20,56 -66,0 Z" fill="#4C9BE8" ${O}/><circle cx="-34" cy="-8" r="8" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M-8,-20 Q6,0 -8,20" fill="none" ${O}/>`],
  AYAM: ['CHICKEN', '#FFF3B8', `<path d="M-14,-46 q4,-22 14,-10 q8,-16 14,2 q12,-6 8,12 Z" fill="${DARAH}" ${O}/><path d="M-20,58 V44 M16,58 V44" ${O}/><path d="M-30,-20 Q-28,-50 4,-48 Q32,-46 30,-12 Q62,-8 62,-34 Q74,44 4,48 Q-46,46 -30,-20 Z" fill="#fff" ${O}/><path d="M-30,-22 L-54,-12 L-29,-4 Z" fill="${JINGGA}" ${O}/><circle cx="-8" cy="-22" r="6" fill="${INK}"/>`],
  ARNAB: ['RABBIT', '#FBD9E4', `<path d="M-34,-16 Q-50,-74 -28,-70 Q-10,-66 -10,-24 M34,-16 Q50,-74 28,-70 Q10,-66 10,-24" fill="#fff" ${O}/><circle cy="16" r="42" fill="#fff" ${O}/><circle cx="-16" cy="8" r="6" fill="${INK}"/><circle cx="16" cy="8" r="6" fill="${INK}"/><path d="M-6,22 H6 L0,29 Z" fill="#F38BA0" stroke="${INK}" stroke-width="4"/>`],
  EPAL: ['APPLE', '#FFD9D4', `<path d="M0,-28 Q-54,-52 -56,4 Q-50,60 -10,54 Q0,50 10,54 Q50,60 56,4 Q54,-52 0,-28 Z" fill="${DARAH}" ${O}/><path d="M0,-28 Q0,-52 10,-62" fill="none" ${O}/><path d="M10,-46 Q34,-70 48,-48 Q28,-34 10,-46 Z" fill="#2EB872" ${O}/>`],
  PISANG: ['BANANA', '#E4F5C9', `<path d="M-52,-44 Q-40,40 54,34 Q62,24 52,12 Q-4,8 -28,-54 Q-42,-62 -52,-44 Z" fill="${YEL}" ${O}/><path d="M-40,-30 Q-20,26 40,24" fill="none" stroke="#C99A1E" stroke-width="6" stroke-linecap="round"/>`],
  TEMBIKAI: ['WATERMELON', '#D3F4E4', `<path d="M-66,-20 H66 Q58,50 0,52 Q-58,50 -66,-20 Z" fill="#2EB872" ${O}/><path d="M-50,-20 H50 Q42,32 0,34 Q-42,32 -50,-20 Z" fill="${MERAH}"/><path d="M-24,-4 v8 M0,6 v8 M24,-4 v8" ${O}/>`],
  OREN: ['ORANGE', '#FFE7C4', `<circle cy="6" r="50" fill="${JINGGA}" ${O}/><path d="M0,-40 Q20,-72 42,-56 Q28,-34 0,-40 Z" fill="#2EB872" ${O}/><path d="M-26,-6 Q-20,-22 -6,-26" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`],
  KERETA: ['CAR', '#FFE0DB', `<path d="M-68,28 V0 H-42 L-22,-36 H24 L46,0 H68 V28 Z" fill="${MERAH}" ${O}/><path d="M-26,-2 L-14,-24 H16 L30,-2 Z" fill="#CDEBFF" ${O}/><circle cx="-36" cy="30" r="17" fill="${INK}"/><circle cx="36" cy="30" r="17" fill="${INK}"/><circle cx="-36" cy="30" r="6" fill="#fff"/><circle cx="36" cy="30" r="6" fill="#fff"/>`],
  BAS: ['BUS', '#FFF1BF', `<rect x="-66" y="-44" width="132" height="76" rx="14" fill="${YEL}" ${O}/>${[-44, -8, 28].map(k => `<rect x="${k - 8}" y="-30" width="26" height="26" rx="4" fill="#CDEBFF" stroke="${INK}" stroke-width="5"/>`).join('')}<circle cx="-34" cy="34" r="16" fill="${INK}"/><circle cx="34" cy="34" r="16" fill="${INK}"/>`],
  KAPAL: ['SHIP', '#CFE8FF', `<path d="M-66,10 H66 L46,48 H-46 Z" fill="#2F6FD0" ${O}/><rect x="-30" y="-20" width="60" height="30" fill="#fff" ${O}/><rect x="0" y="-52" width="20" height="32" fill="${DARAH}" ${O}/>`],
  BASIKAL: ['BICYCLE', '#E1F6DC', `<circle cx="-38" cy="20" r="26" fill="none" ${O}/><circle cx="38" cy="20" r="26" fill="none" ${O}/><path d="M-38,20 L-16,-22 H26 L38,20 M-16,-22 L4,20 L26,-22 M-38,20 H4 M26,-22 L22,-42 H38 M-26,-26 H-6" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`],
};
const TEMA = [['HAIWAN', '#2EB872', ['KUCING', 'IKAN', 'AYAM', 'ARNAB']], ['BUAH-BUAHAN', DARAH, ['EPAL', 'PISANG', 'TEMBIKAI', 'OREN']], ['KENDERAAN', BIRU, ['KERETA', 'BAS', 'KAPAL', 'BASIKAL']]];
const POS = [[-318, -52], [-126, -52], [126, -52], [318, -52]].map(([x], i) => [i < 2 ? -222 : 222, i % 2 ? 158 : -66]);   // dua gambar setiap muka
// Satu muka (sisi = -1 kiri, 1 kanan) untuk tema k; tk = [indeks gambar ditekan, saat, masa sekarang]
function muka(k, sisi, tk) {
  const [nama, col, isi] = TEMA[k];
  let s = `<path d="M0,-272 Q${sisi * 200},-300 ${sisi * 420},-268 V262 Q${sisi * 200},232 0,268 Z" fill="#FFFDF6" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`;
  s += `<rect x="${sisi * 222 - 150}" y="-254" width="300" height="60" rx="30" fill="${col}" stroke="${INK}" stroke-width="7"/>` + T(sisi * 222, -210, sisi < 0 ? nama : ({ HAIWAN: 'ANIMALS', 'BUAH-BUAHAN': 'FRUITS', KENDERAAN: 'VEHICLES' })[nama], 40, '#fff');
  for (const i of sisi < 0 ? [0, 1] : [2, 3]) {
    const [en, bg, svg] = IKON[isi[i]], [x, y] = POS[i], on = tk && tk[0] === i && tk[2] > tk[1] ? 1 : 0, q = on ? 1 + .1 * Math.exp(-(tk[2] - tk[1]) * 5) + .035 * Math.sin((tk[2] - tk[1]) * 16) : 1;
    s += G(x, y, q, `<rect x="-172" y="-100" width="344" height="206" rx="26" fill="${on ? YEL : bg}" stroke="${on ? DARAH : INK}" stroke-width="${on ? 13 : 8}"/><g transform="translate(-86,-2) scale(1.08)">${svg}</g>` + T(78, 0, isi[i], isi[i].length > 6 ? 34 : isi[i].length > 5 ? 41 : 46, INK) + T(78, 46, en, en.length > 7 ? 27 : 36, BIRU));
  }
  return s;
}
// Buku terbuka; p2 = kemajuan selak (0..1) dari tema a ke tema b
function bukuB(x, y, s, rot, a, tk = null, b = a, p2 = 0) {
  let g = `<path d="M-448,-244 H448 V300 H-448 Z" fill="#000" opacity=".14" transform="translate(10,18)"/><path d="M-446,-252 Q-440,-262 -420,-262 H420 Q446,-262 446,-240 V290 H-446 Z" fill="${BIRU}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>`;
  g += muka(p2 > 0 ? a : a, -1, tk) + muka(p2 > 0 ? b : a, 1, tk);
  if (p2 > 0) g += p2 < .5 ? `<g transform="scale(${f(Math.cos(p2 * Math.PI) * 100) / 100},1)">${muka(a, 1)}</g>` : `<g transform="scale(${f(-Math.cos(p2 * Math.PI) * 100) / 100},1)">${muka(b, -1)}</g>`;
  return G(x, y, s, g + `<path d="M0,-270 V266" stroke="${INK}" stroke-width="7"/>`, rot);
}
// Buku tutup: kulit umum, bukan kulit produk sebenar
const spk = `<path d="M-30,-14 H-12 L12,-34 V34 L-12,14 H-30 Z" fill="#fff" ${O}/><path d="M26,-16 Q38,0 26,16 M42,-28 Q62,0 42,28" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`;
const bukuT = (x, y, p, rot = 0) => G(x, y, p, `<path d="M-190,-236 H196 q26,0 26,26 V262 H-164 q-26,0 -26,-26 Z" fill="#fff" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/><path d="M-190,-250 H178 V232 H-190 Z" fill="${BIRU}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/><path d="M-150,-250 V232" stroke="${INK}" stroke-width="8"/>` + T(14, -166, 'BUKU', 82, '#fff') + T(14, -88, 'BERCAKAP', 58, YEL) +
  `<circle cx="14" cy="34" r="94" fill="#FFF3B8" stroke="${INK}" stroke-width="10"/><g transform="translate(14,38) scale(1.12)">${IKON.KUCING[2]}</g><g transform="translate(-92,180) scale(.52)">${IKON.EPAL[2]}</g><g transform="translate(14,182) scale(.56)">${IKON.KERETA[2]}</g><g transform="translate(120,180) scale(.52)">${IKON.IKAN[2]}</g><circle cx="146" cy="-6" r="0"/>`, rot);
const bunyi = (x, y, t, t0, arah = 1, col = DARAH, k = 1) => { let s = ''; for (let i = 0; i < 3; i++) { const q = ((t - t0) * 1.6 + i / 3) % 1; if (t > t0) s += `<path d="M${arah * (40 + q * 120)},${-50 - q * 70} Q${arah * (80 + q * 160)},0 ${arah * (40 + q * 120)},${50 + q * 70}" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round" opacity="${f((1 - q) * 10) / 10}"/><path d="M${arah * (40 + q * 120)},${-50 - q * 70} Q${arah * (80 + q * 160)},0 ${arah * (40 + q * 120)},${50 + q * 70}" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round" opacity="${f((1 - q) * 10) / 10}"/>`; } return `<g transform="translate(${x},${y}) scale(${k})">${s}</g>`; };
const nota2 = (t, t0, x, y) => t < t0 ? '' : [0, 1, 2, 3].map(i => { const q = ((t - t0) * .8 + i * .25) % 1; return G(x + Math.sin(q * 6 + i * 2) * 60 + (i - 1.5) * 90, y - q * 260, 1 - q * .3, `<g opacity="${f((1 - q) * 10) / 10}">` + T(0, 0, i % 2 ? '♪' : '♫', 96, [DARAH, BIRU, GREEN, UNGU][i], garisLuar) + `</g>`); }).join('');
const begK = (x, y, p, sq = 1) => p <= 0 ? '' : `<g transform="translate(${f(x)},${f(y)}) scale(${f(p * (2 - sq) * 1000) / 1000},${f(p * sq * 1000) / 1000})"><path d="M-88,-300 V-350 a88,88 0 0 1 176,0 V-300" fill="none" stroke="${INK}" stroke-width="46" stroke-linecap="round"/><path d="M-88,-300 V-350 a88,88 0 0 1 176,0 V-300" fill="none" stroke="#E8A317" stroke-width="22" stroke-linecap="round"/><path d="M-178,-300 H178 L206,-34 Q208,0 172,0 H-172 Q-208,0 -206,-34 Z" fill="${YEL}" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/><path d="M-92,-196 Q-88,-100 0,-100 Q88,-100 92,-196" fill="none" stroke="#fff" stroke-width="28" stroke-linecap="round"/></g>`;
const anakP = (x, y, p, col = DARAH, rot = 38) => G(x, y, p, `<path d="M-34,-120 H34 V10 H86 L0,116 L-86,10 H-34 Z" fill="${col}" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/>`, rot);

/* ---------- babak ---------- */
function s1(t, w) {                          // HOOK: bangun tidur cari telefon, tak dapat terus meragam
  const bg = w(4), cr = w(8), tl = w(9), bl = w(11), tb = w(13), ml = w(14), mr = w(15);
  let s = bilik(t, true);
  const g = seg(t, bg, bg + .25), lari = easeIO(seg(t, cr - .1, tl + .15)), x = t > ml - .05;
  if (x) s += warna(DARAH, .10 + .05 * Math.sin(t * 13));
  s += katil(830, 1200);
  // ayah: keluh, tunjuk telefon, kemudian letak atas meja
  const letak = easeIO(seg(t, bl, tb + .35)), hx = lerp(96, 150, letak), hy = lerp(-150, 60, letak);
  const A = ayahO({ x: 205, y: 1372 + Math.sin(t * 2.4) * 4, s: .92, expr: x ? 'sad' : 'tired', look: [.8, letak > .5 ? .5 : -.2], front: letak >= 1 ? (x ? pegang.front : [70, 120, -1]) : [hx, hy, -1], back: x ? pegang.back : [-30, 180, 1], tilt: x ? goyang(t) : -5 + Math.sin(t * 2) * 2 });
  const tidur = !lari;
  if (tidur) {                               // dalam selimut, kemudian terjaga
    s += adik({ x: lerp(880, 820, g), y: 1284 - 14 * g + Math.sin(t * 3) * 3, s: .5, legs: false, expr: g > .5 ? 'surprised' : 'happy', tilt: lerp(34, 0, backOut(g)), look: [-.9, -.2], ...(g > .5 ? { front: [96, -130, -1], back: [-96, -130, 1] } : {}) }) + `<g>${katil(830, 1200)}</g>`;
    if (g < .5) for (let i = 0; i < 3; i++) { const q = (t * .7 + i / 3) % 1; s += G(900 + q * 90, 960 - q * 190, .6 + q * .6, `<g opacity="${f((1 - q) * 10) / 10}">` + T(0, 0, 'Z', 80, BIRU, garisLuar) + `</g>`); }
    else s += burst(820, 1040, t, bg, YEL, 170, 16);
  }
  s += meja(545, 1150, 400);
  if (letak >= .98) s += fon(545, 1108, .62, 90, 0);
  s += A.svg;
  if (letak < .98) s += fon(lerp(A.hand[0] + 6, 545, letak), lerp(A.hand[1] - 62, 1108, letak), lerp(.78, .62, letak), lerp(8, 90, letak), t);
  if (!tidur) {
    const dx = lerp(830, 790, lari), e = x ? 'angry' : t > bl ? 'sad' : 'grin', am = x ? { front: [100, -120 + Math.sin(t * 26) * 70, -1], back: [-100, -120 - Math.sin(t * 26) * 70, 1] } : { front: [120, -80 + Math.sin(t * 12) * 20, -1], back: [90, -50 + Math.sin(t * 12 + 1) * 20, -1] };
    const yy = 1378 - Math.sin(lari * Math.PI) * 150 + (x ? hop(t, 15, 34) : t > bl ? 0 : hop(t, 11, 18)), xx = dx + (x ? Math.sin(t * 38) * 7 : 0);
    s += adik({ x: xx, y: yy, s: .6, flip: true, expr: e, look: [.8, -.4], tilt: x ? Math.sin(t * 18) * 9 : 0, ...am });
    if (x) s += airmata(xx, yy + 58, .78, t, ml);
    if (t > cr && t < bl) s += G(800, 730, pop(t, cr + .05, .25), `<circle cx="-14" cy="160" r="18" fill="#fff" stroke="${INK}" stroke-width="8"/>` + kotak(300, 260, '#fff', INK, 90, 11) + fon(0, 0, .66, Math.sin(t * 9) * 8, t));
  }
  if (x) s += G(790, 790, hentak(t, ml) * (1 + .04 * Math.sin(t * 24)), kotak(470, 170, DARAH, INK, 34, 13) + T(0, 42, 'WAAAA!', 116, '#fff'), -5 + Math.sin(t * 22) * 2) + burst(790, 790, t, ml, YEL, 240, 22);
  return s;
}
function s2(t, w) {                          // serba salah; telefon ditolak ke tepi perlahan-lahan
  const nk = w(3), tu = w(8), tp = w(9), th = w(12), ak = w(15), an = w(18);
  let s = bilik(t) + warna('#4C6FA8', .13);
  const g = easeIO(seg(t, nk - .3, tu + .3)), q = seg(t, tp, tp + .5);
  s += ayah({ x: 230, y: 1330, s: .92, expr: 'sad', look: [q ? -.2 : .8, q ? -.7 : .6], tilt: -6 + Math.sin(t * 1.7) * 2.5, front: q > .5 ? [36, -70, 1] : [lerp(110, 190, g), 118, -1], back: [-34, 180, 1] });
  s += ibu({ x: 850, y: 1330, s: .92, flip: true, expr: 'sad', look: [q ? .2 : .7, q ? -.7 : .5], tilt: 5 + Math.sin(t * 1.7 + 1) * 2.5, front: q > .5 ? [30, -60, 1] : [36, 150, -1], back: [-34, 170, 1] });
  s += adik({ x: 540, y: 1300 + Math.sin(t * 2) * 3, s: .56, expr: 'sad', look: [Math.sin(t * 1.2) * .6, .5], tilt: Math.sin(t * 1.4) * 5, front: [50, -30, 1], back: [-50, -30, -1] });
  s += `<rect x="60" y="1186" width="960" height="60" rx="20" fill="#C98F55" stroke="${INK}" stroke-width="11"/><path d="M130,1246 V1420 M950,1246 V1420" stroke="${INK}" stroke-width="52"/><path d="M130,1246 V1420 M950,1246 V1420" stroke="#B57B4B" stroke-width="30"/>`;
  s += fon(lerp(540, 905, g), 1146, .8, 90 + g * 4, 0) + jari(lerp(400, 770, g), 1128, 1 - seg(t, tu + .3, tu + .6), .8);
  s += soal(t, [[230, 660, 84, t > ak ? 0 : pop(t, th, .3)], [850, 660, 84, t > ak ? 0 : pop(t, th + .12, .3)]]);
  if (t > ak - .05) {
    s += G(540, 620, pop(t, ak - .04, .3), kotak(560, 220, '#fff', INK, 46, 13) + T(0, -14, 'AKTIVITI', 88, INK) + T(0, 78, 'APA YA?', 88, BIRU), -2 + Math.sin(t * 3)) ;
  }
  return s;
}
function s3(t, w) {                          // buku muncul, kemudian buka halaman pertama
  const tg = w(3), bk = w(4), un = w(6), bl = w(10), ck = w(11);
  let s = ceria(t);
  const u = backOut(clamp((t - tg + .1) / .4)), op = easeIO(seg(t, un - .05, un + .4));
  const c = t > ck - .05;
  if (t < tg - .1) {                         // Haaa...
    s += ayah({ x: 330, y: 1372 + hop(t, 12, 26), s: 1.12, expr: t < .35 ? 'surprised' : 'grin', look: [.5, -.6], ...tunjuk(t) }) + adik({ x: 780, y: 1372 + hop(t + .1, 12, 14), s: .7, flip: true, expr: 'surprised', look: [.8, -.6] });
    return s + G(560, 560, pop(t, .04, .25), kotak(620, 230, YEL, INK, 50, 15) + T(0, 62, 'HAAA...!', 150, INK), -4 + Math.sin(t * 8) * 2) + burst(560, 560, t, .08, '#fff', 320, 26);
  }
  s += ayah({ x: 150, y: 1376 + hop(t, 11, 20), s: .82, expr: 'grin', look: [.8, -.4], ...tunjuk(t) }) + ibu({ x: 945, y: 1376 + hop(t + .1, 11, 16), s: .8, flip: true, expr: c ? 'surprised' : 'happy', look: [.8, -.4], ...tunjuk(t, .4) });
  s += adik({ x: 548, y: 1384 + hop(t + .2, 12, c ? 34 : 14), s: .54, expr: c ? 'grin' : 'surprised', look: [0, -.9], ...(c ? cheer(t, 13) : { front: [70, -100, -1], back: [-70, -100, 1] }) });
  if (op < .5) s += G(540, lerp(1300, 740, u), Math.min(1, .3 + u * .7), `<g transform="scale(${f(Math.cos(op * Math.PI) * 100) / 100},1)">${bukuT(0, 0, 1.18)}</g>`, Math.sin(t * 5) * 3) + burst(540, 740, t, bk, '#fff', 330, 26);
  else s += bukuB(540, 655, .9 * (.5 + .5 * seg(op, .5, 1)) * (1 + .06 * punch(t, ck)), Math.sin(t * 4) * 1.4, 0) + confetti(t, un + .2, 46, 540, 650);
  if (c) s += bunyi(985, 640, t, ck, 1, DARAH, .8) + bunyi(95, 640, t, ck, -1, DARAH, .8) + cop(540, 975, t, ck, 'BERCAKAP!', DARAH, 104, -3) + nota2(t, ck + .1, 540, 440);
  return s;
}
const TKN = { x: 540, y: 690, s: 1.06 };       // buku close-up; pusat gambar ke-i:
const titik = i => [TKN.x + (POS[i][0] + 74) * TKN.s, TKN.y + (POS[i][1] + 66) * TKN.s];
const tepi = (t, e1, e2, a = 0) => ayah({ x: 128, y: 1388 + hop(t, 9, 10 + a), s: .6, expr: e1, look: [.6, -.8], front: [70, -40, -1], back: [-30, 180, 1] }) + adik({ x: 945, y: 1390 + hop(t + .15, 10, 12 + a), s: .52, flip: true, expr: e2, look: [.6, -.9], front: [70, -90, -1], back: [-70, -90, 1] });
function s4(t, w) {                          // jari menuju ke gambar kucing, tekan
  const gb = w(3), ha = w(4), dg = w(5);
  let s = ceria(t);
  s += tepi(t, 'happy', 'surprised');
  s += bukuB(TKN.x, TKN.y, TKN.s, 0, 0);
  const [cx, cy] = titik(0), g = easeIO(seg(t, .05, gb)), tekan = seg(t, DUR[3] - .16, DUR[3] - .02);
  const ket = t > gb ? Math.abs(Math.sin((t - gb) * 6)) * 26 : 0;
  if (t > dg - .1) s += G(540, 1150, pop(t, dg - .06, .2), kotak(520, 130, '#fff', INK, 40, 12) + T(0, 32, 'DENGAR NI!', 88, DARAH), -2);
  return s + jari(lerp(860, cx, g), lerp(1290, cy, g) + (tekan ? lerp(ket, 0, tekan) : ket), 1, 1.12);
}
const namaB = (t, t0, bm, en, col) => t < t0 - .04 ? '' : cop(540, 1165, t, t0, bm, col, 112, -3) + G(540 + (bm.length * 37 + 20), 1062, pop(t, t0 + .05, .2), kotak(190, 74, INK, INK, 37, 6) + T(0, 19, en, 50, '#fff'), 5);
function s5(t, w) {                          // suara buku: Kucing. Cat.
  const k = w(0), c = w(1);
  let s = ceria(t) + tepi(t, 'surprised', 'grin', 8);
  s += bukuB(TKN.x, TKN.y, TKN.s, 0, 0, [0, 0, t]);
  const [cx, cy] = titik(0);
  s += burst(cx, cy, t, .02, YEL, 170, 20) + bunyi(980, 520, t, k - .1, 1, DARAH, .8) + bunyi(100, 520, t, k - .1, -1, DARAH, .8) + nota2(t, 0, 540, 470);
  s += t > c - .05 ? namaB(t, c, 'CAT!', 'ENGLISH', BIRU).replace('width="190"', 'width="250"').replace('x="-95"', 'x="-125"') : namaB(t, k, 'KUCING!', 'BM', DARAH);
  return s + jari(cx + 20 * seg(t, .3, .6), cy + 60 * seg(t, .3, .6), 1, 1.12);
}
function s6(t, w) {                          // dua bahasa; anak ikut sebut
  const bm = w(2), en = w(5), an = w(7), dg = w(9), ik = w(11), sb = w(12);
  let s = ceria(t);
  if (t < an - .06) {
    const i = t < en - .06 ? 1 : 2, h = i === 1 ? bm : en, [a, b] = titik(0), [c, d] = titik(1), [e, g] = titik(2), m1 = easeIO(seg(t, .02, bm)), m2 = easeIO(seg(t, bm + .35, en));
    s += tepi(t, 'grin', 'grin', 8) + bukuB(TKN.x, TKN.y, TKN.s, 0, 0, t > bm ? [i, h, t] : null) + burst(...titik(i), t, h, YEL, 170, 20);
    s += jari(lerp(lerp(a + 20, c, m1), e, m2), lerp(lerp(b + 60, d, m1), g, m2) + 14 * Math.abs(Math.sin(t * 8)), 1, 1.12);
    if (t > bm - .05) s += G(540, 1090, hentak(t, bm), kotak(590, 126, DARAH, INK, 34, 13) + T(0, 24, 'BAHASA MELAYU', 68, '#fff'), -2);
    if (t > en - .05) s += G(540, 1262, hentak(t, en), kotak(470, 132, BIRU, INK, 34, 13) + T(0, 29, 'ENGLISH', 84, '#fff'), 2) + G(540, 1175, pop(t, en, .2), `<circle r="48" fill="${YEL}" stroke="${INK}" stroke-width="10"/>` + T(0, 26, '+', 78, INK));
    return s;
  }
  const x = t > ik - .05;
  s += ayah({ x: 165, y: 1376 + hop(t, 9, 12), s: .84, expr: 'happy', look: [.8, -.1], front: x ? [96, -130, -1] : [60, 110, -1] });
  s += bukuB(385, 640, .74, -3, 0, [0, dg, t]) + bunyi(760, 610, t, dg - .1, 1, DARAH, .7);
  s += adik({ x: 740, y: 1382 + hop(t, x ? 13 : 8, x ? 34 : 10), s: .98, flip: true, expr: x ? 'grin' : 'surprised', look: [.8, -.7], tilt: x ? goyang(t) : -8, ...(x ? cheer(t, 13) : { front: [84, -92, -1], back: [-40, 150, 1] }) });
  return s + (x ? bual(760, 500, (t < sb ? pop(t, ik - .04, .2) : 1 + .1 * punch(t, sb)), [t < sb ? 'KUCING!' : 'CAT!'], 745, 672, t < sb ? DARAH : BIRU, 92, '#fff', 4) : '');
}
function s7(t, w) {                          // warna-warni, banyak tema, boleh cas semula
  const wr = w(2), mc = w(3), tm = w(4), yg = w(6), bs = w(8), cs = w(10), sm = w(11);
  let s = ceria(t);
  if (t < yg - .06) {
    const p1 = easeIO(seg(t, wr - .05, wr + .4)), p2 = easeIO(seg(t, mc + .05, mc + .5)), T0 = p2 > 0 ? 1 : 0;
    s += tepi(t, 'grin', 'grin', 10);
    s += p2 > 0 ? bukuB(TKN.x, TKN.y, TKN.s, 0, p2 >= 1 ? 2 : 1, null, 2, p2 >= 1 ? 0 : p2) : bukuB(TKN.x, TKN.y, TKN.s, 0, p1 >= 1 ? 1 : 0, null, 1, p1 >= 1 ? 0 : p1);
    if (p1 > .5) s += confetti(t, wr + .2, 40, 540, 700);
    return s + (t > tm - .05 ? cop(540, 1160, t, tm, 'MACAM-MACAM TEMA!', UNGU, 60, -3) : t > wr - .05 && t < mc ? cop(540, 1160, t, wr, 'WARNA-WARNI!', DARAH, 96, -2) : '');
  }
  const g = easeOut(seg(t, bs, cs)), on = t > cs, cas = easeIO(seg(t, cs, sm + .55));
  s += ayah({ x: 150, y: 1376 + hop(t, 11, on ? 28 : 8), s: .8, expr: on ? 'grin' : 'happy', look: [.8, -.4], ...(on ? cheer(t, 13) : tunjuk(t)) }) + adik({ x: 962, y: 1384 + hop(t + .1, 12, on ? 30 : 10), s: .56, flip: true, expr: 'grin', look: [.8, -.6], ...(on ? cheer(t + .2, 13) : {}) });
  s += `<rect x="716" y="830" width="34" height="58" rx="9" fill="${INK}"/>` + bukuT(520, 760, 1.12 * (1 + .05 * punch(t, cs)), 0) + `<g transform="translate(${f(lerp(1150, 806, g))},860)"><path d="M58,0 Q170,0 190,120 T330,260" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M58,0 Q170,0 190,120 T330,260" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/><rect x="-66" y="-16" width="40" height="32" fill="#D5DCE4" stroke="${INK}" stroke-width="8"/><rect x="-30" y="-36" width="96" height="72" rx="16" fill="#fff" stroke="${INK}" stroke-width="10"/></g>`;
  s += `<rect x="744" y="808" width="22" height="104" rx="8" fill="#AEB8C6" stroke="${INK}" stroke-width="8"/>`;
  if (t < cs && t > bs) s += anakP(850 + Math.abs(Math.sin(t * 8)) * 18, 716 - Math.abs(Math.sin(t * 8)) * 22, .72, DARAH, 40);
  s += burst(760, 860, t, cs, YEL, 130, 18);
  s += G(540, 1158, pop(t, bs - .05, .25), kotak(560, 150, '#fff', INK, 36, 14) + `<rect x="284" y="-34" width="28" height="68" rx="8" fill="${INK}"/><rect x="-262" y="-57" width="${f(56 + 468 * cas)}" height="114" rx="22" fill="${cas > .9 ? '#2EB872' : cas > .3 ? YEL : DARAH}"/>` + (on ? T(0, 34, Math.round(12 + 88 * cas) + '%', 96, INK, garisLuar) : T(0, 24, 'BATERI', 66, INK, garisLuar)));
  if (on) s += kilat(300, 1158, .42, 0) + (t > sm - .05 ? cop(540, 420, t, sm, 'BOLEH CAS SEMULA!', GREEN, 78, -3) : '');
  return s;
}
function s8(t, w) {                          // CTA: kurang skrin, belajar, beg kuning
  const cr = w(3), kr = w(6), sc = w(7), sm = w(10), bj = w(13), bo = w(14), bk = w(16), ak = w(18), lt = w(20), bg = w(22), bw = w(24);
  let s = ceria(t);
  if (t < bo - .06) {
    const k = easeIO(seg(t, kr, sc + .5)), b = pop(t, sm, .3);
    s += fon(270, lerp(700, 800, k), lerp(1.55, .8, k), Math.sin(t * 5) * 3, t) + (t > kr ? anakP(480, 740 + Math.sin(t * 8) * 16, pop(t, kr, .2) * .9, DARAH, 0) : '');
    s += G(270, 1010, pop(t, .1, .25), kotak(400, 100, DARAH, INK, 30, 11) + T(0, 24, 'SCREEN TIME', 58, '#fff'), -2);
    s += adik({ x: 830, y: 1388 + hop(t, 11, b ? 22 : 0), s: .5, flip: true, expr: b ? 'grin' : 'tired', look: b ? [0, -.9] : [.9, -.5], ...(b ? cheer(t, 12) : {}) });
    if (b) s += bukuT(800, 640 + Math.sin(t * 5) * 8, .8 * b, 4) + G(800, 925, pop(t, bj - .05, .25), kotak(380, 100, GREEN, INK, 30, 11) + T(0, 24, 'BELAJAR', 70, '#fff'), 2) + burst(800, 650, t, bj, '#fff', 260, 24);
    s += ayah({ x: 540, y: 1384 + Math.sin(t * 3) * 4, s: .72, expr: 'happy', look: [b ? .7 : -.7, -.7], ...(b ? tunjuk(t) : { back: [-120, -80 + Math.sin(t * 9) * 16, 1], front: [30, 180, -1] }) });
    return s;
  }
  if (t < ak - .06) {
    s += ayah({ x: 150, y: 1376 + hop(t, 9, 12), s: .82, expr: 'happy', look: [.8, -.4], ...tunjuk(t) }) + ibu({ x: 935, y: 1376 + hop(t + .1, 9, 12), s: .8, flip: true, expr: 'happy', look: [.8, -.4], ...tunjuk(t, .4) }) + adik({ x: 545, y: 1384 + hop(t + .2, 11, 24), s: .56, expr: 'grin', look: [0, -.9], ...cheer(t, 12) });
    return s + bukuT(540, 730, 1.28 * (1 + .05 * punch(t, bk)), Math.sin(t * 5) * 3) + burst(540, 730, t, bo, '#fff', 360, 26) + nota2(t, bo, 540, 480);
  }
  // beg kuning: buku masuk ke dalam beg, tunjuk ke bawah
  const m = easeIn(seg(t, ak, lt + .1)), tap = t > bg;
  s += ibu({ x: 962, y: 1376 + hop(t + .1, 10, 14), s: .76, flip: true, expr: 'grin', look: [.8, .2], ...tunjuk(t) }) + ayah({ x: 768, y: 1376 + hop(t, 10, 16), s: .84, flip: true, expr: 'grin', look: [.8, .3], front: [130, 60 + Math.sin(t * 10) * 18, -1], back: [-40, 160, 1] });
  s += m < 1 ? bukuT(lerp(540, 310, m), lerp(730, 1010, m) - Math.sin(m * Math.PI) * 120, lerp(1.28, .6, m), m * -14) : '';
  s += begK(310, 1236, 1.08 * pop(t, ak - .06, .2) * (1 + .1 * punch(t, lt + .1) + .1 * punch(t, bg)), 1 + .02 * Math.sin(t * 10)) + burst(310, 1060, t, bg, '#fff', 320, 26);
  s += adik({ x: 590, y: 1394 + hop(t + .3, 12, 26), s: .48, flip: true, expr: 'grin', look: [.8, 0], ...cheer(t, 12) });
  if (t > bg - .05) s += cop(540, 470, t, bg, 'BEG KUNING', DARAH, 128, -3) + confetti(t, bg + .1, 46, 380, 800);
  s += anakP(120 - Math.abs(Math.sin(t * 7)) * 14, 1262 + Math.abs(Math.sin(t * 7)) * 34, pop(t, bw - .1, .2), DARAH, 24);   // beg kuning TikTok: bawah kiri
  return s;
}

/* ---------- kad atas, kapsyen ---------- */
const two = (a, b, col) => `<div style="font-size:${Math.min(56, Math.floor(860 / a.length))}px">${a}</div><div style="font-size:${Math.min(98, Math.floor(860 / b.length))}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('BANGUN TIDUR JE', 'CARI TELEFON?', DARAH)], [11, () => two('BILA TAK BAGI', 'MERAGAM!', DARAH)]],
  [[-1, () => two('BUKAN KITA', 'NAK BAGI SANGAT', BIRU)], [9, () => two('TAPI DAH TAK TAHU', 'NAK BUAT APA', DARAH)]],
  [[-1, () => two('HAAA... KORANG', 'CUBA TENGOK NI!', GREEN)], [6, () => two('BUKU NI UNIK', 'DIA BERSUARA!', DARAH)]],
  [[-1, () => two('CARA GUNA', 'TEKAN GAMBAR', BIRU)]],
  [[-1, () => two('CARA GUNA', 'TEKAN GAMBAR', BIRU)]],
  [[-1, () => two('ADA DUA BAHASA', 'BM + ENGLISH', BIRU)], [7, () => two('ANAK DENGAR', 'IKUT SEBUT!', GREEN)]],
  [[-1, () => two('GAMBAR CANTIK', 'BANYAK TEMA', UNGU)], [6, () => two('YANG PALING BEST', 'CAS SEMULA!', GREEN)]],
  [[-1, () => two('KURANGKAN SKRIN', 'SAMBIL BELAJAR', GREEN)], [14, () => two('BOLEH CUBA', 'BUKU NI!', BIRU)], [18, () => two('AKU DAH LETAK', 'DI BEG KUNING', '#C77A12')]],
];
const CAPS = [
  [[0, 'Anak korang pun'], [3, 'jenis <b>bangun tidur</b>'], [7, 'dah <b>CARI TELEFON</b>'], [11, 'Bila <b>tak bagi</b>…'], [14, 'mulalah'], [15, '<b>MERAGAM!</b>']],
  [[0, 'Kadang-kadang'], [1, 'bukan kita'], [3, 'nak bagi sangat'], [6, 'pun <b>telefon tu</b>…'], [9, 'tapi dah'], [11, '<b>tak tahu</b>'], [13, 'nak bagi'], [15, '<b>AKTIVITI APA</b>'], [17, 'dekat anak']],
  [[0, 'Haaa…'], [1, 'korang cuba'], [3, '<b>TENGOK BUKU NI!</b>'], [6, 'Uniknya buku ni'], [9, 'dia boleh'], [11, '<b>BERCAKAP</b> tau!']],
  [[0, '<b>TEKAN</b> je'], [2, 'dekat <b>gambar</b>…'], [4, 'haa <b>DENGAR NI!</b>']],
  [[0, '🔊 <b>Kucing!</b>'], [1, '🔊 <b>Cat!</b>']],
  [[0, 'Siap ada'], [2, '<b>BAHASA MELAYU</b>'], [4, 'dengan <b>ENGLISH</b>'], [6, 'sekali!'], [7, 'Anak boleh <b>dengar</b>'], [10, 'sambil'], [11, '<b>IKUT SEBUT!</b>']],
  [[0, 'Gambar pun'], [2, '<b>BERWARNA-WARNI</b>'], [3, 'macam-macam'], [4, '<b>TEMA</b> ada!'], [6, 'Yang paling best…'], [9, 'boleh'], [10, '<b>CAS SEMULA!</b>']],
  [[0, 'Kalau korang'], [2, 'tengah cari'], [4, '<b>alternatif</b>'], [5, 'untuk kurangkan'], [7, '<b>SCREEN TIME</b> anak'], [10, 'sambil bagi dia'], [13, '<b>BELAJAR</b>'], [14, 'boleh cuba'], [16, '<b>BUKU NI!</b>'], [18, 'Aku dah letak'], [21, 'dekat <b>BEG KUNING</b>'], [24, '<b>BAWAH TU!</b>']],
];
const ILUS = 'Ilustrasi sahaja. Rupa dan isi buku sebenar<br>mungkin berbeza.';
const DISC = ['', '', ILUS, ILUS, ILUS, ILUS, ILUS, ILUS];
const HITS = [[4, 15], [], [0, 4, 11], [], [0, 1], [2, 5, 11], [2, 4, 10], [13, 16, 22]];   // hentakan kamera
const TENAGA = [.35, 0, 1, .5, .5, .8, .9, .5];     // kuat hentakan ikut emosi babak
const CUT = [0, .25, 1, .5, 0, 0, .7, .35];          // kuat peralihan; 0 = sambung terus
const FN = [s1, s2, s3, s4, s5, s6, s7, s8];
