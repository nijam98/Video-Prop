// Beli tanah + bina rumah guna LPPSA (Jenis 4 dan Jenis 6). Watak abg + kak, latar langit dan CTA (s10, babak 11) sama dengan video 32.
// w(i) = saat perkataan ke-i dalam babak itu. Fakta dan rujukan dalam README.md.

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

/* ---------- alat video 33: beli tanah + bina rumah guna LPPSA ---------- */
// Lot tanah kosong berpagar pancang; (x, y) = tengah tepi depan
const lot = (x, y, s, isi = '', col = '#7CC56B') => `<g transform="translate(${f(x)},${f(y)}) scale(${f(s * 1000) / 1000})"><path d="M-330,0 V44 H330 V0 Z" fill="#8A5A3B" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><path d="M-262,-84 H262 L330,0 H-330 Z" fill="${col}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><path d="M-250,-78 H250 L312,-10 H-312 Z" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="22 16"/>${[[-262, -84], [262, -84], [-330, 0], [330, 0]].map(([a, b]) => `<path d="M${a},${b + 6} v-52" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M${a},${b + 4} v-50" stroke="${DARAH}" stroke-width="10" stroke-linecap="round"/>`).join('')}${isi}</g>`;
// Rumah dibina dari bawah ke atas; q = 0..1 siap. Garis putus = pelan
const binaR = (x, y, s, q, roof = '#E8503E') => { const h = 480 * clamp(q); return `<g transform="translate(${f(x)},${f(y)}) scale(${f(s * 1000) / 1000})">` + (q < 1 ? `<path d="M-200,0 V-290 M200,0 V-290 M-246,-280 L0,-470 L246,-280 Z" fill="#fff" fill-opacity=".45" stroke="${BIRU}" stroke-width="10" stroke-dasharray="24 16" stroke-linejoin="round"/>` : '') +
  `<clipPath id="bn"><rect x="-300" y="${f(-h)}" width="600" height="${f(h + 12)}"/></clipPath><g clip-path="url(#bn)">${house(0, 0, 1, roof)}</g>` + (q > 0 && q < 1 ? `<path d="M-262,${f(-h)} H262" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M-262,${f(-h)} H262" stroke="${YEL}" stroke-width="12" stroke-linecap="round"/>` : '') + `</g>`; };
