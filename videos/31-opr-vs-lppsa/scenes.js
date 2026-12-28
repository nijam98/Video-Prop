// OPR lawan LPPSA. Watak abg + kak, latar langit dan CTA (s10) sama dengan video 29.
// w(i) = saat perkataan ke-i dalam babak itu. Fakta dan kiraan dalam README.md.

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

/* ---------- alat video 23 ---------- */
const pegawai = o => man({ shirt: '#2F3A52', pants: '#2F3A52', tie: RED, ...o }).svg;   // pegawai umum, tanpa logo rasmi
const ikonB = {
  tabung: `<path d="M-52,-44 q-22,14 -22,40 V52 q0,22 22,22 H52 q22,0 22,-22 V-4 q0,-26 -22,-40 Z" fill="#D8F0FF" stroke="${INK}" stroke-width="10"/><path d="M-66,16 H66 V50 q0,16 -16,16 H-50 q-16,0 -16,-16 Z" fill="${YEL}"/>${[[-34, 6], [4, 0], [38, 8], [-14, 30], [26, 34], [-42, 40]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="19" fill="${YEL}" stroke="${INK}" stroke-width="6"/>`).join('')}<rect x="-60" y="-72" width="120" height="30" rx="10" fill="${BIRU}" stroke="${INK}" stroke-width="9"/>`,
  tanah: `<g transform="translate(0,44) scale(.5)"><path d="M-150,40 Q0,-6 150,40 Z" fill="#7CC56B" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>${papanJual}</g>`,
  hadiah: `<rect x="-66" y="-14" width="132" height="86" rx="8" fill="${DARAH}" stroke="${INK}" stroke-width="10"/><rect x="-80" y="-44" width="160" height="36" rx="8" fill="${MERAH}" stroke="${INK}" stroke-width="10"/><path d="M0,-42 V70" stroke="${YEL}" stroke-width="22"/><path d="M0,-46 q-54,4 -50,-30 q22,-22 50,30 q28,-52 50,-30 q4,34 -50,30 Z" fill="${YEL}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`,
  duit: `<g transform="translate(0,8)">${[34, 6, -22].map(y => `<rect x="-86" y="${y}" width="172" height="40" rx="7" fill="#8FD19E" stroke="${INK}" stroke-width="9"/>`).join('')}<ellipse cx="0" cy="-44" rx="0" ry="0"/><rect x="-26" y="-24" width="52" height="98" fill="#FFF6E3" stroke="${INK}" stroke-width="7"/>${T(0, 40, 'RM', 34, INK)}</g>`,
  bank: `<g transform="translate(0,72) scale(.34)">${bank}</g>`,
};
const kadKos = (x, y, p, txt, ikon, tk, rot, z = 56) => G(x, y, p, kotak(430, 300, '#fff', INK, 36, 12) + `<g transform="translate(0,-36) scale(1.15)">${ikon}</g>` + T(0, 122, txt, z, INK), rot) + betul(x + 178 * p, y - 128 * p, tk, 46);
const tanahDepan = () => `<rect x="-200" y="1180" width="1480" height="420" fill="#A9D67F"/><path d="M-200,1180 H1280" stroke="${INK}" stroke-width="7"/>`;
const hujanDuit = (t, n = 16) => { let s = ''; for (let i = 0; i < n; i++) { const q = (t * (.42 + rnd(i) * .25) + rnd(i + 30)) % 1; s += bill(60 + rnd(i + 7) * 960, lerp(-80, 1330, q), 150, Math.sin(t * 5 + i) * 38, t * 8 + i); } return s; };
const pasang = (t, s, eL, eR, gL, gR, hL = 0, hR = 0, xL = 145, xR = 935) => abg({ x: xL, y: 1366 + hL, s, expr: eL, look: [.7, -.6], ...gL }) + kak({ x: xR, y: 1366 + hR, s, flip: true, expr: eR, look: [.7, -.6], ...gR });
const soal = (t, arr) => arr.map(([x, y, z], i) => G(x, y + Math.sin(t * 7 + i * 2) * 20, 1, T(0, z * .36, '?', z * 1.8, i % 2 ? BIRU : DARAH, `stroke="#fff" stroke-width="22" paint-order="stroke" stroke-linejoin="round"`), Math.sin(t * 6 + i) * 16)).join('');

/* ---------- alat video 24 ---------- */
// Tiang kadar: tapak di (x, 1184), v = kadar %, 52px setiap 1%
const PX = 52;
const tiangK = (x, v, col, lab, p = 1, w = 230, atas = 0) => { const h = Math.max(60, v * PX); return p <= 0 ? '' : `<g transform="translate(${x},1184) scale(1,${f(p * 100) / 100})"><rect x="${-w / 2}" y="${f(-h)}" width="${w}" height="${f(h)}" rx="18" fill="${col}" stroke="${INK}" stroke-width="13"/><rect x="${-w / 2 + 20}" y="${f(-h + 20)}" width="26" height="${f(h - 40)}" rx="13" fill="#fff" opacity=".28"/>${T(0, -26, lab, Math.min(44, (w - 24) / lab.length / .64), '#fff')}${T(8, -h + 86, atas || Math.round(v) + '%', 74, '#fff')}</g>`; };
const papan = (x, y, p, txt, col, sz, rot = 0) => G(x, y, p, kotak(txt.length * sz * .64 + 80, sz * 1.7, col, INK, 28, 12) + T(0, sz * .36, txt, sz, '#fff'), rot);
// Akad jual beli; r1, r2 = 0..1 baris muncul, c = 0..1 cap JELAS
const akad = (x, y, p, rot, r1, r2, c) => { const br = (Y, q, txt) => G(0, Y, q, `<rect x="-232" y="-52" width="464" height="104" rx="20" fill="#E7F8EE" stroke="${INK}" stroke-width="8"/><circle cx="-178" r="34" fill="#2EB872" stroke="${INK}" stroke-width="7"/><path d="M-194,2 L-182,15 L-161,-13" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="-128" y="19" font-size="52" font-weight="700" fill="${INK}" font-family="${FONT}">${txt}</text>`);
  return G(x, y, p, `<rect x="-266" y="-300" width="556" height="624" rx="22" fill="#000" opacity=".15"/>` + kotak(550, 620, '#FFFDF6', INK, 22, 13) + `<rect x="-275" y="-310" width="550" height="150" rx="22" fill="${GREEN}" stroke="${INK}" stroke-width="13"/>` + T(0, -242, 'AKAD', 66, '#fff') + T(0, -182, 'JUAL BELI', 58, YEL) + br(-80, r1, 'Harga jual') + br(44, r2, 'Untung bank') +
    `<path d="M-206,226 q24,-60 44,0 q16,34 36,-18 q22,-34 40,14" stroke="${BLUE}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-216,262 H-50" stroke="${INK}" stroke-width="7"/>` + (c > 0 ? G(130, 200, c, `<circle r="96" fill="#fff" fill-opacity=".7" stroke="${GREEN}" stroke-width="13"/><circle r="76" fill="none" stroke="${GREEN}" stroke-width="6"/>${T(0, 17, 'JELAS', 50, GREEN)}`, -14) : ''), rot); };
