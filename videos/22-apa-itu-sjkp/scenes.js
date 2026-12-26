// Apa itu SJKP: penerangan ringkas. Watak abg + kak, latar langit dan CTA (s10) sama dengan video 21.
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
/* ---------- alat video 22 ---------- */
const perisai = (x, y, p, rot = 0) => G(x, y, p, `<path d="M0,-200 C60,-155 120,-142 172,-142 C172,30 128,140 0,212 C-128,140 -172,30 -172,-142 C-120,-142 -60,-155 0,-200 Z" fill="${GREEN}" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/><path d="M0,-168 C52,-130 100,-118 142,-116 C140,20 104,116 0,176 C-104,116 -140,20 -142,-116 C-100,-118 -52,-130 0,-168 Z" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>${T(0, -6, 'SJKP', 104, '#fff')}${T(0, 56, 'JAMIN', 58, YEL)}`, rot);
// Setiap bungkah = 20% harga rumah: lima bungkah = 100%, bungkah keenam = lebihan 20%
const bungkah = (x, y, lebih, txt = '') => `<g transform="translate(${f(x)},${f(y)})"><rect x="-180" y="-88" width="360" height="86" rx="12" fill="${lebih ? '#2EB872' : '#9B6FC4'}" stroke="${INK}" stroke-width="11"/>` +
  (lebih ? T(0, -23, txt, 62, '#fff') : `<path d="M-172,-60 H172 M-172,-32 H172" stroke="#7F55A8" stroke-width="5"/><rect x="-44" y="-83" width="88" height="76" fill="#FFF6E3" stroke="${INK}" stroke-width="6"/>${T(0, -32, 'RM', 38, INK)}`) + '</g>';
const timbun = (x, t, t0, dt, t6, s = 1) => {
  let g = '';
  for (let i = 0; i < 5; i++) { const p = dropP(t, t0 + i * dt, .16); if (p >= 0) g += bungkah((i % 2 ? 5 : -5), -i * 86 - lerp(900, 0, p), false); }
  const q = dropP(t, t6 - .16, .16);
  if (q >= 0) g += `<g transform="translate(0,${f(-lerp(900, 0, q))})">${bungkah(0, -430, true, '+20%')}</g>`;
  return `<g transform="translate(${x},1184) scale(${s})">${g}</g>`;
};
const banner = (x, y, p, atas, bawah, col, w = 860, rot = -1.5) => G(x, y, p, kotak(w, 250, YEL, INK, 34, 14) + T(0, -46, atas, 58, INK) + T(0, 80, bawah, 132, col), rot);
const ikonB = {
  guaman: `<path d="M0,-74 V66 M-50,70 H50 M-78,-52 H78" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>${[-78, 78].map(k => `<path d="M${k},-50 L${k - 32},8 H${k + 32} Z" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M${k - 40},8 H${k + 40} q-6,34 -40,34 q-34,0 -40,-34 Z" fill="${YEL}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`).join('')}`,
  nilai: house(-14, 62, .3, '#E8503E') + kanta(24, -14, .62, 0),
  reno: `<g transform="rotate(38)"><rect x="-13" y="-34" width="26" height="124" rx="10" fill="#C99A5B" stroke="${INK}" stroke-width="9"/><path d="M-62,-78 H34 q30,4 34,40 H-62 Z" fill="#9AA6B5" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/></g>`,
  sofa: `<path d="M-76,-50 q0,-22 22,-22 H54 q22,0 22,22 V20 H-76 Z" fill="${BIRU}" stroke="${INK}" stroke-width="10"/><path d="M0,-68 V16" stroke="${INK}" stroke-width="7"/><rect x="-78" y="4" width="156" height="42" rx="12" fill="#6FA0E8" stroke="${INK}" stroke-width="10"/><path d="M-104,-20 q0,-18 20,-18 q20,0 20,18 V58 H-104 Z M104,-20 q0,-18 -20,-18 q-20,0 -20,18 V58 H104 Z" fill="${BIRU}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><path d="M-84,60 V76 M84,60 V76" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`,
};
const kadKos = (x, y, p, txt, ikon, tk, rot) => G(x, y, p, kotak(430, 300, '#fff', INK, 36, 12) + `<g transform="translate(0,-36) scale(1.08)">${ikon}</g>` + T(0, 122, txt, 56, INK), rot) + betul(x + 178, y - 128, tk, 46);
// Rumah kampung (rumah pusaka)
const rumahKg = (x, y, p) => G(x, y, p, [-190, -65, 65, 190].map(k => `<rect x="${k - 13}" y="-110" width="26" height="110" fill="#8A5A3B" stroke="${INK}" stroke-width="8"/>`).join('') + `<rect x="-222" y="-300" width="444" height="196" fill="#C98F55" stroke="${INK}" stroke-width="11"/>${[-260, -220, -180, -140].map(v => `<path d="M-216,${v} H216" stroke="#A66F3C" stroke-width="5"/>`).join('')}` +
  `<path d="M-282,-290 L-120,-450 H120 L282,-290 Z" fill="#8A3B2E" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><path d="M-120,-450 L-150,-490 M120,-450 L150,-490" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>${[-140, 140].map(k => `<rect x="${k - 42}" y="-256" width="84" height="92" fill="#BFE6FF" stroke="${INK}" stroke-width="9"/><path d="M${k},-256 V-164" stroke="${INK}" stroke-width="7"/>`).join('')}<rect x="-46" y="-262" width="92" height="158" fill="#6E4427" stroke="${INK}" stroke-width="9"/>` +
  `<path d="M-46,-104 L-66,0 M46,-104 L66,0 M-52,-72 H52 M-58,-40 H58 M-63,-10 H63" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`);
