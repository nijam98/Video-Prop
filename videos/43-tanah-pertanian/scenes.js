// Bina rumah atas tanah pertanian. Kit, watak dan CTA sama dengan video 40.
// Masa aksi: K(i, 'perkataan#n') = saat perkataan itu disebut dalam babak i.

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
const bulan = (x, y, p, nm, ok, h = 0) => G(x, y, p * (1 + .12 * h), kotak(280, 300, '#fff', INK, 32, 12) + `<path d="M-140,-62 V-118 q0,-32 32,-32 H108 q32,0 32,32 V-62 Z" fill="${ok ? GREEN : DARAH}" stroke="${INK}" stroke-width="12"/>` + T(0, -82, nm, huruf(nm, 62, 232), '#fff')) + (ok ? betul(x, y + 42 * p, p, 70) : silang(x, y + 42 * p, p, .72));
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

/* ---------- alat video 36: bayar kurang ---------- */
const belonF = (...a) => belon(...a).replace('>ADVANCE<', '>FLOATING<').replace('>PAYMENT<', '>ACCOUNT<');
// Perjanjian pinjaman; q = 0..1 tandatangan, c = cap
const janji = (x, y, p, rot, q, c = 0) => G(x, y, p, `<rect x="-266" y="-310" width="560" height="660" rx="24" fill="#000" opacity=".15"/>` + kotak(550, 650, '#FFFDF6', INK, 24, 13) + `<rect x="-275" y="-325" width="550" height="164" rx="24" fill="${BIRU}" stroke="${INK}" stroke-width="13"/>` + T(0, -250, 'PERJANJIAN', 74, '#fff') + T(0, -186, 'PINJAMAN', 58, YEL) +
  [-104, -46, 12, 70].map((v, i) => `<path d="M-215,${v} H${[215, 170, 215, 60][i]}" stroke="#D9CFB8" stroke-width="18" stroke-linecap="round"/>`).join('') + `<path d="M-215,246 H30" stroke="${INK}" stroke-width="8"/><path d="M-200,210 q34,-96 62,0 q22,54 52,-30 q30,-58 56,22 q16,26 40,-14" stroke="${BLUE}" stroke-width="14" fill="none" stroke-linecap="round" stroke-dasharray="520" stroke-dashoffset="${f(520 * (1 - q))}"/>` + (c > 0 ? G(150, 206, c, `<circle r="84" fill="#fff" stroke="${GREEN}" stroke-width="13"/>${T(0, 19, 'SAH', 58, GREEN)}`, -14) : ''), rot);
// Jadual bayaran; a, b = baris muncul, q = 0..1 bar 30 tahun
const jadual = (x, y, p, rot, a, b, q, ha = 0, hb = 0) => { const br = (Y, k, l, v, col, h) => G(0, Y, k * (1 + .07 * h), `<rect x="-385" y="-60" width="770" height="120" rx="24" fill="${h > .05 ? '#FFF1C2' : '#F3ECD9'}" stroke="${INK}" stroke-width="8"/>` + teksKiri(-352, 20, l, 56, INK) + teksKiri(352, 25, v, 78, col, 'end'));
  return G(x, y, p, `<rect x="-425" y="-315" width="880" height="670" rx="38" fill="#000" opacity=".15"/>` + kotak(870, 660, '#fff', INK, 38, 14) + `<path d="M-435,-196 V-292 q0,-38 38,-38 H397 q38,0 38,38 V-196 Z" fill="${GREEN}" stroke="${INK}" stroke-width="14"/>` + T(0, -236, 'JADUAL BAYARAN', 78, '#fff') +
    br(-108, a, 'Tahun ni', 'RM1,200', BIRU, ha) + br(34, b, 'Tahun lain', 'RM1,100', JINGGA, hb) +
    `<rect x="-385" y="140" width="770" height="62" rx="31" fill="#E4DED2" stroke="${INK}" stroke-width="7"/>` + (q > 0 ? `<rect x="-385" y="140" width="${f(Math.max(62, 770 * q))}" height="62" rx="31" fill="${GREEN}" stroke="${INK}" stroke-width="7"/>` : '') + teksKiri(-380, 270, 'Mula', 48, INK) + teksKiri(380, 270, (q > 0 ? Math.round(30 * q) : 30) + ' tahun', 56, q >= 1 ? GREEN : INK, 'end'), rot); };
// Bar bayaran bulan ini: RM1,000 daripada RM1,200
const barB = (y, p, q) => G(540, y, p, `<rect x="-460" y="-150" width="940" height="330" rx="40" fill="#000" opacity=".15"/>` + kotak(930, 320, '#fff', INK, 40, 14) + teksKiri(-415, -72, 'Bulan ni', 60, INK) + teksKiri(415, -68, rm(1000 * q), 86, DARAH, 'end') +
  `<rect x="-415" y="-28" width="830" height="86" rx="26" fill="#FBD9D3" stroke="${INK}" stroke-width="8" stroke-dasharray="18 12"/><rect x="-415" y="-28" width="${f(Math.max(60, 830 * q * 10 / 12))}" height="86" rx="26" fill="#2EB872" stroke="${INK}" stroke-width="9"/>` + (q >= 1 ? T(346, 32, '?', 76, DARAH) : '') + teksKiri(-415, 122, 'Sepatutnya', 48, '#7E7468') + teksKiri(415, 124, 'RM1,200', 60, INK, 'end'));

/* ---------- alat video 37: siapa layak SJKP ---------- */
// Slip gaji / penyata bank; c = cap (teks, warna)
const slip = (x, y, p, rot, tajuk = 'SLIP GAJI', col = BIRU, isi = [['Gaji pokok', 'RM'], ['Elaun', 'RM'], ['Jumlah', 'RM']]) => G(x, y, p, `<rect x="-206" y="-250" width="440" height="540" rx="22" fill="#000" opacity=".15"/>` + kotak(430, 530, '#FFFDF6', INK, 22, 13) + `<rect x="-215" y="-265" width="430" height="122" rx="22" fill="${col}" stroke="${INK}" stroke-width="13"/>` + T(0, -184, tajuk, huruf(tajuk, 62, 370), '#fff') +
  isi.map(([a, b], i) => `<rect x="-180" y="${-108 + i * 112}" width="360" height="88" rx="16" fill="${i === isi.length - 1 ? '#E7F8EE' : '#F3ECD9'}" stroke="${INK}" stroke-width="6"/>` + teksKiri(-160, -50 + i * 112, a, 40, INK) + teksKiri(160, -48 + i * 112, b, 46, i === isi.length - 1 ? GREEN : BIRU, 'end')).join(''), rot);
