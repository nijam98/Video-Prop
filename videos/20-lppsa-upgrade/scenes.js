// LPPSA dah upgrade. Gaya gelanggang merah lawan biru dan watak daripada video 6 (SJKP vs LPPSA); CTA (s10) sama dengan video 16 hingga 19.
// w(i) = saat perkataan ke-i dalam babak itu. Fakta dalam README.md.

/* ---------- alat video 6 dan 18 ---------- */
function split(t) {                         // gelanggang dua warna
  let s = `<rect width="1080" height="1400" fill="${MERAH}"/><path d="M640,0 H1080 V1400 H440 Z" fill="${BIRU}"/>`;
  for (let i = 0; i < 9; i++) { const y = ((i * 190 + t * 260) % 1710) - 200; s += `<path d="M0,${f(y)} L620,${f(y - 150)} L612,${f(y - 90)} L0,${f(y + 60)} Z" fill="#fff" opacity=".08"/><path d="M1080,${f(1400 - y)} L520,${f(1550 - y)} L528,${f(1490 - y)} L1080,${f(1340 - y)} Z" fill="#fff" opacity=".08"/>`; }
  return s + `<path d="M640,0 L440,1400" stroke="#fff" stroke-width="18"/><rect y="1180" width="1080" height="220" fill="#2B2622" opacity=".28"/>`;
}
const kad = (x, y, p, txt, sub, col, rot, k = 1) => G(x, y, p * k, `<rect x="-215" y="-120" width="430" height="240" rx="38" fill="#fff" stroke="${INK}" stroke-width="11"/><rect x="-195" y="-100" width="390" height="200" rx="26" fill="none" stroke="${col}" stroke-width="9"/>${T(0, sub ? 18 : 40, txt, 122, col)}${sub ? T(0, 74, sub, 42, INK) : ''}`, rot);
const vs = (x, y, p, t) => { let d = ''; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, r = i % 2 ? 92 : 138; d += `${i ? 'L' : 'M'}${f(Math.cos(a) * r)},${f(Math.sin(a) * r)} `; }
  return G(x, y, p, `<path d="${d}Z" fill="${YEL}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>${T(0, 36, 'VS', 108, INK)}`, Math.sin(t * 8) * 8); };
const jari = (x, y, o = 1) => o <= 0 ? '' : `<g transform="translate(${f(x)},${f(y)}) rotate(-18)" opacity="${f(o * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
const nombor = (x, y, p, n, col = DARAH) => G(x, y, p, `<circle r="92" fill="${col}" stroke="${INK}" stroke-width="14"/><circle r="74" fill="none" stroke="#fff" stroke-width="6"/>` + T(0, 43, n, 122, '#fff'));
const anak = (x, y, p, dy = 0) => G(x, y + dy, p, `<path d="M-30,-90 H30 V10 H72 L0,96 L-72,10 H-30 Z" fill="${GREEN}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>`);
const puan = o => woman(o).svg;
const encik = o => man({ shirt: '#2E8B7A', pants: '#2E8B7A', hat: 'songkok', sampin: true, ...o }).svg;

