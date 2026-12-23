// Gaji RM3,000 layak rumah berapa? Setiap aksi diikat pada masa perkataan: w(i) = saat perkataan ke-i dalam babak itu.
// Kiraan: gaji bersih RM3,000, DSR 60%, 4.3% setahun, 35 tahun. RM1,800 -> RM390k, tolak RM600 -> RM260k, tolak RM150 -> RM228k. 30% (RM900) -> RM195k.
const MERAH = '#E8503E', BIRU = '#2F6FD0', UNGU = '#7A5BB5';
const kotak = (w, h, fill, st = INK, r = 28, sw = 11) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${st}" stroke-width="${sw}"/>`;
const orang = (t, o) => man({ s: 1, shirt: '#2E8B7A', pants: '#2E8B7A', hat: 'songkok', sampin: true, ...o });
// papan LOAN: nombor bergerak dari a ke b
function papan(t, x, y, p, label, val, col, k = 0, rot = -2) {
  return G(x, y, p * (1 + .12 * k), kotak(620, 210, '#fff') + `<rect x="-310" y="-105" width="620" height="68" rx="28" fill="${col}" stroke="${INK}" stroke-width="11"/>${T(0, -54, label, 44, '#fff')}${T(0, 68, rm(val), 106, col)}`, rot);
}
const turun = (t, t0, d, a, b) => Math.round(lerp(a, b, easeOut(seg(t, t0, t0 + d))) / 1000) * 1000;
function kereta(x, y, s, t, col = MERAH) {
  const roda = X => `<g transform="translate(${X},-44) rotate(${f(t * 500)})"><circle r="46" fill="${INK}"/><circle r="22" fill="#D9DEE6" stroke="#fff" stroke-width="4"/><path d="M-20,0 H20 M0,-20 V20" stroke="${INK}" stroke-width="6"/></g>`;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${s})"><path d="M-240,-60 Q-250,-140 -170,-150 L-120,-228 Q-108,-246 -84,-246 H66 Q90,-246 106,-228 L166,-154 Q246,-148 246,-90 V-60 Z" fill="${col}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>
   <path d="M-118,-156 L-78,-216 H-12 V-156 Z M12,-156 V-216 H66 L116,-156 Z" fill="#BFE6FF" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M0,-150 V-66 M22,-126 h34" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle cx="-222" cy="-112" r="15" fill="${YEL}" stroke="${INK}" stroke-width="6"/>${roda(-140)}${roda(146)}</g>`;
}
const pangkah = (p, k = 1) => G(0, 0, p * k, `<path d="M-90,-90 L90,90 M90,-90 L-90,90" stroke="${INK}" stroke-width="52" stroke-linecap="round"/><path d="M-90,-90 L90,90 M90,-90 L-90,90" stroke="#D62839" stroke-width="30" stroke-linecap="round"/>`);

