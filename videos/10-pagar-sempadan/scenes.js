// Bahagian 3: pagar sempadan. Setiap aksi diikat pada masa perkataan: w(i) = saat perkataan ke-i dalam babak itu.
const WARNA = ['#2E8B7A', '#4C8FD6', JINGGA, '#C98F45', '#9A78CF'], TUAN = ['ALONG', 'ANGAH', 'ANAK ACIK', 'UDA', 'BONGSU'];
const ORANG = [along, angah, aiman, uda, bongsu];
const kosong = { ikon: '' };
// Geran kecil atas satu nama
const geranK = (x, y, p, i, rot = 0) => G(x, y, p, kotak(196, 250, '#FFFBEF', INK, 14, 9) + `<rect x="-86" y="-113" width="172" height="226" rx="8" fill="none" stroke="#C9A24B" stroke-width="4"/><circle cy="-74" r="20" fill="${YEL}" stroke="${INK}" stroke-width="5"/>${star(0, -74, 14, '#fff')}${T(0, -18, 'GERAN', 40, INK)}<rect x="-84" y="8" width="168" height="78" rx="12" fill="${WARNA[i]}" stroke="${INK}" stroke-width="6"/>${i === 2 ? T(0, 40, 'ANAK', 33, '#fff') + T(0, 74, 'ACIK', 33, '#fff') : T(0, 60, TUAN[i], i === 4 ? 36 : 40, '#fff')}`, rot);
const kepala = (x, y, r, i) => `<g transform="translate(${f(x)},${f(y)}) scale(${f(r * 10) / 250})"><path d="M-26,48 v-14 q0,-28 26,-28 q26,0 26,28 v14 Z" fill="${WARNA[i]}" stroke="${INK}" stroke-width="6"/><circle cy="-18" r="25" fill="${i === 3 ? HIJAB : '#fff'}" stroke="${INK}" stroke-width="6"/>${i === 3 ? `<circle cy="-16" r="16" fill="#fff" stroke="${INK}" stroke-width="4"/>` : i === 0 ? `<path d="M-24,-28 H24 L20,-52 H-20 Z" fill="${INK}"/>` : `<path d="M-25,-22 q4,-26 25,-24 q21,-2 25,24 q-24,-12 -50,0 Z" fill="${INK}"/>`}</g>`;
// Sebidang tanah condong dengan lima lot; q = kemajuan garisan 0..1
function bidang(x, y, s, q, isi = () => '', naik = () => 0) {
  const X = (u, v) => f(lerp(lerp(-400, 400, u), lerp(-300, 300, u), 1 - v)), Y = v => f(-150 + v * 300), hijau = ['#9BD586', '#B7E08F', '#8FD0A2', '#C6E59A', '#A5D98B'];
  let g = `<path d="M-400,150 V196 H400 V150 Z" fill="#8A5A3B" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><path d="M-300,-150 H300 L400,150 H-400 Z" fill="#9BD586"/>`;
  for (let i = 0; i < 5; i++) { const a = i / 5, b = (i + 1) / 5; if (q > a) g += `<path d="M${X(a, 0)},${Y(0)} L${X(b, 0)},${Y(0)} L${X(b, 1)},${Y(1)} L${X(a, 1)},${Y(1)} Z" fill="${hijau[i]}"/>`; }
  for (let i = 1; i < 5; i++) { const a = i / 5, p = clamp((q - a + .2) / .2); if (p > 0) g += `<path d="M${X(a, 0)},${Y(0)} L${X(a, p)},${Y(p)}" stroke="#fff" stroke-width="10" stroke-dasharray="24 14"/>`; }
  g += `<path d="M-300,-150 H300 L400,150 H-400 Z" fill="none" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`;
  for (let i = 0; i < 5; i++) g += `<g transform="translate(${(i - 2) * 142},${f(-naik(i))})">${isi(i)}</g>`;
  return G(x, y, s, g);
}
const langkah = (t, n, col) => G(130, 440, pop(t, .02, .26) * (1 + .1 * punch(t, .3)), `<circle r="78" fill="${col}" stroke="${INK}" stroke-width="12"/>${T(0, 40, n, 112, '#fff')}`, Math.sin(t * 4) * 5) + burst(130, 440, t, .16, '#fff', 100, 14);
function teodolit(x, y, s) {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-250 L-78,0 M0,-250 L78,0 M0,-250 V-6" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M0,-250 L-78,0 M0,-250 L78,0 M0,-250 V-6" stroke="${YEL}" stroke-width="9" stroke-linecap="round"/>${`<rect x="-44" y="-292" width="88" height="44" rx="10" fill="#5C6B7D" stroke="${INK}" stroke-width="8"/><rect x="-58" y="-350" width="116" height="62" rx="16" fill="${YEL}" stroke="${INK}" stroke-width="9"/><rect x="50" y="-338" width="36" height="38" rx="8" fill="#5C6B7D" stroke="${INK}" stroke-width="8"/>`}</g>`;
}
function mahkamah(x, y, s) {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-330,0 H330 V-40 H-330 Z M-300,-40 H300 V-76 H-300 Z" fill="#E9E3D6" stroke="${INK}" stroke-width="9"/>${[-230, -115, 0, 115, 230].map(k => `<rect x="${k - 28}" y="-330" width="56" height="254" fill="#fff" stroke="${INK}" stroke-width="8"/><path d="M${k - 8},-316 V-90 M${k + 9},-316 V-90" stroke="#D2CBBE" stroke-width="5"/>`).join('')}<rect x="-300" y="-384" width="600" height="58" fill="#E9E3D6" stroke="${INK}" stroke-width="9"/><path d="M-330,-384 L0,-530 L330,-384 Z" fill="#fff" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>${T(0, -340, 'MAHKAMAH', 48, INK)}<g transform="translate(0,-428)"><path d="M0,-42 V30 M-52,-26 H52" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M-76,2 q24,26 48,0 L-52,-26 Z M28,2 q24,26 48,0 L52,-26 Z" fill="${YEL}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></g></g>`;
}
const helaian = (x, y, p, tajuk, col, rot, extra = '') => G(x, y, p, `<rect x="-100" y="-128" width="200" height="256" rx="14" fill="#fff" stroke="${INK}" stroke-width="8"/><path d="M-100,-58 V-114 q0,-14 14,-14 H86 q14,0 14,14 V-58 Z" fill="${col}" stroke="${INK}" stroke-width="8"/>${T(0, -76, tajuk, tajuk.length > 6 ? 36 : 46, '#fff')}${extra || `<path d="M-66,-24 H66 M-66,8 H66 M-66,40 H24" stroke="#C9C1B4" stroke-width="9" stroke-linecap="round"/>`}`, rot);
const pagar = (x, y, s, p) => G(x, y, s * p, [-36, 0, 36].map(k => `<path d="M${k - 13},0 V-118 L${k},-138 L${k + 13},-118 V0 Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`).join('') + `<path d="M-56,-90 H56 M-56,-38 H56" stroke="${INK}" stroke-width="18"/><path d="M-54,-90 H54 M-54,-38 H54" stroke="#E9E3D6" stroke-width="7"/>`);

