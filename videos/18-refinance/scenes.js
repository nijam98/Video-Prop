// Refinance tu apa? w(i) = saat perkataan ke-i dalam babak itu. CTA (s10) sama dengan video 16 dan 17.
// Fakta dalam README.md.

/* ---------- alat video 17 ---------- */
const garisPutih = `stroke="${INK}" stroke-width="13" paint-order="stroke" stroke-linejoin="round"`;
const kadHarga = (x, y, p, atas, bawah, col, w = 860, rot = 0) => G(x, y, p, kotak(w, 158, '#fff', INK, 30, 12) + `<text x="${-w / 2 + 44}" y="21" font-size="58" font-weight="700" fill="${INK}" font-family="${FONT}">${atas}</text><text x="${w / 2 - 44}" y="27" text-anchor="end" font-size="78" font-weight="700" fill="${col}" font-family="${FONT}">${bawah}</text>`, rot);
const jari = (x, y, o = 1) => o <= 0 ? '' : `<g transform="translate(${f(x)},${f(y)}) rotate(-18)" opacity="${f(o * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
const tuju = (t, k = 9) => ({ front: [112, -84 + Math.sin(t * k) * 12, -1] });
const pulau = `<path d="M-330,0 V46 H330 V0 Z" fill="#8A5A3B" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><path d="M-270,-70 H270 L330,0 H-330 Z" fill="#9BD586" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`;
const betul = (x, y, p, r = 150) => G(x, y, p, `<circle r="${r}" fill="#2EB872" stroke="${INK}" stroke-width="16"/><path d="M${-r * .45},${r * .04} L${-r * .12},${r * .38} L${r * .48},${-r * .36}" stroke="#fff" stroke-width="${r * .26}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
const hati = (x, y, p, rot = 0) => G(x, y, p, `<path d="M0,150 C-190,20 -170,-140 -80,-140 C-35,-140 -10,-110 0,-80 C10,-110 35,-140 80,-140 C170,-140 190,20 0,150 Z" fill="${DARAH}" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/><path d="M-104,-84 q16,-28 44,-22" stroke="#fff" stroke-width="15" fill="none" stroke-linecap="round"/>`, rot);
const anak = (x, y, p, dy = 0) => G(x, y + dy, p, `<path d="M-30,-90 H30 V10 H72 L0,96 L-72,10 H-30 Z" fill="${GREEN}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>`);
const garisLuarPutih = `stroke="#fff" stroke-width="12" paint-order="stroke" stroke-linejoin="round"`;