function s1(t, w) {                         // hook: mesin slot berpusing, berhenti pada ???
  let s = rays(t * 6, '#FFD9CF', '#FFB9A6');
  const stop = [w(5) - .02, w(5) + .16, w(6) + .1], no = w(7), k = w(9);
  const pull = Math.sin(Math.PI * clamp(t / .4)), jp = t > stop[2];
  let m = kotak(720, 520, '#D62839', INK, 56, 13) + `<path d="M-260,-250 V-300 Q-260,-352 -208,-352 H208 Q260,-352 260,-300 V-250 Z" fill="${YEL}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>${T(0, -276, 'LAYAK?', 76, INK)}`;
  for (let i = 0; i < 14; i++) m += `<circle cx="${-312 + i * 48}" cy="-216" r="13" fill="${(i + Math.floor(t * 9)) % 2 ? '#fff' : YEL}" stroke="${INK}" stroke-width="4"/>`;
  m += `<g transform="translate(372,${f(-40 + pull * 120)})"><path d="M0,0 L-14,${f(150 - pull * 120)}" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><circle r="36" fill="${YEL}" stroke="${INK}" stroke-width="10"/></g>`;
  const isi = ['RM', '9', '3', '5', '1', '7', '4', '8'];
  for (let r = 0; r < 3; r++) {
    const X = -210 + r * 210, go = t < stop[r], pos = go ? t * (13 + r * 2) : 0, n = Math.floor(pos), q = pos - n;
    m += `<clipPath id="r${r}"><rect x="${X - 88}" y="-176" width="176" height="300" rx="20"/></clipPath><rect x="${X - 88}" y="-176" width="176" height="300" rx="20" fill="#fff" stroke="${INK}" stroke-width="10"/><g clip-path="url(#r${r})">`;
    m += go ? [-1, 0, 1].map(j => T(X, 26 + (j + q) * 190, isi[((n - j + r * 3) % 8 + 8) % 8], isi[((n - j + r * 3) % 8 + 8) % 8] === 'RM' ? 96 : 170, INK, 'opacity=".78"')).join('') : T(X, 48 - 26 * punch(t, stop[r], 1, 9), '?', 220, MERAH);
    m += '</g>';
  }
  m += `<rect x="-298" y="152" width="596" height="82" rx="20" fill="${INK}"/>${T(0, 212, 'GAJI RM3,000', 60, YEL)}`;
  s += G(540 + shake(t, no, 16), 850, .98 * (1 + .05 * punch(t, stop[2])), m, Math.sin(t * 30) * (jp ? 0 : .7)) + stop.map((h, r) => burst(334 + r * 206, 830, t, h, YEL, 120, 14)).join('');
  s += G(540, 850, pop(t, no - .04, .2) * (1 - seg(t, k - .1, k + .02)), kotak(680, 200, '#fff', '#D62839', 30, 16) + T(0, 32, 'JANGAN TEKA!', 86, '#D62839'), -8) + burst(540, 850, t, no, '#fff', 300, 20);
  s += G(540, 850, pop(t, k - .02, .22) * (1 + .04 * Math.sin(t * 14)), kotak(560, 200, GREEN, INK, 60) + T(0, 38, 'JOM KIRA!', 104, '#fff'), 4) + burst(540, 850, t, k, YEL, 300, 20);
  const a = Math.sin(t * 14) * 22, e = t > no && t < k ? 'surprised' : 'grin';
  s += woman({ x: 190, y: 1335 + hop(t, 11, 26), s: .62, expr: e, look: [.7, -.7], sway: Math.sin(t * 9) * 9, front: [110, -130 + a, -1], back: [-90, -130 - a, 1], tilt: Math.sin(t * 9) * 5 }).svg;
  s += orang(t, { x: 890, y: 1335 + hop(t + .14, 11, 26), s: .62, expr: e, look: [-.7, -.7], front: [90, -130 - a, -1], back: [-110, -130 + a, 1], tilt: -Math.sin(t * 9) * 5 }).svg;
  return s;
}
function s2(t, w) {                         // meter DSR naik ke 60%
  let s = rays(t * 3, '#CFE2FF', '#A9CBFF');
  const m60 = w(10), X = 690, Y = 790, R = 250, v = t < w(8) ? .12 + .10 * Math.sin(t * 5) : lerp(.2, .6, backOut(seg(t, w(9), m60 + .15)));
  const arc = (a, b, c) => { const P = q => `${f(Math.cos(Math.PI * (1 + q)) * R)},${f(Math.sin(Math.PI * (1 + q)) * R)}`; return `<path d="M${P(a)} A${R},${R} 0 0 1 ${P(b)}" stroke="${c}" stroke-width="84" fill="none"/>`; };
  const ang = Math.PI * (1 + v);
  s += G(X, Y, pop(t, 0, .28), `<path d="M${-R},0 A${R},${R} 0 0 1 ${R},0" stroke="${INK}" stroke-width="108" fill="none" stroke-linecap="square"/>` + arc(0, .4, GREEN) + arc(.4, .6, YEL) + arc(.6, 1, '#D62839') +
    `<path d="M0,0 L${f(Math.cos(ang) * 235)},${f(Math.sin(ang) * 235)}" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><circle r="36" fill="${INK}"/><circle r="14" fill="#fff"/>`);
  s += badge(X, 905, pop(t, w(2) - .04, .24) * (1 - seg(t, m60 - .1, m60)), ['DSR:', 'JUMLAH HUTANG'], BIRU, '#fff', 540, -3, 57);
  s += G(X, 940, pop(t, m60, .24) * (1 + .04 * Math.sin(t * 11)), T(0, 40, '60%*', 190, '#D62839', `stroke="#fff" stroke-width="22" paint-order="stroke"`), -3) + burst(X, 900, t, m60, YEL, 270, 20);
  s += badge(X, 1080, pop(t, w(13), .24), ['GAJI BERSIH'], GREEN, '#E7F8EE', 420, 3, 62);
  [['KERETA', w(5), 0], ['PTPTN', w(5) + .16, 1], ['KAD', w(6), 2], ['RUMAH', w(6) + .2, 3]].forEach(([n, h, i]) => { const out = seg(t, w(8) - .1, w(8) + .2); s += G(lerp(480 + i % 2 * 330, X, out), lerp(1060 + (i > 1 ? 120 : 0), 800, out), pop(t, h, .22) * (1 - out), kotak(300, 96, '#fff', UNGU, 26, 9) + T(0, 22, n, 60, UNGU), i % 2 ? 3 : -3); });
  s += orang(t, { x: 195, y: 1295 + hop(t, 10, t > m60 ? 34 : 16), expr: t > m60 ? 'surprised' : 'grin', look: [.9, -.4], front: [130, -100 + Math.sin(t * 11) * 22, -1], back: [-80, 40, 1], tilt: Math.sin(t * 9) * 4 }).svg;
  return s;
}
function s3(t, w) {                         // RM3,000 -> RM1,800 -> loan RM390k
  let s = street(t * 3), bar = pop(t, .02, .26), cut = easeOut(seg(t, w(3), w(5) + .1)), out = seg(t, w(8) - .1, w(8) + .15), h = w(13);
  const W = 660;
  if (out < 1) s += G(690 + out * 800, 700, bar, `<rect x="${-W / 2}" y="-85" width="${W}" height="170" rx="26" fill="#E9E3D6" stroke="${INK}" stroke-width="11"/><path d="M${-W / 2 + 8},-60 q0,-17 18,-17 H${f(-W / 2 + W * lerp(.98, .6, cut))} V77 H${-W / 2 + 26} q-18,0 -18,-17 Z" fill="${GREEN}"/>` +
      T(-W * .2, 28, cut > .5 ? 'RM1,800' : 'RM3,000', 92, '#fff') + (cut > .5 ? T(W * .3, 14, 'makan,', 40, INK) + T(W * .3, 54, 'minyak', 40, INK) : '') + `<path d="M${W * .1},-120 V120" stroke="#D62839" stroke-width="${f(12 * cut)}" stroke-dasharray="22 14"/>`) +
    badge(690 + out * 800, 890, pop(t, w(5), .24), ['HAD SEBULAN 60%'], MERAH, '#FFF1EE', 560, -3, 60) + burst(560, 700, t, w(5), YEL, 210, 16);
  if (t > w(8) - .1) {
    s += house(700, 1200, .98 * backOut(seg(t, w(8), w(8) + .3)), '#4C8FD6');
    s += G(890, 1040, pop(t, w(9), .22), kotak(200, 130, GREEN, INK, 26, 9) + T(0, -6, 'HUTANG', 42, '#fff') + T(0, 44, 'RM0', 52, '#fff'), 6);
    s += confetti(t, h, 54, 690, 640) + papan(t, 690, 560, pop(t, w(10), .26), 'LOAN SEHINGGA*', turun(t, w(12), h - w(12) + .5, 0, 390000), GREEN, punch(t, h + .3)) + burst(690, 560, t, h + .3, YEL, 330, 20);
  }
  s += woman({ x: 200, y: 1290 + hop(t, 10, t > h ? 38 : 18), expr: t > w(8) ? 'grin' : 'confident', look: [.8, -.4], sway: Math.sin(t * 9) * 9, ...(t > h ? cheer(t, 13) : { front: [130, -110 + Math.sin(t * 12) * 22, -1], back: [-80, 40, 1] }), tilt: Math.sin(t * 9) * 4 }).svg;
  return s;
}
function s4(t, w) {                         // kereta RM600 langgar kelayakan
  const hit = w(6) + .04, inn = easeOut(seg(t, w(1) - .1, w(2) + .2)), ram = easeIn(seg(t, hit - .22, hit)), back = easeOut(seg(t, hit, hit + .3));
  let s = street(t * 9) + house(760, 1190, .84 * (1 - .14 * punch(t, hit, 1, 5)), '#4C8FD6');
  const hilang = t > hit;
  s = s.replace(/$/, '') + papan(t, 690 + shake(t, hit, 26), 560, 1, 'LOAN SEHINGGA*', turun(t, hit, .6, 390000, 260000), hilang ? '#D62839' : GREEN, punch(t, hit), hilang ? 3 : -2);
  s += kereta(lerp(1500, 775, inn) - 110 * ram + 80 * back, 1330 + hop(t, 16, 6), 1, -t);
  s += G(760, 1020, pop(t, w(3), .22) * (1 - seg(t, hit - .05, hit)), kotak(360, 120, YEL, INK, 26, 10) + T(0, 26, 'RM600/bln', 70, INK), -4);
  s += G(560, 940, pop(t, hit, .18) * (1 - seg(t, w(7) - .02, w(7) + .1)) * 1.28, `<path d="M0,-190 L46,-92 L150,-136 L112,-34 L206,12 L104,56 L132,160 L36,108 L-24,196 L-58,98 L-168,130 L-118,34 L-206,-22 L-104,-56 L-128,-158 L-40,-98 Z" fill="${YEL}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>${T(-2, 30, 'BOOM!', 82, '#D62839')}`, -8) + burst(560, 940, t, hit, '#fff', 240, 22);
  s += badge(690, 800, pop(t, w(8) - .04, .22) * (1 + .05 * Math.sin(t * 13)), ['HILANG RM130,000!'], '#D62839', '#FFF1EE', 650, -3, 61) + burst(690, 800, t, w(8), YEL, 340, 18);
  const wag = Math.sin(t * 17) * 26;
  s += orang(t, { x: 190, y: 1290 + shake(t, hit, 20) + (hilang ? 0 : hop(t, 11, 20)), s: .95, expr: hilang ? (t > w(8) ? 'sad' : 'surprised') : 'grin', look: [.9, -.2], ...(hilang ? { front: [38, -100, 1], back: [-38, -100, -1] } : { front: [130, -80 + wag, -1], back: [-80, 30, 1] }), tilt: Math.sin(t * 9) * 4 }).svg;
  return s;
}
function s5(t, w) {                         // PTPTN: tinggal RM228k
  const h = w(1) + .1, d = dropP(t, h - .16, .18), low = w(8);
  let s = rays(t * 3, '#E8DDF7', '#D3BFEF') + house(845, 1230, .68 * (1 - .12 * punch(t, h, 1, 6)), '#4C8FD6');
  s += papan(t, 690 + shake(t, h, 20), 560, 1, 'LOAN SEHINGGA*', turun(t, w(5), low - w(5) + .3, 260000, 228000), '#D62839', punch(t, low + .3), 2);
  if (d >= 0) s += G(470, lerp(200, 1080, d), 1.15 * (d < 1 ? 1 : 1 - .1 * punch(t, h, 1, 9)), `<path d="M0,-150 L170,-84 L0,-18 L-170,-84 Z" fill="${INK}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-92,-52 V16 Q0,64 92,16 V-52 L0,-18 Z" fill="${UNGU}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M150,-84 V6" stroke="${YEL}" stroke-width="10"/><circle cx="150" cy="16" r="15" fill="${YEL}" stroke="${INK}" stroke-width="6"/>` + `<g transform="translate(0,104)">${kotak(270, 100, '#fff', UNGU, 24, 10)}${T(0, 26, 'PTPTN', 72, UNGU)}</g>`, -4) + burst(470, 1080, t, h, YEL, 190, 16);
  s += G(800, 800, pop(t, w(2), .22) * (1 + .03 * Math.sin(t * 12)), kotak(360, 116, YEL, INK, 26, 10) + T(0, 26, '-RM150/bln', 66, INK), 4) + burst(690, 560, t, low + .3, '#fff', 330, 18);
  s += woman({ x: 185, y: 1295 + hop(t, 10, t > low ? 0 : 16), s: .95, expr: t > low ? 'sad' : 'surprised', look: [.8, -.4], sway: Math.sin(t * 9) * 9, ...(t > low ? { front: [36, -96, 1], back: [-36, -96, -1] } : { front: [110, -120 + Math.sin(t * 14) * 24, -1], back: [-80, 20, 1] }), tilt: Math.sin(t * 9) * 4 }).svg;
  return s;
}
function s6(t, w) {                         // layak tak semestinya selamat: 30% saja
  const no = w(4), g = w(11);
  let s = rays(t * 3, '#D8F3DF', '#B4E6C2');
  const a = 1 - seg(t, w(6) - .1, w(6) + .12);
  if (a > 0) {
    s += G(690, 560, pop(t, w(2), .22) * a, kotak(420, 170, YEL) + T(0, 42, 'LAYAK', 122, INK), -4) + burst(690, 560, t, w(2), '#fff', 250, 16);
    s += G(690, 745, pop(t, no, .2) * a, `<circle r="78" fill="#D62839" stroke="${INK}" stroke-width="10"/><path d="M-38,-18 H38 M-38,18 H38 M26,-44 L-26,44" stroke="#fff" stroke-width="15" stroke-linecap="round"/>`, Math.sin(t * 14) * 8);
    s += G(690, 935, pop(t, w(5), .22) * a, kotak(560, 170, GREEN) + T(0, 38, 'SELAMAT', 106, '#fff'), 3) + burst(690, 935, t, w(5), YEL, 300, 16);
  } else {
    const C = 2 * Math.PI * 170, p = .3 * easeOut(seg(t, w(9), g + .2));
    s += confetti(t, g, 44, 690, 760) + G(690, 640, backOut(seg(t, w(6) + .1, w(6) + .36)), `<circle r="222" fill="#fff" stroke="${INK}" stroke-width="11"/><circle r="170" fill="none" stroke="#E4DED2" stroke-width="72"/><circle r="170" fill="none" stroke="${GREEN}" stroke-width="72" stroke-dasharray="${f(C * p)} ${f(C)}" transform="rotate(-90)"/>${T(0, 38, Math.round(p * 100) + '%', 112, GREEN)}`) + burst(690, 640, t, g, YEL, 260, 18);
    s += badge(690, 965, pop(t, w(14) - .1, .24) * (1 + .03 * Math.sin(t * 12)), ['RM900 SEBULAN'], GREEN, '#E7F8EE', 570, -3, 64);
    s += badge(690, 1110, pop(t, w(14) + .18, .24), ['LOAN ± RM195,000*'], BIRU, '#fff', 590, 2, 54);
  }
  s += orang(t, { x: 195, y: 1295 + hop(t, 10, t > g ? 34 : 14), expr: t > w(6) ? 'grin' : t < w(2) ? 'surprised' : 'confident', look: [.8, -.4], ...(t > g ? cheer(t, 13) : { front: [120, -130 + Math.sin(t * 15) * 26, -1], back: [-80, 40, 1] }), tilt: Math.sin(t * 9) * 4 }).svg;
  return s;
}
function s7(t, w) {                         // tiga cara naikkan kelayakan
  let s = rays(t * 4);
  const row = (n, y, h, col, txt, ikon) => { const p = backOut(seg(t, h - .06, h + .22)); return t < h - .06 ? '' : `<g transform="translate(${f(lerp(1500, 540, p))},${y}) rotate(${n % 2 ? -1.5 : 1.5})">${kotak(850, 192, '#fff', INK, 34)}<circle cx="-345" r="52" fill="${col}" stroke="${INK}" stroke-width="9"/>${T(-345, 25, n, 70, '#fff')}${T(-60, -12, txt[0], 60, INK)}${T(-60, 54, txt[1], 60, col)}<g transform="translate(290,0)">${ikon}</g></g>` + burst(540, y, t, h + .1, '#fff', 400, 14); };
  const snip = w(6) + .15, pk = easeOut(seg(t, snip, snip + .25));
  const kad = [-1, 1].map(k => `<g transform="translate(${f(k * 16 * pk)},${f(Math.abs(k) * 12 * pk)}) rotate(${f(k * 13 * pk)})"><path d="${k < 0 ? 'M0,-58 L-14,-20 L12,14 L0,58 H-82 q-14,0 -14,-14 V-44 q0,-14 14,-14 Z' : 'M0,-58 L-14,-20 L12,14 L0,58 H82 q14,0 14,-14 V-44 q0,-14 -14,-14 Z'}" fill="${UNGU}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>${k < 0 ? `<rect x="-78" y="-22" width="36" height="28" rx="6" fill="${YEL}" stroke="${INK}" stroke-width="5"/>` : `<path d="M30,30 H76" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`}</g>`).join('');
  s += confetti(t, w(15), 44, 540, 900) + row(1, 480, w(3), UNGU, ['HABISKAN', 'HUTANG KAD'], kad);
  s += row(2, 690, w(7), MERAH, ['TANGGUH', 'KERETA BARU'], kereta(0, 62, .42, 0) + pangkah(pop(t, w(10), .2), .62));
  const ht = 1 + .14 * Math.max(0, Math.sin(t * 9));
  s += row(3, 900, w(11), GREEN, ['LOAN DENGAN', 'PASANGAN'], `<path transform="scale(${f(ht * 100) / 100 * 1.7}) translate(0,12)" d="M0,30 C-60,-10 -40,-50 0,-22 C40,-50 60,-10 0,30 Z" fill="${RED}" stroke="${INK}" stroke-width="6"/>`);
  const c = w(12), wv = Math.sin(t * 13) * 20;
  s += woman({ x: 380, y: 1375 + hop(t, 11, t > c ? 18 : 10), s: .52, expr: 'grin', look: [.6, -.7], sway: Math.sin(t * 9) * 9, front: [t > c ? 120 : 90, t > c ? -30 : -140 + wv, -1], back: [-90, -140 - wv, 1], tilt: Math.sin(t * 9) * 5 }).svg;
  s += orang(t, { x: 700, y: 1375 + hop(t + .14, 11, t > c ? 18 : 10), s: .52, expr: 'grin', look: [-.6, -.7], front: [90, -140 - wv, -1], back: [t > c ? -120 : -90, t > c ? -30 : -140 + wv, 1], tilt: -Math.sin(t * 9) * 5 }).svg;
  return s;
}
function s8(t, w) {                         // komen gaji + follow
  const c = w(3), fo = w(11) + .1, on = t > fo;
  let s = rays(t * 4) + confetti(t, fo, 60, 540, 960);
  const taip = 'Gaji RM3,500, kereta RM500', n = Math.floor(clamp((t - w(1)) / (w(8) - w(1))) * taip.length), kur = Math.floor(t * 4) % 2 ? '|' : '';
  s += G(540, 560, pop(t, .02, .26) * (1 + .05 * punch(t, c)), `<path d="M-400,-125 H400 q40,0 40,40 V85 q0,40 -40,40 H-190 L-270,196 L-280,125 H-400 q-40,0 -40,-40 V-85 q0,-40 40,-40 Z" fill="#fff" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><circle cx="-350" r="52" fill="#BFE6FF" stroke="${INK}" stroke-width="9"/><g transform="translate(-350,34) scale(.16)">${house(0, 0, 1)}</g><text x="-274" y="-22" font-size="38" font-weight="700" fill="#8A8178" font-family="${FONT}">Komen kau</text><text x="-274" y="42" font-size="52" font-weight="700" fill="${INK}" font-family="${FONT}">${taip.slice(0, n)}${kur}</text>`, -1.5) + burst(540, 560, t, c, YEL, 420, 20);
  s += badge(540, 865, pop(t, w(7), .24) * (1 - seg(t, w(9) - .1, w(9) + .05)), ['AKU BAGI', 'CONTOH KIRAAN!'], BIRU, '#fff', 480, 2, 54);
  s += G(540, 855, .95 * pop(t, w(9), .24) * (1 + .2 * punch(t, fo, 1, 7) + (on ? 0 : .04 * Math.sin(t * 13))), `<rect x="-235" y="-62" width="470" height="124" rx="62" fill="${on ? GREEN : MERAH}" stroke="${INK}" stroke-width="10"/>${T(0, 26, on ? '✓ FOLLOWING' : '+ FOLLOW', on ? 58 : 76, '#fff')}`) + burst(540, 855, t, fo, YEL, 270, 20);
  const tp = seg(t, fo - .35, fo), hv = 1 - seg(t, fo + .25, fo + .45);
  if (tp > 0 && hv > 0) s += `<g transform="translate(${f(lerp(760, 620, easeOut(tp)))},${f(lerp(1110, 893, easeOut(tp)))}) rotate(-18)" opacity="${f(hv * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
  s += G(540, 1150 + Math.abs(Math.sin(t * 7)) * 34, pop(t, w(4), .24), `<path d="M-46,-90 H46 V6 H94 L0,94 L-94,6 H-46 Z" fill="${MERAH}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`);
  const wv = Math.sin(t * 13) * 22, H = o => hop(t + o, 10, on ? 26 : 14);
  s += woman({ x: 175, y: 1320 + H(0), s: .7, expr: 'grin', look: [.6, -.4], sway: Math.sin(t * 9) * 10, ...(on ? cheer(t, 13) : { front: [110, 10 + wv, -1], back: [-90, -140 + wv, 1] }), tilt: Math.sin(t * 9) * 4 }).svg;
  s += orang(t, { x: 905, y: 1320 + H(.15), s: .7, expr: 'grin', look: [-.6, -.4], ...(on ? cheer(t + .1, 13) : { front: [90, -140 - wv, -1], back: [-110, 10 + wv, 1] }), tilt: -Math.sin(t * 9) * 4 }).svg;
  return s;
}