const tiangBayar = (x, h, col, a, lb, p) => p <= 0 ? '' : G(x, 1184, 1, `<rect x="-170" y="${f(-h * p)}" width="340" height="${f(h * p)}" rx="20" fill="${col}" stroke="${INK}" stroke-width="13"/>` + (p > .8 ? T(0, -h * p + 88, 'ANSURAN', 62, '#fff') + T(0, -h * p + 176, a, 84, YEL) : '')) + label(x, 1250, Math.min(1, p * 1.4), lb, INK, 42);
const pasang = (t, s, eL, eR, gL, gR, hL = 0, hR = 0, xL = 145, xR = 935) => abg({ x: xL, y: 1366 + hL, s, expr: eL, look: [.7, -.6], ...gL }) + kak({ x: xR, y: 1366 + hR, s, flip: true, expr: eR, look: [.7, -.6], ...gR });

/* ---------- babak ---------- */
const jubin = (x, y, sz, q, h, rot = 0) => { const c = Math.cos(q * Math.PI), buka = q > .5;       // jubin '?' terbalik jadi huruf
  return `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${f(sz * Math.max(.04, Math.abs(c)) * 1000) / 1000},${f(sz * 1000) / 1000})">${kotak(232, 290, buka ? GREEN : YEL, INK, 36, 15)}<rect x="-94" y="-123" width="188" height="246" rx="22" fill="none" stroke="#fff" stroke-width="7"/>${T(0, 74, buka ? h : '?', 210, buka ? '#fff' : DARAH)}</g>`; };
