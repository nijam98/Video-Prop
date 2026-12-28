// Joint loan rumah. Watak abg + kak, latar langit dan CTA (s10) sama dengan video 21 hingga 26.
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

/* ---------- alat video 27 ---------- */
// Borang loan dengan baris nama dan cap keputusan
const barisNama = (y, p, n, nm, col, bg) => G(0, y, p, `<rect x="-238" y="-50" width="476" height="100" rx="20" fill="${bg}" stroke="${INK}" stroke-width="8"/><circle cx="-184" r="33" fill="${col}" stroke="${INK}" stroke-width="7"/>` + T(-184, 16, n, 44, '#fff') + `<text x="-132" y="20" font-size="56" font-weight="700" fill="${col}" font-family="${FONT}">${nm}</text>`);
const borang = (x, y, p, rot, o) => G(x, y, p, `<rect x="-272" y="-300" width="570" height="640" rx="24" fill="#000" opacity=".15"/>` + kotak(560, 630, '#FFFDF6', INK, 24, 13) + `<rect x="-280" y="-315" width="560" height="132" rx="24" fill="${BIRU}" stroke="${INK}" stroke-width="13"/>` + T(0, -224, 'LOAN RUMAH', 72, '#fff') +
  barisNama(-112, 1, '1', o.n1 || 'SUAMI', BIRU, '#E3F2FA') + (o.p2 > 0 ? barisNama(8, o.p2, '2', o.n2 || 'ISTERI', o.c2 || GREEN, o.b2 || '#E7F8EE') : `<rect x="-238" y="-42" width="476" height="100" rx="20" fill="none" stroke="#C9C1B4" stroke-width="8" stroke-dasharray="20 14"/>`) +
  `<path d="M-226,120 H226" stroke="#D9CFB8" stroke-width="13" stroke-linecap="round"/>` + (o.cap > 0 ? G(0, 208, o.cap, kotak(o.teks.length * 74 + 80, 156, '#fff', o.col, 26, 17) + T(0, 41, o.teks, 116, o.col), -7) : ''), rot);