/* ---------- alat video 20 ---------- */
const gembok = (x, y, p, buka = 0, rot = 0) => G(x, y, p, `<path d="M-58,-30 V-86 a58,58 0 0 1 116,0 V-30" transform="translate(0,${f(-46 * buka)}) rotate(${f(-26 * buka)} -58 -30)" stroke="${INK}" stroke-width="46" fill="none"/><path d="M-58,-30 V-86 a58,58 0 0 1 116,0 V-30" transform="translate(0,${f(-46 * buka)}) rotate(${f(-26 * buka)} -58 -30)" stroke="#D5DCE4" stroke-width="24" fill="none"/>` + `<rect x="-100" y="-40" width="200" height="160" rx="28" fill="${YEL}" stroke="${INK}" stroke-width="13"/><circle cy="24" r="22" fill="${INK}"/><path d="M0,30 V76" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>`, rot);
const bakiLoan = (x, y, p, q, txt, col = YEL) => G(x, y, p, kotak(350, 112, '#fff', INK, 24, 10) + `<rect x="-153" y="10" width="306" height="28" rx="14" fill="#D9D2C5"/><rect x="-153" y="10" width="${f(Math.max(28, 306 * q))}" height="28" rx="14" fill="${col}" stroke="${INK}" stroke-width="4"/>` + T(0, -10, txt, 44, INK));
const rumahN = (x, y, s, n, roof, col, p = 1, mati = 0) => p <= 0 ? '' : `<g ${mati ? 'style="filter:grayscale(.9)"' : ''}>${G(x, y, 1, `<g transform="scale(${f(p * s * 100) / 100})">${house(0, 0, 1, roof)}</g>`)}${label(x, y - 520 * s, p, 'RUMAH ' + n, col, 48)}</g>`;
const jatuh = (t, h, x, y, isi) => { const p = dropP(t, h - .16, .18); return p < 0 ? '' : `<g transform="translate(0,${f(lerp(-1100, 0, p))})">${isi}</g>` + burst(x, y - 150, t, h + .02, '#fff', 170, 14); };
const malam = t => { let s = `<rect width="1080" height="1400" fill="#16305F"/>`; for (let i = 0; i < 14; i++) s += `<path d="M${f(((i * 170 + t * 190) % 2380) - 700)},0 l-420,1400 h80 l420,-1400 Z" fill="#fff" opacity=".05"/>`; return s + `<rect y="1180" width="1080" height="220" fill="#0F2247"/><line y1="1180" y2="1180" x2="1080" stroke="${INK}" stroke-width="7"/>`; };
const kalendar4 = (x, y, p, rot = 0) => G(x, y, p, `<rect x="-235" y="-205" width="490" height="460" rx="34" fill="#000" opacity=".25"/>` + kotak(490, 460, '#fff', INK, 34, 13) + `<path d="M-245,-86 V-196 q0,-34 34,-34 H211 q34,0 34,34 V-86 Z" fill="${DARAH}" stroke="${INK}" stroke-width="13"/>` + [-130, 130].map(k => `<rect x="${k - 15}" y="-272" width="30" height="88" rx="15" fill="#D5DCE4" stroke="${INK}" stroke-width="9"/>`).join('') + T(0, -122, 'OKTOBER', 78, '#fff') + T(0, 116, '4', 236, INK) + T(0, 198, '2026', 72, DARAH), rot);
const bulat = (x, y, p, a, col, r = 175) => G(x, y, p, `<circle r="${r}" fill="${col}" stroke="${INK}" stroke-width="13"/><circle r="${r - 24}" fill="none" stroke="#fff" stroke-width="8"/>` + T(0, 34, a, a.length > 3 ? 116 : 150, '#fff') + T(0, 92, 'SETAHUN', 40, '#fff'));
const goyang = t => Math.sin(t * 9) * 4;
const tunjuk = (t, k = 0) => ({ front: [130, -90 + Math.sin(t * 11 + k) * 22, -1], back: [-80, 40, 1], tilt: goyang(t + k) });
const pegang = { front: [36, -96, 1], back: [-36, -96, -1] };

