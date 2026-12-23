// Satu geran, lima nama. Setiap aksi diikat pada masa perkataan: w(i) = saat perkataan ke-i dalam babak itu.
const MERAH = '#E8503E', DARAH = '#D62839', BIRU = '#2F6FD0', UNGU = '#7A5BB5', JINGGA = '#E88B3A';
const kotak = (w, h, fill, st = INK, r = 28, sw = 11) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${st}" stroke-width="${sw}"/>`;
/* ---------- watak ---------- */
const along = o => man({ shirt: '#2E8B7A', pants: '#2E8B7A', hat: 'songkok', sampin: true, misai: '#6B5F55', ...o }).svg;
const angah = o => man({ shirt: '#4C8FD6', pants: '#3B4252', ...o }).svg;
const uda = o => woman(o).svg;
const bongsu = o => man({ shirt: '#9A78CF', pants: '#4A4A55', tie: YEL, ...o }).svg;
const aiman = o => man({ shirt: JINGGA, pants: '#4A5A6A', ...o }).svg;
const acik = o => woman({ hijab: '#F3B6C2', hijabD: '#DB93A3', skirt: '#8A5A8C', ...o }).svg;
const abah = o => man({ shirt: '#A9784B', pants: '#8A5F3A', hat: 'songkok', topi: '#FFFDF6', misai: '#F1ECE2', janggut: '#F1ECE2', ...o }).svg;
const pembeli = o => man({ shirt: '#2F3A52', pants: '#2F3A52', tie: RED, cermin: true, ...o }).svg;
const tanda = (x, y, p, txt, col = INK, sz = 40) => G(x, y, p, `<rect x="${-(txt.length * sz * .33 + 22)}" y="${-sz * .72}" width="${txt.length * sz * .66 + 44}" height="${sz * 1.44}" rx="${sz * .5}" fill="${col}" stroke="${INK}" stroke-width="6"/>${T(0, sz * .35, txt, sz, '#fff')}`);
/* ---------- alat ---------- */
const NAMA = ['ALONG', 'ANGAH', 'ACIK', 'UDA', 'BONGSU'];
const tick = `<path d="M-20,2 L-5,18 L22,-16" stroke="${INK}" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20,2 L-5,18 L22,-16" stroke="#2EB872" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
// Geran: baris(i) -> { p: muncul 0..1, col: warna latar, ikon: svg kanan }
function geran(x, y, s, rot, baris) {
  let g = `<rect x="-222" y="-282" width="460" height="580" rx="18" fill="#000" opacity=".16"/>` + kotak(460, 580, '#FFFBEF', INK, 18, 10) + `<rect x="-210" y="-270" width="420" height="540" rx="10" fill="none" stroke="#C9A24B" stroke-width="5"/>`;
  g += `<circle cx="0" cy="-222" r="26" fill="${YEL}" stroke="${INK}" stroke-width="6"/>` + star(0, -222, 18, '#fff') + T(0, -146, 'GERAN TANAH', 52, INK) + `<path d="M-180,-122 H180" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  NAMA.forEach((n, i) => {
    const b = { p: 1, col: '#F3ECD9', ikon: '', ...baris(i) }, Y = -78 + i * 74;
    if (b.p > 0) g += `<g transform="translate(0,${Y}) scale(${f(b.p * 100) / 100})"><rect x="-190" y="-32" width="380" height="64" rx="14" fill="${b.col}" stroke="${INK}" stroke-width="${b.tebal || 4}"/><text x="-170" y="16" font-size="45" font-weight="700" fill="${b.teks || INK}" font-family="${FONT}">${i + 1}. ${n}</text><g transform="translate(150,0)">${b.ikon}</g></g>`;
  });
  return G(x, y, s, g, rot);
}
function bual(x, y, p, lines, tx, ty, col = INK, size = 62, bg = '#fff', rot = 0) {   // buih kata, ekor menuju (tx, ty)
  const w = Math.max(...lines.map(l => l.length)) * size * .64 + 80, h = lines.length * size * 1.12 + 56, dx = tx - x, dy = ty - y, k = dy > 0 ? 1 : -1, bx = clamp(dx * .5, -w / 2 + 70, w / 2 - 70);
  if (Math.abs(dx) > w / 2 && Math.abs(dy) < h / 2) {
    const q = Math.sign(dx), e = q * (w / 2 - 12), v = clamp(dy, -h / 2 + 70, h / 2 - 70);
    return G(x, y, p, `<path d="M${f(e)},${f(v - 32)} L${f(dx)},${f(dy)} L${f(e)},${f(v + 32)} Z" fill="${bg}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>` + kotak(w, h, bg, INK, 40, 10) + `<path d="M${f(q * (w / 2 - 6))},${f(v - 24)} V${f(v + 24)}" stroke="${bg}" stroke-width="16"/>` + lines.map((l, i) => T(0, -h / 2 + 28 + (i + .84) * size * 1.12, l, size, col)).join(''), rot);
  }
  return G(x, y, p, `<path d="M${f(bx - 34)},${k * (h / 2 - 12)} L${f(dx)},${f(dy)} L${f(bx + 34)},${k * (h / 2 - 12)} Z" fill="${bg}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>` + kotak(w, h, bg, INK, 40, 10) + `<path d="M${f(bx - 27)},${k * (h / 2 - 9)} H${f(bx + 27)}" stroke="${bg}" stroke-width="14"/>` + lines.map((l, i) => T(0, -h / 2 + 28 + (i + .84) * size * 1.12, l, size, col)).join(''), rot);
}
const cop = (x, y, t, t0, txt, col = DARAH, size = 100, rot = -9, w = txt.length * size * .66 + 70) => G(x, y, t < t0 ? 0 : 1 + 1.6 * (1 - easeOut(clamp((t - t0) / .16))), kotak(w, size * 1.6, '#fff', col, 24, 16) + T(0, size * .36, txt, size, col), rot) + burst(x, y, t, t0 + .06, YEL, w * .5, 20);
const airmata = (x, y, s, t, t0) => { if (t < t0) return ''; let r = ''; for (const k of [-1, 1]) for (const o of [0, .5]) { const p = ((t - t0) * 1.5 + o + (k > 0 ? .25 : 0)) % 1; r += `<path transform="translate(${f(x + k * (34 + p * 34) * s)},${f(y + (-505 + p * 190) * s)}) scale(${f(s * 1.5 * (1 - p * .4) * 100) / 100})" d="M0,-16 Q16,6 0,14 Q-16,6 0,-16 Z" fill="#6EC3F4" stroke="${INK}" stroke-width="4"/>`; } return r; };
function kampung(lt, malam = false) {        // sawah, pokok kelapa, rumah kayu
  let s = street(lt * .6).replace('#D9CDB8', '#A9D67F').replace(/#C2B59E/g, '#8FC067');
  s += palm(96, 1186, 470, '#8A5A3B', '#4F9A57', Math.sin(lt * 1.6) * 14) + palm(990, 1186, 390, '#8A5A3B', '#4F9A57', Math.sin(lt * 1.6 + 1) * 14);
  return s;
}
function resit(x, y, rot, s = 1) { return G(x, y, s, `<path d="M-62,-84 H62 V72 l-20,14 l-21,-14 l-21,14 l-21,-14 l-21,14 l-20,-14 Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>${T(0, -40, 'CUKAI', 34, DARAH)}<path d="M-38,-14 H38 M-38,10 H38 M-38,34 H12" stroke="#C9C1B4" stroke-width="8" stroke-linecap="round"/>`, rot); }
const pen = (x, y, rot, s = 1) => `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${s})"><path d="M0,0 L-13,-34 V-150 q0,-14 13,-14 q13,0 13,14 V-34 Z" fill="${BIRU}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M0,0 L-13,-34 H13 Z" fill="#F2D3B3" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></g>`;
function bingkai(x, y, p, isi, rot = 0, kelabu = 0) {
  return G(x, y, p, `<g ${kelabu > 0 ? `style="filter:grayscale(${kelabu.toFixed(2)})"` : ''}>${kotak(430, 500, '#A66B3F', INK, 20, 11)}<rect x="-176" y="-211" width="352" height="422" rx="10" fill="#E3F2FA" stroke="${INK}" stroke-width="8"/><clipPath id="bk"><rect x="-172" y="-207" width="344" height="414" rx="8"/></clipPath><g clip-path="url(#bk)">${isi}</g></g>`, rot);
}
function motor(x, y, s) {
  const roda = X => `<circle cx="${X}" cy="-58" r="56" fill="${INK}"/><circle cx="${X}" cy="-58" r="34" fill="#D9DEE6" stroke="#fff" stroke-width="4"/><circle cx="${X}" cy="-58" r="9" fill="${INK}"/>`;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${s})">${roda(-130)}${roda(130)}<path d="M130,-58 L84,-210 H50 M84,-210 L120,-222" stroke="${INK}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-160,-128 Q-130,-168 -70,-160 L20,-150 Q46,-196 78,-190 L104,-104 Q60,-96 40,-70 H-50 Q-70,-124 -160,-128 Z" fill="${MERAH}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M-150,-162 Q-90,-190 2,-160 L-6,-142 H-140 Z" fill="${INK}"/><circle cx="104" cy="-184" r="17" fill="${YEL}" stroke="${INK}" stroke-width="7"/></g>`;
}
const barisan = (t, xs, y, s, opt) => [along, angah, aiman, uda, bongsu].map((fn, i) => fn({ x: xs[i], y: y + hop(t + i * .11, 10, opt.h || 14), s, look: [(540 - xs[i]) / 500, -.6], expr: 'grin', ...(opt.f ? opt.f(i) : {}) })).join('');