/* ---------- generasi kedua ---------- */
const anakUda = o => woman({ hijab: '#6CC7B4', hijabD: '#48A391', skirt: '#C98F45', ...o }).svg;
const anakBongsu = o => man({ shirt: '#8E6BC9', pants: '#3E4A63', ...o }).svg;
const udaTua = o => woman({ kaca: true, ...o });
const bongsuTua = o => man({ shirt: '#9A78CF', pants: '#4A4A55', rambut: '#D9D5CE', misai: '#E6E2DA', ...o }).svg;
const tongkat = (x, y, y2) => `<path d="M${f(x + 6)},${f(y2)} V${f(y - 26)} q0,-30 -28,-30 q-22,0 -24,20" stroke="${INK}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${f(x + 6)},${f(y2)} V${f(y - 26)} q0,-30 -28,-30 q-22,0 -24,20" stroke="#A66B3F" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const pisang = (x, y, p, s = 1, ay = 0) => G(x, y, p * s, `<path d="M-20,0 Q-12,-150 -14,-300 H14 Q14,-150 22,0 Z" fill="#B9CF7A" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` + [-150, -112, -62, -22, 24].map((a, i) => `<g transform="translate(0,-298) rotate(${f(a + 62 + ay * (i - 2))})"><path d="M0,0 Q60,-74 190,-30 Q110,24 0,0 Z" transform="rotate(-35)" fill="${i % 2 ? '#5DAE5B' : '#74C365'}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>`).join('') + tandan(34, -210, .5));
const tandan = (x, y, s, rot = 0) => `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${s})"><path d="M0,-96 V70" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M0,-96 V70" stroke="#7FA04A" stroke-width="10" stroke-linecap="round"/>${[-40, 8, 56].map((Y, i) => [-1, 1].map(k => `<path d="M0,${Y} Q${k * 50},${Y + 26} ${k * (86 - i * 10)},${Y - 34} Q${k * 104},${Y + 30} ${k * 48},${Y + 50} Q${k * 16},${Y + 52} 0,${Y + 26} Z" fill="${YEL}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`).join('')).join('')}</g>`;
const bangsal = (x, y, s, sq = 1) => `<g transform="translate(${f(x)},${f(y)}) scale(${f(s * (2 - sq) * 1000) / 1000},${f(s * sq * 1000) / 1000})"><rect x="-150" y="-230" width="300" height="230" fill="#C98A4B" stroke="${INK}" stroke-width="10"/>${[-90, -30, 30, 90].map(k => `<path d="M${k},-226 V-6" stroke="#9A6432" stroke-width="6"/>`).join('')}<rect x="-52" y="-160" width="104" height="160" fill="#6E4526" stroke="${INK}" stroke-width="8"/><circle cx="30" cy="-78" r="8" fill="${YEL}"/><path d="M-196,-214 L-150,-330 H150 L196,-214 Z" fill="#B8C4D0" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>${[-90, -30, 30, 90].map(k => `<path d="M${k},-326 L${k * 1.28},-220" stroke="#8C9AA8" stroke-width="7"/>`).join('')}</g>`;
const batu = (x, y, s, o = {}) => `<g transform="translate(${f(x)},${f(y)}) rotate(${f(o.rot || 0)}) scale(${s})"><path d="M-46,0 V-130 L46,-130 V0 Z" fill="#D9D5CE" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M-46,-130 L-22,-164 H70 L46,-130 Z" fill="#F1ECE2" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M46,-130 L70,-164 V-28 L46,0 Z" fill="#B9B3A8" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M-26,-102 H26 M0,-128 V-76" stroke="${DARAH}" stroke-width="12"/>${o.retak ? `<path d="M-8,-130 L14,-92 L-14,-60 L10,-30 L-4,0" stroke="${INK}" stroke-width="10" fill="none" stroke-linejoin="round"/>` : ''}</g>`;
const silang = (x, y, p, s = 1) => G(x, y, p * s, `<path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="${INK}" stroke-width="54" stroke-linecap="round"/><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="${DARAH}" stroke-width="32" stroke-linecap="round"/>`);
const pagarP = (x0, x1, y, s, p) => { const n = Math.max(1, Math.round((x1 - x0) / (112 * s))), d = (x1 - x0) / n; return Array.from({ length: n }, (_, i) => pagar(x0 + d * (i + .5), y, s, p(i))).join(''); };
const hati = (x, y, s, teks) => G(x, y, s, `<path d="M0,120 C-240,-40 -160,-200 0,-88 C160,-200 240,-40 0,120 Z" fill="${RED}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>${T(0, 12, teks || '', 66, '#fff')}`);
const kilat = (x, y, s, rot) => G(x, y, s, `<path d="M18,-150 L-62,20 H-8 L-34,150 L66,-34 H8 L52,-150 Z" fill="${YEL}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>`, rot);

