// LPPSA lawan SJKP: perlawanan 4 pusingan di depan KLCC. Watak kak bertudung dan encik bersongkok daripada video 6.
// w(i) = saat perkataan ke-i dalam babak itu. Fakta dan sumber dalam README.md.
// look: [x, y, 1] -> mulut watak itu bergerak ikut suara.

/* ---------- watak ---------- */
const sarung = (svg, col) => svg.replace(/<circle cx="(\S+?)" cy="(\S+?)" r="17" fill="#fff"[^>]*\/>/g, (_, x, y) => `<g transform="translate(${x},${y})"><circle r="37" fill="${col}" stroke="${INK}" stroke-width="7"/><path d="M-20,-22 q12,-12 28,-6" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/><path d="M-26,22 q26,16 52,0" stroke="${INK}" stroke-width="6" fill="none"/></g>`);
const kak = o => { const g = woman(o).svg; return o.sarung ? sarung(g, BIRU) : g; };
const encik = o => { const g = man({ shirt: '#2E8B7A', pants: '#2E8B7A', hat: 'songkok', sampin: true, ...o }).svg; return o.sarung ? sarung(g, MERAH) : g; };
const pegawai = o => man({ shirt: '#5E8FC9', pants: '#2F3A52', tie: '#2F3A52', ...o }).svg;
const rider = o => man({ shirt: '#2EB872', pants: '#3B4252', hat: true, ...o }).svg;
const peniaga = o => woman({ hijab: '#F3B6C2', hijabD: '#DB93A3', skirt: '#8A5A8C', ...o }).svg;
const freelancer = o => man({ shirt: JINGGA, pants: '#4A5A6A', cermin: false, ...o }).svg;
const atok = o => man({ shirt: '#2E8B7A', pants: '#2E8B7A', sampin: true, hat: 'songkok', topi: '#FFFDF6', misai: '#F1ECE2', janggut: '#F1ECE2', ...o }).svg;
const opah = o => woman({ kaca: true, hijab: '#C9B6E8', hijabD: '#A48CD0', skirt: '#8A5A8C', ...o }).svg;

/* ---------- gerakan ---------- */
const goyang = t => Math.sin(t * 9) * 4;
const tunjuk = (t, k = 0) => ({ front: [130, -90 + Math.sin(t * 11 + k) * 22, -1], back: [-80, 40, 1], tilt: goyang(t + k) });
const pegang = t => ({ front: [36, -96, 1], back: [-36, -96, -1], tilt: goyang(t) });
const tepuk = t => { const q = Math.abs(Math.sin(t * 13)) * 34; return { front: [16 + q, 26, 1], back: [-16 - q, 26, -1], tilt: goyang(t) }; };
const tumbuk = (t, k = 0) => { const a = Math.max(0, Math.sin(t * 13 + k)), b = Math.max(0, -Math.sin(t * 13 + k)); return { front: [56 + 135 * a, -36 - 46 * a, 1], back: [70 + 190 * b, -30 - 50 * b, 1], tilt: 5 * a - 5 * b, sarung: true }; };

/* ---------- alat ---------- */
const kad = (x, y, p, txt, sub, col, rot, k = 1) => G(x, y, p * k, `<rect x="-207" y="-108" width="430" height="240" rx="38" fill="#000" opacity=".16"/><rect x="-215" y="-120" width="430" height="240" rx="38" fill="#fff" stroke="${INK}" stroke-width="11"/><rect x="-195" y="-100" width="390" height="200" rx="26" fill="none" stroke="${col}" stroke-width="9"/>${T(0, sub ? 18 : 42, txt, 122, col)}${sub ? T(0, 74, sub, 42, INK) : ''}`, rot);
const vs = (x, y, p, t) => { let d = ''; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, r = i % 2 ? 92 : 138; d += `${i ? 'L' : 'M'}${f(Math.cos(a) * r)},${f(Math.sin(a) * r)} `; }
  return G(x, y, p, `<path d="${d}Z" fill="${YEL}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>${T(0, 36, 'VS', 108, INK)}`, Math.sin(t * 8) * 8); };
