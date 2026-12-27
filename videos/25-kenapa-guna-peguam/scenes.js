// Kenapa beli rumah kena guna peguam. Watak abg + kak, latar langit dan CTA (s10) sama dengan video 21 hingga 24.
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
const penjual = o => man({ shirt: UNGU, pants: '#3B4252', misai: INK, ...o }).svg;
const peguam = o => woman({ hijab: '#34508A', hijabD: '#24396A', skirt: '#2B3350', kaca: true, ...o }).svg;
const orangLain = o => man({ shirt: '#8A8F9C', pants: '#3B4252', cermin: true, ...o }).svg;
const lari = (t, sp = 18) => ({ front: [110, -40 + Math.sin(t * sp) * 60, -1], back: [-110, -40 - Math.sin(t * sp) * 60, 1] });
const huruf = (txt, max, w) => Math.min(max, w / txt.length / .64);
// Geran rumah: nama pemilik boleh bertukar
const geranN = (x, y, p, rot, nama, col, h = 0, atas = 'NAMA PEMILIK') => G(x, y, p, `<rect x="-256" y="-280" width="540" height="604" rx="22" fill="#000" opacity=".15"/>` + kotak(530, 600, '#FFFBEF', INK, 22, 13) + `<rect x="-243" y="-278" width="486" height="556" rx="12" fill="none" stroke="#C9A24B" stroke-width="6"/><circle cy="-212" r="36" fill="${YEL}" stroke="${INK}" stroke-width="8"/>` + star(0, -212, 25, '#fff') + T(0, -104, 'GERAN RUMAH', 62, INK) + `<path d="M-200,-74 H200" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` + T(0, -6, atas, 46, '#8A8178') +
  G(0, 88, 1 + .22 * h, kotak(450, 132, col, INK, 24, 11) + T(0, 24, nama, huruf(nama, 74, 410), '#fff')) + [196, 232].map((v, i) => `<path d="M-190,${v} H${i ? 60 : 190}" stroke="#D9CFB8" stroke-width="13" stroke-linecap="round"/>`).join(''), rot);
const kereta = (x, y, s, t = 0) => `<g transform="translate(${f(x)},${f(y)}) scale(${s})"><path d="M-250,-60 V-120 Q-246,-160 -200,-164 L-150,-170 L-88,-262 Q-76,-280 -50,-280 H70 Q96,-280 112,-262 L176,-172 L226,-160 Q256,-150 256,-116 V-60 Z" fill="${BIRU}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/><path d="M-112,-172 L-62,-246 H-6 V-172 Z M22,-172 V-246 H72 L126,-172 Z" fill="#D8F0FF" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M8,-160 V-70" stroke="${INK}" stroke-width="7"/><path d="M24,-138 h34 M-104,-138 h34" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><rect x="222" y="-138" width="34" height="32" rx="9" fill="${YEL}" stroke="${INK}" stroke-width="7"/>` +
  [-146, 150].map(k => `<g transform="translate(${k},-54) rotate(${f(t * 700 % 360)})"><circle r="56" fill="${INK}"/><circle r="30" fill="#D9DEE6"/><path d="M-28,0 H28 M0,-28 V28" stroke="${INK}" stroke-width="8"/></g>`).join('') + `</g>`;
// Robot AI; m = 'ok' | 'keliru'
const robot = (x, y, s, m, t = 0) => { const k = m === 'keliru', g = Math.sin(t * 9) * (k ? 9 : 4), a = k ? -70 : Math.sin(t * 11) * 34 - 40;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${s})"><ellipse cy="4" rx="130" ry="16" opacity=".12"/>${[-1, 1].map(q => `<path d="M${q * 48},-70 V-16" stroke="${INK}" stroke-width="46"/><path d="M${q * 48},-74 V-22" stroke="#9AA6B5" stroke-width="28"/><rect x="${q * 48 - 44}" y="-28" width="88" height="34" rx="14" fill="${INK}"/><path d="M${q * 118},-240 L${q * 176},${-220 + (k ? 0 : 20)} L${q * 214},${f(-230 + a)}" stroke="${INK}" stroke-width="38" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${q * 118},-240 L${q * 176},${-220 + (k ? 0 : 20)} L${q * 214},${f(-230 + a)}" stroke="#D5DCE4" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}<rect x="-122" y="-290" width="244" height="230" rx="40" fill="#D5DCE4" stroke="${INK}" stroke-width="12"/><circle cy="-176" r="50" fill="${k ? DARAH : BIRU}" stroke="${INK}" stroke-width="10"/>${T(0, -154, k ? '!' : 'AI', 62, '#fff')}` +
    `<g transform="rotate(${f(g)} 0 -300)"><path d="M0,-530 V-590" stroke="${INK}" stroke-width="13"/><circle cy="-602" r="24" fill="${k ? DARAH : YEL}" stroke="${INK}" stroke-width="10"/><rect x="-158" y="-536" width="316" height="232" rx="58" fill="#EEF2F6" stroke="${INK}" stroke-width="13"/><rect x="-124" y="-502" width="248" height="164" rx="38" fill="#1E2A44" stroke="${INK}" stroke-width="9"/>${k ? T(-54, -392, '×', 100, '#FF7A7A') + T(54, -392, '×', 100, '#FF7A7A') + `<path d="M-34,-366 q17,-18 34,0 t34,0" stroke="#FF7A7A" stroke-width="10" fill="none" stroke-linecap="round"/>` : `<circle cx="-54" cy="-432" r="24" fill="#7FE3FF"/><circle cx="54" cy="-432" r="24" fill="#7FE3FF"/><path d="M-36,-388 Q0,-356 36,-388" stroke="#7FE3FF" stroke-width="12" fill="none" stroke-linecap="round"/>`}</g></g>`; };