/* ---------- babak ---------- */
function s1(t, w) {                          // hook: STOP, LPPSA dah upgrade, dua rumah
  const st0 = w(2), lp = w(3), up = w(5), r1 = w(7), bh = w(9), dh = w(12), r2 = w(16);
  let s = split(t);
  s += G(540, 500, pop(t, lp - .06, .22) * (1 + .1 * punch(t, up)), kad(0, 0, 1, 'LPPSA', '', BIRU, 0, 1.05), -3) + burst(540, 500, t, lp, YEL, 230, 20);
  s += jatuh(t, r1, 385, 1184, rumahN(385, 1184, .66, '1', '#4C8FD6', BIRU));
  s += bakiLoan(385, 1282, pop(t, bh - .1, .22) * (1 + .06 * punch(t, w(10))), .35 + .04 * Math.sin(t * 6), 'belum habis');
  s += jatuh(t, r2, 705, 1184, rumahN(705, 1184, .66, '2', '#2EB872', GREEN)) + (t > dh - .02 && t < r2 - .1 ? G(705, 960, pop(t, dh, .2) * (1 + .08 * Math.sin(t * 14)), T(0, 110, '?', 330, '#fff', `stroke="${INK}" stroke-width="30" paint-order="stroke" stroke-linejoin="round"`), Math.sin(t * 7) * 8) : '');
  s += G(705, 1282, pop(t, r2 + .08, .2), kotak(290, 108, GREEN, INK, 24, 10) + T(0, 24, 'BOLEH!', 66, '#fff'), -4) + confetti(t, r2, 50, 620, 780);
  const ps = pop(t, st0 - .06, .2) * (1 - easeIn(seg(t, lp - .14, lp + .02))), oc = 'M-66,-160 H66 L160,-66 V66 L66,160 H-66 L-160,66 V-66 Z';
  s += G(540, 640, ps * 1.45, `<path d="${oc}" fill="${DARAH}" stroke="${INK}" stroke-width="12"/><path d="${oc}" fill="none" stroke="#fff" stroke-width="9" transform="scale(.87)"/>${T(0, 34, 'STOP!', 98, '#fff')}`, shake(t, st0, 14)) + burst(540, 640, t, st0, '#fff', 260, 18);
  const k = seg(t, r1 - .35, r1 - .05), big = lerp(.92, .7, k), kaget = t > st0 && t < up, on = t > r2, wv = Math.sin(t * 16) * 26;
  const g = o => on ? cheer(t + o, 13) : kaget ? { front: [70, -160, -1], back: [-90, -120, 1] } : t > r1 ? tunjuk(t, o) : { front: [90 + wv, -130, -1], back: [-90 - wv, -130, 1] };
  s += puan({ x: lerp(300, 128, k), y: 1320 + (on ? hop(t, 12, 30) : kaget ? 0 : hop(t, 11, 20)), s: big, expr: kaget ? 'surprised' : 'grin', look: [.5, -.6], sway: Math.sin(t * 9) * 9, ...g(0) });
  s += encik({ x: lerp(780, 952, k), y: 1320 + (on ? hop(t + .1, 12, 30) : kaget ? 0 : hop(t + .15, 11, 20)), s: big, flip: true, expr: kaget ? 'surprised' : 'grin', look: [.5, -.6], ...g(.1) });
  return s + (t < r1 - .3 ? cop(540, 1130, t, up, 'DAH UPGRADE!', GREEN, 100, -4) : '');
}
function s2(t, w) {                          // dulu: rumah 2 berkunci sampai loan rumah 1 habis
  const r2 = w(3), kd = w(4), lp = w(6), kn = w(7), hb = w(8), pt = w(12);
  let s = rays(t * 3, '#FFE0D6', '#FFC4B3');
  s += rumahN(455, 1184, .68, '1', '#4C8FD6', BIRU) + rumahN(828, 1184, .68, '2', '#2EB872', GREEN, pop(t, r2 - .1, .24), t > kn - .05);
  s += gembok(828, 1040, pop(t, kn - .05, .2) * 1.15 * (1 + .1 * punch(t, hb)), 0, shake(t, kn, 10) + Math.sin(t * 8) * 3) + burst(828, 1040, t, kn, DARAH, 210, 20);
  s += bakiLoan(455, 1282, pop(t, w(9), .22) * (1 + .08 * punch(t, w(10)) + .08 * punch(t, pt)), .12 + .2 * easeOut(seg(t, w(9), pt + .5)), 'LOAN RUMAH 1', MERAH);
  s += t > hb - .05 ? cop(560, 560, t, hb, 'HABISKAN DULU!', DARAH, 84, -3) : t > lp - .1 ? G(560, 550, pop(t, lp - .08, .24), kad(0, 0, 1, 'LPPSA', '', BIRU, 0, .72), 3) : '';
  s += encik({ x: 160, y: 1320 + shake(t, kn, 14) + (t < kn ? hop(t, 11, 20) : 0), s: .7, expr: t > kn ? 'sad' : 'grin', look: [.8, -.3], ...(t > kn ? { ...pegang, tilt: goyang(t) } : tunjuk(t)) });
  return s;
}
function s3(t, w) {                          // mulai 4 Okt 2026: dua upgrade
  const em = w(2), ok = w(3), en = w(8), ad = w(9), du = w(10), bs = w(12), k = easeIO(seg(t, ad - .12, ad + .12));
  let s = malam(t);
  s += kalendar4(540, 740, 1.3 * pop(t, .1, .26) * (1 - k) * (1 + .06 * punch(t, ok) + .06 * punch(t, en)), Math.sin(t * 5) * 3) + burst(540, 740, t, em, YEL, 370, 22) + burst(540, 740, t, en, YEL, 370, 22);
  const kd = (x, n, h, col, rot) => G(x, 670, .92 * pop(t, h, .24) * (1 + .1 * punch(t, bs)), kotak(360, 430, '#fff', INK, 40, 14) + nombor(0, -60, 1.45, n, col) + T(0, 158, 'UPGRADE', 68, INK), rot + Math.sin(t * 5 + x) * 2) + burst(x, 670, t, h + .05, YEL, 240, 18);
  if (t > ad - .1) s += kd(350, '1', ad + .02, BIRU, -4) + kd(730, '2', du + .05, GREEN, 4) + cop(540, 1060, t, bs, 'BESAR!', DARAH, 120, -4) + confetti(t, bs, 54, 540, 760);
  const on = t > du, g = o => on ? cheer(t + o, 13) : tunjuk(t, o);
  s += puan({ x: 145, y: 1340 + (on ? hop(t, 12, 30) : hop(t, 10, 12)), s: .62, expr: on || t > em ? 'grin' : 'confident', look: [.6, -.7], sway: Math.sin(t * 9) * 9, ...g(0) }) + encik({ x: 935, y: 1340 + (on ? hop(t + .1, 12, 30) : hop(t + .15, 10, 12)), s: .62, flip: true, expr: 'grin', look: [.6, -.7], ...g(.1) });
  return s;
}
function s4(t, w) {                          // upgrade 1: had RM750k -> RM1 juta
  const hd = w(2), nk = w(4), tj = w(5), rb = w(8), st = w(12), jt = w(13);
  let s = rays(t * 3, '#CFE2FF', '#A9CBFF');
  const k = easeIO(seg(t, nk - .2, nk + .15));
  s += nombor(540, lerp(660, 480, k), pop(t, .03, .24) * lerp(2.1, .92, k) * (1 + .1 * punch(t, w(1))), '1', BIRU) + burst(540, 660, t, w(0) + .05, YEL, 250, 20);
  if (t < nk - .1) s += cop(540, 960, t, hd, 'HAD MAKSIMUM', BIRU, 92, -3);
  const tiang = (x, h, col, p, a, b, lb) => p <= 0 ? '' : G(x, 1184, 1, `<rect x="-155" y="${f(-h * p)}" width="310" height="${f(h * p)}" rx="20" fill="${col}" stroke="${INK}" stroke-width="13"/>` + (p > .85 ? T(0, -h * p + 92, a, 78, '#fff') + T(0, -h * p + 166, b, 78, '#fff') : '')) + label(x, 1264, Math.min(1, p * 1.4), lb, INK, 48);
  s += tiang(370, 435, '#8A8178', easeOut(seg(t, tj - .1, rb)), 'RM750', 'RIBU', 'DULU') + tiang(710, 580, BIRU, easeOut(seg(t, w(11), jt)) * (1 + .03 * punch(t, jt)), 'RM1', 'JUTA*', 'SEKARANG');
  if (t > jt - .1) s += G(710, 1184 - 235 + Math.sin(t * 9) * 12, pop(t, jt, .22) * 1.15, `<path d="M-30,90 H30 V-10 H72 L0,-96 L-72,-10 H-30 Z" fill="${YEL}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>`) + burst(710, 760, t, jt, YEL, 260, 22) + confetti(t, jt, 54, 640, 700);
  const on = t > jt, g = o => on ? cheer(t + o, 13) : tunjuk(t, o);
  s += puan({ x: 125, y: 1340 + (on ? hop(t, 12, 30) : hop(t, 10, 12)), s: .6, expr: on ? 'grin' : 'confident', look: [.7, -.6], sway: Math.sin(t * 9) * 9, ...g(0) }) + encik({ x: 955, y: 1340 + (on ? hop(t + .1, 12, 30) : hop(t + .15, 10, 12)), s: .6, flip: true, expr: on ? 'grin' : 'surprised', look: [.7, -.6], ...g(.1) });
  return s;
}
function s5(t, w) {                          // kadar: 4% untuk RM750k pertama, 4.5% untuk bahagian lebih
  const kd = w(0), tj = w(2), rb = w(6), em = w(9), pr = w(10), lb = w(11), e2 = w(14), l2 = w(16);
  let s = rays(t * 4);
  if (t < tj - .06) {
    s += G(540, 760, 1.35 * pop(t, .03, .24) * (1 + .08 * punch(t, w(1))), `<circle r="235" fill="${YEL}" stroke="${INK}" stroke-width="16"/><circle r="198" fill="#fff" stroke="${INK}" stroke-width="9"/>` + T(0, 100, '%', 280, DARAH), Math.sin(t * 7) * 6) + burst(540, 760, t, kd + .05, YEL, 330, 22);
  } else {
    const a = easeOut(seg(t, tj, rb)), b = easeOut(seg(t, lb, w(13) + .1));
    s += G(540, 520, pop(t, tj - .05, .22), kotak(920, 190, '#fff', INK, 36, 14) + `<rect x="-444" y="-79" width="${f(Math.max(40, 660 * a))}" height="158" rx="24" fill="${BIRU}"/>` + (a > .9 ? T(-114, -6, 'RM750 RIBU', 72, '#fff') + T(-114, 52, 'YANG PERTAMA', 46, '#fff') : '') + (b > .04 ? `<rect x="226" y="-79" width="${f(218 * b)}" height="158" rx="24" fill="${MERAH}"/>` : '') + (b > .85 ? T(335, -4, 'LEBIH', 58, '#fff') + T(335, 48, 'DARI TU', 44, '#fff') : ''));
    const an = (x, h, col) => G(x, 666 + Math.sin(t * 9) * 8, pop(t, h - .12, .2), `<path d="M-24,-40 H24 V6 H60 L0,58 L-60,6 H-24 Z" fill="${col}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`);
    s += an(360, em, BIRU) + an(790, e2, MERAH) + bulat(360, 895, 1.02 * pop(t, em, .24) * (1 + .1 * punch(t, pr)), '4%', BIRU) + bulat(790, 895, 1.02 * pop(t, e2, .24) * (1 + .1 * punch(t, l2)), '4.5%', MERAH) + burst(360, 895, t, em + .03, YEL, 230, 20) + burst(790, 895, t, l2, YEL, 230, 20);
  }
  const g = o => t > em && t < lb ? cheer(t + o, 13) : tunjuk(t, o);
  s += puan({ x: 150, y: 1375 + hop(t, 10, 14), s: .47, expr: t > e2 ? 'confident' : 'grin', look: [.6, -.8], sway: Math.sin(t * 9) * 9, ...g(0) }) + encik({ x: 930, y: 1375 + hop(t + .15, 10, 14), s: .47, flip: true, expr: t > e2 ? 'surprised' : 'grin', look: [.6, -.8], ...g(.1) });
  return s;
}
function s6(t, w) {                          // upgrade 2: gembok terbuka
  const bl = w(2), mh = w(3), kd = w(5), wl = w(6), ln = w(7), bh = w(10), hb = w(11), buka = t > kd - .05;
  let s = rays(t * 3, '#D8F5E3', '#B4E8C9');
  s += rumahN(455, 1184, .68, '1', '#4C8FD6', BIRU) + rumahN(828, 1184, .68 * (1 + .08 * punch(t, kd)), '2', '#2EB872', GREEN, 1, !buka);
  const q = seg(t, kd - .05, kd + .55);
  if (q < 1) s += gembok(828 + 150 * q, 1040 + (q > 0 ? -420 * q + 900 * q * q : 0), 1.15 * (t > bl && !buka ? 1 + .05 * Math.sin(t * 40) : 1), easeOut(seg(t, mh, kd)), q * 80 + (t > bl && !buka ? Math.sin(t * 34) * 7 : Math.sin(t * 6) * 3));
  s += burst(828, 1040, t, kd, YEL, 230, 22) + confetti(t, kd, 60, 780, 800);
  if (buka) s += G(828, 1040, pop(t, kd + .05, .24) * (1 + .04 * Math.sin(t * 11)), `<circle r="98" fill="#2EB872" stroke="${INK}" stroke-width="13"/><path d="M-44,4 L-12,38 L48,-36" stroke="#fff" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
  s += bakiLoan(455, 1282, (t < ln ? 1 : 1 + .1 * punch(t, ln) + .12 * punch(t, hb)), .32 + .03 * Math.sin(t * 6), t > bh - .05 ? 'belum habis' : 'LOAN RUMAH 1');
  s += t > hb - .05 ? cop(560, 545, t, hb, 'TAK PERLU TUNGGU!', GREEN, 66, -3) : t > bl - .05 && t < wl ? cop(560, 545, t, bl, 'BOLEH MOHON!', GREEN, 92, -3) : t < bl ? nombor(560, 530, pop(t, .03, .24) * 1.2 * (1 + .1 * punch(t, w(1))), '2', GREEN) : G(560, 545, 1, kotak(92 * 12 * .66 + 70, 147, '#fff', GREEN, 24, 16) + T(0, 33, 'BOLEH MOHON!', 92, GREEN), -3);
  s += encik({ x: 160, y: 1320 + (buka ? hop(t, 12, 34) : hop(t, 10, 12)), s: .7, expr: buka ? 'grin' : t > bl ? 'surprised' : 'confident', look: [.8, -.3], ...(buka ? cheer(t, 13) : tunjuk(t)) });
  return s;
}
function s7(t, w) {                          // margin sampai 90% kalau yang pertama belum habis
  const jg = w(1), ex = w(2), kl = w(4), bh = w(8), mg = w(9), sm = w(11), pr = w(13), bk = w(15), sd = w(17), sn = w(18);
  let s = rays(t * 3, '#FFD9CF', '#FFBFAF');
  if (t < kl - .06) s += amaran(540, 740, 1.5 * pop(t, .03, .24) * (1 + .08 * punch(t, ex)), Math.sin(t * 14) * 4) + burst(540, 740, t, jg, YEL, 360, 22);
  else if (t < mg - .06) s += rumahN(540, 1130, .95 * pop(t, kl, .24), '1', '#4C8FD6', BIRU) + bakiLoan(540, 1240, 1.25 * pop(t, w(7), .22) * (1 + .08 * punch(t, bh)), .35 + .03 * Math.sin(t * 6), 'belum habis') + burst(540, 1240, t, bh, YEL, 290, 18);
  else {
    const C = 2 * Math.PI * 150, q = .9 * easeOut(seg(t, sm - .1, pr)), r = easeOut(seg(t, bk, bk + .3));
    s += G(540, 690, 1.24 * pop(t, mg - .04, .24) * (1 + .06 * punch(t, pr)), `<circle r="205" fill="#fff" stroke="${INK}" stroke-width="11"/><circle r="150" fill="none" stroke="#E4DED2" stroke-width="74"/><circle r="150" fill="none" stroke="${BIRU}" stroke-width="74" stroke-dasharray="${f(C * q)} ${f(C)}" transform="rotate(-90)"/>` + (r > 0 ? `<circle r="150" fill="none" stroke="${DARAH}" stroke-width="74" stroke-dasharray="${f(C * .1 * r)} ${f(C)}" transform="rotate(234)"/>` : '') + T(0, 4, Math.round(q * 100) + '%', 92, BIRU) + T(0, 48, 'LPPSA', 40, INK)) + burst(540, 690, t, pr, YEL, 340, 22);
    if (t > bk - .05) s += G(300, 470, pop(t, bk + .1, .22) * (1 + .1 * punch(t, sn)), kotak(330, 130, DARAH, INK, 34, 12) + T(0, 28, 'BAKI 10%', 66, '#fff'), -6) + bigSack(540, 1380, .62 * pop(t, sd - .1, .24), ['RM'], DARAH, '#A91E2D', 1 + Math.sin(t * 7) * .02, 130);
  }
  const g = o => t < kl || t > bk ? { ...pegang, tilt: goyang(t + o) } : tunjuk(t, o), e = t < kl || t > bk ? 'surprised' : 'confident';
  s += puan({ x: 135, y: 1350 + shake(t, jg, 14), s: .58, expr: e, look: [.7, -.6], sway: Math.sin(t * 9) * 9, ...g(0) }) + encik({ x: 945, y: 1350 + shake(t, jg, 14), s: .58, flip: true, expr: e, look: [.7, -.6], ...g(.1) });
  return s + (t > bk ? cop(540, 1045, t, sn, 'DUIT SENDIRI!', DARAH, 62, -3) : '');
}
function s8(t, w) {                          // RM1 juta = had maksimum, ikut gaji bersih dan baki kelayakan
  const st = w(0), jt = w(1), hd = w(4), mk = w(5), gj = w(8), bs = w(9), bk = w(11), kl = w(12), k = easeIO(seg(t, w(7) - .15, w(7) + .1));
  let s = rays(t * 3, '#CFE2FF', '#A9CBFF');
  s += G(540, lerp(660, 490, k), lerp(1.25, .84, k) * pop(t, .03, .24) * (1 + .08 * punch(t, jt)), kotak(720, 230, '#fff', INK, 44, 13) + `<rect x="-338" y="-93" width="676" height="186" rx="30" fill="none" stroke="${BIRU}" stroke-width="10"/>` + T(0, 50, 'RM1 JUTA', 138, BIRU), -2) + burst(540, 660, t, jt, YEL, 390, 22);
  s += baris(540, 700, pop(t, gj - .05, .22) * (1 + .05 * punch(t, bs)), 'GAJI BERSIH', 1, INK) + baris(540, 860, pop(t, bk - .05, .22) * (1 + .05 * punch(t, kl)), 'BAKI KELAYAKAN', 1, INK) + burst(540, 700, t, gj, YEL, 440, 18) + burst(540, 860, t, bk, YEL, 440, 18);
  const p = pop(t, w(7) + .05, .24);
  s += G(540, 1300, p * .8, `<rect x="-150" y="-190" width="300" height="250" rx="26" fill="#3B4252" stroke="${INK}" stroke-width="13"/><rect x="-118" y="-160" width="236" height="62" rx="10" fill="#CFEBC0" stroke="${INK}" stroke-width="8"/>` + T(0, -113, 'RM ?', 50, INK) + Array.from({ length: 8 }, (_, i) => `<rect x="${-116 + (i % 4) * 62}" y="${-74 + Math.floor(i / 4) * 60}" width="46" height="44" rx="9" fill="${i === 7 ? JINGGA : Math.floor(t * 8) % 8 === i ? YEL : '#fff'}" stroke="${INK}" stroke-width="6"/>`).join(''), Math.sin(t * 6) * 3);
  s += puan({ x: 175, y: 1360 + hop(t, 10, 16), s: .52, expr: t > gj ? 'confident' : 'surprised', look: [.6, -.7], sway: Math.sin(t * 9) * 9, ...tunjuk(t) }) + encik({ x: 905, y: 1360 + hop(t + .15, 10, 16), s: .52, flip: true, expr: t > gj ? 'confident' : 'surprised', look: [.6, -.7], ...tunjuk(t, .4) });
  return s + (t < w(7) - .1 ? cop(540, 900, t, hd, 'HAD MAKSIMUM', DARAH, 92, -4) : '');
}
function s9(t, w) {                          // undi: rumah pertama ke kedua, komen
  const a = w(6), b = w(9), km = w(10), pul = h => 1 + .14 * punch(t, h, 1, 6) + .03 * Math.sin(t * 10 + h), on = t > km;
  let s = split(t);
  s += kad(285, 510, pop(t, .02, .24) * pul(a), 'RUMAH', 'PERTAMA', MERAH, -6).replace('font-size="122"', 'font-size="104"') + kad(795, 510, pop(t, .08, .24) * pul(b), 'RUMAH', 'KEDUA', BIRU, 6).replace('font-size="122"', 'font-size="104"') + vs(540, 680, pop(t, .12, .24) * .74, t) + burst(285, 510, t, a, YEL, 250, 18) + burst(795, 510, t, b, YEL, 250, 18);
  const wv = Math.sin(t * 14) * 24, g = k => ({ front: [90, -150 + wv * k, -1], back: [-90, -150 - wv * k, 1], tilt: Math.sin(t * 9) * 5 * k });
  s += puan({ x: 215, y: 1310 + (t > a ? hop(t, 11, 36) : 0), s: .86, expr: 'grin', look: [.3, -.4], sway: Math.sin(t * 9) * 10, ...g(1) }) + encik({ x: 865, y: 1310 + (t > b ? hop(t + .1, 11, 36) : 0), s: .86, expr: 'grin', look: [-.3, -.4], ...g(-1) });
  return s + (on ? G(540, 990, 1.35 * pop(t, km, .22) * (1 + .05 * Math.sin(t * 14)), `<path d="M-150,-62 q0,-30 30,-30 H120 q30,0 30,30 V30 q0,30 -30,30 H-20 L-62,104 L-68,60 H-120 q-30,0 -30,-30 Z" fill="${GREEN}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>${T(0, 10, 'KOMEN!', 66, '#fff')}`) + burst(540, 990, t, km, YEL, 240, 20) + confetti(t, km, 54, 540, 800) : '');
}

function s10(t, w) {                          // CTA: klik nombor di bio, jangan lupa follow
  const mk = w(2), kl = w(3), nb = w(4), bi = w(6), jl = w(7), fo = w(9) + .12, inf = w(12), ll = w(14);
  const tekan = nb + .12, on = t > fo, tap = t > tekan;
  let s = rays(t) + confetti(t, tekan, 44, 540, 850) + confetti(t, fo, 60, 540, 800);
  const y0 = 860 + (1 - easeOut(seg(t, .0, .3))) * 900;
  let p = `<rect x="-282" y="-470" width="580" height="960" rx="66" fill="#000" opacity=".16"/>` + kotak(564, 940, INK, INK, 64, 8) + `<rect x="-258" y="-446" width="516" height="892" rx="44" fill="#fff"/><rect x="-66" y="-430" width="132" height="30" rx="15" fill="${INK}"/>`;
  p += `<circle cy="-296" r="84" fill="#1B2A4A" stroke="${YEL}" stroke-width="10"/>` + house(0, -256, .26) + `<rect x="-120" y="-190" width="240" height="26" rx="13" fill="#D9D2C5"/>`;
  p += G(0, -92, 1 + .16 * punch(t, fo, 1, 7) + (t > jl && !on ? .05 * Math.sin(t * 14) : 0), `<rect x="-205" y="-54" width="410" height="108" rx="54" fill="${on ? GREEN : MERAH}" stroke="${INK}" stroke-width="10"/>${T(0, 22, on ? '✓ FOLLOWING' : '+ FOLLOW', on ? 50 : 64, '#fff')}`);
  p += T(-196, 24, 'BIO', 40, '#8A8178') + G(0, 100, pop(t, .15, .2) * (1 + .16 * punch(t, tekan, 1, 7) + (t > mk && !tap ? .05 * Math.sin(t * 14) : 0)), `<rect x="-232" y="-60" width="464" height="120" rx="26" fill="${tap ? '#2EB872' : YEL}" stroke="${INK}" stroke-width="10"/><g transform="translate(-172,0)"><circle r="38" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M-17,-15 q-4,-8 5,-11 l8,13 l-6,7 q5,10 13,13 l7,-6 l13,8 q-3,10 -12,8 q-23,-6 -28,-32 Z" fill="${GREEN}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>${T(44, 19, 'NOMBOR SAYA', 48, tap ? '#fff' : INK)}`);
  for (let i = 0; i < 6; i++) p += `<rect x="${-232 + (i % 3) * 158}" y="${196 + Math.floor(i / 3) * 122}" width="148" height="112" rx="14" fill="${['#BFE6FF', '#FFE4A0', '#CFEBC0', '#F7C9D2', '#D9CCF2', '#FFD3B0'][i]}" stroke="${INK}" stroke-width="5"/>` + house(-158 + (i % 3) * 158, 296 + Math.floor(i / 3) * 122, .17, ['#E07A5F', '#4C8FD6', '#7CC56B'][i % 3]);
  s += G(540, y0, .98, p) + burst(540, 960, t, tekan, YEL, 300, 20) + burst(540, 770, t, fo, YEL, 280, 20);
  const a = seg(t, kl - .1, tekan), b = seg(t, jl, fo), px = a < 1 || b <= 0 ? lerp(960, 640, easeOut(a)) : lerp(640, 620, easeIO(b)), py = a < 1 || b <= 0 ? lerp(1250, 985, easeOut(a)) : lerp(985, 800, easeIO(b));
  const g = i => (on || (tap && t < jl)) ? cheer(t + i * .1, 13) : { front: [112, -60 + Math.sin(t * 10 + i) * 16, -1] };
  s += puan({ x: 155, y: 1372 + hop(t, 10, on ? 26 : 10), s: .56, expr: 'grin', look: [.7, -.5], ...g(0) }) + encik({ x: 925, y: 1372 + hop(t + .15, 10, on ? 26 : 10), s: .55, flip: true, expr: 'grin', look: [.7, -.5], ...g(1) });
  return s + jari(px, py, Math.min(clamp((t - kl + .1) * 8), 1 - seg(t, fo + .35, fo + .55)));
}

/* ---------- kad atas: [indeks perkataan, html] ---------- */
const two = (a, b, col) => `<div style="font-size:${Math.min(56, Math.floor(860 / a.length))}px">${a}</div><div style="font-size:${Math.min(98, Math.floor(860 / b.length))}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('PENJAWAT AWAM', 'STOP!', DARAH)], [3, () => two('BERITA BAIK!', 'LPPSA UPGRADE', BIRU)], [12, () => two('DAH BOLEH', 'RUMAH KE-2!', GREEN)]],
  [[-1, () => two('PERATURAN', 'DULU', MERAH)], [7, () => two('DULU', 'KENA TUNGGU', MERAH)]],
  [[-1, () => two('MULAI', '4 OKT 2026', DARAH)], [9, () => two('ADA DUA', 'UPGRADE!', BIRU)]],
  [[-1, () => two('UPGRADE 1', 'HAD NAIK', BIRU)]],
  [[-1, () => two('KADAR LPPSA', 'BERAPA?', DARAH)], [9, () => two('KADAR SETAHUN', '4% & 4.5%', BIRU)]],
  [[-1, () => two('UPGRADE 2', 'RUMAH KEDUA', GREEN)]],
  [[-1, () => two('TAPI', 'TUNGGU DULU!', DARAH)], [9, () => two('MARGIN RUMAH 2', 'SAMPAI 90%*', BIRU)], [15, () => two('BAKI 10%', 'SEDIA SENDIRI', DARAH)]],
  [[-1, () => two('INGAT!', 'BUKAN AUTO', DARAH)], [7, () => two('IKUT', 'KELAYAKAN', BIRU)]],
  [[-1, () => two('KAU NAK GUNA', 'UNTUK APA?', INK)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, 'Penjawat awam'], [2, '<b>STOP!</b>'], [3, '<b>LPPSA</b>'], [4, 'dah <b>UPGRADE!</b>'], [6, 'Rumah <b>pertama</b>'], [8, 'belum habis bayar'], [12, 'dah boleh mohon'], [15, '<b>RUMAH KEDUA!</b>']],
  [[0, '<b>Dulu</b>'], [1, 'nak beli'], [3, '<b>rumah kedua</b>'], [5, 'guna <b>LPPSA?</b>'], [7, 'Kena <b>habiskan dulu</b>'], [10, 'loan'], [11, '<b>rumah pertama!</b>']],
  [[0, 'Tapi mulai'], [2, '<b>4 Oktober</b>'], [4, '<b>2026</b>'], [9, 'ada <b>dua</b>'], [11, '<b>UPGRADE BESAR!</b>']],
  [[0, '<b>Upgrade pertama!</b>'], [2, 'Had maksimum <b>naik</b>'], [5, 'dari'], [6, '<b>RM750 ribu</b>'], [11, 'jadi <b>RM1 JUTA!</b>']],
  [[0, '<b>Kadar</b> dia?'], [2, '<b>RM750 ribu</b>'], [7, 'yang pertama'], [9, '<b>4%</b>'], [11, 'Lebih dari tu'], [14, '<b>4.5%!</b>']],
  [[0, '<b>Upgrade kedua!</b>'], [2, 'Boleh mohon'], [4, '<b>RUMAH KEDUA!</b>'], [6, 'walaupun loan'], [8, 'rumah pertama'], [10, '<b>belum habis!</b>']],
  [[0, 'Tapi jangan'], [2, '<b>excited dulu!</b>'], [4, 'Kalau yang pertama'], [7, '<b>belum habis</b>'], [9, 'margin sampai'], [11, '<b>90%</b> je'], [15, '<b>Bakinya</b>'], [16, 'kena <b>sedia sendiri!</b>']],
  [[0, '<b>RM1 juta</b> tu pun'], [4, '<b>HAD MAKSIMUM</b> tau!'], [7, 'Ikut <b>gaji bersih</b>'], [10, 'dan <b>baki</b>'], [12, '<b>kelayakan</b> kau!']],
  [[0, 'Kau nak guna'], [3, '<b>LPPSA</b> untuk'], [5, '<b>rumah pertama</b>'], [7, 'ke <b>rumah kedua?</b>'], [10, '<b>KOMEN</b> sekarang!']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const DISC = ['Mulai 4 Okt 2026. Tertakluk baki kelayakan dan syarat LPPSA.', 'Peraturan sebelum 4 Okt 2026.', 'Sumber: Notis Makluman LPPSA, 25 Sept 2026.',
  '*Had maksimum, ikut kelayakan pemohon.<br>Bukan jumlah automatik.', 'Kadar dikira atas jumlah pembiayaan pertama dan kedua.<br>Tertakluk syarat LPPSA.',
  'Potongan gaji loan pertama kena dah berjalan<br>dan tiada tunggakan. Tertakluk baki kelayakan.', '*Bagi pembiayaan kedua, jika yang pertama belum selesai.<br>Tertakluk syarat LPPSA.',
  'Info umum. Semak kelayakan sebenar dengan LPPSA.', 'Info umum. Semak kelayakan sebenar dengan LPPSA.', 'Info umum sahaja. Kelulusan ikut LPPSA.'];
const HITS = [[2, 5, 7, 16], [4, 7, 8, 12], [2, 8, 10, 12], [1, 6, 13], [0, 9, 14], [1, 5, 11], [1, 8, 13, 18], [1, 4, 8, 11], [6, 9, 10], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
const WORDS = [17, 13, 13, 14, 18, 12, 19, 14, 12, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
