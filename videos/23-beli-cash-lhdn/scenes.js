// Beli rumah cash: LHDN tahu ke? Watak abg + kak, latar langit dan CTA (s10) sama dengan video 21 dan 22.
// w(i) = saat perkataan ke-i dalam babak itu. Fakta dalam README.md.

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
// Pejabat LHDN (bangunan lakaran sendiri, bukan logo rasmi)
const lhdn = (x, y, s) => `<g transform="translate(${f(x)},${f(y)}) scale(${f(s * 1000) / 1000})"><rect x="-270" y="-400" width="540" height="400" fill="#E3E9F2" stroke="${INK}" stroke-width="13"/><rect x="-300" y="-440" width="600" height="48" rx="8" fill="#2F3A52" stroke="${INK}" stroke-width="12"/><g transform="translate(0,-318)">${kotak(430, 118, '#2F3A52', INK, 16, 10)}${T(0, 32, 'LHDN', 96, YEL)}</g>${[-190, 190].map(k => [-226, -118].map(v => `<rect x="${k - 44}" y="${v}" width="88" height="78" rx="6" fill="#BFE6FF" stroke="${INK}" stroke-width="9"/>`).join('')).join('')}<rect x="-84" y="-206" width="168" height="206" fill="#8FB8E8" stroke="${INK}" stroke-width="11"/><path d="M0,-200 V-4" stroke="${INK}" stroke-width="8"/></g>`;
// Perjanjian jual beli; setem = 0..1 cap muncul
const surat = (x, y, p, rot, setem = 0, hl = 0) => G(x, y, p, `<rect x="-236" y="-300" width="496" height="624" rx="22" fill="#000" opacity=".15"/>` + kotak(490, 620, '#FFFDF6', INK, 22, 13) + `<rect x="-245" y="-310" width="490" height="150" rx="22" fill="${hl ? MERAH : BIRU}" stroke="${INK}" stroke-width="13"/>` + T(0, -242, 'PERJANJIAN', 66, '#fff') + T(0, -182, 'JUAL BELI', 58, YEL) +
  [-106, -58, -10, 38].map((k, i) => `<path d="M-190,${k} H${i === 3 ? 60 : 190}" stroke="#C9C1B4" stroke-width="15" stroke-linecap="round"/>`).join('') + `<path d="M-186,226 q24,-60 44,0 q16,34 36,-18 q22,-34 40,14" stroke="${BLUE}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-196,262 H-30" stroke="${INK}" stroke-width="7"/>` +
  (setem > 0 ? G(112, 170, setem, `<circle r="98" fill="#fff" fill-opacity=".6" stroke="${DARAH}" stroke-width="13"/><circle r="78" fill="none" stroke="${DARAH}" stroke-width="6"/>${T(0, 15, 'DISETEM', 42, DARAH)}`, -14) : ''), rot);