const merahL = a => `<rect x="-200" y="-200" width="1480" height="1800" fill="${DARAH}" opacity="${f(a * 100) / 100}"/>`;
const pucat = a => `<rect x="-200" y="-200" width="1480" height="1800" fill="#EAF6FF" opacity="${f(a * 100) / 100}"/>`;      // KLCC dipudarkan sedikit bila banyak maklumat
const hentak = (t, h) => t < h - .02 ? 0 : 1 + 1.5 * (1 - easeOut(clamp((t - h) / .16)));
const papan = (x, y, p, txt, col, sz, rot = 0) => { const wd = txt.length * sz * .64 + 70; return G(x, y, p, kotak(wd, sz * 1.7, col, INK, 28, 11) + T(0, sz * .36, txt, sz, '#fff'), rot); };
const betul = (x, y, p, r = 90) => G(x, y, p, `<circle r="${r}" fill="#2EB872" stroke="${INK}" stroke-width="13"/><path d="M${-r * .45},${r * .04} L${-r * .12},${r * .38} L${r * .48},${-r * .36}" stroke="#fff" stroke-width="${r * .26}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
const soal = (t, arr) => arr.map(([x, y, z], i) => G(x, y + Math.sin(t * 7 + i * 2) * 20, 1, T(0, z * .36, '?', z * 1.8, i % 2 ? MERAH : BIRU, garisLuar), Math.sin(t * 6 + i) * 16)).join('');
const terbang = (t, t0, x0, y0, x1, y1, n = 7) => { let s = ''; for (let i = 0; i < n; i++) { const q = ((t - t0) * 1.35 + i / n) % 1; if ((t - t0) * 1.35 + i / n < 1 && i / n > (t - t0) * 1.35) continue; s += bill(lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(q * Math.PI) * 170, 160, t * 90 + i * 40, t * 8 + i); } return s; };
const bangunan = (x, s, p, nama, col, tcol = '#fff') => p <= 0 ? '' : `<g transform="translate(${x},1262) scale(${f(s * p * 1000) / 1000})">${bank.replace('BANK', nama).replace(`fill="${YEL}"`, `fill="${col}"`).replace(new RegExp(`font-size="74"([^>]*)fill="${INK}"`), `font-size="${nama.length > 5 ? 54 : 74}"$1fill="${tcol}"`)}</g>`;
const perisai = (x, y, p, lines, col, rot = 0) => G(x, y, p, `<path d="M0,-190 Q90,-140 180,-150 Q190,60 0,190 Q-190,60 -180,-150 Q-90,-140 0,-190 Z" fill="${col}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><path d="M0,-152 Q76,-114 148,-120 Q152,46 0,148 Q-152,46 -148,-120 Q-76,-114 0,-152 Z" fill="none" stroke="#fff" stroke-width="7" opacity=".8"/>${lines.map((l, i) => T(0, -22 + i * 60, l, 52, '#fff')).join('')}`, rot);
const piala = (x, y, p, rot = 0) => G(x, y, p, `<path d="M-92,-150 H-150 Q-160,-40 -70,-20 M92,-150 H150 Q160,-40 70,-20" stroke="${INK}" stroke-width="36" fill="none"/><path d="M-92,-150 H-150 Q-160,-40 -70,-20 M92,-150 H150 Q160,-40 70,-20" stroke="${YEL}" stroke-width="16" fill="none"/><path d="M-100,-180 H100 Q104,10 0,40 Q-104,10 -100,-180 Z" fill="${YEL}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><path d="M-70,-150 Q-70,-50 -36,-14" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" opacity=".8"/><rect x="-20" y="34" width="40" height="56" fill="${YEL}" stroke="${INK}" stroke-width="11"/><rect x="-84" y="84" width="168" height="54" rx="10" fill="#8A5A3B" stroke="${INK}" stroke-width="12"/>` + star(0, -78, 56, '#fff'), rot);
const hati = (t, x, y, n = 4) => { let s = ''; for (let i = 0; i < n; i++) { const q = (t * .8 + i / n) % 1; s += `<path transform="translate(${f(x + (i - (n - 1) / 2) * 110 + Math.sin(q * 7 + i) * 24)},${f(y - q * 300)}) scale(${f((1 - q) * 12) / 10})" d="M0,30 C-60,-10 -40,-50 0,-22 C40,-50 60,-10 0,30 Z" fill="${RED}" stroke="${INK}" stroke-width="6"/>`; } return s; };
const jari = (x, y, o = 1) => o <= 0 ? '' : `<g transform="translate(${f(x)},${f(y)}) rotate(-18)" opacity="${f(o * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
const rumahJ = (t, h, x, s, roof) => { const p = dropP(t, h - .16, .18); return p < 0 ? '' : `<g transform="translate(${x},${f(lerp(-200, 1270, p))}) scale(1,${f(100 - 16 * punch(t, h + .02, 1, 9)) / 100})">${house(0, 0, s, roof)}</g>` + burst(x, 1060, t, h + .02, '#fff', 190, 16); };
// Pembuka pusingan: loceng, nombor besar, dua-dua lompat dan tumbuk
function pusingan(t, w, n) {
  const g = Math.sin(t * 30) * 16 * Math.exp(-t * 2.4), px = 26 * Math.sin(t * 6.5);
  return klcc() + G(540, 700, 1.12 * pop(t + .1, 0, .2) * (1 + .1 * punch(t, w(1))), `<path d="M-150,86 Q-140,-150 0,-150 Q140,-150 150,86 Z" fill="${YEL}" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/><rect x="-176" y="76" width="352" height="46" rx="20" fill="${YEL}" stroke="${INK}" stroke-width="13"/><circle cy="-164" r="24" fill="${YEL}" stroke="${INK}" stroke-width="12"/><circle cy="142" r="30" fill="${INK}"/>${T(0, 60, n, 200, INK)}`, g) + burst(540, 700, t, .05, '#fff', 230, 24) + burst(540, 700, t, w(1), YEL, 260, 26) +
    kak({ x: 185 + px, y: 1350 + hop(t, 13, 30), s: .92, expr: 'grin', look: [.8, -.2, 1], sway: Math.sin(t * 9) * 9, ...tumbuk(t) }) + encik({ x: 895 - px, y: 1350 + hop(t + .12, 13, 30), s: .92, flip: true, expr: 'confident', look: [.8, -.2], ...tumbuk(t, 1.6) }) +
    cop(540, 1010, t, w(1) - .06, 'PUSINGAN ' + n, DARAH, 96, -3);
}

/* ---------- babak ---------- */
function s1(t, w) {                          // HOOK: LPPSA lawan SJKP, rumah pertama nak pilih mana?
  const a = w(2), v = w(3), b = w(4), rm1 = w(6), mn = w(10), sl = w(11), ms = w(13), ada = t > w(5) - .06, silap = t > sl - .05;
  let s = klcc() + (silap ? merahL(t > ms ? .26 + .08 * Math.sin(t * 14) : .14) : '');
  const L = 1 + .07 * punch(t, a, 1, 6), R = 1 + .07 * punch(t, b, 1, 6), ker = punch(t, b + .03, 1, 7);
  if (!silap) {
    const y = 560, dx = 30 * punch(t, a, 1, 5);
    s += kad(256 + dx, y + Math.sin(t * 9) * 8, 1, 'LPPSA', '', BIRU, -5, .92 * L) + kad(824 - 30 * punch(t, b, 1, 5), y - Math.sin(t * 9) * 8, 1, 'SJKP', '', MERAH, 5, .92 * R) + vs(540, y + 128, .84 * (1 + .3 * punch(t, v)), t) + burst(540, y, t, b + .04, YEL, 240, 26) + burst(262, y, t, a, '#fff', 250, 18);
  }
  if (ada && !silap) s += `<g transform="translate(540,${f(1290 + hop(t, 9, 8))}) scale(${f(pop(t, rm1 - .1, .24) * 100) / 100})">${house(0, 0, .92, '#4C8FD6')}</g>` + burst(540, 1080, t, rm1, YEL, 220, 20) + soal(t, [[340, 820, 70], [740, 820, 70]]);
  const lawan = t < w(5) - .06, lom = lawan ? 34 * Math.sin(t * 6.5) : 0;
  s += kak({ x: 185 + lom, y: 1356 + hop(t, 13, lawan ? 34 : 14), s: .95, expr: silap ? 'sad' : lawan ? 'grin' : 'surprised', look: [.8, -.3, 1], sway: Math.sin(t * 9) * 9, ...(silap ? pegang(t) : lawan ? tumbuk(t) : tunjuk(t)) });
  s += encik({ x: 895 - lom, y: 1356 + hop(t + .12, 13, lawan ? 34 : 14), s: .95, flip: true, expr: silap ? 'sad' : lawan ? 'grin' : 'surprised', look: [.8, -.3], ...(silap ? pegang(t + 1) : lawan ? tumbuk(t, 1.6) : tunjuk(t, 1)) });
  if (lawan) s += burst(540, 1000, t, b + .02, '#fff', 90, 16);
  if (!silap && t > mn - .3) s += cop(540, 1256, t, w(8) - .04, 'PILIH MANA?', INK, 84, -3);
  if (silap) s += airmata(185, 1356, .95, t, ms) + airmata(895, 1356, .95, t, ms) + cop(540, 480, t, sl - .04, 'SILAP PILIH', INK, 100, -3) + (t > ms - .05 ? cop(540, 720, t, ms, 'MENYESAL!', DARAH, 136, 3) + burst(540, 720, t, ms, YEL, 430, 30) : '');
  return s;
}
function s2(t, w) {                          // siapa layak
  const q = w(2), l = w(4), pj = w(6), je = w(8), sj = w(9), ks = w(10), sd = w(11), bo = w(13);
  if (t < q - .06) return pusingan(t, w, 1);
  let s = klcc() + pucat(.28);
  if (t < l - .06) return s + cop(540, 640, t, q - .04, 'SIAPA LAYAK?', BIRU, 116, -3) + soal(t, [[200, 860, 110], [880, 860, 110]]) + kak({ x: 230, y: 1356 + hop(t, 13, 18), s: .92, expr: 'surprised', look: [.8, -.6], ...tunjuk(t) }) + encik({ x: 850, y: 1356 + hop(t + .1, 13, 18), s: .92, flip: true, expr: 'surprised', look: [.8, -.6], ...tunjuk(t, 1) });
  s += `<path d="M540,330 V1400" stroke="#fff" stroke-width="22"/><path d="M540,330 V1400" stroke="${INK}" stroke-width="7" stroke-dasharray="26 20"/>`;
  s += kad(278, 462, pop(t, l - .06, .22) * (1 + .05 * punch(t, je)), 'LPPSA', '', BIRU, -3, .8) + burst(278, 462, t, l, YEL, 220, 18);
  [[165, 0], [388, .12]].forEach(([x, d], i) => { const p = pop(t, pj - .1 + d, .24); if (p > 0) s += pegawai({ x, y: 1360 + hop(t + d, 11, 18), s: .82 * p, expr: 'grin', look: [i ? -.4 : .4, -.4], ...(t > je ? cheer(t + d, 13) : tunjuk(t, i)), flip: i === 1 }); });
  s += papan(272, 652, pop(t, pj - .04, .22), 'PENJAWAT', BIRU, 60, -2) + papan(272, 768, pop(t, w(7) - .04, .22), t > je - .03 ? 'AWAM JE!' : 'AWAM', BIRU, 60, 2);
  if (t > sj - .06) {
    s += kad(802, 462, pop(t, sj - .06, .22) * (1 + .05 * punch(t, bo)), 'SJKP', '', MERAH, 3, .8) + burst(802, 462, t, sj, YEL, 220, 18);
    [[655, ks, rider], [945, sd, freelancer], [800, w(12), peniaga]].forEach(([x, h, fn], i) => { const p = pop(t, h - .06, .24); if (p > 0) s += fn({ x, y: (i === 2 ? 1378 : 1340) + hop(t + i * .13, 11, 20), s: (i === 2 ? .78 : .74) * p, expr: 'grin', look: [0, -.4], ...cheer(t + i * .2, 13) }); });
    s += papan(808, 652, pop(t, ks - .04, .22), 'KERJA', MERAH, 60, 2) + papan(808, 768, pop(t, sd - .04, .22), 'SENDIRI', MERAH, 60, -2) + betul(975, 588, pop(t, bo - .05, .2), 50) + burst(975, 588, t, bo, YEL, 90, 16) + confetti(t, bo, 36, 808, 1050);
  }
  return s;
}
function s3(t, w) {                          // duit siapa
  const q = w(2), l = w(4), kr = w(5), pj = w(7), sj = w(8), bk = w(9), ln = w(11), k2 = w(12), pn = w(14);
  if (t < q - .06) return pusingan(t, w, 2);
  let s = klcc() + pucat(.16);
  if (t < l - .06) return s + nota500(540, 640, 1.3 * pop(t + .05, q - .06, .2), Math.sin(t * 7) * 6, 'DUIT SIAPA?') + soal(t, [[190, 760, 110], [890, 760, 110]]) + kak({ x: 230, y: 1356 + hop(t, 13, 18), s: .92, expr: 'surprised', look: [.8, -.6], ...tunjuk(t) }) + encik({ x: 850, y: 1356 + hop(t + .1, 13, 18), s: .92, flip: true, expr: 'surprised', look: [.8, -.6], ...tunjuk(t, 1) });
  if (t < sj - .06) {
    s += bangunan(330, 1.16, pop(t + .04, l - .06, .22) * (1 + .05 * punch(t, kr)), 'LPPSA', BIRU) + papan(330, 690, pop(t, kr - .05, .22), 'KERAJAAN', BIRU, 66, -3) + burst(330, 960, t, kr, YEL, 300, 22);
    s += terbang(t, w(6) - .1, 420, 950, 850, 980, 6).replace(/^/, t > w(6) - .1 ? '' : '<g opacity="0">') + (t > w(6) - .1 ? '' : '</g>');
    s += kak({ x: 850, y: 1356 + hop(t, 12, t > pj ? 34 : 14), s: .95, flip: true, expr: 'grin', look: [.8, -.3, 1], sway: Math.sin(t * 9) * 9, ...(t > pj ? cheer(t, 14) : tunjuk(t)) });
    return s + kad(800, 470, pop(t, l - .06, .22), 'LPPSA', '', BIRU, 3, .86) + (t > w(6) - .05 ? cop(540, 1262, t, w(6), 'BAGI PINJAM!', GREEN, 78, -2) : '');
  }
  s += bangunan(215, .9, pop(t + .04, sj - .06, .22) * (1 + .06 * punch(t, bk)), 'BANK', YEL, INK) + kad(270, 470, pop(t, sj - .06, .22), 'SJKP', '', MERAH, -3, .86);
  if (t > w(10) - .1) s += terbang(t, w(10) - .1, 290, 1000, 880, 960, 6) + (t < k2 - .05 ? cop(300, 720, t, ln - .03, 'LOAN', GREEN, 78, -4) : '');
  s += encik({ x: 895, y: 1356 + hop(t, 12, t > pn ? 32 : 16), s: .92, flip: true, expr: 'grin', look: [.8, -.3, 1], ...(t > k2 ? cheer(t, 13) : tunjuk(t)) });
  if (t > k2 - .2) s += perisai(548, 960, 1.35 * hentak(t, k2) * (1 + .1 * punch(t, pn)), ['KERAJAAN', 'JAMIN!'], GREEN, Math.sin(t * 6) * 3) + burst(548, 960, t, k2, '#fff', 270, 24) + burst(548, 960, t, pn, YEL, 300, 26);
  return s + (t > pn - .05 ? cop(540, 1262, t, pn, 'PENJAMIN!', GREEN, 88, -2) : '');
}
function s4(t, w) {                          // had maksimum: dua tiang naik, watak berdiri di atas
  const q = w(2), sj = w(4), r1 = w(7), l = w(8), r2 = w(12);
  if (t < q - .06) return pusingan(t, w, 3);
  let s = klcc() + pucat(.2);
  const a = easeIO(seg(t, sj, r1 + .05)), b = easeIO(seg(t, l, r2 + .05)), Y = 1384, H1 = 90 + 190 * a, H2 = 90 + 190 * 2 * b;
  const tiang = (x, H, col, nama, v, on) => `<rect x="${x - 165}" y="${f(Y - H)}" width="356" height="${f(H + 40)}" rx="26" fill="#000" opacity=".15"/><rect x="${x - 178}" y="${f(Y - H)}" width="356" height="${f(H + 60)}" rx="26" fill="${col}" stroke="${INK}" stroke-width="13"/><rect x="${x - 156}" y="${f(Y - H + 24)}" width="24" height="${f(Math.max(10, H - 20))}" rx="12" fill="#fff" opacity=".28"/>` + T(x + 4, Y - H + 78, nama, 66, '#fff') + (on ? G(x + 4, Y - H + 160, 1, T(0, 0, v, 54, YEL, `stroke="${INK}" stroke-width="12" paint-order="stroke" stroke-linejoin="round"`)) : '');
  s += tiang(280, H2, BIRU, 'LPPSA', rm(1e6 * b), t > l) + tiang(800, H1, MERAH, 'SJKP', rm(5e5 * a), t > sj);
  s += kak({ x: 280, y: Y - H2 - 4 + (b > 0 && b < 1 ? 0 : hop(t, 12, t > r2 ? 22 : 10)), s: .74, expr: t > l ? 'grin' : 'surprised', look: [.7, t > l ? -.2 : -.1, 1], sway: Math.sin(t * 9) * 9, ...(t > r2 ? cheer(t, 14) : t > l ? { front: [100, -60 + Math.sin(t * 20) * 24, -1], back: [-100, -60 - Math.sin(t * 20) * 24, 1] } : tunjuk(t)) });
  s += encik({ x: 800, y: Y - H1 - 4 + (a > 0 && a < 1 ? 0 : hop(t + .1, 12, t > l ? 0 : 16)), s: .74, flip: true, expr: t > l ? 'surprised' : 'grin', look: [.8, t > l ? -.9 : -.2, 1], ...(t > l ? pegang(t) : t > sj ? cheer(t, 14) : tunjuk(t, 1)) });
  s += burst(800, Y - H1, t, r1, YEL, 230, 22) + burst(280, Y - H2, t, r2, YEL, 230, 26) + confetti(t, r2, 60, 280, 760);
  if (t < sj - .06) return s + cop(540, 560, t, q - .04, 'HAD MAKSIMUM', INK, 104, -3);
  if (t < l - .06) return s + (t > r1 - .3 ? cop(770, 470, t, w(5) - .03, 'RM500 RIBU', MERAH, 66, 3) : '');
  return s + (t > w(11) - .05 ? cop(740, 470, t, r2 - .1, 'RM1 JUTA!', BIRU, 84, 3) : '');
}
function s5(t, w) {                          // kadar: tetap lawan ikut bank
  const q = w(2), l = w(3), tp = w(4), em = w(6), sj = w(8), ik = w(10), bk = w(12);
  if (t < q - .06) return pusingan(t, w, 4);
  let s = klcc() + pucat(.2);
  if (t < l - .06) return s + cop(540, 640, t, q - .04, 'KADAR %', UNGU, 150, -3) + kak({ x: 230, y: 1356 + hop(t, 13, 18), s: .92, expr: 'surprised', look: [.8, -.6], ...tunjuk(t) }) + encik({ x: 850, y: 1356 + hop(t + .1, 13, 18), s: .92, flip: true, expr: 'surprised', look: [.8, -.6], ...tunjuk(t, 1) });
  const ombak = u => Math.sin(u * 9) * 56 + Math.sin(u * 17 + 1) * 26;
  const papanG = (x, p, nama, col, garis, bawah) => G(x, 640, p * .92, `<rect x="-228" y="-252" width="486" height="540" rx="38" fill="#000" opacity=".15"/>` + kotak(486, 530, '#fff', INK, 38, 13) + `<path d="M-243,-150 V-227 q0,-38 38,-38 H205 q38,0 38,38 V-150 Z" fill="${col}" stroke="${INK}" stroke-width="13"/>` + T(0, -178, nama, 78, '#fff') + `<path d="M-196,-110 V130 H200" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + garis + bawah, 0);
  const u1 = easeIO(seg(t, tp - .1, em)), u2 = clamp((t - sj) / (bk - sj + .1));
  s += papanG(284, pop(t, l - .06, .22) * (1 + .04 * punch(t, em)), 'LPPSA', BIRU, u1 > 0 ? `<path d="M-190,20 H${f(-190 + 380 * u1)}" stroke="${GREEN}" stroke-width="24" stroke-linecap="round"/><circle cx="${f(-190 + 380 * u1)}" cy="20" r="24" fill="${GREEN}" stroke="${INK}" stroke-width="9"/>` : '', (t > em - .05 ? G(0, -40, hentak(t, em), T(0, 0, 'DARI 4%*', 92, GREEN, garisLuar)) : '') + (t > tp - .05 ? T(0, 212, 'TETAP', 86, GREEN) : '')) + burst(275, 640, t, em, YEL, 300, 24);
  if (t > sj - .06) {
    let d = ''; for (let i = 0; i <= 40; i++) if (i / 40 <= u2 + .001) d += `${i ? 'L' : 'M'}${f(-190 + 380 * i / 40)},${f(14 + ombak(i / 40))} `;
    s += papanG(796, pop(t, sj - .06, .22), 'SJKP', MERAH, `<path d="${d}" stroke="${JINGGA}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${f(-190 + 380 * u2)}" cy="${f(14 + ombak(u2))}" r="24" fill="${JINGGA}" stroke="${INK}" stroke-width="9"/>`, t > ik - .05 ? T(0, 212, t > bk - .05 ? 'IKUT BANK' : 'IKUT', 82, DARAH) : '') + burst(805, 640, t, bk, YEL, 300, 24);
  }
  s += kak({ x: 275, y: 1372 + hop(t, 11, 12), s: .78, expr: t > tp ? 'grin' : 'confident', look: [.2, -.8, 1], sway: Math.sin(t * 7) * 8, ...(t > em ? cheer(t, 12) : tunjuk(t)) });
  return s + encik({ x: 805, y: 1372 + (t > sj ? 0 : hop(t, 11, 10)), s: .78, flip: true, expr: t > sj ? 'surprised' : 'smile', look: [0, -.8], ...(t > sj ? { front: [110, -60 + ombak(u2) * 1.1, -1], back: [-110, -60 - ombak(u2) * 1.1, 1], tilt: ombak(u2) * .16 } : tunjuk(t, 1)) });
}
function s6(t, w) {                          // siapa menang -> LPPSA juara untuk satu rumah
  const mg = w(2), nk = w(3), st = w(4), dd = w(7), tu = w(9), lp = w(10), ju = w(11);
  let s = klcc();
  if (t < nk - .06) {
    s += piala(540, 760 + Math.sin(t * 6) * 14, 1.35 * pop(t + .1, 0, .2) * (1 + .08 * punch(t, mg)), Math.sin(t * 5) * 5) + burst(540, 740, t, mg, YEL, 300, 28) + soal(t, [[250, 640, 100], [830, 640, 100]]);
    s += kak({ x: 200, y: 1356 + hop(t, 13, 20), s: .94, expr: 'surprised', look: [.8, -.6], ...tunjuk(t) }) + encik({ x: 880, y: 1356 + hop(t + .1, 13, 20), s: .94, flip: true, expr: 'surprised', look: [.8, -.6], ...tunjuk(t, 1) });
    return s + cop(540, 1130, t, w(1) - .04, 'SIAPA MENANG?', DARAH, 98, -3);
  }
  if (t < lp - .06) {
    const tua = t > w(8) - .04;
    s += rumahJ(t, st, 540, 1.24, '#4C8FD6') + (t > dd ? hati(t, 540, 800) : '');
    s += (tua ? opah : kak)({ x: 185, y: 1362 + hop(t, 11, tua ? 8 : 18), s: .9, expr: tua ? 'happy' : 'grin', look: [.6, -.2, 1], ...(tua ? cheer(t, 7) : tunjuk(t)) }) + (tua ? atok : encik)({ x: 895, y: 1362 + hop(t + .1, 11, tua ? 8 : 18), s: .9, flip: true, expr: tua ? 'happy' : 'grin', look: [.6, -.2], ...(tua ? cheer(t, 7) : tunjuk(t, 1)) }) + burst(185, 1000, t, w(8), '#fff', 130, 16) + burst(895, 1000, t, w(8), '#fff', 130, 16);
    return s + cop(540, 460, t, st - .02, '1 RUMAH JE', BIRU, 108, -3) + (tua ? cop(540, 1262, t, tu - .08, 'SAMPAI TUA', GREEN, 84, 2) : '');
  }
  const y0 = 1250;
  s += `<g transform="translate(540,720) rotate(${f(t * 24)})">` + Array.from({ length: 14 }, (_, i) => `<path d="M0,0 L${f(Math.cos(i * Math.PI / 7) * 900)},${f(Math.sin(i * Math.PI / 7) * 900)} L${f(Math.cos(i * Math.PI / 7 + .2) * 900)},${f(Math.sin(i * Math.PI / 7 + .2) * 900)} Z" fill="#fff" opacity=".4"/>`).join('') + '</g>';
  s += `<rect x="355" y="${y0}" width="370" height="200" rx="16" fill="${BIRU}" stroke="${INK}" stroke-width="13"/>` + T(540, y0 + 108, '1', 110, '#fff');
  s += kak({ x: 540, y: y0 + 4 + hop(t, 11, 26), s: .82, expr: 'grin', look: [0, -.4, 1], sway: Math.sin(t * 9) * 12, ...cheer(t, 14) }) + piala(262, 960 + Math.sin(t * 9) * 16, .92 * pop(t, lp, .24), -10) + encik({ x: 895, y: 1366 + hop(t + .1, 10, 10), s: .82, flip: true, expr: 'happy', look: [.6, -.5], ...tepuk(t) });
  return s + confetti(t, lp, 60, 540, 760) + confetti(t, ju + .15, 70, 540, 640) + cop(540, 420, t, lp - .04, 'LPPSA', BIRU, 132, -3) + (t > ju - .05 ? cop(540, 602, t, ju, 'JUARA!', DARAH, 104, 3) : '');
}
function s7(t, w) {                          // kumpul rumah: SJKP dulu, LPPSA simpan
  const kl = w(1), tb = w(3), sj = w(5), dl = w(6), lp = w(7), sm = w(8), r2 = w(10), sk = w(11);
  let s = klcc() + pucat(.12);
  if (t < sj - .06) {
    s += `<g transform="translate(330,${f(1290 + hop(t, 9, 8))})">${house(0, 0, .96)}</g>` + G(566, 1130, pop(t, tb - .1, .2) * (1 + .1 * Math.sin(t * 13)), `<path d="M0,-52 V52 M-52,0 H52" stroke="${INK}" stroke-width="50" stroke-linecap="round"/><path d="M0,-52 V52 M-52,0 H52" stroke="${YEL}" stroke-width="28" stroke-linecap="round"/>`);
    const p = pop(t, tb, .24); if (p > 0) s += `<g transform="translate(800,1290) scale(${f(p * 100) / 100})" opacity=".62">${house(0, 0, .96, '#4C8FD6')}</g>` + soal(t, [[800, 760, 100]]);
    s += kak({ x: 118, y: 1378 + hop(t, 12, 16), s: .66, expr: 'grin', look: [.8, -.4, 1], ...tunjuk(t) }) + encik({ x: 990, y: 1378 + hop(t + .1, 12, 16), s: .66, flip: true, expr: 'surprised', look: [.8, -.4], ...tunjuk(t, 1) });
    return s + cop(540, 520, t, tb - .06, 'TAMBAH RUMAH?', UNGU, 96, -3);
  }
  s += rumahJ(t, sj, 300, .98, '#E8503E') + nombor(300, 930, .56 * pop(t, sj, .2), 1, MERAH) + kad(330, 700, pop(t, sj - .02, .22) * (1 + .06 * punch(t, dl)), 'SJKP', 'DULU', MERAH, -3, .86);
  if (t > lp - .06) {                        // kad LPPSA masuk peti simpanan, kemudian keluar jadi rumah kedua
    const m = easeIn(seg(t, sm - .05, sm + .25)), k = easeOut(seg(t, r2 - .12, r2 + .1)), simpan = 1 - k;
    if (simpan > .02) s += G(800, 1150, simpan * pop(t, lp - .06, .2) * (1 + .1 * punch(t, sm + .25)), kotak(330, 300, '#9AA6B5', INK, 30, 14) + `<rect x="-128" y="-112" width="256" height="224" rx="20" fill="#C7D0DA" stroke="${INK}" stroke-width="10"/><circle r="56" fill="#fff" stroke="${INK}" stroke-width="11"/><path d="M0,-40 V40 M-40,0 H40" stroke="${INK}" stroke-width="11" stroke-linecap="round" transform="rotate(${f(t * 160)})"/>`) + (m < 1 ? kad(800, lerp(700, 1090, m), pop(t, lp - .06, .2), 'LPPSA', 'simpan dulu', BIRU, 3, .86 * (1 - .75 * m)) : '') + burst(800, 1140, t, sm + .25, YEL, 200, 20);
    s += rumahJ(t, r2, 800, .98, '#4C8FD6') + nombor(800, 930, .56 * pop(t, r2, .2), 2, BIRU) + kad(770, 700, pop(t, r2, .22) * (1 + .06 * punch(t, sk)), 'LPPSA', 'SETERUSNYA', BIRU, 3, .86);
  }
  s += kak({ x: 548, y: 1384 + hop(t, 12, t > r2 ? 34 : 18), s: .7, expr: 'grin', look: [t < lp ? -.8 : .8, -.4, 1], sway: Math.sin(t * 9) * 9, ...(t > r2 ? cheer(t, 14) : tunjuk(t)), flip: t < lp });
  return s + cop(540, 440, t, dl, 'IKUT SUSUNAN', GREEN, 88, -2) + confetti(t, sk, 50, 540, 900);
}
function s8(t, w) {                          // SJKP untuk didiami, bukan terus sewa
  const rh = w(1), kn = w(3), dd = w(4), bl = w(6), sw = w(9), no = t > bl - .05;
  let s = klcc() + (no ? merahL(t > sw ? .2 : .08) : '');
  if (t < rh - .06) return s + amaran(540, 800, 1.6 * pop(t + .1, 0, .2) * (1 + .08 * punch(t, w(0))), Math.sin(t * 12) * 3) + burst(540, 800, t, .06, YEL, 380, 28) + cop(540, 1130, t, .02, 'INGAT!', DARAH, 130, -3) + kak({ x: 185, y: 1356 + hop(t, 13, 20), s: .92, expr: 'surprised', look: [.8, -.4], ...tunjuk(t) }) + encik({ x: 895, y: 1356 + hop(t + .1, 13, 20), s: .92, flip: true, expr: 'surprised', look: [.8, -.4], ...tunjuk(t, 1) });
  s += rumahJ(t, rh + .06, 640, 1.32, '#E8503E') + label(640, 1300, pop(t, w(2) - .05, .2), 'RUMAH SJKP', MERAH, 60);
  if (!no) s += cop(540, 500, t, dd - .04, 'DUDUK SENDIRI', GREEN, 98, -3) + betul(930, 700, pop(t, w(5) - .02, .2), 84) + burst(930, 700, t, w(5), YEL, 130, 18) + (t > dd ? hati(t, 640, 860, 3) : '');
  else s += G(640, 940, 1.2 * pop(t, bl - .05, .22), `<path d="M-90,-170 V-90 M90,-170 V-90" stroke="${INK}" stroke-width="11"/>` + kotak(440, 180, YEL, INK, 24, 12) + T(0, 24, 'UNTUK DISEWA', 60, INK), Math.sin(t * 7) * 4) + silang(640, 940, hentak(t, sw), 1.5) + burst(640, 940, t, sw, '#fff', 270, 24) + (t > sw - .05 ? cop(540, 500, t, sw, 'TAK BOLEH!', DARAH, 120, -3) : cop(540, 500, t, bl, 'TERUS SEWA?', INK, 100, 2));
  const wag = Math.sin(t * 17) * 34;
  return s + encik({ x: 192, y: 1362 + hop(t, 12, no ? 8 : 22), s: .95, expr: no ? 'surprised' : 'grin', look: [.8, -.3, 1], ...(no ? { front: [100 + wag, -130, -1], back: [-90 + wag, -120, 1], tilt: goyang(t) } : t > dd ? cheer(t, 13) : tunjuk(t)) });
}
function s9(t, w) {                          // undi: team mana? komen
  const a = w(2), b = w(5), km = w(6), on = t > km - .05, pul = h => 1 + .16 * punch(t, h, 1, 6) + .03 * Math.sin(t * 10 + h);
  let s = klcc() + kad(275, 520, pop(t + .1, 0, .2) * pul(a), 'LPPSA', 'TEAM BIRU', BIRU, -5) + kad(805, 520, pop(t + .06, 0, .2) * pul(b), 'SJKP', 'TEAM MERAH', MERAH, 5) + vs(540, 690, .72 * pop(t + .02, 0, .2), t) + burst(275, 520, t, a, YEL, 260, 20) + burst(805, 520, t, b, YEL, 260, 20);
  const A = t > a - .05 && t < b - .05 || on, B = t > b - .05;
  s += pegawai({ x: 415, y: 1330 + hop(t + .2, 12, A ? 34 : 8), s: .7, expr: 'grin', look: [0, -.4], ...(A ? cheer(t + .3, 14) : tunjuk(t, 2)) }) + peniaga({ x: 668, y: 1330 + hop(t + .3, 12, B ? 34 : 8), s: .7, flip: true, expr: 'grin', look: [0, -.4], ...(B ? cheer(t + .5, 14) : tunjuk(t, 3)) });
  s += kak({ x: 180, y: 1366 + hop(t, 12, A ? 42 : 12), s: .95, expr: 'grin', look: [.4, -.4, 1], sway: Math.sin(t * 9) * 10, ...(A ? cheer(t, 14) : tunjuk(t)), sarung: true }) + encik({ x: 900, y: 1366 + hop(t + .1, 12, B ? 42 : 12), s: .95, flip: true, expr: 'grin', look: [.4, -.4], ...(B ? cheer(t + .2, 14) : tunjuk(t, 1)), sarung: true });
  if (on) { s += [['LPPSA!', 200, BIRU], ['SJKP!', 860, MERAH], ['LPPSA!', 420, BIRU], ['SJKP!', 690, MERAH]].map(([n, x, c], i) => { const q = (t - km - .1 - i * .16) / 1.5; return q <= 0 || q > 1.4 ? '' : bual(x, 1130 - q * 36, Math.min(1, q * 6) * .82, [n], x, 1130 - q * 36 - 104, c, 62); }).join('') + cop(540, 1256, t, km, 'KOMEN!', DARAH, 128, -3) + burst(540, 1256, t, km, YEL, 380, 26); }
  return s + confetti(t, km, 50, 540, 800);
}
function s10(t, w) {                          // CTA: klik nombor di bio, jangan lupa follow
  const mk = w(2), kl = w(3), nb = w(4), jl = w(7), fo = w(9) + .12;
  const tekan = nb + .12, on = t > fo, tap = t > tekan;
  let s = klcc() + confetti(t, tekan, 44, 540, 850) + confetti(t, fo, 60, 540, 800);
  const y0 = 860 + (1 - easeOut(seg(t, .0, .3))) * 900;
  let p = `<rect x="-282" y="-470" width="580" height="960" rx="66" fill="#000" opacity=".16"/>` + kotak(564, 940, INK, INK, 64, 8) + `<rect x="-258" y="-446" width="516" height="892" rx="44" fill="#fff"/><rect x="-66" y="-430" width="132" height="30" rx="15" fill="${INK}"/>`;
  p += `<circle cy="-296" r="84" fill="#1B2A4A" stroke="${YEL}" stroke-width="10"/>` + house(0, -256, .26) + `<rect x="-120" y="-190" width="240" height="26" rx="13" fill="#D9D2C5"/>`;
  p += G(0, -92, 1 + .16 * punch(t, fo, 1, 7) + (t > jl && !on ? .05 * Math.sin(t * 14) : 0), `<rect x="-205" y="-54" width="410" height="108" rx="54" fill="${on ? GREEN : MERAH}" stroke="${INK}" stroke-width="10"/>${T(0, 22, on ? '✓ FOLLOWING' : '+ FOLLOW', on ? 50 : 64, '#fff')}`);
  p += T(-196, 24, 'BIO', 40, '#8A8178') + G(0, 100, pop(t, .15, .2) * (1 + .16 * punch(t, tekan, 1, 7) + (t > mk && !tap ? .05 * Math.sin(t * 14) : 0)), `<rect x="-232" y="-60" width="464" height="120" rx="26" fill="${tap ? '#2EB872' : YEL}" stroke="${INK}" stroke-width="10"/><g transform="translate(-172,0)"><circle r="38" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M-17,-15 q-4,-8 5,-11 l8,13 l-6,7 q5,10 13,13 l7,-6 l13,8 q-3,10 -12,8 q-23,-6 -28,-32 Z" fill="${GREEN}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>${T(44, 19, 'NOMBOR SAYA', 48, tap ? '#fff' : INK)}`);
  for (let i = 0; i < 6; i++) p += `<rect x="${-232 + (i % 3) * 158}" y="${196 + Math.floor(i / 3) * 122}" width="148" height="112" rx="14" fill="${['#BFE6FF', '#FFE4A0', '#CFEBC0', '#F7C9D2', '#D9CCF2', '#FFD3B0'][i]}" stroke="${INK}" stroke-width="5"/>` + house(-158 + (i % 3) * 158, 296 + Math.floor(i / 3) * 122, .17, ['#E07A5F', '#4C8FD6', '#7CC56B'][i % 3]);
  s += G(540, y0, .98, p) + burst(540, 960, t, tekan, YEL, 300, 20) + burst(540, 770, t, fo, YEL, 280, 20);
  const a = seg(t, kl - .1, tekan), b = seg(t, jl, fo), px = a < 1 || b <= 0 ? lerp(960, 640, easeOut(a)) : lerp(640, 620, easeIO(b)), py = a < 1 || b <= 0 ? lerp(1250, 985, easeOut(a)) : lerp(985, 800, easeIO(b));
  const g = i => (on || (tap && t < jl)) ? cheer(t + i * .1, 13) : { front: [112, -60 + Math.sin(t * 10 + i) * 16, -1] };
  s += kak({ x: 142, y: 1372 + hop(t, 10, on ? 30 : 12), s: .62, expr: 'grin', look: [.7, -.5, 1], sway: Math.sin(t * 9) * 9, ...g(0) }) + encik({ x: 938, y: 1372 + hop(t + .15, 10, on ? 30 : 12), s: .62, flip: true, expr: 'grin', look: [.7, -.5], ...g(1) });
  return s + jari(px, py, Math.min(clamp((t - kl + .1) * 8), 1 - seg(t, fo + .35, fo + .55)));
}
const nombor = (x, y, p, n, col = DARAH) => G(x, y, p, `<circle r="92" fill="${col}" stroke="${INK}" stroke-width="14"/><circle r="74" fill="none" stroke="#fff" stroke-width="6"/>` + T(0, 43, n, 122, '#fff'));
const nota500 = (x, y, p, rot = 0, txt = 'RM500') => { const z = Math.min(122, 420 / txt.length / .64); return G(x, y, p, `<rect x="-222" y="-106" width="460" height="232" rx="24" fill="#000" opacity=".15"/>` + kotak(460, 230, '#8FD19E', INK, 24, 13) + `<rect x="-206" y="-92" width="412" height="184" rx="14" fill="none" stroke="${GREEN}" stroke-width="7"/>` + T(0, z * .36, txt, z, INK, garisLuar), rot); };

