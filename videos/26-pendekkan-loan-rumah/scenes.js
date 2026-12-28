// Pendekkan tempoh loan rumah. Watak abg + kak, latar langit dan CTA (s10) sama dengan video 21 hingga 25.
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

/* ---------- babak ---------- */
function s1(t, w) {                          // HOOK: bayar lebih okay atau tak? 10 tahun bayar, tarikh habis hutang sama
  const ln = w(2), ok = w(4), tk0 = w(6), kl = w(7), ay = w(10), si = w(13), sp = w(16), hu = w(18), tk = w(19), sh = w(21);
  let s = langit();
  if (t < ok - .06) {                        // duit terus mengalir ke bank
    s += bankS(790, 1.05 * (1 + .05 * punch(t, w(1)))) + abg({ x: 215, y: 1372 + hop(t, 14, 26), s: .95, expr: 'grin', look: [.8, -.3], ...lari(t, 16) }) + terbang(t, -1, 330, 1020, 800, 850, 9);
    return s + cop(540, 466, t, -.2, 'BAYAR LEBIH', DARAH, 112, -3) + cop(540, 656, t, -.2, 'LOAN RUMAH?', INK, 104, 2) + burst(540, 656, t, ln, YEL, 400, 26);
  }
  if (t < kl - .06) {                        // okay atau tak
    const g = Math.sin(t * 9) * 3;
    s += pilihOT(300, 640, .94 * pop(t, ok - .06, .18) * (1 + .06 * punch(t, ok)), true, -4 + g) + pilihOT(780, 640, .94 * pop(t, tk0 - .1, .18) * (1 + .08 * punch(t, tk0)), false, 4 - g) + burst(300, 640, t, ok, GREEN, 270, 24) + burst(780, 640, t, tk0, DARAH, 270, 24);
    return s + G(540, 640, pop(t, w(5) - .06, .16), `<circle r="66" fill="${YEL}" stroke="${INK}" stroke-width="12"/>` + T(0, 18, 'ATAU', 44, INK)) + pasang(t, .74, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 12, 16), hop(t + .1, 12, 16), 300, 780);
  }
  if (t < si - .06) {                        // satu ayat rahsia
    s += bankS(800, .92) + pegawai({ x: 850, y: 1372 + hop(t, 10, 10), s: .84, flip: true, expr: 'confident', look: [.7, -.2], front: [70, -60 + Math.sin(t * 9) * 14, -1] });
    s += abg({ x: 215, y: 1372 + shake(t, ay, 20), s: .92, expr: 'surprised', look: [.7, -.4], front: [110, -30 + Math.sin(t * 12) * 20, -1], back: [-70, 60, 1] }) + pita(215, 1372 + shake(t, ay, 20), .92);
    return s + (t > ay - .08 ? bual(540, 510, pop(t, ay - .08, .2) * (1 + .06 * punch(t, w(11))), ['SATU AYAT NI:', '"? ? ? ? ?"'], 285, 880, DARAH, 92, '#fff', Math.sin(t * 5) * 1.5) + burst(540, 510, t, ay, YEL, 430, 28) : cop(540, 500, t, kl - .02, 'KALAU TAK TAHU', DARAH, 88, -4));
  }
  if (t < hu - .06) {                        // 10 tahun berlalu: abg jadi tua, jumlah duit naik
    const q = easeIO(seg(t, w(14) - .1, w(17) + .1)), th = Math.max(1, Math.round(10 * q)), O = { x: 200, y: 1372 + hop(t, 14, 18), s: .88, expr: q > .8 ? 'tired' : 'grin', look: [.8, -.3], ...lari(t, 16) };
    s += bankS(800, 1) + abg({ ...O, rambut: mixHex('#2B2622', '#E4DED2', q), ...(q > .55 ? { misai: '#F1ECE2', janggut: '#F1ECE2' } : {}) }) + terbang(t, -1, 320, 1030, 800, 850, 9);
    s += palangT(540, 505, 1 + .06 * punch(t, sp), th, 6000 * th);
    return s + burst(540, 505, t, w(17), YEL, 450, 26);
  }
  const p = dropP(t, hu - .06, .18), kena = t > tk;  // tarikh habis hutang tak berubah
  s += `<rect x="-200" y="-200" width="1480" height="1800" fill="${DARAH}" opacity="${f((kena ? .26 + .12 * Math.sin(t * 14) : .1) * 100) / 100}"/>`;
  s += `<g transform="translate(0,${f(lerp(-1300, 0, Math.max(0, p)))})">${tamat(540 + shake(t, tk, 26) + shake(t, sh, 20), 760, 1.28 * (1 + .07 * punch(t, tk) + .05 * punch(t, sh)), Math.sin(t * 4) * 1.6, hentak(t, tk))}</g>` + burst(540, 760, t, hu + .12, YEL, 420, 26) + burst(540, 760, t, tk, DARAH, 420, 28);
  s += abg({ x: 145, y: 1372 + shake(t, tk, 24), s: .78, expr: 'surprised', look: [.7, -.7], ...pegang, tilt: goyang(t), rambut: '#E4DED2', misai: '#F1ECE2', janggut: '#F1ECE2' }) + airmata(145, 1372, .78, t, tk) + kak({ x: 940, y: 1372 + hop(t, 12, 14), s: .78, flip: true, expr: 'surprised', look: [.7, -.6], ...pegang, tilt: goyang(t + 1) }) + airmata(940, 1372, .78, t, sh);
  return s + (t > sh - .05 ? cop(540, 1262, t, sh, 'TAK PENDEK SEHARI PUN!', DARAH, 57, -3) : '');
}
function s2(t, w) {                          // boleh ke? boleh, tapi kena tahu jenis loan
  const bo = w(5), tp = w(6), ln = w(10), jn = w(12);
  let s = langit();
  if (t < tp - .06) {
    const on = t > bo - .02;
    s += kalendar(540, 885, 1.2 * (1 + .1 * punch(t, bo)), on ? '25' : '35', 'TAHUN', on ? GREEN : DARAH, Math.sin(t * 5) * 2) + burst(540, 830, t, bo, GREEN, 400, 28);
    s += pasang(t, .82, on ? 'grin' : 'surprised', on ? 'grin' : 'surprised', on ? cheer(t, 14) : tunjuk(t), on ? cheer(t + .1, 14) : tunjuk(t, .3), hop(t, 12, on ? 30 : 12), hop(t + .1, 12, on ? 30 : 12), 150, 930);
    return s + (on ? cop(540, 458, t, bo, 'BOLEH!', GREEN, 132, -4) + confetti(t, bo, 40, 540, 760) : cop(540, 450, t, -.2, 'BOLEH PENDEKKAN?', BIRU, 80, -3));
  }
  s += [215, 540, 865].map((x, i) => { const p = pop(t, tp - .06 + i * .1, .22); return G(x, 720 + Math.sin(t * 6 + i) * 10, .92 * p * (1 + .08 * punch(t, jn + i * .08)), kotak(300, 360, [DARAH, JINGGA, GREEN][i], INK, 40, 14) + T(0, 74, '?', 230, '#fff'), (i - 1) * 4); }).join('') + burst(540, 720, t, jn, YEL, 480, 28);
  s += abg({ x: 330, y: 1376 + hop(t, 10, 10), s: .8, expr: 'surprised', look: [.4, -.9], ...pegang, tilt: goyang(t) }) + kak({ x: 750, y: 1376 + hop(t + .1, 10, 10), s: .8, flip: true, expr: 'surprised', look: [.4, -.9], ...tunjuk(t) });
  return s + (t > ln - .05 ? cop(540, 450, t, ln, 'LOAN JENIS APA?', DARAH, 88, -3) : '');
}
function s3(t, w) {                          // tiga jenis loan
  const a = w(3), b = w(5), c = w(8), nk = w(10), pl = w(13), s2_ = w(15), f2 = w(18);
  let s = langit();
  if (t < a - .06) return s + besarNo(t, '3', 'JENIS LOAN!', BIRU);
  const m = easeIO(seg(t, nk - .1, nk + .3));
  s += kadLoan(195, 660 + m * 40, .92 * pop(t, a - .06, .2) * (1 - .22 * m), ['TERM', 'LOAN'], ikonLoan.term, DARAH, 0, m > .5);
  s += kadLoan(530, 660, .92 * pop(t, b - .06, .2) * (1 + .06 * m + .08 * punch(t, s2_)), ['SEMI', 'FLEXI'], ikonLoan.semi, JINGGA, hentak(t, s2_), false);
  s += kadLoan(862, 660, .92 * pop(t, c - .06, .2) * (1 + .06 * m + .08 * punch(t, f2)), ['FULL', 'FLEXI'], ikonLoan.full, GREEN, hentak(t, f2), false);
  s += [[195, a], [530, b], [862, c], [530, s2_], [862, f2]].map(([x, h]) => burst(x, 660, t, h, YEL, 200, 20)).join('');
  const on = t > pl;
  s += abg({ x: 250, y: 1376 + hop(t, 12, on ? 26 : 12), s: .74, expr: 'grin', look: [.6, -.8], ...(on ? cheer(t, 13) : tunjuk(t)) }) + kak({ x: 850, y: 1376 + hop(t + .1, 12, on ? 26 : 12), s: .74, flip: true, expr: 'grin', look: [.6, -.8], ...(on ? cheer(t + .1, 13) : tunjuk(t, .3)) });
  if (t > nk && t < pl) s += terbang(t, nk, 400, 1080, 700, 900, 5);
  return s + (on ? cop(540, 1262, t, pl, 'PALING SENANG!', GREEN, 88, -3) : t > nk - .05 ? cop(540, 1262, t, w(11), 'NAK BAYAR LEBIH', BIRU, 82, -3) : '');
}
function s4(t, w) {                          // contoh: 2,500 lawan 3,000
  const an = w(1), an2 = w(2), by = w(6), tg = w(8), lb = w(10), lm = w(11), dt = w(13), mn = w(16);
  let s = langit();
  if (t < an - .06) return s + cop(540, 760, t, -.02, 'CONTOH!', BIRU, 180, -5) + burst(540, 760, t, .04, YEL, 420, 26) + pasang(t, .78, 'grin', 'grin', tunjuk(t), tunjuk(t, .3), hop(t, 12, 18), hop(t + .1, 12, 18));
  if (t < dt - .06) {
    s += kadHarga(540, 450, pop(t, an - .06, .2) * (1 + .05 * punch(t, an2)), 'Ansuran', 'RM2,500', BIRU, 900, -1) + kadHarga(540, 630, pop(t, by - .06, .2) * (1 + .05 * punch(t, tg)), 'Anda bayar', 'RM3,000', DARAH, 900, 1);
    s += nota500(540, 880, 1.08 * pop(t, lb - .06, .2) * (1 + .1 * punch(t, lm)), Math.sin(t * 5) * 3, '+RM500') + burst(540, 880, t, lm, YEL, 300, 28);
    const on = t > lb;
    return s + pasang(t, .78, 'grin', on ? 'surprised' : 'grin', on ? cheer(t, 14) : tunjuk(t), tunjuk(t, .3), hop(t, 12, on ? 30 : 14), hop(t + .1, 12, 14), 150, 930) + (on ? cop(540, 1262, t, lb, 'LEBIH!', GREEN, 118, -3) : '');
  }
  s += nota500(540 + Math.sin(t * 7) * 90, 790 + Math.cos(t * 9) * 36, 1.2, Math.sin(t * 9) * 12) + soal(t, [[170, 620, 120], [920, 640, 120], [250, 900, 80], [840, 920, 80]]);
  s += pasang(t, .84, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 12, 16), hop(t + .1, 12, 16), 200, 880);
  return s + cop(540, 470, t, dt - .04, 'PERGI MANA?!', DARAH, 104, -4) + burst(540, 470, t, mn, YEL, 420, 24);
}
function s5(t, w) {                          // diam: jadi advance payment, tergantung
  const dm = w(2), bk = w(4), ad = w(8), dt = w(10), tg = w(12), pr = w(13), tk = w(14);
  let s = langit();
  if (t < dt - .06) {
    s += bankS(800, .92) + pegawai({ x: 850, y: 1372 + hop(t, 10, 10), s: .84, flip: true, expr: 'confident', look: [.7, -.3], ...(t > bk ? { front: [90, -80 + Math.sin(t * 11) * 20, -1] } : {}) });
    s += abg({ x: 215, y: 1372, s: .92, expr: 'surprised', look: [.7, -.3], front: [100, 30 + Math.sin(t * 8) * 10, -1] }) + (t > dm - .04 ? pita(215, 1372, .92 * pop(t, dm - .04, .15)) : '') + burst(215, 940, t, dm, DARAH, 130, 18);
    if (t < bk) return s + cop(540, 480, t, dm - .05, 'DIAM JE...', DARAH, 128, -4);
    return s + bual(540, 500, pop(t, bk, .2) * (1 + .1 * punch(t, ad)), t < ad - .04 ? ['Oh, ni...'] : ['ADVANCE', 'PAYMENT!'], 800, 880, UNGU, 108, '#fff', Math.sin(t * 5) * 1.5) + burst(540, 500, t, ad, YEL, 420, 26);
  }
  s += belon(265, 650, 1.02 * pop(t, dt - .06, .22) * (1 + .07 * punch(t, tg)), t);
  s += guni(835, .98 * (1 + .06 * punch(t, tk)), 'PRINSIPAL', '35 TAHUN', RED, '#C9473A') + burst(835, 1130, t, tk, DARAH, 260, 24);
  s += abg({ x: 490, y: 1376 + hop(t, 11, 10), s: .62, flip: true, expr: 'surprised', look: [.7, -.8], ...pegang, tilt: goyang(t) }) + airmata(490, 1376, .62, t, tk);
  return s + (t > tg - .05 ? cop(290, 455, t, tg, 'TERGANTUNG!', UNGU, 56, -3) : '') + (t > tk - .05 ? cop(770, 780, t, tk, 'TAK KURANG!', DARAH, 62, 3) : '');
}
function s6(t, w) {                          // advance payment cover bulan tak bayar, bukan pendekkan
  const bl = w(4), tk = w(7), di = w(10), cv = w(11), tg = w(12), bk = w(13), pd = w(14);
  let s = langit();
  if (t < bk - .06) {
    const on = t > tg - .02, q = easeIO(seg(t, di - .05, tg));
    s += bulan(200, 740, pop(t, bl - .3, .2), 'JAN', true) + bulan(540, 740, pop(t, bl - .2, .2), 'FEB', on, punch(t, on ? tg : tk)) + bulan(880, 740, pop(t, bl - .1, .2), 'MAC', true);
    s += burst(540, 760, t, tk, DARAH, 230, 24) + burst(540, 760, t, tg, GREEN, 230, 26);
    if (t < bl - .2) s += belon(540, 660, 1.1 * (1 - easeIn(seg(t, bl - .4, bl - .2))), t);
    if (!on) s += nota500(lerp(200, 540, q), lerp(1010, 780, q), t < di - .1 ? 0 : .7 * pop(t, di - .1, .18), Math.sin(t * 9) * 8, 'ADVANCE');
    s += pasang(t, .74, on ? 'confident' : 'sad', on ? 'confident' : 'surprised', t > di ? tunjuk(t) : { ...pegang, tilt: goyang(t) }, tunjuk(t, .3), hop(t, 11, 12), hop(t + .1, 11, 12), 200, 880);
    return s + (t > di - .06 ? cop(540, 466, t, cv, 'COVER TUNGGAKAN', JINGGA, 80, -3) : t > tk - .05 ? cop(540, 466, t, tk, 'TAK SEMPAT BAYAR', DARAH, 80, -3) : '');
  }
  s += kalendar(540 + shake(t, bk, 24), 810, 1.32 * (1 + .08 * punch(t, w(15))), '35', 'TAHUN', DARAH, Math.sin(t * 5) * 2) + burst(540, 810, t, bk, DARAH, 420, 28);
  s += pasang(t, .8, 'surprised', 'sad', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 11, 12), hop(t + .1, 11, 12), 140, 940) + airmata(140, 1372, .8, t, bk);
  return s + cop(540, 1262, t, pd - .1, 'BUKAN PENDEKKAN!', DARAH, 78, -3);
}
function s7(t, w) {                          // ayat yang kena cakap
  const ck = w(1), ay = w(2), lb = w(4), un = w(6), pt = w(7), pr = w(8), mt = w(10), bu = w(11), bt = w(12);
  let s = langit();
  if (t < mt - .1) {
    s += bankS(800, .72) + pegawai({ x: 865, y: 1376 + hop(t, 10, t > pr ? 16 : 8), s: .76, flip: true, expr: t > pr ? 'grin' : 'surprised', look: [.7, -.4], ...(t > pr ? cheer(t, 12) : {}) });
    s += abg({ x: 215, y: 1376 + hop(t, 12, 14), s: .78, expr: t > lb ? 'grin' : 'confident', look: [.7, -.4], ...(t > pt ? cheer(t, 13) : tunjuk(t)) });
    if (t < lb - .08) return s + cop(540, 520, t, ck - .05, 'CAKAP AYAT NI!', GREEN, 90, -4) + burst(540, 520, t, ay, YEL, 430, 28);
    const L = [['LEBIHAN NI', lb, INK, 90], ['UNTUK', un, INK, 74], ['POTONG', pt, DARAH, 124], ['PRINSIPAL!', pr, GREEN, 122]];
    s += G(540, 612, .94 * pop(t, lb - .08, .2) * (1 + .05 * punch(t, pt) + .06 * punch(t, pr)), `<path d="M-250,235 L-250,330 L-130,235 Z" fill="#fff" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>` + kotak(890, 500, '#fff', INK, 60, 14) + `<path d="M-240,240 H-142" stroke="#fff" stroke-width="18"/>` + L.map(([x, h, c, z], i) => G(0, [-122, -36, 78, 200][i], pop(t, h - .05, .16), T(0, 0, x, z, c))).join(''), Math.sin(t * 4) * 1.2);
    return s + burst(540, 612, t, pr, YEL, 470, 30) + confetti(t, pr, 36, 540, 700);
  }
  s += surat(540, 800, 1.16 * pop(t, mt - .1, .22) * (1 + .06 * punch(t, bt)), Math.sin(t * 4) * 1.5, hentak(t, bt)) + burst(540, 800, t, bu, YEL, 420, 26) + burst(680, 1030, t, bt, DARAH, 150, 20);
  s += pasang(t, .78, 'grin', 'grin', cheer(t, 13), cheer(t + .1, 13), hop(t, 12, 28), hop(t + .1, 12, 28), 130, 950);
  return s + (t > bu - .06 ? cop(540, 1268, t, bu, 'BUKTI BERTULIS!', BIRU, 80, -3) : '');
}
function s8(t, w) {                          // prinsipal turun, interest turun, tahun pendek
  const p1 = w(1), p2 = w(3), i1 = w(4), i2 = w(7), th = w(8), tr = w(10), pe = w(11);
  let s = langit();
  if (t < th - .06) {
    const a = 1 - .48 * easeIO(seg(t, p1 + .1, p2 + .35)), b = 1 - .48 * easeIO(seg(t, i1 + .1, i2 + .35));
    s += guni(245, a * pop(t + .1, 0, .2), 'PRINSIPAL', '', RED, '#C9473A') + guni(835, b * pop(t, .1, .2), 'INTEREST', '', JINGGA, '#C9722A');
    s += anak(245, 700, pop(t, p1, .2) * 1.15, Math.sin(t * 9) * 18) + anak(835, 700, pop(t, i1, .2) * 1.15, Math.sin(t * 9 + 1) * 18) + burst(245, 1140, t, p2, GREEN, 250, 22) + burst(835, 1140, t, i2, GREEN, 250, 22);
    s += abg({ x: 540, y: 1384 + hop(t, 12, 24), s: .66, expr: 'grin', look: [t < i1 ? -.8 : .8, -.4], ...cheer(t, 13) });
    return s + (t > p2 - .06 && t < i2 - .06 ? cop(540, 460, t, p2, 'MAKIN SIKIT!', GREEN, 104, -4) : t >= i2 - .06 ? cop(540, 460, t, i2, 'DUA-DUA TURUN!', GREEN, 84, 3) : '');
  }
  const n = Math.round(35 - 10 * easeIO(seg(t, th + .1, pe))), on = t > pe - .02;
  s += kalendar(540, 885, 1.2 * (1 + .1 * punch(t, pe)), n, 'TAHUN', on ? GREEN : JINGGA, Math.sin(t * 5) * 2) + burst(540, 830, t, pe, YEL, 420, 28);
  s += pasang(t, .82, 'grin', 'grin', cheer(t, 14), cheer(t + .1, 14), hop(t, 12, 30), hop(t + .1, 12, 30), 140, 940);
  return s + (t > tr - .05 ? cop(540, 440, t, tr, 'TERUS PENDEK!', GREEN, 92, -4) + confetti(t, pe, 40, 540, 780) : '');
}
function s9(t, w) {                          // 35 tahun lawan 25 tahun
  const hu = w(2), t1 = w(5), bo = w(7), t2 = w(12), jm = w(14), sp = w(15), th = w(16);
  let s = langit();
  if (t < jm - .06) {
    s += rumahS(540, 1184, .92);
    s += palang(470, pop(t, .02, .2) * (1 + .05 * punch(t, t1)), easeIO(seg(t, hu, t1)), 35, DARAH, 'Bayar biasa') + palang(704, pop(t, bo - .06, .2) * (1 + .05 * punch(t, t2)), easeIO(seg(t, w(9), t2)), 25, GREEN, 'Lebih RM500') + burst(540, 470, t, t1, DARAH, 460, 22) + burst(540, 704, t, t2, GREEN, 460, 24);
    const on = t > bo;
    return s + pasang(t, .8, on ? 'grin' : 'sad', on ? 'grin' : 'surprised', on ? cheer(t, 13) : { ...pegang, tilt: goyang(t) }, on ? cheer(t + .1, 13) : tunjuk(t), hop(t, 12, on ? 28 : 8), hop(t + .1, 12, on ? 28 : 8), 150, 930);
  }
  s += rumahS(540, 1184, 1.12 * (1 + .05 * punch(t, sp)));
  s += pasang(t, .9, 'grin', 'grin', cheer(t, 14), cheer(t + .1, 14), hop(t, 12, 34), hop(t + .1, 12, 34), 180, 900);
  return s + cop(540, 480, t, jm - .04, 'JIMAT 10 TAHUN!', GREEN, 86, -4) + burst(540, 480, t, sp, YEL, 470, 30) + confetti(t, sp, 80, 540, 720) + cop(540, 1262, t, th - .05, 'DAN ± RM160,000!', DARAH, 78, 2);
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
  [[-1, () => two('ADA LOAN RUMAH?', 'CUBA JAWAB!', BIRU)], [4, () => two('BAYAR LEBIH', 'OKAY ATAU TAK?', BIRU)], [7, () => two('WAJIB TAHU', '1 AYAT NI!', DARAH)], [13, () => two('RM500 SEBULAN', '10 TAHUN...', GREEN)], [18, () => two('TARIKH HABIS', 'TETAP SAMA?!', DARAH)]],
  [[-1, () => two('PENDEKKAN', 'LOAN RUMAH?', BIRU)], [5, () => two('JAWAPANNYA', 'BOLEH!', GREEN)], [6, () => two('TAPI SEMAK DULU', 'JENIS LOAN', DARAH)]],
  [[-1, () => two('LOAN RUMAH', 'ADA 3 JENIS', BIRU)], [10, () => two('NAK BAYAR LEBIH?', 'PILIH FLEXI', GREEN)]],
  [[-1, () => two('TENGOK', 'CONTOH NI', BIRU)], [13, () => two('LEBIHAN RM500', 'KE MANA?', DARAH)]],
  [[-1, () => two('KALAU ANDA', 'DIAM JE...', DARAH)], [8, () => two('BANK KIRA', 'ADVANCE', UNGU)], [13, () => two('PRINSIPAL', 'TAK KURANG!', DARAH)]],
  [[-1, () => two('ADVANCE PAYMENT', 'UNTUK APA?', UNGU)], [10, () => two('DIA CUMA', 'COVER BULAN', JINGGA)], [13, () => two('TAHUN HUTANG', 'TETAP SAMA', DARAH)]],
  [[-1, () => two('INI AYATNYA', 'SAVE TAU!', GREEN)], [9, () => two('JANGAN LUPA', 'MINTA BUKTI', BIRU)]],
  [[-1, () => two('BILA POTONG', 'PRINSIPAL', GREEN)], [8, () => two('TAHUN HUTANG', 'PENDEK!', GREEN)]],
  [[-1, () => two('CONTOH TADI', '35 TAHUN', DARAH)], [7, () => two('HABIS DALAM', '±25 TAHUN', GREEN)], [14, () => two('LEBIH RM500 JE', 'JIMAT 10 TAHUN', GREEN)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, '<b>BAYAR LEBIH</b>'], [2, 'loan rumah'], [4, '<b>OKAY</b> atau <b>TAK?</b>'], [7, 'Kalau <b>TAK TAHU</b>'], [10, '<b>SATU AYAT NI</b>'], [13, 'silap-silap'], [14, 'bayar lebih'], [16, '<b>10 TAHUN</b>'], [18, 'hutang <b>TAK PENDEK</b>'], [21, '<b>SEHARI PUN!</b>']],
  [[0, 'Boleh ke <b>pendekkan</b>'], [3, 'loan rumah?'], [5, '<b>BOLEH!</b>'], [6, 'Tapi kena <b>tahu dulu</b>'], [10, 'loan anda'], [12, '<b>JENIS YANG MANA!</b>']],
  [[0, 'Ada <b>TIGA JENIS!</b>'], [3, '<b>Term loan</b>'], [5, '<b>Semi flexi</b>'], [7, 'dan <b>full flexi!</b>'], [10, 'Nak bayar lebih'], [13, '<b>PALING SENANG</b>'], [15, '<b>semi flexi</b>'], [17, 'dan <b>full flexi!</b>']],
  [[0, '<b>CONTOH!</b>'], [1, 'Ansuran <b>RM2,500</b>'], [6, 'anda bayar <b>RM3,000!</b>'], [10, 'Lebih <b>RM500!</b>'], [13, 'Duit tu'], [15, '<b>PERGI MANA?</b>']],
  [[0, 'Kalau anda <b>DIAM JE</b>'], [4, 'bank boleh kira'], [7, 'sebagai'], [8, '<b>ADVANCE PAYMENT!</b>'], [10, 'Duit tu <b>tergantung</b>'], [13, 'prinsipal'], [14, '<b>TAK KURANG!</b>']],
  [[0, '<b>Advance payment</b> tu'], [3, 'untuk bulan'], [5, 'yang anda'], [7, '<b>tak sempat bayar!</b>'], [10, 'Dia cover'], [12, '<b>TUNGGAKAN</b>'], [13, '<b>BUKAN</b>'], [14, '<b>pendekkan hutang!</b>']],
  [[0, 'Jadi, <b>cakap ayat ni!</b>'], [4, '<b>LEBIHAN NI</b>'], [6, 'untuk <b>POTONG</b>'], [8, '<b>PRINSIPAL!</b>'], [9, 'Dan minta'], [11, '<b>BUKTI BERTULIS!</b>']],
  [[0, 'Bila <b>prinsipal</b>'], [2, '<b>makin sikit</b>'], [4, '<b>interest</b> pun'], [6, '<b>makin sikit!</b>'], [8, 'Tahun hutang'], [10, 'terus <b>PENDEK!</b>']],
  [[0, 'Contoh tadi'], [2, 'hutang <b>35 TAHUN</b>'], [7, 'boleh <b>habis</b> dalam'], [10, '<b>25 TAHUN!</b>'], [14, '<b>JIMAT</b>'], [15, '<b>10 TAHUN!</b>']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const UMUM = 'Maklumat umum sahaja. Semak dengan bank anda.';
const DISC = ['Contoh: loan 35 tahun bermula 2026, bayaran lebih direkod<br>sebagai advance payment. Cara proses ikut bank.', 'Angka contoh sahaja. Semak dengan bank anda.', 'Term loan pun ada yang boleh potong prinsipal,<br>tapi biasanya perlu buat permohonan.', 'Angka contoh sahaja.',
  'Ada bank potong prinsipal secara automatik.<br>Semak surat tawaran anda.', UMUM, 'Ada bank perlukan borang atau notis awal. Duit yang dah<br>potong prinsipal mungkin tak boleh dikeluarkan semula.',
  'Untuk pembiayaan Islamic, istilahnya "untung".', 'Contoh kiraan: kadar tetap 4%, 35 tahun, ansuran RM2,500,<br>bayar RM3,000 setiap bulan dari awal. Jimat ikut loan anda.', UMUM];
const HITS = [[0, 2, 4, 6, 10, 13, 16, 18, 19, 21], [0, 5, 10, 12], [1, 3, 5, 8, 13, 15, 18], [0, 2, 8, 11, 16], [2, 8, 12, 14], [0, 7, 12, 14], [2, 4, 7, 8, 11, 12], [1, 3, 7, 11], [5, 12, 14, 15, 16], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
const WORDS = [23, 15, 20, 17, 16, 16, 13, 12, 17, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
