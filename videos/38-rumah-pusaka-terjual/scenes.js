// Rumah pusaka terbiar sampai terjual. Watak abg + kak, latar langit dan CTA (s10) sama dengan video 36 dan 37.
// w(i) = saat perkataan ke-i dalam babak itu. Sumber dan semakan fakta dalam README.md.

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
function s0(t, w) {                          // HOOK DEPAN: korang ada rumah pusaka / busuk? saya boleh settle
  const ps = w(3), bs = w(6), nv = w(7), vd = w(8), kr = w(10), sy = w(11), bt = w(12), st = w(13), cp = w(14), mk = w(15);
  let s = langit();
  if (t < nv - .06) {
    const b = t > bs - .06, p = t > ps - .06;
    s += senja(.5, t);
    if (t < w(2) - .06) s += rumahU(540, 1184, 1.5) + hantu(200, 700, .9, t) + hantu(880, 690, .9, t, 1);
    if (t > w(2) - .06) s += geranN(262, 610, .98 * hentak(t, w(2)) * (1 + .06 * punch(t, ps)), -4, 'ARWAH', DARAH) + burst(262, 610, t, ps, YEL, 320, 28);
    if (t > w(5) - .06) s += G(805, 610, .98 * hentak(t, w(5)) * (1 + .06 * punch(t, bs)), kotak(470, 470, '#E9F6D2', INK, 36, 15) + rumahU(0, 205, .8), 4) + (b ? busuk(805, 520, t) + lalat(690, 560, t) + lalat(920, 640, t + 1) : '') + burst(800, 700, t, bs, YEL, 320, 28);
    s += saya({ x: 540, y: 1366 + hop(t, 14, 22), s: (p ? .84 : 1.2), expr: 'surprised', look: b ? [.6, -.7] : p ? [-.6, -.7] : [0, 0], ...tunjuk(t) });
    return s + (b ? cop(540, 1255, t, bs, 'RUMAH BUSUK?', '#6B8E23', 112, 3) : p ? cop(540, 1255, t, ps, 'RUMAH PUSAKA?', DARAH, 106, -3) : cop(540, 1255, 1, 0, 'KORANG!', DARAH, 150, -3) + burst(540, 760, t, .02, YEL, 430, 34));
  }
  if (t < sy - .06) {                        // ini video untuk korang
    s += rumahU(540, 1184, 1.3) + pasang(t, 1.02, t > kr - .06 ? 'grin' : 'surprised', t > kr - .06 ? 'grin' : 'surprised', t > kr - .06 ? cheer(t, 14) : pk(t), t > kr - .06 ? cheer(t + .1, 14) : pk(t, 1), hop(t, 14, 24), hop(t + .1, 14, 24), 250, 830);
    s += burst(540, 700, t, vd, YEL, 430, 34) + confetti(t, kr, 40, 540, 760);
    return s + (t > kr - .06 ? cop(540, 1258, t, kr, 'UNTUK KORANG!', GREEN, 104, -3) : cop(540, 1258, t, nv, 'INI VIDEO', DARAH, 140, 3));
  }
  const B = t > bt - .06, S = t > st - .06, C = t > cp - .06;
  s += rumahU(740, 1184, 1.18 * (1 + .07 * punch(t, st)), S ? { a: 1, c: 1, k: 0 } : {}) + (S ? confetti(t, st, 60, 740, 760) + burst(740, 860, t, st, YEL, 400, 34) : '');
  if (C) {
    s += [0, 1, 2, 3, 4].map(i => { const q = (t * 3 + i * .23) % 1; return `<path d="M${f(240 - q * 300)},${800 + i * 100} h${130 + i * 12}" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M${f(240 - q * 300)},${800 + i * 100} h${130 + i * 12}" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`; }).join('') + jamR(800, 560, 1.05 * hentak(t, cp) * (1 + .08 * punch(t, mk)), t * 900) + burst(800, 560, t, mk, YEL, 260, 28);
  }
  s += saya({ x: lerp(-260, 330, easeOut(seg(t, sy - .1, sy + .18))) + (C ? 50 : 0), y: 1366 + hop(t, C ? 20 : 12, C ? 40 : 18), s: 1.16, expr: S ? 'grin' : 'confident', look: [.7, -.2], ...(C ? lari(t, 24) : S ? cheer(t, 13) : tunjuk(t)) }) + (C ? '' : tagSaya(330, 520, pop(t, sy + .05, .2)));
  return s + (C ? cop(540, 1258, t, cp, 'SECEPAT MUNGKIN!', DARAH, 84, -3) : S ? cop(540, 1258, t, st, 'SETTLE!', GREEN, 160, -3) : B ? cop(540, 1258, t, bt, 'SAYA BOLEH', BIRU, 124, 3) : '');
}
function s1(t, w) {                          // HOOK: rumah pusaka macam rumah hantu -> terjual
  const pk1 = w(1), rh = w(4), ha = w(5), nk = w(6), tk = w(8), bo = w(9), tp = w(10), tj = w(12), mc = w(13);
  let s = langit();
  if (t < tp - .06) {
    const jual = t > nk - .06;
    s += senja(.62 + .06 * Math.sin(t * 13), t) + rumahU(540, 1184, 1.5 * (1 + .05 * punch(t, pk1) + .05 * punch(t, ha)));
    if (!jual) {
      s += hantu(345, 905, 1.0 * hentak(t, rh), t) + hantu(748, 890, 1.0 * hentak(t, rh + .08), t, 1) + hantu(540, 560, 1.5 * hentak(t, ha), t, 2) + burst(540, 560, t, ha, YEL, 220, 26) + burst(540, 760, t, .02, YEL, 360, 28);
      s += pasang(t, .78, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 18, 24), hop(t + .1, 18, 24), 130, 950);
      return s + (t > ha - .06 ? cop(540, 1250, t, ha, 'RUMAH HANTU?!', DARAH, 100, -4) + burst(540, 1250, t, ha, YEL, 430, 30) : cop(540, 1250, 1, 0, 'RUMAH PUSAKA', INK, 104, -3));
    }
    s += papanJ(540, 1130, 1.35 * pop(t, nk - .06, .2), Math.sin(t * 6) * 3) + (t > tk - .06 ? silang(540, 900, hentak(t, tk), 2.5) + burst(540, 900, t, tk, YEL, 380, 34) : '');
    s += pasang(t, .74, 'sad', 'sad', pk(t), pk(t, 1), hop(t, 13, 14), hop(t + .1, 13, 14), 130, 950) + airmata(950, 1366, .74, t, tk);
    return s + (t > tk - .06 ? cop(540, 1258, t, tk, 'TAK BOLEH JUAL!', DARAH, 88, -4) + burst(540, 1258, t, bo, YEL, 430, 30) : '');
  }
  const x = t > mc - .06, ok = t > tj - .06;
  s += rumahU(540, 1184, 1.5 * pop(t + .1, tp - .06, .2) * (1 + .06 * punch(t, tj)), { a: 1, c: 1, k: 0 }) + confetti(t, tj, 70, 540, 760);
  if (ok) s += cop(540, 700, t, tj, 'TERJUAL!', GREEN, 150, -5) + burst(540, 700, t, tj, YEL, 420, 36);
  s += (x ? soal(t, [[150, 460, 120], [930, 460, 120]]) : '') + pasang(t, .78, x ? 'surprised' : 'grin', x ? 'surprised' : 'grin', x ? tunjuk(t) : cheer(t, 14), x ? tunjuk(t, .4) : cheer(t + .1, 14), hop(t, 14, 28), hop(t + .1, 14, 28), 130, 950);
  return s + (x ? cop(540, 1255, t, mc, 'MACAM MANA?', BIRU, 116, 3) : '');
}
function s2(t, w) {                          // masalah 1: pusaka tak selesai, geran nama arwah, tak ada duit peguam
  const ps = w(2), tk = w(3), gr = w(5), nm = w(7), ar = w(8), du = w(9), pg = w(12), ta = w(14);
  let s = langit();
  if (t < ps - .06) return s + pasang(t, .56, 'surprised', 'surprised', pk(t), tunjuk(t, .4), hop(t, 13, 22), hop(t + .1, 13, 22), 115, 965) + besarNo(t, '1', 'MASALAH PERTAMA', DARAH);
  if (t < du - .06) {
    const g = t > gr - .06;
    if (!g) s += rumahU(540, 1184, 1.42 * pop(t + .05, ps - .06, .2)) + (t > tk - .06 ? mangga(540, 890, 2.1 * hentak(t, tk)) + burst(540, 890, t, tk, YEL, 310, 30) : '');
    else s += geranN(540, 740, 1.42 * pop(t + .05, gr - .06, .2) * (1 + .06 * punch(t, ar)), Math.sin(t * 5) * 2.5, 'ARWAH', DARAH, { p: hentak(t, nm) }) + burst(540, 830, t, ar, YEL, 380, 32);
    s += pasang(t, .74, g ? 'surprised' : 'sad', 'surprised', g ? tunjuk(t) : pk(t), pk(t, 1), hop(t, 13, 18), hop(t + .1, 13, 18), 135, 945);
    return s + (g ? (t > ar - .06 ? cop(540, 1255, t, ar, 'NAMA ARWAH!', DARAH, 112, -3) : '') : cop(540, 1255, t, ps, 'PUSAKA TAK SELESAI', DARAH, 74, -3));
  }
  s += pegawai({ x: 800, y: 1366 + hop(t, 11, 10), s: .95, expr: 'confident', cermin: false, look: [-.7, -.2], back: [-120, 30, 1] }) + kadK(800, 560, 1.16 * pop(t, pg - .06, .2), 'PEGUAM', ikonK.peguam, 3) + burst(800, 560, t, pg, YEL, 210, 22);
  s += bilK(545, 860, 1.12 * pop(t + .04, du - .06, .2), -5 + Math.sin(t * 7) * 5) + abg({ x: 270, y: 1366 + hop(t, 13, 10), s: .95, expr: t > ta - .06 ? 'sad' : 'surprised', look: [.6, -.3], ...pk(t) }) + airmata(270, 1366, .95, t, ta);
  if (t > w(13) - .06) s += dompet(270, 600, 1.08 * hentak(t, w(13)), Math.sin(t * 8) * 6) + lalat(270, 445, t) + burst(270, 600, t, ta, YEL, 240, 24);
  return s + (t > ta - .06 ? cop(540, 1255, t, ta, 'TAK ADA DUIT!', DARAH, 102, -3) : '');
}
function s3(t, w) {                          // masalah 2: rumah buruk, pembeli lari
  const rm0 = w(2), br = w(4), bc = w(5), sm = w(6), pb = w(8), tg = w(10), tr = w(11), lr = w(12);
  let s = langit();
  if (t < rm0 - .06) return s + pasang(t, .56, 'surprised', 'surprised', pk(t), tunjuk(t, .4), hop(t, 13, 22), hop(t + .1, 13, 22), 115, 965) + besarNo(t, '2', 'MASALAH KEDUA', JINGGA);
  const k = 1 + .9 * easeOut(seg(t, sm - .05, sm + .3)), b = t > pb - .06, X = b ? 720 : 540;
  s += rumahU(X, 1184, (b ? 1.2 : 1.5) * pop(t + .05, rm0 - .06, .2) * (1 + .05 * punch(t, br) + .05 * punch(t, bc)), { k }) + burst(540, 820, t, br, YEL, 400, 30);
  if (t > bc - .06 && !b) s += titisan(715, 690, t, 4, 230) + retak(400, 980, seg(t, bc, bc + .25), 1.5);
  if (!b) return s + pasang(t, .74, 'surprised', 'surprised', pk(t), pk(t, 1), hop(t, 14, 18), hop(t + .1, 14, 18), 130, 950) + (t > sm - .06 ? cop(540, 1255, t, sm, 'SEMAK SAMUN!', GREEN, 108, 3) : t > bc - .06 ? cop(540, 1255, t, bc, 'BOCOR!', BIRU, 140, -3) : t > br - .06 ? cop(540, 1255, t, br, 'BURUK!', DARAH, 140, -3) : '');
  s += hantu(720, 700, 1.1 * hentak(t, tg), t) + burst(720, 700, t, tg, YEL, 220, 24);
  const L = t > tr - .06, q = easeIn(seg(t, tr - .02, lr + .3)), xp = L ? lerp(330, -330, q) : lerp(-150, 330, easeOut(seg(t, pb - .1, tg - .05)));
  s += pembeli({ x: xp, y: 1366 + hop(t, L ? 20 : 12, L ? 46 : 16), s: 1.12, flip: L, cermin: false, expr: t > tg - .06 ? 'surprised' : 'grin', tilt: L ? 8 : 0, ...(L ? lari(t, 24) : t > tg - .06 ? pk(t) : tunjuk(t)) });
  if (L) s += [0, 1, 2, 3].map(i => `<path d="M${f(xp + 130 + i * 26)},${1010 + i * 90} h${120 + i * 16}" stroke="#fff" stroke-width="17" stroke-linecap="round"/>`).join('');
  return s + (L ? cop(550, 1258, t, tr, 'TERUS LARI!', DARAH, 110, -4) : cop(300, 520, t, pb, 'PEMBELI', BIRU, 82, -4));
}
function s4(t, w) {                          // jangan pening, SAYA boleh buat semua, 5 langkah
  const pn = w(2), sy = w(3), bt = w(5), sm = w(6), ur = w(7), ps = w(8), rm0 = w(10), tj = w(11), ad = w(12), lm = w(13);
  let s = langit();
  if (t < sy - .06) {                        // waris pening
    s += rumahU(540, 1184, 1.3) + pasang(t, 1.02, 'sad', 'surprised', pk(t), pk(t, 1), hop(t, 13, 14), hop(t + .1, 13, 14), 270, 810);
    s += [270, 810].map((x, j) => [0, 1, 2].map(i => star(x + Math.cos(t * 6 + i * 2.1 + j) * 150, 690 + Math.sin(t * 6 + i * 2.1 + j) * 36, 34)).join('')).join('');
    return s + (t > pn - .06 ? cop(540, 1258, t, pn, 'JANGAN PENING!', DARAH, 98, -3) : cop(540, 1258, t, .02, 'KORANG!', BIRU, 128, 3));
  }
  if (t < ur - .06) {                        // ejen masuk, hantu lari
    const q = easeOut(seg(t, sy - .1, sy + .2)), z = easeIn(seg(t, bt, sm + .4)), B = t > bt - .06;
    s += rumahU(770, 1184, 1.12) + hantu(770 + z * 700, 720 - z * 260, 1.05, t) + hantu(640 + z * 800, 940 - z * 420, .7, t, 1);
    s += saya({ x: lerp(-260, 330, q), y: 1366 + hop(t, 12, 16), s: 1.16, expr: B ? 'grin' : 'confident', look: [.7, -.3], ...(B ? cheer(t, 12) : tunjuk(t)) }) + tagSaya(330, 520, pop(t, sy + .05, .2)) + burst(330, 860, t, sy + .12, YEL, 340, 30);
    return s + (B ? cop(540, 1258, t, bt, 'BOLEH BUAT SEMUA!', GREEN, 80, -3) + burst(540, 1258, t, sm, YEL, 430, 30) : '');
  }
  if (t < ad - .06) {
    s += geranN(255, 700, .95 * pop(t + .05, ur - .06, .2) * (1 + .06 * punch(t, ps)), -4, 'ARWAH', '#8A8178') + burst(255, 700, t, ps, YEL, 300, 26);
    if (t > w(9) - .06) s += G(500, 760, pop(t, w(9) - .06, .2), `<path d="M-70,-26 H10 V-66 L84,0 L10,66 V26 H-70 Z" fill="${GREEN}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>`) + rumahU(800, 1000, .92 * hentak(t, rm0 - .02), { a: 1, c: 1, k: 0 });
    s += saya({ x: 520, y: 1366 + hop(t, 12, 20), s: .8, expr: 'grin', ...cheer(t, 11) });
    return s + (t > tj - .06 ? cop(790, 640, t, tj, 'TERJUAL!', DARAH, 74, -7) + confetti(t, tj, 50, 800, 760) + cop(540, 1262, t, tj, 'SAMPAI TERJUAL!', GREEN, 88, -3) : cop(540, 1262, t, ps, 'URUSAN PUSAKA', DARAH, 92, -3));
  }
  s += senaraiL.map((x, i) => semakan(440 + i * 138, pop(t, ad - .06 + i * .06, .2) * .92, String(i + 1), x, 0)).join('') + burst(540, 700, t, lm, YEL, 460, 34);
  return s + saya({ x: 925, y: 1380 + hop(t, 12, 14), s: .5, expr: 'grin', flip: true, ...tunjuk(t) }) + cop(440, 1262, t, lm, '5 LANGKAH!', DARAH, 100, -3);
}
function s5(t, w) {                          // langkah 1: kumpul dokumen
  const km = w(2), dk = w(3), sj = w(4), km2 = w(5), gr = w(6), rm0 = w(7), kd = w(9), wr = w(11);
  let s = langit() + maju(1);
  if (t < km - .06) return s + pasang(t, .56, 'grin', 'grin', tunjuk(t), tunjuk(t, .4), hop(t, 13, 22), hop(t + .1, 13, 22), 115, 965) + besarNo(t, '1', 'LANGKAH SATU', BIRU);
  const ok = t > wr - .06;
  if (t < sj - .06) s += [ [330, 720, -8, sijil], [540, 650, 3, geranI], [750, 720, 8, icK] ].map(([x, y, r, k], i) => G(x, y + Math.sin(t * 9 + i) * 16, 1.9 * hentak(t, km + i * .09), k, r + Math.sin(t * 7 + i) * 5)).join('') + burst(540, 700, t, dk, YEL, 400, 30);
  else {
    s += kadK(215, 700, 1.02 * hentak(t, sj), 'SIJIL KEMATIAN', sijil, -3) + burst(205, 680, t, km2, YEL, 210, 22);
    if (t > gr - .06) s += kadK(540, 700, 1.02 * hentak(t, gr), 'GERAN RUMAH', geranI, 0) + burst(540, 680, t, rm0, YEL, 210, 22);
    if (t > kd - .06) s += kadK(865, 700, 1.02 * hentak(t, kd), 'IC WARIS', icK, 3) + burst(875, 680, t, wr, YEL, 210, 22);
    if (ok) s += [215, 540, 865].map((x, i) => betul(x + 96, 578, hentak(t, wr + i * .07), 50)).join('');
  }
  s += saya({ x: 540, y: 1366 + hop(t, 12, 18), s: .82, expr: 'grin', ...(ok ? cheer(t, 13) : tunjuk(t)) }) + abg({ x: 170, y: 1366 + hop(t + .1, 12, 16), s: .7, expr: 'grin', look: [.7, -.6], ...(ok ? cheer(t, 12) : tunjuk(t, .3)) }) + kak({ x: 910, y: 1366 + hop(t + .2, 12, 16), s: .7, flip: true, expr: 'grin', look: [.7, -.6], ...(ok ? cheer(t, 12) : tunjuk(t, .6)) });
  return s + (ok ? cop(540, 1262, t, wr, 'DOKUMEN LENGKAP!', GREEN, 82, -3) : cop(540, 1262, t, dk, 'KUMPUL DOKUMEN', BIRU, 86, -3));
}
function s6(t, w) {                          // langkah 2: mohon pusaka kecil -> bicara -> perintah
  const mh = w(2), ps = w(3), wr = w(5), dp = w(6), bc = w(7), lp = w(8), da = w(10), pr = w(11), pb = w(12);
  let s = langit() + maju(2);
  if (t < mh - .06) return s + pasang(t, .56, 'grin', 'grin', tunjuk(t), tunjuk(t, .4), hop(t, 13, 22), hop(t + .1, 13, 22), 115, 965) + besarNo(t, '2', 'LANGKAH DUA', JINGGA);
  if (t < wr - .06) {
    const q = easeOut(seg(t, mh - .1, ps + .15));
    s += pejabat(630, 1184, 1.3 * pop(t + .05, mh - .06, .2)).replace('PEJABAT TANAH', 'UNIT PUSAKA') + burst(630, 860, t, ps, YEL, 420, 30) + kak({ x: 945, y: 1366 + hop(t + .1, 12, 18), s: .7, flip: true, expr: 'grin', ...cheer(t, 12) });
    s += saya({ x: lerp(40, 215, q), y: 1366 + hop(t, 13, 20), s: .92, expr: 'grin', look: [.7, -.3], front: [110, -20, -1] }) + G(lerp(170, 345, q), 985 + Math.sin(t * 9) * 8, .5, kotak(400, 520, '#FFFDF6', INK, 22, 15) + `<rect x="-200" y="-260" width="400" height="120" rx="22" fill="${JINGGA}" stroke="${INK}" stroke-width="15"/>` + T(0, -176, 'BORANG A', 70, '#fff') + [-80, -10, 60, 130].map(v => `<path d="M-150,${v} H${v > 100 ? 20 : 150}" stroke="#D9CFB8" stroke-width="22" stroke-linecap="round"/>`).join(''), 8);
    return s + cop(540, 1262, t, ps, 'MOHON PUSAKA KECIL', JINGGA, 76, -3);
  }
  if (t < lp - .06) {                        // perbicaraan: pegawai di meja, waris hadir
    s += pegawai({ x: 540, y: 1200, s: .86, cermin: false, expr: 'confident', look: [0, .4], front: [40, 110, -1], back: [-40, 110, 1] }) + `<rect x="230" y="960" width="620" height="230" rx="18" fill="#A66B3F" stroke="${INK}" stroke-width="13"/><rect x="200" y="920" width="680" height="62" rx="22" fill="#C98F55" stroke="${INK}" stroke-width="13"/>` + T(540, 1034, 'PEGAWAI PUSAKA', 46, '#fff') + tukul(770, 830, .8, t > bc - .2 ? -30 + 60 * Math.abs(Math.sin((t - bc) * 9)) : -30) + burst(770, 900, t, bc, YEL, 130, 20);
    s += waris(t, [120, 370, 710, 960], 1396, .5, i => ({ expr: 'smile', look: [0, -.8], h: 8, ...(t > dp - .06 ? tunjuk(t, i) : pegang) }));
    return s + (t > bc - .06 ? cop(540, 540, t, bc, 'PERBICARAAN', DARAH, 88, -3) : cop(540, 540, t, wr, 'WARIS HADIR', BIRU, 88, 3));
  }
  s += perintah(540, 815, .98 * pop(t + .05, lp - .06, .2) * (1 + .05 * punch(t, pr)), Math.sin(t * 5) * 2, hentak(t, pb)) + burst(540, 770, t, pr, YEL, 420, 32) + confetti(t, pb, 50, 540, 740);
  return s + saya({ x: 145, y: 1366 + hop(t, 12, 20), s: .78, expr: 'grin', ...tunjuk(t) }) + kak({ x: 945, y: 1366 + hop(t + .1, 12, 20), s: .74, flip: true, expr: 'grin', ...cheer(t, 12) }) + (t > da - .06 ? cop(540, 1264, t, pr, 'DAPAT PERINTAH!', GREEN, 88, -3) : '');
}
function s7(t, w) {                          // langkah 3: tukar nama geran
  const tk = w(2), nm = w(3), gr = w(4), ar = w(7), kw = w(8), wr = w(10), br = w(11), sn = w(12), jl = w(14);
  let s = langit() + maju(3);
  if (t < tk - .06) return s + pasang(t, .56, 'grin', 'grin', tunjuk(t), tunjuk(t, .4), hop(t, 13, 22), hop(t + .1, 13, 22), 115, 965) + besarNo(t, '3', 'LANGKAH TIGA', GREEN);
  if (t < w(5) - .06) {
    s += pejabat(540, 1184, 1.4 * pop(t + .05, tk - .06, .2)) + burst(540, 860, t, gr, YEL, 430, 30) + saya({ x: 170, y: 1366 + hop(t, 13, 20), s: .9, expr: 'grin', look: [.7, -.3], front: [110, -20, -1] }) + G(300, 990, .48, geranN(0, 0, 1, 8, 'ARWAH', '#8A8178')) + kak({ x: 940, y: 1366 + hop(t + .1, 12, 18), s: .74, flip: true, expr: 'grin', ...cheer(t, 12) });
    return s + cop(540, 1262, t, nm, 'TUKAR NAMA GERAN', GREEN, 80, -3);
  }
  if (t < br - .06) {
    const n = t > wr - .06, m = seg(t, kw, wr);
    s += geranN(540, 770, 1.3 * pop(t + .05, w(5) - .06, .2) * (1 + .07 * punch(t, wr)) * (1 - .05 * Math.sin(m * Math.PI)), Math.sin(t * 5) * 2, n ? 'WARIS' : 'ARWAH', n ? GREEN : DARAH, { p: n ? hentak(t, wr) : 1 }) + burst(540, 850, t, n ? wr : ar, YEL, 400, 34) + (n ? betul(800, 540, hentak(t, wr + .1), 84) + confetti(t, wr, 50, 540, 740) : '');
    return s + pasang(t, .76, 'grin', 'grin', n ? cheer(t, 14) : tunjuk(t), n ? cheer(t + .1, 14) : tunjuk(t, .4), hop(t, 13, 24), hop(t + .1, 13, 24), 130, 950) + (n ? cop(540, 1262, t, wr, 'NAMA WARIS!', GREEN, 108, -3) : cop(540, 1262, t, ar, 'NAMA ARWAH', DARAH, 104, 3));
  }
  s += rumahU(540, 1184, 1.3) + papanJ(540, 1130, 1.35 * pop(t, sn - .06, .2), Math.sin(t * 6) * 3) + (t > jl - .06 ? betul(760, 760, hentak(t, jl), 100) + burst(540, 900, t, jl, YEL, 380, 34) : '');
  return s + saya({ x: 150, y: 1366 + hop(t, 13, 22), s: .8, expr: 'grin', ...tunjuk(t) }) + kak({ x: 945, y: 1366 + hop(t + .1, 13, 22), s: .76, flip: true, expr: 'grin', ...cheer(t, 13) }) + (t > sn - .06 ? cop(540, 1262, t, sn, 'SENANG NAK JUAL!', GREEN, 84, -3) : '');
}
function s8(t, w) {                          // langkah 4: kemaskan rumah
  const km = w(2), rm0 = w(3), bk = w(4), bc = w(5), ct = w(6), sm = w(7), tb = w(8), sk = w(9), rb = w(10), bs = w(11), sy = w(12), bg = w(13), hs = w(14);
  let s = langit() + maju(4);
  if (t < km - .06) return s + pasang(t, .56, 'grin', 'grin', tunjuk(t), tunjuk(t, .4), hop(t, 13, 22), hop(t + .1, 13, 22), 115, 965) + besarNo(t, '4', 'LANGKAH EMPAT', UNGU);
  if (t > rb - .08) {                        // rumah busuk -> wangi
    const H = t > hs - .06, S = t > sy - .06, wg = easeOut(seg(t, bg - .1, hs + .05));
    s += rumahU(H ? 600 : 620, 1184, 1.3 * (1 + .05 * punch(t, bs) + .08 * punch(t, hs)), H ? { a: 1, c: 1, k: 0 } : {});
    if (!H) s += G(0, 0, 1, busuk(620, 800, t)).replace('<g', `<g opacity="${f(1 - wg)}"`) + lalat(480, 760, t) + lalat(800, 820, t + 1) + lalat(620, 980, t + 2);
    else s += [[330, 640], [880, 610], [960, 900], [300, 900], [600, 560]].map(([x, y], i) => bungaW(x, y, 1.25 * pop(t, hs + i * .05, .2), t * 60 + i * 40)).join('') + burst(600, 800, t, hs, YEL, 430, 36) + confetti(t, hs, 50, 560, 700);
    if (S) s += saya({ x: 170, y: 1366 + hop(t, 12, 20), s: 1.0, expr: 'grin', look: [.7, -.3], ...(H ? cheer(t, 13) : { front: [120, -60, -1], back: [-60, 60, 1] }) }) + (H ? '' : pewangi(345, 900, pop(t, sy - .06, .2), 12 + Math.sin(t * 22) * 8) + [0, 1, 2, 3, 4].map(i => { const q = (t * 2.2 + i / 5) % 1; return `<circle cx="${f(410 + q * 260)}" cy="${f(790 + (i - 2) * 46 * q)}" r="${f(12 + 20 * q)}" fill="#FFD3E4" stroke="${INK}" stroke-width="6" opacity="${f(1 - q * .6)}"/>`; }).join('')) + tagSaya(170, 640, pop(t, sy, .2));
    else s += pasang(t, .74, 'sad', 'surprised', pk(t), pk(t, 1), hop(t, 13, 14), hop(t + .1, 13, 14), 120, 960);
    return s + (H ? cop(540, 1258, t, hs, 'JADI WANGI!', GREEN, 122, -3) : t > bs - .06 ? cop(540, 1258, t, bs, 'RUMAH BUSUK?', '#6B8E23', 112, 3) : '');
  }
  const a = easeOut(seg(t, bk, bc + .15)), c = easeOut(seg(t, ct, sm + .2)), k = 1 - easeOut(seg(t, tb, sk + .15));
  s += rumahU(540, 1184, 1.36 * pop(t + .05, km - .06, .2) * (1 + .05 * punch(t, bc) + .05 * punch(t, sm) + .05 * punch(t, sk)), { a, c, k });
  if (t > bk - .1 && t < ct - .06) s += tukul(735, 560, 1.25, -40 + 55 * Math.abs(Math.sin(t * 12))) + burst(700, 680, t, bc, YEL, 150, 20);
  if (t > ct - .1 && t < tb - .06) s += berus(540 + Math.sin(t * 9) * 250, 900, 1.35, 8) + burst(540, 960, t, sm, YEL, 330, 24);
  if (t > tb - .1 && t < rb) s += sabit(lerp(160, 860, seg(t, tb, sk + .2)), 1000, 1.3, -30 + Math.sin(t * 16) * 32) + burst(540, 1130, t, sk, YEL, 330, 24);
  s += pasang(t, .74, 'grin', 'grin', { front: [110, -110 + Math.sin(t * 13) * 40, -1], back: [-60, 60, 1] }, { front: [110, -90 + Math.cos(t * 13) * 40, -1], back: [-60, 60, 1] }, hop(t, 13, 22), hop(t + .1, 13, 22), 120, 960);
  const l = t > tb - .06 ? [tb, 'TEBAS SEMAK', GREEN, 106] : t > ct - .06 ? [ct, 'CAT SEMULA', JINGGA, 110] : t > bk - .06 ? [bk, 'BAIKI BOCOR', BIRU, 106] : [rm0, 'RENOVATE!', DARAH, 122];
  return s + (t > l[0] - .06 ? cop(540, 1258, t, l[0], l[1], l[2], l[3], -3) : '');
}
function s9(t, w) {                          // langkah 5: saya carikan pembeli, hutang langsai
  const sy = w(2), cr = w(3), pb = w(4), ht = w(5), tt = w(6), bo = w(7), lg = w(8), dt = w(10), jl = w(11);
  let s = langit() + maju(5);
  if (t < sy - .06) return s + pasang(t, .56, 'grin', 'grin', tunjuk(t), tunjuk(t, .4), hop(t, 13, 22), hop(t + .1, 13, 22), 115, 965) + besarNo(t, '5', 'LANGKAH LIMA', DARAH);
  if (t < ht - .06) {
    const q = easeOut(seg(t, cr - .05, pb + .1));
    s += rumahU(690, 1184, 1.16, { a: 1, c: 1, k: 0 });
    s += saya({ x: 200, y: 1366 + hop(t, 12, 20), s: 1.02, expr: 'grin', look: [.7, -.3], ...tunjuk(t) }) + tagSaya(200, 640, pop(t, sy, .2));
    s += [[520, 0], [735, .12], [945, .24]].map(([x, d], i) => { const k = easeOut(seg(t, cr + d - .05, pb + .1 + d)); return (i === 1 ? mira : pembeli)({ x: lerp(1300, x, k), y: 1376 + hop(t + d, 14, 20), s: .66, flip: true, cermin: false, expr: 'grin', ...cheer(t + d, 12) }); }).join('');
    return s + (t > pb - .06 ? cop(560, 1268, t, pb, 'PEMBELI DAH ADA!', GREEN, 84, -3) + burst(740, 1000, t, pb, YEL, 330, 30) : '');
  }
  const ok = t > lg - .06, q = easeIO(seg(t, lg - .12, lg + .3));
  s += rumahU(300, 1184, .82, { a: 1, c: 1, k: 0 }) + cop(290, 660, t, ht, 'TERJUAL', GREEN, 70, -6);
  s += bigSack(665, 1184, 1.12 * hentak(t, ht) * (1 - .55 * q), ok ? ['RM0'] : ['HUTANG'], ok ? GREEN : MERAH, ok ? '#23824F' : '#C9473A', 1 - .1 * punch(t, tt, 1, 6), ok ? 130 : 84) + burst(665, 900, t, tt, YEL, 280, 26);
  if (t > bo - .06) s += terbang(t, bo, 320, 860, 665, 940, 6);
  if (ok) s += betul(665, 800, hentak(t, lg + .1), 100) + confetti(t, lg, 50, 665, 740);
  s += pasang(t, .7, ok ? 'grin' : 'surprised', ok ? 'grin' : 'surprised', ok ? cheer(t, 13) : pk(t), ok ? cheer(t + .1, 13) : pk(t, 1), hop(t, 13, 22), hop(t + .1, 13, 22), 110, 965);
  return s + (ok ? cop(540, 1264, t, lg, 'HUTANG LANGSAI!', GREEN, 88, -3) : cop(540, 1264, t, tt, 'HUTANG TERTUNGGAK', DARAH, 78, 3));
}
function s10(t, w) {                          // hasil: terjual, waris lega
  const rm0 = w(1), tj = w(2), du = w(3), db = w(4), wr = w(6), kl = w(8), lg = w(10);
  let s = langit();
  if (t < du - .06) {
    s += rumahU(540, 1184, 1.46 * (1 + .06 * punch(t, tj)), { a: 1, c: 1, k: 0 }) + (t < tj - .06 ? papanJ(860, 1190, .92) : '') + confetti(t, tj, 80, 540, 760);
    s += saya({ x: 640, y: 1366 + hop(t, 12, 22), s: .8, expr: 'grin', ...cheer(t, 12) }) + abg({ x: 330, y: 1366 + hop(t + .1, 12, 22), s: .8, expr: 'grin', ...cheer(t + .1, 12) }) + (t > tj - .06 ? kunci(500, 440 + Math.sin(t * 8) * 12, 1.4, -14) : '');
    return s + (t > tj - .06 ? cop(540, 680, t, tj, 'TERJUAL!', DARAH, 156, -5) + burst(540, 680, t, tj, YEL, 430, 38) : '');
  }
  const xs = [150, 410, 670, 930];
  if (t < w(7) - .06) {
    s += bigSack(540, 860, 1.12 * pop(t + .05, du - .06, .2), ['RM'], GREEN, '#23824F', 1 - .12 * punch(t, db, 1, 6), 130) + burst(540, 680, t, db, YEL, 320, 30);
    if (t > db - .06) xs.forEach((x, i) => { const q = easeIO(seg(t, db + i * .08, db + .5 + i * .08)); s += G(lerp(540, x, q), lerp(700, 830, q) - Math.sin(q * Math.PI) * 120, .5 * clamp(q * 4), `${kotak(330, 180, '#8FD19E', INK, 22, 14)}${T(0, 36, 'RM', 104, INK)}`, Math.sin(t * 6 + i) * 8); });
    return s + waris(t, xs, 1372, .78, i => ({ ...cheer(t + i * .1, 12), h: 20 })) + (t > wr - .06 ? cop(540, 1262, t, wr, 'SEMUA WARIS DAPAT', GREEN, 76, -3) : '');
  }
  s += hujanDuit(t, 7) + ati(540, 640, 1.75 * hentak(t, kl - .1) * (1 + .07 * Math.sin(t * 9))) + burst(540, 640, t, kl, YEL, 320, 32) + confetti(t, lg, 60, 540, 640);
  return s + waris(t, xs, 1372, .92, i => ({ expr: 'happy', ...cheer(t + i * .1, 11), h: 28 })) + (t > lg - .06 ? cop(540, 1255, t, lg, 'LEGA!', GREEN, 160, -4) : '');
}
function s11(t, w) {                         // rumah anda pun sangkut? saya boleh bantu, save
  const an = w(1), sg = w(3), ur = w(4), ps = w(5), rn = w(6), jl = w(7), sy = w(8), bt = w(10), sm = w(11), jg = w(12), rp = w(14), sv = w(15), vd = w(16);
  let s = langit();
  if (t < ur - .06) {
    s += rumahU(540, 1184, 1.42 * (1 + .05 * punch(t, an))) + (t > sg - .06 ? mangga(540, 890, 2.1 * hentak(t, sg)) + burst(540, 890, t, sg, YEL, 310, 30) : '') + soal(t, [[170, 600, 150], [910, 600, 150]]);
    return s + pasang(t, .76, 'surprised', 'surprised', tunjuk(t), tunjuk(t, .4), hop(t, 13, 22), hop(t + .1, 13, 22), 130, 950) + (t > sg - .06 ? cop(540, 1255, t, sg, 'SANGKUT?', DARAH, 136, -3) : '');
  }
  if (t < jg - .06) {
    const ok = t > sm - .06, c = (x, a, n, ik, r, i) => t > a - .06 ? kadK(x, 560, 1.02 * hentak(t, a), n, ik, r) + burst(x, 560, t, a, YEL, 210, 22) + (ok ? betul(x + 96, 450, hentak(t, sm + i * .07), 52) : '') : '';
    s += c(215, ur, 'PUSAKA', ikP, -3, 0) + c(540, rn, 'RENOVATE', `<g transform="translate(0,72)">${rumahU(0, 0, .34)}</g>`, 0, 1) + c(865, jl, 'JUAL', `<g transform="translate(0,72)">${rumahU(0, 0, .34, { a: 1, c: 1, k: 0 })}</g>`, 3, 2);
    const e = t > sy - .06;
    s += e ? saya({ x: 540, y: 1366 + hop(t, 13, 22), s: .96 * pop(t, sy - .06, .2), expr: 'grin', ...(ok ? cheer(t, 13) : tunjuk(t)) }) + pasang(t, .7, 'grin', 'grin', cheer(t, 12), cheer(t + .1, 12), hop(t, 13, 20), hop(t + .1, 13, 20), 170, 910) + confetti(t, sm, 50, 540, 700) : pasang(t, .78, 'sad', 'surprised', pk(t), pk(t, 1), hop(t, 13, 16), hop(t + .1, 13, 16), 300, 780);
    return s + (e ? cop(540, 1262, t, bt, 'BOLEH BUAT SEMUA!', GREEN, 80, -3) : '');
  }
  const v = t > sv - .06;
  s += v ? rumahU(540, 1184, 1.42, { a: 1, c: 1, k: 0 }) + simpan(540, 830, 2.0 * hentak(t, sv) * (1 + .08 * punch(t, vd)), Math.sin(t * 9) * 5) + burst(540, 830, t, sv, YEL, 330, 32) + confetti(t, sv, 50, 540, 800)
    : merahL(.14) + rumahU(540, 1184, 1.42, { k: 1 + .8 * seg(t, jg, rp + .3) }) + silang(540, 880, hentak(t, jg), 2.2) + burst(540, 880, t, rp, YEL, 380, 32);
  s += pasang(t, .76, v ? 'grin' : 'angry', v ? 'grin' : 'angry', v ? cheer(t, 14) : pk(t), v ? cheer(t + .1, 14) : pk(t, 1), hop(t, 14, 26), hop(t + .1, 14, 26), 130, 950);
  return s + (v ? cop(540, 1258, t, sv, 'SAVE VIDEO!', DARAH, 122, -3) : cop(540, 1258, t, t > rp - .06 ? rp : jg, t > rp - .06 ? 'JANGAN BIAR REPUT!' : 'JANGAN!', DARAH, t > rp - .06 ? 76 : 140, 3));
}