/* ---------- babak ---------- */
function s1(t, w) {                         // hook: lima beradik, satu geran, dua hilang
  const g = w(3), rm1 = w(8), no = w(12), kn = w(15), gone = seg(t, no, no + .25);
  let s = rays(t * 5, '#FFE9A8', '#FFD666');
  s += geran(312 + shake(t, no, 16), 690, pop(t, w(2) - .02, .3) * (1 + .05 * punch(t, g)), -3 + Math.sin(t * 3) * 1.5, i => ({ p: pop(t, g + i * .09, .2), ...(gone > 0 && (i === 1 || i === 2) ? { col: '#FFD3CC', teks: DARAH, tebal: 7, ikon: T(0, 20, '?', 58, DARAH) } : {}) })) + burst(300, 690, t, w(2) + .1, '#fff', 300, 18);
  for (let i = 0; i < 5; i++) { const q = ((t * .5 + i * .2) % 1); if (t > rm1 && t < no) s += `<g opacity="${f(Math.min(1, 4 * (1 - q)) * 10) / 10}">${bill(600 + i * 95, 960 - q * 520, 130, Math.sin(t * 3 + i) * 16, t * 16 + i)}</g>`; }
  s += G(775, 650, pop(t, w(6), .26) * (1 + .1 * punch(t, w(9))), kotak(480, 260, '#fff') + `<path d="M-240,-46 V-102 q0,-28 28,-28 H212 q28,0 28,28 V-46 Z" fill="${GREEN}" stroke="${INK}" stroke-width="11"/>${T(0, -68, 'TAWARAN', 52, '#fff')}${T(0, 34, t > rm1 ? 'RM1.5' : '. . .', 104, GREEN)}${T(0, 104, t > rm1 ? 'JUTA' : '', 68, GREEN)}`, 3) + burst(775, 650, t, w(9), YEL, 270, 18);
  s += cop(540, 905, t, no, 'TAK BOLEH JUAL!', DARAH, 84, -4);
  const xs = [130, 335, 540, 745, 950], fn = [along, angah, acik, uda, bongsu];
  fn.forEach((q, i) => {
    const p = pop(t, i * .09 - .12, .24), lost = i === 1 || i === 2;
    if (lost && gone > 0) { s += G(xs[i], 1195, 1 - .15 * gone, `<circle cy="-60" r="62" fill="#D8D2C6" stroke="${INK}" stroke-width="7" stroke-dasharray="18 13"/><path d="M-70,110 q0,-100 70,-100 q70,0 70,100 Z" fill="#D8D2C6" stroke="${INK}" stroke-width="7" stroke-dasharray="18 13"/>${T(0, -26, '?', 96, DARAH)}`, Math.sin(t * 8 + i) * 4); }
    else if (p > 0) s += q({ x: xs[i], y: 1318 + hop(t + i * .11, 11, gone ? 6 : 22), s: .4 * p, expr: gone ? 'surprised' : 'grin', look: [(540 - xs[i]) / 400, -.8], tilt: Math.sin(t * 9 + i) * 4, ...(t < rm1 ? cheer(t + i * .1) : {}) });
    s += tanda(xs[i], 1346, p, NAMA[i], lost && gone ? '#8A8178' : BIRU, 34);
  });
  s += G(870, 505, pop(t, kn, .22) * (1 + .06 * Math.sin(t * 14)), T(0, 60, '?', 250, MERAH, `stroke="#fff" stroke-width="26" paint-order="stroke" stroke-linejoin="round"`), 12);
  return s;
}
function s2(t, w) {                         // lima kena sign; Angah hilang 15 tahun
  const l = w(4), a = w(8), h = w(13), c = w(15);
  let s = rays(t * 3, '#CFE2FF', '#A9CBFF');
  s += geran(292, 760, 1.0 * backOut(clamp(t / .28 + .2)), -2, i => {
    const kena = t > l + i * .07, lost = t > a - .02 && i === 1;
    return lost ? { col: '#FFD3CC', teks: DARAH, tebal: 9, p: 1 + .12 * punch(t, a) + .03 * Math.sin(t * 12), ikon: T(0, 21, '?', 60, DARAH) } : { p: 1 + .15 * punch(t, l + i * .07), col: kena ? '#FFF1B8' : '#F3ECD9', ikon: kena ? pen(-10, 24, 32, .34) : '' };
  });
  s += badge(790, 560, pop(t, w(1) - .05, .24) * (1 - seg(t, l - .1, l)), ['JUAL', 'SEMUA?'], BIRU, '#fff', 400, -4, 84) + [along, uda, bongsu].map((q, i) => t < w(7) + .1 ? q({ x: 620 + i * 165, y: 1290 + hop(t + i * .13, 10, 16), s: .55 * pop(t, .05 + i * .08, .24) * (1 - seg(t, w(7) - .1, w(7) + .1)), expr: 'grin', look: [-.8, -.6], ...(t > l ? cheer(t + i * .1) : {}) }) : '').join('');
  s += badge(790, 560, pop(t, l, .24) * (1 - seg(t, w(7) - .1, w(7))), ['SEMUA', 'KENA SIGN!'], MERAH, '#fff', 430, 4, 72) + burst(780, 560, t, w(6), YEL, 240, 16);
  // Angah pergi
  const go = easeIn(seg(t, w(12), h + .35)), wk = t * 13;
  if (t > a - .1 && go < 1) s += angah({ x: 800 + go * 480, y: 1290 + (go > 0 ? hop(t, 13, 20) : 0), s: .92 * pop(t, a - .05, .26), expr: 'sad', look: [.8, .5], tilt: 6, ...(go > 0 ? { front: [40 + Math.sin(wk) * 50, 176, -1], back: [-40 + Math.sin(wk) * 50, 176, 1] } : {}) }) + tanda(800 + go * 480, 1340, 1, 'ANGAH', BIRU, 42);
  s += badge(795, 560, pop(t, w(10), .24) * (1 - seg(t, c - .1, c)), ['15 TAHUN'], DARAH, '#fff', 430, -4, 84) + burst(795, 560, t, w(10), '#fff', 240, 16);
  if (t > h + .3) s += G(800, 1000, pop(t, h + .3, .25), `<circle cy="-60" r="100" fill="#EAF1FF" stroke="${INK}" stroke-width="9" stroke-dasharray="24 17"/><path d="M-112,230 q0,-170 112,-170 q112,0 112,170 Z" fill="#EAF1FF" stroke="${INK}" stroke-width="9" stroke-dasharray="24 17"/>${T(0, -12, '?', 150, DARAH)}`, Math.sin(t * 6) * 3);
  s += badge(780, 590, pop(t, c, .24) * (1 + .03 * Math.sin(t * 13)), ['DITUDUH CURI', 'DUIT ABAH'], DARAH, '#FFF1EE', 500, -4, 62) + burst(780, 590, t, c + .1, YEL, 280, 18);
  if (t > w(16)) for (let i = 0; i < 3; i++) s += bill(620 + i * 170, 760 - ((t - w(16)) * 90) % 60 + i % 2 * 40, 150, Math.sin(t * 4 + i) * 12, t * 16 + i);
  return s;
}
function s3(t, w) {                         // Acik meninggal, nama masih dalam geran
  const d = w(3), n = w(6), u = w(9);
  let s = `<rect width="1080" height="1400" fill="#D9DCEA"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${i * 150 - 20}" y="0" width="70" height="1180" fill="#CFD3E4"/>`).join('') + `<rect y="1180" width="1080" height="220" fill="#B9A78C"/><path d="M0,1180 H1080" stroke="${INK}" stroke-width="7"/>`;
  s += bingkai(715, 660, pop(t, .02, .3), acik({ x: 0, y: 480, s: .92, expr: 'happy' }), Math.sin(t * 1.5) * 1.2, seg(t, d - .1, d + .5));
  const k = pop(t, d + .1, .3); if (k > 0) s += [-1, 1].map(q => G(715 + q * 215, 905, k, `<path d="M0,10 Q${q * 10},-60 0,-110" stroke="#4F9A57" stroke-width="10" fill="none"/>` + [0, 72, 144, 216, 288].map(a => `<ellipse cx="${f(Math.cos(a / 57.3) * 24)}" cy="${f(-120 + Math.sin(a / 57.3) * 24)}" rx="20" ry="20" fill="#fff" stroke="${INK}" stroke-width="5"/>`).join('') + `<circle cy="-120" r="14" fill="${YEL}" stroke="${INK}" stroke-width="5"/>`, q * 8)).join('');
  s += G(700, 1020, pop(t, w(4), .26) * (1 + .1 * punch(t, n)), kotak(620, 130, t > n ? '#FFD3CC' : '#FFFBEF', t > n ? DARAH : INK, 24, 11) + T(-120, 26, '3. ACIK', 76, t > n ? DARAH : INK) + (t > n ? T(170, -2, 'MASIH DALAM', 34, INK) + T(170, 40, 'GERAN', 46, INK) : ''), -2) + burst(700, 1020, t, w(8), YEL, 340, 18);
  s += aiman({ x: 190, y: 1290 + Math.sin(t * 2.5) * 3, s: .92, expr: 'sad', look: [.8, -.3], tilt: 5, front: [30, 130, -1], back: [-6, 130, 1] }) + airmata(190, 1290, .92, t, d + .2) + tanda(212, 1344, pop(t, .1), 'ANAK ACIK', JINGGA, 36);
  s += cop(690, 690, t, u, 'URUS PUSAKA DULU!', DARAH, 66, -5, 690);
  return s;
}
function s4(t, w) {                         // gaduh malam; resit cukai 22 tahun
  const g = w(2), q1 = w(6), q2 = w(9), y = w(14), yh = w(17);
  let s = livingRoom(t) + `<rect width="1080" height="1400" fill="#1C2450" opacity=".46"/>`;
  const kilat = Math.max(punch(t, g, 1, 6), punch(t, w(5), .7, 6)); if (kilat > .03) s += `<rect width="1080" height="1400" fill="#fff" opacity="${f(kilat * 7) / 10}"/>`;
  // resit bertimbun
  const n = Math.floor(lerp(0, 22, seg(t, y, yh + .1)));
  for (let i = 0; i < 22; i++) { const h = y - .15 + i * (yh - y + .1) / 22, p = dropP(t, h, .24); if (p >= 0) s += resit(400 + (rnd(i) * 300), lerp(300, 1310 - Math.floor(i / 4) * 34 - rnd(i + 5) * 20, p), (rnd(i + 20) - .5) * 70, .95); }
  const jr = t > w(4), u = Math.sin(t * 20) * 14;
  s += uda({ x: 545, y: 1215, s: .66 * (1 - seg(t, y - .3, y - .1)), expr: 'sad', look: [Math.sin(t * 5) * .9, 0], front: [120, 20 + u, -1], back: [-120, 20 - u, 1] });
  s += bongsu({ x: 885 + shake(t, w(5), 14), y: 1290, s: .9, expr: jr && t > q1 ? 'surprised' : 'angry', look: [-.9, 0], ...(t < w(4) ? { back: [-140, -40 + u, 1], front: [60, 40, -1] } : { back: [-60, 20, -1], front: [60, 20, 1] }) });
  s += along({ x: 195 + shake(t, g, 14), y: 1290 + (jr ? hop(t, 13, 16) : 0), s: .96, expr: 'angry', look: [.9, 0], ...(jr ? { front: [150, -50 + u, -1], back: [-80, 40, 1] } : { front: [140, -20 - u, -1] }), tilt: jr ? 5 : 0 });
  s += tanda(195, 1344, pop(t, .1), 'ALONG', GREEN, 40) + tanda(885, 1344, pop(t, .2), 'BONGSU', UNGU, 40);
  s += G(540, 620, pop(t, g, .2) * (1 - seg(t, w(4) - .1, w(4))), `<path d="M0,-200 L52,-104 L160,-150 L124,-42 L230,8 L120,58 L150,168 L42,112 L-24,204 L-62,104 L-176,138 L-126,34 L-228,-22 L-116,-58 L-140,-166 L-44,-104 Z" fill="${YEL}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>${T(-4, 26, 'GADUH!', 74, DARAH)}`, Math.sin(t * 22) * 5) + burst(540, 620, t, g, '#fff', 240, 22);
  s += bual(570, 490, pop(t, q1, .22) * (1 - seg(t, q2 - .1, q2)), ['NAMA ADA', 'LIMA!'], 290, 745, INK, 92);
  s += bual(570, 490, pop(t, q2, .22) * (1 - seg(t, y - .12, y)), ['YANG BAYAR', t > w(12) ? 'AKU SEORANG!' : 'CUKAI...'], 290, 745, DARAH, 80);
  s += G(600, 600, pop(t, y - .02, .22) * (1 + .14 * punch(t, yh)), kotak(560, 260, '#fff', DARAH, 34, 14) + T(-0, 26, n + ' TAHUN', 104, DARAH) + T(0, 92, 'BAYAR SEORANG', 48, INK), -3) + burst(600, 600, t, yh, YEL, 330, 20);
  return s;
}
function s5(t, w) {                         // bengkel Angah
  const j = w(3), q1 = w(6), q2 = w(9);
  let s = planks(0, 0, 1080, 1180, '#C9D3DA', '#B5C1CA', 90) + `<rect y="1180" width="1080" height="220" fill="#A9A39A"/><path d="M0,1180 H1080" stroke="${INK}" stroke-width="7"/>`;
  s += G(745, 420, 1, kotak(560, 118, MERAH, INK, 18, 10) + T(0, 26, 'BENGKEL MOTOR', 66, '#fff'), 0);
  s += G(235, 500, 1, kotak(330, 220, '#A66B3F', INK, 12, 9) + `<rect x="-142" y="-88" width="284" height="176" fill="#FFF3CF" stroke="${INK}" stroke-width="6"/>` + ['#2E8B7A', '#4C8FD6', '#8A5A8C', '#3E8E7E', '#9A78CF'].map((c, i) => `<path d="M${-132 + i * 54},86 v-34 q0,-26 24,-26 q24,0 24,26 v34 Z" fill="${c}" stroke="${INK}" stroke-width="5"/><circle cx="${-108 + i * 54}" cy="-6" r="25" fill="${i === 2 ? '#F3B6C2' : i === 3 ? HIJAB : '#fff'}" stroke="${INK}" stroke-width="5"/><path d="M${-116 + i * 54},-2 q8,9 16,0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('') + T(0, -58, 'KITA BERLIMA', 32, INK), -2);
  s += motor(650, 1190, .78);
  const inn = easeOut(seg(t, w(0), w(2) + .2)), sd = t > q2;
  [[bongsu, 465, 1240, .56], [aiman, 118, 1235, .55], [uda, 350, 1290, .6], [along, 225, 1310, .64]].forEach(([fn, x, y, k], i) => { s += fn({ x: x - 620 * (1 - inn), y: y + hop(t + i * .13, inn < 1 ? 14 : 4, inn < 1 ? 22 : 3), s: k, expr: sd ? 'sad' : t > j ? (t > q1 ? 'surprised' : 'grin') : 'smile', look: [.9, sd ? .7 : -.1], tilt: sd ? 5 : 0, ...(t > j && t < q1 ? { front: [110, -120 + Math.sin(t * 14 + i) * 24, -1] } : {}) }); });
  s += angah({ x: 870, y: 1300, s: .98, expr: t < j ? 'smile' : t < q1 ? 'surprised' : 'sad', look: [t < w(1) ? .5 : -.9, .1], tilt: t > q1 ? -4 : 0, ...(sd ? { back: [-120, -10, 1], front: [30, 170, -1] } : t > q1 ? { back: [-50, 30, -1], front: [60, 20, 1] } : { back: [-120, 90 + Math.sin(t * 9) * 14, 1] }) }) + tanda(870, 1350, pop(t, j, .24), 'ANGAH', BIRU, 42) + burst(870, 790, t, j, YEL, 170, 16);
  if (sd) s += pen(730, 960, 25, .9 * pop(t, w(11), .22));
  s += bual(400, 735, pop(t, q1, .22) * (1 - seg(t, q2 - .1, q2)), ['KORANG', 'CARI AKU?'], 772, 800, INK, 90);
  s += bual(400, 735, pop(t, q2, .22) * (1 + .05 * punch(t, w(11))), ['KE CARI', 'TANDATANGAN', 'AKU?'], 782, 805, DARAH, 72);
  return s;
}
function s6(t, w) {                         // pengakuan Bongsu
  const pn = w(2), sg = w(5), st = w(6), cr = w(8), a1 = w(12), a2 = w(15);
  let s = rays(t * (t > st ? 1.5 : 3), t > st ? '#E8DDF7' : '#D8F3DF', t > st ? '#D3BFEF' : '#B4E6C2');
  const sign = seg(t, sg - .15, st), trem = t > sg - .3 && t < st ? Math.sin(t * 26) * 7 : 0, tolak = easeOut(seg(t, st, st + .25));
  s += angah({ x: 325, y: 1250, s: .96, expr: t > a2 ? 'smile' : t > st ? 'surprised' : 'sad', look: [.8, t > st ? 0 : .8], front: t > st ? [70, 60, -1] : t > pn ? [lerp(440, 480, sign) / .96 - 343, 152 + trem * .5, -1] : [lerp(26, 97, seg(t, w(1), pn)), 170, -1], back: [-30, 170, 1], tilt: t > st ? 0 : 5 });
  s += bongsu({ x: lerp(1260, 835, tolak), y: 1250, s: .96, expr: t > st - .05 ? 'sad' : 'surprised', look: [-.8, .4], tilt: t > cr ? -8 + Math.sin(t * 14) * 2 : 0, back: t > a1 ? [30, -40, -1] : [lerp(-40, -170, tolak), lerp(150, 110, tolak), 1], front: t > cr ? [6, -70, 1] : [30, 160, -1] }) + airmata(lerp(1260, 835, tolak), 1250, .96, t, cr - .1);
  // meja + borang
  s += `<path d="M330,1062 H770 L820,1190 H280 Z" fill="#C99A5B" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><path d="M280,1190 H820 V1222 H280 Z M310,1222 V1380 M790,1222 V1380" fill="#A87B40" stroke="${INK}" stroke-width="10"/>`;
  s += `<g transform="translate(${f(505 + tolak * 14)},1124) rotate(${f(tolak * -5)})"><path d="M-120,-46 H120 L142,50 H-142 Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-90,-24 H80 M-96,-4 H50" stroke="#C9C1B4" stroke-width="7" stroke-linecap="round"/><path d="M-60,30 H100" stroke="${INK}" stroke-width="5"/><path d="M-50,24 q12,-34 24,0 q10,14 20,-10 q12,-18 24,8 q10,8 18,-6" stroke="${BIRU}" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="190" stroke-dashoffset="${f(190 * (1 - .4 * sign))}"/></g>`;
  if (t > pn - .05) s += tolak > 0 ? pen(400, 1172, 78, .8) : pen(lerp(440, 485, sign), 1148 + trem * .5, 28, .95 * pop(t, pn - .05, .22));
  s += tanda(325, 1344, 1, 'ANGAH', BIRU, 42) + tanda(lerp(1260, 835, tolak), 1344, 1, 'BONGSU', UNGU, 42);
  s += cop(560, 480, t, st, t > cr ? 'BONGSU MENANGIS' : 'TUNGGU!', t > cr ? UNGU : DARAH, t > cr ? 80 : 120, -4).replace(/^<g/, `<g opacity="${t > w(9) - .1 ? 0 : 1}"`);
  if (t > w(9) - .05 && t < a1 - .02) for (let i = 0; i < 3; i++) s += bill(330 + i * 200, 480 + (i % 2) * 50, 210 * pop(t, w(9) + i * .06 - .05, .22), Math.sin(t * 4 + i) * 12, t * 16 + i);
  s += bual(540, 512, pop(t, a1, .22) * (1 + .08 * punch(t, w(14))) * (1 - seg(t, a2 - .1, a2)), ['AKU YANG', 'AMBIL!'], 790, 700, DARAH, 88) + burst(540, 480, t, a1 + .05, YEL, 330, 20);
  s += bual(540, 512, pop(t, a2, .22), ['BUKAN', 'ANGAH!'], 790, 700, INK, 92) + burst(540, 480, t, w(16), '#fff', 330, 20);
  return s;
}
function s7(t, w) {                         // surat Abah
  const op = w(1), su = w(4), L = [w(6), w(10), w(14)], e = w(17);
  let s = rays(t * 1.2, '#FFF0CF', '#FFE2A8');
  // Abah tersenyum di belakang
  const ab = seg(t, w(5), w(5) + .5); if (ab > 0) s += `<g opacity="${f(ab * 10) / 10}"><circle cx="540" cy="520" r="${f(205 + Math.sin(t * 3) * 8)}" fill="#FFF9E3" stroke="${YEL}" stroke-width="12"/><clipPath id="ab"><circle cx="540" cy="520" r="196"/></clipPath><g clip-path="url(#ab)">${abah({ x: 540, y: 1010, s: .88, expr: 'happy' })}</g></g>`;
  const up = easeOut(seg(t, su - .1, su + .45)), hug = easeIO(seg(t, L[2], e));
  // surat
  if (up > 0) s += G(540, lerp(1180, 825, up), .35 + .65 * up, kotak(850, 340, '#FFFDF4', INK, 14, 10) + `<path d="M-385,-78 H385 M-385,14 H385 M-385,106 H385" stroke="#E5DCC4" stroke-width="5"/>` + [['Abah letak LIMA NAMA,', INK], ['kalau SEORANG HILANG,', DARAH], ['yang lain KENA CARI.', GREEN]].map(([x, c], i) => { const n = Math.floor(x.length * seg(t, L[i], (L[i + 1] || e + .5) - .15)); return `<text x="-385" y="${-92 + i * 92}" font-size="68" font-weight="600" fill="${c}" font-family="${FONT}">${x.slice(0, n)}</text>`; }).join('') + `<text x="385" y="150" text-anchor="end" font-size="42" font-weight="600" fill="#8A8178" font-family="${FONT}">- Abah</text>`, Math.sin(t * 2) * .8);
  // tin biskut
  const lid = backOut(seg(t, op, op + .35));
  s += `<g transform="translate(540,1330)"><path d="M-120,-140 V-14 Q0,26 120,-14 V-140 Z" fill="${MERAH}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><ellipse cy="-140" rx="120" ry="30" fill="#8E2B3A" stroke="${INK}" stroke-width="9"/>${T(0, -50, 'BISKUT', 50, '#fff')}<g transform="translate(${f(lid * 120)},${f(-150 - lid * 14)}) rotate(${f(lid * 58)})"><path d="M-126,0 V-24 Q0,-58 126,-24 V0 Q0,32 -126,0 Z" fill="${YEL}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g></g>` + burst(540, 1180, t, op, '#fff', 120, 14);
  const ex = t > L[0] ? 'sad' : 'surprised', k = .46, Y = 1345;
  s += along({ x: 110, y: Y, s: k, expr: ex, look: [.6, -.8], tilt: 4 }) + uda({ x: 285, y: Y, s: k, expr: ex, look: [.5, -.8], front: [10, -70, 1] }) + airmata(110, Y, k, t, L[1]) + airmata(285, Y, k, t, L[1] + .3);
  s += bongsu({ x: lerp(800, 822, hug), y: Y, s: k, expr: hug > .5 ? 'happy' : ex, look: [-.3, -.8], tilt: hug * 10, front: [lerp(26, 150, hug), lerp(186, 10, hug), -1] }) + angah({ x: lerp(975, 935, hug), y: Y, s: k, expr: hug > .5 ? 'happy' : ex, look: [-.5, -.8], tilt: -hug * 10, back: [lerp(-26, -150, hug), lerp(186, 10, hug), 1] }) + airmata(800, Y, k, t, L[0]);
  if (hug > .5) s += G(880, 1040 - Math.abs(Math.sin(t * 6)) * 10, 1.15 * pop(t, L[2] + (e - L[2]) * .5, .3), `<path d="M0,30 C-60,-10 -40,-50 0,-22 C40,-50 60,-10 0,30 Z" fill="${RED}" stroke="${INK}" stroke-width="7"/>`);
  return s;
}
function s8(t, w) {                         // tak jual; tanah boleh dibahagi, adik-beradik jangan
  const m = w(5), no = w(7), ta = w(9), bg = w(11), ab = w(12), jg = w(13);
  let s = kampung(t * 3);
  if (t < ta - .05) {
    const inn = easeOut(seg(t, 0, w(1) + .1)), out = easeIn(seg(t, no + .5, ta + .05)), kj = t > no;
    s += pembeli({ x: lerp(1400, 855, inn) + out * 500, y: 1290 + hop(t, 12, inn < 1 || out > 0 ? 18 : 4), s: .95, expr: kj ? 'surprised' : 'grin', back: kj ? [-60, -120, 1] : [-140, 10 + Math.sin(t * 9) * 12, 1], front: [40, 160, -1], tilt: kj ? 8 : 0 }) + tanda(lerp(1400, 855, inn) + out * 500, 1344, 1, 'PEMBELI', '#2F3A52', 40);
    if (!kj) s += paper(lerp(1270, 700, inn), 950, .9, 'JUAL', GREEN, Math.sin(t * 6) * 5);
    s += along({ x: 215, y: 1290 + (t > m ? hop(t, 10, 10) : 0), s: .95, expr: t > w(3) ? 'confident' : 'smile', look: [.9, -.1], ...(t > m ? { front: [130, -70 + Math.sin(t * 13) * 16, -1], back: [-70, 60, 1] } : { front: [70, 60, 1], back: [-70, 60, -1] }) }) + tanda(215, 1344, 1, 'ALONG', GREEN, 42);
    s += bual(480, 500, pop(t, m, .22) * (1 - seg(t, no - .08, no)), ['MAAF...'], 300, 730, INK, 104);
    s += cop(540, 520, t, no, 'KAMI TAK JUAL!', DARAH, 88, -4);
  } else {
    // sebidang tanah dibahagi lima
    const p = backOut(seg(t, ta, ta + .3)), q = seg(t, bg - .15, bg + .35), col = ['#9BD586', '#B7E08F', '#8FD0A2', '#C6E59A', '#A5D98B'];
    const X = (u, v) => f(lerp(lerp(-400, 400, u), lerp(-300, 300, u), 1 - v)), Yy = v => f(-150 + v * 300);
    let g = `<path d="M-400,150 V196 H400 V150 Z" fill="#8A5A3B" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>`;
    for (let i = 0; i < 5; i++) { const a = i / 5, b = (i + 1) / 5, up = -22 * punch(t, bg + i * .06, 1, 6); g += `<g transform="translate(0,${f(up)})"><path d="M${X(a, 0)},${Yy(0)} L${X(b, 0)},${Yy(0)} L${X(b, 1)},${Yy(1)} L${X(a, 1)},${Yy(1)} Z" fill="${q > a ? col[i] : '#9BD586'}"/>${q > a ? T((i - 2) * 142, 34, i + 1, 86, '#fff', `stroke="${INK}" stroke-width="14" paint-order="stroke" stroke-linejoin="round"`) : ''}</g>`; if (i && q > a) g += `<path d="M${X(a, 0)},${Yy(0)} L${X(a, 1)},${Yy(1)}" stroke="#fff" stroke-width="10" stroke-dasharray="24 14"/>`; }
    g += `<path d="M-300,-150 H300 L400,150 H-400 Z" fill="none" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`;
    s += G(540, 640, p * (1 - .12 * seg(t, ab - .1, ab + .1)), g) + burst(540, 640, t, bg, YEL, 420, 20);
    s += confetti(t, jg, 60, 540, 900);
    const xs0 = [120, 330, 540, 750, 960], c = easeOut(seg(t, ab - .1, ab + .3)), xs = xs0.map(x => lerp(x, 540 + (x - 540) * .8, c));
    s += barisan(t, xs, 1350, .56, { h: t > ab ? 26 : 10, f: i => t > ab ? { front: [i === 4 ? 96 : 140, i === 4 ? -140 : -20, -1], back: [i ? -140 : -96, i ? -20 : -140, 1], expr: 'happy' } : {} });
    s += cop(540, 850, t, jg, 'JANGAN!', DARAH, 98, -4);
  }
  return s;
}
function s9(t, w) {                         // komen + follow
  const c = w(6), fo = w(10) + .1, on = t > fo;
  let s = rays(t * 4) + confetti(t, fo, 60, 540, 960);
  const taip = 'Geran kami ada 7 nama!', n = Math.floor(clamp((t - w(1)) / (w(5) + .4 - w(1))) * taip.length), kur = Math.floor(t * 4) % 2 ? '|' : '';
  s += G(540, 560, pop(t, .02, .26) * (1 + .05 * punch(t, c)), `<path d="M-400,-125 H400 q40,0 40,40 V85 q0,40 -40,40 H-190 L-270,196 L-280,125 H-400 q-40,0 -40,-40 V-85 q0,-40 40,-40 Z" fill="#fff" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><circle cx="-350" r="52" fill="#BFE6FF" stroke="${INK}" stroke-width="9"/><g transform="translate(-350,34) scale(.16)">${house(0, 0, 1)}</g><text x="-274" y="-22" font-size="38" font-weight="700" fill="#8A8178" font-family="${FONT}">Komen kau</text><text x="-274" y="46" font-size="60" font-weight="700" fill="${INK}" font-family="${FONT}">${taip.slice(0, n)}${kur}</text>`, -1.5) + burst(540, 560, t, c, YEL, 420, 20);
  s += G(540, 855, .95 * pop(t, w(8), .24) * (1 + .2 * punch(t, fo, 1, 7) + (on ? 0 : .04 * Math.sin(t * 13))), `<rect x="-235" y="-62" width="470" height="124" rx="62" fill="${on ? GREEN : MERAH}" stroke="${INK}" stroke-width="10"/>${T(0, 26, on ? '✓ FOLLOWING' : '+ FOLLOW', on ? 58 : 76, '#fff')}`) + burst(540, 855, t, fo, YEL, 270, 20);
  const tp = seg(t, fo - .35, fo), hv = 1 - seg(t, fo + .25, fo + .45);
  if (tp > 0 && hv > 0) s += `<g transform="translate(${f(lerp(760, 620, easeOut(tp)))},${f(lerp(1110, 893, easeOut(tp)))}) rotate(-18)" opacity="${f(hv * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
  if (t < w(8)) s += G(540, 810 + Math.abs(Math.sin(t * 7)) * 34, pop(t, c, .24), `<path d="M-46,-90 H46 V6 H94 L0,94 L-94,6 H-46 Z" fill="${MERAH}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`);
  s += barisan(t, [150, 345, 540, 735, 930], 1350, .54, { h: on ? 30 : 16, f: i => on ? cheer(t + i * .1, 13) : { front: [100, -120 + Math.sin(t * 13 + i) * 22, -1] } });
  return s;
}

/* ---------- kad atas: [indeks perkataan, html] ---------- */
const two = (a, b, col, z = 98) => `<div style="font-size:58px">${a}</div><div style="font-size:${z}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('5 BERADIK', '1 GERAN!', MERAH)], [11, () => two('RM1.5 JUTA TAPI', 'TAK BOLEH JUAL?', DARAH, 84)]],
  [[-1, () => two('NAK JUAL SEMUA?', '5 KENA SIGN!', BIRU)], [7, () => two('TAPI ANGAH', 'DAH HILANG!', DARAH)]],
  [[-1, () => two('ACIK PULA', 'DAH TIADA', '#6B6FA0')], [9, () => two('KENA URUS', 'PUSAKA DULU!', DARAH)]],
  [[-1, () => two('MALAM TU', 'GADUH BESAR!', DARAH, 92)], [9, () => two('CUKAI TANAH', 'SEORANG BAYAR!', DARAH, 86)]],
  [[-1, () => two('AKHIRNYA', 'JUMPA ANGAH!', BIRU, 92)], [9, () => two('CARI AKU, KE', 'CARI SIGN AKU?', DARAH, 88)]],
  [[-1, () => two('ANGAH NAK', 'SIGN JE!', GREEN)], [9, () => two('RAHSIA 15 TAHUN', 'TERBONGKAR!', UNGU, 92)]],
  [[-1, () => two('DALAM TIN LAMA', 'SURAT ABAH', '#B8862B', 92)]],
  [[-1, () => two('PEMBELI', 'DATANG LAGI!', BIRU, 92)], [9, () => two('TANAH BOLEH', 'DIBAHAGI', GREEN)], [12, () => two('ADIK-BERADIK', 'JANGAN!', DARAH)]],
  [[-1, () => two('GERAN KELUARGA KAU', 'BERAPA NAMA?', BIRU, 90)], [8, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH, 94)]],
];
const CAPS = [
  [[0, 'Lima beradik'], [2, '<b>satu geran!</b>'], [4, 'Ada orang nak beli'], [8, '<b>RM1.5 juta</b>'], [11, 'Tapi <b>TAK BOLEH</b> jual!'], [15, '<b>KENAPA?</b>']],
  [[0, 'Sebab nak jual <b>semua</b>'], [4, '<b>lima-lima</b> kena sign!'], [7, 'Tapi <b>Angah</b>'], [9, 'dah <b>15 tahun hilang</b>'], [14, 'sebab dituduh'], [16, '<b>curi duit Abah</b>']],
  [[0, '<b>Acik</b> pula'], [2, 'dah meninggal'], [4, 'Nama dia masih'], [7, '<b>dalam geran!</b>'], [9, 'Kena urus'], [11, '<b>PUSAKA</b> dulu']],
  [[0, 'Malam tu'], [2, '<b>GADUH BESAR!</b>'], [4, 'Along jerit:'], [6, 'Nama ada <b>LIMA!</b>'], [9, 'Yang bayar <b>cukai</b>'], [12, '<b>AKU SEORANG!</b>'], [14, '<b>22 TAHUN!</b>']],
  [[0, 'Akhirnya mereka'], [2, 'jumpa <b>Angah</b>'], [4, 'Dia tanya:'], [6, 'Korang <b>cari aku?</b>'], [9, 'Ke cari'], [11, '<b>tandatangan aku?</b>']],
  [[0, 'Angah ambil pen'], [3, 'terus nak <b>sign</b>'], [6, 'Tiba-tiba <b>Bongsu</b>'], [8, '<b>menangis</b>'], [9, 'Duit Abah dulu'], [12, '<b>AKU YANG AMBIL!</b>'], [15, '<b>BUKAN ANGAH!</b>']],
  [[0, 'Dalam <b>tin lama</b>'], [3, 'ada <b>surat Abah</b>'], [6, 'Abah letak'], [8, '<b>lima nama</b>'], [10, 'supaya kalau'], [12, '<b>seorang hilang</b>'], [14, 'yang lain'], [16, '<b>KENA CARI</b>']],
  [[0, 'Pembeli datang lagi'], [3, 'Along jawab:'], [5, 'Maaf'], [6, '<b>kami TAK JUAL!</b>'], [9, 'Tanah boleh <b>dibahagi</b>'], [12, 'Adik-beradik'], [13, '<b>JANGAN!</b>']],
  [[0, 'Geran <b>keluarga kau</b>'], [3, 'ada <b>berapa nama?</b>'], [6, '<b>KOMEN SEKARANG!</b>'], [8, 'Jangan lupa'], [10, '<b>FOLLOW TAU!</b>']],
];
const REKA = 'Kisah rekaan untuk pengajaran.';
const SAH = '*Jual keseluruhan tanah: semua pemilik kena tandatangan<br>atau beri kuasa wakil. Rujuk peguam / pejabat tanah.';
const DISC = [REKA, SAH, 'Bahagian si mati diurus melalui proses pusaka.<br>Rujuk pejabat tanah.', REKA, REKA, REKA, REKA, '*Pecah bahagian tertakluk syarat dan kelulusan<br>pejabat tanah.', 'Jangan kongsi nombor geran atau maklumat peribadi.'];
const HITS = [[2, 9, 12], [6, 13, 15], [8, 10], [2, 6, 12, 17], [3, 11], [6, 12, 15], [], [7, 11, 13], [6, 10]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9];
const WORDS = [16, 19, 13, 18, 13, 17, 18, 14, 12];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });

const $ = id => document.getElementById(id);
const cache = {};
function setHTML(id, html) { if (cache[id] !== html) { $(id).innerHTML = html; cache[id] = html; } }
$('stage').style.background = '#FFE9A8';
setHTML('tag', 'KISAH TANAH' + (devicePixelRatio < 1 ? ' · PREVIEW' : ''));
{ // jalur songket
  let s = `<rect width="1080" height="46" fill="#8E2B3A"/><path d="M0,5 H1080 M0,41 H1080" stroke="#F2C14E" stroke-width="4"/>`;
  for (let x = 20; x < 1080; x += 40) s += `<path d="M${x},10 l13,13 l-13,13 l-13,-13 Z" fill="#F2C14E"/><path d="M${x},18 l5,5 l-5,5 l-5,-5 Z" fill="#8E2B3A"/><circle cx="${x + 20}" cy="23" r="3.5" fill="#F2C14E"/>`;
  setHTML('songket', s);
}

window.renderAt = function (T0) {
  const gt = clamp(T0, 0, TOTAL - 1e-4);
  let i = 0; while (i < FN.length - 1 && gt >= STARTS[i + 1]) i++;
  const t = gt - STARTS[i], w = k => k < 0 ? 0 : FIT[i].words[k][0];
  const hit = HITS[i].reduce((m, k) => Math.max(m, punch(t, w(k) + .05, 1, 7)), 0), cut = i ? 1 - easeOut(clamp(t / .28)) : 0;
  const z = 1.045 + .05 * (t / DUR[i]) + .075 * hit + .16 * cut, dx = Math.sin(t * 75) * 13 * hit, dy = Math.cos(t * 63) * 11 * hit;
  $('stage').innerHTML = `<g transform="translate(${f(540 + dx)},${f(1000 + dy)}) scale(${z.toFixed(4)}) rotate(${f(cut * (i % 2 ? 5 : -5))}) translate(-540,-1000)">${FN[i](t, w)}</g>` + speed(t, Math.max(hit * .8, cut));
  let hd = HEAD[i][0], h0 = i ? .02 : -1;
  for (const x of HEAD[i]) if (x[0] >= 0 && t >= w(x[0]) - .02) { hd = x; h0 = w(x[0]) - .02; }
  setHTML('header', hd[1](t, w));
  $('header').style.transform = `translateX(-50%) scale(${(pop(t, h0, .28) * (1 + .06 * hit)).toFixed(3)}) rotate(${(Math.sin(t * 5) * .8).toFixed(2)}deg)`;
  let cap = '', c0 = 0;
  for (const [k, txt] of CAPS[i]) if (t >= w(k) - .04) { cap = txt; c0 = w(k) - .04; }
  setHTML('caption', cap);
  $('caption').style.transform = `scale(${(cap ? .7 + .3 * backOut(clamp((t - c0) / .16)) : 1).toFixed(3)}) rotate(${(Math.sin(c0 * 9) * 1.6).toFixed(2)}deg)`;
  setHTML('disc', DISC[i]);
};
window.TOTAL = TOTAL;
if (!window.__CAPTURE__) {
  const t0 = performance.now();
  const loop = () => { renderAt(((performance.now() - t0) / 1000) % TOTAL); requestAnimationFrame(loop); };
  document.fonts.ready.then(loop);
}