function s1(t, w) {                          // HOOK: apa itu SJKP? saya terangkan secara ringkas
  const sj = w(2), sy = w(3), tr = w(4), sc = w(5), rk = w(6), j = i => sj + .02 + i * .22, ter = t > sy - .06;
  const q = easeIO(seg(t, sy - .2, sy + .1));
  let s = langit();
  if (!ter) s += [[150, 850, 110], [930, 860, 120], [380, 930, 90], [700, 930, 100]].map(([x, y, z], i) => G(x, y + Math.sin(t * 7 + i * 2) * 20, 1, T(0, z * .36, '?', z * 1.8, i % 2 ? BIRU : DARAH, `stroke="#fff" stroke-width="22" paint-order="stroke" stroke-linejoin="round"`), Math.sin(t * 6 + i) * 16)).join('');
  s += ['S', 'J', 'K', 'P'].map((h, i) => { const X = lerp(174 + i * 244, 261 + i * 186, q); return jubin(X, lerp(590, 480, q) - 50 * punch(t, j(i) + .06, 1, 9) + Math.sin(t * 8 + i) * 6, lerp(.98, .74, q), seg(t, j(i) - .04, j(i) + .12), h, Math.sin(t * 5 + i * 1.4) * 3) + burst(X, 590, t, j(i) + .06, YEL, 170, 16); }).join('');
  if (ter) {
    s += t < sc - .05 ? bual(660, 760, pop(t, sy - .05, .2) * (1 + .05 * punch(t, tr)), ['SAYA', 'TERANGKAN!'], 400, 900, BIRU, 88) : jamD(700, 850, .8 * pop(t, sc - .05, .2) * (1 + .06 * punch(t, rk)), t * 520) + burst(700, 850, t, sc, YEL, 260, 20);
    s += confetti(t, rk, 50, 600, 800);
  }
  const a = ter ? tunjuk(t) : pegang, k = shake(t, j(0) + .06, 14) + shake(t, j(3) + .06, 18);
  s += abg({ x: lerp(270, 235, q), y: 1366 + (ter ? hop(t, 11, 20) : k), s: lerp(.8, .95, q), expr: ter ? 'grin' : 'surprised', look: [.5, -.8], ...a, ...(ter ? {} : { tilt: goyang(t) }) });
  s += kak({ x: lerp(810, 965, q), y: 1366 + (ter ? 0 : k), s: lerp(.8, .5, q), flip: true, expr: t > rk ? 'grin' : 'surprised', look: [.5, -.8], ...(t > rk ? cheer(t, 13) : { ...pegang, tilt: goyang(t + 1) }) });
  return s + (ter ? cop(540, 1232, t, sc, 'SECARA RINGKAS!', GREEN, 86, -3) : '');
}
function s2(t, w) {                          // maksud SJKP, skim kerajaan untuk rumah pertama
  const sj = w(0), sk = [w(2), w(3), w(4), w(5)], kj = w(6), kr = w(7), bt = w(9), rp = w(12), pt = w(13);
  let s = langit();
  if (t < kj - .06) {
    const q = easeIO(seg(t, sk[0] - .3, sk[0]));
    s += perisai(540, lerp(760, 575, q), lerp(1.45, .82, q) * pop(t + .3, 0, .2) * (1 + .1 * punch(t, sj)), Math.sin(t * 5) * 3) + burst(540, 760, t, sj, YEL, 380, 24);
    s += [['S', 'KIM'], ['J', 'AMINAN'], ['K', 'REDIT'], ['P', 'ERUMAHAN']].map(([a, b], i) => G(540, 850 + i * 122, pop(t, sk[i] - .05, .2) * (1 + .05 * punch(t, sk[i])), kotak(610, 112, '#fff', INK, 26, 11) + `<rect x="-292" y="-43" width="96" height="86" rx="18" fill="${GREEN}" stroke="${INK}" stroke-width="7"/>${T(-244, 27, a, 76, '#fff')}<text x="-172" y="25" font-size="70" font-weight="700" fill="${INK}" font-family="${FONT}">${b}</text>`)).join('');
  } else {
    const q = easeIO(seg(t, bt - .1, bt + .25));
    s += rumahS(620, 1184, 1.02, pop(t, bt, .24) * (1 + .06 * punch(t, pt))) + burst(620, 950, t, rp, YEL, 330, 22);
    s += perisai(lerp(540, 300, q), lerp(830, 880, q), lerp(1.4, .78, q) * pop(t, kj - .06, .2) * (1 + .08 * punch(t, kr)), Math.sin(t * 5) * 3);
    s += t < bt - .05 ? cop(540, 480, t, kj, 'SKIM KERAJAAN!', BIRU, 92, -3) : cop(540, 490, t, rp, 'RUMAH PERTAMA!', DARAH, 90, -3) + confetti(t, pt, 50, 620, 780);
  }
  return s + pasang(t, .6, 'grin', 'grin', t > kj ? cheer(t, 13) : tunjuk(t), t > kj ? cheer(t + .1, 13) : tunjuk(t, .2), hop(t, 11, 20), hop(t + .15, 11, 20), 125, 955);
}
function s3(t, w) {                          // duit dari bank, kerajaan jamin
  const dt = w(2), bk = w(5), kj = w(7), jm = w(9), yk = w(13), ll = w(15);
  let s = langit() + `<g transform="translate(800,1184) scale(${f(.92 * (1 + .06 * punch(t, bk)) * 100) / 100})">${bank}</g>` + burst(800, 980, t, bk, YEL, 280, 20);
  if (t > dt - .05 && t < kj) for (let i = 0; i < 6; i++) { const q = ((t - dt) * 1.1 + i / 6) % 1; if ((t - dt) * 1.1 > i / 6 * .7) s += bill(lerp(720, 240, q), lerp(980, 1000, q) - Math.sin(q * Math.PI) * 330, 160, -18 + q * 40, t * 22 + i); }
  if (t < dt - .05) s += cop(540, 520, t, .02, 'SENANG JE!', GREEN, 120, -4);
  else if (t < kj - .05) s += G(540, 500, pop(t, dt, .2) * (1 + .06 * punch(t, bk)), kotak(840, 170, '#fff', INK, 34, 12) + T(0, 32, 'DUIT DARI BANK', 90, BIRU), -2);
  else {
    s += perisai(455, 815, 1.12 * pop(t, kj, .22) * (1 + .1 * punch(t, jm)), Math.sin(t * 4) * 2) + burst(455, 790, t, jm, '#fff', 320, 22) + burst(455, 790, t, kj, YEL, 300, 20);
    s += t < yk - .1 ? G(540, 470, pop(t, kj, .2) * (1 + .06 * punch(t, jm)), kotak(900, 170, '#fff', INK, 34, 12) + T(0, 30, 'KERAJAAN JAMIN', 90, GREEN), -2) : cop(540, 470, t, yk, 'BANK LAGI YAKIN!', GREEN, 84, -3) + confetti(t, ll, 44, 700, 760);
  }
  const on = t > yk;
  return s + abg({ x: 180, y: 1366 + hop(t, 11, on ? 28 : 12), s: .7, expr: 'grin', look: [.8, -.4], ...(on ? cheer(t, 13) : tunjuk(t)) }) + pegawaiB({ x: 830, y: 1366 + hop(t + .1, 11, on ? 20 : 8), s: .62, flip: true, expr: on ? 'grin' : 'confident', look: [.8, -.4], ...(on ? cheer(t + .1, 13) : { front: [112, -84 + Math.sin(t * 9) * 12, -1] }) });
}
const pegawaiB = o => man({ shirt: '#2F3A52', pants: '#2F3A52', tie: RED, ...o }).svg;
const kalk = t => `<rect x="-150" y="-190" width="300" height="370" rx="30" fill="#3B4252" stroke="${INK}" stroke-width="13"/><rect x="-118" y="-160" width="236" height="78" rx="12" fill="#CFEBC0" stroke="${INK}" stroke-width="8"/>` + T(0, -101, 'RM ?', 58, INK) + Array.from({ length: 12 }, (_, i) => `<rect x="${-118 + (i % 4) * 62}" y="${-58 + Math.floor(i / 4) * 74}" width="50" height="58" rx="10" fill="${i === 11 ? JINGGA : Math.floor(t * 9) % 11 === i ? YEL : '#fff'}" stroke="${INK}" stroke-width="6"/>`).join('');
function s4(t, w) {                          // loan sampai 120% = 100% rumah + 20% kos lain
  const kl = w(0), ln = w(2), sr = w(5), dp = w(7), pr = w(8), r1 = w(9), rh = w(11), d2 = w(12), ks = w(16), pecah = t > r1 - .06;
  let s = langit();
  const x = pecah ? lerp(540, 800, easeIO(seg(t, r1 - .1, r1 + .2))) : 540, k = .86;
  s += `<g transform="translate(${f(x)},1184)">${[0, 1, 2, 3, 4].map(i => { const p = dropP(t, ln + i * .13, .16); return p < 0 ? '' : `<g transform="translate(0,${f(-lerp(800, 0, p))}) scale(${k})">${bungkah(0, -i * 86, false)}</g>`; }).join('')}</g>`;
  const q = dropP(t, dp - .16, .16);
  if (q >= 0) s += `<g transform="translate(${f(x)},${f(1184 - lerp(800, 0, q))}) scale(${f(k * (1 + .08 * punch(t, d2)) * 1000) / 1000})">${bungkah(0, -430, true, '+20%')}</g>` + burst(540, 780, t, dp, YEL, 280, 22);
  if (!pecah) s += t < ln - .05 ? cop(540, 620, t, kl, 'KELEBIHAN DIA?', BIRU, 92, -3) : banner(540, 480, pop(t, ln - .05, .2) * (1 + .09 * punch(t, pr)), 'LOAN SAMPAI', `${Math.round(t < sr ? 100 * easeOut(seg(t, ln, sr)) : 100 + 20 * easeOut(seg(t, w(6), dp)))}%*`, DARAH) + burst(540, 480, t, pr, YEL, 440, 24) + confetti(t, dp, 50, 540, 760);
  else {
    s += kadHarga(540, 448, pop(t, r1 - .05, .2) * (1 + .05 * punch(t, rh)), 'Harga rumah', '100%', MERAH, 900);
    if (t > d2 - .06) s += kadHarga(540, 630, pop(t, d2 - .04, .2) * (1 + .06 * punch(t, ks)), '+ Kos lain', 'sampai 20%', GREEN, 900) + burst(540, 630, t, ks, YEL, 440, 20);
    s += rumahS(370, 1184, .72, pop(t, r1, .22) * (1 + .05 * punch(t, rh)));
  }
  const wow = t > pr && !pecah, g = o => wow ? { ...pegang, tilt: goyang(t + o) } : tunjuk(t, o);
  return s + pasang(t, .55, wow ? 'surprised' : 'grin', wow ? 'surprised' : 'grin', g(0), g(.2), wow ? shake(t, pr, 18) : hop(t, 11, 14), wow ? shake(t, pr, 18) : hop(t + .15, 11, 14), 115, 1000 - (pecah ? 0 : 60));
}
function s5(t, w) {                          // lebihan untuk apa
  const ap = w(1), a = w(2), b = w(3), c = w(5), d = w(9), ok = w(11), ms = w(12), v = i => 1 + .05 * punch(t, ok + i * .06);
  let s = langit();
  if (t < a - .06) return s + timbun(540, 9, 0, 0, 0, 1.05) + cop(540, 500, t, ap - .1, 'KOS APA?', DARAH, 130, -4) + pasang(t, .62, 'confident', 'surprised', tunjuk(t), tunjuk(t, .3), hop(t, 11, 14), hop(t + .1, 11, 14));
  s += kadKos(290, 515, pop(t, a - .05, .2) * v(0), 'GUAMAN', ikonB.guaman, pop(t, ok, .2), -3) + kadKos(790, 515, pop(t, b - .05, .2) * v(1), 'PENILAIAN', ikonB.nilai, pop(t, ok + .07, .2), 3) + kadKos(290, 850, pop(t, c - .05, .2) * v(2), 'UBAH SUAI', ikonB.reno, pop(t, ok + .14, .2), 2) + kadKos(790, 850, pop(t, d - .05, .2) * v(3), 'PERABOT', ikonB.sofa, pop(t, ok + .21, .2), -2);
  s += burst(290, 515, t, a, YEL, 240, 18) + burst(790, 515, t, b, YEL, 240, 18) + burst(290, 850, t, c, YEL, 240, 18) + burst(790, 850, t, d, YEL, 240, 18);
  const on = t > ok;
  return s + pasang(t, .5, 'grin', t > d ? 'grin' : 'surprised', on ? cheer(t, 13) : tunjuk(t), on ? cheer(t + .1, 13) : tunjuk(t, .3), hop(t, 11, on ? 26 : 12), hop(t + .15, 11, on ? 26 : 12), 120, 960) + (on ? cop(540, 1222, t, ok, 'BOLEH MASUK!*', GREEN, 78, -3) + confetti(t, ms, 50, 540, 760) : '');
}
const riderGig = (x, y, p, t, ok) => G(x, y + hop(t, 13, ok ? 26 : 9), p, G(-150, -290, 1, kotak(190, 190, GREEN, INK, 20, 11) + T(0, 24, 'GIG', 70, '#fff')) +
  man({ x: 0, y: -34, s: .84, shirt: GREEN, pants: '#4A5A6A', expr: 'grin', look: [.4, -.5], ...cheer(t, 13) }).svg + motor(0, 0, 1.12));