// Perjanjian jual beli; r1, r2 = baris muncul, c = cap JELAS
const spa = (x, y, p, rot, r1, r2, c, o = {}) => { const br = (Y, q, txt, col) => G(0, Y, q, `<rect x="-238" y="-56" width="476" height="112" rx="22" fill="#fff" stroke="${INK}" stroke-width="8"/><circle cx="-180" r="36" fill="${col}" stroke="${INK}" stroke-width="7"/><path d="M-197,2 L-184,16 L-162,-14" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="-128" y="-6" font-size="33" font-weight="700" fill="#8A8178" font-family="${FONT}">Tanggungjawab</text><text x="-128" y="37" font-size="48" font-weight="700" fill="${INK}" font-family="${FONT}">${txt}</text>`);
  return G(x, y, p, `<rect x="-266" y="-300" width="556" height="624" rx="22" fill="#000" opacity=".15"/>` + kotak(550, 620, '#FFFDF6', INK, 22, 13) + `<rect x="-275" y="-310" width="550" height="150" rx="22" fill="${o.col || BIRU}" stroke="${INK}" stroke-width="13"/>` + T(0, -243, o.a || 'PERJANJIAN', 62, '#fff') + T(0, -184, o.b || 'JUAL BELI', 56, YEL) +
    (o.kosong ? [-100, -50, 0, 50, 100].map((v, i) => `<path d="M-210,${v} H${i % 2 ? 90 : 210}" stroke="#D9CFB8" stroke-width="16" stroke-linecap="round"/>`).join('') : br(-78, r1, 'PEMBELI', JINGGA) + br(52, r2, 'PENJUAL', UNGU)) +
    `<path d="M-206,226 q24,-60 44,0 q16,34 36,-18 q22,-34 40,14" stroke="${BLUE}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-216,262 H-50" stroke="${INK}" stroke-width="7"/>` + (c > 0 ? G(130, 206, c, `<circle r="96" fill="#fff" fill-opacity=".75" stroke="${GREEN}" stroke-width="13"/><circle r="76" fill="none" stroke="${GREEN}" stroke-width="6"/>${T(0, 17, 'JELAS', 50, GREEN)}`, -14) : ''), rot); };
const mangga = (x, y, p, rot = 0) => G(x, y, p, `<path d="M-84,-60 V-120 Q-84,-206 0,-206 Q84,-206 84,-120 V-60" stroke="${INK}" stroke-width="58" fill="none"/><path d="M-84,-60 V-120 Q-84,-206 0,-206 Q84,-206 84,-120 V-60" stroke="#D5DCE4" stroke-width="32" fill="none"/>` + `<rect x="-215" y="-76" width="430" height="230" rx="38" fill="${YEL}" stroke="${INK}" stroke-width="14"/><rect x="-190" y="-51" width="380" height="180" rx="22" fill="none" stroke="#E8A317" stroke-width="8"/>${T(0, 72, 'KAVEAT', 96, INK)}`, rot);
const ikonP = `<g transform="translate(0,4)"><path d="M0,-74 V62 M-46,68 H46" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M-78,-46 H78" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><circle cy="-74" r="13" fill="${YEL}" stroke="${INK}" stroke-width="7"/>${[-1, 1].map(k => `<path d="M${k * 74},-44 L${k * 74 - 34},16 H${k * 74 + 34} Z" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M${k * 74 - 42},14 H${k * 74 + 42} Q${k * 74 + 32},46 ${k * 74},46 Q${k * 74 - 32},46 ${k * 74 - 42},14 Z" fill="${YEL}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`).join('')}</g>`;
const ikonAI = `<g transform="translate(0,176) scale(.42)"><path d="M0,-530 V-590" stroke="${INK}" stroke-width="17"/><circle cy="-602" r="26" fill="${YEL}" stroke="${INK}" stroke-width="16"/><rect x="-158" y="-536" width="316" height="232" rx="58" fill="#EEF2F6" stroke="${INK}" stroke-width="22"/><rect x="-118" y="-498" width="236" height="156" rx="38" fill="#1E2A44"/><circle cx="-54" cy="-432" r="26" fill="#7FE3FF"/><circle cx="54" cy="-432" r="26" fill="#7FE3FF"/><path d="M-36,-384 Q0,-354 36,-384" stroke="#7FE3FF" stroke-width="15" fill="none" stroke-linecap="round"/></g>`;
const kadP = (x, y, p, ok, rot, k = 0) => G(x, y, p, kotak(430, 260, '#fff', INK, 38, 13) + `<g transform="translate(0,-36) scale(1.05)">${ikonP}</g>` + T(0, 98, 'PEGUAM', 62, INK) , rot) + (k > 0 ? (ok ? betul(x + 178, y - 100, k, 62) : silang(x, y - 36, k, .8)) : '');
const terbang = (t, t0, x0, y0, x1, y1, n = 7) => { let s = ''; for (let i = 0; i < n; i++) { const q = ((t - t0) * 1.35 + i / n) % 1; s += bill(lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(q * Math.PI) * 190, 160, t * 90 + i * 40, t * 8 + i); } return s; };
const besarNo = (t, n, txt, col) => nombor(540, 800, 2.1 * pop(t + .1, 0, .22) * (1 + .05 * Math.sin(t * 14)), n, col) + burst(540, 800, t, .04, YEL, 300, 26) + cop(540, 1230, t, .1, txt, col, Math.min(104, 900 / txt.length / .64), -3);