/* ---------- alat video 18 ---------- */
const bankN = (x, y, s, n, col = YEL, mati = 0) => `<g transform="translate(${f(x)},${f(y)}) scale(${s})" ${mati ? `style="filter:grayscale(${mati})"` : ''}>${pulau}<g transform="translate(0,-28)">${bank.replace(YEL, col)}</g></g>` + label(x, y - 505 * s, 1, 'BANK ' + n, mati > .5 ? '#8A8178' : col === YEL ? JINGGA : col, 50);
const gariTebal = `stroke="#fff" stroke-width="30" paint-order="stroke" stroke-linejoin="round"`;
const soal = (x, y, p, sz = 480, rot = 0, col = DARAH) => G(x, y, p, `<text y="${f(sz * .36)}" text-anchor="middle" font-size="${sz}" font-weight="700" font-family="${FONT}" fill="${INK}" stroke="${INK}" stroke-width="58" stroke-linejoin="round">?</text>` + T(0, sz * .36, '?', sz, col, gariTebal), rot);
const nombor = (x, y, p, n, col = DARAH) => G(x, y, p, `<circle r="92" fill="${col}" stroke="${INK}" stroke-width="14"/><circle r="74" fill="none" stroke="#fff" stroke-width="6"/>` + T(0, 43, n, 122, '#fff'));
const nota = (x, y, p, rot = 0) => G(x, y, p, `<rect x="-88" y="-46" width="176" height="92" rx="12" fill="#7CC56B" stroke="${INK}" stroke-width="9"/><rect x="-72" y="-31" width="144" height="62" rx="7" fill="none" stroke="#fff" stroke-width="5"/><circle r="27" fill="#fff" stroke="${INK}" stroke-width="5"/>` + T(0, 12, 'RM', 32, GREEN), rot);
const hujanNota = (t, t0, n = 16) => t < t0 ? '' : Array.from({ length: n }, (_, i) => { const p = ((t - t0) * (.42 + rnd(i) * .22) + rnd(i + 30)) , y = 330 + (p % 1) * 900; return p < rnd(i + 30) + .02 ? '' : nota(90 + rnd(i + 7) * 900, y, .62 * Math.min(1, (1 - p % 1) * 6, (p % 1) * 8), Math.sin(t * 3 + i) * 30); }).join('');
const barisKos = (x, y, p, txt, col = DARAH) => G(x, y, p, kotak(800, 142, '#fff', INK, 32, 12) + `<circle cx="-312" r="50" fill="${col}" stroke="${INK}" stroke-width="9"/>` + T(-312, 16, 'RM', 44, '#fff') + `<text x="-232" y="27" font-size="74" font-weight="700" fill="${INK}" font-family="${FONT}">${txt}</text>`);
const kadSebab = (x, y, p, n, a, b, col, w = 286) => G(x, y, p, kotak(w, 400, '#fff', INK, 34, 13) + nombor(0, -92, .92, n, col) + T(0, 78, a, 54, INK) + T(0, 140, b, 54, col));
const kadLoan = (x, y, p, a, b, col, ikon, rot = 0) => G(x, y, p, `<rect x="-192" y="-232" width="404" height="490" rx="34" fill="#000" opacity=".14"/>` + kotak(400, 480, '#fff', INK, 34, 13) + `<path d="M-200,-120 V-206 q0,-34 34,-34 H166 q34,0 34,34 V-120 Z" fill="${col}" stroke="${INK}" stroke-width="13"/>` + T(0, -160, a, 48, '#fff') + ikon + T(0, 196, b, 46, INK), rot);
const bulanBintang = `<path d="M44,-78 A84,84 0 1 0 44,78 A66,66 0 1 1 44,-78 Z" fill="${YEL}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>` + star(52, 0, 40, YEL).replace(/stroke-width="[^"]*"/, 'stroke-width="9"');
const anakPanah = (x, y, p, dx = 0) => G(x + dx, y, p, `<path d="M-84,-28 H10 V-66 L92,0 L10,66 V28 H-84 Z" fill="${GREEN}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>`);
const kalendarB = (x, y, p, rot = 0) => G(x, y, p, `<rect x="-235" y="-205" width="490" height="460" rx="34" fill="#000" opacity=".15"/>` + kotak(490, 460, '#fff', INK, 34, 13) + `<path d="M-245,-86 V-196 q0,-34 34,-34 H211 q34,0 34,34 V-86 Z" fill="${DARAH}" stroke="${INK}" stroke-width="13"/>` + [-130, 130].map(k => `<rect x="${k - 15}" y="-272" width="30" height="88" rx="15" fill="#D5DCE4" stroke="${INK}" stroke-width="9"/>`).join('') + T(0, -122, 'JANUARI', 78, '#fff') + T(0, 118, '2027', 196, INK), rot);