function s6(t, w) {                          // siapa boleh mohon
  const b4 = w(3), m4 = w(6), kg = w(9), bg = w(10), ks = w(11), sd = w(12), gk = w(14), gg = w(15), sm = w(16), ly = w(17), as = w(19), rp = w(21), pt = w(22);
  let s = langit();
  if (t < b4 - .06) return s + cop(540, 540, t, w(1), 'BOLEH MOHON?', BIRU, 108, -3) + G(540, 900, pop(t, .02, .2) * (1 + .05 * Math.sin(t * 12)), T(0, 120, '?', 420, YEL, `stroke="${INK}" stroke-width="34" paint-order="stroke" stroke-linejoin="round"`), Math.sin(t * 9) * 7) + pasang(t, .7, 'surprised', 'surprised', tunjuk(t), tunjuk(t, .3), hop(t, 11, 14), hop(t + .1, 11, 14), 170, 910);
  if (t < kg - .06) return s + kad(290, 620, 1.05 * pop(t, b4 - .05, .2) * (1 + .06 * punch(t, w(5))), 'B40', '', BIRU, -5) + kad(790, 620, 1.05 * pop(t, m4 - .05, .2) * (1 + .06 * punch(t, w(8))), 'M40', '', UNGU, 5) + burst(290, 620, t, b4, YEL, 260, 20) + burst(790, 620, t, m4, YEL, 260, 20) + pasang(t, .92, 'grin', 'grin', t > b4 ? cheer(t, 13) : tunjuk(t), t > m4 ? cheer(t + .1, 13) : tunjuk(t, .3), hop(t, 12, 26), t > m4 ? hop(t + .1, 12, 26) : 0, 290, 790);
  if (t < as - .06) {
    const ok = t > sm - .05, br = (y, t0, t1, txt) => baris(540, y, .94 * pop(t, t0 - .05, .2) * (1 + .05 * punch(t, t1) + .05 * punch(t, ly)), txt, true, INK);
    s += br(436, bg, bg, 'KERJA BERGAJI') + br(565, ks, sd, 'BERNIAGA SENDIRI') + br(694, gk, gg, 'BEKERJA GIG');
    s += pejabatKerja(175, 1184, .68 * pop(t, kg, .2)) + pegawaiB({ x: 175, y: 1366 + hop(t, 12, 20), s: .68, expr: 'grin', look: [.3, -.6], ...cheer(t, 13) });
    s += riderGig(892, 1366, .68 * pop(t, gk - .05, .22), t, ok) + (ok ? confetti(t, ly, 54, 540, 760) : '');
    const p = pop(t, ks - .05, .22);
    return s + G(535, 1366, p, `<g transform="scale(.6)">${[-290, 290].map(k => `<path d="M${k},0 V-640" stroke="${INK}" stroke-width="26"/><path d="M${k},0 V-640" stroke="#C9C1B4" stroke-width="12"/>`).join('')}${kak({ x: 0, y: -10, s: .98, expr: 'grin', look: [0, -.4], ...cheer(t, 13) })}<rect x="-300" y="-176" width="600" height="180" fill="#B57B4B" stroke="${INK}" stroke-width="11"/><rect x="-330" y="-212" width="660" height="42" rx="10" fill="#E8C88C" stroke="${INK}" stroke-width="11"/>${T(0, -62, 'SEDAP!', 92, YEL, `stroke="${INK}" stroke-width="16" paint-order="stroke" stroke-linejoin="round"`)}${Array.from({ length: 8 }, (_, i) => { const a = 740 / 8, x = -370 + i * a; return `<path d="M${f(x * .8)},-760 H${f((x + a) * .8)} L${f(x + a)},-630 a${f(a / 2)},${f(a / 2)} 0 0 1 ${f(-a)},0 Z" fill="${i % 2 ? '#fff' : MERAH}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`; }).join('')}</g>`);
  }
  s += rumahS(540, 1184, 1.02, pop(t, as, .22) * (1 + .06 * punch(t, pt))) + burst(540, 960, t, rp, YEL, 330, 22) + cop(540, 500, t, rp, 'RUMAH PERTAMA!', DARAH, 92, -3) + keySvg(560, 1270 + Math.sin(t * 8) * 10, 1.6 * pop(t, pt, .2), -10) + confetti(t, pt, 54, 540, 760);
  return s + pasang(t, .68, 'grin', 'grin', cheer(t, 13), cheer(t + .1, 13), hop(t, 12, 26), hop(t + .1, 12, 26), 150, 930);
}
function s7(t, w) {                          // rumah pusaka: semak dengan bank
  const pk = w(2), ps = w(3), sm = w(4), bk = w(6), tk = w(8), pb = w(13), pt = w(15);
  let s = langit();
  if (t < sm - .06) s += rumahKg(540, 1184, 1.2 * pop(t, .02, .2) * (1 + .06 * punch(t, ps))) + cop(540, 480, t, pk, 'RUMAH PUSAKA?', '#8A3B2E', 92, -3) + burst(540, 900, t, ps, YEL, 340, 22);
  else if (t < tk - .06) s += rumahKg(290, 1184, .78) + `<g transform="translate(790,1184) scale(${f(.82 * pop(t, sm, .2) * (1 + .06 * punch(t, bk)) * 1000) / 1000})">${bank}</g>` + kanta(560 + Math.sin(t * 6) * 60, 850 + Math.cos(t * 6) * 26, 1.2 * pop(t, sm, .2), -6) + cop(540, 480, t, sm, 'SEMAK DULU!', BIRU, 112, -3) + burst(790, 950, t, bk, YEL, 260, 20);
  else s += rumahKg(540, 1184, 1.02) + G(540, 560, pop(t, tk, .2) * (1 + .07 * punch(t, pt)), kotak(880, 300, '#fff', DARAH, 36, 15) + T(0, -34, 'MASIH DIKIRA', 74, INK) + T(0, 84, 'RUMAH PERTAMA?', 96, DARAH), -3) + burst(540, 560, t, pb, YEL, 450, 22);
  const g = o => t < sm ? tunjuk(t, o) : t < tk ? tunjuk(t, o) : { ...pegang, tilt: goyang(t + o) };
  return s + pasang(t, .64, t < sm ? 'grin' : 'surprised', t > tk ? 'sad' : 'surprised', g(0), g(.1), shake(t, tk, 16) + (t < sm ? hop(t, 11, 16) : 0), shake(t, tk, 16), 135, 945);
}
function s8(t, w) {                          // loan lebih, ansuran lebih
  const ig = w(1), ln = w(2), lb = w(3), an = w(4), l2 = w(6), am = w(7), mp = w(9), bn = w(10), nf = w(12);
  let s = langit();
  if (t < ln - .05) return s + amaran(540, 760, pop(t, .02, .2) * (1.3 + .1 * punch(t, ig)), Math.sin(t * 18) * 3) + pasang(t, .66, 'surprised', 'surprised', pegang, pegang, 0, 0, 160, 920);
  if (t < am - .06) {
    s += tiangBayar(320, 440, BIRU, 'BIASA', 'LOAN 100%', easeOut(seg(t, ln - .05, ln + .25))) + tiangBayar(760, 528, DARAH, '+20%', 'LOAN 120%', easeOut(seg(t, lb - .05, l2)) * (1 + .03 * punch(t, l2)));
    s += cop(540, 480, t, an, 'ANSURAN NAIK!', DARAH, 98, -3) + burst(760, 700, t, l2, YEL, 260, 20);
    return s + pasang(t, .5, 'surprised', 'surprised', t > l2 ? pegang : tunjuk(t), t > l2 ? pegang : tunjuk(t, .2), shake(t, l2, 16), shake(t, l2, 16), 95, 985);
  }
  s += baris(540, 480, pop(t, am, .2) * (1 + .06 * punch(t, mp)), 'IKUT MAMPU', true, GREEN) + baris(540, 640, pop(t, bn, .2) * (1 + .06 * punch(t, nf)), 'IKUT NAFSU', false, DARAH) + burst(540, 480, t, mp, YEL, 440, 20) + burst(540, 640, t, nf, DARAH, 440, 20);
  s += rumahS(540, 1184, .9, 1);
  return s + pasang(t, .7, 'grin', t > bn ? 'grin' : 'confident', t > mp ? cheer(t, 13) : tunjuk(t), tunjuk(t, .2), hop(t, 11, 20), hop(t + .1, 11, 14), 165, 915);
}
function s9(t, w) {                          // soalan komen
  const rb = w(4), us = w(7), pr = w(11), km = w(12), pul = h => 1 + .12 * punch(t, h, 1, 6) + .025 * Math.sin(t * 10 + h);
  let s = langit();
  if (t < w(6) - .06) return s + G(540, 590, pop(t, .02, .2) * (1 + .08 * punch(t, rb)), kotak(860, 330, GREEN, INK, 46, 15) + T(0, 40, 'LEBIHAN 20%', 122, '#fff') + T(0, 118, 'NAK BUAT APA?', 60, YEL), -3) + burst(540, 640, t, rb, YEL, 440, 24) + pasang(t, .84, 'grin', 'grin', cheer(t, 13), cheer(t + .1, 13), hop(t, 12, 20), hop(t + .1, 12, 20), 280, 800);
  const pil = (x, p, n, txt, ik, col, rot) => G(x, 625, p * .95, kotak(440, 400, '#fff', INK, 40, 13) + `<g transform="translate(0,-30) scale(1.35)">${ik}</g>` + T(0, 162, txt, 66, col), rot) + nombor(x - 160, 455, p * .6, n, col);
  s += pil(290, pop(t, us - .06, .2) * pul(us), '1', 'UBAH SUAI', ikonB.reno, MERAH, -4) + pil(790, pop(t, pr - .06, .2) * pul(pr), '2', 'PERABOT', ikonB.sofa, BIRU, 4) + burst(290, 570, t, us, YEL, 280, 20) + burst(790, 570, t, pr, YEL, 280, 20);
  const wv = Math.sin(t * 14) * 24, g = k => ({ front: [90, -150 + wv * k, -1], back: [-90, -150 - wv * k, 1], tilt: Math.sin(t * 9) * 5 * k });
  s += abg({ x: 200, y: 1340 + hop(t, 11, 32), s: .74, expr: 'grin', look: [.3, -.4], ...g(1) }) + kak({ x: 880, y: 1340 + (t > pr ? hop(t + .1, 11, 32) : 0), s: .74, expr: 'grin', look: [-.3, -.4], ...g(-1) });
  return s + (t > km ? G(540, 1040, 1.35 * pop(t, km, .2) * (1 + .05 * Math.sin(t * 14)), `<path d="M-150,-62 q0,-30 30,-30 H120 q30,0 30,30 V30 q0,30 -30,30 H-20 L-62,104 L-68,60 H-120 q-30,0 -30,-30 Z" fill="${GREEN}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>${T(0, 10, 'KOMEN!', 66, '#fff')}`) + burst(540, 1040, t, km, YEL, 240, 20) + confetti(t, km, 54, 540, 800) : '');
}
function s10(t, w) {                          // CTA: klik nombor di bio, jangan lupa follow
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
  [[-1, () => two('APA ITU', 'SJKP?', DARAH)], [3, () => two('SAYA TERANGKAN', 'SECARA RINGKAS', GREEN)]],
  [[-1, () => two('MAKSUD', 'SJKP', GREEN)], [6, () => two('SKIM KERAJAAN', 'BANTU BELI RUMAH', BIRU)]],
  [[-1, () => two('MACAM MANA', 'SJKP JALAN?', BIRU)], [6, () => two('LOAN ANDA', 'DIJAMIN!', GREEN)]],
  [[-1, () => two('KELEBIHAN', 'SJKP', GREEN)], [9, () => two('100% + 20%', 'JADI 120%!', GREEN)]],
  [[-1, () => two('LEBIHAN TU', 'UNTUK APA?', DARAH)], [2, () => two('BOLEH GUNA', 'UNTUK KOS INI', GREEN)]],
  [[-1, () => two('SIAPA', 'BOLEH MOHON?', BIRU)], [16, () => two('SEMUA', 'LAYAK MOHON!', GREEN)], [19, () => two('SYARAT PENTING', 'RUMAH PERTAMA', DARAH)]],
  [[-1, () => two('DAH ADA', 'RUMAH PUSAKA?', DARAH)], [4, () => two('SEMAK', 'DENGAN BANK!', BIRU)]],
  [[-1, () => two('TAPI', 'INGAT!', DARAH)], [2, () => two('LOAN LEBIH', 'BAYAR LEBIH', DARAH)], [7, () => two('AMBIL', 'IKUT MAMPU', GREEN)]],
  [[-1, () => two('KALAU ANDA', 'NAK BUAT APA?', BIRU)], [6, () => two('PILIH SATU', '1 KE 2?', INK)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, 'Apa itu'], [2, '<b>SJKP?</b>'], [3, 'Saya <b>terangkan</b>'], [5, '<b>SECARA RINGKAS!</b>']],
  [[0, '<b>SJKP</b> tu'], [2, '<b>Skim Jaminan</b>'], [4, '<b>Kredit Perumahan!</b>'], [6, 'Skim <b>KERAJAAN</b>'], [8, 'untuk bantu'], [10, 'orang beli'], [12, '<b>RUMAH PERTAMA!</b>']],
  [[0, '<b>Senang je!</b>'], [2, 'Duit datang'], [4, 'dari <b>BANK</b>'], [6, 'tapi <b>KERAJAAN</b>'], [8, 'yang <b>JAMIN!</b>'], [10, 'Bank pun'], [12, 'lagi <b>YAKIN</b>'], [14, 'nak luluskan'], [16, '<b>loan anda!</b>']],
  [[0, '<b>Kelebihan</b> dia?'], [2, 'Loan boleh sampai'], [5, '<b>120%!</b>'], [9, '<b>100%</b> untuk rumah'], [12, '<b>20%</b> lagi'], [15, 'untuk <b>kos lain!</b>']],
  [[0, '<b>Kos apa?</b>'], [2, '<b>Guaman</b>'], [3, '<b>Penilaian</b> rumah'], [5, '<b>Ubah suai</b>'], [7, 'sampai beli'], [9, '<b>PERABOT</b> pun'], [11, '<b>BOLEH MASUK!</b>']],
  [[0, 'Siapa <b>boleh mohon?</b>'], [3, '<b>B40</b>'], [6, '<b>M40!</b>'], [9, 'Kerja <b>BERGAJI</b>'], [11, '<b>BERNIAGA</b> sendiri'], [13, 'atau bekerja <b>GIG</b>'], [16, 'semua <b>LAYAK MOHON!</b>'], [19, 'Asalkan ini'], [21, '<b>RUMAH PERTAMA</b>'], [23, 'anda!']],
  [[0, 'Dah ada'], [2, '<b>rumah pusaka?</b>'], [4, '<b>SEMAK</b> dengan'], [6, '<b>bank</b> dulu!'], [8, 'Takut anda'], [10, 'dah <b>tak dikira</b>'], [13, 'pembeli'], [14, '<b>rumah pertama!</b>']],
  [[0, 'Dan <b>INGAT!</b>'], [2, 'Loan <b>lebih</b>'], [4, 'ansuran pun'], [6, '<b>LEBIH!</b>'], [7, 'Ambil ikut'], [9, '<b>MAMPU</b>'], [10, 'bukan ikut'], [12, '<b>NAFSU!</b>']],
  [[0, 'Kalau anda'], [2, 'dapat <b>lebihan</b>'], [4, '<b>loan</b> tu'], [6, 'nak <b>UBAH SUAI</b>'], [9, 'ke beli'], [11, '<b>PERABOT?</b>'], [12, '<b>KOMEN</b> sekarang!']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const MAD = '*SJKP MADANI sahaja, untuk rumah mampu milik.';
const DISC = ['Maklumat umum sahaja, bukan nasihat kewangan.', 'Maklumat umum sahaja, bukan nasihat kewangan.', 'Jaminan tidak bermaksud loan automatik lulus.<br>Bank tetap nilai kemampuan anda.',
  MAD + '<br>Tertakluk had skim dan kelulusan bank.', '*Termasuk takaful (MRTT). Ikut kos sebenar dan kelulusan bank.<br>Bukan wang tunai percuma.', 'Warganegara, 18 tahun ke atas, untuk didiami sendiri.<br>Tertakluk syarat skim dan bank.',
  'Takrif rumah pertama ikut semakan SJKP dan bank.', 'Perbandingan pada kadar dan tempoh yang sama.<br>Ansuran sebenar ikut bank.', 'Lebihan ikut kos sebenar dan kelulusan bank.', 'Maklumat umum sahaja. Kelulusan loan ikut bank.'];
const HITS = [[0, 2, 3, 6], [0, 2, 5, 7, 12], [0, 5, 7, 9, 13, 15], [0, 2, 7, 9, 12, 16], [1, 2, 3, 5, 9, 11], [1, 5, 8, 10, 12, 15, 17, 21], [3, 4, 6, 11, 15], [1, 3, 6, 9, 12], [3, 7, 11, 12], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
const WORDS = [7, 14, 18, 18, 13, 24, 16, 13, 14, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