/* ---------- babak ---------- */
const XS = [120, 330, 540, 750, 960];
const barisB = (t, y, s, opt) => ORANG.map((fn, i) => fn({ x: XS[i], y: y + hop(t + i * .11, 11, opt.h ?? 14), s, expr: 'grin', look: [(540 - XS[i]) / 500, -.7], ...(opt.f ? opt.f(i) : {}) })).join('');
function s1(t, w) {                         // hook: hati satu, 20 tahun kemudian bergaduh
  const pg = w(2), sl = w(5), th = w(7), an = w(11), gd = w(14);
  if (t < th - .05) {
    let s = rays(t * 5, '#FFE9A8', '#FFD666');
    s += t < pg ? hati(540, 660, pop(t, .02, .25) * (1.7 + .12 * Math.abs(Math.sin(t * 9))), 'SATU') : '';
    if (t >= pg) s += pagarP(330, 750, 850, 1.9, i => pop(t, pg + i * .06, .2)) + silang(540, 720, pop(t, w(3), .2), 1.7);
    s += cop(540, 700, t, sl, 'SILAP BESAR!', DARAH, 102, -5);
    return s + barisB(t, 1352, .47, { f: () => t > sl ? { expr: 'surprised' } : {} });
  }
  if (t < an - .05) {
    const n = Math.max(1, Math.floor(lerp(1, 20.99, seg(t, th, w(10))))), q = (t * 9) % 1;
    let s = rays(t * 12, '#CFE2FF', '#A9CBFF');
    s += G(540, 800, pop(t, th - .05, .22) * (1 + .1 * punch(t, w(10))), kotak(640, 660, '#fff', INK, 40, 14) + `<path d="M-320,-170 V-290 q0,-40 40,-40 H280 q40,0 40,40 V-170 Z" fill="${DARAH}" stroke="${INK}" stroke-width="14"/>${T(0, -212, 'TAHUN KE', 92, '#fff')}` + [-180, 180].map(k => `<rect x="${k - 18}" y="-376" width="36" height="92" rx="18" fill="#D9DEE6" stroke="${INK}" stroke-width="9"/>`).join('') + T(0, 200, n, 370, INK) + (n < 20 ? `<path d="M-306,${f(lerp(300, -150, q))} H306 V316 H-306 Z" fill="#F3ECD9" opacity="${f((1 - q) * 6) / 10}"/>` : ''), Math.sin(t * 20) * 1.5);
    return s + burst(540, 800, t, w(10), YEL, 380, 22);
  }
  const g = t > gd - .1, k = Math.sin(t * 34) * (g ? 7 : 3), m = easeOut(seg(t, an - .05, an + .25));
  let s = rays(t * 9, '#FFD0C4', '#FFA894');
  s += kilat(540, 850, pop(t, w(12), .2) * (1.35 + .1 * Math.sin(t * 22)), 6);
  s += anakUda({ x: lerp(-200, 255, m) + k, y: 1330, s: .93, expr: 'angry', look: [1, 0], front: [130, -40 + Math.sin(t * 16) * 18, -1], back: [-60, 90, 1] });
  s += anakBongsu({ x: lerp(1280, 825, m) - k, y: 1330, s: .93, flip: true, expr: 'angry', look: [1, 0], front: [130, -40 - Math.sin(t * 16) * 18, -1], back: [-60, 90, 1] });
  return s + cop(540, 545, t, gd, 'BERGADUH!', DARAH, 108, -4);
}
function lotDua(t, merah = 0) {             // dua lot bersebelahan, garis sempadan di tengah
  let s = kampung(t * 2);
  s += `<path d="M0,1184 H560 L500,1400 H0 Z" fill="${merah > 0 ? mixHex('#C6E59A', '#F59A8B', merah) : '#C6E59A'}"/><path d="M560,1184 H1080 V1400 H500 Z" fill="#8FD0A2"/>`;
  return s + `<path d="M560,1184 L500,1400" stroke="#fff" stroke-width="16" stroke-dasharray="30 16"/>`;
}
// Dua lot dari sudut lain: lot Uda di belakang, lot Bongsu di depan, pagar di tengah
const lotBelah = t => kampung(t * 2) + `<rect y="1184" width="1080" height="146" fill="#C6E59A"/><rect y="1328" width="1080" height="72" fill="#8FD0A2"/><path d="M0,1328 H1080" stroke="#fff" stroke-width="12" stroke-dasharray="30 16"/>`;
const papanLot = (x, y, p, a, b, col) => G(x, y, p, `<path d="M0,40 V700" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>${kotak(290, 128, col, INK, 18, 9)}${T(0, -10, a, 40, '#fff')}${T(0, 40, b, 50, '#fff')}`);
function s2(t, w) {                         // pisang lajak, bangsal masuk tanah orang
  const pi = w(3), lj = w(5), bs = w(10), ms = w(12), mk = w(13);
  let s = lotDua(t, t > mk ? .6 + .4 * Math.sin(t * 12) : 0);
  s += papanLot(260, 500, pop(t, .05, .22), 'LOT', 'UDA', '#C98F45') + papanLot(880, 500, pop(t, .15, .22), 'LOT', 'BONGSU', '#8E6BC9');
  s += G(560, 640, pop(t, w(1), .2), `<path d="M0,-130 V540" stroke="${DARAH}" stroke-width="12" stroke-dasharray="26 18" stroke-linecap="round"/>`) + G(560, 470, pop(t, w(1), .2), tanda(0, 0, 1, 'SEMPADAN', DARAH, 38));
  const ay = Math.sin(t * 3) * 3;
  s += pisang(985, 1215, pop(t, pi, .22), 1.12, ay) + pisang(700, 1215, pop(t, pi + .16, .22), 1.12, -ay);
  const l = pop(t, lj, .24); s += pisang(445, 1225, l, 1.12, ay) + burst(445, 950, t, lj, YEL, 150, 14);
  if (t > bs) { const p = dropP(t, bs, w(11) - bs + .05); s += `<g transform="translate(${f(shake(t, w(11) + .05, 9))},0)">${bangsal(228, lerp(500, 1240, p), 1.0, p < 1 ? 1.06 : 1 - .16 * punch(t, w(11) + .05, 1, 9))}</g>`; }
  const jl = t < bs ? 850 : lerp(850, 560, easeOut(seg(t, bs, w(11))));
  s += anakBongsu({ x: jl, y: 1350 + hop(t, 10, 14), s: .6, flip: true, expr: t > ms ? 'grin' : 'confident', look: [.8, -.2], front: [120, -60 + Math.sin(t * 13) * 26, -1] });
  s += cop(560, 740, t, w(6), 'SIKIT JE...', JINGGA, 84, -4).replace(/^<g/, `<g opacity="${t > bs - .1 ? 0 : 1}"`);
  return s + cop(540, 740, t, mk, 'TANAH ORANG!', DARAH, 104, -5);
}
function s3(t, w) {                         // bertekak berebut pisang
  const a = w(3), b = w(10), ia = w(7), j = Math.sin(t * 15) * 16;
  let s = rays(t * 7, '#FFDCCF', '#FFBCA8') + `<rect y="1180" width="1080" height="220" fill="#A9D67F"/><path d="M0,1180 H1080" stroke="${INK}" stroke-width="7"/>`;
  const cu = t < ia ? 1 : 0;
  s += anakUda({ x: 250 + j * .6, y: 1318, s: .92, tilt: -5, expr: cu ? 'angry' : 'surprised', look: [1, 0], front: [176, 66, -1], back: [-90, 40, 1] });
  s += anakBongsu({ x: 830 + j * .6, y: 1318, s: .92, flip: true, tilt: -5, expr: 'angry', look: [1, 0], front: [176, 66, -1], back: [-90, 40, 1] });
  s += tandan(540 + j, 1040, 1.25, 90 + j * .3);
  s += bual(372, 500, pop(t, a, .2) * (1 - seg(t, ia - .1, ia)), ['INI TANAH', 'MAK AKU!'], 270, 705, DARAH, 92);
  s += bual(640, 500, pop(t, b, .2), ['DAH 20 TAHUN', 'AKU GUNA!'], 810, 712, INK, 84);
  return s;
}
function s4(t, w) {                         // neraca: lama guna lawan geran
  const lm = w(1), gr = w(4), ik1 = w(9), bk = w(11), P = [540, 470];
  let s = rays(t * 2.5, '#CFE2FF', '#A9CBFF') + `<rect y="1180" width="1080" height="220" fill="#B9A78C"/><path d="M0,1180 H1080" stroke="${INK}" stroke-width="7"/>`;
  const a = lerp(-13 * backOut(seg(t, lm, lm + .4)) + 6 * backOut(seg(t, gr, gr + .4)), 15, backOut(seg(t, ik1, ik1 + .45))) + Math.sin(t * 4) * 1.2, r = a * Math.PI / 180, L = 285;
  s += `<path d="M540,470 V1150" stroke="${INK}" stroke-width="42" stroke-linecap="round"/><path d="M540,470 V1150" stroke="${YEL}" stroke-width="22" stroke-linecap="round"/><path d="M400,1186 Q540,1080 680,1186 Z" fill="${YEL}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`;
  const E = k => [P[0] + k * L * Math.cos(r), P[1] + k * L * Math.sin(r)], B1 = E(-1), B2 = E(1);
  s += `<path d="M${f(B1[0])},${f(B1[1])} L${f(B2[0])},${f(B2[1])}" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M${f(B1[0])},${f(B1[1])} L${f(B2[0])},${f(B2[1])}" stroke="${YEL}" stroke-width="20" stroke-linecap="round"/><circle cx="540" cy="470" r="32" fill="${DARAH}" stroke="${INK}" stroke-width="11"/>`;
  const dulang = ([x, y], isi) => `<g transform="translate(${f(x)},${f(y)})"><path d="M0,0 L-150,400 M0,0 L150,400" stroke="${INK}" stroke-width="9"/>${isi}<path d="M-172,396 H172 Q140,462 0,462 Q-140,462 -172,396 Z" fill="#D9DEE6" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/></g>`;
  s += dulang(B1, G(0, 268, pop(t, lm, .24), kotak(240, 240, '#fff', INK, 22, 10) + `<path d="M-120,-56 V-98 q0,-22 22,-22 H98 q22,0 22,22 V-56 Z" fill="${JINGGA}" stroke="${INK}" stroke-width="10"/>${T(0, -70, 'DAH GUNA', 40, '#fff')}${T(0, 48, '20', 120, INK)}${T(0, 98, 'TAHUN', 48, INK)}`) + silang(0, 268, pop(t, bk, .2), 1.15));
  s += dulang(B2, geranK(0, 250, pop(t, gr, .24) * (1.16 + .1 * punch(t, ik1)), 3) + (t > ik1 ? G(105, 350, pop(t, ik1 + .1, .2) * 2.3, tick) : ''));
  s += anakBongsu({ x: 130, y: 1356, s: .5, expr: t > ik1 ? 'sad' : 'confident', look: [.7, -.8], ...(t > ik1 ? { front: [36, -96, 1], back: [-36, -96, -1] } : {}) });
  s += anakUda({ x: 950, y: 1356 + (t > ik1 ? hop(t, 11, 18) : 0), s: .5, expr: t > ik1 ? 'grin' : 'surprised', look: [-.7, -.8], ...(t > ik1 ? cheer(t) : {}) });
  s += cop(540, 1262, t, w(6), 'TETAP TANAH ORANG', DARAH, 68, -3).replace(/^<g/, `<g opacity="${t > ik1 - .06 ? 0 : 1}"`);
  return s + cop(540, 1262, t, ik1, 'IKUT GERAN!', GREEN, 104, -4) ;
}
function s5(t, w) {                         // batu sempadan hilang + denda
  const hl = w(4), ig = w(6), al = w(8), rs = w(10), dn = w(14), rm5 = w(16);
  let s = lotDua(t);
  if (t < ig - .05) {
    const c = Math.sin(t * 5) * 60;
    s += `<ellipse cx="540" cy="1290" rx="120" ry="34" fill="#8A5A3B" stroke="${INK}" stroke-width="9"/><path d="M462,1286 V1040 H618 V1286" stroke="${DARAH}" stroke-width="12" stroke-dasharray="24 16" fill="#fff" fill-opacity=".45" stroke-linejoin="round"/>` + G(540, 1170, pop(t, w(3), .2), T(0, 60, '?', 190, DARAH, 'stroke="#fff" stroke-width="22" paint-order="stroke" stroke-linejoin="round"'), Math.sin(t * 10) * 8);
    s += anakBongsu({ x: 190, y: 1340, s: .74, expr: t > hl ? 'surprised' : 'confident', look: [.8, .4], front: [140, 60 + c * .2, -1] }) + G(190 + 192 * .74 + 44, 1340 + (-299 + c * .2) * .74 - 40, 1, `<path d="M-44,44 L-8,8" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><circle cx="34" cy="-34" r="58" fill="#D8F0FF" fill-opacity=".75" stroke="${INK}" stroke-width="16"/>`);
    s += anakUda({ x: 890, y: 1340, s: .74, flip: true, expr: t > hl ? 'surprised' : 'smile', look: [.8, .3], ...(t > hl ? { front: [36, -96, 1], back: [-36, -96, -1] } : {}) });
    return s + cop(540, 580, t, hl, 'DAH HILANG!', DARAH, 112, -5);
  }
  const kd = (x, tj, p, isi) => G(x, 600, p, kotak(420, 440, '#fff', INK, 32, 12) + isi + T(0, 190, tj, 62, DARAH));
  s += kd(300, 'ALIH', pop(t, al - .08, .24), `<g transform="translate(${f(26 * Math.sin(t * 7))},0)">${batu(-20, 92, 1.35, { rot: 12 })}</g><path d="M70,-120 h64 v-26 l54,48 l-54,48 v-26 h-64 Z" fill="${JINGGA}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`);
  s += kd(780, 'ROSAKKAN', pop(t, rs - .08, .24), batu(-10, 92, 1.35, { retak: true }) + burst(0, -40, t, rs, YEL, 90, 12));
  if (t < rs && t < al - .08) s += batu(540, 860, 2.1);
  s += silang(300, 560, pop(t, w(12), .2), 1.1) + silang(780, 560, pop(t, w(12) + .12, .2), 1.1);
  const n = Math.round(5000 * easeOut(seg(t, rm5, w(18)))), q = pop(t, dn, .24);
  s += anakBongsu({ x: 108, y: 1356, s: .48, expr: t > dn ? 'sad' : 'surprised', look: [.6, -.8] }) + anakUda({ x: 972, y: 1356, s: .48, expr: 'surprised', look: [-.6, -.8] });
  s += G(540, 1010, q * .84 * (1 + .1 * punch(t, w(18))), kotak(760, 270, DARAH, INK, 36, 14) + T(0, -48, 'DENDA SAMPAI', 70, '#fff') + T(0, 92, t > rm5 ? rm(n) : 'RM ? ? ?', 136, YEL, `stroke="${INK}" stroke-width="16" paint-order="stroke" stroke-linejoin="round"`), -2.5) + burst(540, 1010, t, w(18), YEL, 390, 22);
  return s;
}
function s6(t, w) {                         // tiga langkah, baru pagar
  const L = [[w(4), 'LAPOR PEJABAT TANAH', UNGU], [w(8), 'JURUUKUR BERLESEN', BIRU], [w(12), 'SEMAK PERMIT MAJLIS', JINGGA]], br = w(16), pg = w(17);
  let s = lotBelah(t);
  L.forEach(([a, tx, c], i) => {
    const y = 442 + i * 154, sd = t > (i < 2 ? L[i + 1][0] : br);
    s += G(540, y, pop(t, a - .04, .24) * (1 + .05 * punch(t, a)), kotak(900, 138, '#fff', INK, 34, 11) + `<circle cx="-372" r="50" fill="${c}" stroke="${INK}" stroke-width="10"/>${T(-372, 26, i + 1, 74, '#fff')}<text x="-296" y="19" font-size="54" font-weight="700" fill="${INK}" font-family="${FONT}">${tx}</text>` + (sd ? `<g transform="translate(394,0) scale(${f(pop(t, i < 2 ? L[i + 1][0] : br, .2) * 170) / 100})">${tick}</g>` : ''));
  });
  const ju = w(10) - .15, x = lerp(1300, 610, easeOut(seg(t, ju, ju + .5))), gl = t > br;
  s += anakUda({ x: 170, y: 1276 + (gl ? hop(t, 11, 20) : 0), s: .6, expr: gl ? 'grin' : 'smile', look: [.6, -.7], ...(gl ? cheer(t) : {}) });
  const jb = anakBongsu({ x: 915, y: 1370 + (gl ? hop(t + .2, 11, 20) : 0), s: .64, expr: gl ? 'grin' : 'smile', look: [-.6, -.7], ...(gl ? cheer(t + .1) : {}) });
  if (t > ju) s += man({ shirt: JINGGA, pants: '#34425A', hat: true, x, y: 1276 + hop(t, 12, t < ju + .5 ? 16 : 4), s: .6, flip: true, expr: gl ? 'grin' : 'confident', look: [.7, 0], front: [130, 20, -1] }).svg + teodolit(x - 150, 1300, .62);
  if (t > pg - .1) s += pagarP(0, 1080, 1340, 1.05, i => pop(t, pg - .1 + i * .045, .18));
  return s + jb;
}
function senja(t) { return kampung(t).replace('#BFE6FF', '#FFC58A') + `<rect width="1080" height="1400" fill="#F08A4B" opacity=".14"/>`; }
function s7(t, w) {                         // Uda tua menasihati
  const jl = easeIO(seg(t, w(1), w(5) + .4)), a = w(7), b = w(11), x = lerp(-190, 540, jl), y = 1306 + (jl < 1 ? -Math.abs(Math.sin(t * 5)) * 10 : 0);
  let s = senja(t);
  const lunak = t > w(9);
  s += anakUda({ x: 160, y: 1346, s: .6, expr: lunak ? 'sad' : t > w(4) ? 'surprised' : 'angry', look: [.8, -.3] });
  s += anakBongsu({ x: 920, y: 1346, s: .6, flip: true, tilt: lunak ? 7 : 0, expr: lunak ? 'sad' : t > w(4) ? 'surprised' : 'angry', look: [.8, lunak ? .5 : -.3] });
  const U = udaTua({ x, y, s: .88, expr: t > b ? 'happy' : t > a ? 'sad' : 'tired', look: [Math.sin(t * 1.6) * .7, 0], tilt: 3 + Math.sin(t * 2) * 1.5, front: [66, 118, -1], back: t > b ? [-150, 10 + Math.sin(t * 4) * 10, 1] : [-26, 150, 1] }), h = U.hand(U.AF);
  s += tongkat(h[0], h[1], 1310) + U.svg;
  s += airmata(x, y, .88, t, b).replace(/scale\(/g, 'scale(');
  s += bual(540, 500, pop(t, a, .24) * (1 - seg(t, b - .12, b - .02)), ['PAGAR BUKAN', 'SEBAB BENCI'], 540, 708, DARAH, 84);
  return s + bual(540, 500, pop(t, b, .24), ['SUPAYA ANAK CUCU', 'TAK BERGADUH'], 540, 708, GREEN, 76);
}
function s8(t, w) {                         // pagar siap, ada pintu
  const kn = w(2), jm = w(6), pg = w(7), pt = w(12), jt = w(13), bk = w(16), sd = w(18), o = easeIO(seg(t, bk, bk + .5));
  let s = lotBelah(t) + confetti(t, sd, 56, 540, 700);
  const m = easeIO(seg(t, bk + .15, sd)), g = t > jm, y = 1272, yb = 1370, hh = [150, 40, -1];
  s += G(540, 730, pop(t, sd - .1, .26) * (1.05 + .08 * Math.abs(Math.sin(t * 8))), `<g>${hati(0, 0, 1, '')}</g>`);
  s += udaTua({ x: 150, y, s: .57, expr: 'grin', look: [.6, 0], ...(t > bk ? cheer(t, 9) : {}) }).svg;
  const muka = t < jm ? 'smile' : 'grin';
  s += anakUda({ x: lerp(345, 455, m), y: y + (m > 0 && m < 1 ? hop(t, 13, 12) : 0), s: .57, expr: muka, look: [.7, 0], ...(m > 0 ? { front: hh } : {}) });
  if (t > pg - .05) {
    s += pagarP(0, 382, 1340, 1.05, i => pop(t, pg + (2 - i) * .05, .2)) + pagarP(698, 1080, 1340, 1.05, i => pop(t, pg + i * .05, .2));
    const p = pop(t, pt - .05, .24), daun = k => `<g transform="translate(${540 + k * 158},1342) scale(${f((k * -1) * lerp(1, .22, o) * p * 100) / 100},${f(p * 100) / 100})"><path d="M0,0 V-150 Q76,-196 152,-150 V0 Z" fill="${YEL}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><path d="M50,-4 V-170 M102,-4 V-170 M4,-60 H148" stroke="${INK}" stroke-width="8"/><circle cx="132" cy="-86" r="10" fill="${INK}"/></g>`;
    if (p > 0) s += daun(-1) + daun(1) + burst(540, 1240, t, pt, YEL, 170, 16);
  }
  s += anakBongsu({ x: lerp(715, 672, m), y: yb + (m > 0 && m < 1 ? hop(t, 13, 12) : 0), s: .64, flip: true, expr: muka, look: [.7, 0], ...(m > 0 ? { front: [140, -20, -1] } : {}) });
  s += bongsuTua({ x: 935, y: yb + hop(t, t < jm ? 15 : 8, t < jm ? 14 : 8), s: .64, flip: true, expr: 'grin', look: [.6, 0], ...(t > kn && t < jm ? { front: [120, -110 + Math.sin(t * 14) * 18, -1], back: [-60, 60, 1] } : t > bk ? cheer(t, 9) : {}) });
  s += bual(610, 620, pop(t, kn, .22) * (1 - seg(t, jm - .1, jm)), ['KAN AKU', 'DAH CAKAP!'], 915, 950, INK, 90);
  s += cop(540, 560, t, pt, 'ADA PINTU!', JINGGA, 112, -4).replace(/^<g/, `<g opacity="${t > jt - .06 ? 0 : 1}"`);
  s += cop(540, 560, t, jt, 'PAGAR JAGA TANAH', BIRU, 76, -3).replace(/^<g/, `<g opacity="${t > bk - .06 ? 0 : 1}"`);
  return s + cop(540, 530, t, bk, 'PINTU JAGA SAUDARA', GREEN, 68, 3);
}
function s9(t, w) {                         // komen + follow
  const c = w(7), fo = w(11) + .1, on = t > fo;
  let s = rays(t * 4) + confetti(t, fo, 60, 540, 960);
  const taip = t < w(3) ? 'Belum ada pagar...' : 'Dah pasang, siap pintu!', n = t < w(3) ? Math.floor(clamp((t - w(0)) / (w(3) - w(0) - .2)) * taip.length) : Math.floor(clamp((t - w(3)) / (w(7) - .1 - w(3))) * taip.length), kur = Math.floor(t * 4) % 2 ? '|' : '';
  s += G(540, 560, pop(t, .02, .26) * (1 + .05 * punch(t, c)), `<path d="M-400,-125 H400 q40,0 40,40 V85 q0,40 -40,40 H-190 L-270,196 L-280,125 H-400 q-40,0 -40,-40 V-85 q0,-40 40,-40 Z" fill="#fff" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><circle cx="-350" r="52" fill="#BFE6FF" stroke="${INK}" stroke-width="9"/><g transform="translate(-350,34) scale(.16)">${house(0, 0, 1)}</g><text x="-274" y="-22" font-size="38" font-weight="700" fill="#8A8178" font-family="${FONT}">Komen kau</text><text x="-274" y="46" font-size="60" font-weight="700" fill="${INK}" font-family="${FONT}">${taip.slice(0, n)}${kur}</text>`, -1.5) + burst(540, 560, t, c, YEL, 420, 20);
  s += G(540, 855, .95 * pop(t, w(9), .24) * (1 + .2 * punch(t, fo, 1, 7) + (on ? 0 : .04 * Math.sin(t * 13))), `<rect x="-235" y="-62" width="470" height="124" rx="62" fill="${on ? GREEN : MERAH}" stroke="${INK}" stroke-width="10"/>${T(0, 26, on ? '✓ FOLLOWING' : '+ FOLLOW', on ? 58 : 76, '#fff')}`) + burst(540, 855, t, fo, YEL, 270, 20);
  const tpk = seg(t, fo - .35, fo), hv = 1 - seg(t, fo + .25, fo + .45);
  if (tpk > 0 && hv > 0) s += `<g transform="translate(${f(lerp(760, 620, easeOut(tpk)))},${f(lerp(1110, 893, easeOut(tpk)))}) rotate(-18)" opacity="${f(hv * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
  if (t < w(9)) s += G(540, 810 + Math.abs(Math.sin(t * 7)) * 34, pop(t, c, .24), `<path d="M-46,-90 H46 V6 H94 L0,94 L-94,6 H-46 Z" fill="${MERAH}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`);
  s += [o => udaTua(o).svg, anakUda, along, anakBongsu, bongsuTua].map((fn, i) => { const x = 150 + i * 195; return fn({ x, y: 1350 + hop(t + i * .11, 10, on ? 30 : 16), s: .54, expr: 'grin', look: [(540 - x) / 500, -.6], ...(on ? cheer(t + i * .1, 13) : { front: [100, -120 + Math.sin(t * 13 + i) * 22, -1] }) }); }).join('');
  s += pagarP(20, 1060, 1396, .95, () => 1);
  return s;
}

/* ---------- kad atas: [indeks perkataan, html] ---------- */
const two = (a, b, col, z = 98) => `<div style="font-size:58px">${a}</div><div style="font-size:${z}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('HATI SATU...', 'PAGAR TAK PAYAH?', MERAH, 84)], [7, () => two('LEPAS TU...', '20 TAHUN KEMUDIAN', BIRU, 78)], [11, () => two('ANAK-ANAK PULA', 'BERGADUH!', DARAH)]],
  [[-1, () => two('MULA-MULA', 'POKOK PISANG', GREEN, 92)], [10, () => two('LEPAS TU', 'BINA BANGSAL', JINGGA, 92)], [13, () => two('DAH MASUK', 'TANAH ORANG!', DARAH, 92)]],
  [[-1, () => two('ANAK UDA MARAH', 'TANAH MAK AKU!', DARAH, 84)], [7, () => two('ANAK BONGSU JAWAB', 'DAH LAMA GUNA!', UNGU, 84)]],
  [[-1, () => two('GUNA LAMA', 'JADI HAK MILIK?', BIRU, 88)], [4, () => two('TANAH ORANG', 'TETAP TANAH ORANG', DARAH, 76)], [9, () => two('IKUT GERAN', 'BUKAN IKUT LAMA', GREEN, 82)]],
  [[-1, () => two('BATU SEMPADAN', 'DAH HILANG!', DARAH)], [6, () => two('JANGAN SENGAJA', 'ALIH / ROSAKKAN', DARAH, 84)]],
  [[-1, () => two('BUAT MACAM NI', '3 LANGKAH', BIRU)], [16, () => two('BARU', 'PASANG PAGAR!', GREEN, 92)]],
  [[-1, () => two('UDA DATANG', 'PERLAHAN...', UNGU)], [7, () => two('PAGAR', 'BUKAN SEBAB BENCI', RED, 78)], [11, () => two('SUPAYA', 'TAK BERGADUH', GREEN, 92)]],
  [[-1, () => two('BONGSU GELAK', 'KAN DAH CAKAP!', UNGU, 86)], [6, () => two('JOM PASANG PAGAR', 'TAPI ADA PINTU', JINGGA, 88)], [13, () => two('PAGAR JAGA TANAH', 'PINTU JAGA SAUDARA', GREEN, 74)]],
  [[-1, () => two('TANAH KELUARGA KAU', 'DAH ADA PAGAR?', BIRU, 88)], [9, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH, 94)]],
];
const CAPS = [
  [[0, 'Hati satu'], [2, '<b>pagar tak payah?</b>'], [5, '<b>SILAP BESAR!</b>'], [7, '<b>20 tahun</b> kemudian'], [11, 'anak-anak pula'], [13, 'yang <b>BERGADUH!</b>']],
  [[0, 'Mula-mula'], [1, 'anak <b>Bongsu</b>'], [3, 'tanam pisang'], [5, '<b>lajak</b> sikit je'], [8, 'Lepas tu'], [10, 'bina <b>bangsal</b>'], [12, 'Dah masuk tanah'], [15, '<b>anak Uda!</b>']],
  [[0, 'Anak Uda marah:'], [3, 'Ini tanah'], [5, '<b>MAK AKU!</b>'], [7, 'Anak Bongsu jawab:'], [10, 'Dah <b>20 tahun</b>'], [14, '<b>aku guna!</b>']],
  [[0, 'Hakikatnya'], [1, 'guna lama pun'], [4, 'tanah orang'], [6, '<b>tetap tanah orang</b>'], [9, '<b>IKUT GERAN!</b>'], [11, 'bukan ikut <b>lama!</b>']],
  [[0, 'Cari batu sempadan'], [3, '<b>dah hilang pula!</b>'], [6, '<b>INGAT!</b>'], [7, 'sengaja <b>alih</b>'], [9, 'atau <b>rosakkan</b>'], [11, 'batu sempadan'], [13, 'boleh <b>DIDENDA</b>'], [15, 'sampai <b>RM5,000!</b>']],
  [[0, 'Jadi, buat macam ni'], [4, '<b>SATU</b>'], [5, 'lapor <b>pejabat tanah</b>'], [8, '<b>DUA</b>'], [9, 'panggil <b>juruukur</b>'], [11, '<b>berlesen</b>'], [12, '<b>TIGA</b>'], [13, 'semak <b>permit majlis</b>'], [16, 'Baru <b>pasang pagar!</b>']],
  [[0, 'Uda yang dah tua'], [4, 'datang perlahan'], [6, 'Katanya:'], [7, 'Pagar bukan'], [9, 'sebab <b>benci</b>'], [11, 'Pagar, supaya'], [13, '<b>anak cucu</b>'], [15, '<b>tak bergaduh</b>']],
  [[0, 'Bongsu gelak:'], [2, 'Kan aku <b>dah cakap!</b>'], [6, 'Jom <b>pasang pagar</b>'], [9, 'Tapi kita letak'], [12, '<b>PINTU!</b>'], [13, 'Pagar jaga <b>tanah</b>'], [16, 'Pintu jaga <b>saudara!</b>']],
  [[0, 'Tanah keluarga kau'], [3, 'dah ada <b>pagar</b> belum?'], [7, '<b>KOMEN SEKARANG!</b>'], [9, 'Jangan lupa'], [11, '<b>FOLLOW TAU!</b>']],
];
const REKA = 'Kisah rekaan untuk pengajaran.', UMUM = 'Info umum, bukan nasihat undang-undang.<br>';
const DISC = [REKA, REKA, REKA, 'KTN s.341: menduduki tanah orang, berapa lama pun,<br>tidak menghapuskan hak pemilik berdaftar.',
  'KTN s.403: sengaja, tanpa kebenaran Pengarah Ukur.<br>Boleh juga diperintah bayar kos membaiki.', UMUM + 'Syarat permit pagar berbeza ikut majlis tempatan.', REKA, REKA, 'Jangan kongsi nombor geran atau maklumat peribadi.'];
const HITS = [[5, 10, 14], [5, 11, 13], [3, 5, 10, 15], [4, 9, 11], [4, 10, 14, 18], [4, 8, 12, 17], [7, 11], [2, 7, 12, 18], [7, 11]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9];
const WORDS = [15, 17, 16, 14, 19, 19, 17, 19, 13];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });

const $ = id => document.getElementById(id);
const cache = {};
function setHTML(id, html) { if (cache[id] !== html) { $(id).innerHTML = html; cache[id] = html; } }
$('stage').style.background = '#FFE9A8';
setHTML('tag', 'KISAH TANAH · BAHAGIAN 3' + (devicePixelRatio < 1 ? ' · PREVIEW' : ''));
{ // jalur songket
  let s = `<rect width="1080" height="46" fill="#8E2B3A"/><path d="M0,5 H1080 M0,41 H1080" stroke="#F2C14E" stroke-width="4"/>`;
  for (let x = 20; x < 1080; x += 40) s += `<path d="M${x},10 l13,13 l-13,13 l-13,-13 Z" fill="#F2C14E"/><path d="M${x},18 l5,5 l-5,5 l-5,-5 Z" fill="#8E2B3A"/><circle cx="${x + 20}" cy="23" r="3.5" fill="#F2C14E"/>`;
  setHTML('songket', s);
}

window.renderAt = function (T0) {
  const gt = clamp(T0, 0, TOTAL - 1e-4);
  let i = 0; while (i < FN.length - 1 && gt >= STARTS[i + 1]) i++;
  const t = gt - STARTS[i], w = k => k < 0 ? 0 : FIT[i].words[k][0];
  const hit = HITS[i].reduce((m, k) => Math.max(m, punch(t, w(k) + .05, 1, 7)), 0), cut = i ? 1 - easeOut(clamp(t / .28)) : 0;
  const z = 1.045 + .05 * (t / DUR[i]) + .075 * hit + .16 * cut, dx = Math.sin(t * 75) * 13 * hit, dy = Math.cos(t * 63) * 11 * hit;
  $('stage').innerHTML = `<g transform="translate(${f(540 + dx)},${f(1000 + dy)}) scale(${z.toFixed(4)}) rotate(${f(cut * (i % 2 ? 5 : -5))}) translate(-540,-1000)">${FN[i](t, w)}</g>` + speed(t, Math.max(hit * .8, cut));
  let hd = HEAD[i][0], h0 = i ? .02 : -1;
  for (const x of HEAD[i]) if (x[0] >= 0 && t >= w(x[0]) - .02) { hd = x; h0 = w(x[0]) - .02; }
  setHTML('header', hd[1](t, w));
  $('header').style.transform = `translateX(-50%) scale(${(pop(t, h0, .28) * (1 + .06 * hit)).toFixed(3)}) rotate(${(Math.sin(t * 5) * .8).toFixed(2)}deg)`;
  let cap = '', c0 = 0;
  for (const [k, txt] of CAPS[i]) if (t >= w(k) - .04) { cap = txt; c0 = w(k) - .04; }
  setHTML('caption', cap);
  $('caption').style.transform = `scale(${(cap ? .7 + .3 * backOut(clamp((t - c0) / .16)) : 1).toFixed(3)}) rotate(${(Math.sin(c0 * 9) * 1.6).toFixed(2)}deg)`;
  setHTML('disc', DISC[i]);
};
window.TOTAL = TOTAL;
if (!window.__CAPTURE__) {
  const t0 = performance.now();
  const loop = () => { renderAt(((performance.now() - t0) / 1000) % TOTAL); requestAnimationFrame(loop); };
  document.fonts.ready.then(loop);
}