/* ---------- babak ---------- */
function s1(t, w) {                          // hook: refinance tu apa
  const ap = w(2), sb = w(5), rm2 = w(7), tk = w(9), fh = w(10), bingung = t > tk - .05;
  let s = rays(t);
  s += tapak(540, 1130, .92) + burst(540, 640, t, .05, YEL, 330, 22) + burst(540, 640, t, ap, YEL, 330, 22);
  s += soal(540, 640, 1 + .05 * Math.sin(t * 6) + .12 * punch(t, ap) + .1 * punch(t, tk), 460, Math.sin(t * 4) * 7);
  if (t > sb - .05 && !bingung) s += bual(226, 590, pop(t, sb, .2), ['Refinance!'], 200, 850, INK, 37) + bual(856, 650, pop(t, rm2 - .25, .2), ['Refinance!'], 880, 870, INK, 37);
  if (bingung) for (const [x, y, d] of [[130, 760, 0], [255, 620, .1], [825, 620, .05], [950, 760, .15]]) s += soal(x, y + Math.sin(t * 7 + x) * 12, pop(t, tk + d, .2), 150, Math.sin(t * 5 + x) * 12, [BIRU, JINGGA, UNGU, BIRU][Math.round(x / 260) % 4]);
  const g = bingung ? { expr: 'surprised', ...pening } : null;
  s += aiman({ x: 185, y: 1366, s: .78, look: [.6, -.7], ...(g || { expr: t < sb ? 'surprised' : 'grin', ...tuju(t) }) }) + mira({ x: 895, y: 1366, s: .76, flip: true, look: [.6, -.7], ...(g || { expr: t < sb ? 'surprised' : 'grin', ...(t < sb ? {} : tuju(t + .2)) }) });
  return s + (bingung ? cop(540, 1275, t, tk, 'TAK FAHAM?', DARAH, 92, -3) + burst(540, 1275, t, fh, YEL, 400, 20) : '');
}
function s2(t, w) {                          // Bank B ambil alih loan dari Bank A
  const sn = w(0), bb = w(3), am = w(4), ln = w(6), ba = w(11), by = w(15), b2 = w(18);
  const q = easeIO(seg(t, am - .05, ln + .15)), siap = t > by - .05;
  let s = rays(t);
  s += bankN(262, 850, .72 * (1 + .06 * punch(t, ba)), 'A', YEL, siap ? .85 : 0) + G(0, 0, 1, bankN(818, 850, .72 * (1 + .08 * punch(t, bb) + .07 * punch(t, b2)), 'B', '#6CB6F0'));
  s += house(540, 1186, .62) + burst(818, 680, t, bb, YEL, 220, 18) + burst(818, 680, t, b2, YEL, 220, 18);
  const lx = lerp(262, 818, q), ly = 850 - Math.sin(q * Math.PI) * 330;
  if (t < by - .05) s += G(lx, ly, pop(t, .05, .2), bigSack(0, 0, .5 * (1 + .08 * punch(t, ln)), ['LOAN'], DARAH, '#A91E2D', 1, 104), Math.sin(t * 10) * 5 * (q > 0 && q < 1 ? 1 : 0)) + burst(818, 760, t, ln + .15, '#fff', 170, 16);
  else {
    s += betul(262, 720, pop(t, by, .22), 84);
    for (let i = 0; i < 4; i++) { const p = ((t - by) * 1.3 + i / 4) % 1; s += nota(lerp(250, 790, p), lerp(1060, 790, p) - Math.sin(p * Math.PI) * 120, .62 * Math.min(1, p * 6, (1 - p) * 6), p * 40 - 20); }
  }
  s += aiman({ x: 175, y: 1366, s: .72, expr: 'grin', look: [.6, -.6], ...(t < bb - .05 ? cheer(t, 13) : tuju(t)) }) + mira({ x: 905, y: 1366, s: .7, flip: true, expr: 'grin', look: [.4, -.8], ...(siap ? cheer(t, 12) : tuju(t + .2)) });
  return s + (siap ? cop(540, 1278, t, by, 'BAYAR PADA BANK B', GREEN, 74, -3) : t > am - .05 ? cop(540, 1278, t, am, 'AMBIL ALIH LOAN', BIRU, 80, -3) : cop(540, 1278, t, sn, 'SENANG JE!', GREEN, 96, -3));
}
function s3(t, w) {                          // sebab 1: wang tunai
  const sb = w(3), pt = w(4), wg = w(6), co = w(9);
  let s = rays(t);
  if (t < sb - .06) {
    s += house(540, 1186, .95) + soal(540, 600, 1 + .06 * Math.sin(t * 9), 330, Math.sin(t * 6) * 8, BIRU);
    return s + aiman({ x: 175, y: 1366, s: .78, expr: 'surprised', look: [.6, -.8], ...pening }) + siti({ x: 905, y: 1366, s: .76, flip: true, expr: 'surprised', look: [.6, -.8] });
  }
  s += hujanNota(t, wg);
  s += bigSack(540, 1186, 1.3 * pop(t, wg - .3, .24) * (1 + .07 * punch(t, co) + .05 * punch(t, wg)), ['WANG', 'TUNAI'], GREEN, '#157A45', 1 + Math.sin(t * 6) * .015, 84) + burst(540, 960, t, wg, YEL, 320, 22) + burst(540, 960, t, co, YEL, 340, 22);
  s += nombor(540, 500, 1.05 * pop(t, sb, .24) * (1 + .1 * punch(t, pt)), '1');
  const on = t > wg;
  s += aiman({ x: 165, y: 1366 + (on ? hop(t, 12, 22) : 0), s: .76, expr: 'grin', look: [.6, -.7], ...(on ? cheer(t, 13) : tuju(t)) }) + siti({ x: 915, y: 1366 + (on ? hop(t + .1, 12, 22) : 0), s: .74, flip: true, expr: 'grin', look: [.6, -.7], ...(on ? cheer(t + .1, 13) : {}) });
  return s + (t > co - .05 ? cop(540, 1278, t, co, 'CASH OUT!', GREEN, 104, -3) + confetti(t, co, 54, 540, 780) : '');
}
function s4(t, w) {                          // contoh RM200k -> RM300k, lebihan RM100k
  const b0 = w(1), b1 = w(5), l0 = w(6), l1 = w(11), e0 = w(12), e1 = w(14), co = w(16);
  let s = rays(t);
  s += kadHarga(540, 480, pop(t, .05, .24) * (1 + .05 * punch(t, b1)), 'Baki di Bank A', rm(200000 * easeOut(seg(t, w(3) - .15, b1))), DARAH, 900);
  s += kadHarga(540, 655, pop(t, l0, .22) * (1 + .05 * punch(t, l1)), 'Bank B lulus', rm(300000 * easeOut(seg(t, w(9) - .15, l1))), BIRU, 900);
  if (t > l1 - .2) {                         // bar: 200 bayar Bank A + 100 lebihan
    const p = pop(t, l1 - .15, .24), a = easeOut(seg(t, l1, l1 + .35)), q = easeOut(seg(t, e0, e1));
    s += G(540, 870, p, kotak(900, 170, '#fff', INK, 34, 13) + `<rect x="-436" y="-71" width="${f(Math.max(40, 580 * a))}" height="142" rx="22" fill="${DARAH}"/>` + (a > .9 ? T(-146, -8, 'BAYAR BANK A', 50, '#fff') + T(-146, 48, 'RM200,000', 50, '#fff') : '') +
      (q > .05 ? `<rect x="152" y="-71" width="${f(284 * q)}" height="142" rx="22" fill="${GREEN}"/>` : '') + (q > .85 ? T(294, -8, 'LEBIHAN', 48, '#fff') + T(294, 48, 'RM100,000', 48, '#fff') : '')) + burst(834, 870, t, e1, YEL, 170, 18);
  }
  const on = t > co;
  if (on) s += [300, 420, 540, 660, 780].map((x, i) => nota(x, 1090 + hop(t + i * .13, 9, 50), .8 * pop(t, co + i * .06, .2), Math.sin(t * 5 + i) * 14)).join('');
  s += aiman({ x: 260, y: 1370 + (on ? hop(t, 12, 18) : 0), s: .58, expr: 'grin', look: [.5, -.8], ...(on ? cheer(t, 13) : tuju(t)) }) + mira({ x: 820, y: 1370 + (on ? hop(t + .1, 12, 18) : 0), s: .56, flip: true, expr: t > l1 && !on ? 'surprised' : 'grin', look: [.5, -.8], ...(on ? cheer(t + .1, 13) : tuju(t + .2)) });
  return s + (on ? cop(540, 1288, t, co, 'INI CASH OUT!', GREEN, 86, -3) : '');
}
function s5(t, w) {                          // sebab 2: kadar lagi rendah
  const kd = w(3), rd = w(5), du = w(6), kc = w(8), sk = w(9), st = w(12), bo = w(13), ct = w(18);
  let s = rays(t);
  if (t < du - .06) {
    s += nombor(540, 488, .98 * pop(t, .04, .24) * (1 + .1 * punch(t, w(1))), '2', BIRU);
    s += G(540, 850, pop(t, kd - .1, .24) * (1 + .07 * punch(t, rd)), `<circle r="235" fill="${YEL}" stroke="${INK}" stroke-width="16"/><circle r="200" fill="#fff" stroke="${INK}" stroke-width="9"/>` + T(0, 100, '%', 280, DARAH)) + anak(800, 800, pop(t, w(4), .2) * 1.3, Math.sin(t * 9) * 14) + burst(540, 850, t, rd, YEL, 260, 20);
    return s + aiman({ x: 175, y: 1366, s: .76, expr: 'grin', look: [.6, -.7], ...tuju(t) }) + siti({ x: 905, y: 1366, s: .74, flip: true, expr: 'grin', look: [.6, -.7], ...(t > rd ? cheer(t, 13) : {}) }) + (t > rd - .3 ? cop(540, 1278, t, w(4), 'LAGI RENDAH!', GREEN, 88, -3) : '');
  }
  const tiang = (x, h, col, p, a, b, tg) => (p <= 0 ? '' : G(x, 1186, 1, `<rect x="-150" y="${f(-h * p)}" width="300" height="${f(h * p)}" rx="18" fill="${col}" stroke="${INK}" stroke-width="13"/>` + (p > .85 ? T(0, -h * p + 88, 'KADAR', 60, '#fff', garisPutih) + T(0, -h * p + 154, tg, 60, '#fff', garisPutih) : ''))) + label(x, 1262, a, b, INK, 48);
  s += tiang(370, 600, DARAH, easeOut(seg(t, du + .1, kc)), pop(t, du, .2), 'DULU', 'TINGGI') + tiang(710, 330, GREEN, easeOut(seg(t, sk + .15, st)) * (1 + .04 * punch(t, ct)), pop(t, sk, .2), 'SEKARANG', 'RENDAH');
  if (t > sk - .02) s += anak(710, 700, pop(t, bo, .22) * 1.2, Math.sin(t * 9) * 12) + burst(710, 1000, t, st, YEL, 220, 18);
  s += label(345, 480, t < sk ? pop(t, kc - .1, .2) : 1, 'GAJI KECIL', '#8A8178', 42) + label(755, 480, pop(t, st - .1, .2), 'GAJI STABIL', GREEN, 42);
  const kini = t > sk - .05, on = t > ct;
  s += aiman({ x: 130, y: 1376 + (on ? hop(t, 12, 18) : 0), s: .6, expr: kini ? 'grin' : 'sad', look: [.6, -.7], ...(on ? cheer(t, 13) : kini ? tuju(t) : {}) }) + siti({ x: 950, y: 1376 + (on ? hop(t + .1, 12, 18) : 0), s: .58, flip: true, expr: kini ? 'grin' : 'tired', look: [.6, -.7], ...(on ? cheer(t + .1, 13) : kini ? tuju(t + .2) : {}) });
  return s + (on ? confetti(t, ct, 50, 540, 800) : '');
}
function s6(t, w) {                          // sebab 3: konvensional ke Islamik
  const tk = w(3), kv = w(5), is = w(8), ht = w(9), tn = w(12);
  let s = rays(t);
  if (t < ht - .06) {
    s += nombor(540, 465, .85 * pop(t, .04, .24) * (1 + .1 * punch(t, w(1))), '3', UNGU);
    s += kadLoan(295, 810, .92 * pop(t, tk, .24) * (1 + .05 * punch(t, kv)), 'KONVENSIONAL', 'LOAN', '#8A8178', G(0, 20, 1, T(0, 50, '%', 210, '#8A8178')), t > w(6) ? -4 : 0);
    s += kadLoan(785, 810, .92 * pop(t, w(7) - .1, .24) * (1 + .08 * punch(t, is)), 'ISLAMIK', 'PEMBIAYAAN', GREEN, G(-6, 24, 1.05, bulanBintang), 3) + anakPanah(540, 810, pop(t, w(6), .2) * .85, Math.sin(t * 10) * 10) + burst(785, 810, t, is, YEL, 290, 20);
    return s + aiman({ x: 195, y: 1370, s: .5, expr: 'grin', look: [.6, -.8], ...tuju(t) }) + mira({ x: 885, y: 1370, s: .49, flip: true, expr: 'grin', look: [.4, -.8], ...(t > is ? cheer(t, 13) : tuju(t + .2)) }) + (t > is - .05 ? cop(540, 1285, t, is, 'TUKAR!', GREEN, 90, -3) : '');
  }
  s += hati(540, 700, 1.5 * pop(t, ht, .24) * (1 + .06 * Math.sin(t * 8)), Math.sin(t * 4) * 3) + burst(540, 700, t, tn, YEL, 340, 22) + confetti(t, tn, 54, 540, 760);
  s += aiman({ x: 175, y: 1366 + hop(t, 10, 18), s: .78, expr: 'happy', look: [.6, -.7], ...cheer(t, 11) }) + mira({ x: 905, y: 1366 + hop(t + .1, 10, 18), s: .76, flip: true, expr: 'happy', look: [.6, -.7], ...cheer(t + .1, 11) });
  return s + (t > w(11) - .05 ? cop(540, 1278, t, w(11), 'LAGI TENANG!', GREEN, 88, -3) : '');
}
function s7(t, w) {                          // ada kos
  const ig = w(1), ks = w(4), gm = w(5), ds = w(6), pn = w(9), lk = w(12);
  let s = rays(t);
  if (t < gm - .06) s += amaran(540, 720, 1.35 * pop(t, .05, .24) * (1 + .08 * punch(t, ig) + .08 * punch(t, ks)), Math.sin(t * 14) * 4) + burst(540, 720, t, ig, YEL, 340, 22);
  else s += barisKos(540, 470, pop(t, gm, .22), 'KOS GUAMAN') + barisKos(540, 645, pop(t, ds, .22), 'DUTI SETEM') + barisKos(540, 820, pop(t, pn, .22) * (1 + .05 * punch(t, lk)), 'PENALTI LOCK-IN', MERAH) + burst(540, 820, t, lk, YEL, 440, 20);
  const g = t > ks ? { expr: 'surprised', ...pening } : { expr: 'surprised' };
  s += zul({ x: 185, y: 1366, s: t < gm ? .78 : .7, look: [.6, -.8], ...g }) + siti({ x: 895, y: 1366, s: t < gm ? .76 : .68, flip: true, look: [.6, -.8], ...(t > gm ? { expr: 'confident', ...tuju(t) } : { expr: 'surprised' }) });
  return s + (t > ks - .05 ? cop(540, 1278, t, ks, 'ADA KOS!', DARAH, 104, -3) : '');
}
function s8(t, w) {                          // mulai Jan 2027: cash out peribadi, 10 tahun
  const ml = w(2), jn = w(3), tj = w(8), co = w(9), pr = w(13), kn = w(14), sp = w(18), th = w(19);
  let s = rays(t);
  if (t < co - .06) s += kalendarB(540, 740, 1.25 * pop(t, ml - .1, .24) * (1 + .06 * punch(t, jn) + .08 * punch(t, tj)), Math.sin(t * 5) * 2.5) + burst(540, 740, t, tj, YEL, 360, 22) + (t < ml - .1 ? amaran(540, 740, 1.2 * pop(t, .03, .2), Math.sin(t * 14) * 4) : '');
  else if (t < kn - .06) {
    s += hujanNota(t, co, 9) + bigSack(540, 1090, 1.45 * pop(t, co, .24) * (1 + .06 * punch(t, pr)), ['CASH', 'OUT'], GREEN, '#157A45', 1 + Math.sin(t * 6) * .015, 98) + cop(540, 1278, t, w(12), 'KEGUNAAN PERIBADI', BIRU, 74, -3);
  } else {
    s += jamD(540, 690, 1.4 * pop(t, kn, .22) * (1 + .07 * punch(t, sp)), t * 700) + burst(540, 690, t, th, YEL, 350, 22);
  }
  const g = t > kn ? { expr: 'surprised', ...pening } : t > co ? { expr: 'grin', ...cheer(t, 12) } : { expr: 'surprised', ...tuju(t) };
  s += aiman({ x: 170, y: 1366, s: .76, look: [.6, -.7], ...g }) + mira({ x: 910, y: 1366, s: .74, flip: true, look: [.6, -.7], ...(t > kn ? { expr: 'surprised' } : g) });
  return s + (t < kn - .06 && t > co ? cop(540, 1278, t, w(12), 'KEGUNAAN PERIBADI', BIRU, 74, -3) : t > sp - .05 ? cop(540, 1278, t, sp, 'MAKSIMUM 10 TAHUN', DARAH, 76, -3) : '');
}
function s9(t, w) {                          // sebab mana satu? komen
  const rf = w(2), a = w(5), b = w(6), c = w(8), km = w(9);
  let s = rays(t);
  const up = (k, i) => pop(t, .05 + i * .1, .24) * (1 + .14 * punch(t, k)), dy = k => t > k && t < k + .35 ? -24 : 0;
  s += kadSebab(228, 640 + dy(a), up(a, 0), '1', 'CASH', 'OUT', GREEN) + kadSebab(540, 640 + dy(b), up(b, 1), '2', 'KADAR', 'RENDAH', BIRU) + kadSebab(852, 640 + dy(c), up(c, 2), '3', 'TUKAR', 'ISLAMIK', UNGU);
  s += burst(228, 640, t, a, YEL, 190, 16) + burst(540, 640, t, b, YEL, 190, 16) + burst(852, 640, t, c, YEL, 190, 16) + confetti(t, km, 54, 540, 800);
  const on = t > km;
  s += aiman({ x: 185, y: 1366 + (on ? hop(t, 12, 20) : 0), s: .72, expr: 'grin', look: [.5, -.8], ...(on ? cheer(t, 13) : tuju(t)) }) + siti({ x: 895, y: 1366 + (on ? hop(t + .1, 12, 20) : 0), s: .7, flip: true, expr: 'grin', look: [.5, -.8], ...(on ? cheer(t + .1, 13) : tuju(t + .2)) });
  return s + (on ? G(540, 1080, 1.5 * pop(t, km, .22) * (1 + .05 * Math.sin(t * 14)), `<path d="M-150,-62 q0,-30 30,-30 H120 q30,0 30,30 V30 q0,30 -30,30 H-20 L-62,104 L-68,60 H-120 q-30,0 -30,-30 Z" fill="${GREEN}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>${T(0, 10, 'KOMEN!', 66, '#fff')}`) : '');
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
  s += aiman({ x: 155, y: 1372 + hop(t, 10, on ? 26 : 10), s: .56, expr: 'grin', look: [.7, -.5], ...g(0) }) + siti({ x: 925, y: 1372 + hop(t + .15, 10, on ? 26 : 10), s: .55, flip: true, expr: 'grin', look: [.7, -.5], ...g(1) });
  return s + jari(px, py, Math.min(clamp((t - kl + .1) * 8), 1 - seg(t, fo + .35, fo + .55)));
}