const kadBT = (x, y, p, ok, rot) => pilihOT(x, y, p, ok, rot).replace('>OKAY<', '>BOLEH<').replace('font-size="120"', `font-size="${ok ? 104 : 120}"`);
const ikT = `<g transform="translate(0,48) scale(.3)">${lot(0, 0, 1)}<path d="M0,-30 V-190" stroke="${INK}" stroke-width="30"/><g transform="translate(0,-230)">${kotak(270, 170, YEL, INK, 20, 16)}${T(0, 34, 'LOT', 100, INK)}</g></g>`;
const ikR = `<g transform="translate(0,72)">${house(0, 0, .33, '#E8503E')}</g>`;
const kadL = (x, y, p, n, txt, ik, col, rot = 0) => G(x, y, p, `<rect x="-205" y="-226" width="430" height="490" rx="40" fill="#000" opacity=".15"/>` + kotak(430, 480, '#fff', INK, 40, 13) + `<g transform="translate(0,-16) scale(1.75)">${ik}</g>` + T(0, 194, txt, huruf(txt, 78, 370), col), rot) + G(x - 170 * p, y - 210 * p, p, nombor(0, 0, .74, n, col));
const kadJ = (x, y, p, jenis, txt, col, rot = 0) => G(x, y, p, kotak(430, 250, col, INK, 36, 13) + T(0, -26, jenis, 84, '#fff') + T(0, 66, txt, huruf(txt, 60, 370), YEL), rot);
// Donat kelayakan; q = bahagian untuk tanah
const donatK = (x, y, p, q, col) => donatG(x, y, p, q, col).replace('>GAJI<', '>TANAH<');
// Lot lidi: satu tanah dipotong jalur nipis
const lidi = (x, y, p) => G(x, y, p, `<rect x="-330" y="-206" width="680" height="440" rx="20" fill="#000" opacity=".15"/>` + kotak(660, 430, '#9BD586', INK, 18, 13) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${-322 + i * 80.5}" y="-207" width="80.5" height="414" fill="${i % 2 ? '#8CCB74' : '#B5E3A0'}"/><path d="M${-322 + i * 80.5},-207 V207" stroke="${INK}" stroke-width="7" stroke-dasharray="20 12"/><circle cx="${-282 + i * 80.5}" cy="-128" r="27" fill="#fff" stroke="${INK}" stroke-width="7"/>${T(-282 + i * 80.5, -114, i + 1, 40, INK)}`).join('') + kotak(660, 430, 'none', INK, 18, 13));
const geranI = (x, y, s, rot, a, b, n2 = 'NAMA ANDA') => geranB(x, y, s, rot, [{ n: 'INDIVIDU', ikon: a > 0 ? `<g transform="scale(${f(a * 100) / 100})">${tick}</g>` : '', z: 52, col: a > 0 ? '#D9F5E3' : '#F3ECD9' }, { n: n2, ikon: b > 0 ? `<g transform="scale(${f(b * 100) / 100})">${tick}</g>` : '', z: 48, col: b > 0 ? '#D9F5E3' : '#F3ECD9' }]);
// Pelan rumah (kertas biru); c = cap LULUS
const pelan = (x, y, p, c, rot = 0) => G(x, y, p, `<rect x="-300" y="-236" width="630" height="510" rx="20" fill="#000" opacity=".15"/>` + kotak(620, 500, '#2B5FB3', INK, 20, 13) + [-200, -100, 0, 100, 200].map(k => `<path d="M${k},-240 V240 M-300,${k} H300" stroke="#5B8AD6" stroke-width="4"/>`).join('') + T(0, -178, 'PELAN RUMAH', 60, '#fff') +
  `<path d="M-150,190 V10 H150 V190 Z M-190,14 L0,-130 L190,14 Z M-34,190 V84 H34 V190 M-114,56 h52 v52 h-52 Z M62,56 h52 v52 h-52 Z" fill="none" stroke="#fff" stroke-width="11" stroke-linejoin="round"/><path d="M-226,10 V190 M-240,10 h28 M-240,190 h28" stroke="${YEL}" stroke-width="8"/>` + (c > 0 ? G(70, 96, c, kotak(410, 150, '#fff', GREEN, 26, 17) + T(0, 38, 'LULUS!', 106, GREEN), -9) : ''), rot);
const kalT = (x, y, p, c, rot = 0) => G(x, y, p, `<rect x="-205" y="-215" width="430" height="470" rx="34" fill="#000" opacity=".15"/>` + kotak(430, 470, '#fff', INK, 34, 13) + `<path d="M-215,-100 V-201 q0,-34 34,-34 H181 q34,0 34,34 V-100 Z" fill="${DARAH}" stroke="${INK}" stroke-width="13"/>` + [-110, 110].map(k => `<rect x="${k - 15}" y="-276" width="30" height="88" rx="15" fill="#D5DCE4" stroke="${INK}" stroke-width="9"/>`).join('') + T(0, -128, 'PELAN', 78, '#fff') + T(0, 40, 'TAMAT', 104, DARAH) + T(0, 138, 'TEMPOH', 82, INK) + (c > 0 ? silang(0, 40, c, 1.75) : ''), rot);

/* ---------- babak ---------- */
function s1(t, w) {                          // HOOK: beli tanah, bina rumah, guna LPPSA, boleh ke tak?
  const bn = w(2), rh = w(3), lp = w(5), bo = w(6), ya = w(9), tp = w(10), sl = w(11), rt = w(13), tj = w(14), jd = w(15);
  let s = langit();
  if (t < bo - .06) {                        // bingkai pertama terus nampak lot tanah + soalan
    const q = easeOut(seg(t, bn - .05, rh + .25)), b = t > bn - .08;
    s += lot(540, 1190, 1.02) + (b ? binaR(540, 1158, 1.02, Math.max(.02, q)) + burst(540, 900, t, rh, YEL, 380, 28) : `<g transform="translate(540,1130) scale(1.5)">${papanJual}</g>`);
    s += pasang(t, .8, b ? 'grin' : 'surprised', b ? 'grin' : 'surprised', b ? cheer(t, 13) : pk(t), b ? cheer(t + .1, 13) : pk(t, 1), hop(t, 13, 22), hop(t + .1, 13, 22), 135, 945);
    s += b ? cop(540, 470, t, bn, 'BINA RUMAH!', BIRU, 118, 3) : G(540, 470, 1 + .1 * punch(t, w(1)), cop(0, 0, 1, 0, 'BELI TANAH!', DARAH, 122, -4));
    return s + (t > w(4) ? cop(540, 1262, t, w(4) + .05, 'GUNA LPPSA?', GREEN, 118, -3) + burst(540, 1262, t, lp, YEL, 420, 28) : '');
  }
  if (t < tp - .06) {
    const y = t > ya - .05, k = y ? easeOut(seg(t, ya - .05, ya + .12)) : 0, d = Math.sin(t * 15) * 9;
    s += (k < 1 ? kadBT(lerp(790, 1500, k), 735 - d, .98 * pop(t, w(8) - .3, .2), false, 5) : '') + kadBT(lerp(290, 540, k), 735 + (y ? 25 : d), (.98 + .3 * k) * pop(t + .05, bo - .06, .2) * (1 + .07 * punch(t, ya)), true, lerp(-5, 0, k));
    s += y ? burst(540, 800, t, ya, YEL, 400, 30) + confetti(t, ya, 56, 540, 850) : soal(t, [[120, 560, 95], [960, 560, 95]]);
    return s + pasang(t, .62, y ? 'grin' : 'surprised', y ? 'grin' : 'surprised', y ? cheer(t, 13) : pk(t), y ? cheer(t + .1, 13) : pk(t, 1), hop(t, 13, 22), hop(t + .1, 13, 22), 130, 950) + cop(540, 1262, t, y ? ya : bo, y ? 'BOLEH!' : 'BOLEH KE TAK?', y ? GREEN : INK, y ? 140 : 92, -3);
  }
  const x = t > tj - .05, g = shake(t, sl, 20) + shake(t, jd, 22);
  s += merahL(.12 + .05 * Math.sin(t * 13)) + lot(540 + g, 1190, 1.02) + `<g transform="rotate(${f(-9 * easeOut(seg(t, rt, tj)))} 340 1158)">${binaR(540 + g, 1158, 1.02, .55)}</g>` + G(540, 860, x ? hentak(t, tj) : 0, silang(0, 0, 1, 2.3)) + burst(540, 860, t, tj, DARAH, 330, 28);
  s += pasang(t, .76, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 13, 18), hop(t + .1, 13, 18), 130, 950) + (x ? airmata(130, 1366, .76, t, tj) + airmata(950, 1366, .76, t, tj) : '');
  return s + (t > rt - .06 ? cop(540, 1262, t, rt, 'RUMAH TAK JADI!', DARAH, 92, -3) + burst(540, 1262, t, jd, YEL, 420, 28) : cop(540, 1262, t, tp + .05, t > sl - .1 ? 'SILAP LANGKAH' : 'TAPI...', INK, 96, 2));
}
function s2(t, w) {                          // dua langkah, dua pembiayaan, satu kelayakan
  const dl = w(1), bt = w(3), tn = w(4), br = w(6), rh = w(8), dp = w(9), dk = w(12), st = w(13), ky = w(14);
  let s = langit();
  if (t < dp - .06) {
    s += kadL(290, 725 + Math.sin(t * 6) * 6, 1 * pop(t + .1, 0, .2) * (1 + .09 * punch(t, tn)), '1', 'BELI TANAH', ikT, DARAH, -2) + kadL(800, 725 - Math.sin(t * 6) * 6, 1 * pop(t, dl - .1, .2) * (1 + .09 * punch(t, rh)), '2', 'BINA RUMAH', ikR, BIRU, 2);
    s += burst(290, 735, t, tn, YEL, 260, 24) + burst(800, 735, t, rh, YEL, 260, 24);
    return s + pasang(t, .58, 'grin', 'grin', tunjuk(t), tunjuk(t, .4), hop(t, 12, 22), hop(t + .1, 12, 22), 130, 950) + (t > br - .06 ? cop(540, 1240, t, br, 'BARU BINA!', BIRU, 104, -3) : t > bt - .06 ? cop(540, 1240, t, bt, 'TANAH DULU!', DARAH, 104, -3) : cop(540, 1240, t, dl, '2 LANGKAH', INK, 108, 2));
  }
  const o = t > dk - .06;
  s += kadJ(285, 560, 1 * pop(t + .05, dp - .06, .2), 'JENIS 4', 'BELI TANAH', DARAH, -3) + kadJ(795, 560, 1 * pop(t, dp + .12, .2), 'JENIS 6', 'BINA RUMAH', BIRU, 3) + G(540, 560, pop(t, dp + .25, .2), `<circle r="62" fill="${YEL}" stroke="${INK}" stroke-width="12"/>${T(0, 30, '+', 96, INK)}`);
  if (o) s += anak(540, 765, .9 * pop(t, dk - .06, .2), Math.sin(t * 10) * 10) + G(540, 985, hentak(t, st) * (1 + .06 * punch(t, ky)), kotak(560, 260, GREEN, INK, 46, 15) + T(0, 0, '1', 170, '#fff', `transform="translate(-180,56)"`) + T(80, -6, 'KELAYAKAN', 60, '#fff') + T(80, 72, 'SAHAJA', 76, YEL), Math.sin(t * 5) * 2) + burst(540, 985, t, st, YEL, 330, 28) + confetti(t, ky, 40, 540, 950);
  return s + pasang(t, .6, o ? 'grin' : 'surprised', o ? 'grin' : 'surprised', o ? cheer(t, 13) : pk(t), o ? cheer(t + .1, 13) : pk(t, 1), hop(t, 12, 20), hop(t + .1, 12, 20), 125, 955) + (o ? '' : cop(540, 1000, t, w(10), '2 PEMBIAYAAN', INK, 94, -3));
}
function s3(t, w) {                          // langkah 1: geran individu, lot lidi tak lepas
  const bl = w(2), wj = w(4), gr = w(6), iv = w(7), ss = w(8), kd = w(10), ll = w(11), ld = w(12), tk = w(13), lp = w(14);
  let s = langit();
  if (t < wj - .06) return s + besarNo(t, '1', 'BELI TANAH', DARAH);
  if (t < ll - .06) {
    s += geranI(540, 830, 1.32 * pop(t + .05, wj - .06, .2) * (1 + .05 * punch(t, gr) + .06 * punch(t, kd)), Math.sin(t * 4) * 2, hentak(t, iv), hentak(t, kd), 'KEDIAMAN') + burst(540, 830, t, iv, GREEN, 380, 28) + burst(540, 830, t, kd, GREEN, 380, 28) + confetti(t, kd, 36, 540, 850);
    return s + pasang(t, .76, 'grin', 'grin', cheer(t, 13), cheer(t + .1, 13), hop(t, 12, 24), hop(t + .1, 12, 24), 130, 950) + (t > ss - .06 ? cop(540, 1262, t, ss, 'TANAH KEDIAMAN', GREEN, 88, 2) + burst(540, 1262, t, kd, YEL, 420, 28) : t > gr - .06 ? cop(540, 1262, t, gr, 'GERAN INDIVIDU', GREEN, 90, -3) : cop(540, 1262, t, wj, 'WAJIB!', DARAH, 128, -3));
  }
  const x = t > tk - .06;
  s += (x ? merahL(.12) : '') + lidi(540 + shake(t, tk, 20), 780, 1.2 * pop(t + .05, ll - .06, .2) * (1 + .05 * punch(t, ld))) + (x ? silang(540, 780, hentak(t, tk), 2.4) + burst(540, 780, t, tk, DARAH, 380, 30) : '');
  return s + pasang(t, .62, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 12, 18), hop(t + .1, 12, 18), 125, 955) + (x ? cop(540, 1240, t, tk + .05, 'TAK LEPAS!', DARAH, 126, -3) + burst(540, 1240, t, lp, YEL, 420, 28) : cop(540, 1240, t, ld, 'LOT LIDI?', JINGGA, 116, 2));
}
function s4(t, w) {                          // loan tanah maksimum 50% kelayakan
  const rm2 = w(1), th = w(3), ln = w(4), tn = w(5), mk = w(6), lm = w(7), pr = w(9), ky = w(10);
  let s = langit();
  if (t < ln - .06) return s + pasang(t, 1.1, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 14, 26), hop(t + .1, 14, 26), 320, 760) + burst(540, 900, t, rm2, YEL, 420, 28) + soal(t, [[110, 640, 110], [970, 640, 110]]) + cop(540, 470, t, rm2 - .15, 'RAMAI TAK TAHU!', DARAH, 92, -4) + burst(540, 470, t, th, YEL, 420, 26);
  const q = .5 * easeIO(seg(t, mk, pr));
  s += donatK(540, 830, 1.24 * pop(t + .04, ln - .06, .2) * (1 + .07 * punch(t, pr)), q, DARAH) + burst(540, 830, t, pr, YEL, 400, 30);
  s += tanda(205, 500, pop(t, ky - .06, .18), 'RUMAH', BIRU, 60) + tanda(870, 500, pop(t, tn - .06, .18), 'TANAH', DARAH, 60);
  return s + pasang(t, .68, 'confident', 'surprised', tunjuk(t), pk(t, 1), hop(t, 12, 18), hop(t + .1, 12, 18), 120, 960) + (t > lm - .06 ? cop(540, 1258, t, lm, 'MAKSIMUM 50%', DARAH, 104, -3) + burst(540, 1258, t, ky, YEL, 420, 28) : cop(540, 1258, t, ln, 'LOAN TANAH', INK, 104, 2));
}
function s5(t, w) {                          // contoh RM300,000: tanah 150k + rumah 150k
  const ly = w(1), rb = w(4), tn = w(5), mk = w(6), sr = w(10), bk = w(11), bn = w(13), rh = w(14);
  let s = langit();
  const a = t > tn - .06, b = t > bk - .06, q = easeOut(seg(t, bk, rh + .3));
  s += kadHarga(540, 452, pop(t + .1, 0, .2) * (1 + .06 * punch(t, rb)), 'Kelayakan', 'RM300,000', BIRU, 920, -1);
  const y = 640, bar = (x, p, atas, bawah, col) => G(x, y, p, kotak(452, 176, col, INK, 30, 13) + T(0, -14, atas, 50, '#fff') + T(0, 60, bawah, 76, '#fff'));
  if (a) s += bar(306, pop(t, tn - .06, .2) * (1 + .07 * punch(t, sr)), 'Loan tanah', 'RM150,000', DARAH) + burst(306, y, t, sr, YEL, 250, 22);
  if (b) s += bar(774, pop(t, bk - .06, .2) * (1 + .07 * punch(t, rh)), 'Bina rumah', 'RM150,000*', GREEN) + burst(774, y, t, rh, YEL, 250, 22);
  s += b ? lot(540, 1190, .94) + binaR(540, 1162, .8, q) + confetti(t, rh, 44, 540, 950) : a ? lot(540, 1190, .94 * pop(t, tn - .06, .22)) + `<g transform="translate(540,1140) scale(${f(1.1 * pop(t, mk - .1, .2) * 100) / 100})">${papanJual}</g>` : G(540, 930, .95 * pop(t, ly, .2), donatK(0, 0, 1, 1, BIRU).replace('>100%<', '>RM300K<').replace('font-size="104"', 'font-size="60"').replace('>TANAH<', '>LAYAK<'));
  s += pasang(t, .74, 'grin', b ? 'grin' : 'confident', b ? cheer(t, 13) : tunjuk(t), b ? cheer(t + .1, 13) : tunjuk(t, .4), hop(t, 12, b ? 26 : 14), hop(t + .1, 12, b ? 26 : 14), 120, 960);
  return s + (b ? cop(540, 1280, t, bn, 'BINA RUMAH!', GREEN, 98, -3) : a ? cop(540, 1280, t, mk, 'BELI TANAH', DARAH, 98, 2) : '');
}
function s6(t, w) {                          // luas tiada had, tapi satu lot; tanah pertanian semak dulu
  const tn = w(1), tk = w(2), hd = w(4), tp = w(5), st = w(6), lt = w(7), sj = w(8), tt = w(9), pt = w(10), sm = w(11), pj = w(12), dl = w(14);
  let s = langit();
  if (t < tp - .06) {
    const k = lerp(.62, 1.3, easeIO(seg(t, tn, hd + .1)));
    s += lot(540, 1010, k) + [-1, 1].map(d => G(540 + d * (330 * k + 10 + Math.sin(t * 12) * 12), 800, pop(t, tn, .2), `<g transform="rotate(${d > 0 ? -90 : 90})"><path d="M-34,-96 H34 V10 H82 L0,106 L-82,10 H-34 Z" fill="${YEL}" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/></g>`)).join('') + G(540, 760, 1 * pop(t, tk - .06, .2) * (1 + .1 * punch(t, hd)), infiniti(0, 0, 1)) + burst(540, 760, t, hd, YEL, 320, 28);
    return s + pasang(t, .6, 'grin', 'surprised', cheer(t, 13), pk(t, 1), hop(t, 12, 22), hop(t + .1, 12, 22), 130, 950) + (t > tk - .06 ? cop(540, 1262, t, tk, 'TAK ADA HAD!', GREEN, 108, -3) : cop(540, 1262, t, .02, 'LUAS TANAH?', BIRU, 104, 2));
  }
  if (t < tt - .06) {
    s += [[208, 0], [872, 1], [540, 2]].map(([x, i]) => { const m = i === 2; return `<g ${m ? '' : 'opacity=".62"'}>` + lot(x, 900, (m ? .78 : .46) * pop(t + .06, tp - .06 + i * .05, .2) * (m ? 1 + .1 * punch(t, st) : 1)) + `</g>` + (m ? betul(x, 730, 1.25 * hentak(t, st), 90) : silang(x, 860, hentak(t, lt), .95)); }).join('') + burst(540, 760, t, st, GREEN, 260, 24);
    return s + pasang(t, .66, 'confident', 'grin', tunjuk(t), tunjuk(t, .4), hop(t, 12, 18), hop(t + .1, 12, 18), 135, 945) + cop(540, 1240, t, st - .05, '1 LOT SAHAJA!', DARAH, 104, -3) + burst(540, 1240, t, sj, YEL, 420, 28);
  }
  const p = t > pj - .1;
  s += palm(100, 1186, 520, '#8A5A3B', '#4F9A57', Math.sin(t * 2) * 14) + palm(960, 1186, 470, '#8A5A3B', '#4F9A57', Math.sin(t * 2 + 1) * 14) + (p ? pejabat(540, 1184, 1.12 * pop(t, pj - .1, .2)) + burst(540, 960, t, pj, YEL, 380, 28) : lot(540, 1184, 1.02 * pop(t + .05, tt - .06, .2), [-190, -95, 0, 95, 190].map((k, i) => `<path d="M${k},-24 V-104 M${k},-60 q-34,-6 -40,-40 q36,2 40,40 M${k},-72 q34,-6 40,-40 q-36,2 -40,40" stroke="${INK}" stroke-width="9" fill="#4F9A57" stroke-linejoin="round" transform="rotate(${f(Math.sin(t * 4 + i) * 6)} ${k} -24)"/>`).join(''), '#C79A5C') + soal(t, [[330, 900, 105], [750, 900, 105]]));
  return s + pasang(t, .72, p ? 'confident' : 'surprised', p ? 'grin' : 'surprised', p ? tunjuk(t) : pk(t), p ? tunjuk(t, .4) : pk(t, 1), hop(t, 12, 18), hop(t + .1, 12, 18), 150, 930) + (t > sm - .06 ? cop(540, 1268, t, sm, 'SEMAK DULU!', DARAH, 108, -3) + burst(540, 1268, t, dl, YEL, 420, 28) : cop(540, 470, t, pt - .1, 'PERTANIAN?', JINGGA, 110, 2));
}
function s7(t, w) {                          // langkah 2: geran nama anda, dicagar pada LPPSA
  const gr = w(4), nm = w(6), an = w(7), dc = w(10), lp = w(12);
  let s = langit();
  if (t < gr - .06) return s + besarNo(t, '2', 'BINA RUMAH', BIRU);
  if (t < dc - .16) {
    s += geranI(540, 830, 1.32 * pop(t + .05, gr - .06, .2) * (1 + .05 * punch(t, an)), Math.sin(t * 4) * 2, 1, hentak(t, nm)) + burst(540, 830, t, nm, GREEN, 380, 28) + confetti(t, an, 40, 540, 850);
    return s + pasang(t, .76, 'grin', 'grin', cheer(t, 13), cheer(t + .1, 13), hop(t, 12, 24), hop(t + .1, 12, 24), 130, 950) + (t > nm - .06 ? cop(540, 1262, t, nm, 'NAMA ANDA!', GREEN, 116, -3) : '');
  }
  const k = easeIO(seg(t, dc - .1, lp - .1));
  s += lppsaS(540, 1.42, pop(t + .02, dc - .16, .2)) + burst(540, 850, t, lp, YEL, 400, 30);
  s += geranI(540, lerp(560, 925, k), lerp(1, .74, k), lerp(-10, 0, k), 1, 1) + (t > lp - .1 ? mangga(700, 1080, 1.05 * hentak(t, lp - .05)) : '');
  return s + pasang(t, .7, 'confident', 'grin', tunjuk(t), tunjuk(t, .4), hop(t, 12, 18), hop(t + .1, 12, 18), 120, 960) + cop(540, 1270, t, dc, 'DICAGAR LPPSA', BIRU, 92, -3);
}
function s8(t, w) {                          // pelan lulus, masih sah, kos pelan bayar sendiri
  const rh = w(1), kn = w(2), ls = w(3), mj = w(4), jg = w(5), tm = w(7), tp = w(8), ks = w(10), pl = w(11), by = w(12), sd = w(13);
  let s = langit();
  if (t < jg - .06) {
    s += pelan(540, 800, 1.2 * pop(t + .1, 0, .2) * (1 + .05 * punch(t, rh)), hentak(t, ls), Math.sin(t * 4) * 2) + burst(600, 900, t, ls, GREEN, 330, 28);
    return s + pasang(t, .68, 'grin', 'grin', t > ls ? cheer(t, 13) : tunjuk(t), t > ls ? cheer(t + .1, 13) : tunjuk(t, .4), hop(t, 12, 22), hop(t + .1, 12, 22), 120, 960) + cop(540, 1262, t, t > mj - .1 ? mj : .05, t > mj - .1 ? 'MAJLIS LULUS!' : 'PELAN RUMAH', t > mj - .1 ? GREEN : BIRU, 100, -3);
  }
  if (t < w(9) - .06) {
    s += merahL(.1 + .05 * Math.sin(t * 13)) + kalT(540 + shake(t, tm, 18), 800, 1.3 * pop(t + .05, jg - .06, .2) * (1 + .06 * punch(t, tm)), t > tp - .05 ? hentak(t, tp) : 0, Math.sin(t * 7) * 3) + burst(540, 800, t, tp, DARAH, 380, 28);
    return s + pasang(t, .76, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 13, 18), hop(t + .1, 13, 18), 130, 950) + cop(540, 1262, t, jg, 'JANGAN TAMAT!', DARAH, 96, -3);
  }
  const b = t > by - .06;
  s += pelan(540, 760, .98 * pop(t + .05, w(9) - .06, .2) * (1 + .06 * punch(t, pl)), 0, -3) + (b ? terbang(t, 0, 160, 1080, 540, 780, 5) + terbang(t, .3, 920, 1080, 540, 780, 5) : '') + G(690, 895, pop(t, ks - .05, .2), `<circle r="98" fill="${YEL}" stroke="${INK}" stroke-width="14"/>${T(0, 30, 'RM?', 84, INK)}`, 10 + Math.sin(t * 8) * 5);
  return s + pasang(t, .78, 'surprised', 'surprised', b ? tunjuk(t) : pk(t), b ? tunjuk(t, .4) : pk(t, 1), hop(t, 13, 18), hop(t + .1, 13, 18), 140, 940) + (b ? cop(540, 1262, t, by, 'BAYAR SENDIRI!', DARAH, 94, -3) + burst(540, 1262, t, sd, YEL, 420, 28) : cop(540, 1262, t, ks, 'KOS PELAN?', JINGGA, 108, 2));
}
function s9(t, w) {                          // rumusan
  const tn = w(1), br = w(3), rh = w(4), pj = w(5), aw = w(6), sv = w(7), vd = w(8);
  let s = langit();
  const k = [tn - .1, br - .1, rh], v = t > sv - .06, a = t > rh - .06;
  s += semakan(462, pop(t + .1, 0, .18), '1', 'Geran individu, kediaman', hentak(t, k[0])).replace('font-size="68"', 'font-size="51"') + semakan(606, pop(t + .05, 0, .18), '2', 'Loan tanah maks 50%', hentak(t, k[1])).replace('font-size="68"', 'font-size="62"') + semakan(750, pop(t, 0, .18), '3', 'Pelan masih sah', hentak(t, k[2]));
  s += lot(540, 1190, .78) + binaR(540, 1166, .68, easeOut(seg(t, br - .1, rh + .15))) + (a ? confetti(t, rh, 50, 540, 950) + burst(540, 1000, t, rh, YEL, 330, 28) : '');
  s += pasang(t, .74, 'grin', 'grin', cheer(t, 14), cheer(t + .1, 14), hop(t, 13, 28), hop(t + .1, 13, 28), 150, 930);
  if (v) s += simpan(540, 1010, 1.5 * hentak(t, sv) * (1 + .08 * punch(t, vd)), Math.sin(t * 9) * 5) + burst(540, 1010, t, sv, YEL, 260, 24);
  return s + (v ? cop(540, 1270, t, vd - .05, 'SAVE VIDEO!', DARAH, 104, -3) : t > pj - .06 ? cop(540, 1270, t, pj, 'PENJAWAT AWAM!', BIRU, 90, 2) : a ? cop(540, 1270, t, rh, 'BARU RUMAH!', GREEN, 104, -3) : cop(540, 1270, t, tn, 'TANAH DULU!', DARAH, 104, -3));
}

