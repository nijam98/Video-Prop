// Dividen ASB bayar principal rumah, berbaloi ke tak? Watak abg + kak, latar langit dan CTA (s10) sama dengan video 32.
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
const belon = (x, y, p, t, txt = 'RM500') => G(x, y, p, `<path d="M0,120 V300" stroke="${INK}" stroke-width="8"/><path d="M-16,118 H16 L0,96 Z" fill="${UNGU}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><ellipse cy="-10" rx="186" ry="122" fill="${UNGU}" stroke="${INK}" stroke-width="13"/><path d="M-138,-44 Q-112,-92 -58,-100" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" opacity=".7"/>` + T(0, -14, 'ADVANCE', 66, '#fff') + T(0, 48, 'PAYMENT', 62, YEL) + nota500(0, 360, .62, Math.sin(t * 5) * 9, txt), Math.sin(t * 3) * 6);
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

const anakP = (x, y, p, naik, col, dy = 0) => G(x, y + dy, p, `<g transform="scale(1,${naik ? -1 : 1})"><path d="M-34,-96 H34 V10 H82 L0,106 L-82,10 H-34 Z" fill="${col}" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/></g>`);
const mangga = (x, y, p) => G(x, y, p, `<path d="M-46,-14 V-56 Q-46,-108 0,-108 Q46,-108 46,-56 V-14" stroke="${INK}" stroke-width="42" fill="none"/><path d="M-46,-14 V-56 Q-46,-108 0,-108 Q46,-108 46,-56 V-14" stroke="#D5DCE4" stroke-width="20" fill="none"/><rect x="-88" y="-24" width="176" height="138" rx="24" fill="${YEL}" stroke="${INK}" stroke-width="14"/><circle cy="32" r="18" fill="${INK}"/><path d="M0,34 V76" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>`);

/* ---------- alat video 32: bila sesuai beli rumah ---------- */
// Kalendar dengan rumah di dalam; c = 0..1 pangkah
const kalR = (x, y, p, txt, col, c = 0, rot = 0) => G(x, y, p, `<rect x="-205" y="-215" width="430" height="470" rx="34" fill="#000" opacity=".15"/>` + kotak(430, 470, '#fff', INK, 34, 13) + `<path d="M-215,-100 V-201 q0,-34 34,-34 H181 q34,0 34,34 V-100 Z" fill="${col}" stroke="${INK}" stroke-width="13"/>` +
  [-110, 110].map(k => `<rect x="${k - 15}" y="-276" width="30" height="88" rx="15" fill="#D5DCE4" stroke="${INK}" stroke-width="9"/>`).join('') + T(0, -128, txt, huruf(txt, 74, 380), '#fff') + house(0, 190, .54, col === BIRU ? '#4C8FD6' : '#E8503E') + (c > 0 ? silang(0, 30, c, 1.75) : ''), rot);