/* ---------- kad atas: [indeks perkataan, html] ---------- */
const two = (a, b, col) => `<div style="font-size:${Math.min(56, Math.floor(860 / a.length))}px">${a}</div><div style="font-size:${Math.min(98, Math.floor(860 / b.length))}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('REFINANCE', 'TU APA?', DARAH)]],
  [[-1, () => two('REFINANCE MAKSUDNYA', 'TUKAR BANK', BIRU)]],
  [[-1, () => two('KENAPA ORANG', 'REFINANCE?', DARAH)], [3, () => two('SEBAB PERTAMA', 'CASH OUT', GREEN)]],
  [[-1, () => two('CONTOH', 'KIRAAN', BIRU)]],
  [[-1, () => two('SEBAB KEDUA', 'KADAR RENDAH', BIRU)]],
  [[-1, () => two('SEBAB KETIGA', 'TUKAR ISLAMIK', UNGU)]],
  [[-1, () => two('TAPI', 'INGAT!', DARAH)], [4, () => two('REFINANCE', 'ADA KOS', DARAH)]],
  [[-1, () => two('PERATURAN', 'BARU!', DARAH)], [9, () => two('CASH OUT', 'MULAI 2027', DARAH)]],
  [[-1, () => two('ANDA NAK REFINANCE', 'SEBAB APA?', DARAH)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, '<b>REFINANCE</b> tu apa'], [3, 'sebenarnya?'], [4, 'Ramai sebut'], [6, 'tapi ramai yang'], [9, '<b>TAK FAHAM!</b>']],
  [[0, '<b>Senang</b> je!'], [2, '<b>Bank B</b>'], [4, '<b>ambil alih</b>'], [6, 'loan rumah anda'], [9, 'dari <b>Bank A</b>'], [12, 'Lepas tu'], [14, 'anda bayar'], [16, 'pada <b>BANK B!</b>']],
  [[0, 'Kenapa orang <b>buat?</b>'], [3, 'Sebab <b>pertama</b>'], [5, 'nak <b>wang tunai</b>'], [8, 'atau <b>CASH OUT!</b>']],
  [[0, 'Contoh, baki loan'], [3, '<b>RM200,000</b>'], [6, 'Bank B luluskan'], [9, '<b>RM300,000</b>'], [12, 'Lebihan'], [13, '<b>RM100,000</b>'], [15, 'itulah <b>CASH OUT!</b>']],
  [[0, 'Sebab <b>kedua</b>'], [2, 'nak <b>kadar</b>'], [4, '<b>LAGI RENDAH!</b>'], [6, 'Dulu <b>gaji kecil</b>'], [9, 'Sekarang gaji'], [11, 'dah <b>STABIL</b>'], [13, 'boleh cuba minta'], [16, 'kadar <b>lagi cantik!</b>']],
  [[0, 'Sebab <b>ketiga</b>'], [2, 'nak tukar loan'], [5, '<b>konvensional</b>'], [6, 'ke pembiayaan'], [8, '<b>ISLAMIK!</b>'], [9, 'Hati pun'], [11, '<b>lagi tenang!</b>']],
  [[0, 'Tapi <b>INGAT!</b>'], [2, 'Refinance <b>ada kos</b>'], [5, '<b>Guaman</b>'], [6, '<b>duti setem</b>'], [8, 'dan <b>penalti</b>'], [10, 'kalau masih'], [12, '<b>LOCK-IN!</b>']],
  [[0, '<b>Satu lagi!</b>'], [2, 'Mulai <b>Januari</b>'], [4, '<b>2027</b>'], [9, '<b>cash out</b>'], [11, 'untuk kegunaan'], [13, '<b>peribadi</b>'], [14, 'kena habis bayar'], [17, 'dalam <b>10 TAHUN!</b>']],
  [[0, 'Kalau <b>anda</b>'], [2, 'refinance'], [3, '<b>sebab apa?</b>'], [5, '<b>Satu</b>'], [6, '<b>Dua</b>'], [7, 'ke <b>tiga?</b>'], [9, '<b>KOMEN</b> sekarang!']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const LULUS = 'Tertakluk kelulusan bank dan profil kewangan anda.';
const DISC = ['Maklumat umum sahaja, bukan nasihat kewangan.', LULUS, LULUS,
  'Contoh sahaja, belum tolak kos refinance.<br>Cash out ialah hutang baru, tertakluk kelulusan bank.',
  'Kadar baru ikut bank dan profil anda,<br>tak semestinya lebih rendah. Bandingkan dahulu.',
  'Tertakluk kelulusan bank.', 'Kos ikut jumlah loan dan perjanjian anda.<br>Ada bank tawar pakej yang tanggung sebahagian kos.',
  'Dasar pembiayaan peribadi Bank Negara. Ada pengecualian,<br>contohnya ubah suai rumah dan pendidikan. Semak dengan bank.', LULUS, 'Maklumat umum sahaja. Kelulusan loan ikut bank.'];
const HITS = [[2, 5, 9], [3, 4, 11, 15, 18], [3, 6, 9], [5, 11, 14, 16], [5, 8, 12, 18], [1, 5, 8, 12], [1, 4, 9, 12], [3, 8, 13, 18], [5, 6, 8, 9], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
const WORDS = [11, 19, 11, 18, 19, 13, 13, 20, 11, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