/* ---------- kad atas: [indeks perkataan, html] ---------- */
const two = (a, b, col, z = 98) => `<div style="font-size:58px">${a}</div><div style="font-size:${z}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('GAJI RM3,000', 'RUMAH BERAPA?', MERAH, 90)]],
  [[-1, () => two('BANK TENGOK INI', 'DSR KAU!', BIRU)]],
  [[-1, () => two('GAJI RM3,000', 'HAD RM1,800', GREEN, 94)], [8, () => two('TIADA HUTANG?', 'SAMPAI RM390K*', GREEN, 86)]],
  [[-1, () => two('ADA KERETA?', 'TENGOK INI!', MERAH)], [7, () => two('KERETA RM600', 'HILANG RM130K!', '#D62839', 86)]],
  [[-1, () => two('CAMPUR PTPTN', 'TOLAK LAGI!', UNGU)], [5, () => two('LOAN TINGGAL', 'RM228K JE!', '#D62839')]],
  [[-1, () => two('⚠️ TAPI INGAT', 'LAYAK ≠ SELAMAT', '#D62839', 84)], [6, () => two('ANSURAN RUMAH', 'BAWAH 30% GAJI', GREEN, 84)]],
  [[-1, () => two('NAK LAYAK LEBIH?', 'BUAT 3 BENDA INI', BIRU, 82)]],
  [[-1, () => two('GAJI KAU BERAPA?', 'KOMEN SEKARANG!', BIRU, 84)], [9, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH, 94)]],
];
const CAPS = [
  [[0, '<b>Gaji RM3,000</b>'], [3, 'layak beli'], [5, '<b>rumah berapa?</b>'], [7, '<b>JANGAN TEKA!</b>'], [9, '<b>JOM KIRA!</b>']],
  [[0, 'Bank tengok <b>DSR</b>'], [3, 'iaitu semua'], [5, '<b>hutang bulanan</b> kau'], [8, 'Biasanya maksimum'], [10, '<b>60%</b>'], [13, '<b>gaji bersih!</b>']],
  [[0, 'Gaji <b>RM3,000</b>'], [3, 'had dia'], [5, '<b>RM1,800</b>'], [8, '<b>Kosong hutang?</b>'], [10, 'Loan boleh cecah'], [13, '<b>RM390 ribu!</b>']],
  [[0, 'Tapi ada <b>kereta</b>'], [3, '<b>RM600</b> sebulan?'], [6, '<b>BOOM!</b>'], [7, 'Hilang'], [8, '<b>RM130 ribu!</b>']],
  [[0, 'Campur <b>PTPTN</b>'], [2, '<b>RM150</b>'], [5, 'tinggal'], [6, '<b>RM228 ribu</b> je!']],
  [[0, 'Tapi <b>INGAT!</b>'], [2, '<b>Layak</b>'], [3, 'tak semestinya'], [5, '<b>SELAMAT</b>'], [6, 'Ansuran rumah'], [8, 'cuba jaga'], [10, 'bawah <b>30% gaji</b>']],
  [[0, 'Nak <b>layak lebih?</b>'], [3, '<b>Satu</b>'], [4, 'habiskan <b>hutang kad</b>'], [7, '<b>Dua</b>'], [8, 'tangguh <b>kereta baru</b>'], [11, '<b>Tiga</b>'], [12, 'buat loan'], [14, 'dengan <b>pasangan!</b>']],
  [[0, '<b>Gaji kau berapa?</b>'], [3, '<b>KOMEN SEKARANG!</b>'], [5, 'aku bagi'], [7, '<b>contoh kiraan!</b>'], [9, 'Jangan lupa'], [11, '<b>FOLLOW TAU!</b>']],
];
const KIRA = '*Anggaran: gaji bersih, 4.3% setahun, 35 tahun.<br>Tertakluk kelulusan bank.';
const DISC = ['Info umum. Kelulusan loan bergantung pada bank.', '*Penanda biasa. Had sebenar berbeza ikut bank dan pendapatan.', KIRA, KIRA, KIRA, KIRA, 'Info umum. Loan bersama bermaksud hutang ditanggung bersama.', 'Tulis anggaran pun boleh. Jangan kongsi maklumat peribadi lain.'];
const HITS = [[6, 7, 9], [2, 10], [5, 13], [6, 8], [1, 8], [2, 5, 11], [3, 7, 11], [3, 11]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8];
const WORDS = [11, 15, 18, 12, 13, 15, 16, 13];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });

const $ = id => document.getElementById(id);
const cache = {};
function setHTML(id, html) { if (cache[id] !== html) { $(id).innerHTML = html; cache[id] = html; } }
$('stage').style.background = '#FFE9A8';
setHTML('tag', 'GAJI RM3,000' + (devicePixelRatio < 1 ? ' · PREVIEW' : ''));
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
