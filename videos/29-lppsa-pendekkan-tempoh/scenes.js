// LPPSA: cara betul bayar lebih. Watak abg + kak, latar langit dan CTA (s10) sama dengan video 21 hingga 27.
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

/* ---------- babak ---------- */
function s1(t, w) {                          // HOOK: ada LPPSA? jangan bayar lebih tiap bulan, hutang pokok tak kurang satu sen pun
  const lp = w(1), jg = w(2), by = w(3), tb = w(5), hu = w(7), tk = w(9), ss = w(11), bt = w(14), bo = w(17), sp = w(20), aw = w(22);
  let s = langit();
  if (t < jg - .06) {
    s += lppsaS(540, 1.2 * (1 + .06 * punch(t, lp))) + pasang(t, .84, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 13, 18), hop(t + .1, 13, 18), 150, 930);
    return s + cop(540, 500, t, -.2, 'LPPSA?', DARAH, 220, -4) + burst(540, 500, t, lp, YEL, 430, 28);
  }
  if (t < hu - .06) {                        // duit dibaling tiap bulan, pangkah
    s += merahL(.12) + lppsaS(800, 1.02) + terbang(t, -1, 320, 1020, 800, 860, 8) + abg({ x: 205, y: 1372 + hop(t, 14, 24), s: .92, expr: t > by ? 'surprised' : 'grin', look: [.8, -.3], ...lari(t, 16) });
    s += silang(545, 900, hentak(t, by) * 1.25 * (1 + .1 * punch(t, tb))) + burst(545, 900, t, by, DARAH, 260, 26);
    return s + cop(540, 490, t, jg - .04, 'JANGAN!', DARAH, 190, -4) + burst(540, 490, t, jg, YEL, 430, 28) + (t > tb - .05 ? cop(540, 1262, t, tb, 'BAYAR LEBIH TIAP BULAN', INK, 60, -2) : '');
  }
  if (t < bt - .06) {                        // hutang pokok tak kurang
    s += merahL(t > tk ? .26 + .1 * Math.sin(t * 14) : .12);
    s += bigSack(540 + shake(t, tk, 26) + shake(t, ss, 18), 1330, 1.62 * pop(t + .08, hu - .06, .2) * (1 + .05 * punch(t, tk)), ['HUTANG', 'POKOK'], RED, '#C9473A', 1 + .03 * Math.sin(t * 9), 88) + burst(540, 1050, t, tk, DARAH, 380, 28);
    for (let i = 0; i < 6; i++) { const q = ((t - hu) * 1.5 + i / 6) % 1, k = i % 2 ? 1 : -1; s += bill(540 + k * lerp(150, 560, q), 720 + 260 * q * q - Math.sin(q * Math.PI) * 220, 150, k * q * 260, t * 8 + i); }   // duit melantun
    s += pasang(t, .74, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 12, 12), hop(t + .1, 12, 12), 125, 955) + airmata(125, 1372, .74, t, tk) + airmata(955, 1372, .74, t, ss);
    return s + (t > tk - .05 ? cop(540, 440, t, tk, 'TAK KURANG', DARAH, 122, -3) : '') + (t > ss - .05 ? cop(540, 630, t, ss, '1 SEN PUN!', INK, 112, 2) + burst(540, 630, t, ss, YEL, 420, 28) : '');
  }
  s += rumahS(540, 1184, 1.02 * (1 + .05 * punch(t, sp)));
  const on = t > bo;
  s += pasang(t, .84, on ? 'grin' : 'surprised', on ? 'grin' : 'surprised', on ? cheer(t, 14) : tunjuk(t), on ? cheer(t + .1, 14) : tunjuk(t, .3), hop(t, 12, on ? 32 : 12), hop(t + .1, 12, on ? 32 : 12), 165, 915);
  if (t < w(19) - .06) return s + cop(540, 500, t, bt - .02, 'BUAT CARA NI!', GREEN, 98, -4) + burst(540, 500, t, w(15), YEL, 440, 28);
  return s + hargaBesar(540, 520, 1.16 * hentak(t, w(19) - .04) * (1 + .06 * punch(t, sp) + .05 * punch(t, aw)), '10+ TAHUN', GREEN, 'HABIS LEBIH AWAL!', -3) + burst(540, 520, t, sp, YEL, 470, 30) + confetti(t, sp, 80, 540, 1000);
}
function s2(t, w) {                          // loan bank boleh terus potong; LPPSA lain cerita
  const bk = w(1), tb = w(5), lr = w(6), pt = w(10), pr = w(11), tp = w(12), lp = w(13), ln = w(14);
  let s = langit();
  if (t < tp - .06) {
    const q = easeIO(seg(t, w(9) - .1, pt)), a = .98 - .38 * easeIO(seg(t, pt, pr + .4)), on = t > pt;
    s += bankS(265, .92 * (1 + .06 * punch(t, bk))) + guni(825, a, 'PRINSIPAL', '', RED, '#C9473A') + burst(825, 1140, t, pt, GREEN, 260, 24);
    if (!on) s += nota500(lerp(500, 825, q), lerp(735, 1060, q), .92 * pop(t, tb - .06, .2) * (1 - .4 * q) * (1 + .08 * punch(t, lr)), Math.sin(t * 6) * 5, '+RM500') + burst(500, 735, t, lr, YEL, 260, 22);
    s += abg({ x: 545, y: 1384 + hop(t, 12, on ? 26 : 12), s: .64, expr: 'grin', look: [.7, -.4], ...(on ? cheer(t, 13) : tunjuk(t)) });
    return s + (on ? cop(540, 470, t, pt, 'TERUS POTONG!', GREEN, 92, -3) + anak(825, 700, pop(t, pt, .2) * 1.1, Math.sin(t * 9) * 16) : cop(540, 460, t, -.1, 'LOAN BANK', BIRU, 112, -3));
  }
  s += merahL(.12) + lppsaS(540, 1.34 * pop(t + .06, tp - .06, .2) * (1 + .06 * punch(t, lp))) + burst(540, 900, t, lp, YEL, 420, 28);
  s += pasang(t, .8, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 12, 14), hop(t + .1, 12, 14), 135, 945);
  return s + (t > ln - .05 ? cop(540, 480, t, ln, 'LAIN CERITA!', DARAH, 104, -4) + burst(540, 480, t, ln, YEL, 440, 28) : '');
}
function s3(t, w) {                          // contoh: 1,000 lawan 1,500
  const an = w(1), an2 = w(2), by = w(4), tg = w(5), lb = w(8), lm = w(9), pg = w(12), mn = w(13);
  let s = langit();
  if (t < an - .06) return s + cop(540, 760, t, -.02, 'CONTOH!', BIRU, 180, -5) + burst(540, 760, t, .04, YEL, 420, 26) + pasang(t, .78, 'grin', 'grin', tunjuk(t), tunjuk(t, .3), hop(t, 12, 18), hop(t + .1, 12, 18));
  if (t < pg - .06) {
    s += kadHarga(540, 450, pop(t, an - .06, .2) * (1 + .05 * punch(t, an2)), 'Ansuran', 'RM1,000', BIRU, 900, -1) + kadHarga(540, 630, pop(t, by - .06, .2) * (1 + .05 * punch(t, tg)), 'Anda bayar', 'RM1,500', DARAH, 900, 1);
    s += nota500(540, 880, 1.08 * pop(t, lb - .06, .2) * (1 + .1 * punch(t, lm)), Math.sin(t * 5) * 3, '+RM500') + burst(540, 880, t, lm, YEL, 300, 28);
    const on = t > lb;
    return s + pasang(t, .78, 'grin', on ? 'surprised' : 'grin', on ? cheer(t, 14) : tunjuk(t), tunjuk(t, .3), hop(t, 12, on ? 30 : 14), hop(t + .1, 12, 14), 150, 930) + (on ? cop(540, 1262, t, lb, 'LEBIHAN!', GREEN, 104, -3) : '');
  }
  s += nota500(540 + Math.sin(t * 7) * 90, 790 + Math.cos(t * 9) * 36, 1.2, Math.sin(t * 9) * 12) + soal(t, [[170, 620, 120], [920, 640, 120], [250, 900, 80], [840, 920, 80]]);
  s += pasang(t, .84, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 12, 16), hop(t + .1, 12, 16), 200, 880);
  return s + cop(540, 470, t, pg - .04, 'PERGI MANA?!', DARAH, 104, -4) + burst(540, 470, t, mn, YEL, 420, 24);
}
function s4(t, w) {                          // lebihan bayaran je; baki pokok tak bergerak
  const lb = w(3), je = w(5), dt = w(6), ak = w(9), bk = w(11), tk = w(13), bg = w(14);
  let s = langit();
  if (t < dt - .06) {
    s += lppsaS(790, .94) + pegawai({ x: 850, y: 1372 + hop(t, 10, 10), s: .84, flip: true, expr: 'confident', look: [.7, -.3], front: [90, -80 + Math.sin(t * 11) * 20, -1] });
    s += abg({ x: 215, y: 1372 + hop(t, 10, 8), s: .92, expr: t > lb ? 'surprised' : 'confident', look: [.7, -.3], ...(t > lb ? pk(t) : tunjuk(t)) });
    return s + bual(540, 520, pop(t, .02, .2) * (1 + .1 * punch(t, lb) + .06 * punch(t, je)), t < lb - .04 ? ['Oh, ni...'] : ['LEBIHAN', 'BAYARAN JE!'], 800, 880, UNGU, 104, '#fff', Math.sin(t * 5) * 1.5) + burst(540, 520, t, lb, YEL, 430, 26);
  }
  const q = easeIn(seg(t, dt - .02, ak)), kena = t > tk;
  if (kena) s += merahL(.14 + .06 * Math.sin(t * 14));
  s += G(262, 1010, 2.0 * pop(t + .06, dt - .06, .2) * (1 + .07 * punch(t, ak)), ikonB.tabung) + label(262, 1218, pop(t, ak - .06, .18), 'AKAUN', BIRU, 58);
  if (t < ak + .06) s += nota500(262, lerp(520, 930, q), .72 * (1 - .35 * q), Math.sin(t * 8) * 6);
  s += burst(262, 900, t, ak, YEL, 190, 20);
  s += guni(800 + shake(t, tk, 14), 1.04 * pop(t, bk - .12, .2) * (1 + .06 * punch(t, tk)), 'BAKI', 'POKOK', RED, '#C9473A') + burst(800, 1130, t, tk, DARAH, 280, 26);
  s += abg({ x: 530, y: 1384 + hop(t, 11, 10), s: .62, expr: 'surprised', look: [t < bk ? -.7 : .7, -.4], ...pk(t) }) + airmata(530, 1384, .62, t, tk);
  return s + (t > tk - .05 ? cop(540, 480, t, tk, 'TAK BERGERAK!', DARAH, 94, -4) + burst(540, 480, t, bg, YEL, 430, 26) : t > ak - .05 ? cop(540, 480, t, ak, 'MASUK AKAUN JE', BIRU, 88, 2) : '');
}
function s5(t, w) {                          // cara betul: kumpul 6 bulan ansuran
  const bt = w(1), km = w(2), en = w(4), bl = w(5), an = w(6), sr = w(7), en2 = w(9), jd = w(10), rb = w(12);
  let s = langit();
  if (t < km - .06) return s + betul(540, 760, 2.3 * pop(t + .1, 0, .2) * (1 + .05 * Math.sin(t * 14) + .08 * punch(t, bt)), 90) + burst(540, 760, t, .06, YEL, 300, 28) + cop(540, 1180, t, bt - .1, 'CARA BETUL!', GREEN, 118, -3) + pasang(t, .7, 'grin', 'grin', cheer(t, 14), cheer(t + .1, 14), hop(t, 12, 26), hop(t + .1, 12, 26), 130, 950);
  const m = easeIO(seg(t, sr - .12, sr + .18));
  s += [0, 1, 2, 3, 4, 5].map(i => { const h = lerp(km, an, i / 5) - .06; return kadBulan(212 + (i % 3) * 328, 480 + Math.floor(i / 3) * 252, 1.04 * pop(t, h, .2) * (1 - m) * (1 + .07 * punch(t, bl)), i + 1) + burst(212 + (i % 3) * 328, 480 + Math.floor(i / 3) * 252, t, h + .04, YEL, 120, 14); }).join('');
  const on = t > jd - .04;
  s += pasang(t, on ? .86 : .78, 'grin', 'grin', on ? cheer(t, 14) : tunjuk(t), on ? cheer(t + .1, 14) : tunjuk(t, .3), hop(t, 12, on ? 32 : 14), hop(t + .1, 12, on ? 32 : 14), 190, 890);
  if (t > sr - .08) s += kadHarga(540, 460, pop(t, sr - .06, .2) * (1 + .06 * punch(t, en2)), 'RM1,000 sebulan', '× 6', BIRU, 900, -1);
  if (on) s += hargaBesar(540, 720, 1.12 * hentak(t, jd) * (1 + .07 * punch(t, rb)), 'RM6,000', GREEN, 'MINIMUM 6 BULAN') + burst(540, 720, t, rb, YEL, 460, 30) + confetti(t, rb, 40, 540, 1100);
  return s + (t < sr - .08 && t > bl - .05 ? cop(540, 1262, t, bl, 'KUMPUL 6 BULAN!', GREEN, 84, -3) : '');
}
function s6(t, w) {                          // bayar sekali gus, tapi kena hantar permohonan
  const by = w(2), sk = w(3), tp = w(5), ig = w(6), bj = w(7), tk = w(9), kn = w(11), hn = w(12), pm = w(13);
  let s = langit();
  if (t < tp - .06) {
    const q = easeIO(seg(t, by, sk + .25));
    s += lppsaS(780, 1.06 * (1 + .08 * punch(t, sk + .25))) + abg({ x: 215, y: 1372 + hop(t, 13, 22), s: .9, expr: 'grin', look: [.8, -.4], ...(t > sk ? cheer(t, 13) : tunjuk(t)) });
    s += nota500(lerp(330, 780, q), lerp(800, 900, q) - Math.sin(q * Math.PI) * 180, 1.05 * pop(t + .08, 0, .2) * (1 - .45 * q), lerp(-6, 12, q), 'RM6,000') + burst(780, 900, t, sk + .25, YEL, 280, 26);
    return s + (t > sk - .05 ? cop(540, 480, t, sk, 'SEKALI GUS!', GREEN, 118, -4) : '');
  }
  if (t < kn - .06) {
    const no = t > tk - .04;
    s += merahL(no ? .16 : .06) + amaran(540, 830, 1.5 * pop(t + .06, tp - .06, .2) * (1 + .08 * punch(t, ig)), Math.sin(t * 12) * 3) + burst(540, 830, t, ig, YEL, 380, 26);
    s += pasang(t, .82, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 12, 14), hop(t + .1, 12, 14), 150, 930);
    return s + (t > bj - .05 ? cop(540, 450, t, bj, 'BAYAR JE?', INK, 100, -3) : cop(540, 450, t, ig, 'INGAT!', DARAH, 130, -4)) + (no ? cop(540, 1255, t, tk, 'TAK CUKUP!', DARAH, 122, -3) + burst(540, 1255, t, tk, YEL, 380, 26) : '');
  }
  s += borangP(540, 770, 1.2 * pop(t + .04, kn - .06, .22) * (1 + .06 * punch(t, pm)), Math.sin(t * 4) * 1.5, 0, 0, hentak(t, hn)) + burst(665, 975, t, hn, GREEN, 180, 22) + burst(540, 770, t, pm, YEL, 460, 28);
  s += pasang(t, .78, 'grin', 'grin', tunjuk(t), tunjuk(t, .3), hop(t, 12, 22), hop(t + .1, 12, 22), 125, 955);
  return s + (t > pm - .05 ? cop(540, 1290, t, pm, 'WAJIB MOHON!', GREEN, 88, -3) : '');
}
function s7(t, w) {                          // pilih ansuran kekal, tempoh kurang
  const pl = w(2), a = w(4), b = w(6), br = w(7), pd = w(11);
  let s = langit();
  if (t < br - .06) {
    s += borangP(540, 790, 1.26 * pop(t + .08, 0, .2) * (1 + .04 * punch(t, a) + .05 * punch(t, b)), Math.sin(t * 4) * 1.2, hentak(t, a), hentak(t, b), 0, true) + burst(280, 690, t, a, BIRU, 130, 18) + burst(280, 890, t, b, GREEN, 130, 18);
    const on = t > b;
    return s + pasang(t, .74, 'grin', 'grin', on ? cheer(t, 14) : tunjuk(t), on ? cheer(t + .1, 14) : tunjuk(t, .3), hop(t, 12, on ? 28 : 12), hop(t + .1, 12, on ? 28 : 12), 115, 965) + (t > pl - .05 ? cop(540, 1290, t, pl, 'PILIH YANG NI!', DARAH, 84, -3) : '');
  }
  const n = Math.round(35 - 11 * easeIO(seg(t, br + .1, pd))), on = t > pd - .02;
  s += kalendar(540, 885, 1.24 * (1 + .1 * punch(t, pd)), n, 'TAHUN', on ? GREEN : JINGGA, Math.sin(t * 5) * 2) + burst(540, 830, t, pd, YEL, 420, 28);
  s += pasang(t, .82, 'grin', 'grin', cheer(t, 14), cheer(t + .1, 14), hop(t, 12, 30), hop(t + .1, 12, 30), 140, 940);
  return s + (on ? cop(540, 440, t, pd, 'JADI PENDEK!', GREEN, 104, -4) + confetti(t, pd, 40, 540, 1150) : '');
}
function s8(t, w) {                          // syarat: setahun sekali, tiada tunggakan
  const sy = w(2), st = w(3), mh = w(5), sk = w(6), dn = w(8), an = w(9), tk = w(10), tg = w(13);
  let s = langit();
  if (t < st - .06) {
    s += amaran(540, 860, 1.6 * pop(t + .1, 0, .2) * (1 + .08 * punch(t, sy)), Math.sin(t * 12) * 3) + burst(540, 860, t, sy, YEL, 400, 28);
    return s + pasang(t, .8, 'surprised', 'surprised', tunjuk(t), tunjuk(t, .3), hop(t, 12, 14), hop(t + .1, 12, 14), 145, 935) + (t > sy - .06 ? cop(540, 460, t, sy, 'ADA SYARAT!', DARAH, 112, -4) : '');
  }
  if (t < dn - .06) {
    s += nombor(540, 770, 2.3 * pop(t + .04, st - .06, .22) * (1 + .1 * punch(t, sk)), '1×', BIRU) + burst(540, 770, t, sk, YEL, 330, 28);
    s += pasang(t, .8, 'confident', 'surprised', tunjuk(t), tunjuk(t, .3), hop(t, 12, 14), hop(t + .1, 12, 14), 150, 930);
    return s + cop(540, 440, t, st - .04, 'SETAHUN', BIRU, 104, -3) + (t > sk - .05 ? cop(540, 1255, t, sk, 'SEKALI JE!', DARAH, 122, -3) : '');
  }
  const no = t > tk - .02;
  s += no ? merahL(.14) : '';
  s += bulan(200, 760, 0.97 * pop(t, dn - .06, .2), 'JAN', true) + bulan(540, 760, 0.97 * pop(t, dn + .04, .2), 'FEB', !no, no ? punch(t, tk) : 0) + bulan(880, 760, 0.97 * pop(t, dn + .14, .2), 'MAC', true) + burst(540, 780, t, tk, DARAH, 240, 26);
  s += pasang(t, .76, no ? 'surprised' : 'grin', no ? 'surprised' : 'grin', no ? pk(t) : tunjuk(t), no ? pk(t, 1) : tunjuk(t, .3), hop(t, 11, 12), hop(t + .1, 11, 12), 200, 880);
  return s + (no ? cop(540, 470, t, tk, 'TAK BOLEH', DARAH, 122, -4) : cop(540, 470, t, an - .05, 'ANSURAN', BIRU, 104, -3)) + (t > tg - .05 ? cop(540, 1262, t, tg, 'ADA TUNGGAKAN!', DARAH, 86, -3) + burst(540, 1262, t, tg, YEL, 400, 24) : '');
}
function s9(t, w) {                          // 35 tahun lawan bawah 25 tahun
  const st = w(1), ln = w(3), t1 = w(6), bo = w(8), lb = w(10), sp = w(11), aw = w(13), jm = w(14), fd = w(15), rb = w(16);
  let s = langit();
  if (t < ln - .06) return s + [0, 1, 2].map(i => bulan(200 + i * 340, 740 + Math.sin(t * 7 + i) * 10, 0.97 * pop(t, -.1 + i * .12, .2), 'TAHUN ' + (i + 1), true)).join('') + cop(540, 460, t, st - .1, 'SETIAP TAHUN!', GREEN, 104, -3) + burst(540, 740, t, w(2), YEL, 460, 26) + pasang(t, .76, 'grin', 'grin', cheer(t, 14), cheer(t + .1, 14), hop(t, 12, 26), hop(t + .1, 12, 26), 200, 880);
  if (t < jm - .06) {
    const q1 = easeIO(seg(t, ln, t1 + .1)), q2 = easeIO(seg(t, bo, sp)), on = t > bo;
    s += rumahS(540, 1184, .8);
    s += palangL(470, .95 * pop(t + .04, ln - .06, .2) * (1 + .05 * punch(t, t1)), q1, DARAH, 'Bayar biasa', Math.round(35 * q1) + ' TAHUN', 1) + palangL(704, .95 * pop(t, bo - .06, .2) * (1 + .05 * punch(t, sp)), q2, GREEN, 'Buat cara ni', t > lb - .04 ? 'BAWAH 25' : '...', 24 / 35) + burst(540, 470, t, t1, DARAH, 460, 22) + burst(540, 704, t, sp, GREEN, 460, 26);
    s += pasang(t, .8, on ? 'grin' : 'sad', on ? 'grin' : 'surprised', on ? cheer(t, 13) : pk(t), on ? cheer(t + .1, 13) : tunjuk(t), hop(t, 12, on ? 28 : 8), hop(t + .1, 12, on ? 28 : 8), 150, 930);
    return s + (t > sp - .05 ? cop(540, 1262, t, sp, '10+ TAHUN AWAL!', GREEN, 84, -3) + confetti(t, sp, 50, 540, 1050) : '');
  }
  s += hujanDuit(t) + rumahS(540, 1184, 1.12 * (1 + .05 * punch(t, rb)));
  s += pasang(t, .9, 'grin', 'grin', cheer(t, 14), cheer(t + .1, 14), hop(t, 12, 34), hop(t + .1, 12, 34), 180, 900);
  return s + cop(540, 480, t, jm - .04, 'JIMAT FAEDAH!', GREEN, 96, -4) + burst(540, 480, t, fd, YEL, 470, 30) + confetti(t, rb, 80, 540, 950) + (t > rb - .05 ? cop(540, 1262, t, rb, 'BERIBU-RIBU!', DARAH, 104, 2) : '');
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
  [[-1, () => two('PENJAWAT AWAM', 'ADA LPPSA?', BIRU)], [2, () => two('BAYAR LPPSA', 'SILAP CARA!', DARAH)], [7, () => two('HUTANG LPPSA', 'TETAP SAMA?!', DARAH)], [14, () => two('CARA BETUL', 'BAYAR LPPSA', GREEN)]],
  [[-1, () => two('LOAN BANK', 'BOLEH TERUS', BIRU)], [12, () => two('TAPI KALAU', 'LPPSA...', DARAH)]],
  [[-1, () => two('CONTOH', 'ANSURAN LPPSA', BIRU)], [11, () => two('LEBIHAN RM500', 'KE MANA?', DARAH)]],
  [[-1, () => two('LPPSA KIRA', 'LEBIHAN JE', UNGU)], [10, () => two('BAKI POKOK', 'TETAP SAMA', DARAH)]],
  [[-1, () => two('BAYAR LPPSA', 'CARA BETUL', GREEN)], [2, () => two('LANGKAH 1', 'KUMPUL DULU', GREEN)], [7, () => two('CUKUP 6 BULAN', 'BARU BAYAR', GREEN)]],
  [[-1, () => two('LANGKAH 2', 'BAYAR LPPSA', GREEN)], [5, () => two('RAMAI TERLUPA', 'YANG NI!', DARAH)], [11, () => two('LANGKAH 3', 'HANTAR BORANG', GREEN)]],
  [[-1, () => two('SAVE VIDEO NI', 'PILIH BETUL', BIRU)], [7, () => two('TAHUN HUTANG', 'PENDEK!', GREEN)]],
  [[-1, () => two('BACA DULU', 'SYARAT LPPSA', DARAH)], [3, () => two('SYARAT 1', 'SETAHUN SEKALI', BIRU)], [8, () => two('SYARAT 2', 'BAYAR IKUT MASA', BIRU)]],
  [[-1, () => two('BUAT CARA NI', 'SETIAP TAHUN', GREEN)], [3, () => two('LOAN LPPSA', '35 TAHUN', DARAH)], [8, () => two('HABIS LEBIH', 'CEPAT!', GREEN)], [14, () => two('POKOK KECIL', 'FAEDAH KECIL', GREEN)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, 'Ada <b>LPPSA?</b>'], [2, '<b>JANGAN</b>'], [3, 'bayar <b>lebih</b>'], [5, '<b>TIAP BULAN!</b>'], [7, 'Hutang <b>pokok</b>'], [9, '<b>TAK KURANG</b>'], [11, '<b>SATU SEN PUN!</b>'], [14, 'Buat <b>CARA NI</b>'], [17, 'boleh habis'], [19, 'lebih <b>10 TAHUN</b>'], [22, '<b>AWAL!</b>']],
  [[0, '<b>Loan bank</b>'], [2, 'ada yang boleh'], [5, 'tambah <b>RM500</b>'], [8, 'sebulan'], [9, 'terus <b>POTONG</b>'], [11, '<b>PRINSIPAL!</b>'], [12, 'Tapi <b>LPPSA</b>'], [14, '<b>LAIN CERITA!</b>']],
  [[0, '<b>CONTOH!</b>'], [1, 'Ansuran <b>RM1,000</b>'], [3, 'anda bayar'], [5, '<b>RM1,500!</b>'], [8, 'Lebihan <b>RM500</b> tu'], [12, '<b>PERGI MANA?</b>']],
  [[0, '<b>LPPSA</b> kira'], [2, 'sebagai'], [3, '<b>LEBIHAN BAYARAN</b>'], [6, 'Duit tu'], [8, 'masuk <b>akaun</b>'], [10, 'tapi <b>baki pokok</b>'], [13, '<b>TAK BERGERAK!</b>']],
  [[0, '<b>CARA BETUL!</b>'], [2, '<b>Kumpul</b> dulu'], [4, '<b>6 BULAN</b> ansuran!'], [7, 'RM1,000 <b>× 6</b>'], [10, 'jadi <b>RM6,000!</b>']],
  [[0, 'Lepas tu, bayar'], [3, '<b>SEKALI GUS!</b>'], [5, 'Tapi <b>INGAT</b>'], [7, 'bayar je'], [9, '<b>TAK CUKUP!</b>'], [11, 'Kena <b>HANTAR</b>'], [13, '<b>PERMOHONAN!</b>']],
  [[0, 'Dalam <b>borang</b>'], [2, 'pilih'], [3, 'ansuran <b>KEKAL</b>'], [5, 'tempoh <b>KURANG!</b>'], [7, 'Baru <b>tahun hutang</b>'], [10, 'jadi <b>PENDEK!</b>']],
  [[0, 'Tapi ada <b>SYARAT!</b>'], [3, '<b>Setahun</b>'], [4, 'boleh mohon'], [6, '<b>SEKALI JE!</b>'], [8, 'Dan <b>ansuran</b>'], [10, 'tak boleh ada'], [13, '<b>TUNGGAKAN!</b>']],
  [[0, 'Buat <b>setiap tahun</b>'], [3, 'loan <b>35 TAHUN</b>'], [8, 'boleh <b>habis</b>'], [10, 'lebih <b>10 TAHUN</b>'], [13, '<b>AWAL!</b>'], [14, 'Jimat <b>faedah</b>'], [16, '<b>BERIBU-RIBU!</b>']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const DISC = ['Lebihan yang kurang 6 bulan ansuran tak tolak baki pokok.<br>Contoh: loan 35 tahun, tambah 6 bulan ansuran setiap tahun.', 'Cara proses ikut bank masing-masing.', 'Angka contoh sahaja.', 'Bayaran kurang 6 bulan ansuran dikira lebihan bayaran.<br>Semak dengan LPPSA.',
  'Angka contoh. Minimum ikut ansuran bulanan anda.', 'Tanpa permohonan, bayaran direkod sebagai<br>lebihan bayaran sahaja.', 'Ada pilihan lain, contohnya ansuran dikurangkan<br>dan tempoh kekal.',
  'Potongan gaji atau pencen mesti dah berjalan.<br>Semak syarat terkini dengan LPPSA.', 'Contoh kiraan: 4% setahun atas baki berkurang, 35 tahun,<br>tambah 6 bulan ansuran setiap tahun. Jimat ikut akaun anda.', 'Maklumat umum sahaja. Semak dengan LPPSA.'];
const HITS = [[1, 2, 3, 5, 7, 9, 11, 15, 20, 22], [1, 6, 10, 13, 14], [0, 2, 5, 9, 13], [3, 5, 9, 13], [1, 5, 9, 12], [3, 6, 9, 12, 13], [2, 4, 6, 11], [2, 3, 6, 10, 13], [2, 6, 11, 13, 15, 16], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
const WORDS = [23, 16, 14, 15, 13, 15, 12, 14, 17, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
