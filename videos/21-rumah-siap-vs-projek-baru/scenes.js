// Rumah subsale lawan projek baru (undercon). Merah = subsale, biru = projek baru; latar langit macam video 18; CTA (s11) sama dengan video 16 hingga 20.
// w(i) = saat perkataan ke-i dalam babak itu. Fakta dalam README.md.

/* ---------- alat video 6 dan 18 ---------- */
const split = () => langit();              // latar tetap: langit biru muda + awan (alat.js)
const kad = (x, y, p, txt, sub, col, rot, k = 1) => G(x, y, p * k, `<rect x="-215" y="-120" width="430" height="240" rx="38" fill="#fff" stroke="${INK}" stroke-width="11"/><rect x="-195" y="-100" width="390" height="200" rx="26" fill="none" stroke="${col}" stroke-width="9"/>${T(0, sub ? 18 : 40, txt, 122, col)}${sub ? T(0, 74, sub, 42, INK) : ''}`, rot);
const vs = (x, y, p, t) => { let d = ''; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, r = i % 2 ? 92 : 138; d += `${i ? 'L' : 'M'}${f(Math.cos(a) * r)},${f(Math.sin(a) * r)} `; }
  return G(x, y, p, `<path d="${d}Z" fill="${YEL}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>${T(0, 36, 'VS', 108, INK)}`, Math.sin(t * 8) * 8); };
const jari = (x, y, o = 1) => o <= 0 ? '' : `<g transform="translate(${f(x)},${f(y)}) rotate(-18)" opacity="${f(o * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
const nombor = (x, y, p, n, col = DARAH) => G(x, y, p, `<circle r="92" fill="${col}" stroke="${INK}" stroke-width="14"/><circle r="74" fill="none" stroke="#fff" stroke-width="6"/>` + T(0, 43, n, 122, '#fff'));
const anak = (x, y, p, dy = 0) => G(x, y + dy, p, `<path d="M-30,-90 H30 V10 H72 L0,96 L-72,10 H-30 Z" fill="${GREEN}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>`);
const puan = o => woman(o).svg;
const encik = o => man({ shirt: '#2E8B7A', pants: '#2E8B7A', hat: 'songkok', sampin: true, ...o }).svg;

const jatuh = (t, h, x, y, isi) => { const p = dropP(t, h - .16, .18); return p < 0 ? '' : `<g transform="translate(0,${f(lerp(-1100, 0, p))})">${isi}</g>` + burst(x, y - 150, t, h + .02, '#fff', 170, 14); };
const malam = () => langit();
const goyang = t => Math.sin(t * 9) * 4;
const tunjuk = (t, k = 0) => ({ front: [130, -90 + Math.sin(t * 11 + k) * 22, -1], back: [-80, 40, 1], tilt: goyang(t + k) });
const pegang = { front: [36, -96, 1], back: [-36, -96, -1] };