// Rantai dari (x0,y0) ke (x1,y1)
const rantai = (x0, y0, x1, y1, n = 7) => { let s = ''; const a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI; for (let i = 0; i <= n; i++) { const q = i / n, X = lerp(x0, x1, q), Y = lerp(y0, y1, q) + Math.sin(q * Math.PI) * 34; s += `<g transform="translate(${f(X)},${f(Y)}) rotate(${f(a)})"><ellipse rx="25" ry="${i % 2 ? 6 : 15}" fill="none" stroke="${INK}" stroke-width="16"/><ellipse rx="25" ry="${i % 2 ? 6 : 15}" fill="none" stroke="#AEB8C6" stroke-width="7"/></g>`; } return s; };
const bolaBesi = (x, y, p, a, b) => G(x, y, p, `<circle r="196" fill="#4A4452" stroke="${INK}" stroke-width="14"/><path d="M-134,-74 Q-102,-134 -42,-150" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" opacity=".55"/>` + T(0, 36, a, 184, YEL) + T(0, 104, b, 66, '#fff'));
const ikonH = {
  kereta: `<path d="M-104,34 V-6 Q-104,-22 -84,-24 L-56,-28 L-28,-66 H36 L68,-28 L92,-22 Q106,-18 106,0 V34 Z" fill="${MERAH}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><path d="M-36,-28 L-18,-52 H2 V-28 Z M14,-28 V-52 H30 L50,-28 Z" fill="#BFE6FF" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${[-56, 58].map(x => `<circle cx="${x}" cy="36" r="24" fill="${INK}"/><circle cx="${x}" cy="36" r="10" fill="#D9DEE6"/>`).join('')}`,
  kad: `<g transform="rotate(-8)"><rect x="-100" y="-62" width="200" height="126" rx="18" fill="${UNGU}" stroke="${INK}" stroke-width="11"/><rect x="-95" y="-36" width="190" height="28" fill="${INK}"/><rect x="-76" y="12" width="44" height="32" rx="6" fill="${YEL}" stroke="${INK}" stroke-width="5"/><path d="M4,30 H72" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g>`,
  topi: `<path d="M-110,-14 L0,-64 L110,-14 L0,36 Z" fill="${INK}"/><path d="M-60,12 V52 Q0,86 60,52 V12 L0,38 Z" fill="#4A5A6A" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M92,-8 V46" stroke="${YEL}" stroke-width="10"/><circle cx="92" cy="54" r="14" fill="${YEL}" stroke="${INK}" stroke-width="6"/>`,
};
// Bar harga rumah: bahagian bank dan bahagian sendiri
const bar6040 = (y, p, q1, q2) => G(540, y, p, kotak(960, 230, '#fff', INK, 40, 14) + `<rect x="-440" y="-75" width="880" height="150" rx="24" fill="#E4DED2"/>` + (q1 > 0 ? `<rect x="-440" y="-75" width="${f(528 * q1)}" height="150" rx="24" fill="${GREEN}" stroke="${INK}" stroke-width="8"/>` + (q1 > .7 ? T(-176, -8, 'BANK', 50, '#fff') + T(-176, 54, '60%', 66, '#fff') : '') : '') + (q2 > 0 ? `<rect x="${f(440 - 352 * q2)}" y="-75" width="${f(352 * q2)}" height="150" rx="24" fill="${DARAH}" stroke="${INK}" stroke-width="8"/>` + (q2 > .7 ? T(264, -8, 'SENDIRI', 50, '#fff') + T(264, 54, '40%', 66, '#fff') : '') : ''));
const cangkul = (x, y, rot) => `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)})"><path d="M0,-190 V60" stroke="${INK}" stroke-width="32" stroke-linecap="round"/><path d="M0,-190 V60" stroke="#B57B4B" stroke-width="15" stroke-linecap="round"/><path d="M-34,-192 H34" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M-52,50 H52 V122 Q40,170 0,182 Q-40,170 -52,122 Z" fill="#AEB8C6" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/></g>`;
const lubang = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="210" ry="52" fill="#5B3B26" stroke="${INK}" stroke-width="11"/><path d="M${x + 130},${y - 14} q50,-130 150,-120 q110,10 130,130 Z" fill="#8A5A3B" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`;
const kawan = o => ali(o);
const tolakT = (t, k = 0) => ({ front: [120, -40 + Math.sin(t * 10 + k) * 10, -1], back: [-40, 120, 1] });
const merahL = a => `<rect x="-200" y="-200" width="1480" height="1800" fill="${DARAH}" opacity="${f(a * 100) / 100}"/>`;

/* ---------- babak ---------- */
function s1(t, w) {                          // HOOK: apa itu joint loan; reject, tambah satu nama, lepas; silap nama, dua-dua tersangkut
  const jl = w(2), ln = w(4), rj = w(7), tb = w(8), sn = w(9), nm = w(10), lp = w(14), tp = w(15), sl = w(16), dd = w(18), ts = w(19), tg = w(20), th = w(23);
  let s = langit();
  if (t < ln - .06) {                        // soalan besar dari bingkai pertama
    s += rumahS(540, 1184, .86 * (1 + .05 * punch(t, jl))) + soal(t, [[345, 880, 72], [735, 880, 72]]) + burst(540, 672, t, jl, YEL, 430, 30);
    s += pasang(t, .86, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 13, 22), hop(t + .1, 13, 22), 175, 905);
    return s + cop(540, 462, t, -.3, 'APA ITU', BIRU, 112, -3) + G(540, 672, 1 + .1 * punch(t, jl) + .02 * Math.sin(t * 14), kotak(930, 214, DARAH, INK, 34, 15) + T(0, 48, 'JOINT LOAN?', 134, '#fff'), 2);
  }
  if (t < tp - .06) {
    const ada = t > sn - .06, ok = t > lp - .04, no = t > rj - .04 && t < tb + .1;
    if (no) s += merahL(.2 + .08 * Math.sin(t * 16));
    s += borang(540 + shake(t, rj, 26), 760, 1.16 * (1 + .06 * punch(t, rj) + .05 * punch(t, sn) + .07 * punch(t, lp)), Math.sin(t * 4) * 1.6, { p2: ada ? pop(t, sn - .06, .2) : 0, cap: ok ? hentak(t, lp) : no ? hentak(t, rj) : 0, teks: ok ? 'LEPAS!' : 'REJECT', col: ok ? GREEN : DARAH });
    s += burst(540, 1000, t, rj, DARAH, 330, 26) + burst(540, 770, t, sn, YEL, 360, 26) + burst(540, 1000, t, lp, GREEN, 340, 28);
    s += abg({ x: 135, y: 1372 + (ok ? hop(t, 14, 32) : shake(t, rj, 22)), s: .84, expr: ok ? 'grin' : ada ? 'grin' : t > rj ? 'sad' : 'surprised', look: [.8, -.5], ...(ok ? cheer(t, 14) : ada ? tunjuk(t) : { ...pegang, tilt: goyang(t) }) }) + (ada || ok ? '' : airmata(135, 1372, .84, t, rj));
    if (ada) s += kak({ x: lerp(1250, 945, easeOut(seg(t, sn - .06, sn + .22))), y: 1372 + hop(t + .1, 14, ok ? 32 : 18), s: .84, flip: true, expr: 'grin', look: [.8, -.5], ...(ok ? cheer(t + .1, 14) : tunjuk(t, .3)) });
    return s + (ok ? confetti(t, lp, 46, 540, 800) : '');
  }
  if (t < dd - .06) {                        // silap nama
    s += merahL(.12) + borang(540, 760, 1.16 * (1 + .06 * punch(t, sl)), Math.sin(t * 9) * 3, { p2: 1, n2: '? ? ?', c2: DARAH, b2: '#FBE3E3', cap: 0 }) + silang(905, 530, hentak(t, sl), 1.1) + burst(540, 770, t, sl, DARAH, 400, 26);
    return s + pasang(t, .8, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 12, 12), hop(t + .1, 12, 12), 135, 945) + (t > sl - .05 ? cop(540, 1262, t, sl, 'SILAP NAMA!', DARAH, 96, -3) : '');
  }
  const p = dropP(t, tg - .1, .18);          // dua-dua dirantai pada bola besi 35 tahun
  s += merahL(.24 + .1 * Math.sin(t * 13));
  if (p >= 0) s += rantai(215, 1330, 400, 1190) + rantai(865, 1330, 680, 1190) + `<g transform="translate(${f(shake(t, tg + .06, 18))},${f(lerp(-1300, 0, p))})">${bolaBesi(540, 1060, 1.25 * (1 + .07 * punch(t, th)), '35', 'TAHUN')}</g>` + burst(540, 1060, t, tg + .06, YEL, 320, 28);
  s += pasang(t, .84, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, shake(t, ts, 20), shake(t, ts, 20), 165, 915) + airmata(165, 1372, .84, t, ts) + airmata(915, 1372, .84, t, ts);
  return s + cop(540, 540, t, dd - .04, 'DUA-DUA', DARAH, 128, -4) + (t > ts - .05 ? cop(540, 742, t, ts, 'TERSANGKUT!', DARAH, 100, 2) : '');
}
function s2(t, w) {                          // apa itu joint loan
  const jn = -.1, dr = w(3), st = w(6), sm = w(9);
  let s = langit();
  if (t < dr - .06) {
    s += rumahS(540, 1184, .8) + pasang(t, .8, 'grin', 'grin', tunjuk(t), tunjuk(t, .3), hop(t, 12, 18), hop(t + .1, 12, 18), 175, 905);
    return s + (t > jn - .06 ? cop(540, 530, t, jn, 'JOINT LOAN!', BIRU, 114, -4) + burst(540, 530, t, jn, YEL, 440, 28) : '');
  }
  s += kad(265, 560, pop(t, dr - .06, .2) * (1 + .08 * punch(t, w(4))), '2', 'ORANG', BIRU, -4, 1.05) + kad(815, 560, pop(t, st - .06, .2) * (1 + .08 * punch(t, w(7))), '1', 'LOAN RUMAH', GREEN, 4, 1.05);
  s += G(540, 560, pop(t, st - .1, .18), `<circle r="60" fill="${YEL}" stroke="${INK}" stroke-width="12"/><path d="M-26,-13 H26 M-26,15 H26" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`) + burst(265, 560, t, dr, YEL, 240, 22) + burst(815, 560, t, st, YEL, 240, 22);
  const on = t > sm - .05;
  s += rumahS(540, 1184, .92 * (1 + .06 * punch(t, sm)), pop(t, st, .25)) + pasang(t, .84, 'grin', 'grin', on ? cheer(t, 14) : tolakT(t), on ? cheer(t + .1, 14) : tolakT(t, 1), hop(t, 12, on ? 32 : 14), hop(t + .1, 12, on ? 32 : 14), 175, 905);
  return s + (on ? cop(540, 1262, t, sm, 'SAMA-SAMA!', GREEN, 100, -3) + confetti(t, sm, 36, 540, 800) : '');
}
function s3(t, w) {                          // contoh: suami seorang, tak lepas
  const gj = w(1), lm = w(3), nk = w(5), bk = w(8), ps = w(10), al = w(11), tl = w(12);
  let s = langit();
  if (t < bk - .06) {
    s += rumahS(760, 1184, 1.02, pop(t, nk - .06, .25)) + burst(760, 960, t, nk, YEL, 260, 24);
    s += abg({ x: 255, y: 1372 + hop(t, 12, 26), s: .98, expr: 'grin', look: [.8, -.3], ...(t > nk ? cheer(t, 13) : tunjuk(t)) });
    return s + (t > gj - .06 ? kadHarga(540, 490, pop(t, gj - .06, .2) * 1.04 * (1 + .06 * punch(t, lm)), 'Gaji suami', 'RM5,000', GREEN, 900, -2) + burst(540, 490, t, lm, YEL, 440, 24) : cop(540, 520, t, -.1, 'CONTOH!', BIRU, 150, -4));
  }
  const no = t > tl - .04;
  if (no) s += merahL(.18);
  s += bankS(780, .95) + pegawai({ x: 860, y: 1372 + (no ? shake(t, tl, 22) : hop(t, 10, 8)), s: .88, flip: true, expr: t > al ? 'surprised' : 'confident', look: [.6, .3], front: [118, no ? -110 : -20, -1] });
  s += paper(620, 960, 1.5 * pop(t, ps - .2, .2), 'GAJI', BIRU, -6 + Math.sin(t * 6) * 3) + (no ? '' : t > ps - .2 ? kanta(620 + Math.sin(t * 6) * 54, 970 + Math.cos(t * 5) * 60, 1.15) : '');
  s += abg({ x: 205, y: 1372 + shake(t, tl, 24), s: .92, expr: no ? 'sad' : 'surprised', look: [.8, -.3], ...pegang, tilt: goyang(t) }) + airmata(205, 1372, .92, t, tl);
  return s + (no ? cop(540, 520, t, tl, 'TAK LEPAS!', DARAH, 125, -4) + burst(540, 520, t, tl, YEL, 460, 28) : t > al - .05 ? cop(540, 520, t, al, 'ALAMAK...', JINGGA, 124, 3) : cop(540, 520, t, bk - .04, 'BANK SEMAK', BIRU, 104, -3));
}
function s4(t, w) {                          // bank bagi 60%, 40% cari sendiri
  const en = w(2), bk = w(6), em = w(7), sd = w(12), mn = w(13), kr = w(15), dt = w(16);
  let s = langit();
  if (t < mn - .06) {
    const q1 = easeIO(seg(t, w(1), en + .3)), q2 = easeIO(seg(t, bk, em + .3)), on = t > bk;
    s += rumahS(540, 1184, 1.02) + bar6040(500, pop(t + .1, 0, .2) * (1 + .05 * punch(t, en) + .06 * punch(t, em)), q1, q2) + burst(360, 500, t, en + .1, GREEN, 330, 22) + burst(800, 500, t, em + .1, DARAH, 250, 22);
    s += pasang(t, .82, on ? 'surprised' : 'confident', on ? 'surprised' : 'grin', on ? { ...pegang, tilt: goyang(t) } : tunjuk(t), on ? { ...pegang, tilt: goyang(t + 1) } : tunjuk(t, .3), hop(t, 12, 12), hop(t + .1, 12, 12), 150, 930);
    return s + (t > sd - .3 ? cop(540, 1262, t, sd - .25, 'CARI SENDIRI!', DARAH, 96, -3) : '');
  }
  const k = Math.sin(t * 12), hx = 355, hy = 1010 + k * 34;   // korek tanah cari duit
  s += lubang(560, 1262);
  s += abg({ x: 225, y: 1376, s: .94, expr: 'tired', look: [.8, .6], front: [104, 28 + k * 34, -1], back: [70, 90 + k * 34, -1], tilt: 6 + k * 3 }) + cangkul(420, 1110 + k * 34, -14 + k * 6);
  for (let i = 0; i < 10; i++) { const q = (t * 1.5 + rnd(i)) % 1; s += `<circle cx="${f(560 + q * (180 + rnd(i + 3) * 260))}" cy="${f(1240 - Math.sin(q * Math.PI) * (190 + rnd(i + 8) * 200))}" r="${f(12 + rnd(i + 5) * 14)}" fill="#8A5A3B" stroke="${INK}" stroke-width="6"/>`; }
  s += kak({ x: 930, y: 1372 + hop(t, 11, 10), s: .8, flip: true, expr: 'surprised', look: [.8, .3], ...pegang, tilt: goyang(t) }) + soal(t, [[640, 760, 110], [840, 720, 90]]);
  return s + cop(540, 500, t, mn - .04, 'NAK KOREK MANA?', DARAH, 83, -4) + burst(540, 500, t, dt, YEL, 450, 26);
}
function s5(t, w) {                          // bawa isteri, 5,000 + 6,000 = 11,000
  const bw = w(1), is = w(2), gi = w(4), en = w(6), cp = w(8), sb = w(11), kl = w(13), nk = w(15);
  let s = langit();
  if (t < gi - .06) {
    s += bankS(540, .92) + abg({ x: 215, y: 1372 + hop(t, 14, 28), s: .92, expr: 'grin', look: [.8, -.3], ...(t > is ? cheer(t, 14) : tunjuk(t)) }) + kak({ x: lerp(1300, 865, easeOut(seg(t, bw - .1, is + .2))), y: 1372 + hop(t + .1, 14, 32), s: .92, flip: true, expr: 'grin', look: [.8, -.3], ...(t > is ? cheer(t + .1, 14) : lari(t)) });
    return s + (t > is - .06 ? cop(540, 520, t, is, 'BAWA ISTERI!', GREEN, 104, -4) + burst(540, 520, t, is, YEL, 450, 28) : '');
  }
  if (t < kl - .06) {
    const on = t > sb - .05;
    s += kadHarga(540, 440, 1, 'Gaji suami', 'RM5,000', BIRU, 900, -1) + kadHarga(540, 620, pop(t, gi - .06, .2) * (1 + .06 * punch(t, en)), 'Gaji isteri', 'RM6,000', '#23947E', 900, 1) + burst(540, 620, t, en, YEL, 440, 24);
    if (t > cp - .06 && !on) s += G(540, 850, pop(t, cp - .06, .18) * (1 + .06 * Math.sin(t * 16)), `<circle r="98" fill="${YEL}" stroke="${INK}" stroke-width="14"/><path d="M-48,0 H48 M0,-48 V48" stroke="${INK}" stroke-width="26" stroke-linecap="round"/>`);
    if (on) s += hargaBesar(540, 868, 1.04 * hentak(t, sb), 'RM11,000', GREEN, 'GAJI DUA-DUA') + burst(540, 868, t, sb, YEL, 430, 30);
    return s + pasang(t, .6, 'grin', 'grin', on ? cheer(t, 14) : tunjuk(t), on ? cheer(t + .1, 14) : tunjuk(t, .3), hop(t, 13, on ? 28 : 14), hop(t + .1, 13, on ? 28 : 14), 200, 880) + (on ? confetti(t, sb, 40, 540, 860) : '');
  }
  const q = easeOut(seg(t, kl, nk + .15));   // rumah membesar
  s += rumahS(540, 1184, lerp(.7, 1.18, q)) + [250, 830].map((x, i) => G(x, 790 + Math.sin(t * 9 + i) * 18, pop(t, kl, .2) * 1.05, `<g transform="rotate(180)"><path d="M-30,-90 H30 V10 H72 L0,96 L-72,10 H-30 Z" fill="${GREEN}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/></g>`)).join('');
  s += pasang(t, .84, 'grin', 'grin', cheer(t, 14), cheer(t + .1, 14), hop(t, 12, 32), hop(t + .1, 12, 32), 160, 920);
  return s + cop(540, 500, t, kl - .04, 'KELAYAKAN NAIK!', GREEN, 83, -4) + burst(540, 500, t, nk, YEL, 450, 28) + confetti(t, nk, 40, 540, 760);
}
function s6(t, w) {                          // hutang pun campur
  const ig = w(1), bu = w(2), cp0 = w(6), kr = w(7), kd = w(9), pt = w(11), sm = w(12), cp = w(14);
  let s = langit();
  if (t < bu - .06) return s + amaran(540, 800, 1.35 * pop(t + .1, 0, .2) * (1 + .1 * punch(t, ig)), Math.sin(t * 12) * 4) + burst(540, 800, t, ig, YEL, 380, 28) + pasang(t, .82, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 12, 14), hop(t + .1, 12, 14), 160, 920) + (t > ig - .05 ? cop(540, 1262, t, ig, 'INGAT!', DARAH, 120, -3) : '');
  if (t < kr - .06) {
    s += nota500(540, 800, 1.3 * (1 + .06 * punch(t, w(3))), Math.sin(t * 5) * 4, 'RM11,000') + burst(540, 800, t, w(3), YEL, 380, 24) + pasang(t, .84, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, tunjuk(t), hop(t, 12, 12), hop(t + .1, 12, 12), 170, 910);
    return s + cop(540, 500, t, bu - .04, 'BUKAN GAJI JE!', JINGGA, 89, -4);
  }
  const m = easeIn(seg(t, sm - .05, sm + .35));  // tiga hutang jatuh masuk guni
  s += [[215, kr, 'KERETA', ikonH.kereta], [540, kd, 'KAD KREDIT', ikonH.kad], [865, pt, 'PTPTN', ikonH.topi]].map(([x, h, n, ik], i) => m >= 1 ? '' : G(lerp(x, 540, m), lerp(620, 900, m), (1 - .8 * m) * 1.08 * pop(t, h - .06, .2) * (1 + .06 * punch(t, h)), kotak(300, 300, '#fff', INK, 34, 12) + `<g transform="translate(0,-34)">${ik}</g>` + T(0, 112, n, 48, DARAH), (i - 1) * 4 + Math.sin(t * 6 + i) * 2) + burst(x, 620, t, h, YEL, 190, 20)).join('');
  if (t > sm - .1) s += merahL(.12) + bigSack(540, 1310, 1.2 * pop(t, sm - .1, .22) * (1 + .1 * punch(t, cp)), ['HUTANG', 'DUA-DUA'], RED, '#C9473A', 1 + .05 * Math.sin(t * 14), 74) + burst(540, 1080, t, cp, DARAH, 330, 28);
  s += pasang(t, .8, 'surprised', t > sm ? 'sad' : 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 12, 12), hop(t + .1, 12, 12), 150, 930) + airmata(150, 1372, .8, t, sm);
  return s + (t > cp - .05 ? cop(540, 540, t, cp, 'CAMPUR SEKALI!', DARAH, 89, -4) : '');
}
function s7(t, w) {                          // siapa boleh join
  const jn = w(2), a = w(3), b = w(5), c = w(9), bo = w(12), d = w(13), pb = w(18);
  let s = langit();
  const org = [[pembeli, 120], [abg, 330], [kak, 540], [acik, 750], [abah, 960]];
  if (t < a - .06) {
    s += [215, 540, 865].map((x, i) => G(x, 740 + Math.sin(t * 6 + i) * 12, .92 * (1 + .1 * punch(t, jn)), kotak(280, 330, [BIRU, JINGGA, GREEN][i], INK, 40, 14) + T(0, 72, '?', 220, '#fff'), (i - 1) * 4)).join('') + burst(540, 740, t, jn, YEL, 460, 28);
    return s + pasang(t, .78, 'surprised', 'surprised', tunjuk(t), { ...pegang, tilt: goyang(t) }, hop(t, 12, 14), hop(t + .1, 12, 14), 330, 750) + cop(540, 490, t, -.1, 'SIAPA BOLEH?', BIRU, 104, -3);
  }
  const hid = [d, a, a, b, b];
  s += org.map(([fn, x], i) => { const p = pop(t, hid[i] - .06, .22); return p <= 0 ? '' : fn({ x, y: 1376 + hop(t + i * .11, 12, t > bo ? 26 : 14), s: .6 * p, flip: x > 540, expr: 'grin', look: [.5, -.7], ...(t > pb - .3 || (t > bo && t < d) ? cheer(t + i * .1, 13) : tunjuk(t, i)) }); }).join('');
  s += [['Suami isteri', a], ['Mak ayah + anak', b], ['Adik beradik', c], ['Rakan niaga', d]].map(([n, h], i) => baris(540, 484 + i * 134, 1.06 * pop(t, h - .06, .2) * (1 + .05 * punch(t, h) + .04 * punch(t, bo)), n, true, GREEN) + burst(188, 484 + i * 134, t, h, YEL, 60, 14)).join('');
  return s + (t > pb - .05 ? confetti(t, pb, 40, 540, 700) : '');
}
function s8(t, w) {                          // combine dengan kawan baik: tak boleh
  const kb = w(3), tk = w(5), bo = w(6), bk = w(7), ik = w(9), wa = w(10), kc = w(13);
  let s = langit();
  if (t < tk - .06) {                        // dua kawan main bola
    const q = (t * 1.1) % 2, bx = q < 1 ? q : 2 - q;
    s += abg({ x: 250, y: 1340 + hop(t, 13, 30), s: .78, expr: 'grin', look: [.8, -.2], ...cheer(t, 13) }) + kawan({ x: 830, y: 1340 + hop(t + .1, 13, 30), s: .78, flip: true, expr: 'grin', look: [.8, -.2], ...cheer(t + .1, 13) });
    s += `<g transform="translate(${f(lerp(350, 730, bx))},${f(1290 - Math.sin(bx * Math.PI) * 240)}) rotate(${f(t * 300)})"><circle r="46" fill="#fff" stroke="${INK}" stroke-width="10"/><path d="M0,-20 L19,-6 L12,16 H-12 L-19,-6 Z" fill="${INK}"/></g>`;
    return s + cop(540, 500, t, -.1, 'NAK COMBINE?', BIRU, 104, -4) + (t > kb - .05 ? cop(540, 690, t, kb, 'KAWAN BAIK', JINGGA, 96, 3) : '');
  }
  if (t < bk - .06) {
    s += merahL(.2 + .08 * Math.sin(t * 14)) + abg({ x: 235, y: 1372 + shake(t, tk, 22), s: .88, expr: 'surprised', look: [.8, -.4], ...pegang, tilt: goyang(t) }) + kawan({ x: 845, y: 1372 + shake(t, tk, 22), s: .88, flip: true, expr: 'surprised', look: [.8, -.4], ...pegang, tilt: goyang(t + 1) });
    return s + silang(540, 1010, hentak(t, tk), 1.9) + burst(540, 1010, t, tk, YEL, 260, 26) + cop(540, 540, t, tk, 'TAK BOLEH!', DARAH, 125, -4) + burst(540, 540, t, bo, YEL, 450, 28);
  }
  s += bankS(790, .95) + pegawai({ x: 850, y: 1372 + shake(t, ik, 14), s: .9, flip: true, expr: 'confident', look: [.7, -.1], front: [130, -60, -1] });
  s += abg({ x: 165, y: 1372, s: .8, expr: 'sad', look: [.8, -.3], ...tolakT(t) }) + kawan({ x: 400, y: 1372, s: .8, expr: 'sad', look: [.8, -.3], ...tolakT(t, 1) }) + airmata(165, 1372, .8, t, wa) + airmata(400, 1372, .8, t, wa);
  return s + bual(540, 540, pop(t, bk - .06, .2) * (1 + .08 * punch(t, ik)), ['BANK TAK', 'IKTIRAF!'], 800, 880, DARAH, 116, '#fff', Math.sin(t * 5) * 1.5) + burst(540, 540, t, ik, YEL, 430, 26) + (t > wa - .05 ? cop(540, 1268, t, wa, 'KAWAN DARI KECIL PUN!', DARAH, 60, -3) : '');
}
function s9(t, w) {                          // seorang lari, seorang tanggung semua; pilih nama
  const pt = w(1), ka = w(2), tk = w(4), sg = w(6), tg = w(9), sm = w(10), jd = w(11), pl = w(12), nm = w(13), bb = w(14);
  let s = langit();
  if (t < ka - .06) return s + amaran(540, 800, 1.35 * pop(t + .1, 0, .2) * (1 + .1 * punch(t, pt)), Math.sin(t * 12) * 4) + burst(540, 800, t, pt, YEL, 380, 28) + pasang(t, .82, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 12, 14), hop(t + .1, 12, 14), 160, 920) + cop(540, 1262, t, .02, 'PALING PENTING!', DARAH, 83, -3);
  if (t < jd - .06) {
    const lr = easeIn(seg(t, tk - .05, tk + .7)), jt = t > sg, p = dropP(t, tg - .1, .18), k = Math.max(0, p);
    if (jt) s += merahL(.14 + .06 * Math.sin(t * 13));
    const angkat = { front: [30, -178, -1], back: [-30, -178, 1] };
    s += abg({ x: 400, y: 1376 + (p >= 1 ? shake(t, tg + .08, 14) : 0), s: .8, expr: p >= 1 ? 'tired' : jt ? 'surprised' : 'grin', look: [.7, -.7], ...angkat, tilt: p >= 1 ? Math.sin(t * 16) * 4 : 0 }) + airmata(400, 1376, .8, t, sg);
    if (lr < 1) s += bongsu({ x: lerp(690, 1320, lr), y: 1376 + (lr > 0 ? hop(t, 18, 34) : 0), s: .8, flip: lr <= 0, expr: 'grin', look: [.8, -.2], ...(lr > 0 ? lari(t) : angkat) });
    // guni hutang: mula dikongsi, kemudian jatuh penuh pada seorang
    s += bigSack(lerp(545, 400, easeOut(seg(t, sg - .1, tg))), 858 + (p >= 0 ? k * 6 : -50 * easeOut(seg(t, sg, tg - .1))), lerp(.84, 1.02, k) * (1 + .07 * punch(t, sm)), p >= 0 ? ['HUTANG', '100%'] : ['HUTANG', 'LOAN'], RED, '#C9473A', 1 + .04 * Math.sin(t * 12), 74) + burst(400, 690, t, tg + .08, YEL, 300, 28);
    return s + (t > sm - .05 ? cop(540, 1262, t, sm, 'TANGGUNG SEMUA!', DARAH, 83, -3) : t > tk - .05 && !jt ? cop(640, 1262, t, tk, 'LARI!', JINGGA, 110, 4) : '');
  }
  const on = t > bb - .05;
  s += borang(540, 760, 1.16 * (1 + .06 * punch(t, nm)), Math.sin(t * 4) * 1.6, { p2: on ? 1 : pop(t, pl - .06, .2), n2: on ? 'ISTERI' : '? ? ?', c2: on ? GREEN : JINGGA, b2: on ? '#E7F8EE' : '#FFF1DC', cap: on ? hentak(t, bb) : 0, teks: 'SAH!', col: GREEN });
  if (!on) s += kanta(620 + Math.sin(t * 8) * 90, 780, 1.3);
  s += pasang(t, .82, on ? 'grin' : 'confident', on ? 'grin' : 'confident', on ? cheer(t, 14) : tunjuk(t), on ? cheer(t + .1, 14) : tunjuk(t, .3), hop(t, 12, on ? 30 : 12), hop(t + .1, 12, on ? 30 : 12), 135, 945) + burst(540, 770, t, bb, YEL, 420, 28);
  return s + (on ? cop(540, 1268, t, bb, 'PILIH BETUL-BETUL!', GREEN, 69, -3) + confetti(t, bb, 50, 540, 760) : '');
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
  [[-1, () => two('RAMAI TAK TAHU', 'JOINT LOAN', BIRU)], [4, () => two('LOAN RUMAH', 'KENA REJECT?', DARAH)], [8, () => two('TAMBAH', 'SATU NAMA JE!', GREEN)], [15, () => two('TAPI KALAU', 'SILAP NAMA...', DARAH)], [20, () => two('TERSANGKUT', '35 TAHUN!', DARAH)]],
  [[-1, () => two('MAKSUDNYA', 'JOINT LOAN', BIRU)], [3, () => two('DUA ORANG', 'SATU LOAN', GREEN)]],
  [[-1, () => two('CONTOH', 'PERGI SEORANG', BIRU)], [8, () => two('BANK TENGOK', 'PAYSLIP', BIRU)], [12, () => two('GAJI SEORANG', 'TAK CUKUP!', DARAH)]],
  [[-1, () => two('BANK BAGI', '60% JE!', JINGGA)], [6, () => two('KENA TOP UP', '40% SENDIRI', DARAH)]],
  [[-1, () => two('PENYELESAIAN', 'JOINT LOAN!', GREEN)], [4, () => two('CAMPUR', 'GAJI DUA-DUA', BIRU)], [13, () => two('BILA CAMPUR', 'LAGI KUAT!', GREEN)]],
  [[-1, () => two('TAPI JANGAN', 'LUPA NI!', DARAH)], [7, () => two('BANK KIRA', 'HUTANG JUGA', DARAH)]],
  [[-1, () => two('JOINT LOAN', 'DENGAN SIAPA?', BIRU)], [3, () => two('BIASANYA', 'BOLEH!', GREEN)]],
  [[-1, () => two('KALAU DENGAN', 'KAWAN?', BIRU)], [5, () => two('DENGAN KAWAN', 'TAK BOLEH!', DARAH)]],
  [[-1, () => two('BACA NI', 'SEBELUM SIGN!', DARAH)], [2, () => two('KALAU SEORANG', 'TAK BAYAR...', DARAH)], [11, () => two('SEBELUM SIGN', 'PILIH NAMA!', GREEN)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, 'Apa itu'], [2, '<b>JOINT LOAN?</b>'], [4, 'Loan rumah'], [6, '<b>KENA REJECT</b>'], [8, 'tambah <b>SATU NAMA</b>'], [12, 'boleh jadi <b>LEPAS!</b>'], [15, 'Tapi <b>SILAP NAMA</b>'], [18, '<b>DUA-DUA</b>'], [19, '<b>TERSANGKUT</b>'], [20, '<b>35 TAHUN!</b>']],
  [[0, '<b>Joint loan</b> ni'], [3, '<b>DUA ORANG</b>'], [5, 'buat <b>SATU LOAN</b>'], [8, 'rumah'], [9, '<b>SAMA-SAMA!</b>']],
  [[0, '<b>CONTOH!</b>'], [1, 'Gaji suami'], [3, '<b>RM5,000</b>'], [5, 'nak <b>beli rumah!</b>'], [8, 'Bank tengok'], [10, '<b>PAYSLIP</b>'], [11, 'alamak...'], [12, '<b>TAK LEPAS!</b>']],
  [[0, 'Bank bagi'], [2, '<b>60% JE!</b>'], [6, 'Baki <b>40%</b>'], [10, 'kena <b>cari sendiri!</b>'], [13, 'Mana nak'], [15, '<b>KOREK DUIT?</b>']],
  [[0, 'Jadi, bawa'], [2, '<b>ISTERI SEKALI!</b>'], [4, 'Gaji isteri'], [6, '<b>RM6,000</b>'], [8, 'campur <b>dua-dua</b>'], [10, 'jadi <b>RM11,000!</b>'], [13, 'Kelayakan pun'], [15, '<b>NAIK!</b>']],
  [[0, 'Tapi <b>INGAT!</b>'], [2, 'Bukan <b>GAJI</b> je'], [5, 'yang campur!'], [7, '<b>Hutang kereta</b>'], [9, '<b>Kad kredit</b>'], [11, '<b>PTPTN</b>'], [12, 'semua bank'], [14, '<b>CAMPUR SEKALI!</b>']],
  [[0, 'Siapa boleh <b>join?</b>'], [3, '<b>Suami isteri</b>'], [5, '<b>Mak ayah</b>'], [7, 'dengan <b>anak</b>'], [9, '<b>Adik beradik</b>'], [11, 'biasanya <b>BOLEH!</b>'], [13, '<b>Rakan niaga</b>'], [15, 'satu syarikat'], [17, 'pun <b>BOLEH!</b>']],
  [[0, 'Nak <b>COMBINE</b>'], [2, 'dengan <b>KAWAN BAIK?</b>'], [5, '<b>TAK BOLEH!</b>'], [7, 'Bank <b>TAK IKTIRAF</b>'], [10, 'walaupun kawan'], [12, '<b>DARI KECIL!</b>']],
  [[0, '<b>PALING PENTING!</b>'], [2, 'Kalau seorang'], [4, '<b>TAK BAYAR</b>'], [6, 'seorang lagi'], [8, 'kena <b>TANGGUNG</b>'], [10, '<b>SEMUA!</b>'], [11, 'Jadi, <b>pilih nama</b>'], [14, '<b>BETUL-BETUL!</b>']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const UMUM = 'Maklumat umum sahaja. Semak dengan bank anda.';
const DISC = ['Situasi contoh, tempoh loan 35 tahun.<br>Kelulusan tertakluk kepada bank.', UMUM, 'Angka contoh sahaja.<br>Kelulusan ikut gaji, komitmen dan rekod kredit.', 'Contoh sahaja. Margin pembiayaan ikut profil<br>dan penilaian bank.', 'Angka contoh sahaja.<br>Kelulusan ikut gaji, komitmen dan rekod kredit.', 'Bank turut semak rekod CCRIS kedua-dua peminjam.', 'Hubungan yang diterima berbeza ikut bank.<br>Semak dengan bank anda.',
  'Polisi peminjam bersama ditentukan oleh bank.<br>Semak dengan bank anda.', 'Dalam joint loan, bank boleh tuntut bayaran penuh<br>daripada mana-mana peminjam.', UMUM];
const HITS = [[0, 2, 7, 9, 14, 16, 18, 19, 20], [0, 3, 6, 9], [3, 5, 10, 12], [2, 7, 12, 16], [2, 6, 11, 15], [1, 3, 7, 9, 11, 14], [2, 3, 5, 9, 12, 13, 18], [1, 4, 5, 6, 9, 13], [1, 4, 9, 10, 14], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
const WORDS = [24, 10, 14, 17, 16, 16, 19, 14, 15, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