const jubin = (x, y, p, h, col, rot = 0) => G(x, y, p, `<rect x="-104" y="-110" width="224" height="240" rx="40" fill="#000" opacity=".16"/>` + kotak(214, 230, col, INK, 40, 14) + T(0, 66, h, 190, '#fff'), rot);
const barisSJ = (y, p, h, txt, col, a) => G(540, y, p * (1 + .06 * a), kotak(800, 142, '#fff', INK, 34, 13) + `<rect x="-388" y="-58" width="126" height="116" rx="26" fill="${col}" stroke="${INK}" stroke-width="9"/>` + T(-325, 34, h, 98, '#fff') + teksKiri(-226, 28, txt, 82, col));
const COLSJ = [DARAH, BIRU, GREEN, JINGGA];
// Kad pengenalan umum (bukan reka bentuk MyKad sebenar)
const kadWN = (x, y, p, rot) => G(x, y, p, `<rect x="-300" y="-176" width="620" height="384" rx="36" fill="#000" opacity=".15"/>` + kotak(610, 370, '#D8F0FF', INK, 36, 13) + `<path d="M-305,-90 V-149 q0,-36 36,-36 H269 q36,0 36,36 V-90 Z" fill="${BIRU}" stroke="${INK}" stroke-width="13"/>` + T(0, -114, 'WARGANEGARA', 60, '#fff') + `<rect x="-262" y="-58" width="190" height="206" rx="20" fill="#fff" stroke="${INK}" stroke-width="9"/><clipPath id="kw"><rect x="-258" y="-54" width="182" height="198" rx="16"/></clipPath><g clip-path="url(#kw)">${abg({ x: -167, y: 440, s: .86, expr: 'grin' })}</g>` + T(110, 26, 'MALAYSIA', 66, INK) + [60, 100].map((v, i) => `<path d="M-30,${v} H${i ? 150 : 250}" stroke="#9FC4DA" stroke-width="16" stroke-linecap="round"/>`).join('') + betul(236, 118, p, 40), rot);
const rider = (x, y, s, t, expr = 'grin', roda = 1) => `<g transform="translate(${f(x)},${f(y - Math.abs(Math.sin(t * 16)) * 7)}) scale(${s})">` + `<g transform="translate(-158,-232)">${kotak(150, 142, GREEN, INK, 16, 11)}<path d="M-75,-26 H75" stroke="${INK}" stroke-width="7"/>${T(0, 40, 'FOOD', 44, '#fff')}</g>` + motor(0, 0, 1.12) + man({ x: -18, y: 4, s: .86, legs: false, shirt: JINGGA, expr, look: [.7, -.3], front: [112, 44, -1], back: [150, 60, -1] }).svg + `<g transform="translate(-18,-456)"><path d="M-92,14 Q-104,-100 0,-104 Q104,-100 92,14 Q88,-34 46,-40 H-46 Q-88,-34 -92,14 Z" fill="${DARAH}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M-30,-100 Q0,-72 30,-100" fill="none" stroke="#fff" stroke-width="12"/><path d="M-44,-42 H70 q34,2 40,20 H-40 Z" fill="${INK}"/></g>` + `<path d="M-24,-158 L34,-112 L22,-52" stroke="${INK}" stroke-width="44" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-24,-158 L34,-112 L22,-52" stroke="#4A5A6A" stroke-width="28" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + `</g>` + (roda ? [0, 1, 2].map(i => { const q = (t * 2.4 + i / 3) % 1; return `<path d="M${f(x - (250 + q * 190) * s)},${f(y - (60 + i * 90) * s)} h${f(-90 * s)}" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity="${f((1 - q) * 10) / 10}"/>`; }).join('') : '');
const cip = (x, y, p, txt, col, rot = 0) => G(x, y, p, kotak(txt.length * 40 + 84, 112, col, INK, 56, 11) + T(0, 23, txt, 64, '#fff'), rot);
const ejen = o => man({ shirt: '#2E8B7A', pants: '#3B4252', tie: YEL, ...o }).svg;
const ejenH = o => man({ shirt: '#2F5FA8', pants: '#3B4252', tie: RED, ...o }).svg;   // ejen hartanah
const kadPil = (x, y, p, a, b, ik, col, tk, rot) => G(x, y, p, `<rect x="-150" y="-214" width="322" height="458" rx="38" fill="#000" opacity=".14"/>` + kotak(318, 446, '#fff', INK, 38, 13) + `<g transform="translate(0,-34)">${ik}</g>` + (a ? T(0, 126, a, huruf(a, 64, 280), INK) + T(0, 190, b, huruf(b, 72, 280), col) : T(0, 172, b, huruf(b, 74, 290), col)), rot) + (tk > 0 ? betul(x + 98, y - 184, tk, 50) : '');

/* ---------- alat video 38: rumah pusaka ---------- */
const ampai = (x, y, k, col = '#6FA04E') => k <= .02 ? '' : `<path transform="translate(${f(x)},${f(y)}) scale(${f(k * 100) / 100})" d="M-74,6 Q-92,-46 -112,-66 Q-70,-54 -56,-20 Q-62,-86 -84,-122 Q-36,-86 -28,-28 Q-20,-104 6,-150 Q14,-88 12,-30 Q30,-86 70,-112 Q48,-64 44,-20 Q66,-50 106,-56 Q78,-30 72,6" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
// Rumah usang; a = bumbung dibaiki, c = cat, k = semak (1 penuh, 0 bersih), g = cermin mata hitam "handsome"
function rumahU(x, y, s, { a = 0, c = 0, k = 1, g = 0, p = 1 } = {}) {
  if (p <= 0) return '';
  const lama = c < .5, dd = mixHex('#A9A58F', '#FFF6E3', c), bb = mixHex('#75625C', '#E8503E', a), kaca = lama ? '#3E3A4A' : '#BFE6FF';
  let h = `<rect x="-200" y="-290" width="400" height="290" fill="${dd}" stroke="${INK}" stroke-width="8"/>`;
  if (c < 1) h += `<g opacity="${f((1 - c) * 10) / 10}"><path d="M-196,-286 H-70 Q-86,-236 -108,-250 Q-120,-196 -146,-232 Q-160,-150 -196,-196 Z M196,-4 V-96 Q168,-104 160,-56 Q130,-70 118,-4 Z" fill="#6E8458" opacity=".75"/><path d="M62,-286 l16,44 l-24,26 l22,40 M-70,-4 l12,-44 l-20,-26 l12,-34" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  h += `<path d="M-246,-280 L0,-470 L246,-280 Z" fill="${bb}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><circle cy="-350" r="32" fill="${kaca}" stroke="${INK}" stroke-width="6"/>`;
  if (a < 1) h += `<g opacity="${f((1 - a) * 10) / 10}"><path d="M84,-392 l30,14 l18,30 l34,6 l-10,34 l-40,-4 l-24,-22 l-26,2 l6,-30 Z" fill="#1E1B22" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-176,-306 h52 M-130,-342 h48 M-96,-306 h40" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M-32,-350 H32 M0,-382 V-318 M-22,-372 L22,-328 M22,-372 L-22,-328" stroke="#E9E3D6" stroke-width="3"/></g>`;
  h += `<g transform="rotate(${lama ? 5 : 0} -45 0)"><rect x="-45" y="-170" width="90" height="170" rx="6" fill="${mixHex('#6B523F', '#B57B4B', c)}" stroke="${INK}" stroke-width="7"/><circle cx="26" cy="-84" r="7" fill="#E2B53A" stroke="${INK}" stroke-width="3"/></g>` + (lama ? `<path d="M-66,-136 L66,-96 M-66,-60 L66,-104" stroke="${INK}" stroke-width="28" stroke-linecap="round"/><path d="M-66,-136 L66,-96 M-66,-60 L66,-104" stroke="#A9835C" stroke-width="15" stroke-linecap="round"/>` : '');
  for (const X of [-130, 130]) h += `<rect x="${X - 48}" y="-215" width="96" height="100" rx="6" fill="${kaca}" stroke="${INK}" stroke-width="7"/>` + (lama ? (X < 0 ? `<path d="M${X - 40},-207 l34,38 l-20,18 l30,30 M${X - 6},-169 l40,-20" stroke="#D8F0FF" stroke-width="5" fill="none"/>` : `<path d="M${X - 58},-190 L${X + 58},-146" stroke="${INK}" stroke-width="28" stroke-linecap="round"/><path d="M${X - 58},-190 L${X + 58},-146" stroke="#A9835C" stroke-width="15" stroke-linecap="round"/>`) : `<path d="M${X},-215 V-115 M${X - 48},-165 H${X + 48}" stroke="${INK}" stroke-width="5"/>`);
  if (k > .02) h += `<g opacity="${f(clamp(k * 1.5) * 10) / 10}"><path d="M-214,-282 q-20,80 6,128 q-26,60 4,110 M-150,-280 q22,50 0,92 q-10,40 8,66" stroke="${INK}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M-214,-282 q-20,80 6,128 q-26,60 4,110 M-150,-280 q22,50 0,92 q-10,40 8,66" stroke="#5F9148" stroke-width="7" fill="none" stroke-linecap="round"/>` + [[-222, -230], [-198, -170], [-222, -110], [-196, -60], [-136, -230], [-158, -176]].map(([X, Y], i) => `<ellipse cx="${X}" cy="${Y}" rx="19" ry="11" transform="rotate(${i % 2 ? 35 : -35} ${X} ${Y})" fill="#7CB35A" stroke="${INK}" stroke-width="5"/>`).join('') + `</g>`;
  if (g > 0) h += `<g transform="translate(0,${f(-165 - (1 - g) * 500)})"><path d="M-214,-58 H214 V-26 H-214 Z" fill="${INK}"/><path d="M-206,-50 H-40 L-54,38 Q-60,62 -92,62 H-154 Q-186,62 -192,38 Z M206,-50 H40 L54,38 Q60,62 92,62 H154 Q186,62 192,38 Z" fill="#1E1B22" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><path d="M-170,-24 L-140,34 M-140,-24 L-118,18 M76,-24 L106,34 M106,-24 L128,18" stroke="#8FA0C0" stroke-width="10" stroke-linecap="round"/></g>`;
  h += [[-236, 1], [-120, .62], [120, .66], [226, 1.08]].map(([X, z], i) => ampai(X, 8, k * z, i % 2 ? '#8BB65F' : '#6FA04E')).join('');
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(s * p * 1000) / 1000})">${h}</g>`;
}
const hantu = (x, y, p, t, k = 0) => G(x, y + Math.sin(t * 6 + k * 2) * 20, p, `<path d="M-70,86 V-18 a70,74 0 0 1 140,0 V86 l-24,-24 l-23,24 l-23,-24 l-23,24 l-23,-24 Z" fill="#fff" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><ellipse cx="-24" cy="-20" rx="12" ry="17" fill="${INK}"/><ellipse cx="24" cy="-20" rx="12" ry="17" fill="${INK}"/><ellipse cy="22" rx="17" ry="21" fill="${INK}"/><path d="M-70,16 q-34,-8 -40,-40 M70,16 q34,-8 40,-40" stroke="${INK}" stroke-width="13" fill="none" stroke-linecap="round"/>`, Math.sin(t * 5 + k) * 9);
const kelawar = (x, y, s, t) => { const v = Math.sin(t * 20) * 22; return G(x, y, s, `<path d="M0,16 Q-26,-6 -44,14 Q-62,${f(-16 - v)} -110,${f(-26 - v)} Q-74,${f(-62 - v)} -22,-14 L-14,-32 L0,-16 L14,-32 L22,-14 Q74,${f(-62 - v)} 110,${f(-26 - v)} Q62,${f(-16 - v)} 44,14 Q26,-6 0,16 Z" fill="${INK}"/>`); };
const senja = (a, t) => `<rect x="-200" y="-200" width="1480" height="1800" fill="#2A2358" opacity="${f(a * 100) / 100}"/><circle cx="200" cy="470" r="96" fill="#FFE9A8" stroke="${INK}" stroke-width="9"/><circle cx="172" cy="446" r="16" fill="#EBCB72"/><circle cx="226" cy="498" r="22" fill="#EBCB72"/>` + kelawar(420 + Math.sin(t * 2) * 60, 480 + Math.sin(t * 5) * 20, .72, t) + kelawar(840 - Math.sin(t * 2.4) * 60, 560 + Math.cos(t * 5) * 20, .9, t + 1);
const papanJ = (x, y, p, rot = 0) => G(x, y, p, papanJual, rot);
const geranN = (x, y, s, rot, nama, col, o = {}) => geranB(x, y, s, rot, [{ n: 'Pemilik:', z: 46 }, { n: nama, z: nama.length > 6 ? 54 : 62, col, teks: '#fff', p: o.p ?? 1 }]);
const ati = (x, y, p) => G(x, y, p, `<path d="M0,96 C-190,-30 -110,-170 0,-74 C110,-170 190,-30 0,96 Z" fill="${DARAH}" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/>`);
const titisan = (x, y, t, n = 3, h = 190) => Array.from({ length: n }, (_, i) => { const q = (t * 1.7 + i / n) % 1; return `<path transform="translate(${f(x + (i - 1) * 34)},${f(y + q * q * h)}) scale(1.7)" d="M0,-16 Q16,6 0,14 Q-16,6 0,-16 Z" fill="#6EC3F4" stroke="${INK}" stroke-width="4"/>`; }).join('');
const berus = (x, y, s, rot) => G(x, y, s, `<path d="M0,20 V180" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M0,20 V180" stroke="#B57B4B" stroke-width="16" stroke-linecap="round"/><path d="M0,20 V-10 H92 V-60" stroke="${INK}" stroke-width="16" fill="none"/><rect x="-92" y="-112" width="184" height="66" rx="22" fill="${YEL}" stroke="${INK}" stroke-width="12"/>`, rot);
const sabit = (x, y, s, rot) => G(x, y, s, `<path d="M0,40 V170" stroke="${INK}" stroke-width="38" stroke-linecap="round"/><path d="M0,40 V170" stroke="#B57B4B" stroke-width="20" stroke-linecap="round"/><path d="M-10,44 Q-40,-90 70,-128 Q160,-150 196,-60 Q140,-98 84,-76 Q14,-46 22,44 Z" fill="#D5DCE4" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>`, rot);
const dompet = (x, y, p, rot = 0) => G(x, y, p, `<path d="M-150,-70 H120 q30,0 30,30 V90 q0,30 -30,30 H-120 q-30,0 -30,-30 Z" fill="#8A5A3B" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/><path d="M-150,-70 q0,-34 34,-34 H100 V-70" fill="#A9784B" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/><rect x="66" y="-6" width="100" height="62" rx="20" fill="${YEL}" stroke="${INK}" stroke-width="11"/><circle cx="104" cy="25" r="11" fill="${INK}"/>${T(-44, 48, 'RM0', 84, '#fff')}`, rot);
const lalat = (x, y, t) => [0, 1].map(i => `<circle cx="${f(x + Math.sin(t * 7 + i * 3) * 70)}" cy="${f(y + Math.cos(t * 9 + i * 2) * 30)}" r="9" fill="${INK}"/>`).join('');
const perintah = (x, y, p, rot, c) => janji(x, y, p, rot, 1, c).replace('>PERJANJIAN<', '>PERINTAH<').replace('>PINJAMAN<', '>PEMBAHAGIAN<').replace(`fill="${BIRU}"`, `fill="${GREEN}"`);
const kes = (x, y, p, n, txt, col, ik, rot = 0) => G(x, y, p, `<rect x="-216" y="-250" width="450" height="540" rx="40" fill="#000" opacity=".15"/>` + kotak(440, 520, '#fff', INK, 40, 14) + ik + T(0, 206, txt, huruf(txt, 78, 390), col), rot) + nombor(x - 165 * p, y - 225 * p, p * .58, n, col);
const rancang = (x, y, p, arr) => G(x, y, p, `<rect x="-372" y="-232" width="766" height="500" rx="30" fill="#000" opacity=".15"/>` + kotak(756, 480, '#fff', INK, 30, 15) + T(0, -146, 'STRATEGI', 92, DARAH) + `<path d="M-200,-116 H200" stroke="${YEL}" stroke-width="13" stroke-linecap="round"/>` + arr.map(([q, txt], i) => q <= 0 ? '' : G(0, -42 + i * 104, q, `<circle cx="-296" r="38" fill="${[BIRU, JINGGA, GREEN][i]}" stroke="${INK}" stroke-width="8"/>${T(-296, 17, i + 1, 48, '#fff')}` + teksKiri(-236, 22, txt, 62, INK))).join(''));
// Empat beradik (waris)
const waris = (t, xs, y, s, o = () => ({})) => [along, kak, abg, bongsu].map((fn, i) => fn({ x: xs[i], y: y + hop(t + i * .11, 11, o(i).h ?? 14), s, expr: 'grin', look: [(540 - xs[i]) / 500, -.5], ...o(i) })).join('');
const nota1 = (x, y, p) => G(x, y, p, `<rect x="-86" y="-104" width="172" height="208" rx="14" fill="#FFFDF6" stroke="${INK}" stroke-width="11"/><path d="M-54,-58 H54 M-54,-22 H54" stroke="#D9CFB8" stroke-width="13" stroke-linecap="round"/><path d="M-54,16 H10" stroke="#D9CFB8" stroke-width="13" stroke-linecap="round"/>${T(28, 82, '?', 90, DARAH)}`);
const ikP = `<g transform="scale(.36)">${geranB(0, 0, 1, 0, [{ n: 'ARWAH', z: 72, col: '#8A8178', teks: '#fff' }])}</g>`;

