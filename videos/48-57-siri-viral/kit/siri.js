/* ---------- alat siri 48-57 ---------- */
const on = (t, a) => t > a - .06;
const CC = (t, arr) => { let k = -1; arr.forEach((x, i) => { if (on(t, x[0])) k = i; }); return k < 0 ? '' : C(t, arr[k][0], arr[k][1], arr[k][2], k % 2 ? 3 : -3); };   // cop besar di bawah: yang terkini sahaja
const AKSI = { tunjuk: [t => tunjuk(t), t => tunjuk(t, .5), 'grin', 'grin'], yakin: [t => tunjuk(t), t => tunjuk(t, .5), 'confident', 'grin'], kejut: [t => pk(t), t => pk(t, 1), 'surprised', 'surprised'], sedih: [t => pk(t), t => pk(t, 1), 'sad', 'sad'], sorak: [t => cheer(t, 13), t => cheer(t + .1, 13), 'grin', 'grin'], beza: [t => tunjuk(t), t => pk(t, 1), 'confident', 'surprised'] };
const dua = (t, m = 'tunjuk', s = .74, xL = 125, xR = 955) => { const a = AKSI[m]; return pas(t, s, a[0](t), a[1](t), a[2], a[3], xL, xR); };
const tiga = (t, m = 'sorak', s = .8, xs) => bertiga(t, s, i => { const a = AKSI[m]; return { ...a[i % 2](t + i * .2), expr: a[2 + i % 2] }; }, xs);
const ejenT = (t, x = 540, s = .62, m = 'yakin') => saya({ x, y: 1366 + hop(t, 12, 16), s, expr: AKSI[m][2], ...AKSI[m][0](t) });
const B_ = (x, y, t, a, r = 320) => burst(x, y, t, a, YEL, r, 28);
// Baris angka: label kiri muncul saat a, nilai kanan saat b
const baris3 = (t, a, b, y, l, v, col, o = {}) => !on(t, a) ? '' : G(540, y, hentak(t, a) * (1 + .05 * punch(t, b)), `<rect x="-462" y="-62" width="944" height="146" rx="32" fill="#000" opacity=".14"/>` + kotak(940, o.h || 142, o.bg || '#fff', INK, 32, 12) + teksKiri(-430, 20, l, huruf(l, 62, o.wl || 480), INK) + (on(t, b) ? teksKiri(430, 28, v, huruf(v, 88, o.wv || 400), col, 'end') : ''), o.r ?? (y / 150 % 2 > 1 ? 1 : -1)) + B_(540, y, t, b, 440);
// Kad tegak: jalur tajuk, teks besar, teks kecil
const kadV = (x, y, p, tajuk, besar, kecil, col, rot = 0, W = 470) => G(x, y, p, `<rect x="${-W / 2 + 6}" y="-200" width="${W}" height="440" rx="44" fill="#000" opacity=".14"/>` + kotak(W, 430, '#fff', INK, 44, 14) + `<rect x="${-W / 2 + 22}" y="-193" width="${W - 44}" height="96" rx="26" fill="${col}"/>` + T(0, -124, tajuk, huruf(tajuk, 62, W - 90), '#fff') + T(0, 62, besar, huruf(besar, 170, W - 60), col) + (kecil ? T(0, 160, kecil, huruf(kecil, 56, W - 60), INK) : ''), rot);
// Kad dengan gambar: isi dilukis dalam ruang lebih kurang 380 x 280, tapak di (0, 180)
const kadG = (x, y, p, tajuk, col, isi, rot = 0) => kadP(x, y, p, tajuk, col, isi, rot);
// Dokumen umum; cap = [teks, warna, skala]
const dok = (x, y, p, rot, tajuk, col, baris = [], cap) => G(x, y, p, `<rect x="-242" y="-300" width="510" height="630" rx="24" fill="#000" opacity=".15"/>` + kotak(500, 620, '#FFFDF6', INK, 26, 13) + `<rect x="-250" y="-310" width="500" height="132" rx="26" fill="${col}" stroke="${INK}" stroke-width="13"/>` + T(0, -222, tajuk, huruf(tajuk, 64, 440), '#fff') +
  (baris.length ? baris.map((l, i) => teksKiri(-205, -98 + i * 84, l, huruf(l, 50, 410), INK) + `<path d="M-205,${-76 + i * 84} H205" stroke="#D9CFB8" stroke-width="7" stroke-linecap="round"/>`).join('') : [-110, -50, 10, 70].map((v, i) => `<path d="M-200,${v} H${[200, 150, 200, 60][i]}" stroke="#D9CFB8" stroke-width="18" stroke-linecap="round"/>`).join('')) +
  `<path d="M-200,236 q22,-56 42,0 q14,34 34,-18 q20,-34 38,14" stroke="${BLUE}" stroke-width="10" fill="none" stroke-linecap="round"/>` + (cap && cap[2] > 0 ? G(40, 150, cap[2], kotak(Math.min(440, cap[0].length * 62 + 80), 150, '#fff', cap[1], 26, 17) + T(0, 36, cap[0], huruf(cap[0], 100, 360), cap[1]), -9) : ''), rot);