/* ---------- babak ---------- */
function s1(t, w) {                          // HOOK: kenapa beli rumah perlu guna peguam; kalau tak, geran nama orang lain
  const pg = w(5), kl = w(6), tk = w(7), dt = w(8), by = w(12), rm_ = w(14), ln = w(20);
  let s = langit();
  if (t < dt - .06) {
    const x = t > tk - .02, q = t < kl - .06;
    s += rumahS(540, 1184, 1.02);
    s += G(540, 905, .84 * (1 + .07 * punch(t, pg)), kotak(620, 500, '#fff', INK, 50, 15) + `<svg x="-280" y="-235" width="560" height="380" viewBox="-280 -235 560 380">${peguam({ x: 0, y: 400, s: .84, expr: x ? 'sad' : 'confident', look: [0, 0] })}</svg><rect x="-300" y="140" width="600" height="100" rx="30" fill="#34508A"/>` + T(0, 212, 'PEGUAM', 80, '#fff'), Math.sin(t * 5) * 1.5) + burst(540, 905, t, pg, YEL, 330, 26);
    s += silang(720, 850, t < tk ? 0 : 1 + 1.6 * (1 - easeOut(clamp((t - tk) / .16))), 1.1) + burst(720, 850, t, tk, DARAH, 240, 26);
    s += pasang(t, .74, 'surprised', 'surprised', x ? { ...pegang, tilt: goyang(t) } : tunjuk(t), x ? { ...pegang, tilt: goyang(t + 1) } : tunjuk(t, .2), hop(t, 12, 18), hop(t + .1, 12, 18), 140, 940);
    return s + (q ? cop(540, 420, t, -.2, 'KENAPA BELI RUMAH', INK, 76, -3) + cop(540, 572, t, -.2, 'PERLU GUNA PEGUAM?', DARAH, 74, -3) : cop(540, 470, t, kl - .06, 'KALAU TAK...', DARAH, 118, -4));
  }
  if (t < rm_ - .06) {
    s += rumahS(540, 1184, 1.02 * (1 + .05 * punch(t, by)));
    s += abg({ x: 170, y: 1372 + hop(t, 13, 26), s: .8, expr: 'grin', look: [.8, -.3], ...tunjuk(t) }) + penjual({ x: 905, y: 1372 + hop(t + .1, 13, 26), s: .8, flip: true, expr: 'grin', look: [.8, -.3], ...cheer(t, 15) });
    s += terbang(t, 0, 250, 1080, 830, 1080) + cop(540, 480, t, dt - .06, 'RM300,000', DARAH, 150, -4);
    return s + cop(540, 720, t, by, 'DAH BAYAR!', GREEN, 118, 3);
  }
  const p = dropP(t, rm_ - .06, .18), kena = t > ln - .02, gx = 540 + shake(t, ln, 26);
  s += `<rect x="-200" y="-200" width="1480" height="1800" fill="${DARAH}" opacity="${f((kena ? .26 + .12 * Math.sin(t * 14) : .1) * 100) / 100}"/>`;
  s += `<g transform="translate(0,${f(lerp(-1300, 0, p < 0 ? 0 : p))})">${geranN(gx, 760, 1.16 * (1 + .07 * punch(t, ln)), Math.sin(t * 4) * 1.6, kena ? 'ORANG LAIN' : '? ? ?', kena ? DARAH : '#8A8F9C', punch(t, ln, 1, 5))}</g>` + burst(540, 760, t, rm_ + .12, YEL, 420, 24) + burst(540, 860, t, ln, DARAH, 330, 28);
  s += abg({ x: 145, y: 1372 + shake(t, ln, 28), s: .76, expr: 'surprised', look: [.7, -.7], ...pegang, tilt: goyang(t) }) + airmata(145, 1372, .76, t, ln);
  s += penjual({ x: 935, y: 1372 + hop(t, 12, kena ? 26 : 10), s: .76, flip: true, expr: 'grin', look: [.6, -.5], ...(kena ? cheer(t, 14) : tunjuk(t)) });
  return s + (kena ? cop(540, 1258, t, ln + .1, 'BUKAN NAMA ANDA!', DARAH, 78, -3) : '');
}
function s2(t, w) {                          // kereta lawan rumah, harga sama
  const kr = w(3), h1 = w(4), tp = w(7), rm_ = w(11), h2 = w(12), kn = w(15), pg = w(17), ap = w(18);
  let s = langit();
  if (t < w(2) - .06) return s + soal(t, [[200, 760, 130], [880, 760, 130], [540, 860, 170]]) + cop(540, 500, t, .02, 'PELIK KAN?', DARAH, 126, -4) + pasang(t, .82, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 11, 16), hop(t + .1, 11, 16), 230, 850);
  if (t > ap - .06) return s + kereta(280, 1184, .8) + rumahS(810, 1184, .86) + soal(t, [[160, 760, 120], [930, 700, 120], [540, 860, 190], [360, 720, 80], [720, 740, 80]]) + cop(540, 480, t, ap - .02, 'KENAPA?!', DARAH, 150, -4) + pasang(t, .66, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 12, 20), hop(t + .1, 12, 20), 150, 930);
  s += G(280, 1184, pop(t, w(2) - .06, .2), kereta(0, 0, .86 * (1 + .06 * punch(t, kr)))) + rumahS(800, 1184, .9 * (1 + .06 * punch(t, rm_)), pop(t, w(10) - .06, .2));
  s += tolak(280, 830, .92 * pop(t, h1 - .04, .2) * (1 + .08 * punch(t, w(6))), 'RM300,000', BIRU, -3) + tolak(785, 722, .92 * pop(t, h2 - .04, .2) * (1 + .08 * punch(t, w(14))), 'RM300,000', DARAH, 3);
  s += kadP(280, 540, pop(t, tp - .06, .2), false, -3, t < w(9) ? 0 : 1 + 1.2 * (1 - easeOut(clamp((t - w(9)) / .16)))) + burst(280, 540, t, w(9), YEL, 230, 20);
  s += kadP(785, 528, pop(t, kn - .06, .2), true, 3, pop(t, pg, .2)) + burst(785, 528, t, pg, GREEN, 230, 20);
  s += abg({ x: 120, y: 1372 + hop(t, 12, 20), s: .58, expr: t > kn ? 'surprised' : 'grin', look: [.7, -.6], ...tunjuk(t) }) + kak({ x: 965, y: 1372 + hop(t + .1, 12, 20), s: .58, flip: true, expr: t > kn ? 'surprised' : 'grin', look: [.7, -.6], ...tunjuk(t, .3) });
  return s + (t > w(9) - .05 && t < w(10) - .06 ? cop(540, 1262, t, w(9), 'TAK PAYAH!', GREEN, 100, -3) : t > kn - .05 ? cop(540, 1262, t, pg - .1, 'KENA ADA!', DARAH, 104, 3) : '');
}
function s3(t, w) {                          // satu: kereta senang jual, rumah aset kekal
  const kr = w(1), jl = w(3), rm_ = w(5), ak = w(7), ht = w(9), tg = w(12), th = w(15);
  let s = langit();
  if (t < kr - .06) return s + besarNo(t, '1', 'ASET LAIN!', DARAH);
  if (t < rm_ - .06) {
    const go = easeIn(seg(t, w(4) + .1, rm_));
    s += `<g transform="translate(${f(560 + go * 900)},1230)">${kereta(0, 0, 1.45 * pop(t, kr - .06, .2), go > 0 ? t : 0)}</g>`;
    s += abg({ x: 150, y: 1372 + hop(t, 13, 28), s: .78, expr: 'grin', look: [.8, -.3], ...cheer(t, 14) });
    if (t > jl) s += terbang(t, jl, 900, 760, 230, 980, 7);
    return s + cop(540, 500, t, w(2), 'SENANG JUAL!', GREEN, 108, -4) + burst(560, 1000, t, jl, YEL, 330, 24);
  }
  s += tapak(640, 1210, 1.12 * pop(t + .05, rm_ - .06, .2) * (1 + .05 * punch(t, ak)));
  s += burst(640, 900, t, ak, YEL, 380, 24);
  if (t < ht - .06) s += cop(540, 470, t, ak, 'ASET KEKAL!', DARAH, 112, -4);
  else s += G(540, 500, pop(t, ht - .06, .2) * (1 + .08 * punch(t, th)), kotak(900, 250, '#fff', INK, 40, 14) + `<text x="-400" y="-44" font-size="58" font-weight="700" fill="${INK}" font-family="${FONT}">Hutang sampai</text><text x="400" y="-34" text-anchor="end" font-size="88" font-weight="700" fill="${DARAH}" font-family="${FONT}">${Math.round(35 * easeIO(seg(t, w(11), th)))} TAHUN</text><rect x="-400" y="24" width="800" height="64" rx="32" fill="#E4DED2"/><rect x="-400" y="24" width="${f(64 + 736 * easeIO(seg(t, w(11), th)))}" height="64" rx="32" fill="${DARAH}" stroke="${INK}" stroke-width="7"/>`, -2) + burst(540, 500, t, th, YEL, 440, 24);
  const p = dropP(t, ht - .1, .16);
  s += abg({ x: 165, y: 1372 + (t > ht ? shake(t, ht, 26) : hop(t, 11, 14)), s: .74, expr: t > ht ? 'surprised' : 'confident', look: [.7, -.7], ...(t > ht ? { ...pegang, tilt: goyang(t) } : tunjuk(t)) }) + airmata(165, 1372, .74, t, ht);
  if (p >= 0) s += `<g transform="translate(0,${f(lerp(-1200, 0, p))})">${bigSack(880, 1378, .72 * (1 + .2 * seg(t, tg, th)), ['HUTANG', 'RUMAH'], RED, '#C9473A', 1 - .2 * punch(t, ht, 1, 6), 78)}</g>`;
  return s;
}
function s4(t, w) {                          // dua: perjanjian jual beli
  const pj = w(1), pb = w(5), pn = w(7), jl = w(10), hp = w(11);
  let s = langit();
  if (t < pj - .08) return s + besarNo(t, '2', 'PERJANJIAN!', BIRU);
  s += spa(540, 770, 1.16 * pop(t, pj - .08, .24) * (1 + .05 * punch(t, w(3)) + .05 * punch(t, jl)), Math.sin(t * 4) * 1.5, pop(t, pb - .05, .2), pop(t, pn - .05, .2), t < jl - .02 ? 0 : 1 + 1.4 * (1 - easeOut(clamp((t - jl) / .16)))) + burst(540, 770, t, pj, YEL, 420, 26) + burst(690, 1010, t, jl, GREEN, 150, 18);
  const on = t > jl;
  s += abg({ x: 125, y: 1372 + hop(t, 11, on ? 28 : 12), s: .72 * (1 + .06 * punch(t, pb)), expr: 'grin', look: [.7, -.4], ...(on || (t > pb && t < pn) ? cheer(t, 13) : tunjuk(t)) }) + penjual({ x: 955, y: 1372 + hop(t + .1, 11, on ? 28 : 12), s: .72 * (1 + .06 * punch(t, pn)), flip: true, expr: 'grin', look: [.7, -.4], ...(t > pn ? cheer(t + .1, 13) : tunjuk(t, .3)) });
  return s + (t > hp - .05 ? cop(540, 1268, t, hp, 'HITAM PUTIH!', INK, 104, -2) + confetti(t, hp, 40, 540, 760) : '');
}
function s5(t, w) {                          // AI boleh draf, tapi siapa bela
  const ai = w(4), bo = w(5), tp = w(6), mk = w(9), jn = w(10), sp = w(11), bl = w(13), a2 = w(15);
  let s = langit();
  if (t < tp - .08) {
    s += robot(740, 1372, 1.1 * pop(t + .1, 0, .2) * (1 + .06 * punch(t, ai)), 'ok', t) + spa(330, 846, .82 * pop(t, w(2), .2), -5 + Math.sin(t * 5) * 2, 0, 0, 0, { a: 'DRAF AI', b: 'SIAP 5 SAAT', kosong: true, col: UNGU }) + burst(330, 846, t, w(2), YEL, 300, 20);
    s += abg({ x: 170, y: 1376 + hop(t, 13, 24), s: .66, expr: 'grin', look: [.8, -.6], ...cheer(t, 14) });
    return s + (t > bo - .05 ? cop(540, 440, t, bo, 'BOLEH!', GREEN, 132, -4) : cop(540, 440, t, ai - .1, 'GUNA AI?', UNGU, 118, 3));
  }
  if (t < sp - .06) {
    const r = easeOut(seg(t, mk, mk + .3)), sb = k => `<clipPath id="ky${k}"><path d="M${k ? '20,-420 L-30,-240 L30,-110 L-26,40 L26,190 L-10,420 L520,420 L520,-420' : '20,-420 L-30,-240 L30,-110 L-26,40 L26,190 L-10,420 L-520,420 L-520,-420'} Z"/></clipPath><g transform="translate(${f(540 + (k ? 1 : -1) * r * 120)},${f(740 + r * 24)}) rotate(${f((k ? 1 : -1) * r * 13)})"><g clip-path="url(#ky${k})">${spa(0, 0, 1.08, 0, 1, 1, 0)}</g></g>`;
    s += (r > 0 ? sb(0) + sb(1) : spa(540, 740, 1.08 * pop(t, tp - .08, .2), Math.sin(t * 5) * 2, 1, 1, 0)) + burst(540, 740, t, mk, DARAH, 380, 28);
    s += abg({ x: 140, y: 1372 + shake(t, mk, 28), s: .74, expr: 'surprised', look: [.8, -.5], ...pegang, tilt: goyang(t) }) + airmata(140, 1372, .74, t, mk) + penjual({ x: 940, y: 1372 + hop(t, 13, 24), s: .74, flip: true, expr: 'grin', look: [.6, -.4], ...lari(t, 14) });
    return s + (t > mk - .05 ? cop(540, 1262, t, mk, 'MUNGKIR JANJI!', DARAH, 92, -3) : '');
  }
  const k = t > a2 - .1;
  s += soal(t, [[180, 720, 110], [540, 790, 150], [960, 800, 90]]) + robot(740, 1372, 1.05 * (1 + .08 * punch(t, a2)), k ? 'keliru' : 'ok', t) + burst(740, 960, t, a2, DARAH, 260, 24);
  s += abg({ x: 270, y: 1372 + hop(t, 11, 10), s: .92, expr: 'sad', look: [.8, -.2], front: [110, -20 + Math.sin(t * 10) * 16, -1], back: [-36, -96, -1], tilt: goyang(t) }) + airmata(270, 1372, .92, t, 0);
  return s + (t < a2 - .06 ? cop(540, 480, t, sp + .05, 'SIAPA BELA ANDA?', DARAH, 82, -3) : cop(540, 480, t, a2 - .04, 'AI PUN PENING!', UNGU, 90, 3));
}
function s6(t, w) {                          // tiga: proses subsale
  const rm_ = w(1), pj = w(5), a = w(6), b = w(9), c = w(12), pt = w(15);
  let s = langit();
  if (t < rm_ - .06) return s + besarNo(t, '3', 'PROSES!', GREEN);
  if (t < a - .1) {
    const q = easeIO(seg(t, w(3) - .1, pj + .35));
    s += rumahS(220, 1184, .74) + cop(540, 460, t, w(2) - .04, 'RUMAH SUBSALE', BIRU, 92, -3);
    s += `<clipPath id="jln"><rect x="-10" y="560" width="${f(10 + 1090 * q)}" height="640"/></clipPath><g clip-path="url(#jln)"><path d="M330,1120 C520,1120 520,960 380,900 S330,690 560,700 S900,820 800,920 S640,1120 930,1110" stroke="${INK}" stroke-width="74" fill="none" stroke-linecap="round"/><path d="M330,1120 C520,1120 520,960 380,900 S330,690 560,700 S900,820 800,920 S640,1120 930,1110" stroke="#8A8F9C" stroke-width="50" fill="none" stroke-linecap="round"/><path d="M330,1120 C520,1120 520,960 380,900 S330,690 560,700 S900,820 800,920 S640,1120 930,1110" stroke="${YEL}" stroke-width="8" fill="none" stroke-dasharray="34 26"/></g>`;
    s += pasang(t, .64, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 11, 14), hop(t + .1, 11, 14), 140, 940);
    return s + (t > pj - .06 ? cop(540, 1262, t, pj, 'PANJANGGG!', DARAH, 112, -3) : '');
  }
  const L = (y, h, n, txt, ik, col) => { const p = pop(t, h - .06, .2) * (1 + .05 * punch(t, h)); return G(540, y, p, kotak(900, 148, '#fff', INK, 34, 12) + `<circle cx="-368" r="48" fill="${col}" stroke="${INK}" stroke-width="9"/>` + T(-368, 23, n, 66, '#fff') + `<text x="-298" y="23" font-size="${f(huruf(txt, 68, 660))}" font-weight="700" fill="${INK}" font-family="${FONT}">${txt}</text><g transform="translate(368,0) scale(.62)">${ik}</g>`) + burst(540, y, t, h, YEL, 430, 20); };
  s += `<g transform="translate(540,1184) scale(${f(.8 * pop(t, t < pt - .08 ? a - .06 : pt - .08, .2) * 100) / 100})">${t < pt - .08 ? bank : pejabat(0, 0, 1)}</g>`;
  s += L(440, a, '1', 'Lepas gadaian bank', ikonB.bank, DARAH) + L(602, b, '2', 'Minta kebenaran', `<rect x="-58" y="-76" width="116" height="150" rx="12" fill="#FFFDF6" stroke="${INK}" stroke-width="12"/><path d="M-34,-40 H34 M-34,-14 H34" stroke="#C9C1B4" stroke-width="12" stroke-linecap="round"/><circle cx="24" cy="40" r="40" fill="${GREEN}" stroke="${INK}" stroke-width="10"/><path d="M6,40 l13,15 l24,-28" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, JINGGA) + L(764, c, '3', 'Tukar nama', `<g transform="scale(.27)">${geranN(0, 0, 1, 0, 'ANDA', GREEN)}</g>`, GREEN);
  s += `<g transform="translate(${f(170 + Math.sin(t * 3) * 14)},${f(1372 + hop(t, 16, 26))})">${peguam({ x: 0, y: 0, s: .72, expr: 'confident', look: [.8, -.6], ...(t > c ? cheer(t, 13) : lari(t, 15)) })}</g>` + kak({ x: 935, y: 1372 + hop(t + .1, 11, t > pt ? 28 : 12), s: .64, flip: true, expr: 'grin', look: [.7, -.6], ...(t > pt ? cheer(t, 13) : tunjuk(t)) });
  return s + (t > a ? cop(560, 1275, t, a + .3, 'PEGUAM URUS!', GREEN, 84, -2) : '');
}
function s7(t, w) {                          // kaveat
  const rt = w(2), pg = w(5), mk = w(7), kv = w(8), sp = w(9), tk = w(12), tn = w(14), ol = w(17);
  let s = langit();
  if (t < pg - .08) return s + soal(t, [[200, 700, 120], [880, 700, 120], [540, 830, 170], [360, 960, 70], [730, 960, 70]]) + cop(540, 460, t, rt - .1, 'RAMAI TAK TAHU!', DARAH, 90, -3) + pasang(t, .82, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 11, 14), hop(t + .1, 11, 14), 230, 850);
  const p = dropP(t, kv - .16, .17), kena = p >= 1;
  s += geranN(540 + shake(t, kv, 18), 690, 1.08 * pop(t, pg - .08, .22) * (1 + .05 * punch(t, tk)), Math.sin(t * 4) * 1.4, 'ANDA BELI', GREEN, 0, 'RUMAH YANG');
  if (p >= 0) s += `<g transform="translate(0,${f(lerp(-1300, 0, p))})">${mangga(540 + shake(t, tk, 20) + shake(t, ol, 20), 1070, .96 * (1 + .1 * punch(t, tk) + .1 * punch(t, ol)), -3)}</g>` + burst(540, 1060, t, kv, YEL, 320, 28) + burst(540, 1060, t, tk, DARAH, 320, 24);
  s += peguam({ x: 145, y: 1372 + hop(t, 11, kena ? 24 : 10), s: .76, expr: 'confident', look: [.8, -.4], ...(kena ? cheer(t, 13) : tunjuk(t)) });
  if (t > sp - .1) { const q = easeOut(seg(t, sp - .1, sp + .4)), tol = t > tk ? 1 : 0; s += orangLain({ x: lerp(1300, 935, q) + tol * 26 * (1 - punch(t, tk)), y: 1372 + shake(t, tk, 26), s: .74, flip: true, expr: tol ? 'sad' : 'grin', look: [.7, -.4], ...(tol ? { ...pegang, tilt: goyang(t) } : { front: [130, -30 + Math.sin(t * 16) * 26, -1] }) }) + label(890, 895, pop(t, sp + .2, .2), 'ORANG LAIN', '#5C6170', 32) + silang(935, 1110, pop(t, ol, .18), .9); }
  return s + (t > tk - .05 ? cop(540, 1285, t, tn - .1, 'TAK BOLEH TUKAR!', DARAH, 78, -2) : '');
}
function s8(t, w) {                          // yuran peguam: bukan kertas sahaja, urus sampai dapat kunci (tiada harga)
  const bk = w(2), je = w(6), dia = w(7), aw = w(10), sl = w(14), du = w(15), sp = w(15), kn = w(18);
  let s = langit();
  if (t < dia - .06) {
    s += spa(540, 800, 1.02 * pop(t + .1, 0, .2) * (1 + .06 * punch(t, w(5))), Math.sin(t * 4) * 1.5, 0, 0, 0, { kosong: true });
    s += peguam({ x: 150, y: 1372 + hop(t, 11, 16), s: .76, expr: 'confident', look: [.8, -.5], ...tunjuk(t) }) + abg({ x: 930, y: 1372 + hop(t + .1, 11, 16), s: .76, flip: true, expr: 'surprised', look: [.7, -.5], ...tunjuk(t, .3) });
    return s + (t < bk - .05 ? '' : cop(540, 1262, t, je - .1, 'BUKAN NI JE!', DARAH, 100, -3));
  }
  if (t < du - .06) {
    s += rumahS(540, 1184, .78);
    s += baris(540, 450, 1.02 * pop(t, dia - .06, .2), 'Siapkan perjanjian', true, INK) + baris(540, 594, 1.02 * pop(t, aw - .06, .2), 'Urusan bank', true, INK) + baris(540, 738, 1.02 * pop(t, sl - .06, .2), 'Tukar nama', true, GREEN);
    s += [[450, dia], [594, aw], [738, sl]].map(([y, h]) => burst(540, y, t, h, YEL, 430, 20)).join('');
    s += peguam({ x: 165 + Math.sin(t * 3) * 12, y: 1372 + hop(t, 14, 24), s: .76, expr: 'confident', look: [.8, -.6], ...lari(t, 14) }) + abg({ x: 915, y: 1372 + hop(t + .1, 11, 20), s: .76, flip: true, expr: 'grin', look: [.7, -.6], ...(t > sl ? cheer(t, 13) : tunjuk(t, .3)) });
    return s + (t > aw - .05 ? cop(540, 1268, t, aw, 'DIA URUS!', BIRU, 104, -3) : '');
  }
  const on = t > kn - .06;
  s += rumahS(540, 1184, 1.18 * (1 + .05 * punch(t, kn)));
  s += peguam({ x: 180, y: 1372 + hop(t, 11, on ? 30 : 14), s: .84, expr: 'grin', look: [.8, -.4], ...(on ? cheer(t, 13) : { front: [150, -50 + Math.sin(t * 9) * 12, -1] }) });
  s += abg({ x: 760, y: 1372 + hop(t + .1, 11, on ? 34 : 12), s: .84, flip: true, expr: 'grin', look: [.7, -.4], ...(on ? cheer(t + .1, 13) : tunjuk(t)) }) + kak({ x: 950, y: 1372 + hop(t + .2, 11, on ? 34 : 12), s: .78, flip: true, expr: 'grin', look: [.7, -.4], ...(on ? cheer(t + .2, 13) : tunjuk(t, .3)) });
  const q = easeIO(seg(t, sp - .1, kn));
  s += kunci(lerp(330, 540, q), lerp(1000, 700, q) - Math.sin(q * Math.PI) * 80, lerp(1.3, 2.9, q) * pop(t, du, .2), Math.sin(t * 8) * 8 - 12) + burst(540, 700, t, kn, YEL, 300, 28);
  return s + (on ? cop(540, 470, t, kn - .04, 'DAPAT KUNCI!', GREEN, 118, -4) + confetti(t, kn, 70, 540, 720) : cop(540, 470, t, du - .02, 'DIA URUS!', BIRU, 128, 3));
}
function s9(t, w) {                          // soalan komen
  const bl = w(2), us = w(5), pr = w(7), ai = w(10), km = w(11), pul = h => 1 + .12 * punch(t, h, 1, 6) + .025 * Math.sin(t * 10 + h);
  let s = langit();
  if (t < us - .3) return s + rumahS(540, 1184, 1.2 * (1 + .05 * punch(t, bl))) + cop(540, 480, t, .05, 'KALAU ANDA?', BIRU, 116, -3) + pasang(t, .78, 'grin', 'grin', tunjuk(t), tunjuk(t, .2), hop(t, 12, 20), hop(t + .1, 12, 20), 165, 915);
  s += pilihan(290, 625, pop(t, us - .28, .2) * pul(us), '1', 'PEGUAM', ikonP, GREEN, -4, 86) + pilihan(790, 625, pop(t, pr - .06, .2) * pul(ai), '2', 'BUAT GUNA AI', ikonAI, UNGU, 4, 56) + burst(290, 570, t, us, YEL, 280, 20) + burst(790, 570, t, pr, YEL, 280, 20);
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
  [[-1, () => two('RAMAI TAK TAHU', 'KENAPA?', BIRU)], [6, () => two('BELI RUMAH', 'TANPA PEGUAM', DARAH)], [8, () => two('RUMAH DAH BAYAR', 'RM300,000!', DARAH)], [14, () => two('TAPI GERAN...', 'NAMA SIAPA?!', DARAH)]],
  [[-1, () => two('HARGA SAMA', 'RM300,000', BIRU)], [7, () => two('KERETA', 'TAK PAYAH', GREEN)], [10, () => two('RUMAH', 'KENA ADA!', DARAH)], [18, () => two('ADA 3 SEBAB', 'KENAPA?', BIRU)]],
  [[-1, () => two('SEBAB 1', 'ASET KEKAL', DARAH)]],
  [[-1, () => two('SEBAB 2', 'PERJANJIAN', BIRU)]],
  [[-1, () => two('BUAT SENDIRI', 'GUNA AI?', UNGU)], [6, () => two('BILA PENJUAL', 'MUNGKIR...', DARAH)], [11, () => two('KENA TIPU?', 'SIAPA BELA?', DARAH)]],
  [[-1, () => two('SEBAB 3', 'PROSES PANJANG', GREEN)]],
  [[-1, () => two('INI PALING', 'TAK TAHU!', DARAH)], [5, () => two('PEGUAM BOLEH', 'MASUK KAVEAT', GREEN)]],
  [[-1, () => two('YURAN PEGUAM', 'UNTUK APA?', BIRU)], [7, () => two('DIA URUS', 'SAMPAI KUNCI', GREEN)]],
  [[-1, () => two('BELI RUMAH', 'CARA ANDA?', BIRU)], [5, () => two('PILIH SATU', '1 KE 2?', INK)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, 'Kenapa <b>beli rumah</b>'], [3, 'perlu guna'], [5, '<b>PEGUAM?</b>'], [6, 'Kalau <b>TAK,</b>'], [8, '<b>RM300 RIBU</b>'], [11, '<b>dah bayar</b> pun'], [14, 'rumah boleh jadi'], [17, 'masih nama'], [19, '<b>ORANG LAIN!</b>']],
  [[0, '<b>PELIK KAN?</b>'], [2, 'Beli <b>kereta RM300K</b>'], [7, '<b>tak payah</b> peguam!'], [10, 'Beli <b>rumah RM300K</b>'], [15, '<b>KENA ADA</b> peguam!'], [18, '<b>KENAPA?</b>']],
  [[0, '<b>SATU!</b>'], [1, '<b>Kereta</b>'], [2, '<b>senang</b> jual balik!'], [5, '<b>Rumah</b> pula'], [7, '<b>ASET KEKAL</b>'], [9, 'hutang boleh sampai'], [12, '<b>35 TAHUN!</b>']],
  [[0, '<b>DUA!</b>'], [1, '<b>Perjanjian jual beli!</b>'], [4, 'Tanggungjawab'], [5, '<b>PEMBELI</b>'], [6, 'tanggungjawab'], [7, '<b>PENJUAL</b>'], [8, 'semua kena <b>jelas</b>'], [11, '<b>HITAM PUTIH!</b>']],
  [[0, 'Nak buat sendiri'], [3, 'guna <b>AI?</b>'], [5, '<b>BOLEH!</b>'], [6, 'Tapi bila penjual'], [9, '<b>MUNGKIR JANJI</b>'], [11, 'siapa nak <b>bela anda?</b>'], [15, '<b>AI?</b>']],
  [[0, '<b>TIGA!</b>'], [1, '<b>Rumah subsale</b>'], [3, 'proses dia <b>PANJANG!</b>'], [6, '<b>Lepas gadaian</b> bank'], [9, '<b>minta kebenaran</b>'], [11, 'baru <b>tukar nama</b>'], [14, 'dekat <b>pejabat tanah!</b>']],
  [[0, 'Ni <b>paling ramai</b>'], [3, '<b>TAK TAHU!</b>'], [5, 'Peguam boleh masuk'], [8, '<b>KAVEAT!</b>'], [9, 'supaya rumah tu'], [12, '<b>tak boleh</b> tukar nama'], [16, 'ke <b>ORANG LAIN!</b>']],
  [[0, '<b>Yuran peguam</b>'], [2, 'bukan untuk siapkan'], [5, '<b>perjanjian</b> je!'], [7, 'Dia <b>urus</b>'], [9, '<b>DARI AWAL</b>'], [11, 'sampai tukar nama'], [14, '<b>SELESAI</b>'], [15, 'dan anda'], [17, '<b>DAPAT KUNCI!</b>']],
  [[0, '<b>Kalau anda</b>'], [2, 'beli rumah'], [4, 'guna <b>PEGUAM</b>'], [6, 'ke buat sendiri'], [9, 'guna <b>AI?</b>'], [11, '<b>KOMEN</b> sekarang!']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const UMUM = 'Maklumat umum sahaja. Rujuk peguam anda.';
const DISC = ['Gambaran risiko sahaja. Selagi pindah milik belum didaftar,<br>nama di geran masih nama pemilik asal.', UMUM, 'Tempoh pinjaman maksimum ikut bank dan umur.', UMUM, 'AI boleh bantu draf, tapi tak boleh mewakili anda di mahkamah.',
  'Ringkasan. Kebenaran pindah milik ikut jenis geran,<br>gadaian ikut status loan penjual.', 'Kaveat persendirian, untuk rumah yang ada geran sendiri.<br>Tertakluk kelulusan pejabat tanah.',
  'Skop kerja ikut lantikan. Tanya peguam anda apa yang termasuk.', UMUM, UMUM];
const HITS = [[0, 5, 7, 12, 20], [0, 4, 9, 12, 17, 18], [0, 2, 7, 9, 15], [0, 1, 5, 7, 10, 11], [2, 5, 9, 13, 15], [0, 2, 5, 6, 9, 12, 15], [2, 5, 8, 12, 17], [1, 6, 10, 14, 18], [1, 5, 7, 11], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
const WORDS = [21, 19, 16, 13, 16, 17, 19, 19, 13, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