/* ---------- babak ---------- */
/* ---------- alat video 38 v2: ejen (SAYA) ---------- */
const saya = o => ejenH(o);                              // ejen hartanah: baju biru, tie merah
const tagSaya = (x, y, p) => label(x, y, p, 'SAYA', BIRU, 50);
// Baris langkah berpusing: 5 bulatan kemajuan, n = langkah semasa
const maju = (n, p = 1) => G(540, 412, p, [1, 2, 3, 4, 5].map(i => (i < 5 ? `<path d="M${(i - 3) * 150 + 40},0 h70" stroke="${INK}" stroke-width="16"/><path d="M${(i - 3) * 150 + 40},0 h70" stroke="${i < n ? '#2EB872' : '#fff'}" stroke-width="7"/>` : '') + `<circle cx="${(i - 3) * 150}" r="${i === n ? 46 : 36}" fill="${i < n ? '#2EB872' : i === n ? YEL : '#fff'}" stroke="${INK}" stroke-width="9"/>` + T((i - 3) * 150, i === n ? 20 : 16, i, i === n ? 56 : 44, i < n ? '#fff' : INK)).join(''));
const sijil = `<rect x="-62" y="-76" width="124" height="152" rx="12" fill="#FFFDF6" stroke="${INK}" stroke-width="10"/><rect x="-62" y="-76" width="124" height="40" rx="12" fill="#5A6472" stroke="${INK}" stroke-width="10"/><path d="M-36,-12 H36 M-36,12 H36" stroke="#C9C1B4" stroke-width="10" stroke-linecap="round"/><circle cx="26" cy="46" r="18" fill="${DARAH}" stroke="${INK}" stroke-width="7"/>`;
const icK = `<rect x="-84" y="-56" width="168" height="112" rx="16" fill="#D8F0FF" stroke="${INK}" stroke-width="10"/><rect x="-66" y="-34" width="52" height="66" rx="8" fill="#fff" stroke="${INK}" stroke-width="7"/><circle cx="-40" cy="-10" r="12" fill="${INK}"/><path d="M-58,30 q18,-26 36,0" fill="${INK}"/><path d="M6,-20 H64 M6,4 H64 M6,28 H40" stroke="${BIRU}" stroke-width="10" stroke-linecap="round"/>`;
const geranI = `<g transform="scale(.36)">${geranB(0, 0, 1, 0, [{ n: 'RUMAH', z: 72 }])}</g>`;
const busuk = (x, y, t) => [-150, 0, 150].map((d, i) => `<path d="M${x + d},${f(y - (t * 60 + i * 30) % 40)} q-38,-46 0,-92 t0,-92" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M${x + d},${f(y - (t * 60 + i * 30) % 40)} q-38,-46 0,-92 t0,-92" fill="none" stroke="#9BC53D" stroke-width="15" stroke-linecap="round"/>`).join('');
const bungaW = (x, y, r, rot = 0) => `<g transform="translate(${x},${y}) scale(${f(r)}) rotate(${f(rot)})">${[0, 72, 144, 216, 288].map(a => `<circle transform="rotate(${a})" cx="0" cy="-26" r="21" fill="#FF9EC4" stroke="${INK}" stroke-width="7"/>`).join('')}<circle r="17" fill="${YEL}" stroke="${INK}" stroke-width="7"/></g>`;
const pewangi = (x, y, p, rot) => G(x, y, p, `<rect x="-58" y="-40" width="116" height="170" rx="30" fill="#FF9EC4" stroke="${INK}" stroke-width="12"/><rect x="-28" y="-84" width="56" height="48" fill="#fff" stroke="${INK}" stroke-width="12"/><rect x="-46" y="-118" width="92" height="42" rx="14" fill="${UNGU}" stroke="${INK}" stroke-width="12"/>` + T(0, 62, 'WANGI', 32, '#fff'), rot);
const senaraiL = ['Dokumen', 'Mohon pusaka', 'Tukar nama', 'Renovate rumah', 'Jual'];

const jamR = (x, y, p, a) => G(x, y, p, `<rect x="-22" y="-168" width="44" height="44" fill="${DARAH}" stroke="${INK}" stroke-width="13"/><circle r="128" fill="#fff" stroke="${INK}" stroke-width="16"/><circle r="102" fill="none" stroke="${GREEN}" stroke-width="16"/><path transform="rotate(${f(a)})" d="M0,14 V-82" stroke="${DARAH}" stroke-width="18" stroke-linecap="round"/><circle r="15" fill="${INK}"/>`);

/* ---------- alat video 39: refinance LPPSA ke bank ---------- */
const IDX = (i, k) => {                      // 'rumah#2' = perkataan 'rumah' kali kedua dalam babak i
  const [p, n = 1] = k.split('#'); let c = 0;
  const j = FIT[i].words.findIndex(x => x[1].toLowerCase() === p && ++c === +n);
  if (j < 0) throw new Error(`Babak ${i + 1}: tiada perkataan "${k}"`);
  return j;
};
const K = (i, k) => FIT[i].words[IDX(i, k)][0];
const C = (t, t0, txt, col, rot = -3, y = 1258) => t > t0 - .06 ? cop(540, y, t, t0, txt, col, Math.min(140, 880 / txt.length / .66), rot) : '';
const maju3 = n => G(540, 400, 1, [1, 2, 3].map(i => (i < 3 ? `<path d="M${(i - 2) * 190 + 40},0 h110" stroke="${INK}" stroke-width="16"/><path d="M${(i - 2) * 190 + 40},0 h110" stroke="${i < n ? '#2EB872' : '#fff'}" stroke-width="7"/>` : '') +
  `<circle cx="${(i - 2) * 190}" r="${i === n ? 48 : 38}" fill="${i < n ? '#2EB872' : i === n ? YEL : '#fff'}" stroke="${INK}" stroke-width="9"/>` + T((i - 2) * 190, i === n ? 21 : 17, i, i === n ? 58 : 46, i < n ? '#fff' : INK)).join(''));