// Papan tanda jalan hijau dan pin lokasi
const papanU = (x, y, p, rot = 0) => G(x, y, p, [-190, 190].map(k => `<path d="M${k},60 V460" stroke="${INK}" stroke-width="34"/><path d="M${k},60 V460" stroke="#D5DCE4" stroke-width="16"/>`).join('') + kotak(640, 270, '#1F9D5C', INK, 34, 14) + `<rect x="-298" y="-113" width="596" height="226" rx="22" fill="none" stroke="#fff" stroke-width="8"/><path d="M-214,76 V-34 M-214,-78 l-44,56 h88 Z" stroke="#fff" stroke-width="30" fill="#fff" stroke-linejoin="round"/>` + T(58, -24, 'KAWASAN', 68, '#fff') + T(58, 80, 'UTARA', 118, YEL), rot);
const pin = (x, y, p, col = DARAH) => G(x, y, p, `<path d="M0,0 Q-74,-84 -74,-136 a74,74 0 0 1 148,0 Q74,-84 0,0 Z" fill="${col}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/><circle cy="-134" r="29" fill="#fff" stroke="${INK}" stroke-width="9"/>`);
function sU(t, w) {                          // cari tanah kawasan utara? cari saya
  const tn = w(2), rh = w(5), kw = w(6), ut = w(7), bo = w(8), cr = w(9), sy = w(10);
  let s = langit();
  if (t < bo - .06) {
    const u = t > kw - .06, m = seg(t, .1, kw);
    s += palm(70, 1186, 470, '#8A5A3B', '#4F9A57', Math.sin(t * 2) * 14) + palm(985, 1186, 420, '#8A5A3B', '#4F9A57', Math.sin(t * 2 + 1) * 14);
    s += u ? papanU(540, 640, 1.12 * pop(t, kw - .06, .2) * (1 + .08 * punch(t, ut)), Math.sin(t * 5) * 1.5) + burst(540, 640, t, ut, YEL, 400, 30) : '';
    s += lot(540, 1190, .98) + (u ? [330, 540, 750].map((x, i) => { const p = dropP(t, kw + i * .13, .18); return p < 0 ? '' : pin(x, lerp(300, 1150 + Math.sin(t * 9 + i) * 8, p), .92, [DARAH, BIRU, JINGGA][i]); }).join('') : kanta(540 + Math.sin(m * 9) * 190, 880 + Math.cos(m * 9) * 50, 1.75));
    return s + pasang(t, .72, u ? 'grin' : 'confident', u ? 'grin' : 'surprised', u ? cheer(t, 13) : tunjuk(t), u ? cheer(t + .1, 13) : pk(t, 1), hop(t, 12, 20), hop(t + .1, 12, 20), 125, 955) + (u ? '' : cop(540, 480, t, t > rh - .3 ? w(4) : tn, t > rh - .3 ? 'BINA RUMAH?' : 'CARI TANAH?', t > rh - .3 ? BIRU : DARAH, 108, -3));
  }
  s += lot(540, 1190, 1.02) + pin(235, 1010 + Math.sin(t * 9) * 10, 1.05, DARAH) + pin(845, 1010 - Math.sin(t * 9) * 10, 1.05, BIRU) + burst(540, 800, t, sy, YEL, 380, 30) + confetti(t, sy, 56, 540, 800);
  s += pegawai({ x: 540, y: 1330 + hop(t, 11, 20), s: 1.18 * pop(t + .05, bo - .06, .2), expr: 'grin', front: [104, -150 + Math.sin(t * 15) * 26, -1], back: [26, 96, 1], tilt: goyang(t) * .7 });
  return s + pasang(t, .6, 'grin', 'grin', cheer(t, 13), cheer(t + .1, 13), hop(t, 12, 24), hop(t + .1, 12, 24), 115, 965) + cop(540, 1262, t, cr, 'CARI SAYA!', GREEN, 132, -3) + burst(540, 1262, t, sy, YEL, 420, 28);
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
  [[-1, () => two('PENJAWAT AWAM', 'GUNA LPPSA, BOLEH?', BIRU)], [9, () => two('JAWAPANNYA', 'BOLEH!', GREEN)], [10, () => two('TAPI JANGAN', 'SILAP LANGKAH!', DARAH)]],
  [[-1, () => two('CARANYA', '2 LANGKAH', BIRU)], [9, () => two('2 PEMBIAYAAN', '1 KELAYAKAN', GREEN)]],
  [[-1, () => two('LANGKAH 1', 'BELI TANAH', DARAH)], [4, () => two('SYARAT TANAH', 'GERAN INDIVIDU', GREEN)], [8, () => two('STATUS TANAH', 'KEDIAMAN', GREEN)], [11, () => two('KALAU TANAH', 'LOT LIDI?', DARAH)]],
  [[-1, () => two('SEBELUM BELI', 'KENA TAHU NI!', DARAH)], [4, () => two('HAD LOAN TANAH', '50% KELAYAKAN', DARAH)]],
  [[-1, () => two('CONTOH KIRAAN', 'LAYAK RM300K', BIRU)], [11, () => two('BAKI KELAYAKAN', 'BINA RUMAH', GREEN)]],
  [[-1, () => two('BERAPA BESAR', 'BOLEH BELI?', BIRU)], [5, () => two('TAPI TERHAD', '1 LOT SAHAJA', DARAH)], [9, () => two('KALAU TANAH', 'PERTANIAN?', JINGGA)]],
  [[-1, () => two('LANGKAH 2', 'BINA RUMAH', BIRU)], [4, () => two('SEBELUM MOHON', 'GERAN SIAP DULU', GREEN)], [9, () => two('GERAN KENA', 'DICAGAR', BIRU)]],
  [[-1, () => two('SYARAT PELAN', 'KENA LULUS', GREEN)], [5, () => two('MASA MOHON', 'PELAN MASIH SAH', DARAH)], [9, () => two('LPPSA TAK BIAYAI', 'KOS PELAN', DARAH)]],
  [[-1, () => two('SEMAK DULU', '3 PERKARA', BIRU)]],
  [[-1, () => two('NAK CARI TANAH', 'BINA RUMAH?', BIRU)], [6, () => two('TANAH', 'KAWASAN UTARA', GREEN)], [8, () => two('KAWASAN UTARA', 'CARI SAYA!', GREEN)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, 'Beli <b>TANAH</b>'], [2, 'bina <b>RUMAH</b>'], [4, 'guna <b>LPPSA!</b>'], [6, 'Boleh ke <b>tak?</b>'], [9, '<b>BOLEH!</b>'], [10, 'Tapi <b>silap langkah</b>'], [13, 'rumah <b>TAK JADI!</b>']],
  [[0, 'Caranya <b>2 langkah!</b>'], [3, 'Beli <b>tanah</b> dulu'], [6, 'baru bina <b>rumah!</b>'], [9, 'Dua <b>pembiayaan</b>'], [11, 'tapi dikira'], [13, '<b>1 KELAYAKAN!</b>']],
  [[0, '<b>LANGKAH 1!</b>'], [2, 'Beli <b>TANAH!</b>'], [4, '<b>WAJIB</b> ada'], [6, '<b>geran individu!</b>'], [8, 'Status tanah'], [10, '<b>KEDIAMAN!</b>'], [11, 'Lot <b>lidi?</b>'], [13, '<b>TAK LEPAS!</b>']],
  [[0, 'Ini ramai <b>TAK TAHU!</b>'], [4, 'Loan <b>tanah</b>'], [6, 'maksimum <b>50%</b>'], [10, '<b>kelayakan</b> anda!']],
  [[0, 'Contoh, layak'], [2, '<b>RM300,000!</b>'], [5, 'Tanah maksimum'], [7, '<b>RM150,000!</b>'], [11, 'Bakinya untuk'], [13, '<b>BINA RUMAH!</b>']],
  [[0, '<b>Luas</b> tanah?'], [2, '<b>TAK ADA HAD!</b>'], [5, 'Tapi <b>1 LOT</b> sahaja!'], [9, 'Tanah <b>pertanian?</b>'], [11, 'Semak <b>pejabat tanah</b>'], [14, '<b>DULU!</b>']],
  [[0, '<b>LANGKAH 2!</b>'], [2, 'Bina <b>RUMAH!</b>'], [4, 'Geran dah'], [6, '<b>NAMA ANDA</b>'], [8, 'dan dah <b>dicagar</b>'], [11, 'pada <b>LPPSA!</b>']],
  [[0, '<b>Pelan rumah</b>'], [2, 'kena <b>LULUS</b> majlis!'], [5, 'Jangan bagi'], [7, '<b>TAMAT TEMPOH!</b>'], [9, 'Dan <b>kos pelan</b>'], [12, '<b>BAYAR SENDIRI</b> tau!']],
  [[0, '<b>INGAT!</b>'], [1, '<b>Tanah</b> dulu'], [3, 'baru <b>rumah!</b>'], [5, '<b>Penjawat awam</b>'], [7, '<b>SAVE</b> video ni!']],
  [[0, 'Nak cari <b>TANAH</b>'], [3, 'untuk <b>bina rumah</b>'], [6, 'kawasan <b>UTARA?</b>'], [8, 'Boleh'], [9, '<b>CARI SAYA!</b>']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const GP = 'Rujukan: Garis Panduan LPPSA Bil.1/2026';
const DISC = ['Untuk penjawat awam yang layak LPPSA.<br>Tertakluk kepada kelulusan.', `${GP}.<br>Jenis 4 = beli tanah. Jenis 6 = bina rumah atasnya.`, `${GP}, 7.4.4.<br>Tanah pertanian tertakluk kepada syarat negeri.`, `${GP}, 7.4.4.<br>50% daripada kelayakan maksimum semasa.`,
  '*Contoh sahaja. Baki sebenar boleh berbeza sebab<br>ansuran loan tanah dikira dalam kelayakan anda.', 'Garis panduan tak nyatakan had keluasan.<br>Tanah pertanian ikut undang-undang tanah negeri.', `${GP}, 7.4.6.<br>Ansuran loan tanah tak boleh tertunggak.`, `${GP}, 7.4.6.<br>Kos sediakan tapak pun tak dibiayai.`,
  'Panduan umum. Sahkan kelayakan dengan LPPSA.', 'Tertakluk kepada tanah yang tersedia.', 'Maklumat umum sahaja. Sahkan dengan LPPSA.'];
const HITS = [[1, 3, 5, 6, 9, 11, 14, 15], [1, 4, 8, 10, 13], [1, 3, 4, 7, 10, 12, 13], [1, 3, 7, 9, 11], [4, 5, 10, 11, 14], [2, 4, 6, 9, 11, 12], [1, 3, 6, 10, 12], [3, 4, 7, 8, 10, 12], [1, 4, 5, 7], [2, 5, 7, 9, 10], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9, sU, s10];
const WORDS = [16, 15, 15, 12, 15, 15, 13, 15, 10, 11, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