const lhdn = lppsa.replace('>LPPSA<', '>LHDN<');
const bina_ = (x, s, isi, p = 1, y = 1184) => G(x, y, s * p, isi);
const pilihN = (t, n, txt, col) => nombor(540, 740, 2.3 * hentak(t + .1, 0) * (1 + .04 * Math.sin(t * 14)), n, col) + burst(540, 740, t, .02, YEL, 260, 26) + dua(t, 'kejut', .9, 165, 915);
// Anak kecil
const budak = (x, y, s, t, expr = 'grin') => angah({ x, y: y + hop(t + .3, 14, 18), s, expr, ...cheer(t + .2, 12) });
const keluarga = (t, s = .78, y = 1366, e = 'grin', x = 540) => { const g = e === 'grin' ? cheer : pk; return abg({ x: x - 240 * s, y: y + hop(t, 12, 14), s, expr: e, ...g(t, 12) }) + kak({ x: x + 240 * s, y: y + hop(t + .1, 12, 14), s, expr: e, flip: true, ...g(t + .1, 12) }) + angah({ x, y: y + hop(t + .2, 14, 18), s: s * .62, expr: e, ...g(t + .2, 12) }); };
// Tiang kadar besar, tapak 1184; h dalam px
const tiangH = (x, h, col, lab, atas, p = 1, w = 300) => p <= 0 ? '' : `<g transform="translate(${x},1184) scale(1,${f(Math.max(.02, p) * 100) / 100})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="22" fill="${col}" stroke="${INK}" stroke-width="14"/><rect x="${-w / 2 + 22}" y="${-h + 22}" width="26" height="${Math.max(10, h - 44)}" rx="13" fill="#fff" opacity=".28"/></g>` + (p > .6 ? T(x, 1184 - h - 30, atas, huruf(atas, 120, w < 200 ? w : w + 60), col, garisLuar) + T(x, 1184 - h + 84, lab, huruf(lab, 62, w - 40), '#fff') : '');
// Papan mata LPPSA lawan BANK
const mata = (a, b, h = 0) => G(540, 425, 1 + .08 * h, kotak(800, 150, INK, INK, 40, 10) + `<rect x="-388" y="-63" width="380" height="126" rx="30" fill="${BIRU}"/><rect x="8" y="-63" width="380" height="126" rx="30" fill="${JINGGA}"/>` + teksKiri(-360, 20, 'LPPSA', 62, '#fff') + teksKiri(-40, 32, a, 100, '#fff', 'end') + teksKiri(40, 32, b, 100, '#fff') + teksKiri(360, 20, 'BANK', 62, '#fff', 'end'));
// Satu pusingan: nilai kiri saat a, kanan saat b, pemenang saat m (-1 LPPSA, 1 BANK)
const pusingan = (t, s0, a, b, m, sisi, L, Rr) => { const w = on(t, m); return langit() + mata(s0[0] + (w && sisi < 0 ? 1 : 0), s0[1] + (w && sisi > 0 ? 1 : 0), punch(t, m)) + (on(t, a) ? kadV(282, 755, .96 * hentak(t, a) * (1 + (w && sisi < 0 ? .07 : 0)), 'LPPSA', L[0], L[1], BIRU, -3) + B_(282, 755, t, a, 280) : '') + (on(t, b) ? kadV(798, 755, .96 * hentak(t, b) * (1 + (w && sisi > 0 ? .07 : 0)), 'BANK', Rr[0], Rr[1], JINGGA, 3) + B_(798, 755, t, b, 280) : '') + (w ? betul(540 + sisi * 440, 560, .95 * hentak(t, m), 72) + confetti(t, m, 40, 540 + sisi * 258, 720) : '') + dua(t, w ? 'sorak' : 'beza', .56, 110, 970); };
// Tukul lelong atas tapak
const lelongT = (x, y, s, t, a) => G(x, y, s, kotakP(-150, 60, 300, 50, '#8A5A3B', 13, 14)) + tukul(x + 90 * s, y - 70 * s, 1.35 * s, 38 - 52 * easeOut(clamp((t - a) / .14)) * (t > a - .02 ? 1 : 0) + Math.sin(t * 6) * 4);
const atukN = (t, s = .8, e = 'grin', xs = [330, 750], y = 1366) => { const g = e === 'grin' ? cheer : pk; return datuk({ x: xs[0], y: y + hop(t, 10, 12), s, expr: e, ...g(t, 10) }) + nenek({ x: xs[1], y: y + hop(t + .15, 10, 12), s, expr: e, flip: true, ...g(t + .2, 10) }); };
const hadiahR = (x, y, s, rot = 0) => G(x, y, s, ikonB.hadiah, rot);
const bulat = (x, y, p, a, b, col, rot = 0) => G(x, y, p, `<circle r="215" fill="${INK}"/><circle r="198" fill="${col}"/><circle r="172" fill="none" stroke="#fff" stroke-width="8"/>` + T(0, 52, a, huruf(a, 190, 320), '#fff') + (b ? T(0, 118, b, huruf(b, 54, 260), '#fff') : ''), rot);
const perisaiB = (x, y, s, txt, t, k = 1) => G(x, y, s, `<path d="M0,-210 L190,-136 V20 Q176,150 0,222 Q-176,150 -190,20 V-136 Z" fill="${k ? BIRU : JINGGA}" stroke="${INK}" stroke-width="18" stroke-linejoin="round"/><path d="M0,-170 L152,-110 V18 Q140,118 0,178" fill="#fff" opacity=".16"/>` + T(0, 34, txt, huruf(txt, 110, 320), '#fff'), Math.sin(t * 5) * 3);
const hukum = (x, y, p, t) => amaran(x, y, p, Math.sin(t * 12) * 4);
const COVERS = (o) => {                       // cover gaya sama dengan video 47
  let s = sinar(540, 1200, o.a || '#1F4E9E', o.b || '#2A60BC') + tanah(1490, '#1E2029') + o.isi();
  const n = o.teks.length; s += pil(345, o.pil, 640);
  const y0 = n === 2 ? 620 : 570;
  s += o.teks.map((x, i) => tebal(540, y0 + i * (n === 2 ? 180 : 155), x, muat(x, n === 2 ? 180 : 158, i ? 900 : 860), i ? YEL : '#fff')).join('');
  return s + jalur(o.jalur) + nota(o.nota) + logo;
};
const KP = { front: [96, -150, -1], back: [-96, -150, 1] }, TJ = { front: [130, -90, -1], back: [-80, 40, 1] }, PG = { front: [36, -96, 1], back: [-36, -96, -1] };
const lhdnS = (x, s, p = 1) => p <= 0 ? '' : `<g transform="translate(${x},1184) scale(${f(s * p * 1000) / 1000})">${lhdn}</g>`;
// Geran bertukar nama: mak ayah -> anak pada saat a
const geranTukar = (x, y, p, t, a) => { const k = on(t, a); return geranB(x, y, p, -2, [k ? { n: 'ANAK', col: GREEN, teks: '#fff' } : { n: 'MAK AYAH', col: JINGGA, teks: '#fff' }]) + (k ? B_(x, y, t, a, 380) : ''); };
// Tiket pengecualian sekali guna
const tiketR = (x, y, p, guna) => G(x, y, p, kotak(680, 270, UNGU, INK, 36, 14) + `<circle cx="-340" r="40" fill="#BFE6FF" stroke="${INK}" stroke-width="12"/><circle cx="340" r="40" fill="#BFE6FF" stroke="${INK}" stroke-width="12"/>` + T(0, -20, 'PENGECUALIAN', 76, '#fff') + T(0, 74, guna ? 'SEKALI SAHAJA' : 'RUMAH KEDIAMAN', 62, YEL), -3);
// Titisan air bocor
const titis = (t, x, y) => [0, .33, .66].map(o => { const q = (t * 1.3 + o) % 1; return `<path transform="translate(${x + (o * 90 - 30)},${f(y + q * 260)}) scale(1.6)" d="M0,-20 Q15,2 15,10 A15,15 0 0 1 -15,10 Q-15,2 0,-20 Z" fill="#4DA6FF" stroke="${INK}" stroke-width="5" opacity="${f((1 - q) * 100) / 100}"/>`; }).join('');