const cikgu = o => kak(o);
const nurse = o => woman({ hijab: '#FFFFFF', hijabD: '#C9D3DE', skirt: '#8FB8E8', ...o }).svg;
const polis = o => man({ shirt: '#2B3A67', pants: '#2B3A67', hat: 'songkok', topi: '#2B3A67', ...o }).svg;   // uniform umum, tanpa lencana
const TIGA = [cikgu, nurse, polis];
const bertiga = (t, s, o = () => ({}), xs = [170, 540, 910], y = 1366) => TIGA.map((fn, i) => fn({ x: xs[i], y: y + hop(t + i * .12, 13, 20), s, expr: 'grin', look: [(540 - xs[i]) / 500, -.5], flip: i === 2, ...o(i) })).join('');
const bangun = (x, s, jenis, p = 1) => p <= 0 ? '' : `<g transform="translate(${x},1184) scale(${f(s * p * 1000) / 1000})">${jenis === 'bank' ? bank : lppsa}</g>`;
const anakP2 = (x, y, p) => G(x, y, p, `<path d="M-90,-30 H16 V-76 L104,0 L16,76 V30 H-90 Z" fill="${GREEN}" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/>`);
const kadB = (x, y, p, besar, bawah, col, rot = 0) => G(x, y, p, `<rect x="-215" y="-165" width="450" height="370" rx="44" fill="#000" opacity=".14"/>` + kotak(440, 360, '#fff', INK, 44, 14) + T(0, 40, besar, huruf(besar, 190, 390), col) + T(0, 126, bawah, huruf(bawah, 56, 380), INK), rot);
const donatM = (x, y, p, q, col) => donatG(x, y, p, q, col).replace('>GAJI<', '>MARGIN<');
const rumahN = (x, s, n, col, p = 1, y = 1184) => p <= 0 ? '' : G(x, y, p, house(0, 0, s, n === 1 ? '#E8503E' : '#2F6FD0')) + label(x, y - 545 * s * p, p, 'RUMAH ' + n, col, 50);
const guniL = (x, y, k, sq = 1) => bigSack(x, y, k, ['HUTANG', 'LPPSA'], MERAH, '#C9473A', sq, 84);
const kira = (x, y, p, rot = 0) => G(x, y, p, kotak(330, 450, '#3B4252', INK, 40, 14) + `<rect x="-130" y="-190" width="260" height="96" rx="16" fill="#CFEBC0" stroke="${INK}" stroke-width="9"/>` + T(20, -118, 'RM ?', 72, INK) +
  [0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${-128 + c * 90}" y="${-68 + r * 88}" width="76" height="72" rx="16" fill="${c === 2 ? JINGGA : '#fff'}" stroke="${INK}" stroke-width="8"/>`).join('')).join(''), rot);

/* ---------- alat video 40: jenis-jenis rumah ---------- */
const KREM = '#FFF6E3', KACA = '#BFE6FF', BMERAH = '#E8503E', BBIRU = '#2F6FD0', RUMPUT = '#8CCB73';
const kotakP = (x, y, w, h, fill, sw = 8, r = 0) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
const tkp = (x, y, w, h) => kotakP(x - w / 2, y, w, h, KACA, 7, 5) + `<path d="M${f(x)},${y} v${h} M${f(x - w / 2)},${f(y + h / 2)} h${w}" stroke="${INK}" stroke-width="4"/>`;
const pintuR = (x, w = 58, h = 124) => kotakP(x - w / 2, -h, w, h, '#B57B4B', 7, 5) + `<circle cx="${f(x + w * .27)}" cy="${-h * .48}" r="6" fill="${YEL}" stroke="${INK}" stroke-width="3"/>`;
// Bumbung limas dua cerun: lebar W di aras y, tinggi h
const limas = (x, y, W, h, col, cerun = 60) => `<path d="M${f(x - W / 2 - 22)},${y} L${f(x - W / 2 + cerun)},${y - h} H${f(x + W / 2 - cerun)} L${f(x + W / 2 + 22)},${y} Z" fill="${col}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M${f(x - W / 2 + cerun * .5)},${f(y - h * .5)} H${f(x + W / 2 - cerun * .5)}" stroke="${INK}" stroke-width="4" opacity=".35"/>`;
// Satu unit dua tingkat, tengah tapak di (x, 0)
const unit2 = (x, w, dd = KREM, col = BMERAH) => kotakP(x - w / 2, -320, w, 320, dd) + tkp(x, -288, w * .56, 88) + `<path d="M${f(x - w / 2)},-168 h${w}" stroke="${INK}" stroke-width="26"/><path d="M${f(x - w / 2 + 3)},-168 h${w - 6}" stroke="${col}" stroke-width="12"/>` + pintuR(x - w * .22, w * .27) + tkp(x + w * .2, -122, w * .34, 70);
const pagar = (x0, x1, y = 0) => { let s = ''; for (let x = x0; x <= x1 + 1; x += 38) s += `<path d="M${f(x)},${y} v-58" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M${f(x)},${y} v-58" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`; return `<path d="M${x0},${y - 36} H${x1}" stroke="${INK}" stroke-width="15"/><path d="M${x0},${y - 36} H${x1}" stroke="#fff" stroke-width="6"/>` + s; };
const pokok = (x, s = 1, y = 0) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 V-110" stroke="${INK}" stroke-width="32" stroke-linecap="round"/><path d="M0,0 V-110" stroke="#8A5A3B" stroke-width="16" stroke-linecap="round"/><circle cx="0" cy="-170" r="78" fill="#4F9A57" stroke="${INK}" stroke-width="9"/><path d="M-38,-196 q14,-28 44,-28" stroke="#7CC56B" stroke-width="11" fill="none" stroke-linecap="round"/></g>`;
const RUMAH = {
  teres: (n = 5, w = 180, o = {}) => { let g = limas(0, -316, n * w, 92, BMERAH, 34); for (let i = 0; i < n; i++) g += unit2((i - (n - 1) / 2) * w, w, o.warna ? o.warna(i) : i % 2 ? '#FFE9C2' : KREM); for (let i = 1; i < n; i++) g += `<path d="M${(i - n / 2) * w},-408 V-316" stroke="${INK}" stroke-width="8"/>`; return g; },
  semid: () => pagar(-450, -270) + pagar(272, 452) + pokok(-385, .8) + pokok(385, .8) + limas(0, -316, 500, 130, BBIRU, 130) + unit2(-125, 250, KREM, BBIRU) + unit2(125, 250, '#D9ECFF', BBIRU) + `<path d="M0,-446 V0" stroke="${INK}" stroke-width="10"/>`,
  kluster: () => `<g transform="translate(0,-150) scale(.86)">${limas(0, -316, 480, 120, '#7A5BB5', 110) + unit2(-120, 240, '#E9DEFA', UNGU) + unit2(120, 240, '#FBE3EA', UNGU)}</g>` + pagar(-440, -262) + pagar(264, 442) + limas(0, -316, 500, 120, UNGU, 120) + unit2(-125, 250, KREM, UNGU) + unit2(125, 250, '#DDF3E4', UNGU) + `<path d="M0,-436 V0" stroke="${INK}" stroke-width="10"/>`,
  banglo: () => pokok(-420, 1.05) + pokok(425, .9) + kotakP(140, -190, 190, 190, '#FFE9C2') + limas(235, -186, 190, 74, GREEN, 40) + tkp(235, -140, 96, 80) + limas(-60, -326, 420, 150, GREEN, 150) + kotakP(-270, -330, 420, 330, KREM) + tkp(-180, -290, 110, 92) + tkp(60, -290, 110, 92) + tkp(-60, -290, 76, 92) + `<path d="M-280,-172 H160" stroke="${INK}" stroke-width="26"/><path d="M-276,-172 H156" stroke="${GREEN}" stroke-width="12"/>` + pintuR(-60, 92, 134) + tkp(-190, -128, 96, 78) + tkp(70, -128, 96, 78),
  // atas = kediaman 2 (biru), bawah = kediaman 1 (jingga); a, b = 0..1 serlah
  townhouse: (a = 0, b = 0) => limas(-40, -476, 440, 110, '#8A5A3B', 70) + kotakP(-260, -480, 440, 240, a ? '#8FC1FF' : KREM) + kotakP(-260, -240, 440, 240, b ? '#FFB879' : KREM) + tkp(-170, -430, 96, 110) + tkp(-40, -430, 96, 110) + tkp(-170, -180, 96, 100) + tkp(-40, -180, 96, 100) + `<g transform="translate(98,-240)">${pintuR(0, 78, 144)}</g>` + pintuR(98, 78, 144) +
    [0, 1, 2, 3, 4, 5].map(i => kotakP(180 + i * 34, -240 + i * 40, 36, 240 - i * 40, '#D5CDBE', 7)).join('') + `<path d="M182,-316 L392,-76" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`,
};
const R = (jenis, x, s, p = 1, ...a) => G(x, 1184, s * p, RUMAH[jenis](...a));
const TANDA = [['TERES', DARAH], ['SEMI-D', BIRU], ['KLUSTER', UNGU], ['BANGLO', GREEN]], KUNCI4 = ['teres', 'semid', 'kluster', 'banglo'];
const mini = (k, x, y, s, p = 1) => G(x, y, s * p, RUMAH[k](...(k === 'teres' ? [4, 170] : [])));
// Pelan dari atas: kad rumput + rumah + garis merah dinding kongsi
const kepingR = (x, y, w, h, col, no = '') => kotakP(x, y, w, h, col, 9, 6) + `<path d="M${x + 10},${y + h / 2} H${x + w - 10}" stroke="${INK}" stroke-width="5" opacity=".4"/>` + (no !== '' ? `<circle cx="${x + w / 2}" cy="${y + h / 2}" r="36" fill="#fff" stroke="${INK}" stroke-width="8"/>` + T(x + w / 2, y + h / 2 + 17, no, 48, INK) : '');
const pelan = (y, p, isi, rot = 0) => G(540, y, p, `<rect x="-452" y="-262" width="930" height="560" rx="40" fill="#000" opacity=".15"/>` + kotak(920, 540, RUMPUT, INK, 40, 14) + `<path d="M-453,196 H453 V230 q0,33 -33,33 H-420 q-33,0 -33,-33 Z" fill="#6B7280"/><path d="M-430,230 H430" stroke="#fff" stroke-width="8" stroke-dasharray="46 34"/>` + isi + `<g transform="translate(-248,-262)">${kotak(400, 74, '#fff', INK, 22, 9)}${T(0, 17, 'PANDANG ATAS', 48, INK)}</g>`, rot);
const kongsi = (d, p, t) => p <= 0 ? '' : `<path d="${d}" stroke="${INK}" stroke-width="${f(34 * p)}" stroke-linecap="round"/><path d="${d}" stroke="#FF2D46" stroke-width="${f((20 + 4 * Math.sin(t * 16)) * p)}" stroke-linecap="round"/>`;
const lebih = (x, y, w, h, p, txt = '') => p <= 0 ? '' : `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${YEL}" fill-opacity="${f(.8 * Math.min(1, p) * 10) / 10}" stroke="${INK}" stroke-width="8" stroke-dasharray="22 14"/>` + (txt ? T(x + w / 2, y + h / 2 + 14, txt, 40, INK) : '');
const pas = (t, s, gL, gR, eL = 'grin', eR = 'grin', xL = 120, xR = 960) => pasang(t, s, eL, eR, gL, gR, hop(t, 13, 20), hop(t + .1, 13, 20), xL, xR);
// Pembuka setiap jenis: nombor besar dan nama
const buka = (t, n, txt, col) => nombor(540, 760, 2.3 * hentak(t + .1, 0) * (1 + .04 * Math.sin(t * 14)), n, col) + burst(540, 760, t, .02, YEL, 260, 26) + pas(t, .92, cheer(t, 13), cheer(t + .1, 13), 'surprised', 'surprised', 170, 910) + C(t, K(n < 3 ? n : n + 1, txt.toLowerCase().split(' ').pop()), txt, col);

/* ---------- alat video 43: tanah pertanian ---------- */
const TANAHC = '#8A5A3B', HIJAUD = '#4F9A57';
// Anak pokok; g = 0..1 tumbuh
const anakPokok = (x, y, k) => k <= .02 ? '' : `<path transform="translate(${f(x)},${f(y)}) scale(${f(k * 100) / 100})" d="M0,0 V-50 M0,-26 Q-44,-34 -52,-74 Q-8,-72 0,-30 M0,-44 Q36,-52 46,-96 Q2,-92 0,-50" fill="#6FD04F" stroke="${INK}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`;
// Petak kebun berbatas: tapak di (x, y), g = tumbuh, isi = lukisan di atas tanah
const kebun = (x, y, s, g = 1, isi = '') => G(x, y, s, `<path d="M-440,0 V44 H440 V0 Z" fill="#6E4529" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><path d="M-340,-170 H340 L440,0 H-440 Z" fill="${TANAHC}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>` +
  [0, 1, 2].map(r => { const Y = -134 + r * 54, W = 330 + r * 34; return `<path d="M${-W},${Y} H${W}" stroke="#A9734C" stroke-width="18" stroke-linecap="round"/>` + [0, 1, 2, 3, 4, 5, 6].map(c => anakPokok(-W + 30 + c * (W * 2 - 60) / 6, Y + 2, g * (.72 + r * .1))).join(''); }).join('') + isi);
const kosong = (x, y, s, isi = '') => G(x, y, s, `<path d="M-440,0 V44 H440 V0 Z" fill="${TANAHC}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><path d="M-340,-150 H340 L440,0 H-440 Z" fill="#9BD586" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>` + [[-280, -40], [-150, -110], [40, -30], [190, -100], [310, -40]].map(([a, b]) => `<path d="M${a - 14},${b} l6,-24 l8,20 l8,-26 l6,30" stroke="#4F9A57" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('') + isi);
const geranS = (x, y, s, rot, a, b, col, p = 1) => geranB(x, y, s, rot, [{ n: a, z: 46 }, { n: b, z: b.length > 9 ? 46 : 58, col, teks: '#fff', p }]);
const majlis = (x, y, s) => pejabat(x, y, s).replace('PEJABAT TANAH', 'MAJLIS (PBT)').replace(`fill="${BIRU}"`, `fill="${GREEN}"`);
const buku = (x, y, p, rot = 0) => G(x, y, p, `<rect x="-216" y="-272" width="460" height="580" rx="26" fill="#000" opacity=".15"/>` + kotak(440, 560, BIRU, INK, 26, 14) + `<path d="M-166,-278 V278" stroke="${INK}" stroke-width="10"/><rect x="-136" y="-196" width="320" height="230" rx="18" fill="#FFFDF6" stroke="${INK}" stroke-width="9"/>` + T(24, -128, 'KANUN', 66, INK) + T(24, -62, 'TANAH', 66, INK) + T(24, 4, 'NEGARA', 66, DARAH) + `<circle cx="24" cy="146" r="56" fill="${YEL}" stroke="${INK}" stroke-width="10"/>` + T(24, 170, '§', 72, INK), rot);
// Pelan tanah dibahagi lima; a = serlah satu bahagian, n = bilangan bahagian yang nampak
const limaBhg = (t, a, n = 5) => [0, 1, 2, 3, 4].map(i => { const X = -410 + i * 164, on = i === 0 && a > 0;
  return kotakP(X, -172, 164, 340, on ? YEL : '#79B860', 9) + (i < n && !on ? [0, 1, 2].map(r => [0, 1].map(c => anakPokok(X + 46 + c * 72, -84 + r * 102, .8)).join('')).join('') : '') + (on ? G(X + 82, 90, a * (1 + .03 * Math.sin(t * 13)), house(0, 0, .3)) + T(X + 82, 150, 'RUMAH', 40, INK) : ''); }).join('');
const pelanL = (t, y, p, a, rot = 0) => pelan(y, p, limaBhg(t, a), rot);
// Pokok getah dengan torehan dan mangkuk
const getah = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 V-420" stroke="${INK}" stroke-width="92" stroke-linecap="round"/><path d="M0,0 V-420" stroke="#B9A48C" stroke-width="70" stroke-linecap="round"/><circle cx="-96" cy="-500" r="104" fill="${HIJAUD}" stroke="${INK}" stroke-width="11"/><circle cx="100" cy="-510" r="110" fill="${HIJAUD}" stroke="${INK}" stroke-width="11"/><circle cx="0" cy="-580" r="122" fill="#5DB067" stroke="${INK}" stroke-width="11"/><path d="M-34,-300 L32,-250 M-34,-270 L32,-220" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M32,-220 V-178" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M4,-176 H62 L52,-126 H14 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
const pelanRumah = (x, y, p, rot, c = 0) => G(x, y, p, `<rect x="-236" y="-270" width="500" height="580" rx="24" fill="#000" opacity=".15"/>` + kotak(490, 560, '#2C64B8', INK, 24, 13) + [-160, -80, 0, 80, 160].map(k => `<path d="M${k},-264 V264 M-230,${k} H230" stroke="#6E9BDD" stroke-width="3"/>`).join('') + T(0, -188, 'PELAN RUMAH', 62, '#fff') + `<path d="M-170,-120 H170 V150 H-170 Z M-20,-120 V20 H170 M-170,40 H-80 M-20,90 V150" stroke="#fff" stroke-width="13" fill="none" stroke-linejoin="round"/>` + T(-94, -30, 'BILIK', 38, '#fff') + T(78, -40, 'DAPUR', 38, '#fff') + T(70, 100, 'RUANG', 38, '#fff') + (c > 0 ? G(20, 190, c, kotak(360, 130, '#fff', GREEN, 24, 15) + T(0, 31, 'LULUS', 90, GREEN), -9) : ''), rot);
const pilihL = (x, y, p, ok, rot) => pilihOT(x, y, p, ok, rot).replace('>OKAY<', '>LULUS<').replace('>TAK<', '>TIDAK<').replaceAll('font-size="120"', 'font-size="102"');
const RK = (x, y, s, p = 1) => G(x, y, p, house(0, 0, s, '#E8503E'));

/* ---------- babak ---------- */
function b0(t) {                             // HOOK
  const tk = K(0, 'tak'), bn = K(0, 'bina'), kn = K(0, 'kenapa');
  let s = langit();
  if (t < tk - .06) return s + kosong(540, 1120, 1.02) + papanJ(540, 940, 1.15 * (1 + .05 * punch(t, .04))) + G(620, 800, 1.15 * hentak(t, K(0, 'beli')), kotak(330, 120, GREEN, INK, 24, 13) + T(0, 30, 'DIBELI!', 84, '#fff'), -10) + pas(t, .96, cheer(t, 13), cheer(t + .1, 13), 'grin', 'grin', 165, 915) + burst(540, 840, t, .04, YEL, 360, 32) + confetti(t, .04, 46, 540, 700) + C(t, -.3, 'DAH BELI TANAH!', GREEN);
  if (t < kn - .06) return s + kosong(540, 1120, 1.02) + `<g opacity="${t > bn - .06 ? 1 : .55}">${RK(540, 1070, 1.05, 1 + .05 * punch(t, bn))}</g>` + silang(540, 840, hentak(t, bn - .1), 2.1) + burst(540, 840, t, bn, YEL, 420, 32) + pas(t, .9, pk(t), pk(t, 1), 'surprised', 'surprised', 150, 930) + C(t, tk, 'TAK BOLEH BINA?!', DARAH);
  return s + kosong(540, 1120, 1.02) + amaran(540, 800, 1.35 * hentak(t, kn), Math.sin(t * 12) * 4) + soal(t, [[250, 520, 130], [830, 520, 130], [200, 800, 95], [880, 800, 95]]) + burst(540, 780, t, kn, YEL, 400, 34) + pas(t, .9, pk(t), pk(t, 1), 'surprised', 'surprised', 170, 910) + C(t, kn, 'KENAPA?', DARAH, 3);
}
function b1(t) {                             // kategori pertanian dalam geran
  const kt = K(1, 'kategori'), kl = K(1, 'kalau'), pt = K(1, 'pertanian'), t2 = K(1, 'tanah#2'), bc = K(1, 'bercucuk');
  let s = langit();
  if (t < t2 - .06) {
    s += geranS(540, 760, 1.55 * hentak(t + .1, .04), Math.sin(t * 5) * 1.5, 'Kategori:', t > pt - .06 ? 'PERTANIAN' : '. . .', t > pt - .06 ? GREEN : '#8A8178') + burst(540, 760, t, pt, YEL, 420, 34);
    if (t > kt - .1 && t < pt - .06) s += kanta(620 + Math.sin(t * 6) * 120, 820 + Math.cos(t * 6) * 40, 1.45);
    return s + pas(t, .74, tunjuk(t), t > pt ? pk(t) : tunjuk(t, .5), t > pt ? 'surprised' : 'grin', t > pt ? 'surprised' : 'grin', 120, 960) + (t > pt - .06 ? C(t, pt, 'PERTANIAN!', GREEN) : t > kt - .06 ? C(t, kt, 'TENGOK KATEGORI!', BIRU, 3) : C(t, K(1, 'geran'), 'BUKA GERAN!', DARAH));
  }
  s += kebun(540, 1130, 1.1, clamp((t - t2) / Math.max(.3, bc - t2)) * (1 + .1 * Math.sin(t * 9))) + `<circle cx="820" cy="520" r="${f(92 + 5 * Math.sin(t * 8))}" fill="${YEL}" stroke="${INK}" stroke-width="12"/>` + burst(820, 520, (t - t2) % .8, .02, YEL, 90, 16);
  return s + pas(t, .8, cheer(t, 13), cheer(t + .1, 13), 'grin', 'grin', 200, 880) + C(t, bc, 'UNTUK TANAMAN!', GREEN);
}
function b2(t) {                             // pemilik boleh bina rumah sendiri, ada had
  const rs = K(2, 'risau'), ud = K(2, 'undang-undang'), bn = K(2, 'bina'), sd = K(2, 'sendiri'), cm = K(2, 'cuma'), hd = K(2, 'had');
  let s = langit();
  if (t < ud - .06) return s + kebun(540, 1130, 1, 1) + saya({ x: 540, y: 1366 + hop(t, 13, 24), s: 1.25, expr: 'grin', ...cheer(t, 13) }) + tagSaya(540, 545, 1) + burst(540, 800, t, rs, YEL, 380, 32) + C(t, rs, 'JANGAN RISAU!', GREEN);
  if (t < bn - .06) return s + buku(560, 740, 1.3 * hentak(t, ud), Math.sin(t * 5) * 2) + burst(560, 740, t, ud, YEL, 400, 34) + saya({ x: 150, y: 1366 + hop(t, 12, 16), s: .9, expr: 'confident', ...tunjuk(t) }) + kak({ x: 950, y: 1366 + hop(t + .1, 12, 16), s: .8, flip: true, expr: 'surprised', look: [.7, -.5], ...pk(t) }) + C(t, ud, 'IKUT UNDANG-UNDANG', BIRU);
  s += kebun(540, 1130, 1.08, 1) + RK(540, 1040, .98, hentak(t, bn)) + burst(540, 840, t, bn, YEL, 400, 34);
  if (t > cm - .06) return s + G(540, 520, 1.15 * hentak(t, hd), kotak(640, 190, DARAH, INK, 40, 14) + T(0, 42, 'ADA HAD!', 114, '#fff'), -4) + burst(540, 520, t, hd, YEL, 330, 30) + pas(t, .8, pk(t), pk(t, 1), 'surprised', 'surprised', 130, 950) + (t > hd - .06 ? C(t, hd, 'CUMA ADA HAD!', DARAH) : '');
  return s + pas(t, .8, cheer(t, 13), cheer(t + .1, 13), 'grin', 'grin', 130, 950) + confetti(t, sd, 46, 540, 740) + C(t, bn, 'BOLEH BINA RUMAH!', GREEN);
}
const kadHad = (x, y, p, a, b, col, tk, rot) => G(x, y, p, `<rect x="-205" y="-165" width="430" height="370" rx="40" fill="#000" opacity=".14"/>` + kotak(420, 360, '#fff', INK, 40, 14) + T(0, 26, a, 172, col) + T(0, 120, b, 62, INK), rot) + (tk > 0 ? betul(x + 160, y - 150, tk, 60) : '');
function b3(t) {                             // satu perlima atau dua hektar
  const st = K(3, 'satu'), pl = K(3, 'perlima'), at = K(3, 'atau'), du = K(3, 'dua'), ik = K(3, 'ikut'), kc = K(3, 'kecil');
  let s = langit();
  if (t < at - .06) return s + pelanL(t, 720, pop(t + .15, 0, .25) * (1 + .03 * punch(t, pl)), pop(t, pl - .2, .25)) + burst(212, 720, t, pl, YEL, 250, 26) + pas(t, .68, tunjuk(t), tunjuk(t, .5), 'grin', t > pl ? 'surprised' : 'grin', 120, 960) + (t > st - .06 ? C(t, pl, '1/5 TANAH SAHAJA!', DARAH) : C(t, K(3, 'rumah'), 'KAWASAN RUMAH', BIRU, 3));
  s += kadHad(285, 690, 1.08, '1/5', 'KELUASAN', DARAH, 0, -4) + kadHad(795, 690, 1.08 * hentak(t, du), '2', 'HEKTAR', BIRU, 0, 4) + burst(795, 720, t, du, YEL, 290, 28) + G(540, 690, pop(t, at, .2), `<circle r="74" fill="${YEL}" stroke="${INK}" stroke-width="12"/>` + T(0, 20, 'ATAU', 52, INK));
  if (t > ik - .06) s += G(540, 430, hentak(t, ik), kotak(620, 116, INK, INK, 32, 8) + T(0, 24, 'MANA LEBIH KECIL', 66, YEL), -2);
  return s + pas(t, .58, tunjuk(t), tunjuk(t, 1), 'confident', 'surprised', 200, 880) + burst(540, 720, t, kc, YEL, 430, 34) + (t > ik - .06 ? C(t, kc, 'PILIH YANG KECIL!', GREEN, 3) : C(t, du, '2 HEKTAR!', BIRU));
}
function b4(t) {                             // contoh satu ekar
  const ek = K(4, 'ekar'), s2 = K(4, 'satu#2'), lp = K(4, 'lapan'), kk = K(4, 'kaki'), ps = K(4, 'persegi');
  let s = langit();
  if (t < s2 - .06) return s + kebun(540, 1100, 1.15, 1) + G(540, 680, 1.25 * hentak(t, ek), kotak(620, 290, '#fff', INK, 46, 15) + T(0, 24, '1 EKAR', 158, GREEN) + T(0, 104, '43,560 kaki persegi', 56, INK), -2) + burst(540, 680, t, ek, YEL, 430, 34) + pas(t, .82, tunjuk(t), tunjuk(t, .5), 'grin', 'grin', 130, 950) + (t > ek - .06 ? C(t, ek, 'TANAH 1 EKAR', GREEN) : C(t, K(4, 'contoh'), 'CONTOH!', BIRU));
  const q = easeOut(seg(t, lp - .1, kk + .1)), n = Math.round(8700 * q / 100) * 100;
  s += pelanL(t, 620, .88, 1) + `<path d="M178,900 V850" stroke="${INK}" stroke-width="0"/>`;
  if (t > lp - .16) s += G(540, 980, 1.05 * hentak(t, lp - .1), kotak(820, 210, YEL, INK, 42, 15) + T(0, 18, '± ' + n.toLocaleString('en-US'), 142, INK) + T(0, 82, 'KAKI PERSEGI', 56, DARAH), -2) + burst(540, 980, t, kk, YEL, 430, 32);
  return s + pas(t, .6, t > ps ? cheer(t, 13) : tunjuk(t), t > ps ? cheer(t + .1, 13) : tunjuk(t, .5), 'grin', 'surprised', 95, 985) + (t > ps - .06 ? C(t, ps, 'UNTUK RUMAH!', DARAH) : t < lp - .16 ? C(t, K(4, 'perlima'), '1/5 DARIPADA 1 EKAR', DARAH, 3) : '');
}
function b5(t) {                             // syarat nyata
  const sy = K(5, 'syarat'), ny = K(5, 'nyata'), kl = K(5, 'kalau'), gt = K(5, 'getah'), sh = K(5, 'sahaja'), kn = K(5, 'kena'), tu = K(5, 'tukar');
  let s = langit();
  if (t < kl - .06) return s + geranS(540, 760, 1.55 * hentak(t + .1, .04), Math.sin(t * 5) * 1.5, 'Syarat nyata:', '. . .', '#8A8178') + kanta(600 + Math.sin(t * 6) * 130, 810 + Math.cos(t * 6) * 40, 1.45) + burst(540, 760, t, ny, YEL, 420, 32) + pas(t, .74, tunjuk(t), tunjuk(t, .5), 'grin', 'surprised', 120, 960) + C(t, sy, 'BACA SYARAT NYATA!', BIRU);
  if (t < kn - .06) return s + getah(215, 1184, 1.02) + getah(900, 1184, .92) + geranS(540, 720, 1.38, -2, 'Syarat nyata:', t > gt - .06 ? 'GETAH SAHAJA' : '. . .', t > gt - .06 ? DARAH : '#8A8178') + burst(540, 740, t, gt, YEL, 400, 34) + pas(t, .72, pk(t), pk(t, 1), 'surprised', 'surprised', 130, 950) + (t > gt - .06 ? C(t, gt, 'GETAH SAHAJA!', DARAH) : '');
  s += geranS(270, 620, 1.02, -5, 'Syarat nyata:', 'GETAH', DARAH) + geranS(810, 620, 1.02 * hentak(t, tu), 5, 'Syarat nyata:', 'KEDIAMAN', GREEN) + silang(270, 670, hentak(t, kn), 1.1) + anakP2(545, 640, pop(t, tu, .2)) + burst(810, 620, t, tu, YEL, 320, 30);
  return s + pas(t, .68, tunjuk(t), cheer(t, 13), 'confident', 'grin', 200, 880) + C(t, tu, 'TUKAR SYARAT DULU!', DARAH, 3);
}
function b6(t) {                             // mohon di Pejabat Tanah, negeri putuskan
  const mh = K(6, 'mohon'), pj = K(6, 'pejabat'), kr = K(6, 'kerajaan'), pu = K(6, 'putuskan'), lu = K(6, 'lulus'), td = K(6, 'tidak');
  let s = langit();
  const borang = (x, y, p, r) => G(x, y, p, kotak(250, 310, '#FFFDF6', INK, 20, 11) + `<rect x="-125" y="-155" width="250" height="86" rx="20" fill="${DARAH}" stroke="${INK}" stroke-width="11"/>` + T(0, -96, 'BORANG', 52, '#fff') + T(0, -12, 'TUKAR', 54, INK) + T(0, 46, 'SYARAT', 54, INK) + `<path d="M-84,104 q20,-44 36,0 q14,24 30,-14 q18,-26 34,10" stroke="${BLUE}" stroke-width="9" fill="none" stroke-linecap="round"/>`, r);
  if (t < kr - .06) { const q = easeIO(seg(t, mh + .2, pj + .1)); return s + pejabat(600, 1184, 1.35 * (1 + .03 * punch(t, pj))) + borang(lerp(190, 430, q), lerp(660, 800, q) - Math.sin(q * 3.14) * 120, 1, lerp(-14, 6, q)) + burst(600, 860, t, pj, YEL, 420, 34) + pas(t, .82, tunjuk(t), cheer(t, 13), 'grin', 'grin', 135, 955) + (t > pj - .06 ? C(t, pj, 'PEJABAT TANAH!', BIRU) : C(t, K(6, 'tukar'), 'MOHON TUKAR SYARAT', DARAH, 3)); }
  if (t < lu - .06) return s + G(540, 1184, 1.25 * hentak(t, kr), lppsa.replace('LPPSA', 'NEGERI')) + burst(540, 900, t, kr, YEL, 420, 34) + soal(t, [[200, 560, 110], [880, 560, 110]]) + pas(t, .82, pk(t), pk(t, 1), 'surprised', 'surprised', 140, 940) + C(t, pu, 'NEGERI PUTUSKAN!', UNGU);
  s += pilihL(285, 620, 1.05 * hentak(t, lu), true, -4) + pilihL(795, 620, 1.05 * hentak(t, td), false, 4) + burst(285, 620, t, lu, YEL, 290, 28) + burst(795, 620, t, td, YEL, 290, 28);
  return s + pas(t, .68, pk(t), pk(t, 1), 'surprised', 'surprised', 200, 880) + C(t, td, 'BELUM TENTU LULUS!', DARAH);
}
function b7(t) {                             // premium
  const ll = K(7, 'lulus'), pr = K(7, 'premium'), jm = K(7, 'jumlahnya'), ng = K(7, 'negeri'), jd = K(7, 'jadi'), ty = K(7, 'tanya'), bj = K(7, 'bajet');
  let s = langit();
  if (t < jm - .06) return s + (t > pr - .5 ? hujanDuit(t, 9) : '') + (t < K(7, 'biasanya') - .06 ? geranS(540, 740, 1.4, -2, 'Syarat baharu:', 'LULUS', GREEN) + burst(540, 740, t, ll, YEL, 400, 32) : bigSack(540, 1160, 1.55 * hentak(t, K(7, 'bayar')), ['PREMIUM', 'RM ?'], MERAH, '#C9473A', 1 - .06 * punch(t, pr), 78) + burst(540, 840, t, pr, YEL, 420, 34)) + pas(t, .84, t > pr ? pk(t) : cheer(t, 13), t > pr ? pk(t, 1) : cheer(t + .1, 13), t > pr ? 'surprised' : 'grin', t > pr ? 'surprised' : 'grin', 135, 945) + (t > pr - .06 ? C(t, pr, 'BAYAR PREMIUM!', DARAH) : C(t, ll, 'KALAU LULUS...', GREEN));
  if (t < jd - .06) return s + [['NEGERI A', 250, JINGGA, 360], ['NEGERI B', 540, BIRU, 620], ['NEGERI C', 830, UNGU, 480]].map(([n, x, c, h], i) => G(x, 1184, pop(t, jm - .06 + i * .09, .22), kotakP(-120, -h, 240, h, c, 13, 20) + T(0, -h + 84, 'RM ?', 74, '#fff') + T(0, -h + 150, n, 44, '#fff'))).join('') + burst(540, 760, t, ng, YEL, 430, 34) + pas(t, .5, pk(t), pk(t, 1), 'surprised', 'surprised', 90, 990) + C(t, ng, 'IKUT NEGERI!', BIRU, 3);
  s += kira(700, 760, 1.35 * hentak(t, jd), 5) + burst(700, 760, t, ty, YEL, 380, 32) + bual(330, 480, pop(t, ty, .2), ['Premium', 'berapa?'], 220, 760, INK, 68);
  return s + abg({ x: 200, y: 1366 + hop(t, 12, 16), s: 1, expr: 'surprised', look: [.7, -.4], ...tunjuk(t) }) + kak({ x: 960, y: 1366 + hop(t + .1, 12, 16), s: .74, flip: true, expr: 'grin', look: [.7, -.4], ...tunjuk(t, 1) }) + (t > bj - .06 ? C(t, bj, 'BARU KIRA BAJET!', GREEN, 3) : C(t, ty, 'TANYA DULU!', DARAH));
}
function b8(t) {                             // pelan lulus majlis
  const pl = K(8, 'pelan'), lu = K(8, 'lulus'), mj = K(8, 'majlis'), se = K(8, 'selagi'), jg = K(8, 'jangan'), bn = K(8, 'bina');
  let s = langit();
  if (t < lu - .2) return s + pelanRumah(540, 740, 1.45 * hentak(t + .1, pl), Math.sin(t * 5) * 2) + burst(540, 740, t, .05, YEL, 400, 32) + pas(t, .78, tunjuk(t), tunjuk(t, .5), 'grin', 'grin', 115, 965) + C(t, K(8, 'rumah'), 'PELAN RUMAH', BIRU);
  if (t < se - .06) return s + majlis(540, 1184, 1.38 * (1 + .03 * punch(t, mj))) + pelanRumah(800, 560, .62, 7, hentak(t, lu)) + burst(540, 860, t, mj, YEL, 430, 34) + pas(t, .8, tunjuk(t), cheer(t, 13), 'confident', 'grin', 130, 950) + C(t, mj, 'LULUS MAJLIS!', GREEN);
  s += landed(540, 1180, 1.28, .5, t, { mati: t > jg - .06 }) + (t > jg - .06 ? silang(540, 880, hentak(t, jg), 2.2) : '') + burst(540, 860, t, jg, YEL, 430, 34);
  return s + pemaju({ x: 150, y: 1366 + hop(t, 13, 16), s: .84, expr: 'surprised', look: [.7, -.5], ...pk(t) }) + kak({ x: 935, y: 1366 + hop(t + .1, 13, 16), s: .84, flip: true, expr: 'surprised', look: [.7, -.5], ...pk(t, 1) }) + (t > jg - .06 ? C(t, bn, 'JANGAN MULA BINA!', DARAH) : C(t, K(8, 'belum'), 'BELUM LULUS?', JINGGA, 3));
}
function b9(t) {                             // denda, dirampas
  const lg = K(9, 'langgar'), dn = K(9, 'denda'), la = K(9, 'lagi'), rp = K(9, 'dirampas');
  let s = langit() + merahL(.1);
  if (t < la - .06) return s + (t < dn - .06 ? amaran(540, 740, 1.55 * hentak(t, lg - .1), Math.sin(t * 12) * 4) : G(540, 740, 1.3 * hentak(t, dn), `<rect x="-226" y="-262" width="480" height="570" rx="24" fill="#000" opacity=".15"/>` + kotak(460, 550, '#FFFDF6', INK, 24, 13) + `<rect x="-230" y="-275" width="460" height="136" rx="24" fill="${DARAH}" stroke="${INK}" stroke-width="13"/>` + T(0, -178, 'NOTIS', 88, '#fff') + T(0, -10, 'DENDA', 128, DARAH) + [54, 104, 154].map((v, i) => `<path d="M-170,${v} H${i < 2 ? 170 : 40}" stroke="#D9CFB8" stroke-width="18" stroke-linecap="round"/>`).join('') + bill(90, 200, 190, -10), -3)) + burst(540, 740, t, t < dn - .06 ? lg : dn, YEL, 400, 34) + pas(t, .84, pk(t), pk(t, 1), 'surprised', 'sad', 130, 950) + (t > dn - .06 ? C(t, dn, 'KENA DENDA!', DARAH) : C(t, lg, 'LANGGAR SYARAT?', JINGGA, 3));
  const q = t > rp - .06;
  s += `<g ${q ? 'style="filter:grayscale(.8)"' : ''}>${kebun(540, 1130, 1.08, 1)}${RK(540, 1030, .95)}</g>` + (q ? mangga(540, 800, 2.1 * hentak(t, rp)) : '') + burst(540, 820, t, rp, YEL, 420, 34);
  return s + airmata(150, 1366, .84, t, rp) + pas(t, .84, pk(t), pk(t, 1), q ? 'sad' : 'surprised', q ? 'sad' : 'surprised', 150, 930) + (q ? C(t, rp, 'TANAH DIRAMPAS!', DARAH) : C(t, K(9, 'teruk'), 'LAGI TERUK...', INK, 3));
}
const borangKosong = (x, y, p, t) => G(x, y, p, `<rect x="-246" y="-300" width="520" height="640" rx="26" fill="#000" opacity=".15"/>` + kotak(510, 620, '#FFFDF6', INK, 30, 13) + T(0, -216, 'SENARAI SEMAK', 60, INK) + [0, 1, 2, 3].map(i => kotakP(-200, -150 + i * 105, 66, 66, '#fff', 9, 14) + `<path d="M-100,${-117 + i * 105} H190" stroke="#D9CFB8" stroke-width="22" stroke-linecap="round"/>`).join(''), Math.sin(t * 5) * 2);
function b10(t) {                            // semak 4 benda
  const sm = K(10, 'semak'), a = [K(10, 'kategori'), K(10, 'syarat'), K(10, 'zon'), K(10, 'jalan')];
  let s = langit();
  if (t < a[0] - .06) return s + borangKosong(620, 790, hentak(t + .1, .06), t) + kanta(700 + Math.sin(t * 5) * 90, 800 + Math.cos(t * 5) * 90, 1.4, 0) + burst(620, 790, t, sm, YEL, 380, 32) + saya({ x: 200, y: 1366 + hop(t, 12, 16), s: 1, expr: 'confident', ...tunjuk(t) }) + tagSaya(200, 660, pop(t, .1, .2)) + C(t, K(10, 'empat'), 'SEMAK 4 BENDA!', DARAH);
  s += ['Kategori tanah', 'Syarat nyata', 'Zon majlis', 'Jalan masuk'].map((x, i) => t > a[i] - .06 ? semakan(420 + i * 152, .94 * hentak(t, a[i]), i + 1, x, pop(t, a[i] + .3, .2)) + burst(540, 420 + i * 152, t, a[i], YEL, 420, 26) : '').join('');
  const j = a.filter(x => t > x - .06).length - 1;
  return s + saya({ x: 540, y: 1366 + hop(t, 12, 16), s: .62, expr: 'confident', ...tunjuk(t) }) + pas(t, .62, tunjuk(t), tunjuk(t, 1), 'surprised', 'grin', 180, 900) + C(t, a[j], ['KATEGORI', 'SYARAT NYATA', 'ZON MAJLIS', 'JALAN MASUK'][j], [GREEN, DARAH, BIRU, JINGGA][j], j % 2 ? 3 : -3);
}
function b11(t) {                            // soalan komen
  const n1 = K(11, 'nak'), rm_ = K(11, 'rumah'), n2 = K(11, 'nak#2'), bk = K(11, 'berkebun'), km = K(11, 'komen');
  let s = langit();
  if (t < n1 - .06) return s + kosong(540, 1120, 1.05) + papanJ(540, 940, 0) + G(540, 720, 1.2 * hentak(t, K(11, 'tanah')), kotak(640, 260, '#fff', INK, 44, 14) + T(0, -16, 'TANAH', 92, INK) + T(0, 82, 'PERTANIAN', 100, GREEN), -3) + burst(540, 720, t, K(11, 'pertanian'), YEL, 420, 32) + pas(t, .86, tunjuk(t), tunjuk(t, .5), 'grin', 'grin', 150, 930) + C(t, K(11, 'korang'), 'KORANG ADA?', BIRU);
  const kd = (x, p, rot, txt, col, isi) => G(x, 655, p, kotak(460, 540, '#fff', INK, 44, 14) + isi + `<rect x="-205" y="150" width="410" height="96" rx="26" fill="${col}"/>` + T(0, 217, txt, 58, '#fff'), rot);
  s += kd(285, 1.04 * hentak(t, n1) * (1 + .05 * punch(t, rm_)), -3, 'BINA RUMAH', DARAH, house(0, 110, .72)) + kd(795, 1.04 * hentak(t, n2) * (1 + .05 * punch(t, bk)), 3, 'BERKEBUN', GREEN, kebun(0, 100, .46, 1) + [-120, 0, 120].map(k => anakPokok(k, 10, 2.1 + .1 * Math.sin(t * 9 + k))).join('')) + burst(285, 600, t, rm_, YEL, 310, 28) + burst(795, 600, t, bk, YEL, 310, 28);
  return s + pas(t, .62, t > km ? cheer(t, 13) : pk(t), t > km ? cheer(t + .1, 13) : pk(t, 1), t > km ? 'grin' : 'surprised', t > km ? 'grin' : 'surprised', 150, 930) + (t > km - .06 ? G(540, 655, hentak(t, km), kotak(150, 150, YEL, INK, 75, 12) + T(0, 46, '?', 130, INK)) + C(t, km, 'KOMEN BAWAH!', DARAH) : t > rm_ - .06 ? C(t, t > bk - .06 ? bk : rm_, t > bk - .06 ? 'BERKEBUN?' : 'BINA RUMAH?', t > bk - .06 ? GREEN : DARAH, 3) : '');
}

function s12(t, w) {                          // CTA: klik website di bio, jangan lupa follow
  const mk = w(2), kl = w(3), nb = w(4), bi = w(6), jl = w(7), fo = w(9) + .12, inf = w(12), ll = w(14);
  const tekan = nb + .12, on = t > fo, tap = t > tekan;
  let s = langit() + confetti(t, tekan, 44, 540, 850) + confetti(t, fo, 60, 540, 800);
  const y0 = 860 + (1 - easeOut(seg(t, .0, .3))) * 900;
  let p = `<rect x="-282" y="-470" width="580" height="960" rx="66" fill="#000" opacity=".16"/>` + kotak(564, 940, INK, INK, 64, 8) + `<rect x="-258" y="-446" width="516" height="892" rx="44" fill="#fff"/><rect x="-66" y="-430" width="132" height="30" rx="15" fill="${INK}"/>`;
  p += `<circle cy="-296" r="84" fill="#1B2A4A" stroke="${YEL}" stroke-width="10"/>` + house(0, -256, .26) + `<rect x="-120" y="-190" width="240" height="26" rx="13" fill="#D9D2C5"/>`;
  p += G(0, -92, 1 + .16 * punch(t, fo, 1, 7) + (t > jl && !on ? .05 * Math.sin(t * 14) : 0), `<rect x="-205" y="-54" width="410" height="108" rx="54" fill="${on ? GREEN : MERAH}" stroke="${INK}" stroke-width="10"/>${T(0, 22, on ? '✓ FOLLOWING' : '+ FOLLOW', on ? 50 : 64, '#fff')}`);
  p += T(-196, 24, 'BIO', 40, '#8A8178') + G(0, 100, pop(t, .15, .2) * (1 + .16 * punch(t, tekan, 1, 7) + (t > mk && !tap ? .05 * Math.sin(t * 14) : 0)), `<rect x="-232" y="-60" width="464" height="120" rx="26" fill="${tap ? '#2EB872' : YEL}" stroke="${INK}" stroke-width="10"/><g transform="translate(-172,0)"><circle r="38" fill="#fff" stroke="${INK}" stroke-width="7"/><circle r="22" fill="#BFE6FF" stroke="${INK}" stroke-width="5"/><ellipse rx="9" ry="22" fill="none" stroke="${INK}" stroke-width="4"/><path d="M-22,0 H22" stroke="${INK}" stroke-width="4"/></g>${T(44, 19, 'WEBSITE SAYA', 45, tap ? '#fff' : INK)}`);
  for (let i = 0; i < 6; i++) p += `<rect x="${-232 + (i % 3) * 158}" y="${196 + Math.floor(i / 3) * 122}" width="148" height="112" rx="14" fill="${['#BFE6FF', '#FFE4A0', '#CFEBC0', '#F7C9D2', '#D9CCF2', '#FFD3B0'][i]}" stroke="${INK}" stroke-width="5"/>` + house(-158 + (i % 3) * 158, 296 + Math.floor(i / 3) * 122, .17, ['#E07A5F', '#4C8FD6', '#7CC56B'][i % 3]);
  s += G(540, y0, .98, p) + burst(540, 960, t, tekan, YEL, 300, 20) + burst(540, 770, t, fo, YEL, 280, 20);
  const a = seg(t, kl - .1, tekan), b = seg(t, jl, fo), px = a < 1 || b <= 0 ? lerp(960, 640, easeOut(a)) : lerp(640, 620, easeIO(b)), py = a < 1 || b <= 0 ? lerp(1250, 985, easeOut(a)) : lerp(985, 800, easeIO(b));
  const g = i => (on || (tap && t < jl)) ? cheer(t + i * .1, 13) : { front: [112, -60 + Math.sin(t * 10 + i) * 16, -1] };
  s += abg({ x: 155, y: 1372 + hop(t, 10, on ? 26 : 10), s: .56, expr: 'grin', look: [.7, -.5], ...g(0) }) + kak({ x: 925, y: 1372 + hop(t + .15, 10, on ? 26 : 10), s: .55, flip: true, expr: 'grin', look: [.7, -.5], ...g(1) });
  return s + jari(px, py, Math.min(clamp((t - kl + .1) * 8), 1 - seg(t, fo + .35, fo + .55)));
}


/* ---------- kad atas: [indeks perkataan, html] ---------- */
const two = (a, b, col) => `<div style="font-size:${Math.min(56, Math.floor(860 / a.length))}px">${a}</div><div style="font-size:${Math.min(98, Math.floor(860 / b.length))}px;line-height:1.05;color:${col}">${b}</div>`;
/* ---------- kad atas, kapsyen, nota, hentakan: [perkataan, ...] ---------- */
const HEAD = [
  [['', 'DAH BELI TANAH', 'TAK BOLEH BINA?', DARAH], ['kenapa', 'DAH BELI TANAH', 'KENAPA?', DARAH]],
  [['', 'BUKA GERAN', 'TENGOK KATEGORI', BIRU], ['pertanian', 'KATEGORI TANAH', 'PERTANIAN', GREEN]],
  [['', 'JANGAN RISAU', 'BOLEH, ADA HAD', GREEN]],
  [['', 'HAD KAWASAN RUMAH', '1/5 ATAU 2 HEKTAR', DARAH]],
  [['', 'CONTOH KIRAAN', 'TANAH 1 EKAR', GREEN]],
  [['', 'LEPAS TU BACA', 'SYARAT NYATA', DARAH]],
  [['', 'TUKAR SYARAT DI', 'PEJABAT TANAH', BIRU], ['kerajaan', 'SIAPA PUTUSKAN?', 'KERAJAAN NEGERI', UNGU]],
  [['', 'BILA LULUS', 'BAYAR PREMIUM', DARAH], ['jumlahnya', 'JUMLAH PREMIUM', 'IKUT NEGERI', BIRU], ['jadi', 'SEBELUM KIRA BAJET', 'TANYA DULU', GREEN]],
  [['', 'PELAN RUMAH', 'KENA LULUS MAJLIS', GREEN], ['selagi', 'BELUM LULUS?', 'JANGAN BINA DULU', DARAH]],
  [['', 'AWAS!', 'LANGGAR SYARAT', DARAH]],
  [['', 'SEBELUM BELI', 'SEMAK 4 BENDA', DARAH]],
  [['', 'ADA TANAH PERTANIAN?', 'NAK BUAT APA?', GREEN], ['komen', 'NAK YANG MANA?', 'KOMEN BAWAH', DARAH]],
  [['', 'NAK TAHU', 'MAKLUMAT?', BIRU], ['klik', 'KLIK WEBSITE', 'DI BIO!', GREEN], ['jangan', 'JANGAN LUPA', 'FOLLOW TAU!', MERAH]],
].map((a, i) => a.map(([k, x, y, c]) => [k ? IDX(i, k) : -1, () => two(x, y, c)]));
const CAPS = [
  'dah:Dah *BELI TANAH,*|tapi:tapi *TAK BOLEH*|terus:terus bina rumah!|kenapa:*KENAPA?*',
  'buka:Buka *GERAN,*|tengok:tengok *KATEGORI!*|kalau:Kalau tertulis|pertanian:*PERTANIAN,*|tanah#2:tanah tu memang|untuk:untuk|bercucuk:*BERCUCUK TANAM!*',
  'tapi:Tapi|jangan:*JANGAN RISAU!*|undang-undang:*UNDANG-UNDANG*|benarkan:benarkan *PEMILIK*|bina:*BINA RUMAH* sendiri,|cuma:cuma *ADA HAD!*',
  'kawasan:Kawasan *RUMAH,*|tak:tak boleh lebih|satu:*1/5 TANAH,*|atau:atau *2 HEKTAR!*|ikut:Ikut mana|yang:yang *LEBIH KECIL!*',
  'contoh:Contoh,|tanah:tanah *1 EKAR!*|satu#2:*1/5* tu,|lebih:lebih kurang|lapan:*8,700*|kaki:*KAKI PERSEGI!*',
  'lepas:Lepas tu, baca|syarat:*SYARAT NYATA*|dalam:dalam geran!|kalau:Kalau tulis|getah:*GETAH SAHAJA,*|kena:kena *TUKAR SYARAT*|dulu:*DULU!*',
  'mohon:Mohon *TUKAR SYARAT*|kat:kat|pejabat:*PEJABAT TANAH!*|kerajaan:*KERAJAAN NEGERI*|yang:yang putuskan,|lulus:*LULUS* atau *TIDAK!*',
  'kalau:Kalau *LULUS,*|biasanya:biasanya kena|bayar:bayar *PREMIUM!*|jumlahnya:Jumlahnya|ikut:*IKUT NEGERI,*|jadi:jadi *TANYA DULU*|sebelum:sebelum|kira:kira *BAJET!*',
  'pelan:*PELAN RUMAH* pun,|kena:kena *LULUS MAJLIS!*|selagi:Selagi|belum:*BELUM LULUS,*|jangan:*JANGAN* mula bina!',
  'kalau:Kalau|langgar:*LANGGAR SYARAT,*|boleh:boleh kena *DENDA!*|lagi:Lagi *TERUK,*|tanah#2:tanah boleh|dirampas:*DIRAMPAS!*',
  'sebelum:Sebelum beli,|semak:semak *4 BENDA!*|kategori:*KATEGORI TANAH,*|syarat:*SYARAT NYATA,*|zon:*ZON MAJLIS,*|dan:dan *JALAN MASUK!*',
  'kalau:Kalau korang ada|tanah:*TANAH PERTANIAN,*|nak:nak *BINA RUMAH,*|atau:atau nak|berkebun:*BERKEBUN?*|komen:*KOMEN BAWAH!*',
  'nak:Nak tahu *maklumat?*|klik:Klik *WEBSITE*|di:di *BIO!*|jangan:Jangan lupa|follow:*FOLLOW* tau!|untuk:untuk info|lebih:*lebih lanjut!*',
].map((s, i) => s.split('|').map(c => { const j = c.indexOf(':'); return [IDX(i, c.slice(0, j)), c.slice(j + 1).replace(/\*([^*]+)\*/g, '<b>$1</b>')]; }));
const KTN = 'Kanun Tanah Negara, Seksyen 115. Tertakluk syarat nyata.<br>Sabah dan Sarawak guna undang-undang sendiri.';
const DISC = ['Panduan umum tanah pertanian di Semenanjung Malaysia.', 'Semak kategori dan syarat pada geran atau carian rasmi.', KTN, KTN, '1 ekar = 43,560 kaki persegi. 1/5 = 8,712 kaki persegi.<br>Majlis atau bank boleh tetapkan syarat lain.', 'Kanun Tanah Negara, Seksyen 115(3) dan 124.', 'Kanun Tanah Negara, Seksyen 124.', 'Contoh sahaja. Minta anggaran daripada Pejabat Tanah.', 'Majlis boleh minta tanah ditukar syarat dulu.<br>Tanya majlis sebelum buat pelan.', 'Kanun Tanah Negara, Seksyen 127.', 'Sahkan dengan Pejabat Tanah dan majlis sebelum bayar.', 'Maklumat umum sahaja.', 'Maklumat umum sahaja.'];
const HITS = ['beli boleh bina kenapa', 'geran kategori pertanian bercucuk', 'risau undang-undang bina had', 'rumah perlima dua kecil', 'ekar perlima lapan persegi', 'nyata getah tukar', 'mohon pejabat putuskan lulus tidak', 'lulus premium negeri tanya bajet',
  'rumah majlis belum jangan bina', 'langgar denda teruk dirampas', 'empat kategori syarat zon jalan', 'tanah rumah berkebun komen', 'maklumat website bio follow info'].map((s, i) => s.split(' ').map(k => IDX(i, k)));   // hentakan kamera
const FN = [b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, s12];
if (FIT.length !== FN.length) throw new Error('Bilangan babak tak sama dengan lines.json');