const capKayu = (x, y, s) => `<g transform="translate(${f(x)},${f(y)}) rotate(-8) scale(${s})"><circle cy="-226" r="54" fill="#B57B4B" stroke="${INK}" stroke-width="12"/><path d="M-26,-186 H26 L46,-60 H-46 Z" fill="#B57B4B" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><rect x="-112" y="-66" width="224" height="58" rx="14" fill="${DARAH}" stroke="${INK}" stroke-width="12"/></g>`;
// Bendera merah berkibar; (x, y) = pangkal tiang
const bendera = (x, y, p, t) => { const a = Math.sin(t * 9) * 24, b = Math.sin(t * 9 + 1.6) * 24; return G(x, y, p, `<path d="M0,0 V-640" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M0,0 V-640" stroke="#C9C1B4" stroke-width="18" stroke-linecap="round"/><path d="M10,-630 Q130,${f(-690 + a)} 240,${f(-620 + b)} T440,${f(-600 + a)} L${f(400 + b * .4)},${f(-460 + b)} L440,${f(-330 + a)} Q340,${f(-300 + b)} 240,${f(-350 + b)} T10,-350 Z" fill="${DARAH}" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/><circle cy="-652" r="26" fill="${YEL}" stroke="${INK}" stroke-width="10"/>`); };
// Kanta besar dengan mata di dalamnya
const mata = (x, y, p, lx, ly, kelip) => G(x, y, p, `<path d="M172,172 L322,322" stroke="${INK}" stroke-width="96" stroke-linecap="round"/><path d="M190,190 L318,318" stroke="${JINGGA}" stroke-width="58" stroke-linecap="round"/><circle r="250" fill="${INK}"/><circle r="230" fill="${YEL}"/><circle r="196" fill="#E9F7FF" stroke="${INK}" stroke-width="12"/><clipPath id="mt"><circle r="190"/></clipPath><g clip-path="url(#mt)"><path d="M-178,0 Q0,${f(-196 * kelip)} 178,0 Q0,${f(196 * kelip)} -178,0 Z" fill="#fff" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/><clipPath id="mk"><path d="M-170,0 Q0,${f(-186 * kelip)} 170,0 Q0,${f(186 * kelip)} -170,0 Z"/></clipPath><g clip-path="url(#mk)"><circle cx="${f(lx * 54)}" cy="${f(ly * 34)}" r="74" fill="${MERAH}" stroke="${INK}" stroke-width="10"/><circle cx="${f(lx * 54)}" cy="${f(ly * 34)}" r="38" fill="${INK}"/><circle cx="${f(lx * 54 + 20)}" cy="${f(ly * 34 - 22)}" r="15" fill="#fff"/></g></g><path d="M-120,-118 Q-70,-164 -8,-166" stroke="#fff" stroke-width="22" fill="none" stroke-linecap="round" opacity=".85"/>`);
const tanahDepan = () => `<rect x="-200" y="1180" width="1480" height="420" fill="#A9D67F"/><path d="M-200,1180 H1280" stroke="${INK}" stroke-width="7"/>`;
const hujanDuit = (t, n = 16) => { let s = ''; for (let i = 0; i < n; i++) { const q = (t * (.42 + rnd(i) * .25) + rnd(i + 30)) % 1; s += bill(60 + rnd(i + 7) * 960, lerp(-80, 1330, q), 150, Math.sin(t * 5 + i) * 38, t * 8 + i); } return s; };
const pasang = (t, s, eL, eR, gL, gR, hL = 0, hR = 0, xL = 145, xR = 935) => abg({ x: xL, y: 1366 + hL, s, expr: eL, look: [.7, -.6], ...gL }) + kak({ x: xR, y: 1366 + hR, s, flip: true, expr: eR, look: [.7, -.6], ...gR });
const soal = (t, arr) => arr.map(([x, y, z], i) => G(x, y + Math.sin(t * 7 + i * 2) * 20, 1, T(0, z * .36, '?', z * 1.8, i % 2 ? BIRU : DARAH, `stroke="#fff" stroke-width="22" paint-order="stroke" stroke-linejoin="round"`), Math.sin(t * 6 + i) * 16)).join('');