// Kad graf ekonomi turun naik
const kadEko = (x, y, p, c = 0, rot = 0) => G(x, y, p, `<rect x="-205" y="-215" width="430" height="470" rx="34" fill="#000" opacity=".15"/>` + kotak(430, 470, '#fff', INK, 34, 13) + T(0, -140, 'EKONOMI', 78, INK) + `<path d="M-160,-90 V180 H170" stroke="${INK}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-140,110 L-70,20 L-15,80 L50,-30 L90,20 L156,-66" stroke="${INK}" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-140,110 L-70,20 L-15,80 L50,-30 L90,20 L156,-66" stroke="${JINGGA}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + (c > 0 ? silang(0, 30, c, 1.75) : ''), rot);
const kadUji = (x, y, p, n, col, t) => G(x, y, p, kotak(290, 430, '#fff', INK, 38, 13) + T(0, -140, 'UJIAN', 68, INK) + `<g transform="translate(0,-26) scale(.86)">${nombor(0, 0, 1, n, col)}</g>` + mangga(0, 142, .62), Math.sin(t * 7 + +n) * 3);
const ikonK = {
  peguam: `<path d="M0,-66 V60 M-46,66 H46 M-70,-44 H70" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M-104,16 L-70,-44 L-36,16 Z M36,16 L70,-44 L104,16 Z" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-108,16 H-32 q-4,34 -38,34 q-34,0 -38,-34 Z M32,16 H108 q-4,34 -38,34 q-34,0 -38,-34 Z" fill="${YEL}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><circle cy="-66" r="14" fill="${YEL}" stroke="${INK}" stroke-width="8"/>`,
  nilai: `<g transform="translate(-14,64)">${house(0, 0, .28)}</g>` + kanta(28, -8, .66),
  mrta: `<path d="M0,-78 L76,-50 V6 Q70,56 0,82 Q-70,56 -76,6 V-50 Z" fill="${BIRU}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><path d="M-32,2 L-8,28 L36,-26" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  strata: `<g transform="translate(0,76)">${blok(0, 0, .33, 4)}</g>`,
  pintu: `<rect x="-46" y="-76" width="92" height="150" rx="8" fill="#B57B4B" stroke="${INK}" stroke-width="11"/><circle cx="24" cy="4" r="9" fill="${YEL}" stroke="${INK}" stroke-width="5"/><path d="M-26,-54 H26 V-22 H-26 Z" fill="#BFE6FF" stroke="${INK}" stroke-width="7"/>`,
  tanah: `<path d="M-100,56 L-58,-18 H58 L100,56 Z" fill="#9BD586" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><path d="M0,14 q-44,-44 -44,-70 a44,44 0 0 1 88,0 q0,26 -44,70 Z" fill="${DARAH}" stroke="${INK}" stroke-width="10"/><circle cy="-54" r="16" fill="#fff" stroke="${INK}" stroke-width="6"/>`,
  air: `<path d="M0,-80 Q58,-6 58,28 A58,54 0 0 1 -58,28 Q-58,-6 0,-80 Z" fill="#6EC3F4" stroke="${INK}" stroke-width="12"/><path d="M-30,30 q4,26 28,30" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/>`,
};
const kadK = (x, y, p, txt, ik, rot = 0) => G(x, y, p, `<rect x="-140" y="-128" width="300" height="292" rx="34" fill="#000" opacity=".14"/>` + kotak(296, 284, '#fff', INK, 34, 12) + `<g transform="translate(0,-34)">${ik}</g>` + T(0, 110, txt, huruf(txt, 52, 264), INK), rot);
// Surat LOAN LULUS dengan cap
const suratL = (x, y, p, c, rot = 0) => G(x, y, p, `<rect x="-236" y="-270" width="500" height="570" rx="22" fill="#000" opacity=".15"/>` + kotak(490, 560, '#FFFDF6', INK, 22, 13) + `<rect x="-245" y="-280" width="490" height="130" rx="22" fill="${BIRU}" stroke="${INK}" stroke-width="13"/>` + T(0, -194, 'SURAT LOAN', 68, '#fff') + [-90, -40, 10].map((v, i) => `<path d="M-190,${v} H${i === 2 ? 40 : 190}" stroke="#D9CFB8" stroke-width="18" stroke-linecap="round"/>`).join('') + (c > 0 ? G(0, 136, c, kotak(400, 150, '#fff', GREEN, 26, 17) + T(0, 38, 'LULUS!', 106, GREEN), -7) : ''), rot);
const bilK = (x, y, s, rot) => G(x, y, s, `<path d="M-92,-128 H92 V112 l-30,20 l-31,-20 l-31,20 l-31,-20 l-31,20 l-30,-20 Z" fill="#fff" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>${T(0, -52, 'BIL', 76, DARAH)}<path d="M-58,-14 H58 M-58,20 H58 M-58,54 H18" stroke="#C9C1B4" stroke-width="12" stroke-linecap="round"/>`, rot);
const hujanBil = (t, t0) => { let s = ''; for (let i = 0; i < 13; i++) { const q = (t - t0) * (1.25 + rnd(i) * .5) - i * .07; if (q > 0) s += bilK(80 + (i * 397 % 920), lerp(-160, 1150 + rnd(i + 4) * 130, easeIn(clamp(q * 1.3)) ** .5), .92, (rnd(i + 8) - .5) * 60 + Math.sin(t * 5 + i) * 4); } return s; };
// Donat gaji; q = bahagian untuk rumah
const donatG = (x, y, p, q, col) => { const C = 2 * Math.PI * 190; return G(x, y, p, `<circle r="272" fill="#000" opacity=".12" cx="8" cy="14"/><circle r="266" fill="#fff" stroke="${INK}" stroke-width="14"/><circle r="190" fill="none" stroke="#E4DED2" stroke-width="104"/><circle r="190" fill="none" stroke="${col}" stroke-width="104" stroke-dasharray="${f(C * q)} ${f(C)}" transform="rotate(-90)"/><circle r="246" fill="none" stroke="${INK}" stroke-width="7"/><circle r="136" fill="#fff" stroke="${INK}" stroke-width="9"/>${T(0, 18, Math.round(q * 100) + '%', 104, col)}${T(0, 72, 'GAJI', 46, INK)}`); };
const tukul = (x, y, s, rot) => G(x, y, s, `<path d="M0,10 V170" stroke="${INK}" stroke-width="42" stroke-linecap="round"/><path d="M0,10 V170" stroke="#B57B4B" stroke-width="22" stroke-linecap="round"/><rect x="-98" y="-58" width="196" height="104" rx="22" fill="#8A5A3B" stroke="${INK}" stroke-width="13"/><path d="M-62,-54 V42 M62,-54 V42" stroke="${YEL}" stroke-width="16"/>`, rot);
const simpan = (x, y, p, rot = 0) => G(x, y, p, `<path d="M-70,-104 H70 q16,0 16,16 V112 L0,52 L-86,112 V-88 q0,-16 16,-16 Z" fill="${YEL}" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/>`, rot);
const semakan = (y, p, n, txt, tk) => G(540, y, p, `<rect x="-452" y="-58" width="920" height="134" rx="32" fill="#000" opacity=".14"/>` + kotak(910, 128, '#fff', INK, 32, 12) + `<circle cx="-380" r="42" fill="${DARAH}" stroke="${INK}" stroke-width="8"/>${T(-380, 19, n, 54, '#fff')}<text x="-314" y="24" font-size="68" font-weight="700" fill="${INK}" font-family="${FONT}">${txt}</text>`) + (tk > 0 ? betul(918, y, tk, 48) : '');

/* ---------- alat video 33: dividen ASB ---------- */
// Agihan ASB sebenar (sen seunit): [tahun, kadar untuk semua unit, bonus tambahan 30,000 unit pertama sahaja]
const ASB = [[2018, 7, 0], [2019, 5.5, 0], [2020, 4.25, .75], [2021, 5, 0], [2022, 4.6, .5], [2023, 5.25, 0], [2024, 5.75, 0], [2025, 5.75, 0], [2026, 6, 0]];
const teksKiri = (x, y, txt, sz, col, anc = 'start') => `<text x="${f(x)}" y="${f(y)}" text-anchor="${anc}" font-size="${sz}" font-weight="700" fill="${col}" font-family="${FONT}">${txt}</text>`;
// Carta tiang; q = 0..1 naik, h(i) = warna atau null
const carta = (y, p, q, warna, tajuk) => G(540, y, p, `<rect x="-478" y="-298" width="972" height="622" rx="38" fill="#000" opacity=".14"/>` + kotak(964, 610, '#fff', INK, 38, 13) + T(0, -238, tajuk, 48, INK) + teksKiri(446, -184, 'Garis putus: bonus 30,000 unit pertama', 29, '#7E7468', 'end') + `<path d="M-448,216 H448" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>` +
  ASB.map(([th, v, b], i) => { const x = -400 + i * 100, k = easeOut(clamp(q * 2.2 - i * .13)), H = v * 54 * k, B = b * 54 * k, c = warna(th); return `<rect x="${x - 39}" y="${f(212 - H)}" width="78" height="${f(H)}" rx="8" fill="${c}" stroke="${INK}" stroke-width="7"/>` + (b && k > .05 ? `<rect x="${x - 39}" y="${f(212 - H - B)}" width="78" height="${f(B)}" rx="6" fill="#fff" stroke="${INK}" stroke-width="5" stroke-dasharray="9 7"/>` : '') + (k > .9 ? T(x, 212 - H - B - 14, v.toFixed(2), 36, c === '#C9D3DE' ? INK : c) : '') + T(x, 262, "'" + String(th).slice(2), 40, INK); }).join(''));
const KELABU = '#C9D3DE';
// Dua tiang kadar, 88px setiap 1%
const tiang2 = (x, v, col, lab, p, atas) => { const h = v * 88; return p <= 0 ? '' : `<g transform="translate(${x},1184) scale(1,${f(p * 100) / 100})"><rect x="-130" y="${f(-h)}" width="260" height="${f(h)}" rx="20" fill="${col}" stroke="${INK}" stroke-width="14"/><rect x="-108" y="${f(-h + 22)}" width="26" height="${f(h - 44)}" rx="13" fill="#fff" opacity=".28"/>${T(8, -h + 108, atas, 96, '#fff')}${T(0, -30, lab, huruf(lab, 60, 220), '#fff')}</g>`; };
const guniASB = (x, y, k, t) => bigSack(x, y, k, ['DIVIDEN', 'ASB'], GREEN, '#23824F', 1 + .02 * Math.sin(t * 9), 78);
const guniH = (x, y, k, sq = 1) => bigSack(x, y, k, ['HUTANG', 'RUMAH'], MERAH, '#C9473A', sq, 78);
const perisai = (x, y, s) => G(x, y, s, ikonK.mrta);
const kira2 = (y, p, a, b, col, w = 900, rot = 0) => kadHarga(540, y, p, a, b, col, w, rot);
// Graf RM3,000 dalam ASB pada 5% setahun; q = 0..1 (30 tahun)
const graf = (p, q) => { const X = a => -350 + a * 25.4, Y = v => 200 - v / 13000 * 400, th = 30 * q; let d = ''; for (let a = 0; a <= th + 1e-6; a += .5) d += `${a ? 'L' : 'M'}${f(X(a))},${f(Y(3000 * 1.05 ** a))} `; const v = 3000 * 1.05 ** th;
  return G(540, 745, p, `<rect x="-458" y="-298" width="932" height="622" rx="38" fill="#000" opacity=".14"/>` + kotak(924, 610, '#fff', INK, 38, 13) + `<path d="${d}L${f(X(th))},200 L${X(0)},200 Z" fill="${GREEN}" opacity=".25"/><path d="M-370,-230 V200 H430" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${INK}" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${GREEN}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${f(X(th))}" cy="${f(Y(v))}" r="22" fill="${YEL}" stroke="${INK}" stroke-width="9"/>` +
    T(-20, -150, rm(v), 124, GREEN, garisLuar) + T(-20, -90, `selepas ${Math.round(th)} tahun`, 46, INK, garisLuar) + T(X(0) + 20, 256, 'Mula', 42, INK) + T(X(15), 256, '15 tahun', 42, INK) + T(X(30) - 40, 256, '30 tahun', 42, INK)); };

/* ---------- babak ---------- */
function s1(t, w) {                          // HOOK: dividen ASB masuk, terus bayar rumah?
  const as = w(2), tr = w(3), rh = w(6), bb = w(7), tk = w(9);
  let s = langit() + hujanDuit(t + 2, 8);
  s += guniASB(318, 1184, 1.02 * (1 + .07 * punch(t, as)), t) + rumahS(772, 1184, 1.0 * (1 + .06 * punch(t, rh)));
  if (t > tr - .05) s += terbang(t, tr, 330, 800, 760, 860, 6);
  s += burst(318, 960, t, as, YEL, 260, 24) + burst(772, 960, t, rh, YEL, 280, 24);
  const x = t > bb - .06;
  s += pasang(t, .6, x ? 'surprised' : 'grin', x ? 'surprised' : 'grin', x ? pk(t) : cheer(t, 13), x ? pk(t, 1) : cheer(t + .1, 13), hop(t, 13, 24), hop(t + .1, 13, 24), 118, 962);
  if (x) s += soal(t, [[170, 640, 120], [910, 640, 120]]) + burst(540, 470, t, tk, YEL, 430, 30);
  return s + (x ? cop(540, 462, t, bb, 'BERBALOI KE TAK?', DARAH, 80, -3) : cop(540, 462, 1, 0, 'BAYAR PRINCIPAL?', BIRU, 78, -3));
}
function s2(t, w) {                          // fakta 2026: 6.00 sen, carta 2018-2026, RM50,000 -> RM3,000
  const dv = w(2), en = w(8), su = w(10), pl = w(11), tj = w(14), sm = w(16), rb = w(19), dp = w(20), tg = w(21);
  let s = langit();
  if (t < dv - .06) return s + pasang(t, 1.08, 'confident', 'surprised', tunjuk(t), pk(t, 1), hop(t, 13, 24), hop(t + .1, 13, 24), 320, 760) + cop(540, 480, t, .02, 'FAKTA DULU!', DARAH, 120, -4);
  if (t < pl - .06) {
    s += G(540, 800, pop(t + .05, dv - .06, .2) * (1 + .07 * punch(t, en)), `<rect x="-398" y="-236" width="820" height="500" rx="54" fill="#000" opacity=".15"/>` + kotak(810, 490, GREEN, INK, 54, 15) + T(0, -138, 'DIVIDEN ASB 2026', 72, YEL) + (t > en - .06 ? G(0, 40, hentak(t, en), T(0, 50, '6.00 SEN', 184, '#fff')) : T(0, 90, '?', 220, '#fff')) + (t > su - .1 ? T(0, 190, 'seunit', 76, '#fff') : ''), Math.sin(t * 4) * 1.5);
    return s + burst(540, 800, t, en, YEL, 420, 32) + pasang(t, .62, 'grin', 'grin', cheer(t, 13), cheer(t + .1, 13), hop(t, 12, 24), hop(t + .1, 12, 24), 130, 950) + (t > en - .05 ? confetti(t, en, 50, 540, 800) : '');
  }
  if (t < sm - .06) {
    s += carta(760, pop(t + .06, pl - .06, .2), seg(t, pl - .15, pl + .85), th => th === 2026 ? GREEN : KELABU, 'Dividen ASB, sen seunit') + burst(940, 600, t, tj, YEL, 130, 20);
    return s + pasang(t, .5, 'grin', 'surprised', cheer(t, 13), tunjuk(t, .4), hop(t, 12, 16), hop(t + .1, 12, 16), 110, 970) + (t > tj - .3 ? cop(540, 1230, t, tj - .15, '7 TAHUN!', GREEN, 118, -3) : cop(540, 1230, t, pl, 'TERTINGGI', GREEN, 104, 2));
  }
  s += kira2(480, pop(t + .05, sm - .06, .2) * (1 + .06 * punch(t, rb)), 'Simpanan ASB', 'RM50,000', BIRU, 940, -1) + G(540, 634, pop(t, rb + .1, .18), T(0, 30, '× 6 sen', 84, INK, garisLuar));
  s += t > dp - .06 ? hargaBesar(540, 850, hentak(t, tg - .08), 'RM3,000', GREEN, 'dividen setahun') + burst(540, 850, t, tg, YEL, 420, 30) + confetti(t, tg, 44, 540, 850) : '';
  return s + pasang(t, .56, 'grin', 'grin', cheer(t, 13), cheer(t + .1, 13), hop(t, 13, 22), hop(t + .1, 13, 22), 230, 850);
}
function s3(t, w) {                          // pilihan 1: potong principal, jimat RM7,440
  const tg = w(2), pt = w(5), pr = w(6), ln = w(7), rb = w(10), jm = w(11), tj = w(14);
  let s = langit();
  if (t < tg - .06) return s + besarNo(t, '1', 'PRINCIPAL', DARAH);
  if (t < ln - .06) {
    const q = easeIn(seg(t, pt - .3, pt)), hit = t > pt;
    s += guniH(700, 1184, 1.25 * (hit ? .9 : 1), hit ? 1 - .22 * punch(t, pt, 1, 7) : 1);
    s += hit ? cop(700, 700, t, pt, '− RM3,000', GREEN, 84, -5) + burst(700, 940, t, pt, YEL, 330, 28) : nota500(lerp(290, 660, q), lerp(700, 900, q), 1.02 * pop(t + .05, tg - .06, .2), -6 + q * 30, 'RM3,000');
    return s + pasang(t, .66, 'confident', 'grin', tunjuk(t), cheer(t, 13), hop(t, 12, 20), hop(t + .1, 12, 20), 200, 975) + (t > pr - .06 ? cop(540, 470, t, pr, 'POTONG PRINCIPAL', DARAH, 76, -3) : '');
  }
  s += kira2(455, pop(t + .05, ln - .06, .2) * (1 + .06 * punch(t, rb)), 'Loan rumah', 'RM300,000', BIRU, 940, -1) + (t > ln + .3 ? kira2(632, pop(t, ln + .3, .2), 'Tambah bayar', 'RM3,000', INK, 940, 1) : '');
  s += t > jm - .06 ? hargaBesar(540, 890, hentak(t, jm), count(t, jm, tj - jm + .1, 7440), GREEN, 'faedah dijimatkan') + burst(540, 890, t, tj, YEL, 430, 32) + confetti(t, tj, 50, 540, 880) : '';
  return s + pasang(t, .53, 'grin', 'grin', cheer(t, 13), cheer(t + .1, 13), hop(t, 13, 20), hop(t + .1, 13, 20), 230, 850);
}
function s4(t, w) {                          // pilihan 2: biar dalam ASB, untung RM9,966 pada 5%
  const br = w(2), as = w(5), tg = w(6), th = w(8), kd = w(9), lp = w(10), ut = w(12), sp = w(14);
  let s = langit();
  if (t < br - .06) return s + besarNo(t, '2', 'SIMPAN ASB', GREEN);
  if (t < tg - .06) {
    s += guniASB(540, 1184, 1.4 * pop(t + .05, br - .06, .2) * (1 + .06 * punch(t, as)), t) + burst(540, 900, t, as, YEL, 360, 28);
    return s + pasang(t, .8, 'grin', 'grin', cheer(t, 12), cheer(t + .1, 12), hop(t, 12, 20), hop(t + .1, 12, 20), 140, 940) + cop(540, 470, t, br, 'BIAR JE!', GREEN, 124, -3);
  }
  const q = easeIO(seg(t, tg, ut - .05));
  s += graf(pop(t + .05, tg - .06, .2), q) + (t > lp - .06 && t < ut - .06 ? cop(540, 1236, t, lp, 'ANDAIAN 5%', BIRU, 92, 2) : '');
  s += pasang(t, .47, 'grin', 'grin', t > ut ? cheer(t, 13) : tunjuk(t), cheer(t + .1, 13), hop(t, 12, 20), hop(t + .1, 12, 20), 100, 980);
  return s + (t > ut - .06 ? cop(540, 1236, t, ut, 'UNTUNG RM9,966', GREEN, 78, -3) + burst(540, 1236, t, sp, YEL, 430, 30) + confetti(t, ut, 50, 540, 850) : '');
}
function s5(t, w) {                          // kenapa: 4.2% lawan 6%
  const ln = w(1), em = w(4), dv = w(8), en = w(9), at = w(11), as = w(13), mg = w(14);
  let s = langit();
  if (t < ln - .06) return s + pasang(t, 1.1, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 14, 26), hop(t + .1, 14, 26), 330, 750) + cop(540, 470, t, .02, 'KENAPA?', DARAH, 140, -4);
  s += tiang2(345, 4.2, DARAH, 'LOAN', pop(t + .02, ln - .06, .3) * (1 + .05 * punch(t, em)), '4.2%') + burst(345, 1000, t, em, YEL, 240, 22);
  s += tiang2(735, 6, GREEN, 'ASB', pop(t, dv - .06, .3) * (1 + .06 * punch(t, en) + .06 * punch(t, mg)), '6%') + burst(735, 900, t, en, YEL, 270, 24);
  if (t > dv) s += vs(540, 1010, .62 * pop(t, dv + .15, .2), t);
  const m = t > as - .06;
  s += pasang(t, .56, m ? 'grin' : 'surprised', 'grin', m ? cheer(t, 13) : pk(t), cheer(t + .1, 13), hop(t, 12, m ? 24 : 12), hop(t + .1, 12, 24), 105, 975);
  return s + (m ? cop(540, 470, t, as, 'ASB MENANG!', GREEN, 116, -3) + burst(540, 470, t, mg, YEL, 420, 28) + confetti(t, mg, 56, 735, 700) : t > at - .06 ? cop(540, 470, t, at, 'ATAS KERTAS', INK, 100, 2) : '');
}
function s6(t, w) {                          // dividen tak dijamin; 2020 hanya 4.25
  const ig = w(1), dv = w(2), tk = w(3), dj = w(4), pn = w(5), jt = w(6), em = w(8), pt = w(13), jm = w(15), ps = w(17);
  let s = langit();
  if (t < pn - .06) {
    s += merahL(.08 + .05 * Math.sin(t * 13)) + amaran(540, 830, 1.35 * pop(t + .1, 0, .2) * (1 + .07 * punch(t, ig)), Math.sin(t * 9) * 4) + burst(540, 830, t, ig, YEL, 400, 30);
    return s + pasang(t, .78, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 13, 18), hop(t + .1, 13, 18), 140, 940) + (t > dv - .06 ? cop(540, 1240, t, tk, 'TAK DIJAMIN!', DARAH, 112, -3) + burst(540, 1240, t, dj, YEL, 420, 26) : cop(540, 470, t, .02, 'TAPI INGAT!', DARAH, 120, -3));
  }
  if (t < pt - .06) {
    s += merahL(.1) + carta(760, pop(t + .06, pn - .06, .2), seg(t, pn - .15, pn + .6), th => th === 2020 ? DARAH : KELABU, 'Dividen ASB, sen seunit');
    if (t > jt - .06) s += anak(340, 586 + Math.sin(t * 10) * 8, .5 * pop(t, jt - .06, .2)).replace(GREEN, DARAH) + burst(340, 790, t, em, DARAH, 170, 22);
    return s + pasang(t, .5, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 12, 14), hop(t + .1, 12, 14), 110, 970) + airmata(110, 1366, .5, t, jt) + airmata(970, 1366, .5, t, jt) + (t > em - .06 ? cop(540, 1236, t, em, '4.25 SEN', DARAH, 124, -3) : cop(540, 1236, t, pn, 'TAHUN 2020', INK, 98, 2));
  }
  s += rumahS(540, 1184, 1.2, pop(t + .05, pt - .06, .2)) + (t > jm - .06 ? perisai(540, 990, 2.7 * hentak(t, jm)) + burst(540, 990, t, jm, YEL, 330, 28) : '');
  return s + pasang(t, .74, 'grin', 'grin', cheer(t, 12), cheer(t + .1, 12), hop(t, 12, 22), hop(t + .1, 12, 22), 135, 945) + (t > jm - .06 ? cop(540, 470, t, ps - .2, 'LEBIH PASTI!', GREEN, 112, -3) : cop(540, 470, t, pt, 'POTONG PRINCIPAL', DARAH, 76, 2));
}
function s7(t, w) {                          // bila berbaloi: loan > dividen, atau nak cepat bebas hutang
  const bb = w(2), pr = w(4), kd = w(5), ln = w(7), lb = w(8), dv = w(11), at = w(12), cp = w(15), bs = w(16), ht = w(17);
  let s = langit();
  if (t < kd - .06) {
    s += rumahS(540, 1184, 1.2 * (1 + .05 * punch(t, pr))) + soal(t, [[165, 700, 135], [915, 700, 135]]) + burst(540, 900, t, bb, YEL, 380, 28);
    return s + pasang(t, .8, 'surprised', 'confident', pk(t), tunjuk(t, .4), hop(t, 12, 20), hop(t + .1, 12, 20), 145, 935) + cop(540, 470, t, .02, 'BILA BERBALOI?', DARAH, 98, -3);
  }
  if (t < at - .06) {
    s += tiang2(345, 6, DARAH, 'LOAN', pop(t + .04, ln - .2, .3) * (1 + .06 * punch(t, lb)), '') + tiang2(735, 4.2, GREEN, 'DIVIDEN', pop(t, dv - .3, .3), '') + (t > lb - .06 ? anakP(345, 850, 1.35 * pop(t, lb - .06, .2), true, YEL, Math.sin(t * 10) * 14) : '') + burst(345, 850, t, lb, YEL, 260, 24);
    s += pasang(t, .56, 'confident', 'grin', tunjuk(t), cheer(t, 12), hop(t, 12, 16), hop(t + .1, 12, 16), 105, 975) + nombor(130, 470, .62 * pop(t, kd - .06, .2), '1', DARAH);
    return s + cop(590, 470, t, lb, 'LOAN LEBIH TINGGI', DARAH, 68, -2);
  }
  const b = t > bs - .06;
  s += rumahS(540, 1184, 1.2, pop(t + .05, at - .06, .2)) + (b ? betul(540, 1000, 1.7 * hentak(t, bs), 90) + burst(540, 1000, t, ht, YEL, 340, 30) + confetti(t, bs, 60, 540, 850) : guniH(540, 860, .92 * pop(t + .02, at - .06, .2)));
  s += pasang(t, .78, b ? 'grin' : 'surprised', b ? 'grin' : 'surprised', b ? cheer(t, 14) : pk(t), b ? cheer(t + .1, 14) : pk(t, 1), hop(t, 13, b ? 30 : 14), hop(t + .1, 13, b ? 30 : 14), 140, 940) + nombor(130, 470, .62 * pop(t, at - .06, .2), '2', DARAH);
  return s + (b ? cop(590, 470, t, bs, 'BEBAS HUTANG!', GREEN, 86, -3) : '');
}
function s8(t, w) {                          // beritahu bank supaya masuk principal, bukan advance
  const by = w(2), bt = w(3), bk = w(4), un = w(5), pt = w(7), pr = w(8), kl = w(9), jd = w(12), ad = w(14);
  let s = langit();
  if (t < un - .06) return s + bankS(540, 1.5, pop(t + .1, 0, .2) * (1 + .05 * punch(t, bk))) + burst(540, 850, t, bk, YEL, 420, 30) + pasang(t, .74, 'confident', 'confident', tunjuk(t), tunjuk(t, .4), hop(t, 12, 20), hop(t + .1, 12, 20), 140, 940) + (t > bt - .06 ? cop(540, 440, t, bt, 'BERITAHU BANK!', DARAH, 92, -3) : '');
  if (t < kl - .06) {
    s += surat(540, 800, 1.06 * pop(t + .05, un - .06, .2), Math.sin(t * 4) * 2, hentak(t, pr)).replace('Bayaran lebih RM500', 'Bayaran lebih RM3,000').replace('PRINSIPAL', 'PRINCIPAL') + burst(660, 1010, t, pr, YEL, 240, 24);
    return s + pasang(t, .72, 'grin', 'grin', cheer(t, 12), cheer(t + .1, 12), hop(t, 12, 22), hop(t + .1, 12, 22), 130, 950) + (t > pt - .06 ? cop(540, 1262, t, pt, 'POTONG PRINCIPAL', GREEN, 76, -3) : '');
  }
  s += merahL(.1) + belon(540, 640 - easeOut(seg(t, jd, ad + .8)) * 60, 1.2 * pop(t + .04, kl - .06, .22), t, 'RM3,000') + burst(540, 640, t, ad, YEL, 360, 26);
  return s + pasang(t, .72, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 13, 16), hop(t + .1, 13, 16), 135, 945) + (t > ad - .3 ? cop(540, 1255, t, ad - .1, 'ADVANCE JE!', DARAH, 112, -3) : '');
}
function s9(t, w) {                          // kesimpulan + save
  const ln = w(1), mu = w(2), as = w(4), kj = w(5), nk = w(6), tn = w(7), pt = w(8), pr = w(9), sv = w(10), vd = w(11);
  let s = langit();
  if (t < ln - .06) return s + pasang(t, 1.08, 'grin', 'grin', tunjuk(t), tunjuk(t, .4), hop(t, 13, 24), hop(t + .1, 13, 24), 320, 760) + cop(540, 480, t, .02, 'KESIMPULAN', BIRU, 116, -3);
  const v = t > sv - .06, ikG = `<g transform="translate(0,74) scale(.36)">${bigSack(0, 0, 1, ['ASB'], GREEN, '#23824F', 1, 130)}</g>`, ikR = `<g transform="translate(0,66)">${house(0, 0, .3)}</g>`;
  s += pilihan(286, 610, pop(t + .05, ln - .06, .2) * (1 + .06 * punch(t, mu)), '', 'LOAN MURAH', ikG, BIRU, -2, 62) + (t > as - .06 ? cop(296, 885, t, as, 'BIAR DALAM ASB', GREEN, 42, -2) + burst(286, 640, t, kj, YEL, 260, 22) : '');
  s += t > nk - .06 ? pilihan(794, 610, pop(t, nk - .06, .2) * (1 + .06 * punch(t, tn)), '', 'NAK TENANG', ikR, DARAH, 2, 62) + (t > pt - .06 ? cop(784, 885, t, pt, 'POTONG PRINCIPAL', DARAH, 38, 2) + burst(794, 640, t, pr, YEL, 260, 22) : '') : '';
  s += pasang(t, .56, 'grin', 'grin', cheer(t, 14), cheer(t + .1, 14), hop(t, 13, 24), hop(t + .1, 13, 24), 230, 850);
  if (v) s += simpan(540, 1075, 1.25 * hentak(t, sv) * (1 + .08 * punch(t, vd)), Math.sin(t * 9) * 5) + burst(540, 1075, t, sv, YEL, 260, 24);
  return s + (v ? cop(540, 1270, t, vd - .05, 'SAVE VIDEO!', DARAH, 104, -3) : '');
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
  [[-1, () => two('DIVIDEN ASB', 'BAYAR RUMAH?', BIRU)], [7, () => two('JOM KIRA', 'BERBALOI KE TAK', DARAH)]],
  [[-1, () => two('ASB 2026', '6.00 SEN SEUNIT', GREEN)], [11, () => two('PALING TINGGI', 'DALAM 7 TAHUN', GREEN)], [16, () => two('CONTOH', 'SIMPAN RM50,000', BIRU)]],
  [[-1, () => two('PILIHAN 1', 'POTONG PRINCIPAL', DARAH)], [11, () => two('SEPANJANG LOAN', 'JIMAT RM7,440', GREEN)]],
  [[-1, () => two('PILIHAN 2', 'BIAR DALAM ASB', GREEN)], [6, () => two('RM3,000 KEKAL', '30 TAHUN', GREEN)]],
  [[-1, () => two('ASB LAWAN LOAN', 'KENAPA?', BIRU)], [1, () => two('BANDING KADAR', 'LOAN VS ASB', BIRU)]],
  [[-1, () => two('ADA SATU', 'RISIKO', DARAH)], [5, () => two('TAHUN 2020', 'DIVIDEN JATUH', DARAH)], [13, () => two('KELEBIHAN', 'POTONG PRINCIPAL', GREEN)]],
  [[-1, () => two('POTONG PRINCIPAL', 'BILA SESUAI?', BIRU)], [5, () => two('SEBAB 1', 'KADAR LOAN TINGGI', DARAH)], [12, () => two('SEBAB 2', 'NAK BEBAS HUTANG', GREEN)]],
  [[-1, () => two('SEBELUM BAYAR', 'BACA NI DULU', DARAH)], [9, () => two('KALAU TAK CAKAP', 'DUIT JADI ADVANCE', DARAH)]],
  [[-1, () => two('ASB ATAU RUMAH?', 'IKUT TUJUAN', BIRU)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, 'Dapat <b>dividen ASB!</b>'], [3, 'Terus bayar'], [5, '<b>principal rumah?</b>'], [7, '<b>BERBALOI</b> ke tak?']],
  [[0, '<b>FAKTA</b> dulu!'], [2, 'Dividen <b>2026</b>'], [8, '<b>6 SEN</b> seunit!'], [11, '<b>Paling tinggi</b>'], [13, 'dalam <b>7 tahun!</b>'], [16, 'Simpan <b>RM50,000</b>'], [20, 'dapat <b>RM3,000!</b>']],
  [[0, '<b>PILIHAN 1!</b>'], [2, '<b>RM3,000</b> tu'], [5, 'potong <b>PRINCIPAL!</b>'], [7, 'Loan <b>RM300,000</b>'], [11, 'jimat <b>faedah</b>'], [13, 'lebih <b>RM7,000!</b>']],
  [[0, '<b>PILIHAN 2!</b>'], [2, 'Biar je dalam <b>ASB!</b>'], [6, '<b>30 tahun</b>'], [9, 'kadar <b>5%</b>'], [12, '<b>UNTUNG</b> hampir'], [14, '<b>RM10,000!</b>']],
  [[0, '<b>KENAPA?</b>'], [1, 'Loan rumah sekitar'], [4, '<b>4.2%!</b>'], [8, 'Dividen <b>6%!</b>'], [11, 'Atas kertas'], [13, '<b>ASB MENANG!</b>']],
  [[0, 'Tapi <b>INGAT!</b>'], [2, 'Dividen <b>TAK DIJAMIN!</b>'], [5, 'Pernah <b>jatuh</b> ke'], [8, '<b>4.25 SEN!</b>'], [13, 'Potong <b>principal</b>'], [15, 'jimat <b>LEBIH PASTI!</b>']],
  [[0, 'Jadi bila <b>berbaloi</b>'], [3, 'potong <b>principal?</b>'], [5, 'Bila <b>kadar loan</b>'], [8, '<b>lebih tinggi</b>'], [10, 'dari <b>dividen!</b>'], [12, 'Atau nak cepat'], [16, '<b>BEBAS HUTANG!</b>']],
  [[0, 'Kalau nak bayar'], [3, '<b>beritahu BANK!</b>'], [5, 'Ini untuk'], [7, '<b>potong principal!</b>'], [9, 'Kalau tak'], [11, 'boleh jadi bayaran'], [14, '<b>ADVANCE</b> je!']],
  [[0, '<b>KESIMPULAN?</b>'], [1, '<b>Loan murah</b>'], [3, 'biar <b>ASB kerja!</b>'], [6, 'Nak <b>tenang</b>'], [8, 'potong <b>principal!</b>'], [10, '<b>SAVE</b> video ni!']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const DISC = ['Contoh kiraan untuk ilmu umum, bukan nasihat kewangan.', 'Dividen ASB 2026: 6.00 sen seunit (ASNB, 17 Dis 2026).<br>RM50,000 disimpan penuh Januari hingga Disember, sebelum zakat.', 'Contoh: loan RM300,000, 30 tahun, 4.2% setahun.<br>RM3,000 dibayar sekali di awal loan, ansuran kekal.', 'Andaian 5% setahun dan dividen tak dikeluarkan.<br>RM3,000 jadi RM12,966. Kadar sebenar berubah setiap tahun.',
  'Kadar iklan bank 3.55% hingga 4.75% (rates.my, 29 Dis 2026).<br>Semak kadar loan anda sendiri.', '2020: 4.25 sen, tak termasuk bonus tambahan 0.75 sen<br>untuk 30,000 unit pertama. Garis putus = bonus tambahan.', 'Gambaran sahaja, bukan kadar sebenar.<br>Simpan dana kecemasan dulu sebelum bayar lebih.', 'Syarat ikut bank dan jenis loan (term, semi flexi, full flexi).<br>Semak penyata selepas bayar.',
  'Panduan umum. ASB tertakluk syarat kelayakan ASNB.', 'Maklumat umum sahaja. Semak dengan bank dan ASNB.'];
const HITS = [[2, 6, 7, 9], [1, 8, 14, 19, 21], [1, 5, 10, 14], [1, 5, 10, 12, 14], [0, 4, 9, 13, 14], [1, 4, 6, 8, 15, 17], [2, 8, 11, 16], [4, 8, 14], [2, 4, 7, 9, 10], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
const WORDS = [10, 23, 16, 16, 15, 18, 18, 16, 13, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
