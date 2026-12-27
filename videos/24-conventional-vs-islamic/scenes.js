// Conventional loan lawan Islamic financing. Watak abg + kak, latar langit dan CTA (s10) sama dengan video 21 hingga 23.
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

/* ---------- babak ---------- */
// Dua papan nama: q = 0 besar di atas, 1 kecil di depan rumah
const duaNama = (q, pL, pR) => papan(lerp(280, 335, q), lerp(660, 1126, q), lerp(1, .72, q) * pL, 'CONVENTIONAL', DARAH, 50, lerp(-4, -2, q)) + papan(lerp(800, 765, q), lerp(660, 1126, q), lerp(1, .72, q) * pR, 'ISLAMIC', GREEN, 74, lerp(4, 2, q));
function s1(t, w) {                          // HOOK: islamic vs conventional, rumah sama, bila kadar naik bil lain
  const cv = w(2), rm = w(3), hg = w(5), tp = w(7), kd = w(9), nk = w(10), by = w(12), rt = w(14), sb = w(17);
  let s = langit();
  if (t > tp - .06) s += `<rect x="-200" y="-200" width="740" height="1384" fill="${DARAH}" opacity="${f((.2 + .13 * Math.sin(t * 14)) * 100) / 100}"/>`;
  const p = dropP(t, rt - .18, .18), kena = p >= 1, h = punch(t, rt, 1, 5), xA = 285 + shake(t, rt, 26), q = easeIO(seg(t, rm - .14, rm + .16));
  s += `<g transform="translate(${f(xA)},1184) scale(${f((1 + .12 * h) * 100) / 100},${f((kena ? .88 - .16 * h : 1 + .06 * punch(t, rm)) * 100) / 100})">${house(0, 0, .86, '#E8503E')}</g>` + rumahS(795, 1184, .86 * (1 + .06 * punch(t, rm)));
  const nama = duaNama(q, 1 + .16 * punch(t, cv) + .1 * punch(t, w(11)), 1 + .16 * punch(t, .02));
  if (t < rm - .06) return s + nama + vs(540, 492, 1.02 + .2 * punch(t, w(1)), t) + burst(540, 492, t, w(1), YEL, 200, 24) + burst(280, 660, t, cv, DARAH, 250, 20) + pasang(t, .66, 'confident', 'confident', tunjuk(t), tunjuk(t, .2), hop(t, 13, 24), hop(t + .12, 13, 24), 140, 940);
  s += samaBeza(540, 985, pop(t, rm - .05, .2) * (1 + .3 * punch(t, w(4)) + .3 * punch(t, w(6)) + .4 * punch(t, by)), t > by);
  if (t < tp - .06) {
    s += t < hg - .06 ? cop(540, 480, t, rm, 'RUMAH SAMA!', GREEN, 122, -4) : cop(540, 480, t, hg, 'HARGA SAMA!', GREEN, 122, 3);
    s += tolak(285, 690, .92 * pop(t, hg, .2), 'RM300,000', BIRU, -3) + tolak(795, 690, .92 * pop(t, hg + .08, .2), 'RM300,000', BIRU, 3);
    return s + nama + pasang(t, .62, 'grin', 'grin', cheer(t, 14), cheer(t + .1, 14), hop(t, 13, 30), hop(t + .12, 13, 30), 130, 950);
  }
  if (t < by - .06) {
    for (const [x, d] of [[285, 0], [795, .3]]) s += `<g transform="translate(${x},${f(690 - ((t * 1.7 + d) % 1) * 50)}) rotate(180)">${anak(0, 0, .85 * pop(t, kd - .05, .2)).replace(GREEN, YEL)}</g>`;
    s += cop(540, 445, t, kd, 'KADAR NAIK!', DARAH, 122, -4) + burst(540, 445, t, nk, YEL, 460, 24);
    return s + pasang(t, .62, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, shake(t, nk, 18), shake(t, nk, 18), 130, 950) + nama;
  }
  s += G(795, 660, pop(t, by - .05, .2), kotak(400, 170, '#fff', INK, 32, 12) + T(0, 10, count(t, by, .5, 2579), 92, GREEN) + T(0, 62, 'SEBULAN', 42, INK), 3);
  if (p >= 0) s += `<g transform="translate(0,${f(lerp(-1100, 0, p))})">${bigSack(xA, 842 + 44 * h, .78, ['RM3,046', 'SEBULAN'], RED, '#C9473A', 1 - .2 * h, 82)}</g>` + burst(285, 760, t, rt, YEL, 300, 26);
  s += abg({ x: 130, y: 1372 + shake(t, rt, 26), s: .62, expr: 'surprised', look: [.5, -.8], ...pegang, tilt: goyang(t) }) + airmata(130, 1372, .62, t, rt) + kak({ x: 950, y: 1372 + hop(t, 10, 14), s: .62, flip: true, expr: 'grin', look: [.7, -.4], ...tunjuk(t) }) + nama;
  return s + (kena ? G(540, 428, 1 + .08 * punch(t, sb), cop(0, 0, t, rt, '+RM467 SEBULAN', DARAH, 90, -3)) : '');
}
function s2(t, w) {                          // conventional tanpa brek, islamic ada brek
  const cv = w(2), br = w(6), is = w(7), ad = w(9), ap = w(10);
  let s = langit();
  if (t < ap - .08) {
    const isl = t > is - .08, y = x => 560 + (x + 200) * 680 / 1480, m = isl ? is : 0, hx = isl ? lerp(300, 600, easeOut(seg(t, is - .08, is + .3))) : 470 + 190 * seg(t, 0, is) + Math.sin(t * 9) * 12;
    s += `<path d="M-200,560 L1280,1240 V1600 H-200 Z" fill="#8A8F9C" stroke="${INK}" stroke-width="13"/><path d="M-200,650 L1280,1330" stroke="${YEL}" stroke-width="16" stroke-dasharray="90 60" stroke-dashoffset="${f(isl ? 0 : t * 900)}"/>`;
    if (!isl) for (let i = 0; i < 5; i++) { const q = (t * 2.6 + i * .2) % 1; s += `<circle cx="${f(hx - 190 - q * 260)}" cy="${f(y(hx - 190 - q * 260) - 40 - q * 60)}" r="${f(22 + q * 44)}" fill="#fff" stroke="${INK}" stroke-width="6" opacity="${f((1 - q) * 10) / 10}"/>`; }
    s += `<g transform="translate(${f(hx)},${f(y(hx))}) rotate(24.7)">${isl ? rumahRoda(.8, 0) : rumahRoda(.8, t)}</g>`;
    if (isl) s += `<g transform="translate(850,${f(y(850))}) rotate(24.7) scale(${f(pop(t, is - .08, .2) * 100) / 100})"><rect x="-42" y="-250" width="84" height="262" rx="16" fill="${YEL}" stroke="${INK}" stroke-width="13"/>${[-210, -130, -50].map(k => `<path d="M-36,${k + 28} L36,${k - 14} v36 L-36,${k + 64} Z" fill="${INK}"/>`).join('')}</g>` + burst(800, 800, t, is + .24, YEL, 170, 20);
    const wx = hx - 350, wt = isl ? kak({ x: 0, y: hop(t, 12, 26), s: .6, expr: 'grin', look: [.9, .2], ...cheer(t, 13) }) : abg({ x: 0, y: hop(t, 16, 26), s: .6, expr: 'surprised', look: [.9, .2], front: [150, -40 + Math.sin(t * 18) * 30, -1], back: [130, -90 - Math.sin(t * 18) * 30, 1] });
    s += `<g transform="translate(${f(isl ? 200 : wx)},${f(y(isl ? 200 : wx) + 4)}) rotate(10)">${wt}</g>`;
    if (isl) return s + papan(700, 440, pop(t, is - .05, .2), 'ISLAMIC', GREEN, 84, 3) + (t > ad - .1 ? cop(420, 1230, t, ad - .1, 'ADA BREK!', GREEN, 108, -4) : '');
    return s + (t < cv - .05 ? cop(420, 1230, t, .02, 'KENAPA?!', BIRU, 126, -4) : papan(700, 440, pop(t, cv - .05, .2), 'CONVENTIONAL', DARAH, 64, 3) + (t > br - .05 ? cop(475, 1240, t, br, 'TIADA BREK!', DARAH, 98, -4) : ''));
  }
  const v = pop(t + .1, ap - .08, .2);
  s += pilihan(285, 640, v, '', 'CONVENTIONAL', ikonB.bank, DARAH, -4, 48) + pilihan(795, 640, v, '', 'ISLAMIC', ikonAkad, GREEN, 4, 82);
  s += vs(540, 640, .92 * v, t) + pasang(t, .74, 'confident', 'confident', tunjuk(t), tunjuk(t, .2), hop(t, 11, 18), hop(t + .1, 11, 18), 190, 890);
  return s + cop(540, 1262, t, ap, 'APA BEZA?', BIRU, 104, -3) + burst(540, 640, t, ap, YEL, 460, 24);
}
function s3(t, w) {                          // conventional: pinjam duit, interest atas baki hutang
  const bk = w(1), pj = w(3), dt = w(4), kn = w(7), it = w(8), bh = w(10), ht = w(11);
  let s = langit() + `<g transform="translate(290,1184) scale(${f(.92 * pop(t + .3, 0, .2) * (1 + .06 * punch(t, bk)) * 100) / 100})">${bank}</g>`;
  s += kadHarga(540, 455, pop(t, pj - .05, .2) * (1 + .06 * punch(t, dt)), 'Bank pinjamkan', 'RM300K', BIRU, 900) + burst(540, 455, t, pj, YEL, 440, 20);
  s += kadHarga(540, 635, pop(t, it - .05, .2) * (1 + .07 * punch(t, ht)), '+ Interest', 'ATAS BAKI', DARAH, 900) + burst(540, 635, t, it, DARAH, 440, 20);
  if (t > pj && t < kn + .1) for (let i = 0; i < 6; i++) { const q = ((t - pj) * 1.3 + i / 6) % 1; s += bill(lerp(330, 800, q), 900 - Math.sin(q * Math.PI) * 130, 150, t * 90 + i * 40, t * 8 + i); }
  const p = dropP(t, bh - .16, .16), h = punch(t, bh, 1, 6);
  const takut = t > kn;
  s += abg({ x: 880, y: 1372 + (takut ? shake(t, bh, 24) : hop(t, 12, 24)), s: .76, flip: true, expr: takut ? 'surprised' : 'grin', look: [.6, -.4], ...(takut ? { ...pegang, tilt: goyang(t) } : cheer(t, 13)) }) + airmata(880, 1372, .76, t, bh);
  if (p >= 0) s += `<g transform="translate(0,${f(lerp(-1100, 0, p))})">${bigSack(560, 1370, .82 * (1 + .12 * seg(t, ht, ht + .5)), ['BAKI', 'HUTANG'], RED, '#C9473A', 1 - .2 * h, 88)}</g>` + burst(560, 1200, t, bh, YEL, 260, 22);
  return s;
}
function s4(t, w) {                          // islamic: akad jual beli, harga dan untung jelas
  const gn = w(2), ak = w(3), hj = w(6), ub = w(9), jl = w(12), aw = w(14);
  let s = langit();
  s += akad(540, 800, 1.1 * pop(t, ak - .1, .24) * (1 + .05 * punch(t, w(5)) + .05 * punch(t, jl)), Math.sin(t * 4) * 1.5, pop(t, hj - .05, .2), pop(t, ub - .05, .2), t < jl - .02 ? 0 : 1 + 1.4 * (1 - easeOut(clamp((t - jl) / .16)))) + burst(540, 800, t, ak, YEL, 400, 26) + burst(690, 1020, t, jl, GREEN, 150, 18);
  if (t < ak - .1) s += cop(540, 640, t, .02, 'ISLAMIC', GREEN, 170, -4);
  const on = t > jl;
  s += pegawai({ x: 135, y: 1372 + hop(t, 10, 14), s: .7, expr: 'grin', look: [.7, -.4], shirt: '#2E8B7A', pants: '#2F3A52', hat: 'songkok', ...tunjuk(t) }) + kak({ x: 945, y: 1372 + hop(t + .1, 11, on ? 30 : 12), s: .7, flip: true, expr: 'grin', look: [.7, -.4], ...(on ? cheer(t, 13) : tunjuk(t, .3)) });
  return s + (t > aw ? cop(540, 1262, t, aw, 'JELAS DARI AWAL!', GREEN, 80, -2) + confetti(t, aw, 46, 540, 760) : '');
}
function s5(t, w) {                          // elak riba, gharar, maisir
  const el = w(1), hs = [w(5), w(6), w(8)];
  let s = langit() + cop(540, 440, t, el, 'ELAK 3 BENDA NI!', DARAH, 84, -3);
  [['RIBA', ikonS.riba, 'faedah'], ['GHARAR', ikonS.gharar, 'tak pasti'], ['MAISIR', ikonS.maisir, 'judi']].forEach(([n, ik, sub], i) => {
    const h = hs[i], x = 215 + i * 325, y = 670;
    s += kadIkon(x, y, 1.02 * pop(t, .25 + i * .18, .2) * (1 + .12 * punch(t, h)), t > h - .05 ? n : '???', t > h - .05 ? ik : T(0, 40, '?', 130, '#C9C1B4'), (i - 1) * 3) + label(x, y + 200, pop(t, h, .2), sub, INK, 42) + burst(x, y, t, h, YEL, 180, 18) + silang(x, y - 38, t < h + .2 ? 0 : pop(t, h + .2, .16), .74);
  });
  const on = t > hs[2] + .2;
  return s + pasang(t, .62, on ? 'grin' : 'confident', on ? 'grin' : 'confident', on ? cheer(t, 13) : tunjuk(t), on ? cheer(t + .1, 13) : tunjuk(t, .2), hop(t, 11, on ? 28 : 14), hop(t + .1, 11, on ? 28 : 14), 250, 830) + confetti(t, hs[2] + .2, 46, 540, 800);
}
function s6(t, w) {                          // OPR naik, dua-dua boleh naik
  const rm2 = w(3), bl = w(6), op = w(7), nk = w(8), dd = w(9), n2 = w(12);
  let s = langit();
  if (t < bl - .06) return s + soal(t, [[200, 700, 120], [880, 700, 120], [540, 830, 170], [360, 960, 70], [730, 960, 70]]) + cop(540, 460, t, rm2 - .1, 'RAMAI TAK TAHU!', DARAH, 90, -3) + pasang(t, .82, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 11, 14), hop(t + .1, 11, 14), 230, 850);
  const v = 4 + 3.6 * easeIO(seg(t, dd - .1, n2 + .15)) + Math.sin(t * 20) * .05;
  s += tiangK(320, v, DARAH, 'CONVENTIONAL', pop(t, bl, .22), 230, t > dd ? 'RM +' : 'RM') + tiangK(760, v, GREEN, 'ISLAMIC', pop(t, bl + .08, .22), 230, t > dd ? 'RM +' : 'RM');
  s += anak(540, 0, 0) + `<g transform="translate(540,${f(930 - 60 * easeOut(seg(t, nk, nk + .3)) + Math.sin(t * 9) * 12)}) rotate(180)">${anak(0, 0, 1.15 * pop(t, nk - .05, .2)).replace(GREEN, YEL)}</g>`;
  s += papan(540, 510 - 24 * punch(t, nk, 1, 4), pop(t, op - .05, .2) * (1 + .14 * punch(t, nk)), t > nk ? 'OPR NAIK!' : 'OPR', '#2F3A52', 118, Math.sin(t * 16) * 2 * punch(t, nk, 1, 2)) + burst(540, 480, t, nk, YEL, 400, 24);
  s += abg({ x: 110, y: 1372 + shake(t, n2, 18), s: .58, expr: t > dd ? 'surprised' : 'confident', look: [.6, -.7], ...pegang, tilt: goyang(t) }) + kak({ x: 970, y: 1372 + shake(t, n2, 18), s: .58, flip: true, expr: t > dd ? 'surprised' : 'confident', look: [.6, -.7], ...pegang, tilt: goyang(t + 1) });
  return s + (t > n2 - .05 ? cop(540, 1275, t, n2, 'DUA-DUA NAIK!', DARAH, 84, -2) : '');
}
function s7(t, w) {                          // ceiling rate: kadar 12, anda berhenti di 10
  const cl = w(3), sl = w(6), s10_ = w(7), kd = w(9), db = w(11), st = w(15), sp = w(17);
  let s = langit();
  const naik = 4 + 8 * easeIO(seg(t, kd - .1, db + .3)), ys = 1184 - 10 * PX - 8, xs = 730, y0 = lerp(-300, ys, dropP(t, sl - .16, .16) < 0 ? 0 : dropP(t, sl - .16, .16));
  if (t < sl - .16) {
    s += cop(540, 470, t, cl, 'CEILING RATE!', GREEN, 100, -3) + rumahS(540, 1184, 1.05 * (1 + .05 * punch(t, cl)));
    return s + pasang(t, .74, 'confident', 'grin', tunjuk(t), cheer(t, 13), hop(t, 11, 12), hop(t + .1, 11, 28), 165, 915);
  }
  s += tiangK(330, naik, DARAH, 'KADAR', 1) + tiangK(xs, Math.min(10 + .0 * t, naik), GREEN, 'ANDA', 1);
  s += `<g transform="translate(${xs + shake(t, db + .1, 10)},${f(y0)})"><rect x="-215" y="-62" width="430" height="70" rx="16" fill="${YEL}" stroke="${INK}" stroke-width="13"/>${T(0, -9, 'SILING 10%', 56, INK)}</g>` + burst(xs, ys, t, sl, YEL, 260, 20) + burst(xs, ys, t, db + .12, '#fff', 200, 20);
  s += abg({ x: 105, y: 1372 + shake(t, db, 14), s: .55, expr: t > db ? 'surprised' : 'confident', look: [.6, -.8], ...pegang, tilt: goyang(t) }) + kak({ x: 975, y: 1372 + hop(t, 11, t > st ? 28 : 10), s: .58, flip: true, expr: 'grin', look: [.6, -.7], ...(t > st ? cheer(t, 13) : tunjuk(t)) });
  return s + (t > st - .05 ? cop(560, 1270, t, st, 'STOP 10%!', GREEN, 110, -3) + confetti(t, st, 50, 700, 760) : '');
}
function s8(t, w) {                          // conventional tiada siling; 1998
  const bs = w(1), tk = w(2), dn = w(5), sl = w(7), kd = w(10), cc = w(12), db = w(13), pr = w(15);
  let s = langit();
  if (t < dn - .06) {
    const v = 3 + 4.8 * easeIO(seg(t, .1, w(4) + .2)), y = 1184 - v * PX;
    s += tiangK(540, v, DARAH, 'CONVENTIONAL', 1, 320, '??%') + abg({ x: 540, y: y - 4 + Math.sin(t * 40) * 4, s: .48, expr: 'surprised', look: [0, -.9], ...cheer(t, 20), tilt: goyang(t) });
    s += [250, 830].map((x, i) => `<g transform="translate(${x},${f(900 - ((t * 700 + i * 200) % 500))}) rotate(180)">${anak(0, 0, .9).replace(GREEN, YEL)}</g>`).join('');
    s += kak({ x: 930, y: 1372 + hop(t, 11, 12), s: .66, flip: true, expr: 'surprised', look: [.6, -.9], ...pegang });
    return s + cop(500, 1270, t, tk, 'TIADA SILING!', DARAH, 96, -3);
  }
  const q = easeIO(seg(t, dn + .25, db + .1));
  s += G(540, 735, .95 * pop(t, dn - .05, .22) * (1 + .04 * punch(t, db)), kotak(900, 690, '#FFFDF6', INK, 46, 14) + `<rect x="-450" y="-345" width="900" height="150" rx="46" fill="#2F3A52" stroke="${INK}" stroke-width="14"/>` + T(0, -230, 'TAHUN 1998', 112, YEL) +
    `<path d="M-370,270 H370 M-370,270 V-140" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><clipPath id="g98"><rect x="-400" y="-190" width="${f(40 + 760 * q)}" height="500"/></clipPath><g clip-path="url(#g98)"><path d="M-340,210 L-150,130 L-20,160 L300,-90" stroke="${INK}" stroke-width="50" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M-340,210 L-150,130 L-20,160 L300,-90" stroke="${DARAH}" stroke-width="28" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M236,-122 L352,-132 L318,-20 Z" fill="${DARAH}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/></g>`);
  s += pasang(t, .66, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, shake(t, db, 24), shake(t, db, 24), 165, 915);
  return s + (t > db - .05 ? cop(370, 720, t, db, '12%', DARAH, 150, -6) : '');
}
function s9(t, w) {                          // soalan komen
  const ck = w(2), ln = w(3), us = w(6), pr = w(8), km = w(9), pul = h => 1 + .12 * punch(t, h, 1, 6) + .025 * Math.sin(t * 10 + h);
  let s = langit();
  if (t < us - .12) return s + rumahS(540, 1184, 1.2 * (1 + .05 * punch(t, ln))) + kanta(540 + Math.sin(t * 5) * 150, 940 + Math.cos(t * 5) * 60, 1.7, 0) + (t < ln - .05 ? cop(540, 480, t, .05, 'CUBA CHECK!', BIRU, 116, -3) : cop(540, 480, t, ln, 'LOAN ANDA?', DARAH, 122, 3)) + pasang(t, .78, 'grin', 'grin', tunjuk(t), tunjuk(t, .2), hop(t, 12, 20), hop(t + .1, 12, 20), 165, 915);
  s += pilihan(290, 625, pop(t, us - .06, .2) * pul(us), '1', 'CONVENTIONAL', ikonB.bank, DARAH, -4, 48) + pilihan(790, 625, pop(t, pr - .06, .2) * pul(pr), '2', 'ISLAMIC', ikonAkad, GREEN, 4, 82) + burst(290, 570, t, us, YEL, 280, 20) + burst(790, 570, t, pr, YEL, 280, 20);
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
  [[-1, () => two('ISLAMIC&nbsp; VS', 'CONVENTIONAL', BIRU)], [3, () => two('RUMAH SAMA', 'HARGA SAMA!', GREEN)], [7, () => two('BILA KADAR', 'NAIK...', DARAH)], [12, () => two('CONVENTIONAL', 'BAYAR LEBIH!', DARAH)]],
  [[-1, () => two('SEBAB', 'BREK DIA!', DARAH)], [7, () => two('ISLAMIC', 'ADA BREK', GREEN)], [10, () => two('ISLAMIC&nbsp; VS', 'CONVENTIONAL', BIRU)]],
  [[-1, () => two('CARA KERJA', 'CONVENTIONAL', DARAH)]],
  [[-1, () => two('CARA KERJA', 'ISLAMIC', GREEN)]],
  [[-1, () => two('ISLAMIC', 'ELAK 3 NI', GREEN)]],
  [[-1, () => two('INI PALING', 'TAK TAHU!', DARAH)], [6, () => two('BILA OPR', 'NAIK...', DARAH)]],
  [[-1, () => two('ISLAMIC ADA', 'CEILING RATE', GREEN)], [9, () => two('KADAR NAIK 12%', 'ANDA STOP 10%', GREEN)]],
  [[-1, () => two('CONVENTIONAL', 'TIADA SILING', DARAH)], [5, () => two('PERNAH JADI!', 'TAHUN 1998', DARAH)]],
  [[-1, () => two('LOAN RUMAH', 'ANDA APA?', BIRU)], [6, () => two('PILIH SATU', '1 KE 2?', INK)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, '<b>ISLAMIC</b>'], [1, 'versus'], [2, '<b>CONVENTIONAL!</b>'], [3, '<b>RUMAH SAMA</b>'], [5, '<b>HARGA SAMA!</b>'], [7, 'Tapi bila <b>kadar naik</b>'], [11, '<b>conventional</b>'], [12, '<b>bayar lebih</b>'], [14, '<b>RM400++</b> sebulan!']],
  [[0, '<b>KENAPA?</b>'], [1, 'Sebab <b>conventional</b>'], [3, 'biasanya'], [4, '<b>TAK ADA BREK!</b>'], [7, '<b>Islamic</b> pula <b>ADA!</b>'], [10, '<b>APA BEZA?</b>']],
  [[0, '<b>Conventional</b>'], [1, 'bank bagi <b>pinjam duit</b>'], [5, 'lepas tu kenakan'], [8, '<b>INTEREST</b>'], [9, 'atas <b>baki hutang!</b>']],
  [[0, '<b>Islamic</b> pula'], [2, 'guna <b>akad jual beli!</b>'], [6, '<b>Harga jual</b>'], [8, 'dan <b>untung bank</b>'], [11, 'dah <b>jelas</b>'], [13, '<b>DARI AWAL!</b>']],
  [[0, 'Jadi <b>elak</b>'], [2, '<b>3 BENDA</b> ni!'], [5, '<b>RIBA</b>'], [6, '<b>GHARAR</b>'], [7, 'dan <b>MAISIR!</b>']],
  [[0, 'Tapi ni <b>paling ramai</b>'], [4, '<b>TAK TAHU!</b>'], [6, 'Bila <b>OPR naik</b>'], [9, '<b>dua-dua</b> ansuran'], [11, '<b>BOLEH NAIK!</b>']],
  [[0, 'Bezanya, <b>Islamic</b>'], [2, 'ada <b>CEILING RATE!</b>'], [5, 'Contoh siling <b>10%</b>'], [9, 'kadar naik <b>12%</b> pun'], [14, 'anda <b>STOP</b>'], [16, 'dekat <b>10%!</b>']],
  [[0, '<b>Conventional?</b>'], [1, 'Biasanya'], [2, '<b>TIADA SILING!</b>'], [5, 'Dan tahun <b>1998</b>'], [10, 'kadar pernah'], [12, 'cecah <b>12%!</b>']],
  [[0, 'Sekarang <b>cuba check!</b>'], [3, '<b>Loan rumah</b> anda'], [6, '<b>conventional</b>'], [7, 'ke <b>Islamic?</b>'], [9, '<b>KOMEN</b> sekarang!']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const UMUM = 'Maklumat umum sahaja. Semak dengan bank anda.';
const DISC = ['Contoh andaian: RM300,000, 35 tahun. Kadar 12% = RM3,046,<br>siling 10% = RM2,579. Bukan kadar semasa.', 'Brek = ceiling rate (kadar siling).', UMUM, 'Kontrak biasa: Tawarruq (jual beli komoditi). Ikut produk bank.',
  UMUM, 'Untuk kadar berubah (SBR + margin).', 'Contoh sahaja. Ceiling rate lain-lain ikut bank,<br>semak Product Disclosure Sheet (PDS).', 'Rujukan: BLR maksimum bank perdagangan 12% pada 1998 (BNM).<br>Graf gambaran sahaja.', UMUM, UMUM];
const HITS = [[0, 2, 3, 5, 9, 14], [0, 6, 7, 10], [1, 3, 8, 10], [3, 6, 9, 12, 14], [1, 5, 6, 8], [3, 7, 9, 12], [3, 6, 11, 15], [2, 5, 13], [2, 3, 6, 8, 9], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
const WORDS = [18, 12, 12, 15, 9, 13, 18, 16, 11, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