function s12(t, w) {                          // CTA: klik nombor di bio, jangan lupa follow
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
  [[-1, () => two('KORANG ADA', 'RUMAH PUSAKA?', DARAH)], [4, () => two('ATAU', 'RUMAH BUSUK?', '#6B8E23')], [7, () => two('INI VIDEO', 'UNTUK KORANG!', GREEN)], [11, () => two('SAYA BOLEH', 'SETTLE!', GREEN)]],
  [[-1, () => two('RUMAH PUSAKA', 'MACAM RUMAH HANTU', DARAH)], [6, () => two('NAK JUAL', 'TAK BOLEH!', DARAH)], [10, () => two('TAPI AKHIRNYA', 'TERJUAL!', GREEN)]],
  [[-1, () => two('MASALAH 1', 'PUSAKA TAK SELESAI', DARAH)], [5, () => two('GERAN MASIH', 'NAMA ARWAH', DARAH)], [9, () => two('KOS PEGUAM', 'TAK ADA DUIT', JINGGA)]],
  [[-1, () => two('MASALAH 2', 'RUMAH BURUK', JINGGA)], [8, () => two('PEMBELI TENGOK', 'TERUS LARI!', DARAH)]],
  [[-1, () => two('KORANG', 'JANGAN PENING!', DARAH)], [3, () => two('SAYA BOLEH', 'BUAT SEMUA!', GREEN)], [7, () => two('DARI PUSAKA', 'SAMPAI TERJUAL', GREEN)], [12, () => two('IKUT', '5 LANGKAH NI', DARAH)]],
  [[-1, () => two('LANGKAH 1', 'KUMPUL DOKUMEN', BIRU)]],
  [[-1, () => two('LANGKAH 2', 'MOHON PUSAKA', JINGGA)], [5, () => two('HADIR BICARA', 'DAPAT PERINTAH', JINGGA)]],
  [[-1, () => two('LANGKAH 3', 'TUKAR NAMA GERAN', GREEN)], [11, () => two('BARU SENANG', 'NAK JUAL!', GREEN)]],
  [[-1, () => two('LANGKAH 4', 'RENOVATE RUMAH', UNGU)], [10, () => two('RUMAH BUSUK', 'JADI WANGI!', GREEN)]],
  [[-1, () => two('LANGKAH 5', 'CARI PEMBELI', DARAH)], [5, () => two('HUTANG BOLEH', 'LANGSAI!', GREEN)]],
  [[-1, () => two('HASILNYA', 'TERJUAL!', GREEN)], [3, () => two('DUIT DIBAHAGI', 'KEPADA WARIS', GREEN)]],
  [[-1, () => two('RUMAH KORANG', 'PUN SANGKUT?', DARAH)], [8, () => two('SAYA BOLEH', 'BUAT SEMUA!', GREEN)], [12, () => two('JANGAN BIAR', 'RUMAH REPUT!', DARAH)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, '<b>KORANG</b> ada'], [2, '<b>RUMAH PUSAKA?</b>'], [4, 'atau'], [5, '<b>RUMAH BUSUK?</b>'], [7, 'Ini video'], [9, 'untuk <b>KORANG!</b>'], [11, 'Saya boleh'], [13, '<b>SETTLE!</b>'], [14, '<b>SECEPAT MUNGKIN!</b>']],
  [[0, 'Rumah <b>PUSAKA</b>'], [2, 'dah macam'], [4, '<b>RUMAH HANTU!</b>'], [6, 'Nak jual'], [8, '<b>TAK BOLEH!</b>'], [10, 'Tapi akhirnya'], [12, '<b>TERJUAL!</b>'], [13, 'Macam mana?']],
  [[0, 'Masalah <b>PERTAMA!</b>'], [2, 'Pusaka'], [3, '<b>TAK SELESAI!</b>'], [5, 'Geran masih'], [7, '<b>NAMA ARWAH</b>'], [9, 'duit nak bayar'], [12, '<b>peguam</b>'], [13, 'pun <b>TAK ADA!</b>']],
  [[0, 'Masalah <b>KEDUA!</b>'], [2, 'Rumah dah <b>BURUK!</b>'], [5, '<b>BOCOR</b>'], [6, '<b>SEMAK SAMUN</b>'], [8, 'pembeli datang'], [10, 'tengok'], [11, '<b>TERUS LARI!</b>']],
  [[0, '<b>KORANG</b>'], [1, 'jangan <b>PENING!</b>'], [3, '<b>SAYA</b> boleh'], [5, '<b>BUAT SEMUA!</b>'], [7, 'Dari <b>pusaka</b>'], [9, 'sampai rumah'], [11, '<b>TERJUAL!</b>'], [12, 'Ada <b>5 LANGKAH!</b>']],
  [[0, 'Langkah <b>SATU!</b>'], [2, 'Kumpul <b>DOKUMEN!</b>'], [4, 'Sijil <b>kematian</b>'], [6, '<b>geran</b> rumah'], [8, 'dan'], [9, '<b>kad pengenalan</b>'], [11, '<b>WARIS!</b>']],
  [[0, 'Langkah <b>DUA!</b>'], [2, 'Mohon'], [3, '<b>PUSAKA KECIL!</b>'], [5, 'Waris dipanggil'], [7, '<b>BICARA</b>'], [8, 'lepas tu dapat'], [11, '<b>perintah</b>'], [12, '<b>PEMBAHAGIAN!</b>']],
  [[0, 'Langkah <b>TIGA!</b>'], [2, 'Tukar <b>NAMA GERAN!</b>'], [5, 'Dari nama <b>arwah</b>'], [8, 'ke nama <b>WARIS!</b>'], [11, 'Baru <b>senang</b>'], [13, 'nak <b>JUAL!</b>']],
  [[0, 'Langkah <b>EMPAT!</b>'], [2, '<b>RENOVATE</b> rumah!'], [4, 'Baiki <b>bocor</b>'], [6, '<b>cat</b> semula'], [8, 'tebas <b>semak!</b>'], [10, 'Rumah <b>BUSUK</b>'], [12, 'saya bagi'], [14, '<b>WANGI!</b>']],
  [[0, 'Langkah <b>LIMA!</b>'], [2, '<b>SAYA</b> carikan'], [4, '<b>PEMBELI!</b>'], [5, 'Hutang <b>tertunggak</b>'], [7, 'boleh <b>LANGSAI</b>'], [9, 'guna <b>duit jualan!</b>']],
  [[0, 'Hasilnya?'], [1, 'Rumah <b>TERJUAL!</b>'], [3, 'Duit <b>dibahagi</b>'], [5, 'kepada <b>WARIS</b>'], [7, 'satu keluarga'], [9, 'pun <b>LEGA!</b>']],
  [[0, 'Rumah korang'], [2, 'pun <b>SANGKUT?</b>'], [4, 'Urusan <b>pusaka</b>'], [6, '<b>renovate</b>'], [7, '<b>jual</b>'], [8, 'saya boleh'], [10, '<b>BUAT SEMUA!</b>'], [12, 'Jangan biar <b>REPUT</b>'], [15, '<b>SAVE</b> video ni!']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const DISC = ['Tempoh ikut dokumen, persetujuan waris dan proses JKPTG.', 'Kisah contoh. Setiap kes pusaka berbeza.', 'Rumah atas nama arwah perlu selesaikan pusaka dulu<br>sebelum boleh dijual atau ditukar nama.', 'Keadaan rumah boleh beri kesan pada harga dan minat pembeli.', 'Bantuan urusan dan jualan. Hal guaman dirujuk kepada peguam.',
  'Dokumen lain mungkin diminta, contohnya sijil nikah,<br>sijil lahir dan bil cukai tanah.', 'Pusaka kecil: nilai harta tak lebih RM5 juta, mohon di JKPTG.<br>Kes lain: rujuk peguam.', 'Perintah dibawa ke Pejabat Tanah untuk daftar nama waris.', 'Kos baik pulih ikut keadaan rumah. Dapatkan sebut harga dulu.', 'Jika hasil jualan mencukupi. Semak baki hutang dulu.', 'Bahagian setiap waris ikut perintah pembahagian.<br>Cukai dan kos jualan mungkin dikenakan.',
  'Setiap kes berbeza. Tempoh dan hasil tidak dijamin.', 'Maklumat umum sahaja. Rujuk JKPTG atau peguam untuk kes anda.'];
const HITS = [[3, 6, 8, 10, 13, 15], [1, 5, 8, 9, 12, 13], [1, 3, 8, 12, 14], [1, 4, 5, 6, 10, 11], [2, 5, 6, 8, 11, 13], [1, 3, 5, 7, 9, 11], [1, 3, 5, 7, 11, 12], [1, 3, 7, 10, 12, 14], [1, 3, 5, 7, 9, 11, 14], [1, 4, 6, 8, 11], [2, 4, 6, 10], [3, 5, 6, 7, 10, 11, 14, 15], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12];
const WORDS = [16, 15, 16, 13, 15, 12, 13, 15, 15, 12, 11, 18, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