/* ---------- alat video 21 ---------- */
const abg = o => man({ shirt: JINGGA, pants: '#4A5A6A', ...o }).svg;                    // merah: rumah subsale
const kak = o => siti(o);                                                                // biru: projek baru
const pemaju = o => man({ shirt: '#4C8FD6', pants: '#3B4252', hat: true, ...o }).svg;
const kadHarga = (x, y, p, atas, bawah, col, w = 900, rot = 0) => G(x, y, p, kotak(w, 158, '#fff', INK, 30, 12) + `<text x="${-w / 2 + 44}" y="21" font-size="58" font-weight="700" fill="${INK}" font-family="${FONT}">${atas}</text><text x="${w / 2 - 44}" y="27" text-anchor="end" font-size="78" font-weight="700" fill="${col}" font-family="${FONT}">${bawah}</text>`, rot);
// Projek landed: teres 2 tingkat, dua unit. q = 0..1 siap, tapak di (x, y). <.25 tiang bawah, <.6 dinding bawah + tiang atas, <.9 dinding atas + kekuda bumbung, selebihnya siap
function landed(x, y, s, q, t, o = {}) {
  const Y1 = -204, Y2 = -374, siap = q >= .9, bata = '#DE9A78';
  const tiang = (a, b) => [-240, -122, 0, 122, 240].map(X => `<path d="M${X},${a} V${b}" stroke="${INK}" stroke-width="24"/><path d="M${X},${a} V${b}" stroke="#C9C1B4" stroke-width="10"/>`).join('') + `<path d="M-254,${b} H254" stroke="${INK}" stroke-width="26"/><path d="M-249,${b} H249" stroke="#C9C1B4" stroke-width="12"/>`;
  const dinding = (a, b) => {
    let d = `<rect x="-246" y="${b}" width="492" height="${a - b}" fill="${siap ? '#FFFDF6' : bata}" stroke="${INK}" stroke-width="10"/>`;
    if (!siap) for (let i = 1; i < 6; i++) { const v = b + i * (a - b) / 6; d += `<path d="M-240,${f(v)} H240" stroke="#B9724F" stroke-width="4"/>`; for (let k = 0; k < 8; k++) d += `<path d="M${-225 + k * 62 + (i % 2) * 30},${f(v)} v${f(-(a - b) / 6)}" stroke="#B9724F" stroke-width="4"/>`; }
    return d + `<path d="M0,${b} V${a}" stroke="${INK}" stroke-width="9"/>`;
  };
  const tingkap = (X, Y, w, h) => `<rect x="${X - w / 2}" y="${Y}" width="${w}" height="${h}" rx="5" fill="${siap ? '#BFE6FF' : '#4A4452'}" stroke="${INK}" stroke-width="8"/>` + (siap ? `<path d="M${X},${Y} v${h} M${X - w / 2},${Y + h / 2} h${w}" stroke="${INK}" stroke-width="5"/>` : '');
  let g = '';
  if (!siap) for (const X of [-292, 292]) g += [[X - 20], [X + 20]].map(([k]) => `<path d="M${k},0 V${q < .25 ? -300 : -430}" stroke="${INK}" stroke-width="16"/><path d="M${k},0 V${q < .25 ? -300 : -430}" stroke="${YEL}" stroke-width="7"/>`).join('') + (q < .25 ? [-90, -190, -280] : [-90, -190, -290, -400]).map(v => `<path d="M${X - 34},${v} H${X + 34}" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M${X - 32},${v} H${X + 32}" stroke="${JINGGA}" stroke-width="8" stroke-linecap="round"/>`).join('');
  if (q >= .6) {                                                                        // bumbung
    if (siap) g += [-125, 125].map(X => `<path d="M${X - 140},${Y2 + 4} L${X},${Y2 - 112} L${X + 140},${Y2 + 4} Z" fill="${BIRU}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`).join('');
    else g += [-125, 125].map(X => `<path d="M${X - 128},${Y2} L${X},${Y2 - 106} L${X + 128},${Y2} M${X},${Y2 - 106} V${Y2} M${X - 64},${Y2 - 53} L${X},${Y2} L${X + 64},${Y2 - 53}" stroke="${INK}" stroke-width="20" fill="none" stroke-linejoin="round"/><path d="M${X - 128},${Y2} L${X},${Y2 - 106} L${X + 128},${Y2} M${X},${Y2 - 106} V${Y2} M${X - 64},${Y2 - 53} L${X},${Y2} L${X + 64},${Y2 - 53}" stroke="#C99A5B" stroke-width="8" fill="none" stroke-linejoin="round"/>`).join('');
    g += dinding(Y1, Y2) + [-182, -66, 66, 182].map(X => tingkap(X, Y2 + 44, 76, 84)).join('');
  } else if (q >= .25) g += tiang(Y1, Y2);
  if (q >= .25) {
    g += dinding(-20, Y1);
    for (const k of [-1, 1]) g += (siap ? `<rect x="${k * 178 - 34}" y="-148" width="68" height="128" rx="5" fill="#B57B4B" stroke="${INK}" stroke-width="8"/><circle cx="${k * 178 + 18}" cy="-82" r="6" fill="${YEL}"/>` : `<rect x="${k * 178 - 34}" y="-148" width="68" height="128" fill="#4A4452" stroke="${INK}" stroke-width="8"/>`) + tingkap(k * 72, -150, 92, 78);
    if (siap) g += `<path d="M-262,${Y1} H262" stroke="${INK}" stroke-width="28" stroke-linecap="round"/><path d="M-262,${Y1} H262" stroke="${BIRU}" stroke-width="12" stroke-linecap="round"/>`;
  } else g += tiang(-20, Y1);
  g += `<rect x="-268" y="-24" width="536" height="28" rx="6" fill="#E9E3D6" stroke="${INK}" stroke-width="9"/>`;
  return `<g ${o.mati ? 'style="filter:grayscale(.85) brightness(.86)"' : ''} transform="translate(${f(x)},${f(y)}) scale(${f(s * 1000) / 1000})">${g}</g>`;
}
const rumahS = (x, y, s, p = 1) => p <= 0 ? '' : `<g transform="translate(${f(x)},${f(y)}) scale(${f(p * 1000) / 1000})">${house(0, 0, s, '#E8503E')}</g>`;
const kadIkon = (x, y, p, txt, ikon, rot = 0) => G(x, y, p, kotak(290, 270, '#fff', INK, 34, 12) + `<g transform="translate(0,-34)">${ikon}</g>` + T(0, 104, txt, 50, INK), rot);
const IK = {
  wayar: `<path d="M12,-76 L-34,14 H-4 L-18,72 L38,-18 H6 L28,-76 Z" fill="${YEL}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>`,
  paip: `<path d="M-78,-34 H18 q34,0 34,34 V14" stroke="${INK}" stroke-width="48" fill="none"/><path d="M-78,-34 H18 q34,0 34,34 V14" stroke="#9AA6B5" stroke-width="28" fill="none"/><path d="M52,34 q24,34 0,44 q-24,-10 0,-44 Z" fill="#6EC3F4" stroke="${INK}" stroke-width="7"/><path d="M-20,-70 V-46 M-44,-72 H4" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`,
  bumbung: `<path d="M-96,40 L0,-62 L96,40 Z" fill="${MERAH}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><path d="M-6,-30 l18,22 l-20,14 l20,26" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
};
const retak = (x, y, p, s = 1) => p <= 0 ? '' : `<path transform="translate(${x},${y}) scale(${s})" d="M0,-90 l26,44 l-40,30 l36,40 l-26,34 l18,36 M-14,-16 l-44,14 M22,24 l46,10" stroke="${INK}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="420" stroke-dashoffset="${f(420 * (1 - p))}"/>`;
const tolak = (x, y, p, txt, col, rot = 0) => G(x, y, p, kotak(txt.length * 40 + 90, 118, col, INK, 30, 11) + T(0, 24, txt, 66, '#fff'), rot);
const betul = (x, y, p, r = 90) => G(x, y, p, `<circle r="${r}" fill="#2EB872" stroke="${INK}" stroke-width="13"/><path d="M${-r * .45},${r * .04} L${-r * .12},${r * .38} L${r * .48},${-r * .36}" stroke="#fff" stroke-width="${r * .26}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
const barBank = (x, y, p, q, col) => G(x, y, p, kotak(900, 170, '#fff', INK, 34, 12) + `<text x="-410" y="-18" font-size="50" font-weight="700" fill="${INK}" font-family="${FONT}">Bank dah lepas</text><text x="410" y="-16" text-anchor="end" font-size="62" font-weight="700" fill="${col}" font-family="${FONT}">${Math.round(q * 100)}%</text><rect x="-410" y="14" width="820" height="46" rx="23" fill="#E4DED2"/><rect x="-410" y="14" width="${f(Math.max(46, 820 * q))}" height="46" rx="23" fill="${col}" stroke="${INK}" stroke-width="6"/>`);
const hargaBesar = (x, y, p, n, col, bawah, rot = -2) => G(x, y, p, kotak(760, 250, col, INK, 46, 14) + T(0, 26, n, 150, '#fff') + T(0, 94, bawah, 48, '#fff'), rot);

/* ---------- babak ---------- */
function s1(t, w) {                          // hook: rumah subsale lawan projek baru
  const pt = w(3), rs = w(4), ke = w(6), pb = w(7), sl = w(9), pk = w(11), mg = w(14), takut = t > sl - .05;
  let s = split(t);
  if (t < rs - .1) s += G(540, 1060, 1 + .1 * punch(t, w(2)) + .1 * punch(t, pt), house(0, 0, 1.35, '#E8503E'), Math.sin(t * 7) * 2) + burst(540, 760, t, .04, YEL, 340, 22) + cop(540, 1130, t, pt, 'PERTAMA?', DARAH, 104, -4);
  s += jatuh(t, rs, 280, 900, rumahS(280, 900, .8)) + label(290, 965, pop(t, rs + .1, .2), 'RUMAH SUBSALE', MERAH, 44);
  s += jatuh(t, pb, 790, 900, landed(815, 900, .56, .7, t)) + label(790, 965, pop(t, pb + .1, .2), 'PROJEK BARU', BIRU, 44);
  s += vs(540, 690, pop(t, ke - .04, .22) * .9, t) + burst(540, 690, t, ke, YEL, 200, 18);
  const k = seg(t, rs - .3, rs), g = o => takut ? { ...pegang, tilt: goyang(t + o) } : tunjuk(t, o), e = takut ? 'surprised' : 'grin';
  s += abg({ x: 150, y: 1366 + (takut ? shake(t, sl, 16) : hop(t, 11, 18)), s: lerp(.72, .5, k), expr: t > mg ? 'sad' : e, look: [.6, -.7], ...g(0) }) + kak({ x: 930, y: 1366 + (takut ? shake(t, sl, 16) : hop(t + .15, 11, 18)), s: lerp(.7, .5, k), flip: true, expr: t > mg ? 'sad' : e, look: [.6, -.7], ...g(.1) });
  if (t > pk - .1) for (let i = 0; i < 7; i++) { const p = ((t - pk + .1) * 1.1 + i / 7) % 1; s += bill(230 + i * 105 + Math.sin(t * 5 + i) * 20, 1240 - p * 760, 150, Math.sin(t * 6 + i) * 25, t * 26 + i); }
  s += airmata(150, 1366, .5, t, mg) + airmata(930, 1366, .5, t, mg + .05);
  return s + cop(540, 1230, t, sl, 'SALAH KIRA?', DARAH, 96, -3);
}
function s2(t, w) {                          // kelebihan rumah subsale
  const sp = w(1), tg = w(4), kn = w(6), jr = w(7), kc = w(9), tiga = w(14), enam = w(16), k2 = t > kc - .05;
  let s = langit();
  s += rumahS(540, 1184, 1.02, pop(t, .02, .24) * (1 + .06 * punch(t, sp))) + burst(540, 960, t, sp, YEL, 330, 22);
  if (!k2) {
    s += baris(540, 440, pop(t, w(2), .22) * (1 + .05 * punch(t, tg)), 'MASUK & TENGOK', 1, INK) + baris(540, 590, pop(t, kn - .04, .22) * (1 + .05 * punch(t, jr)), 'KENAL JIRAN', 1, INK);
    if (t > w(3) - .1 && t < kn) s += kanta(540 + Math.sin(t * 5) * 150, 1000 + Math.cos(t * 5) * 50, 1.15 * pop(t, w(3) - .1, .2), -8);
  } else {
    s += keySvg(540, 520 + Math.sin(t * 8) * 12, 2.7 * pop(t, kc - .04, .22), -12 + Math.sin(t * 9) * 8) + burst(540, 520, t, kc, YEL, 260, 22);
    if (t > tiga - .1) s += cop(540, 770, t, tiga, '3 - 6 BULAN*', GREEN, 92, -3) + burst(540, 770, t, enam, YEL, 420, 22) + confetti(t, enam, 50, 540, 760);
  }
  s += abg({ x: 150, y: 1366 + (k2 ? hop(t, 12, 28) : hop(t, 10, 12)), s: .68, expr: 'grin', look: [.7, -.4], ...(k2 ? cheer(t, 13) : tunjuk(t)) });
  const jp = pop(t, kn - .04, .24), wv = Math.sin(t * 16) * 26;                          // jiran melambai
  s += jp > 0 ? G(935, 1366, jp, nenek({ x: 0, y: hop(t + .2, 11, 14), s: .64, flip: true, expr: 'grin', look: [.4, -.2], front: [70 + wv, -150, -1] })) + (t < kc ? label(900, 880, pop(t, jr, .2), 'JIRAN', UNGU, 46) : '') : '';
  return s;
}
function s3(t, w) {                          // kos rumah subsale: guaman + baiki
  const ks = w(1), sd = w(4), kl = w(5), lm = w(7), wy = w(8), pp = w(9), bb = w(10), bk = w(11), ds = w(14), tua = t > kl - .05;
  let s = langit();
  if (!tua) {
    s += bigSack(540, 1150, 1.25 * pop(t, ks - .1, .24) * (1 + .07 * punch(t, w(2))), ['KOS', 'GUAMAN'], DARAH, '#A91E2D', 1 + Math.sin(t * 7) * .02, 80) + burst(540, 920, t, ks, YEL, 330, 22) + cop(540, 480, t, sd, 'BAYAR SENDIRI!', DARAH, 92, -3);
    if (t < ks - .1) s += amaran(540, 720, 1.4 * pop(t, .02, .22), Math.sin(t * 14) * 4);
  } else {
    s += `<g style="filter:sepia(.55) saturate(.7)">${rumahS(540, 1184, .98, pop(t, kl, .24))}</g>` + retak(470, 1010, seg(t, lm, lm + .3), 1) + retak(610, 860, seg(t, lm + .1, lm + .4), .8);
    s += t < wy - .1 ? cop(540, 500, t, lm, 'RUMAH LAMA', '#8A5F3A', 100, -3) : '';
    s += kadIkon(238, 545, .9 * pop(t, wy - .04, .22) * (1 + .06 * punch(t, bk)), 'WAYAR', IK.wayar, -4) + kadIkon(540, 545, .9 * pop(t, pp - .04, .22) * (1 + .06 * punch(t, bk)), 'PAIP', IK.paip, 2) + kadIkon(842, 545, .9 * pop(t, bb - .04, .22) * (1 + .06 * punch(t, bk)), 'BUMBUNG', IK.bumbung, 4);
    s += burst(220, 540, t, wy, YEL, 190, 16) + burst(540, 540, t, pp, YEL, 190, 16) + burst(860, 540, t, bb, YEL, 190, 16);
    if (t > wy) s += kilat(700, 1000, .5 + .12 * Math.sin(t * 30), Math.sin(t * 25) * 10);
  }
  const g = t > ks ? pegang : tunjuk(t);
  s += abg({ x: 140, y: 1366 + shake(t, ks, 14) + shake(t, ds, 14), s: .66, expr: t > ds ? 'sad' : 'surprised', look: [.7, -.5], ...g, tilt: goyang(t) }) + kak({ x: 940, y: 1366 + hop(t, 10, 12), s: .64, flip: true, expr: 'surprised', look: [.7, -.5], ...tunjuk(t, .3) });
  return s + (tua ? cop(540, 1230, t, ds, 'DUIT SENDIRI!', DARAH, 76, -3) : '') + airmata(140, 1366, .66, t, ds);
}
function s4(t, w) {                          // kelebihan projek baru
  const br = w(1), sm = w(2), pr = w(7), gm = w(9), pc = w(10), rs = w(11), pm = w(12), bk = w(14), dua = w(16), rosak = t > rs - .06;
  let s = langit();
  if (!rosak) {
    s += landed(540, 1184, 1.12 * pop(t, .02, .24) * (1 + .06 * punch(t, br)), 1, t) + burst(540, 900, t, br, YEL, 330, 22) + [[225, 700], [860, 690], [330, 640], [760, 625]].map(([x, y], i) => t > sm ? star(x, y, 46 * (1 + .35 * Math.sin(t * 9 + i * 1.7)), '#FFD84D') : '').join('');
    s += t < pr - .1 ? cop(540, 500, t, sm, 'SEMUA BARU!', BIRU, 104, -3) : kadHarga(540, 470, pop(t, pr - .06, .22) * (1 + .05 * punch(t, gm)), 'Kos guaman', t > pc - .05 ? 'PERCUMA*' : 'RM ?', GREEN) + burst(540, 470, t, pc, YEL, 440, 22) + confetti(t, pc, 50, 540, 700);
  } else {
    s += `<rect x="190" y="430" width="700" height="750" rx="18" fill="#FFF6E3" stroke="${INK}" stroke-width="13"/><path d="M190,1120 H890" stroke="${INK}" stroke-width="9"/>` + windowSvg(260, 500, 210, 250);
    s += `<g opacity="${f((1 - seg(t, dua - .25, dua)) * 10) / 10}">${retak(715, 850, seg(t, rs, rs + .25), 1.9)}</g>` + (t < pm ? cop(540, 560, t, rs, 'ROSAK?', DARAH, 120, -5) : '');
    const q = seg(t, bk, dua); if (q > 0 && t < dua) s += G(715, 850, pop(t, bk, .2), `<rect x="-110" y="-34" width="220" height="68" rx="32" fill="#F2D3B3" stroke="${INK}" stroke-width="10"/><rect x="-34" y="-34" width="68" height="68" fill="#E8B98A"/>`, -35);
    s += t > pm ? G(430, 1366 + (t > dua ? hop(t, 12, 20) : 0), pop(t, pm, .24), pemaju({ x: 0, y: 0, s: .86, expr: 'grin', look: [.6, -.6], front: [120, -130 + Math.sin(t * 22) * 50, -1], back: [-70, 60, 1] })) : '';
    s += t > pm && t < dua - .1 ? label(430, 740, pop(t, pm + .05, .2), 'PEMAJU', BIRU, 54) : '';
    if (t > dua - .1) s += cop(540, 510, t, dua, 'BAIKI 2 TAHUN!', GREEN, 80, -3) + betul(715, 850, pop(t, w(17), .22), 96) + confetti(t, dua, 50, 540, 700);
  }
  const on = t > pc && !rosak || t > dua, g = o => on ? cheer(t + o, 13) : tunjuk(t, o);
  s += abg({ x: 125, y: 1366 + hop(t, 11, on ? 28 : 10), s: .58, expr: rosak && t < pm ? 'surprised' : 'grin', look: [.7, -.6], ...g(0) }) + kak({ x: 955, y: 1366 + hop(t + .15, 11, on ? 28 : 10), s: .58, flip: true, expr: rosak && t < pm ? 'surprised' : 'grin', look: [.7, -.6], ...g(.1) });
  return s;
}
function s5(t, w) {                          // kena tunggu + risiko
  const sb = w(2), tg = w(3), dua = w(6), tiga = w(7), dan = w(8), rk = w(10), lb = w(12), tb = w(14), gelap = t > dan - .05;
  let s = gelap ? malam(t) : langit();
  if (!gelap) {
    s += landed(610, 1184, .84, .12 + .6 * seg(t, tg - .4, dan), t);
    s += jamD(540, 500, .78 * pop(t, .03, .24) * (1 + .06 * punch(t, sb)), t * 420) + burst(540, 500, t, sb, YEL, 260, 20);
    s += t > dua - .1 ? cop(540, 1262, t, dua, '± 2 TAHUN*', DARAH, 84, -3) + burst(540, 1262, t, tiga, YEL, 430, 22) : t > tg - .05 ? cop(540, 1262, t, tg, 'TUNGGU', BIRU, 84, -3) : '';
  } else {
    s += landed(540, 1184, 1.12, .5, 0, { mati: 1 }) + (t < lb ? amaran(540, 545, .78 * pop(t, rk - .06, .22) * (1 + .05 * Math.sin(t * 14)), Math.sin(t * 14) * 4) + burst(540, 545, t, rk, YEL, 300, 22) : '');
    if (t > lb - .1 && t < tb - .06) s += cop(540, 545, t, lb, 'LAMBAT!', JINGGA, 130, 4);
    if (t > tb - .06) s += G(540, 545, 1 + .5 * (1 - easeOut(seg(t, tb, tb + .16))), kotak(900, 190, YEL, INK, 20, 14) + `<path d="M-440,-70 h880 M-440,70 h880" stroke="${INK}" stroke-width="22" stroke-dasharray="44 30"/>` + T(0, 34, 'TERBENGKALAI', 100, DARAH), -6) + burst(540, 545, t, tb, DARAH, 420, 22);
  }
  const e = gelap ? 'surprised' : 'tired', g = gelap ? pegang : { front: [60, -120, -1], back: [-40, 60, 1] };
  s += abg({ x: 130, y: 1366 + shake(t, tb, 16), s: .6, expr: e, look: [.7, -.6], ...g, tilt: goyang(t * .6) }) + kak({ x: 950, y: 1366 + shake(t, tb, 16), s: .6, flip: true, expr: e, look: [.7, -.6], ...g, tilt: goyang(t * .6 + 1) });
  return s;
}
function s6(t, w) {                          // rumah subsale: ansuran penuh terus
  const kr = w(1), l0 = w(2), l1 = w(5), rs = w(6), bp = w(8), pn = w(9), a = w(13), b = w(15), sb = w(16);
  let s = langit();
  if (t < l0 - .06) s += G(540, 800, 1.9 * pop(t, .02, .22) * (1 + .08 * punch(t, kr)), kalk(t), Math.sin(t * 8) * 5) + burst(540, 760, t, kr, YEL, 360, 22);
  else {
    s += kadHarga(540, 448, pop(t, l0 - .05, .22) * (1 + .05 * punch(t, l1)), 'Loan', rm(400000 * easeOut(seg(t, w(3) - .1, l1))), DARAH);
    s += barBank(540, 636, pop(t, bp - .06, .22) * (1 + .05 * punch(t, pn)), easeOut(seg(t, bp, pn + .2)), MERAH);
    s += rumahS(540, 1184, .5, pop(t, rs - .04, .24)) + label(540, 1245, pop(t, rs + .05, .2), 'RUMAH SUBSALE', MERAH, 54) + burst(540, 1040, t, rs, YEL, 220, 18);
    if (t > a - .15) s += hargaBesar(540, 862, .8 * pop(t, a - .1, .22) * (1 + .07 * punch(t, b)), '±' + rm(Math.round(1800 * easeOut(seg(t, a - .1, b)) / 10) * 10), MERAH, 'SEBULAN*') + burst(540, 835, t, b, YEL, 420, 22);
  }
  const k = t > a;
  s += abg({ x: 165, y: 1366 + hop(t, 10, 14), s: .55, expr: k ? 'surprised' : 'grin', look: [.6, -.8], ...(k ? pegang : tunjuk(t)) }) + kak({ x: 915, y: 1366 + hop(t + .15, 10, 14), s: .55, flip: true, expr: k ? 'surprised' : 'grin', look: [.6, -.8], ...tunjuk(t, .4) });
  return s;
}
const kalk = t => `<rect x="-150" y="-190" width="300" height="370" rx="30" fill="#3B4252" stroke="${INK}" stroke-width="13"/><rect x="-118" y="-160" width="236" height="78" rx="12" fill="#CFEBC0" stroke="${INK}" stroke-width="8"/>` + T(0, -101, 'RM ?', 58, INK) + Array.from({ length: 12 }, (_, i) => `<rect x="${-118 + (i % 4) * 62}" y="${-58 + Math.floor(i / 4) * 74}" width="50" height="58" rx="10" fill="${i === 11 ? JINGGA : Math.floor(t * 9) % 11 === i ? YEL : '#fff'}" stroke="${INK}" stroke-width="6"/>`).join('');
function s7(t, w) {                          // projek baru: faedah ikut peringkat
  const br = w(1), bk = w(2), pk = w(6), sp = w(9), fd = w(10), a = w(13), b = w(14), nm = w(16), mr = w(17);
  const q = t < pk ? .1 + .15 * easeOut(seg(t, bk, w(5))) : .25 + .25 * easeOut(seg(t, pk, sp + .1));
  let s = langit();
  s += kadHarga(540, 448, 1, 'Loan', rm(400000), DARAH);
  s += barBank(540, 636, pop(t, bk - .05, .22) * (1 + .05 * punch(t, sp)), t < bk ? 0 : q, BIRU);
  s += landed(540, 1184, .46 * (1 + .3 * (1 - seg(t, bk - .2, bk))) * (1 + .05 * punch(t, br)), q, t) + label(540, 1245, pop(t, .05, .2), 'PROJEK BARU', BIRU, 54) + burst(540, 1000, t, br, YEL, 240, 18);
  if (t > fd - .1) s += hargaBesar(540, 862, .8 * pop(t, fd - .06, .22) * (1 + .07 * punch(t, b)), t < a - .1 ? 'FAEDAH' : '±' + rm(Math.round(700 * easeOut(seg(t, a - .1, b)) / 10) * 10), BIRU, 'SEBULAN*') + burst(540, 835, t, b, YEL, 420, 22);
  const on = t > nm;
  s += abg({ x: 150, y: 1366 + hop(t, 11, on ? 26 : 12), s: .55, expr: on ? 'confident' : 'grin', look: [.6, -.8], ...tunjuk(t) }) + kak({ x: 930, y: 1366 + hop(t + .15, 11, on ? 26 : 12), s: .55, flip: true, expr: 'grin', look: [.6, -.8], ...(on ? cheer(t, 13) : tunjuk(t, .4)) });
  return s + (on ? cop(540, 1085, t, mr, 'MURAH KAN?', GREEN, 78, -4) : '');
}
function s8(t, w) {                          // campur sewa = lagi mahal
  const my = w(4), cp = w(5), sw = w(6), s1_ = w(9), jd = w(10), j0 = w(11), j1 = w(13), tr = w(14), mh = w(16), banding = t > tr - .06;
  let s = langit();
  if (t < cp - .06) {
    s += blok(540, 1184, 1.25 * pop(t, .02, .24), 6) + G(540, 760, pop(t, my - .06, .2) * (1 + .05 * Math.sin(t * 12)), kotak(430, 200, DARAH, INK, 24, 14) + T(0, 44, 'SEWA', 128, '#fff'), -4) + burst(540, 760, t, my, YEL, 290, 22);
  } else if (!banding) {
    s += kadHarga(540, 470, pop(t, cp - .05, .2), 'Faedah projek baru', 'RM700', BIRU, 920) + kadHarga(540, 660, pop(t, sw - .05, .22) * (1 + .05 * punch(t, s1_)), '+ Sewa', rm(Math.round(1200 * easeOut(seg(t, w(7) - .1, s1_)) / 10) * 10), DARAH, 920);
    if (t > jd - .1) s += hargaBesar(540, 930, pop(t, jd - .05, .22) * (1 + .07 * punch(t, j1)), '±' + rm(Math.round((700 + 1200 * easeOut(seg(t, j0 - .1, j1))) / 10) * 10), DARAH, 'JUMLAH SEBULAN*') + burst(540, 930, t, j1, YEL, 440, 22);
  } else {
    const tiang = (x, h, col, a, lb, p) => p <= 0 ? '' : G(x, 1184, 1, `<rect x="-165" y="${f(-h * p)}" width="330" height="${f(h * p)}" rx="20" fill="${col}" stroke="${INK}" stroke-width="13"/>` + (p > .8 ? T(0, -h * p + 96, a, 74, '#fff') : '')) + label(x, 1250, Math.min(1, p * 1.4), lb, INK, 36);
    s += tiang(350, 550, MERAH, 'RM1,800', 'RUMAH SUBSALE', easeOut(seg(t, tr - .05, tr + .25))) + tiang(730, 581, BIRU, 'RM1,900', 'BARU + SEWA', easeOut(seg(t, tr + .1, mh)) * (1 + .03 * punch(t, mh)));
    s += cop(540, 470, t, mh, 'LAGI MAHAL!', DARAH, 98, -3);
  }
  const g = o => banding || t < cp ? { ...pegang, tilt: goyang(t + o) } : tunjuk(t, o), e = t > j0 || t < cp ? 'surprised' : 'confident';
  s += abg({ x: 115, y: 1366 + shake(t, mh, 16), s: .52, expr: e, look: [.6, -.7], ...g(0) }) + kak({ x: 965, y: 1366 + shake(t, mh, 16), s: .52, flip: true, expr: e, look: [.6, -.7], ...g(.1) });
  return s;
}
function s9(t, w) {                          // cara pilih
  const my = w(2), rs = w(4), si = w(5), dk = w(6), ma = w(8), tg = w(12), pb = w(13), ok = w(16);
  const kiri = 1 + .05 * punch(t, rs), kanan = 1 + .05 * punch(t, pb);
  let s = split(t);
  const kd = (x, y, p, a, b, col, rot) => G(x, y, p, kotak(456, 190, '#fff', INK, 34, 12) + T(0, -14, a, Math.min(66, 640 / a.length), INK) + T(0, 58, b, Math.min(74, 640 / b.length), col), rot);
  s += kd(290, 470, .86 * pop(t, w(1) - .06, .22) * (1 + .06 * punch(t, my)), 'TENGAH', 'MENYEWA?', MERAH, -3) + burst(272, 460, t, my, YEL, 250, 18);
  s += rumahS(285, 985, .74, pop(t, rs - .05, .24) * kiri) + label(285, 1046, pop(t, si - .05, .2), 'RUMAH SUBSALE', MERAH, 40) + betul(425, 735, pop(t, si + .05, .22), 78) + burst(270, 850, t, si, YEL, 250, 20);
  s += kd(790, 470, .86 * pop(t, dk - .06, .22) * (1 + .06 * punch(t, ma)), 'DUDUK DENGAN', 'MAK AYAH?', BIRU, 3) + tolak(790, 612, .74 * pop(t, w(11) - .05, .2) * (1 + .06 * punch(t, tg)), 'BOLEH TUNGGU', GREEN, -2) + burst(808, 460, t, ma, YEL, 250, 18);
  s += G(790, 985, pop(t, pb - .05, .24) * kanan, landed(0, 0, .52, 1, t)) + label(790, 1046, pop(t, pb + .1, .2), 'PROJEK BARU', BIRU, 40) + betul(925, 760, pop(t, ok - .05, .22), 78) + burst(812, 850, t, ok, YEL, 250, 20) + confetti(t, ok, 50, 540, 760);
  const L = t > si, R = t > ok;
  return s + abg({ x: 225, y: 1380 + (L ? hop(t, 12, 24) : 0), s: .44, expr: 'grin', look: [.3, -.8], ...(L ? cheer(t, 13) : tunjuk(t)) }) + kak({ x: 855, y: 1380 + (R ? hop(t + .1, 12, 24) : 0), s: .44, flip: true, expr: R || t < dk ? 'grin' : 'confident', look: [.3, -.8], ...(R ? cheer(t + .1, 13) : tunjuk(t, .3)) });
}
function s10(t, w) {                         // undi + komen
  const a = w(2), b = w(6), km = w(8), pul = h => 1 + .14 * punch(t, h, 1, 6) + .03 * Math.sin(t * 10 + h);
  let s = split(t);
  s += kad(285, 510, pop(t, .02, .24) * pul(a), 'RUMAH', 'SUBSALE', MERAH, -6).replace('font-size="122"', 'font-size="104"') + kad(795, 510, pop(t, .08, .24) * pul(b), 'PROJEK', 'BARU', BIRU, 6).replace('font-size="122"', 'font-size="100"') + vs(540, 680, pop(t, .12, .24) * .74, t) + burst(285, 510, t, a, YEL, 250, 18) + burst(795, 510, t, b, YEL, 250, 18);
  const wv = Math.sin(t * 14) * 24, g = k => ({ front: [90, -150 + wv * k, -1], back: [-90, -150 - wv * k, 1], tilt: Math.sin(t * 9) * 5 * k });
  s += abg({ x: 215, y: 1310 + (t > a ? hop(t, 11, 36) : 0), s: .86, expr: 'grin', look: [.3, -.4], ...g(1) }) + kak({ x: 865, y: 1310 + (t > b ? hop(t + .1, 11, 36) : 0), s: .86, expr: 'grin', look: [-.3, -.4], sway: Math.sin(t * 9) * 10, ...g(-1) });
  return s + (t > km ? G(540, 990, 1.35 * pop(t, km, .22) * (1 + .05 * Math.sin(t * 14)), `<path d="M-150,-62 q0,-30 30,-30 H120 q30,0 30,30 V30 q0,30 -30,30 H-20 L-62,104 L-68,60 H-120 q-30,0 -30,-30 Z" fill="${GREEN}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>${T(0, 10, 'KOMEN!', 66, '#fff')}`) + burst(540, 990, t, km, YEL, 240, 20) + confetti(t, km, 54, 540, 800) : '');
}
function s11(t, w) {                          // CTA: klik nombor di bio, jangan lupa follow
  const mk = w(2), kl = w(3), nb = w(4), bi = w(6), jl = w(7), fo = w(9) + .12, inf = w(12), ll = w(14);
  const tekan = nb + .12, on = t > fo, tap = t > tekan;
  let s = langit() + confetti(t, tekan, 44, 540, 850) + confetti(t, fo, 60, 540, 800);
  const y0 = 860 + (1 - easeOut(seg(t, .0, .3))) * 900;
  let p = `<rect x="-282" y="-470" width="580" height="960" rx="66" fill="#000" opacity=".16"/>` + kotak(564, 940, INK, INK, 64, 8) + `<rect x="-258" y="-446" width="516" height="892" rx="44" fill="#fff"/><rect x="-66" y="-430" width="132" height="30" rx="15" fill="${INK}"/>`;
  p += `<circle cy="-296" r="84" fill="#1B2A4A" stroke="${YEL}" stroke-width="10"/>` + house(0, -256, .26) + `<rect x="-120" y="-190" width="240" height="26" rx="13" fill="#D9D2C5"/>`;
  p += G(0, -92, 1 + .16 * punch(t, fo, 1, 7) + (t > jl && !on ? .05 * Math.sin(t * 14) : 0), `<rect x="-205" y="-54" width="410" height="108" rx="54" fill="${on ? GREEN : MERAH}" stroke="${INK}" stroke-width="10"/>${T(0, 22, on ? '✓ FOLLOWING' : '+ FOLLOW', on ? 50 : 64, '#fff')}`);
  p += T(-196, 24, 'BIO', 40, '#8A8178') + G(0, 100, pop(t, .15, .2) * (1 + .16 * punch(t, tekan, 1, 7) + (t > mk && !tap ? .05 * Math.sin(t * 14) : 0)), `<rect x="-232" y="-60" width="464" height="120" rx="26" fill="${tap ? '#2EB872' : YEL}" stroke="${INK}" stroke-width="10"/><g transform="translate(-172,0)"><circle r="38" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M-17,-15 q-4,-8 5,-11 l8,13 l-6,7 q5,10 13,13 l7,-6 l13,8 q-3,10 -12,8 q-23,-6 -28,-32 Z" fill="${GREEN}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>${T(44, 19, 'NOMBOR SAYA', 48, tap ? '#fff' : INK)}`);
  for (let i = 0; i < 6; i++) p += `<rect x="${-232 + (i % 3) * 158}" y="${196 + Math.floor(i / 3) * 122}" width="148" height="112" rx="14" fill="${['#BFE6FF', '#FFE4A0', '#CFEBC0', '#F7C9D2', '#D9CCF2', '#FFD3B0'][i]}" stroke="${INK}" stroke-width="5"/>` + house(-158 + (i % 3) * 158, 296 + Math.floor(i / 3) * 122, .17, ['#E07A5F', '#4C8FD6', '#7CC56B'][i % 3]);
  s += G(540, y0, .98, p) + burst(540, 960, t, tekan, YEL, 300, 20) + burst(540, 770, t, fo, YEL, 280, 20);
  const a = seg(t, kl - .1, tekan), b = seg(t, jl, fo), px = a < 1 || b <= 0 ? lerp(960, 640, easeOut(a)) : lerp(640, 620, easeIO(b)), py = a < 1 || b <= 0 ? lerp(1250, 985, easeOut(a)) : lerp(985, 800, easeIO(b));
  const g = i => (on || (tap && t < jl)) ? cheer(t + i * .1, 13) : { front: [112, -60 + Math.sin(t * 10 + i) * 16, -1] };
  s += abg({ x: 155, y: 1372 + hop(t, 10, on ? 26 : 10), s: .56, expr: 'grin', look: [.7, -.5], ...g(0) }) + kak({ x: 925, y: 1372 + hop(t + .15, 10, on ? 26 : 10), s: .55, flip: true, expr: 'grin', look: [.7, -.5], ...g(1) });
  return s + jari(px, py, Math.min(clamp((t - kl + .1) * 8), 1 - seg(t, fo + .35, fo + .55)));
}


/* ---------- kad atas: [indeks perkataan, html] ---------- */
const two = (a, b, col) => `<div style="font-size:${Math.min(56, Math.floor(860 / a.length))}px">${a}</div><div style="font-size:${Math.min(98, Math.floor(860 / b.length))}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('NAK BELI', 'RUMAH PERTAMA?', DARAH)], [4, () => two('MANA LAGI', 'BERBALOI?', BIRU)], [9, () => two('JANGAN', 'SALAH KIRA!', DARAH)]],
  [[-1, () => two('KELEBIHAN', 'RUMAH SUBSALE', MERAH)], [9, () => two('RUMAH SUBSALE', 'CEPAT DAPAT KUNCI', GREEN)]],
  [[-1, () => two('TAPI RUMAH SUBSALE', 'ADA KOS LAIN', DARAH)]],
  [[-1, () => two('KELEBIHAN', 'PROJEK BARU', BIRU)], [11, () => two('KALAU ROSAK', 'PEMAJU BAIKI', GREEN)]],
  [[-1, () => two('TAPI PROJEK BARU', 'KENA SABAR', BIRU)], [8, () => two('PROJEK BARU', 'ADA RISIKO!', DARAH)]],
  [[-1, () => two('CONTOH', 'JOM KIRA!', BIRU)], [6, () => two('RUMAH SUBSALE', 'BAYAR PENUH', MERAH)]],
  [[-1, () => two('PROJEK BARU', 'IKUT PERINGKAT', BIRU)], [16, () => two('NAMPAK', 'MURAH KAN?', GREEN)]],
  [[-1, () => two('TAPI KALAU', 'TENGAH MENYEWA?', DARAH)], [5, () => two('CAMPUR', 'DUIT SEWA', DARAH)], [14, () => two('PROJEK BARU + SEWA', 'LAGI MAHAL!', DARAH)]],
  [[-1, () => two('JADI', 'CARA PILIH', INK)]],
  [[-1, () => two('ANDA', 'TEAM MANA?', INK)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, 'Nak beli'], [2, '<b>rumah pertama?</b>'], [4, '<b>Rumah subsale</b>'], [6, 'ke <b>projek baru?</b>'], [9, '<b>SALAH KIRA</b>'], [11, 'poket anda'], [13, 'yang <b>menangis!</b>']],
  [[0, '<b>Rumah subsale!</b>'], [2, 'Boleh masuk <b>tengok</b>'], [5, 'boleh kenal'], [7, '<b>jiran</b> dulu!'], [9, '<b>Kunci</b> pun'], [11, 'biasanya dapat'], [13, 'dalam <b>3 ke 6</b>'], [17, '<b>BULAN!</b>']],
  [[0, '<b>Tapi</b>'], [1, 'kos guaman'], [3, '<b>bayar sendiri!</b>'], [5, 'Kalau <b>rumah lama</b>'], [8, '<b>wayar</b>'], [9, '<b>paip</b>'], [10, '<b>bumbung</b>'], [11, 'baiki pun'], [13, '<b>DUIT SENDIRI!</b>']],
  [[0, '<b>Projek baru!</b>'], [2, 'Semua <b>baru</b>'], [4, 'dan selalu ada'], [7, '<b>promosi</b>'], [8, 'kos guaman'], [10, '<b>PERCUMA!</b>'], [11, '<b>Rosak?</b>'], [12, 'Pemaju kena <b>baiki</b>'], [15, 'dalam <b>2 tahun</b>'], [18, '<b>pertama!</b>']],
  [[0, 'Tapi'], [1, 'kena <b>SABAR!</b>'], [3, 'Tunggu'], [4, 'lebih kurang'], [6, '<b>2 TAHUN</b>'], [8, 'Dan ada <b>risiko</b>'], [11, 'projek <b>lambat</b>'], [13, 'atau'], [14, '<b>TERBENGKALAI!</b>']],
  [[0, '<b>Jom kira!</b>'], [2, 'Loan <b>RM400 ribu</b>'], [6, '<b>Rumah subsale</b>'], [8, 'bayar <b>penuh terus</b>'], [11, 'lebih kurang'], [13, '<b>RM1,800</b>'], [16, 'sebulan!']],
  [[0, '<b>Projek baru?</b>'], [2, 'Bank lepaskan duit'], [5, '<b>ikut peringkat</b>'], [7, 'Bila dah <b>separuh</b>'], [10, '<b>faedah</b>'], [11, 'lebih kurang'], [13, '<b>RM700</b> sebulan'], [16, 'Nampak <b>MURAH</b>'], [18, 'kan?']],
  [[0, 'Tapi kalau anda'], [3, '<b>tengah menyewa?</b>'], [5, 'Campur <b>sewa</b>'], [7, '<b>RM1,200</b>'], [10, 'jadi'], [11, '<b>RM1,900!</b>'], [14, 'Terus'], [15, '<b>LAGI MAHAL!</b>']],
  [[0, 'Jadi'], [1, '<b>tengah menyewa?</b>'], [3, 'Fikir <b>RUMAH SUBSALE!</b>'], [6, 'Duduk dengan'], [8, '<b>mak ayah</b>'], [10, 'dan boleh <b>tunggu?</b>'], [13, '<b>PROJEK BARU</b>'], [15, 'pun <b>okey!</b>']],
  [[0, 'Anda team'], [2, '<b>RUMAH SUBSALE</b>'], [4, 'ke team'], [6, '<b>PROJEK BARU?</b>'], [8, '<b>KOMEN</b> sekarang!']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const KIRA = '*Anggaran: loan RM400,000, 4% setahun, 35 tahun.';
const DISC = ['Maklumat umum sahaja, bukan nasihat kewangan.', '*Anggaran. Ikut perjanjian, bank dan jenis geran.<br>Leasehold atau perlu consent boleh lagi lama.', 'Kos ikut harga dan keadaan rumah.<br>Periksa rumah dulu sebelum bayar booking.',
  '*Ikut promosi pemaju. Tempoh baiki kecacatan 24 bulan<br>dari serahan kunci, bagi projek perumahan berlesen.', '*Landed: biasanya 24 bulan ikut perjanjian, boleh lewat.<br>Semak lesen dan rekod pemaju dulu.',
  KIRA + '<br>Kadar sebenar ikut bank.', KIRA + '<br>Faedah bila 50% loan dilepaskan, naik ikut peringkat.', '*Loan RM400,000, 4%, 35 tahun, 50% dilepaskan. Sewa RM1,200.<br>Ansuran rumah subsale turut kurangkan hutang, faedah tidak.',
  'Panduan umum. Ikut keadaan kewangan anda.', 'Panduan umum. Ikut keadaan kewangan anda.', 'Maklumat umum sahaja. Kelulusan loan ikut bank.'];
const HITS = [[3, 4, 7, 10, 14], [1, 4, 7, 9, 14], [1, 4, 8, 9, 10, 14], [1, 3, 10, 11, 16], [2, 4, 10, 14], [1, 5, 9, 15], [1, 9, 14, 17], [4, 9, 13, 16], [2, 5, 8, 16], [2, 6, 8], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11];
const WORDS = [15, 18, 15, 19, 15, 17, 19, 17, 17, 10, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