/* ---------- kad atas: [indeks perkataan, html] ---------- */
const two = (a, b, col) => `<div style="font-size:${Math.min(56, Math.floor(860 / a.length))}px">${a}</div><div style="font-size:${Math.min(98, Math.floor(860 / b.length))}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('PENJAWAT AWAM', 'RUMAH PERTAMA?', DARAH)], [11, () => two('JANGAN SAMPAI', 'SILAP PILIH!', DARAH)]],
  [[-1, () => two('PUSINGAN 1', 'SIAPA LAYAK?', BIRU)]],
  [[-1, () => two('PUSINGAN 2', 'DUIT SIAPA?', GREEN)]],
  [[-1, () => two('PUSINGAN 3', 'HAD MAKSIMUM', BIRU)]],
  [[-1, () => two('PUSINGAN 4', 'KADAR', UNGU)]],
  [[-1, () => two('KEPUTUSAN', 'SIAPA MENANG?', DARAH)], [3, () => two('NAK SATU RUMAH', 'DUDUK SENDIRI', BIRU)], [10, () => two('UNTUK 1 RUMAH', 'LPPSA JUARA!', BIRU)]],
  [[-1, () => two('NAK LEBIH DARI 1?', 'TAMBAH RUMAH', UNGU)], [5, () => two('NAK KUMPUL RUMAH', 'INI SUSUNANNYA', GREEN)]],
  [[-1, () => two('SYARAT SJKP', 'JANGAN SILAP!', DARAH)]],
  [[-1, () => two('UNDI SEKARANG', 'TEAM MANA?', INK)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, '<b>PENJAWAT AWAM!</b>'], [2, '<b>LPPSA</b>'], [3, 'lawan <b>SJKP!</b>'], [5, '<b>Rumah pertama</b>'], [7, 'nak pilih'], [9, '<b>YANG MANA?</b>'], [11, 'Silap pilih'], [13, '<b>MENYESAL!</b>']],
  [[0, '<b>PUSINGAN PERTAMA!</b>'], [2, 'Siapa <b>layak?</b>'], [4, '<b>LPPSA</b>'], [5, 'untuk'], [6, '<b>PENJAWAT AWAM</b> je'], [9, '<b>SJKP</b>'], [10, '<b>kerja sendiri</b>'], [12, 'pun <b>BOLEH!</b>']],
  [[0, '<b>PUSINGAN KEDUA!</b>'], [2, 'Duit <b>siapa?</b>'], [4, '<b>LPPSA</b>'], [5, '<b>kerajaan</b>'], [6, 'bagi <b>PINJAM!</b>'], [8, '<b>SJKP</b>'], [9, '<b>bank</b> bagi loan'], [12, '<b>kerajaan</b>'], [13, 'jadi <b>PENJAMIN!</b>']],
  [[0, '<b>PUSINGAN KETIGA!</b>'], [2, '<b>Had maksimum!</b>'], [4, '<b>SJKP</b>'], [5, '<b>RM500 RIBU!</b>'], [8, '<b>LPPSA</b> sekarang'], [10, 'sampai'], [11, '<b>RM1 JUTA!</b>']],
  [[0, '<b>PUSINGAN KEEMPAT!</b>'], [2, '<b>KADAR!</b>'], [3, '<b>LPPSA</b>'], [4, '<b>TETAP</b>'], [5, 'dari <b>4%!</b>'], [8, '<b>SJKP</b> pula'], [10, 'ikut'], [11, '<b>KADAR BANK!</b>']],
  [[0, 'Jadi,'], [1, 'siapa <b>MENANG?</b>'], [3, 'Nak <b>1 rumah</b> je'], [7, 'duduk'], [8, '<b>sampai tua?</b>'], [10, '<b>LPPSA</b>'], [11, '<b>JUARA!</b>']],
  [[0, 'Tapi kalau'], [2, 'nak <b>tambah</b>'], [4, '<b>rumah?</b>'], [5, '<b>SJKP</b> dulu!'], [7, '<b>LPPSA</b> simpan'], [9, 'untuk <b>rumah</b>'], [11, '<b>SETERUSNYA!</b>']],
  [[0, '<b>INGAT!</b>'], [1, 'Rumah <b>SJKP</b>'], [3, 'kena <b>duduk</b>'], [5, '<b>SENDIRI!</b>'], [6, 'Bukan beli'], [8, '<b>TERUS SEWA!</b>']],
  [[0, 'Kau <b>team LPPSA</b>'], [3, 'ke <b>team SJKP?</b>'], [6, '<b>KOMEN SEKARANG!</b>']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const DISC = ['Info umum. Semak kelayakan dengan LPPSA dan bank.', 'SJKP: jaminan untuk pembeli rumah pertama.<br>Kelulusan tertakluk syarat LPPSA, SJKP dan bank.', 'LPPSA: Lembaga Pembiayaan Perumahan Sektor Awam.<br>SJKP: jaminan kerajaan untuk pinjaman bank.',
  'LPPSA RM1 juta mulai 4 Okt 2026. SJKP sampai RM500k<br>ikut skim. Jumlah sebenar ikut kelayakan.', '*LPPSA: 4% bagi RM750k pertama, 4.5% bagi baki<br>hingga RM1 juta. Kadar SJKP ikut bank panel.', 'Pandangan umum, bukan nasihat kewangan.<br>Pilihan terbaik ikut situasi anda.',
  'Contoh strategi, bukan nasihat kewangan.<br>Setiap loan tertakluk kelayakan dan kelulusan.', 'SJKP: rumah pertama untuk didiami.', 'Info umum. Semak kelayakan dengan LPPSA dan bank.', 'Maklumat umum sahaja. Semak dengan LPPSA dan bank.'];
const HITS = [[0, 2, 4, 6, 10, 13], [1, 2, 4, 8, 9, 13], [1, 2, 5, 7, 9, 12, 14], [1, 2, 7, 12], [1, 2, 4, 6, 8, 12], [2, 4, 9, 10, 11], [3, 5, 8, 10, 11], [0, 1, 4, 9], [2, 5, 6], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
const WORDS = [14, 14, 15, 13, 13, 12, 12, 10, 8, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