/* ---------- babak ---------- */
function s1(t, w) {                          // HOOK: beli cash setengah juta, tiba-tiba LHDN nampak
  const cs = w(2), jt = w(3), hh = w(5), lh = w(6), np = w(7);
  let s = langit();
  if (t < hh - .08) {
    s += hujanDuit(t, 18) + rumahS(540, 1184, 1.28 * (1 + .05 * punch(t, w(1))));
    s += t < jt - .06 ? cop(540, 560, t, cs, 'CASH!', GREEN, 190, -5) : G(540, 540, pop(t, jt - .06, .2) * (1 + .1 * punch(t, w(4))), kotak(900, 270, YEL, INK, 44, 16) + T(0, 58, 'RM500,000', 168, DARAH), -3) + burst(540, 540, t, jt, '#fff', 460, 26) + confetti(t, w(4), 46, 540, 700);
    return s + pasang(t, .82, 'grin', 'grin', cheer(t, 14), cheer(t + .1, 14), hop(t, 13, 36), hop(t + .12, 13, 36), 185, 895);
  }
  // pegawai gergasi naik dari belakang rumah
  const q = backOut(seg(t, hh - .08, hh + .34)), lx = Math.sin(t * 3.4) * .9, k = 1 + .09 * punch(t, np) + .06 * punch(t, lh);
  s += `<rect x="-200" y="-200" width="1480" height="1400" fill="${DARAH}" opacity="${f((.24 + .16 * Math.sin(t * 14)) * 100) / 100}"/>`;
  const kx = 625 + Math.sin(t * 2.6) * 14, ky = lerp(1700, 800, q);
  s += pegawai({ x: 470, y: lerp(2700, 1790, q), s: 1.95, expr: 'angry', look: [lx * .6, .9], back: [-150, 30, 1], front: [(kx + 262 - 571) / 1.95, (ky + 262 - (lerp(2700, 1790, q) - 700)) / 1.95, -1] });
  s += tanahDepan() + rumahS(500, 1184, .5) + mata(kx, ky, .82 * k, lx, .85, t > hh + .5 ? 1 - .9 * punch(t, lh + .5, 1, 14) : 1);
  s += pasang(t, .62, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, shake(t, hh, 26) + Math.sin(t * 46) * 5, shake(t, hh, 26) + Math.cos(t * 46) * 5, 140, 945);
  return s + (t < lh - .06 ? cop(540, 440, t, hh, 'HATI-HATI!', DARAH, 128, -4) : cop(540, 440, t, lh, 'LHDN NAMPAK!', DARAH, 108, -3));
}
function s2(t, w) {                          // macam mana LHDN tahu: dua-dua cara ada perjanjian
  const th = w(3), be = w(4), cs = w(5), ln = w(8), dd = w(10), pj = w(13), jb = w(15);
  let s = langit();
  if (t < be - .06) return s + soal(t, [[170, 820, 100], [910, 830, 110], [300, 1000, 70], [790, 1010, 80]]) + `<g transform="translate(540,1184)">${lhdn(0, 0, .92 * (1 + .06 * punch(t, th)))}</g>` + cop(540, 480, t, .02, 'MACAM MANA?', BIRU, 116, -3) + pasang(t, .66, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 10, 12), hop(t + .1, 10, 12), 165, 915);
  const q = easeIO(seg(t, dd - .1, dd + .2)), y = lerp(690, 480, q), z = lerp(1.05, .62, q);
  s += kad(lerp(285, 330, q), y, z * pop(t, cs - .05, .2) * (1 + .07 * punch(t, dd)), 'CASH', '', GREEN, -4) + kad(lerp(795, 750, q), y, z * pop(t, ln - .05, .2) * (1 + .07 * punch(t, dd)), 'LOAN', '', BIRU, 4) + burst(285, 690, t, cs, YEL, 260, 20) + burst(795, 690, t, ln, YEL, 260, 20);
  s += anak(330, 610, .62 * pop(t, dd, .2), Math.sin(t * 12) * 10) + anak(750, 610, .62 * pop(t, dd + .08, .2), Math.sin(t * 12) * 10);
  s += surat(540, 965, .98 * pop(t, pj - .06, .22) * (1 + .06 * punch(t, jb)), Math.sin(t * 4) * 2) + burst(540, 965, t, pj, YEL, 360, 24);
  if (t < dd - .06) s += G(540, 1000, 1, T(0, 40, 'ATAU', 96, INK, garisLuar));
  return s + pasang(t, .62, t > pj ? 'surprised' : 'grin', t > pj ? 'surprised' : 'grin', tunjuk(t), tunjuk(t, .3), hop(t, 11, 14), hop(t + .1, 11, 14), 135, 945);
}
function s3(t, w) {                          // wajib setem, di LHDN
  const pj = w(1), wj = w(3), st = w(5), mn = w(6), dk = w(9), lh = w(10);
  let s = langit();
  if (t < mn - .06) {
    const turun = seg(t, st - .12, st + .04), naik = seg(t, st + .22, st + .45);
    s += surat(540, 905, 1.08 * (1 + .05 * punch(t, pj)) + .05 * punch(t, st + .04), shake(t, st + .04, 3), t > st + .04 ? 1 : 0) + burst(661, 1089, t, st + .04, DARAH, 170, 20);
    s += capKayu(lerp(661, 1250, easeIO(naik)), lerp(lerp(800, 1089, easeIn(turun)), 700, easeOut(naik)), 1.05 * pop(t, wj - .1, .2));
    return s + cop(540, 440, t, wj, 'WAJIB SETEM!', DARAH, 112, -3) + pasang(t, .62, 'surprised', 'surprised', tunjuk(t), tunjuk(t, .3), shake(t, st + .04, 16), shake(t, st + .04, 16), 130, 950);
  }
  if (t < dk - .06) return s + surat(540, 920, .95, Math.sin(t * 6) * 4, 1) + soal(t, [[190, 720, 120], [890, 730, 120], [330, 560, 80], [750, 560, 80]]) + cop(540, 430, t, mn, 'SETEM DI MANA?', BIRU, 98, -3) + pasang(t, .7, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, 0, 0, 165, 915);
  const p = dropP(t, lh - .18, .18);
  if (p >= 0) s += lhdn(540, lerp(-200, 1184, p), 1.32 * (1 + .05 * punch(t, lh))) + burst(540, 900, t, lh, YEL, 420, 26) + cop(540, 455, t, lh, 'LHDN LAH!', DARAH, 130, -4);
  else s += surat(540, 900, .95, 0, 1);
  return s + pasang(t, .68, t > lh ? 'surprised' : 'confident', 'surprised', t > lh ? pegang : tunjuk(t), t > lh ? pegang : tunjuk(t, .2), shake(t, lh, 24), shake(t, lh, 24), 140, 940);
}
function s4(t, w) {                          // nama, harga rumah: semua dalam rekod
  const nm = w(1), hg = w(3), sm = w(6), rk = w(10);
  let s = langit();
  const br = (y, t0, a, b, col) => G(0, y, pop(t, t0 - .05, .2) * (1 + .04 * punch(t, rk)), `<rect x="-370" y="-62" width="740" height="124" rx="24" fill="#fff" stroke="${INK}" stroke-width="9"/><text x="-338" y="19" font-size="52" font-weight="700" fill="${INK}" font-family="${FONT}">${a}</text><text x="338" y="22" text-anchor="end" font-size="62" font-weight="700" fill="${col}" font-family="${FONT}">${b}</text>`);
  s += G(540, 735, .97 * pop(t + .3, 0, .2) * (1 + .04 * punch(t, rk)), `<path d="M-80,330 H80 L110,420 H-110 Z" fill="#9AA6B5" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/><rect x="-180" y="404" width="360" height="34" rx="14" fill="#9AA6B5" stroke="${INK}" stroke-width="12"/>` + kotak(900, 690, INK, INK, 46, 10) + `<rect x="-412" y="-308" width="824" height="600" rx="24" fill="#D8F0FF"/><rect x="-412" y="-308" width="824" height="112" rx="24" fill="#2F3A52"/>${T(0, -231, 'REKOD SETEM', 70, YEL)}` +
    br(-110, nm, 'Nama', 'ANDA', DARAH) + br(38, hg, 'Harga rumah', 'RM500,000', DARAH) + br(186, sm, 'Perjanjian', 'DISETEM', GREEN));
  s += burst(540, 628, t, nm, YEL, 400, 20) + burst(540, 772, t, hg, YEL, 400, 20) + burst(540, 915, t, sm, YEL, 400, 20);
  s += pegawai({ x: 940, y: 1372 + hop(t, 10, 10), s: .56, flip: true, cermin: true, expr: 'confident', look: [.6, -.5], ...tunjuk(t) });
  s += abg({ x: 140, y: 1372 + shake(t, rk, 18), s: .54, expr: 'surprised', look: [.7, -.7], ...pegang, tilt: goyang(t) }) + airmata(140, 1372, .54, t, sm);
  return s + (t > rk ? cop(540, 1255, t, rk, 'SEMUA ADA!', DARAH, 92, -3) : '');
}
function s5(t, w) {                          // semak: rumah mahal, cukai kosong, red flag
  const sk = w(2), rm = w(3), rb = w(6), ck = w(8), lp = w(12), ha = w(13), rf = w(15), fl = w(16);
  let s = langit();
  if (t < ha - .06) {
    s += t < rm - .06 ? cop(540, 500, t, sk, 'SEMAK...', BIRU, 140, -3) : kadHarga(540, 470, pop(t, rm - .05, .2) * (1 + .07 * punch(t, rb)), 'Rumah', 'RM500,000', GREEN, 900) + burst(540, 470, t, rb, YEL, 440, 20);
    s += kadHarga(540, 655, pop(t, ck - .05, .2) * (1 + .07 * punch(t, lp)), 'Cukai pendapatan', 'KOSONG', DARAH, 900) + burst(540, 655, t, lp, DARAH, 440, 20);
    s += rumahS(300, 1184, .8, pop(t, rm, .22)) + pegawai({ x: 690, y: 1372, s: .95, flip: true, expr: t > lp ? 'angry' : 'confident', look: [.8, .2], front: [100 - Math.sin(t * 6) * 14, 92 + Math.cos(t * 6) * 22, -1], back: [-90, 60, 1] }) + kanta(398 + Math.sin(t * 6) * 14, 970 + Math.cos(t * 6) * 22, 1.15, 0);
    return s + abg({ x: 930, y: 1372 + shake(t, ck, 18), s: .6, flip: true, expr: 'surprised', look: [.6, -.5], ...pegang, tilt: goyang(t) }) + airmata(930, 1372, .6, t, ck);
  }
  const p = dropP(t, rf - .16, .16);
  s += t < rf - .05 ? cop(540, 600, t, ha, 'HAA!', JINGGA, 210, -6) : `<rect x="-200" y="-200" width="1480" height="1400" fill="${DARAH}" opacity="${f((.2 + .14 * Math.sin(t * 14)) * 100) / 100}"/>` + tanahDepan();
  if (p >= 0) s += bendera(350, lerp(-100, 1290, p), .98 * (1 + .04 * punch(t, fl)), t) + burst(560, 760, t, rf, YEL, 380, 26);
  s += pegawai({ x: 850, y: 1372 + hop(t, 11, 14), s: .8, flip: true, expr: 'angry', look: [.6, -.5], ...tunjuk(t) }) + abg({ x: 165, y: 1372 + shake(t, rf, 26), s: .72, expr: 'surprised', look: [.6, -.7], ...pegang, tilt: goyang(t) });
  return s + (t > rf - .05 ? cop(540, 440, t, rf, 'RED FLAG!', DARAH, 140, -4) : '');
}
function s6(t, w) {                          // denda + 2x ganda cukai
  const sr = w(2), dn = w(5), cp = w(6), g2 = w(7), gd = w(9), tk = w(12);
  let s = langit();
  const blok3 = (i, t0, txt, col) => { const p = dropP(t, t0 - .15, .15); return p < 0 ? '' : `<g transform="translate(540,${f(1184 - i * 128 - lerp(1000, 0, p))})"><rect x="-235" y="-126" width="470" height="122" rx="18" fill="${col}" stroke="${INK}" stroke-width="13"/>${T(0, -44, txt, 62, '#fff')}</g>`; };
  if (t < dn - .06) {                        // sorok duit bawah tilam
    s += `<g transform="translate(540,1184)"><rect x="-330" y="-120" width="660" height="70" rx="20" fill="#B57B4B" stroke="${INK}" stroke-width="13"/><path d="M-300,-56 V0 M300,-56 V0" stroke="${INK}" stroke-width="30"/>${[-210, -90, 40, 160].map((x, i) => bill(x + 30, -150 - (i % 2) * 14, 170, -10 + i * 8, t * 9 + i)).join('')}<rect x="-320" y="${f(-262 - 34 * Math.abs(Math.sin(t * 7)))}" width="640" height="108" rx="40" fill="#E3F2FA" stroke="${INK}" stroke-width="13"/></g>`;
    return s + cop(540, 560, t, sr, 'SOROK DUIT?', DARAH, 122, -4) + pasang(t, .78, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, tunjuk(t, .2), hop(t, 10, 10), hop(t + .1, 10, 10), 160, 920);
  }
  s += kadHarga(540, 490, pop(t, dn - .05, .2) * (1 + .07 * punch(t, cp)), 'Denda', 'hingga RM10K*', DARAH, 900) + burst(540, 470, t, dn, YEL, 440, 22);
  s += blok3(0, cp + .02, 'CUKAI ASAL', BIRU) + blok3(1, g2 + .02, '+ PENALTI', DARAH) + blok3(2, gd, '+ PENALTI', DARAH) + burst(540, 830, t, gd, YEL, 300, 24);
  if (t > gd) s += G(890, 760, pop(t, gd, .22) * (1 + .08 * punch(t, tk)), kotak(230, 160, YEL, INK, 34, 13) + T(0, 42, '2X*', 120, DARAH), 7);
  return s + abg({ x: 165, y: 1372 + shake(t, gd, 24), s: .74, expr: 'sad', look: [.6, -.7], ...pegang, tilt: goyang(t) }) + airmata(165, 1372, .74, t, dn) + kak({ x: 915, y: 1372 + shake(t, gd, 24), s: .7, flip: true, expr: 'surprised', look: [.6, -.7], ...pegang });
}
function s7(t, w) {                          // beli cash tak salah
  const js = w(1), be = w(4), cs = w(6), ts = w(8), ys = w(9), tl = w(11), pd = w(13);
  let s = langit();
  if (t < be - .06) return s + amaran(540, 800, pop(t + .3, 0, .2) * (1.3 + .1 * punch(t, js)), Math.sin(t * 18) * 3) + pasang(t, .7, 'surprised', 'surprised', tunjuk(t), tunjuk(t, .2), hop(t, 11, 14), hop(t + .1, 11, 14), 165, 915);
  s += rumahS(540, 1184, .98, pop(t, be, .22) * (1 + .05 * punch(t, ts)));
  s += baris(540, 490, 1.04 * pop(t, cs - .2, .2) * (1 + .07 * punch(t, ts)), 'BELI CASH', true, GREEN) + burst(540, 470, t, ts, YEL, 440, 22) + confetti(t, ts, 50, 540, 700);
  s += baris(540, 665, 1.04 * pop(t, tl - .06, .2) * (1 + .07 * punch(t, pd)), 'TAK LAPOR', false, DARAH) + burst(540, 640, t, pd, DARAH, 440, 22);
  const no = t > ys;
  return s + pasang(t, .76, 'grin', no ? 'confident' : 'grin', no ? tunjuk(t) : cheer(t, 13), no ? tunjuk(t, .2) : cheer(t + .1, 13), hop(t, 11, no ? 14 : 30), hop(t + .1, 11, no ? 14 : 30), 165, 915);
}
function s8(t, w) {                          // cara selamat: lapor, simpan bukti
  const lc = w(3), dl = w(5), sb = w(6), bk = w(7), sp = w(10), jt = w(11), hd = w(14), sm = w(15), dk = w(18);
  let s = langit();
  if (t < w(9) - .06) {
    s += baris(540, 480, 1.04 * pop(t, lc - .06, .2) * (1 + .07 * punch(t, dl)), 'LAPOR CUKAI', true, GREEN) + burst(540, 480, t, lc, YEL, 440, 22) + baris(540, 650, 1.04 * pop(t, sb - .06, .2) * (1 + .07 * punch(t, bk)), 'SIMPAN BUKTI', true, GREEN) + burst(540, 650, t, sb, YEL, 440, 22);
    s += rumahS(540, 1184, .92);
    return s + pasang(t, .76, 'grin', 'grin', t > lc ? cheer(t, 13) : tunjuk(t), t > sb ? cheer(t + .1, 13) : tunjuk(t, .2), hop(t, 11, 22), hop(t + .1, 11, 22), 165, 915);
  }
  const v = i => 1 + .06 * punch(t, dk + i * .06);
  s += kadKos(290, 545, .92 * pop(t, sp - .05, .2) * v(0), 'SIMPANAN', ikonB.tabung, pop(t, dk, .2), -3) + kadKos(790, 545, .92 * pop(t, jt - .05, .2) * v(1), 'JUAL TANAH', ikonB.tanah, pop(t, dk + .07, .2), 3) + kadKos(540, 855, .92 * pop(t, hd - .05, .2) * v(2), 'HADIAH', ikonB.hadiah, pop(t, dk + .14, .2), -1);
  s += burst(290, 510, t, sp, YEL, 240, 18) + burst(790, 510, t, jt, YEL, 240, 18) + burst(540, 835, t, hd, YEL, 240, 18);
  const on = t > sm;
  return s + pasang(t, .68, 'grin', 'grin', on ? cheer(t, 13) : tunjuk(t), on ? cheer(t + .1, 13) : tunjuk(t, .3), hop(t, 11, on ? 28 : 12), hop(t + .15, 11, on ? 28 : 12), 160, 920) + (on ? cop(540, 1185, t, dk, 'ADA DOKUMEN!', GREEN, 84, -3) + confetti(t, dk, 50, 540, 760) : '');
}
function s9(t, w) {                          // soalan komen
  const sj = w(3), us = w(7), pr = w(10), km = w(11), pul = h => 1 + .12 * punch(t, h, 1, 6) + .025 * Math.sin(t * 10 + h);
  let s = langit();
  if (t < w(5) - .06) return s + hujanDuit(t, 14) + G(540, 590, pop(t + .3, 0, .2) * (1 + .08 * punch(t, sj)), kotak(880, 330, GREEN, INK, 46, 15) + T(0, 40, 'RM500,000', 150, '#fff') + T(0, 118, 'KALAU ANDA ADA?', 60, YEL), -3) + burst(540, 640, t, sj, YEL, 440, 24) + pasang(t, .84, 'grin', 'grin', cheer(t, 13), cheer(t + .1, 13), hop(t, 12, 20), hop(t + .1, 12, 20), 280, 800);
  const pilihan = (x, p, n, txt, ik, col, rot) => G(x, 625, p * .95, kotak(440, 400, '#fff', INK, 40, 13) + `<g transform="translate(0,-34) scale(1.35)">${ik}</g>` + T(0, 162, txt, 84, col), rot) + nombor(x - 160, 455, p * .6, n, col);
  s += pilihan(290, pop(t, us - .06, .2) * pul(us), '1', 'CASH', ikonB.duit, GREEN, -4) + pilihan(790, pop(t, pr - .06, .2) * pul(pr), '2', 'LOAN', ikonB.bank, BIRU, 4) + burst(290, 570, t, us, YEL, 280, 20) + burst(790, 570, t, pr, YEL, 280, 20);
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
  [[-1, () => two('BELI RUMAH', 'CASH?', DARAH)], [5, () => two('DUIT BANYAK', 'DARI MANA?', DARAH)]],
  [[-1, () => two('MACAM MANA', 'LHDN TAHU?', BIRU)], [10, () => two('CASH ATAU LOAN', 'WAJIB ADA INI', DARAH)]],
  [[-1, () => two('PERJANJIAN', 'JUAL BELI', BIRU)], [6, () => two('SETEM', 'DEKAT MANA?', DARAH)]],
  [[-1, () => two('MAKLUMAT ANDA', 'DAH ADA', DARAH)]],
  [[-1, () => two('BILA', 'LHDN SEMAK', BIRU)], [13, () => two('REKOD', 'TAK SELARI!', DARAH)]],
  [[-1, () => two('KALAU', 'SOROK PENDAPATAN', DARAH)], [5, () => two('BOLEH KENA', 'DENDA!', DARAH)]],
  [[-1, () => two('JANGAN', 'SALAH FAHAM', DARAH)], [4, () => two('BELI CASH', 'TAK SALAH!', GREEN)]],
  [[-1, () => two('CARA', 'SELAMAT', GREEN)], [9, () => two('SEDIAKAN', 'BUKTI DUIT', GREEN)]],
  [[-1, () => two('KALAU ANDA', 'PILIH MANA?', BIRU)], [5, () => two('PILIH SATU', '1 KE 2?', INK)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, 'Beli rumah <b>CASH</b>'], [3, '<b>SETENGAH JUTA?</b>'], [5, '<b>HATI-HATI!</b>'], [6, '<b>LHDN</b> nampak!']],
  [[0, '<b>Macam mana</b>'], [2, 'diorang <b>tahu?</b>'], [4, 'Beli <b>CASH</b> ke'], [7, 'buat <b>LOAN</b> ke'], [10, '<b>dua-dua</b> kena ada'], [13, '<b>PERJANJIAN</b>'], [14, '<b>JUAL BELI!</b>']],
  [[0, 'Dan perjanjian tu'], [3, '<b>WAJIB DISETEM!</b>'], [6, 'Setem <b>dekat mana?</b>'], [9, 'Dekat <b>LHDN</b> lah!']],
  [[0, 'Jadi <b>nama</b> anda'], [3, '<b>harga rumah</b> anda'], [6, 'semua dah ada'], [9, '<b>DALAM REKOD!</b>']],
  [[0, 'Bila diorang <b>semak</b>'], [3, 'rumah <b>RM500,000</b>'], [7, 'tapi <b>cukai</b>'], [9, '<b>pendapatan</b>'], [10, '<b>TAK PERNAH LAPOR?</b>'], [13, 'Haa, itu'], [15, '<b>RED FLAG!</b>']],
  [[0, 'Kalau <b>sabit</b>'], [2, '<b>SOROK</b> pendapatan'], [4, 'kena <b>DENDA</b>'], [6, 'campur'], [7, '<b>2 KALI GANDA</b>'], [10, 'cukai yang'], [12, '<b>terkurang!</b>']],
  [[0, 'Tapi <b>jangan</b>'], [2, '<b>salah faham!</b>'], [4, 'Beli rumah <b>cash</b>'], [7, '<b>TAK SALAH!</b>'], [9, 'Yang salah'], [11, '<b>TAK LAPOR</b>'], [13, '<b>pendapatan!</b>']],
  [[0, 'Jadi sebelum beli'], [3, '<b>LAPOR CUKAI</b> dulu!'], [6, 'Simpan <b>BUKTI</b> duit!'], [9, 'Duit <b>simpanan</b>'], [11, '<b>jual tanah</b>'], [13, 'atau <b>hadiah</b>'], [15, 'semua kena ada'], [18, '<b>DOKUMEN!</b>']],
  [[0, 'Kalau anda ada'], [3, '<b>setengah juta</b>'], [5, 'nak beli <b>CASH</b>'], [8, 'ke buat <b>LOAN?</b>'], [11, '<b>KOMEN</b> sekarang!']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const UMUM = 'Maklumat umum sahaja, bukan nasihat cukai.';
const DISC = [UMUM, UMUM, 'Surat cara perlu disetem dalam 30 hari dari tarikh<br>ditandatangani di Malaysia (LHDN).', 'Gambaran sahaja, bukan sistem sebenar LHDN.',
  'Contoh sahaja. Rekod yang nampak tak selari tak semestinya salah,<br>tapi LHDN boleh minta penjelasan.', '*Seksyen 113(1)(a) Akta Cukai Pendapatan 1967: denda RM1,000<br>hingga RM10,000 dan 200% cukai terkurang, jika sabit kesalahan.',
  UMUM, 'Rujuk ejen cukai berlesen atau LHDN untuk kes anda.', UMUM, UMUM];
const HITS = [[0, 2, 3, 5, 6, 7], [3, 5, 8, 10, 13, 15], [1, 5, 8, 10], [1, 3, 6, 10], [2, 3, 6, 8, 12, 15], [2, 5, 7, 9, 12], [1, 6, 8, 11, 13], [3, 6, 10, 11, 14, 18], [3, 7, 10, 11], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
const WORDS = [8, 16, 12, 11, 17, 13, 14, 19, 13, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