const ikonS = {
  riba: `<circle r="66" fill="${YEL}" stroke="${INK}" stroke-width="11"/>${T(0, 32, '%', 90, INK)}`,
  gharar: `<rect x="-62" y="-52" width="124" height="112" rx="12" fill="${UNGU}" stroke="${INK}" stroke-width="11"/><path d="M-62,-20 H62" stroke="${INK}" stroke-width="8"/>${T(0, 48, '?', 80, '#fff')}`,
  maisir: `<g transform="rotate(-12)"><rect x="-60" y="-60" width="120" height="120" rx="24" fill="#fff" stroke="${INK}" stroke-width="11"/>${[[-28, -28], [28, -28], [0, 0], [-28, 28], [28, 28]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="12" fill="${DARAH}"/>`).join('')}</g>`,
};
// Rumah beroda (loan tanpa brek)
const rumahRoda = (s, t) => `<g transform="translate(0,${f(-54 + Math.sin(t * 38) * 5)})">${house(0, 0, s, '#E8503E')}<rect x="-190" y="-14" width="380" height="34" rx="12" fill="#9AA6B5" stroke="${INK}" stroke-width="11"/></g>` + [-120, 120].map(x => `<g transform="translate(${x},-34) rotate(${f(t * 900 % 360)})"><circle r="46" fill="${INK}"/><circle r="25" fill="#D9DEE6"/><path d="M-22,0 H22 M0,-22 V22" stroke="${INK}" stroke-width="8"/></g>`).join('');
const samaBeza = (x, y, p, beza) => G(x, y, p, `<circle r="74" fill="${beza ? DARAH : GREEN}" stroke="${INK}" stroke-width="13"/><path d="M-32,-15 H32 M-32,17 H32${beza ? ' M24,-44 L-24,46' : ''}" stroke="#fff" stroke-width="15" stroke-linecap="round"/>`);
const pilihan = (x, y, p, n, txt, ik, col, rot, z) => G(x, y, p * .95, kotak(450, 400, '#fff', INK, 40, 13) + `<g transform="translate(0,-34) scale(1.35)">${ik}</g>` + T(0, 162, txt, z, col), rot) + (n ? nombor(x - 160, y - 170, p * .6, n, col) : '');
const ikonAkad = `<rect x="-58" y="-76" width="116" height="150" rx="12" fill="#FFFDF6" stroke="${INK}" stroke-width="10"/><rect x="-58" y="-76" width="116" height="42" rx="12" fill="${GREEN}" stroke="${INK}" stroke-width="10"/><path d="M-34,-10 H34 M-34,14 H34" stroke="#C9C1B4" stroke-width="10" stroke-linecap="round"/><path d="M-30,46 L-10,62 L30,28" stroke="${GREEN}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

/* ---------- alat video 25 ---------- */
const lari = (t, sp = 18) => ({ front: [110, -40 + Math.sin(t * sp) * 60, -1], back: [-110, -40 - Math.sin(t * sp) * 60, 1] });
const huruf = (txt, max, w) => Math.min(max, w / txt.length / .64);
const terbang = (t, t0, x0, y0, x1, y1, n = 7) => { let s = ''; for (let i = 0; i < n; i++) { const q = ((t - t0) * 1.35 + i / n) % 1; s += bill(lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(q * Math.PI) * 190, 160, t * 90 + i * 40, t * 8 + i); } return s; };
const besarNo = (t, n, txt, col) => nombor(540, 800, 2.1 * pop(t + .1, 0, .22) * (1 + .05 * Math.sin(t * 14)), n, col) + burst(540, 800, t, .04, YEL, 300, 26) + cop(540, 1230, t, .1, txt, col, Math.min(104, 900 / txt.length / .64), -3);

/* ---------- alat video 26 ---------- */
const bankS = (x, s, p = 1) => p <= 0 ? '' : `<g transform="translate(${x},1184) scale(${f(s * p * 1000) / 1000})">${bank}</g>`;
// Pita di mulut (diam). Ikut kedudukan kepala man() bila tilt = 0
const pita = (x, y, s) => G(x, y - 474 * s, s, `<rect x="-54" y="-20" width="108" height="42" rx="8" fill="#D5DCE4" stroke="${INK}" stroke-width="7"/><path d="M-28,-10 L-10,12 M-10,-10 L-28,12 M10,-10 L28,12 M28,-10 L10,12" stroke="${DARAH}" stroke-width="8" stroke-linecap="round"/>`, -5);
const nota500 = (x, y, p, rot = 0, txt = 'RM500') => G(x, y, p, `<rect x="-222" y="-106" width="460" height="232" rx="24" fill="#000" opacity=".15"/>` + kotak(460, 230, '#8FD19E', INK, 24, 13) + `<rect x="-206" y="-92" width="412" height="184" rx="14" fill="none" stroke="${GREEN}" stroke-width="7"/><circle r="0"/>` + T(0, huruf(txt, 122, 420) * .36, txt, huruf(txt, 122, 420), INK, garisLuar), rot);
const ikonLoan = {
  term: `<path d="M-34,-14 V-42 Q-34,-78 0,-78 Q34,-78 34,-42 V-14" stroke="${INK}" stroke-width="34" fill="none"/><path d="M-34,-14 V-42 Q-34,-78 0,-78 Q34,-78 34,-42 V-14" stroke="#D5DCE4" stroke-width="16" fill="none"/><rect x="-64" y="-20" width="128" height="94" rx="16" fill="${YEL}" stroke="${INK}" stroke-width="11"/><circle cy="18" r="13" fill="${INK}"/><path d="M0,20 V48" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`,
  semi: `<circle r="70" fill="#fff" stroke="${INK}" stroke-width="12"/><path d="M0,-64 A64,64 0 0 1 0,64 Z" fill="${JINGGA}"/><path d="M0,-66 V66" stroke="${INK}" stroke-width="9"/>`,
  full: `<circle r="70" fill="#2EB872" stroke="${INK}" stroke-width="12"/><path d="M-36,0 H36 M-36,0 l20,-20 M-36,0 l20,20 M36,0 l-20,-20 M36,0 l-20,20" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
};
const kadLoan = (x, y, p, txt, ik, col, tk, mati) => `<g opacity="${mati ? .5 : 1}">` + G(x, y, p, kotak(320, 380, '#fff', INK, 38, 13) + `<g transform="translate(0,-60) scale(1.35)">${ik}</g>` + T(0, 98, txt[0], 66, col) + T(0, 160, txt[1], 60, INK)) + `</g>` + (tk > 0 ? betul(x + 112, y - 156, tk, 54) : '');
// Belon yang gantung duit RM500
const belon = (x, y, p, t) => G(x, y, p, `<path d="M0,120 V300" stroke="${INK}" stroke-width="8"/><path d="M-16,118 H16 L0,96 Z" fill="${UNGU}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><ellipse cy="-10" rx="186" ry="122" fill="${UNGU}" stroke="${INK}" stroke-width="13"/><path d="M-138,-44 Q-112,-92 -58,-100" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" opacity=".7"/>` + T(0, -14, 'ADVANCE', 66, '#fff') + T(0, 48, 'PAYMENT', 62, YEL) + nota500(0, 360, .62, Math.sin(t * 5) * 9), Math.sin(t * 3) * 6);
const bulan = (x, y, p, nm, ok, h = 0) => G(x, y, p * (1 + .12 * h), kotak(280, 300, '#fff', INK, 32, 12) + `<path d="M-140,-62 V-118 q0,-32 32,-32 H108 q32,0 32,32 V-62 Z" fill="${ok ? GREEN : DARAH}" stroke="${INK}" stroke-width="12"/>` + T(0, -82, nm, 62, '#fff')) + (ok ? betul(x, y + 42 * p, p, 70) : silang(x, y + 42 * p, p, .72));
const palang = (y, p, q, th, col, lab) => G(540, y, p, kotak(940, 210, '#fff', INK, 38, 13) + `<text x="-430" y="-26" font-size="52" font-weight="700" fill="${INK}" font-family="${FONT}">${lab}</text><text x="430" y="-20" text-anchor="end" font-size="80" font-weight="700" fill="${col}" font-family="${FONT}">${Math.round(th * q)} TAHUN</text><rect x="-430" y="22" width="860" height="56" rx="28" fill="#E4DED2"/><rect x="-430" y="22" width="${f(Math.max(56, 860 * th / 35 * q))}" height="56" rx="28" fill="${col}" stroke="${INK}" stroke-width="7"/>`);
const guni = (x, k, nm, bawah, col, dark, sq = 1) => bigSack(x, 1300, k, [nm, bawah], col, dark, sq, nm.length > 7 ? 60 : 68);
// Surat pengesahan bank; c = cap
const surat = (x, y, p, rot, c) => G(x, y, p, `<rect x="-236" y="-280" width="500" height="600" rx="22" fill="#000" opacity=".15"/>` + kotak(490, 590, '#FFFDF6', INK, 22, 13) + `<rect x="-245" y="-295" width="490" height="138" rx="22" fill="${BIRU}" stroke="${INK}" stroke-width="13"/>` + T(0, -234, 'SURAT BANK', 58, '#fff') + T(0, -182, 'Bayaran lebih RM500', 38, YEL) + T(0, -76, 'POTONG', 92, GREEN) + T(0, 14, 'PRINSIPAL', 84, GREEN) + [72, 112].map((v, i) => `<path d="M-190,${v} H${i ? 40 : 190}" stroke="#D9CFB8" stroke-width="15" stroke-linecap="round"/>`).join('') + `<path d="M-190,214 q24,-56 44,0 q16,34 36,-18 q22,-34 40,14" stroke="${BLUE}" stroke-width="10" fill="none" stroke-linecap="round"/>` + (c > 0 ? G(120, 200, c, `<circle r="88" fill="#fff" fill-opacity=".8" stroke="${DARAH}" stroke-width="13"/><circle r="68" fill="none" stroke="${DARAH}" stroke-width="6"/>${T(0, 17, 'SAH', 58, DARAH)}`, -14) : ''), rot);
// Kad pilihan OKAY / TAK
const pilihOT = (x, y, p, ok, rot) => G(x, y, p, kotak(420, 460, ok ? '#2EB872' : DARAH, INK, 48, 15) + `<circle cy="-62" r="118" fill="#fff" stroke="${INK}" stroke-width="13"/>` + (ok ? `<path d="M-56,-60 L-16,-16 L58,-108" stroke="${GREEN}" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M-48,-110 L48,-14 M48,-110 L-48,-14" stroke="${DARAH}" stroke-width="34" stroke-linecap="round"/>`) + T(0, 176, ok ? 'OKAY' : 'TAK', 120, '#fff'), rot);
// Pembilang tahun bayar lebih
const palangT = (x, y, p, th, rmv) => G(x, y, p, kotak(900, 300, '#fff', INK, 44, 14) + T(0, -58, `BAYAR LEBIH ${th} TAHUN`, 62, INK) + T(0, 92, rm(Math.round(rmv / 1000) * 1000), 158, GREEN), -2);
// Tarikh habis hutang; c = cap SAMA
const tamat = (x, y, p, rot, c) => G(x, y, p, `<rect x="-255" y="-225" width="530" height="500" rx="38" fill="#000" opacity=".15"/>` + kotak(530, 490, '#fff', INK, 38, 13) + `<path d="M-265,-104 V-207 q0,-38 38,-38 H227 q38,0 38,38 V-104 Z" fill="${INK}" stroke="${INK}" stroke-width="13"/>` + [-140, 140].map(k => `<rect x="${k - 15}" y="-290" width="30" height="88" rx="15" fill="#D5DCE4" stroke="${INK}" stroke-width="9"/>`).join('') + T(0, -132, 'HABIS HUTANG', 58, YEL) + T(0, 60, '2061', 190, INK) + (c > 0 ? G(20, 168, c, kotak(390, 150, '#fff', DARAH, 26, 17) + T(0, 39, 'SAMA!', 110, DARAH), -8) : ''), rot);
const hentak = (t, h) => t < h - .02 ? 0 : 1 + 1.5 * (1 - easeOut(clamp((t - h) / .16)));
const hijauG = ['#2E9E63', '#23824F'];

/* ---------- alat video 29: LPPSA ---------- */
// Bangunan umum bertulis LPPSA, bukan logo rasmi
const lppsa = bank.replace(/BANK/, 'LPPSA').replace(`fill="${YEL}"`, `fill="${BIRU}"`).replace(new RegExp(`font-size="74"([^>]*)fill="${INK}"`), 'font-size="74"$1fill="#fff"');
const lppsaS = (x, s, p = 1) => p <= 0 ? '' : `<g transform="translate(${x},1184) scale(${f(s * p * 1000) / 1000})">${lppsa}</g>`;
const merahL = a => `<rect x="-200" y="-200" width="1480" height="1800" fill="${DARAH}" opacity="${f(a * 100) / 100}"/>`;
const pk = (t, k = 0) => ({ ...pegang, tilt: goyang(t + k) });
// Kad bulan ansuran 1..6
const kadBulan = (x, y, p, n) => G(x, y, p, kotak(290, 220, '#fff', INK, 32, 12) + `<path d="M-145,-32 V-78 q0,-32 32,-32 H113 q32,0 32,32 V-32 Z" fill="${GREEN}" stroke="${INK}" stroke-width="12"/>` + T(0, -52, 'BULAN ' + n, 50, '#fff') + T(0, 58, 'RM1,000', 66, INK));
// Borang permohonan; a, b = tanda pilihan 1 dan 2, c = cap
const borangP = (x, y, p, rot, a = 0, b = 0, c = 0, pilih = false) => G(x, y, p, `<rect x="-296" y="-330" width="620" height="700" rx="26" fill="#000" opacity=".15"/>` + kotak(610, 690, '#FFFDF6', INK, 26, 14) + `<rect x="-305" y="-345" width="610" height="160" rx="26" fill="${BIRU}" stroke="${INK}" stroke-width="14"/>` + T(0, -266, 'BORANG LPPSA', 70, '#fff') + T(0, -210, 'Kurangkan baki pokok', 42, YEL) +
  (pilih ? [['Ansuran', 'KEKAL', a, BIRU, -80], ['Tempoh', 'KURANG', b, GREEN, 80]].map(([l, v, q, col, Y]) => `<rect x="-270" y="${Y - 64}" width="540" height="128" rx="24" fill="${q > 0 ? '#E7F8EE' : '#F3ECD9'}" stroke="${INK}" stroke-width="9"/><rect x="-246" y="${Y - 38}" width="76" height="76" rx="14" fill="#fff" stroke="${INK}" stroke-width="9"/>` + (q > 0 ? G(-206, Y - 4, q, `<path d="M-30,2 L-8,26 L36,-30" stroke="${GREEN}" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`) : '') + `<text x="-150" y="${Y + 15}" font-size="44" font-weight="700" fill="${INK}" font-family="${FONT}">${l}</text><text x="250" y="${Y + 18}" text-anchor="end" font-size="52" font-weight="700" fill="${col}" font-family="${FONT}">${v}</text>`).join('')
    : [-120, -62, -4, 54].map((v, i) => `<path d="M-240,${v} H${[240, 190, 240, 90][i]}" stroke="#D9CFB8" stroke-width="18" stroke-linecap="round"/>`).join('')) +
  `<path d="M-230,246 q24,-60 46,0 q16,36 38,-18 q22,-36 42,14" stroke="${BLUE}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-246,284 H-40" stroke="${INK}" stroke-width="7"/>` + (c > 0 ? G(104, 170, c, kotak(290, 116, '#fff', GREEN, 22, 14) + T(0, 21, 'HANTAR', 58, GREEN), -9) : ''), rot);
const palangL = (y, p, q, col, lab, nilai, hujung) => G(540, y, p, kotak(940, 210, '#fff', INK, 38, 13) + `<text x="-430" y="-26" font-size="52" font-weight="700" fill="${INK}" font-family="${FONT}">${lab}</text><text x="430" y="-20" text-anchor="end" font-size="74" font-weight="700" fill="${col}" font-family="${FONT}">${nilai}</text><rect x="-430" y="22" width="860" height="56" rx="28" fill="#E4DED2"/><rect x="-430" y="22" width="${f(Math.max(56, 860 * hujung * q))}" height="56" rx="28" fill="${col}" stroke="${INK}" stroke-width="7"/>`);

/* ---------- alat video 31: OPR ---------- */
// Bangunan umum bertulis BANK NEGARA, bukan logo rasmi
const bnm = bank.replace(/BANK/, 'BANK NEGARA').replace('font-size="74"', 'font-size="42"');
const bnmS = (x, s, p = 1) => p <= 0 ? '' : `<g transform="translate(${x},1184) scale(${f(s * p * 1000) / 1000})">${bnm}</g>`;
// Meter OPR; v = 0 (rendah) .. 1 (tinggi)
const meter = (x, y, p, v, lab = 'OPR') => { const ar = (a, b, col) => { const P = q => `${f(-Math.cos(q * Math.PI) * 205)},${f(-Math.sin(q * Math.PI) * 205)}`; return `<path d="M${P(a)} A205,205 0 0 1 ${P(b)}" stroke="${col}" stroke-width="72" fill="none"/>`; };
  return G(x, y, p, `<path d="M-275,58 V0 A275,275 0 0 1 275,0 V58 q0,32 -32,32 H-243 q-32,0 -32,-32 Z" fill="#fff" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/>` + ar(0, .34, '#2EB872') + ar(.33, .67, YEL) + ar(.66, 1, DARAH) +
    `<g transform="rotate(${f(lerp(-78, 78, v))})"><path d="M-17,0 L0,-196 L17,0 Z" fill="${INK}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/></g><circle r="34" fill="${INK}"/><circle r="13" fill="#fff"/>`) + G(x, y + 122 * p, p, kotak(lab.length * 58 + 90, 124, BIRU, INK, 28, 12) + T(0, 30, lab, 86, '#fff')); };
const anakP = (x, y, p, naik, col, dy = 0) => G(x, y + dy, p, `<g transform="scale(1,${naik ? -1 : 1})"><path d="M-34,-96 H34 V10 H82 L0,106 L-82,10 H-34 Z" fill="${col}" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/></g>`);
const mangga = (x, y, p) => G(x, y, p, `<path d="M-46,-14 V-56 Q-46,-108 0,-108 Q46,-108 46,-56 V-14" stroke="${INK}" stroke-width="42" fill="none"/><path d="M-46,-14 V-56 Q-46,-108 0,-108 Q46,-108 46,-56 V-14" stroke="#D5DCE4" stroke-width="20" fill="none"/><rect x="-88" y="-24" width="176" height="138" rx="24" fill="${YEL}" stroke="${INK}" stroke-width="14"/><circle cy="32" r="18" fill="${INK}"/><path d="M0,34 V76" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>`);
const papan4 = (x, y, p, rot = 0) => G(x, y, p, `<rect x="-262" y="-172" width="544" height="372" rx="50" fill="#000" opacity=".15"/>` + kotak(540, 366, GREEN, INK, 50, 16) + `<rect x="-246" y="-159" width="492" height="318" rx="38" fill="none" stroke="#fff" stroke-width="7"/>` + T(0, -78, 'LPPSA', 72, YEL) + T(0, 122, '4%', 230, '#fff'), rot);
// Nasi lemak atas daun pisang, dengan tanda harga
const nasi = (x, y, p, harga, col, rot = 0) => G(x, y, p, `<path d="M-250,40 Q-200,-70 0,-76 Q200,-70 250,40 Q200,118 0,122 Q-200,118 -250,40 Z" fill="#5FAE5B" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/><path d="M-222,38 H222 M-120,-34 L-90,104 M0,-60 V112 M120,-34 L90,104" stroke="#3F8A44" stroke-width="7" stroke-linecap="round"/>` +
  `<path d="M-128,44 Q-136,-120 0,-126 Q136,-120 128,44 Q0,78 -128,44 Z" fill="#fff" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>` + [[-60, -40], [-10, -80], [46, -48], [-30, 6], [30, -4]].map(([a, b]) => `<path d="M${a},${b} q10,-9 20,0" stroke="#D9D2C5" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('') +
  `<path d="M-60,-112 Q0,-172 60,-112 Q40,-66 0,-74 Q-40,-66 -60,-112 Z" fill="${DARAH}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>` + `<ellipse cx="164" cy="18" rx="50" ry="38" fill="#fff" stroke="${INK}" stroke-width="10"/><circle cx="164" cy="18" r="19" fill="${YEL}" stroke="${INK}" stroke-width="5"/>` +
  [[-182, 14], [-166, 52]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="29" fill="#BFE8A8" stroke="${INK}" stroke-width="9"/><circle cx="${a}" cy="${b}" r="11" fill="#E9F8DF"/>`).join('') + [[-66, 82], [-22, 92], [24, 90], [70, 80]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="17" ry="12" fill="#C98F45" stroke="${INK}" stroke-width="6"/>`).join('') +
  (harga ? `<g transform="translate(0,-268) rotate(-3)">${kotak(harga.length * 78 + 90, 176, col, INK, 34, 14)}${T(0, 44, harga, 124, '#fff')}</g>` : ''), rot);
const beg = (x, y, p, col = MERAH) => G(x, y, p, `<path d="M-46,-84 V-118 Q-46,-168 0,-168 Q46,-168 46,-118 V-84" stroke="${INK}" stroke-width="16" fill="none"/><path d="M-104,-96 H104 L122,112 H-122 Z" fill="${col}" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/>${T(0, 46, 'RM', 84, '#fff')}`);
const kedai = (x, s, tutupK) => `<g transform="translate(${x},1184) scale(${s})"><rect x="-230" y="-330" width="460" height="330" fill="#FFF6E3" stroke="${INK}" stroke-width="12"/><rect x="-190" y="-180" width="200" height="120" fill="#BFE6FF" stroke="${INK}" stroke-width="10"/><rect x="56" y="-190" width="130" height="190" fill="#B57B4B" stroke="${INK}" stroke-width="10"/><path d="M-260,-330 H260 L236,-226 H-236 Z" fill="${tutupK ? '#AEB8C6' : MERAH}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>${[-150, -50, 50, 150].map(k => `<path d="M${k},-326 V-230" stroke="#fff" stroke-width="22"/>`).join('')}<rect x="-150" y="-430" width="300" height="100" rx="16" fill="#fff" stroke="${INK}" stroke-width="12"/>${T(0, -358, 'KEDAI', 72, INK)}</g>`;
// Graf ilustrasi: garis LPPSA rata lawan garis bank. q = 0..1 berapa banyak garis bank dah dilukis
const GB = 'M-350,-70 C-280,-150 -230,-150 -170,-90 S-40,70 40,130 S200,170 300,150', GO = 'M-350,20 C-300,-120 -240,-120 -190,0 S-80,130 -30,10 S80,-130 130,0 S240,130 300,-60';
const graf = (x, y, p, d, q, kilau = 0) => { const e = clamp(q); return G(x, y, p, `<rect x="-452" y="-262" width="930" height="552" rx="44" fill="#000" opacity=".15"/>` + kotak(930, 546, '#fff', INK, 44, 14) + [-150, -60, 120, 200].map(v => `<path d="M-380,${v} H400" stroke="#E9E3D6" stroke-width="6"/>`).join('') + `<path d="M-390,-216 V220 H410" stroke="${INK}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M-380,30 H400" stroke="${INK}" stroke-width="${30 + 10 * kilau}" stroke-linecap="round"/><path d="M-380,30 H400" stroke="${GREEN}" stroke-width="${16 + 10 * kilau}" stroke-linecap="round"/>` +
  (e > 0 ? [[INK, 34], [DARAH, 20]].map(([c, z]) => `<path d="${d}" pathLength="100" stroke-dasharray="${f(100 * e)} 200" stroke="${c}" stroke-width="${z}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('') : '')); };

/* ---------- babak ---------- */
function s1(t, w) {                          // HOOK: OPR naik, semua kecoh; LPPSA satu sen pun tak naik
  const op = w(1), nk = w(2), kc = w(5), tp = w(6), pj = w(7), lp = w(10), an = w(11), st = w(12), tk = w(15), nn = w(16), kn = w(17);
  let s = langit();
  if (t < tp - .06) {                        // bingkai pertama terus nampak OPR NAIK
    const v = .3 + .68 * easeOut(seg(t, 0, nk + .1)) + .03 * Math.sin(t * 40);
    s += merahL(.10 + .06 * Math.sin(t * 13)) + meter(540, 960, 1.12 * (1 + .07 * punch(t, nk)), v) + burst(540, 860, t, nk, DARAH, 380, 28);
    s += pasang(t, .84, 'surprised', 'surprised', t > kc ? lari(t, 18) : pk(t), pk(t, 1), hop(t, 14, 22), hop(t + .1, 14, 22), 135, 945) + airmata(135, 1372, .84, t, kc) + airmata(945, 1372, .84, t, kc);
    return s + G(540, 460, 1 + .1 * punch(t, nk), cop(0, 0, 1, 0, 'BILA OPR NAIK', DARAH, 104, -4)) + (t > kc - .05 ? cop(540, 1268, t, kc, 'SEMUA KECOH!', INK, 100, 2) : '');
  }
  if (t < kn - .06) {
    const a = t > an - .06;
    s += lppsaS(a ? 540 : 700, (a ? 1.02 : 1.1) * (1 + .07 * punch(t, lp))) + burst(a ? 540 : 700, 900, t, lp, YEL, 300, 26);
    if (!a) return s + pegawai({ x: 250, y: 1372 + hop(t, 12, 20), s: 1, expr: 'grin', look: [.7, -.4], ...tunjuk(t) }) + cop(540, 470, t, pj, 'PENJAWAT AWAM', BIRU, 96, -3);
    s += pasang(t, .82, 'grin', 'grin', cheer(t, 13), cheer(t + .1, 13), hop(t, 12, 26), hop(t + .1, 12, 26), 150, 930);
    s += kadHarga(540, 1030, pop(t, an - .06, .2) * (1 + .06 * punch(t, tk)), 'Ansuran', '+RM0', GREEN, 760, -2);
    return s + (t > st - .05 ? cop(540, 480, t, st, '1 SEN PUN', GREEN, 128, -3) : '') + (t > tk - .05 ? cop(540, 1258, t, tk, 'TAK NAIK!', GREEN, 118, 2) + burst(540, 1262, t, nn, YEL, 420, 28) : '');
  }
  return s + lppsaS(540, 1.02) + pasang(t, .82, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 12, 16), hop(t + .1, 12, 16), 150, 930) + soal(t, [[170, 740, 120], [910, 740, 120]]) + cop(540, 500, t, kn, 'KENAPA?!', DARAH, 150, -4) + burst(540, 500, t, kn, YEL, 430, 26);
}
function s2(t, w) {                          // kadar tetap 4%, OPR naik turun tak kesan
  const lp = w(1), tt = w(3), em = w(4), op = w(6), nk = w(7), tr = w(9), sm = w(12), hb = w(14), by = w(15);
  let s = langit();
  if (t < op - .06) {
    s += papan4(540, 830, 1.3 * pop(t + .08, 0, .22) * (1 + .05 * punch(t, lp) + .09 * punch(t, em)), Math.sin(t * 4) * 1.5) + burst(540, 830, t, em, YEL, 430, 30) + mangga(815, 1010, 1.05 * hentak(t, tt)) + burst(815, 1010, t, tt, YEL, 150, 18);
    s += pasang(t, .76, 'grin', 'grin', cheer(t, 13), cheer(t + .1, 13), hop(t, 12, 24), hop(t + .1, 12, 24), 120, 960);
    return s + (t > tt - .05 ? cop(540, 470, t, tt, 'KADAR TETAP!', GREEN, 112, -3) : '');
  }
  if (t < hb - .06) {
    const v = t < tr ? .25 + .7 * easeIO(seg(t, op, nk + .15)) : .95 - .85 * easeIO(seg(t, tr - .05, tr + .35)), naik = t < tr - .03;
    s += meter(265, 800, .78 * pop(t + .06, op - .06, .2), v) + papan4(775, 830, .94 * (1 + .08 * punch(t, sm)), 0) + mangga(985, 990, .72) + burst(775, 830, t, sm, YEL, 320, 26);
    s += abg({ x: 480, y: 1384 + hop(t, 11, 12), s: .74, expr: 'confident', look: [t < sm ? -.7 : .7, -.6], ...tunjuk(t) }) + kak({ x: 690, y: 1384 + hop(t + .1, 11, 12), s: .72, flip: true, expr: 'grin', look: [-.7, -.6], ...cheer(t, 12) });
    s += anakP(130, 1130, 1.05 * pop(t, nk - .06, .18), true, DARAH, naik ? Math.sin(t * 12) * 14 : 0) + anakP(300, 1130, 1.05 * pop(t, tr - .06, .18), false, GREEN, Math.sin(t * 12) * 14);
    return s + (t > sm - .05 ? cop(540, 470, t, sm, 'TETAP SAMA!', GREEN, 118, -3) : cop(540, 470, t, op - .05, 'OPR NAIK TURUN', DARAH, 92, 2));
  }
  s += rumahS(540, 1184, 1.2 * (1 + .05 * punch(t, by))) + papan4(540, 640, .74 * pop(t + .06, hb - .06, .2), -2) + confetti(t, by, 50, 540, 950);
  return s + pasang(t, .86, 'grin', 'grin', cheer(t, 14), cheer(t + .1, 14), hop(t, 12, 30), hop(t + .1, 12, 30), 170, 910) + cop(540, 1262, t, hb - .02, 'SAMPAI HABIS!', GREEN, 96, -3);
}
function s3(t, w) {                          // loan bank ikut kadar terapung: tiang OPR dan ansuran naik turun sama-sama
  const bk = w(1), rm2 = w(2), tr = w(5), o1 = w(6), n1 = w(7), a1 = w(8), n2 = w(9), o2 = w(10), d1 = w(11), a2 = w(12), d2 = w(13);
  let s = langit();
  if (t < o1 - .06) {
    const dy = Math.sin(t * 3.4) * 34, fl = t > w(3) - .06;
    s += fl ? '' : bankS(540, 1.16 * pop(t + .08, 0, .2) * (1 + .06 * punch(t, bk)));
    if (fl) s += G(540, 800 + dy, pop(t, w(3) - .06, .22), [-110, 0, 110].map((k, i) => `<path d="M${k * .5},150 L${k},-90" stroke="${INK}" stroke-width="7"/><ellipse cx="${k * 1.35}" cy="${-150 - (i === 1 ? 40 : 0)}" rx="96" ry="116" fill="${[MERAH, YEL, '#4C8FD6'][i]}" stroke="${INK}" stroke-width="12"/>`).join('') + `<g transform="translate(0,330) scale(.62)">${bank}</g>`, Math.sin(t * 2.6) * 4);
    s += pasang(t, .8, fl ? 'surprised' : 'grin', 'surprised', tunjuk(t), pk(t, 1), hop(t, 11, 12), hop(t + .1, 11, 12), 145, 935);
    return s + (t > tr - .3 ? cop(540, 1262, t, w(4), 'KADAR TERAPUNG', DARAH, 88, -3) + burst(540, 1262, t, tr, YEL, 430, 26) : cop(540, 470, t, -.1, 'LOAN BANK?', BIRU, 118, -3));
  }
  const up1 = easeOut(seg(t, o1, n1 + .12)), up2 = easeOut(seg(t, a1, n2 + .12)), dn1 = easeOut(seg(t, o2, d1 + .12)), dn2 = easeOut(seg(t, a2, d2 + .12)), turun = t > o2 - .03;
  const vo = 4.4 + 5 * up1 - 6.4 * dn1, va = 4.4 + 5.6 * up2 - 7 * dn2, col = turun ? GREEN : DARAH;
  s += turun ? '' : merahL(.1);
  s += tiangK(335, vo, BIRU, 'OPR', 1, 250, ' ') + tiangK(745, va, col, 'ANSURAN', 1, 280, ' ');
  s += anakP(335, 1184 - vo * PX - 96, .82 * pop(t, (turun ? o2 : o1) - .04, .18), !turun, col, Math.sin(t * 12) * 12) + (t > (turun ? a2 : a1) - .04 ? anakP(745, 1184 - va * PX - 96, .82 * pop(t, (turun ? a2 : a1) - .04, .18), !turun, col, Math.sin(t * 12 + 1) * 12) : '');
  s += burst(335, 1000, t, turun ? d1 : n1, YEL, 190, 18) + burst(745, 1000, t, turun ? d2 : n2, YEL, 210, 20);
  s += pasang(t, .74, turun ? 'grin' : 'surprised', turun ? 'grin' : 'surprised', turun ? cheer(t, 13) : pk(t), turun ? cheer(t + .1, 13) : pk(t, 1), hop(t, 12, turun ? 26 : 12), hop(t + .1, 12, turun ? 26 : 12), 110, 975);
  return s + (turun ? (t > d2 - .05 ? cop(540, 1290, t, d2, 'DUA-DUA TURUN!', GREEN, 84, -3) : '') : t > n2 - .05 ? cop(540, 1290, t, n2, 'DUA-DUA NAIK!', DARAH, 88, -3) : '');
}
function s4(t, w) {                          // OPR itu apa: penanda aras + untung bank = kadar loan
  const ap = w(2), kd = w(3), pn = w(4), bn = w(6), ng = w(7), bk = w(8), un = w(10), jd = w(13), ln = w(15);
  let s = langit();
  if (t < kd - .06) return s + meter(540, 900, 1.2 * pop(t + .1, 0, .2) * (1 + .07 * punch(t, ap)), .5 + .3 * Math.sin(t * 6)) + soal(t, [[150, 700, 120], [930, 700, 120]]) + pasang(t, .8, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 12, 14), hop(t + .1, 12, 14), 135, 945) + cop(540, 460, t, ap - .1, 'APA TU?', DARAH, 130, -4);
  if (t < bk - .06) {
    s += bnmS(540, 1.24 * pop(t + .02, kd - .06, .2) * (1 + .06 * punch(t, bn))) + burst(540, 900, t, bn, YEL, 420, 28);
    s += pasang(t, .8, 'grin', 'grin', tunjuk(t), tunjuk(t, .3), hop(t, 12, 14), hop(t + .1, 12, 14), 140, 940);
    return s + cop(540, 470, t, pn - .05, 'PENANDA ARAS', BIRU, 104, -3) + (t > ng - .3 ? G(540, 1262, pop(t, ng - .1, .18), kotak(620, 130, BIRU, INK, 34, 13) + T(0, 26, 'OPR 2.75%', 88, '#fff'), -2) : '');
  }
  // susun blok: OPR di bawah, untung bank di atas
  const q = dropP(t, un - .16, .18), on = t > jd - .04;
  s += G(540, 1090, pop(t + .06, bk - .06, .2), kotak(560, 184, BIRU, INK, 30, 14) + T(0, 32, 'OPR', 104, '#fff'));
  if (q >= 0) s += `<g transform="translate(0,${f(lerp(-900, 0, q))})">${G(540, 906, 1, kotak(560, 184, JINGGA, INK, 30, 14) + T(0, 25, 'UNTUNG BANK', 72, '#fff'))}</g>` + burst(540, 906, t, un + .02, YEL, 300, 24);
  if (on) s += G(540, 660, hentak(t, jd) * (1 + .06 * punch(t, ln)), kotak(760, 210, DARAH, INK, 40, 15) + T(0, 34, 'KADAR LOAN', 112, '#fff'), -2) + burst(540, 660, t, ln, YEL, 440, 28);
  else s += T(540, 760, '+', 150, INK, garisLuar);
  s += pasang(t, .78, on ? 'grin' : 'confident', on ? 'surprised' : 'grin', on ? cheer(t, 13) : tunjuk(t), tunjuk(t, .3), hop(t, 12, on ? 26 : 12), hop(t + .1, 12, 12), 125, 955);
  return s + (on ? '' : cop(540, 470, t, w(9) - .05, 'BANK TAMBAH', JINGGA, 104, -3));
}
function s5(t, w) {                          // ekonomi lemah, OPR turun, loan murah, duit bergerak
  const tr = w(2), ek = w(4), lm = w(5), kr = w(7), bl = w(8), op = w(9), tr2 = w(10), ln = w(11), mr = w(13), dt = w(14), bg = w(15);
  let s = langit();
  if (t < w(3) - .06) return s + meter(540, 900, 1.2 * pop(t + .1, 0, .2), .85 - .72 * easeIO(seg(t, .1, tr + .1))) + burst(540, 880, t, tr, GREEN, 390, 26) + pasang(t, .8, 'surprised', 'confident', pk(t), tunjuk(t), hop(t, 12, 14), hop(t + .1, 12, 14), 135, 945) + cop(540, 460, t, tr - .1, 'KENAPA TURUN?', BIRU, 98, -3);
  if (t < op - .06) {
    s += `<rect x="-200" y="-200" width="1480" height="1800" fill="#4A5A6A" opacity=".22"/>` + kedai(640, 1.25, true) + abg({ x: 215, y: 1372 + hop(t, 7, 6), s: .96, expr: 'sad', look: [.6, .2], front: [60, 120, -1] }) + airmata(215, 1372, .96, t, lm);
    s += t > kr - .06 ? beg(880, 1230, 1.05 * pop(t, kr - .06, .2), '#9AA6B5') + silang(880, 1220, hentak(t, bl) * 1.05) + burst(880, 1220, t, bl, DARAH, 200, 20) : '';
    return s + (t > bl - .4 ? cop(540, 470, t, kr, 'KURANG BELANJA', DARAH, 90, -3) : cop(540, 470, t, ek - .05, 'EKONOMI LEMAH', DARAH, 92, 2));
  }
  if (t < dt - .06) {
    const m = t > ln - .06;
    s += meter(290, 830, .88, .85 - .75 * easeIO(seg(t, op - .05, tr2 + .1))) + burst(290, 830, t, tr2, GREEN, 270, 22);
    s += guni(790, 1.12 - .5 * easeIO(seg(t, ln - .05, mr + .1)), 'LOAN', '', m ? GREEN : RED, m ? '#23824F' : '#C9473A') + anak(790, 760, m ? 1.05 * pop(t, ln, .18) : 0, Math.sin(t * 11) * 14) + burst(790, 1140, t, mr, YEL, 250, 24);
    s += abg({ x: 520, y: 1384 + hop(t, 12, 20), s: .7, expr: 'grin', look: [.7, -.4], ...(m ? cheer(t, 13) : tunjuk(t)) });
    return s + (m ? cop(540, 470, t, mr, 'LOAN MURAH!', GREEN, 112, -3) : cop(540, 470, t, op - .04, 'OPR TURUN', GREEN, 118, 2));
  }
  s += kedai(540, 1.2, false) + terbang(t, -1, 160, 1190, 500, 1110, 6) + terbang(t, -1, 580, 1110, 930, 1190, 6) + burst(540, 960, t, bg, YEL, 360, 28);
  return s + pasang(t, .88, 'grin', 'grin', cheer(t, 14), cheer(t + .1, 14), hop(t, 12, 32), hop(t + .1, 12, 32), 165, 915) + cop(540, 480, t, dt - .02, 'DUIT BERGERAK!', GREEN, 90, -3) + confetti(t, bg, 40, 540, 950);
}
function s6(t, w) {                          // duit terlalu banyak, nasi lemak RM2 jadi RM4
  const dt = w(2), tl = w(3), hg = w(5), nk = w(7), ns = w(8), d2 = w(11), sk = w(13), e4 = w(14), it = w(16), inf = w(17);
  let s = langit();
  if (t < ns - .06) {
    s += hujanDuit(t, 22) + kedai(540, 1.12, false);
    const on = t > hg - .05;
    s += pasang(t, .88, on ? 'surprised' : 'grin', on ? 'surprised' : 'grin', on ? pk(t) : cheer(t, 14), on ? pk(t, 1) : cheer(t + .1, 14), hop(t, 13, 26), hop(t + .1, 13, 26), 150, 930);
    return s + (on ? cop(540, 480, t, hg, 'HARGA NAIK!', DARAH, 118, -4) + anakP(540, 900, 1.35 * pop(t, nk - .1, .18), true, DARAH, Math.sin(t * 12) * 16) + burst(540, 900, t, nk, YEL, 330, 28) : cop(540, 480, t, tl - .25, 'DUIT BANYAK!', GREEN, 110, 3));
  }
  const kini = t > sk - .06, x = t > it - .06;
  s += x ? merahL(.14 + .05 * Math.sin(t * 13)) : '';
  s += nasi(540, 985 + (kini ? shake(t, e4, 16) : 0), 1.32 * pop(t + .05, ns - .06, .22) * (1 + .09 * punch(t, kini ? e4 : d2)), kini ? 'RM4' : t > d2 - .06 ? 'RM2' : '', kini ? DARAH : GREEN, Math.sin(t * 4) * 1.5) + burst(540, 760, t, d2, YEL, 340, 26) + burst(540, 760, t, e4, DARAH, 360, 30);
  s += pasang(t, .78, kini ? 'surprised' : 'grin', kini ? 'surprised' : 'grin', kini ? pk(t) : tunjuk(t), kini ? pk(t, 1) : cheer(t, 13), hop(t, 12, kini ? 12 : 24), hop(t + .1, 12, kini ? 12 : 24), 118, 962) + (kini ? airmata(118, 1372, .78, t, e4) : '');
  return s + (x ? cop(540, 1255, t, inf, 'INFLASI!', DARAH, 122, -3) + burst(540, 1255, t, inf, YEL, 420, 28) : cop(540, 420, t, (kini ? sk : w(10)) - .02, kini ? 'SEKARANG' : 'DULU', kini ? DARAH : GREEN, 78, -3));
}
function s7(t, w) {                          // OPR naik, loan mahal, kurang belanja, harga terkawal
  const bn = w(1), nk = w(3), op = w(4), ln = w(5), mh = w(7), kr = w(9), bl = w(10), hg = w(11), tk = w(14);
  let s = langit();
  if (t < ln - .06) {
    s += bnmS(300, .96 * (1 + .05 * punch(t, bn))) + meter(790, 850, .98 * pop(t + .1, 0, .2) * (1 + .08 * punch(t, op)), .2 + .75 * easeIO(seg(t, nk - .05, op + .1))) + burst(790, 830, t, op, DARAH, 300, 26);
    s += abg({ x: 560, y: 1384 + hop(t, 12, 14), s: .7, expr: 'confident', look: [.7, -.5], ...tunjuk(t) }) + kak({ x: 960, y: 1384 + hop(t + .1, 12, 14), s: .7, flip: true, expr: 'surprised', look: [.7, -.6], ...pk(t, 1) });
    return s + cop(540, 470, t, nk - .04, 'OPR DINAIKKAN!', DARAH, 92, -3);
  }
  if (t < hg - .06) {
    const b = t > kr - .1;
    s += merahL(.1) + guni(300, .7 + .46 * easeIO(seg(t, ln - .05, mh + .1)), 'LOAN', 'MAHAL', RED, '#C9473A') + burst(300, 1090, t, mh, DARAH, 290, 26);
    if (b) s += beg(820, 1060, 1.35 * pop(t, kr - .1, .2)) + silang(820, 1050, hentak(t, bl) * 1.3) + burst(820, 1050, t, bl, DARAH, 260, 24);
    s += abg({ x: 575, y: 1384 + hop(t, 10, 10), s: .74, expr: b ? 'sad' : 'surprised', look: [b ? .7 : -.7, -.3], ...pk(t) });
    return s + (b ? cop(540, 470, t, kr, 'KURANG BELANJA', INK, 90, 2) : cop(540, 470, t, mh - .1, 'LOAN MAHAL!', DARAH, 112, -3));
  }
  s += nasi(540, 1015, 1.16 * pop(t + .06, hg - .06, .2), 'HARGA', BIRU, Math.sin(t * 4) * 1.5) + (t > tk - .05 ? betul(705, 1125, 1.2 * hentak(t, tk), 90) + burst(705, 1125, t, tk, GREEN, 190, 22) + confetti(t, tk, 40, 540, 950) : '');
  return s + pasang(t, .8, 'grin', 'grin', cheer(t, 13), cheer(t + .1, 13), hop(t, 12, 26), hop(t + .1, 12, 26), 122, 958) + (t > tk - .05 ? cop(540, 470, t, tk, 'TERKAWAL!', GREEN, 112, -3) : '');
}
function s8(t, w) {                          // kelemahan: bila OPR jatuh, LPPSA tak ikut turun
  const lp = w(1), ad = w(3), kl = w(4), cv = w(6), op = w(7), jt = w(8), lb = w(9), bw = w(13), em = w(14), l2 = w(16), tt = w(17), e2 = w(18);
  let s = langit();
  if (t < w(5) - .06) return s + merahL(.08) + lppsaS(540, 1.14 * (1 + .05 * punch(t, lp))) + amaran(540, 1030, t > ad - .06 ? .66 * pop(t, ad - .06, .2) : 0, Math.sin(t * 12) * 3) + pasang(t, .82, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 12, 14), hop(t + .1, 12, 14), 145, 935) + (t > kl - .3 ? cop(540, 470, t, kl - .02, 'ADA KELEMAHAN', DARAH, 96, -3) + burst(540, 470, t, kl, YEL, 430, 26) : '');
  if (t < lb - .06) {
    s += meter(540, 910, 1.2 * pop(t + .04, w(5) - .06, .2) * (1 + .07 * punch(t, jt)), .7 - .64 * easeIn(seg(t, op, jt + .08))) + burst(540, 890, t, jt, GREEN, 390, 26);
    s += pasang(t, .8, 'surprised', 'surprised', tunjuk(t), tunjuk(t, .3), hop(t, 12, 12), hop(t + .1, 12, 12), 135, 945);
    return s + (t > op - .05 ? cop(540, 1262, t, jt, 'OPR JATUH!', GREEN, 118, -3) : '') + cop(540, 470, t, cv - .04, 'MASA COVID', INK, 110, 2);
  }
  const q = easeIO(seg(t, lb - .05, bw + .1)), akhir = t > l2 - .06;
  s += graf(540, 790, 1.02 * pop(t + .05, lb - .06, .2), GB, q, akhir ? .5 + .5 * Math.sin(t * 12) : 0) + tanda(770, 752, pop(t, lb + .1, .18), 'LPPSA 4%', GREEN, 50) + tanda(620, 1000, pop(t, bw - .1, .18) * (1 + .1 * punch(t, em)), 'LOAN BANK', DARAH, 50) + burst(840, 940, t, em, DARAH, 160, 20);
  s += pasang(t, .62, akhir ? 'sad' : 'surprised', akhir ? 'sad' : 'surprised', pk(t), pk(t, 1), hop(t, 11, 10), hop(t + .1, 11, 10), 130, 950) + (akhir ? airmata(130, 1372, .62, t, tt) : '');
  return s + (akhir ? cop(540, 1235, t, tt - .05, 'TETAP 4%!', GREEN, 122, -3) + burst(540, 1235, t, e2, YEL, 380, 26) : t > bw - .05 ? cop(540, 1235, t, bw, 'BAWAH 4%!', DARAH, 122, -3) : '');
}
function s9(t, w) {                          // rumusan: garis rata lawan garis turun naik
  const ig = w(1), lp = w(2), tt = w(4), ln = w(5), ik2 = w(7), op = w(8);
  let s = langit();
  if (t < lp - .06) return s + besarIngat(t, ig) + pasang(t, .82, 'grin', 'grin', tunjuk(t), tunjuk(t, .3), hop(t, 12, 20), hop(t + .1, 12, 20), 145, 935);
  const b = t > ln - .06;
  s += kadBanding(540, 520, pop(t + .04, lp - .06, .2) * (1 + .05 * punch(t, tt)), 'LPPSA', 'KADAR TETAP', GREEN, 1, t) + burst(540, 520, t, tt, GREEN, 460, 26);
  if (b) s += kadBanding(540, 830, pop(t, ln - .06, .2) * (1 + .05 * punch(t, op)), 'LOAN BANK', 'IKUT OPR', DARAH, 0, t) + burst(540, 830, t, op, DARAH, 460, 26);
  return s + pasang(t, .62, 'grin', b ? 'surprised' : 'grin', cheer(t, 13), b ? pk(t, 1) : cheer(t + .1, 13), hop(t, 12, 20), hop(t + .1, 12, 20), 330, 750) + (t > op - .05 ? confetti(t, op, 50, 540, 900) : '');
}
const besarIngat = (t, ig) => amaran(540, 860, 1.5 * pop(t + .1, 0, .2) * (1 + .06 * punch(t, ig)), Math.sin(t * 12) * 3) + burst(540, 860, t, .04, YEL, 390, 26) + cop(540, 450, t, ig - .1, 'INGAT!', DARAH, 136, -4);
// Kad banding: garis rata (tetap) atau garis bergerak ikut OPR
function kadBanding(x, y, p, a, b, col, tetap, t) {
  let d = ''; for (let i = 0; i <= 40; i++) d += `${i ? 'L' : 'M'}${f(110 + i * 8)},${f(tetap ? 0 : Math.sin(i * .42 - t * 6) * 62)} `;
  return G(x, y, p, `<rect x="-462" y="-138" width="950" height="304" rx="44" fill="#000" opacity=".15"/>` + kotak(950, 296, '#fff', INK, 44, 14) + `<rect x="78" y="-114" width="372" height="228" rx="28" fill="${tetap ? '#E7F8EE' : '#FDE8E6'}"/><path d="${d}" stroke="${INK}" stroke-width="36" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${col}" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    T(-190, -14, a, a.length > 6 ? 88 : 124, INK) + T(-190, 84, b, b.length > 9 ? 70 : 88, col));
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
  [[-1, () => two('PENJAWAT AWAM', 'WAJIB TAHU!', BIRU)], [11, () => two('ANSURAN LPPSA', 'TAK NAIK?!', GREEN)]],
  [[-1, () => two('KENAPA LPPSA', 'TAK TERKESAN?', GREEN)], [6, () => two('OPR BERUBAH', 'LPPSA TETAP', GREEN)]],
  [[-1, () => two('KALAU GUNA', 'LOAN BANK', BIRU)], [6, () => two('BILA OPR NAIK', 'ANSURAN NAIK', DARAH)], [10, () => two('BILA OPR TURUN', 'ANSURAN TURUN', GREEN)]],
  [[-1, () => two('SEBENARNYA', 'OPR TU APA?', BIRU)], [8, () => two('CARA BANK KIRA', 'KADAR LOAN', DARAH)]],
  [[-1, () => two('BANK NEGARA', 'TURUNKAN OPR', GREEN)], [3, () => two('BILA RAMAI', 'TAK ADA DUIT', DARAH)], [9, () => two('BILA OPR TURUN', 'LOAN MURAH', GREEN)]],
  [[-1, () => two('TAPI BAHAYA', 'DUIT BANYAK?', DARAH)], [8, () => two('CONTOH MUDAH', 'NASI LEMAK', BIRU)], [16, () => two('HARGA NAIK', 'DUIT MENGECIL', DARAH)]],
  [[-1, () => two('KAWAL INFLASI', 'NAIKKAN OPR', DARAH)], [11, () => two('BILA OPR NAIK', 'HARGA STABIL', GREEN)]],
  [[-1, () => two('JUJUR CAKAP', 'LPPSA PUN ADA', DARAH)], [5, () => two('TAHUN 2020', 'OPR 1.75%', BIRU)], [16, () => two('BANK DAH MURAH', 'LPPSA SAMA JE', DARAH)]],
  [[-1, () => two('SAVE VIDEO NI', 'INGAT 2 BENDA', BIRU)], [2, () => two('LPPSA LAWAN', 'LOAN BANK', BIRU)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, 'Bila <b>OPR NAIK</b>'], [3, 'semua orang <b>KECOH!</b>'], [6, 'Tapi <b>penjawat awam</b>'], [9, 'guna <b>LPPSA</b>'], [11, 'ansuran'], [12, '<b>1 SEN PUN</b>'], [15, '<b>TAK NAIK!</b>'], [17, '<b>KENAPA?</b>']],
  [[0, 'Sebab <b>LPPSA</b>'], [2, 'kadar <b>TETAP</b>'], [4, '<b>4%!</b>'], [6, 'OPR <b>naik</b> ke <b>turun</b>'], [10, 'kadar anda <b>SAMA</b>'], [13, 'sampai <b>habis bayar!</b>']],
  [[0, '<b>Loan bank?</b>'], [2, 'Ramai ikut'], [4, '<b>KADAR TERAPUNG!</b>'], [6, 'OPR <b>naik</b>'], [8, 'ansuran <b>NAIK!</b>'], [10, 'OPR <b>turun</b>'], [12, 'ansuran <b>TURUN!</b>']],
  [[0, 'OPR tu <b>APA?</b>'], [3, 'Kadar <b>penanda aras</b>'], [6, '<b>BANK NEGARA!</b>'], [8, 'Bank <b>tambah untung</b>'], [11, 'atas tu'], [13, 'jadilah'], [14, '<b>KADAR LOAN</b> anda!']],
  [[0, 'Kenapa OPR <b>TURUN?</b>'], [3, 'Bila <b>ekonomi lemah</b>'], [6, 'orang <b>kurang belanja</b>'], [9, 'OPR <b>turun</b>'], [11, 'loan jadi <b>MURAH</b>'], [14, 'duit <b>bergerak balik!</b>']],
  [[0, 'Tapi bila <b>duit</b>'], [3, '<b>TERLALU BANYAK</b>'], [5, 'harga barang <b>NAIK!</b>'], [8, '<b>Nasi lemak</b>'], [10, 'dulu <b>RM2</b>'], [13, 'sekarang <b>RM4!</b>'], [16, 'Itulah <b>INFLASI!</b>']],
  [[0, 'Jadi <b>Bank Negara</b>'], [3, '<b>NAIKKAN OPR!</b>'], [5, 'Loan jadi <b>MAHAL</b>'], [8, 'orang <b>kurang belanja</b>'], [11, 'harga barang'], [13, 'pun <b>TERKAWAL!</b>']],
  [[0, 'Tapi <b>LPPSA</b> pun'], [3, 'ada <b>KELEMAHAN!</b>'], [5, 'Masa <b>COVID</b>'], [7, 'OPR <b>JATUH</b>'], [9, 'loan bank ada'], [12, 'yang <b>BAWAH 4%!</b>'], [16, 'LPPSA?'], [17, '<b>TETAP 4%!</b>']],
  [[0, 'Jadi <b>INGAT!</b>'], [2, '<b>LPPSA</b>'], [3, '<b>KADAR TETAP!</b>'], [5, '<b>Loan bank</b>'], [7, '<b>IKUT OPR!</b>']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const DISC = ['OPR = Kadar Dasar Semalaman, ditetapkan Bank Negara.<br>Maklumat umum sahaja.', '4% setahun bagi pembiayaan sehingga RM750,000.<br>4.5% bagi bahagian yang melebihi. Semak dengan LPPSA.', 'Loan bank berkadar tetap tak ikut OPR. Semak perjanjian anda.', 'OPR 2.75% setakat 5 Nov 2026. Untung bank ikut<br>bank dan profil peminjam.',
  'Penerangan ringkas. Bank Negara nilai banyak faktor.', 'Harga nasi lemak contoh sahaja.', 'Penerangan ringkas. Bank Negara nilai banyak faktor.',
  'Julai 2020: OPR 1.75%. Graf ilustrasi sahaja.<br>Kadar loan ikut bank dan profil peminjam.', 'Merujuk loan bank berkadar terapung.', 'Maklumat umum sahaja. Semak dengan LPPSA.'];
const HITS = [[2, 5, 10, 12, 15, 17], [1, 4, 7, 9, 12, 15], [1, 5, 7, 9, 11, 13], [2, 4, 6, 10, 13, 15], [2, 5, 8, 10, 13, 15], [4, 7, 11, 14, 17], [1, 4, 7, 10, 14], [1, 4, 6, 8, 14, 17], [1, 4, 8], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
const WORDS = [18, 16, 14, 17, 17, 18, 15, 19, 9, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
