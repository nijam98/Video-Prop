// Sewa atau beli rumah? w(i) = saat perkataan ke-i dalam babak itu. CTA (s10) sama dengan video 16.
// Fakta (disemak 24 Dis 2026) dan kiraan ansuran dalam README.md.

/* ---------- alat video 17 ---------- */
const garisPutih = `stroke="${INK}" stroke-width="13" paint-order="stroke" stroke-linejoin="round"`;
const kadHarga = (x, y, p, atas, bawah, col, w = 860, rot = 0) => G(x, y, p, kotak(w, 158, '#fff', INK, 30, 12) + `<text x="${-w / 2 + 44}" y="21" font-size="58" font-weight="700" fill="${INK}" font-family="${FONT}">${atas}</text><text x="${w / 2 - 44}" y="27" text-anchor="end" font-size="78" font-weight="700" fill="${col}" font-family="${FONT}">${bawah}</text>`, rot);
const jari = (x, y, o = 1) => o <= 0 ? '' : `<g transform="translate(${f(x)},${f(y)}) rotate(-18)" opacity="${f(o * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
const tuju = (t, k = 9) => ({ front: [112, -84 + Math.sin(t * k) * 12, -1] });
const pulau = `<path d="M-330,0 V46 H330 V0 Z" fill="#8A5A3B" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><path d="M-270,-70 H270 L330,0 H-330 Z" fill="#9BD586" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`;
const tapakSewa = (x, y, s) => `<g transform="translate(${f(x)},${f(y)}) scale(${s})">${pulau}${blok(0, -28, .92, 5)}</g>`;
const papan = (x, y, p, txt, col, sz = 60) => label(x, y, p, txt, col, sz);
const bagasi = (x, y, rot = 0) => `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)})"><path d="M-26,-112 V-138 q0,-12 12,-12 H14 q12,0 12,12 V-112" stroke="${INK}" stroke-width="13" fill="none"/><rect x="-66" y="-114" width="132" height="106" rx="16" fill="${JINGGA}" stroke="${INK}" stroke-width="10"/><path d="M-34,-110 V-12 M34,-110 V-12" stroke="${INK}" stroke-width="7"/><circle cx="-40" cy="-4" r="10" fill="${INK}"/><circle cx="40" cy="-4" r="10" fill="${INK}"/></g>`;
const betul = (x, y, p, r = 150) => G(x, y, p, `<circle r="${r}" fill="#2EB872" stroke="${INK}" stroke-width="16"/><path d="M${-r * .45},${r * .04} L${-r * .12},${r * .38} L${r * .48},${-r * .36}" stroke="#fff" stroke-width="${r * .26}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
const hati = (x, y, p, rot = 0) => G(x, y, p, `<path d="M0,150 C-190,20 -170,-140 -80,-140 C-35,-140 -10,-110 0,-80 C10,-110 35,-140 80,-140 C170,-140 190,20 0,150 Z" fill="${DARAH}" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/><path d="M-104,-84 q16,-28 44,-22" stroke="#fff" stroke-width="15" fill="none" stroke-linecap="round"/>`, rot);
const bilSewa = (x, y, p, rot = 0) => G(x, y, p, `<path d="M-130,-190 H130 V176 l-32,20 l-33,-20 l-32,20 l-33,-20 l-32,20 l-33,-20 l-35,20 l-30,-20 Z" fill="#fff" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>${T(0, -98, 'BIL SEWA', 46, DARAH)}<path d="M-92,-66 H92 M-92,-24 H92 M-92,18 H40" stroke="#C9C1B4" stroke-width="12" stroke-linecap="round"/>${T(0, 118, 'RM ???', 66, INK)}`, rot);
const anak = (x, y, p, dy = 0) => G(x, y + dy, p, `<path d="M-30,-90 H30 V10 H72 L0,96 L-72,10 H-30 Z" fill="${GREEN}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>`);
const perisaiT = (x, y, p, rot = 0) => G(x, y, p, `<path d="M0,-200 C60,-155 120,-142 172,-142 C172,30 128,140 0,212 C-128,140 -172,30 -172,-142 C-120,-142 -60,-155 0,-200 Z" fill="${GREEN}" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/><path d="M0,-168 C52,-130 100,-118 142,-116 C140,20 104,116 0,176 C-104,116 -140,20 -142,-116 C-100,-118 -52,-130 0,-168 Z" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>${T(0, -14, 'TAKAFUL', 60, '#fff')}${T(0, 58, 'LOAN', 68, YEL)}`, rot);
const tempoh = (y, p, q, col, a, b) => G(540, y, p, `<text x="-430" y="-60" font-size="46" font-weight="700" fill="${INK}" font-family="${FONT}" ${garisLuarPutih}>${a}</text>` + kotak(880, 96, '#fff', INK, 28, 12) + `<rect x="-428" y="-36" width="${f(Math.max(40, 856 * q))}" height="72" rx="18" fill="${col}"/>` + T(-428 + Math.max(300, 856 * q) / 2, 19, b, 54, '#fff', garisPutih));
const garisLuarPutih = `stroke="#fff" stroke-width="12" paint-order="stroke" stroke-linejoin="round"`;
const pohon = t => palm(70, 1200, 520, '#8A5A3B', '#4F9A57', Math.sin(t * 2) * 16) + palm(960, 1200, 470, '#8A5A3B', '#4F9A57', Math.sin(t * 2 + 1) * 16);

/* ---------- babak ---------- */
function s1(t, w) {                          // hook: sewa ke beli
  const be = w(3), ms = w(5), bb = w(8), am = w(11);
  const goyang = t > ms ? .04 * Math.sin(t * 12) : 0;
  let s = rays(t);
  s += G(275, 850, 1 + goyang, tapakSewa(0, 0, .7)) + papan(275, 440, 1, 'SEWA', BIRU, 66);
  if (t > be - .05) s += G(805, 850, pop(t, be, .24) * (1 - goyang), tapak(0, 0, .7)) + papan(805, 440, pop(t, be, .22), 'BELI', JINGGA, 66) + burst(805, 680, t, be, YEL, 250, 18);
  if (t > w(2) - .05) s += G(540, 700, pop(t, w(2), .22), T(0, 36, 'VS', 120, DARAH, `stroke="#fff" stroke-width="26" paint-order="stroke" stroke-linejoin="round"`), -6);
  s += aiman({ x: 215, y: 1366, s: .76, expr: t > ms ? 'surprised' : 'grin', look: [.5, -.7], ...(t > ms ? pening : tuju(t)) });
  s += mira({ x: 865, y: 1366, s: .74, flip: true, expr: t > ms ? 'surprised' : 'grin', look: [.5, -.7], ...(t > be && t < ms ? tuju(t) : {}) });
  return s + (t > ms - .05 ? cop(540, 1275, t, ms, 'MANA LAGI BERBALOI?', DARAH, 72, -3) + burst(540, 1275, t, bb, YEL, 440, 20) + burst(540, 1275, t, am, YEL, 440, 20) : '');
}
function s2(t, w) {                          // Gen Z pilih sewa, tak nak terikat loan 30 tahun
  const sw = w(4), sb = w(5), tk = w(6), ln = w(10), tg = w(11), th = w(13);
  let s = rays(t);
  if (t < sb - .1) {
    s += tapakSewa(540, 1010, .92 * (1 + .06 * punch(t, sw))) + papan(540, 455, pop(t, w(3), .22), 'SEWA', BIRU, 72) + confetti(t, sw, 46, 540, 760);
    return s + zul({ x: 190, y: 1366 + hop(t, 11, 18), s: .76, expr: 'grin', look: [.6, -.7], ...cheer(t, 12) }) + siti({ x: 890, y: 1366 + hop(t + .1, 11, 18), s: .75, flip: true, expr: 'grin', look: [.6, -.7], ...cheer(t + .1, 12) }) + papan(540, 1290, pop(t, w(1), .2), 'GEN Z', UNGU, 60);
  }
  const p = dropP(t, ln, .3), y = p < 0 ? -500 : lerp(-300, 960, p), sq = 1 - .1 * punch(t, ln + .3);
  if (t < ln) s += G(540, 690, pop(t, tk, .22), `${[-290, -215, -140, 140, 215, 290].map((x, i) => `<ellipse cx="${x}" cy="24" rx="${i % 2 ? 50 : 46}" ry="${i % 2 ? 13 : 30}" fill="none" stroke="${INK}" stroke-width="32"/><ellipse cx="${x}" cy="24" rx="${i % 2 ? 50 : 46}" ry="${i % 2 ? 13 : 30}" fill="none" stroke="#AEB8C6" stroke-width="14"/>`).join('')}<rect x="-92" y="-52" width="184" height="152" rx="24" fill="${YEL}" stroke="${INK}" stroke-width="14"/><path d="M-52,-52 V-96 a52,52 0 0 1 104,0 V-52" stroke="${INK}" stroke-width="24" fill="none"/><circle cy="16" r="18" fill="${INK}"/><path d="M0,16 V54" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>`, Math.sin(t * 22) * 4);
  else s += bigSack(540 + shake(t, ln + .3, 14), y, 1.22 * (1 + .08 * punch(t, th)), ['LOAN', '30 TAHUN'], DARAH, '#A91E2D', sq, 72) + burst(540, 800, t, ln + .28, '#fff', 330, 22) + burst(540, 700, t, th, YEL, 330, 20);
  const g = t > ln ? { expr: 'surprised', ...pening } : { expr: 'tired' };
  s += zul({ x: 175, y: 1366, s: .76, look: [.7, -.5], ...g }) + siti({ x: 905, y: 1366, s: .75, flip: true, look: [.7, -.5], ...g });
  return s + cop(540, 1275, t, tk, 'TAK NAK TERIKAT', DARAH, 78, -3);
}
function s3(t, w) {                          // tak suka, terus pindah
  const ts = w(2), tr = w(5), pd = w(6), sn = w(7), ph = w(10);
  const q = easeIO(seg(t, tr - .05, sn - .1)), jalan = q > 0 && q < 1, x = lerp(250, 640, q), y = 1366 + (t > sn ? hop(t, 12, 22) : 0);
  let s = rays(t) + blok(215, 1186, .82, 6) + blok(865, 1186, .82 * (1 + .06 * punch(t, pd)), 6, '#B7A6E0') + papan(215, 690, 1, 'SEWA A', BIRU, 46) + papan(865, 690, pop(t, tr - .1, .22), 'SEWA B', UNGU, 46);
  if (t < tr - .05) { if (t > ts - .05) s += cop(540, 455, t, ts, 'TAK SUKA?', DARAH, 92, -4); }
  else if (t < sn - .05) s += cop(540, 455, t, tr, 'TERUS PINDAH!', BIRU, 82, -3) + `<path d="M330,640 Q540,470 730,630" stroke="${INK}" stroke-width="30" fill="none" stroke-linecap="round" stroke-dasharray="${f(520 * q)} 900"/><path d="M330,640 Q540,470 730,630" stroke="${YEL}" stroke-width="15" fill="none" stroke-linecap="round" stroke-dasharray="${f(520 * q)} 900"/>`;
  else s += cop(540, 455, t, sn, 'SENANG!', GREEN, 104, -4) + confetti(t, sn, 54, 540, 760);
  s += bagasi(x + (t > sn ? 150 : 112), 1372, jalan ? Math.sin(t * 16) * 5 : 0);
  const g = t > sn ? cheer(t, 13) : t > tr - .1 ? { front: [84, 128, -1] } : t > ts ? {} : { front: [26, 188, -1] };
  return s + siti({ x, y, s: .8, walk: jalan ? t * 14 : null, expr: t > sn ? 'grin' : t > tr - .1 ? 'smile' : t > ts ? 'tired' : 'smile', look: [.7, -.3], ...g });
}
function s4(t, w) {                          // salah ke? tak salah pun
  const tk = w(3), sl = w(4), yg = w(6), ss = w(9), bh = w(11);
  let s = rays(t);
  if (t < tk - .05) {
    s += tapakSewa(540, 1000, .84) + cop(540, 455, t, .06, 'SALAH KE SEWA?', DARAH, 78, -3);
    return s + aiman({ x: 175, y: 1366, s: .78, expr: 'surprised', look: [.6, -.8], ...pening }) + mira({ x: 905, y: 1366, s: .76, flip: true, expr: 'surprised', look: [.6, -.8] });
  }
  if (t < yg - .05) s += betul(540, 660, 1.35 * pop(t, tk, .24) * (1 + .08 * punch(t, sl))) + burst(540, 660, t, tk, YEL, 260, 22) + confetti(t, sl, 54, 540, 740);
  else {
    s += hati(540, 610, 1.3 * pop(t, yg, .24) * (1 + .06 * Math.sin(t * 9)), Math.sin(t * 4) * 3) + burst(540, 610, t, bh, YEL, 300, 22) + confetti(t, bh, 50, 540, 760);
    s += papan(380, 900, pop(t, ss, .22), 'SELESA', BIRU, 54) + papan(705, 900, pop(t, bh, .22), 'BAHAGIA', GREEN, 54);
  }
  const on = t < yg || t > ss;
  s += aiman({ x: 165, y: 1366 + (on ? hop(t, 12, 20) : 0), s: .74, expr: 'grin', look: [.6, -.7], ...(on ? cheer(t, 13) : tuju(t)) }) + mira({ x: 915, y: 1366 + (on ? hop(t + .1, 12, 20) : 0), s: .72, flip: true, expr: 'grin', look: [.6, -.7], ...(on ? cheer(t + .1, 13) : tuju(t + .2)) });
  return s + (t < yg - .05 ? cop(540, 1275, t, tk, 'TAK SALAH PUN!', GREEN, 84, -3) : '');
}
function s5(t, w) {                          // umur 60 masih bayar sewa?
  const bl = w(3), um = w(4), en = w(6), pl = w(7), ms = w(9), by = w(11), sw = w(12);
  const q = easeIO(seg(t, um - .1, pl)), tua = t > pl - .02;
  let s = rays(t);
  if (t < ms - .05) {
    s += jamD(540, 640, 1.25 * (1 + .06 * punch(t, pl)), t < bl ? t * 60 : t * 60 + 2200 * easeIO(seg(t, bl, pl)));
    s += G(540, 1040, pop(t, bl - .05, .22) * (1 + .1 * punch(t, pl)), kotak(470, 150, '#fff', INK, 36, 14) + T(0, 30, `UMUR ${Math.round(lerp(25, 60, q))}`, 84, q > .9 ? DARAH : INK)) + burst(540, 1040, t, pl, YEL, 260, 20);
  } else s += bilSewa(540, 700, 1.55 * pop(t, ms, .24) * (1 + .1 * punch(t, by)), Math.sin(t * 9) * 5) + burst(540, 700, t, by, YEL, 350, 22);
  const g = t > ms ? { expr: 'tired', ...pening } : tua ? { expr: 'sad' } : t < bl ? { expr: 'confident', front: [40, -70, -1] } : { expr: 'surprised' };
  const a = tua ? datuk : aiman, b = tua ? nenek : mira;
  s += a({ x: 190, y: 1366, s: .78, look: [.6, -.7], ...g }) + b({ x: 890, y: 1366, s: .76, flip: true, look: [.6, -.7], ...g }) + burst(190, 1000, t, pl, '#fff', 150, 14) + burst(890, 1000, t, pl, '#fff', 150, 14);
  return s + (t > by - .05 ? cop(540, 1275, t, by, 'MASIH BAYAR SEWA?', DARAH, 76, -3) + burst(540, 1275, t, sw, YEL, 430, 20) : '');
}
function s6(t, w) {                          // beli masa muda: tempoh panjang, ansuran ringan
  const be = w(2), md = w(4), un = w(6), tp = w(7), pj = w(11), an = w(12), rg = w(16);
  let s = rays(t);
  if (t < tp - .1) {
    s += tapak(540, 980, 1.16 * pop(t, .05, .24) * (1 + .07 * punch(t, be))) + burst(540, 700, t, md, YEL, 340, 22) + confetti(t, un, 54, 540, 740);
    s += aiman({ x: 175, y: 1366 + hop(t, 12, 20), s: .78, expr: 'grin', look: [.6, -.7], ...cheer(t, 13) }) + mira({ x: 905, y: 1366 + hop(t + .1, 12, 20), s: .76, flip: true, expr: 'grin', look: [.6, -.7], ...cheer(t + .1, 13) });
    return s + (t > un - .05 ? cop(540, 1275, t, un, 'ADA UNTUNGNYA!', GREEN, 84, -3) : keySvg(540, 1275 + Math.sin(t * 6) * 8, 1.4 * pop(t, be, .2), -10));
  }
  s += tempoh(480, pop(t, tp - .08, .22) * (1 + .04 * punch(t, pj)), easeOut(seg(t, tp, pj)), GREEN, 'BELI MASA MUDA', '35 TAHUN') + tempoh(665, pop(t, tp + .1, .22), .57 * easeOut(seg(t, tp + .1, pj)), '#8A8178', 'BELI LEWAT', '20 TAHUN') + burst(540, 480, t, pj, YEL, 460, 22);
  if (t > an - .05) {
    const k = lerp(1, .66, easeIO(seg(t, w(14), rg)));
    s += G(500, 1186, pop(t, an, .24), bigSack(0, 0, k, ['ANSURAN', 'BULANAN'], JINGGA, '#C9732A', 1 + Math.sin(t * 5) * .015, 62)) + anak(770, 960, pop(t, w(15), .22) * 1.1, Math.sin(t * 9) * 12) + burst(500, 1040, t, rg, YEL, 220, 18) + confetti(t, rg, 46, 540, 860);
  }
  const on = t > rg;
  s += aiman({ x: 155, y: 1372 + (on ? hop(t, 12, 16) : 0), s: .68, expr: 'grin', look: [.6, -.7], ...(on ? cheer(t, 13) : tuju(t)) }) + mira({ x: 930, y: 1372 + (on ? hop(t + .1, 12, 16) : 0), s: .66, flip: true, expr: 'grin', look: [.6, -.7], ...(on ? cheer(t + .1, 13) : {}) });
  return s + (t > rg - .05 ? cop(540, 1285, t, rg, 'LAGI RINGAN!', GREEN, 78, -3) : '');
}
function s7(t, w) {                          // contoh RM300,000: 35 vs 20 tahun
  const l0 = w(2), rb = w(4), a0 = w(5), a1 = w(8), r1 = w(13), b0 = w(15), b1 = w(17), r2 = w(22);
  let s = rays(t);
  s += kadHarga(540, 470, pop(t, .05, .24) * (1 + .05 * punch(t, rb)), 'Loan rumah', rm(300000 * easeOut(seg(t, l0 - .1, rb))), INK);
  const tiang = (x, h, col, amt, p, kp, k) => (p <= 0 ? '' : G(x, 1186, 1, `<rect x="-140" y="${f(-h * p)}" width="280" height="${f(h * p)}" rx="16" fill="${col}" stroke="${INK}" stroke-width="13"/>` + (p > .85 ? T(0, -h * p + 84, amt, 66, '#fff', garisPutih) + T(0, -h * p + 136, 'sebulan', 44, '#fff', garisPutih.replace('13', '9')) : ''))) + label(x, 1262, kp, k, INK, 46);
  s += tiang(375, 440, GREEN, 'RM1,328', easeOut(seg(t, w(9), r1)) * (1 + .03 * punch(t, r1)), pop(t, a0, .2) * (1 + .1 * punch(t, a1)), '35 TAHUN') + tiang(705, 602, DARAH, 'RM1,818', easeOut(seg(t, w(18), r2)) * (1 + .02 * punch(t, r2)), pop(t, b0, .2) * (1 + .1 * punch(t, b1)), '20 TAHUN');
  s += burst(375, 830, t, r1, YEL, 210, 18) + burst(705, 700, t, r2, YEL, 230, 18);
  const A = t > r1 && t < b0;
  return s + aiman({ x: 135, y: 1376, s: .56, expr: A ? 'grin' : 'smile', look: [.6, -.7], ...(A ? cheer(t, 13) : tuju(t)) }) + mira({ x: 945, y: 1376, s: .54, flip: true, expr: t > r2 ? 'surprised' : 'smile', look: [.6, -.8], ...(t > r2 ? pening : tuju(t + .2)) });
}
function s8(t, w) {                          // gaji stabil, badan sihat, takaful lagi murah
  const gj = w(0), st = w(2), bd = w(3), sh = w(6), tk = w(7), ln = w(8), mr = w(12);
  let s = rays(t);
  s += baris(540, 460, pop(t, .05, .22) * (1 + .05 * punch(t, st)), 'GAJI STABIL', true, INK) + baris(540, 605, pop(t, bd, .22) * (1 + .05 * punch(t, sh)), 'BADAN SIHAT', true, INK);
  if (t < tk - .05) s += hati(540, 900, .95 * pop(t, bd, .24) * (1 + .1 * Math.abs(Math.sin(t * 7))), 0) + burst(540, 900, t, sh, YEL, 220, 18);
  else s += perisaiT(540, 920, 1.12 * pop(t, tk, .24) * (1 + .07 * punch(t, mr)), Math.sin(t * 4) * 3) + burst(540, 920, t, ln, YEL, 260, 20) + anak(815, 830, pop(t, w(11), .22) * 1.05, Math.sin(t * 9) * 12) + confetti(t, mr, 50, 540, 800);
  const on = t > mr || (t > sh && t < tk);
  s += aiman({ x: 180, y: 1366 + (on ? hop(t, 12, 20) : 0), s: .76, expr: 'grin', look: [.6, -.6], ...(on ? cheer(t, 13) : t < tk ? { front: [130, -70, -1], back: [-130, -70, 1] } : tuju(t)) }) + siti({ x: 900, y: 1366 + (on ? hop(t + .1, 12, 20) : 0), s: .74, flip: true, expr: 'grin', look: [.6, -.6], ...(on ? cheer(t + .1, 13) : {}) });
  return s + (t > w(11) - .05 ? cop(540, 1275, t, w(11), 'LAGI MURAH!', GREEN, 88, -3) : '');
}
function s9(t, w) {                          // enjoy dulu boleh; team mana
  const en = w(1), bo = w(3), tp = w(5), um = w(7), tm = w(12), sw = w(13), bl = w(16), ajak = t > sw - .05;
  let s = rays(t);
  if (t < tp - .1) {
    s += `<circle cx="540" cy="560" r="120" fill="${YEL}" stroke="${INK}" stroke-width="13"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M540,${560 - 150} V${560 - 196}" stroke="${INK}" stroke-width="22" stroke-linecap="round" transform="rotate(${f(i * 30 + t * 40)} 540 560)"/>`).join('') + pohon(t);
    s += zul({ x: 330, y: 1366 + hop(t, 12, 26), s: .8, expr: 'grin', look: [.4, -.7], ...cheer(t, 13) }) + siti({ x: 750, y: 1366 + hop(t + .12, 12, 26), s: .78, flip: true, expr: 'grin', look: [.4, -.7], ...cheer(t + .12, 13) }) + confetti(t, en, 50, 540, 760);
    return s + (t > bo - .05 ? cop(540, 1275, t, bo, 'BOLEH JE!', GREEN, 96, -3) : '');
  }
  if (t < w(11) - .08) {
    s += jamD(540, 680, 1.4 * pop(t, tp - .08, .22) * (1 + .06 * punch(t, um)), t * 900) + burst(540, 680, t, um, YEL, 330, 20);
    return s + zul({ x: 180, y: 1366, s: .78, expr: 'surprised', look: [.6, -.8], ...pening }) + siti({ x: 900, y: 1366, s: .76, flip: true, expr: 'surprised', look: [.6, -.8] }) + (t > um - .05 ? cop(540, 1275, t, um, 'UMUR TAK TUNGGU', DARAH, 78, -3) : '');
  }
  const t0 = w(11) - .08, kad = (x, p, a, col) => G(x, 790, p, `<rect x="-202" y="-332" width="420" height="700" rx="36" fill="#000" opacity=".14"/>` + kotak(420, 690, '#fff', INK, 36, 13) + `<path d="M-210,-222 V-309 q0,-36 36,-36 H174 q36,0 36,36 V-222 Z" fill="${col}" stroke="${INK}" stroke-width="13"/>` + T(0, -262, a, 62, '#fff'));
  s += kad(305, pop(t, t0, .24) * (1 + .06 * punch(t, sw)), 'TEAM SEWA', BIRU) + kad(775, pop(t, t0 + .12, .24) * (1 + .06 * punch(t, bl)), 'TEAM BELI', JINGGA);
  s += G(305, 920, pop(t, t0 + .1, .24) * (1 + .1 * punch(t, sw)), blok(0, 0, .72, 4)) + G(775, 920, pop(t, t0 + .2, .24) * (1 + .1 * punch(t, bl)), house(0, 0, .72)) + burst(305, 760, t, sw, YEL, 210, 16) + burst(775, 760, t, bl, YEL, 210, 16);
  s += siti({ x: 305, y: 1376 + hop(t, 12, 16), s: .6, expr: 'grin', look: [.2, -.8], ...cheer(t, 12) }) + aiman({ x: 775, y: 1376 + hop(t + .1, 12, 16), s: .6, flip: true, expr: 'grin', look: [.2, -.8], ...cheer(t + .1, 12) });
  return s + (ajak ? G(540, 1190, 1.25 * pop(t, tm, .22) * (1 + .05 * Math.sin(t * 14)), `<path d="M-150,-62 q0,-30 30,-30 H120 q30,0 30,30 V30 q0,30 -30,30 H-20 L-62,104 L-68,60 H-120 q-30,0 -30,-30 Z" fill="${GREEN}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>${T(0, 10, 'KOMEN!', 66, '#fff')}`) : '');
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
  [[-1, () => two('SEWA RUMAH KE', 'BELI RUMAH?', DARAH)]],
  [[-1, () => two('RAMAI GEN Z', 'PILIH SEWA', BIRU)], [5, () => two('SEBAB', 'LOAN 30 TAHUN', DARAH)]],
  [[-1, () => two('BILA SEWA', 'SENANG PINDAH', BIRU)]],
  [[-1, () => two('SALAH KE', 'MENYEWA?', DARAH)], [3, () => two('JAWAPAN DIA', 'TAK SALAH!', GREEN)], [6, () => two('YANG PENTING', 'ANDA BAHAGIA', GREEN)]],
  [[-1, () => two('TAPI', 'CUBA FIKIR...', BIRU)], [4, () => two('BILA UMUR', 'DAH 60 NANTI', DARAH)]],
  [[-1, () => two('BELI', 'MASA MUDA', GREEN)], [7, () => two('TEMPOH LOAN', 'LAGI PANJANG', GREEN)], [12, () => two('ANSURAN BULANAN', 'LAGI RINGAN', GREEN)]],
  [[-1, () => two('CONTOH', 'KIRAAN', BIRU)]],
  [[-1, () => two('BELI', 'MASA MUDA', GREEN)], [7, () => two('TAKAFUL LOAN', 'LAGI MURAH', GREEN)]],
  [[-1, () => two('NAK', 'ENJOY DULU?', JINGGA)], [5, () => two('TAPI', 'INGAT!', DARAH)], [11, () => two('ANDA TEAM', 'MANA?', DARAH)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, '<b>Sewa</b> rumah'], [2, 'ke <b>BELI</b> rumah?'], [5, 'Mana satu'], [7, '<b>lagi berbaloi</b>'], [9, 'untuk <b>anak muda?</b>']],
  [[0, 'Ramai <b>Gen Z</b>'], [3, 'pilih <b>SEWA!</b>'], [5, 'Sebab tak nak'], [8, '<b>terikat</b>'], [9, 'dengan loan'], [11, '<b>30 TAHUN!</b>']],
  [[0, 'Bila sewa'], [2, '<b>tak suka</b> je'], [5, 'terus <b>PINDAH!</b>'], [7, '<b>SENANG!</b>'], [8, 'tak <b>pening</b> kepala!']],
  [[0, 'Salah ke <b>sewa?</b>'], [3, '<b>TAK SALAH</b> pun!'], [6, 'Yang penting'], [8, 'anda <b>selesa</b>'], [10, 'dan <b>BAHAGIA!</b>']],
  [[0, 'Tapi <b>cuba fikir</b>'], [3, 'bila umur'], [5, 'dah <b>60</b> nanti'], [9, 'masih nak'], [11, '<b>BAYAR SEWA?</b>']],
  [[0, 'Sebab tu'], [2, 'beli <b>masa muda</b>'], [5, '<b>ada untungnya!</b>'], [7, 'Tempoh loan'], [9, 'boleh <b>lagi panjang</b>'], [12, 'ansuran bulanan'], [14, 'pun <b>LAGI RINGAN!</b>']],
  [[0, 'Contoh, loan'], [2, '<b>RM300,000</b>'], [5, '<b>35 TAHUN</b>'], [9, 'lebih kurang'], [11, '<b>RM1,300</b> sebulan'], [15, '<b>20 TAHUN</b>'], [18, 'lebih kurang'], [20, '<b>RM1,800!</b>']],
  [[0, 'Gaji dah <b>stabil</b>'], [3, 'badan pun'], [5, 'masih <b>sihat</b>'], [7, '<b>Takaful loan</b>'], [9, 'pun biasanya'], [11, '<b>LAGI MURAH!</b>']],
  [[0, 'Nak <b>enjoy</b> dulu?'], [3, '<b>BOLEH JE!</b>'], [5, 'Tapi <b>ingat</b>'], [7, 'umur <b>tak tunggu</b>'], [10, '<b>kita</b>'], [11, 'Anda <b>team sewa</b>'], [14, 'ke <b>TEAM BELI?</b>']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const PROFIL = 'Bergantung pada profil kewangan masing-masing.';
const DISC = [PROFIL, PROFIL, 'Tertakluk syarat perjanjian sewa dan deposit.', PROFIL, PROFIL,
  'Tempoh maksimum biasa 35 tahun, tertakluk umur dan bank.<br>Tempoh lagi panjang, jumlah faedah pun lagi tinggi.',
  'Anggaran: loan RM300,000, kadar 4% setahun. Kadar ikut bank.<br>Tempoh lagi panjang, jumlah faedah pun lagi tinggi.',
  'Takaful loan (MRTT/MRTA): harga ikut umur, kesihatan,<br>jumlah dan tempoh loan. Minta sebut harga dahulu.', PROFIL, 'Maklumat umum sahaja. Kelulusan loan ikut bank.'];
const HITS = [[3, 5, 8, 11], [4, 6, 11, 13], [2, 5, 7], [3, 4, 7, 11], [4, 7, 9, 11], [4, 6, 11, 16], [4, 8, 13, 17, 22], [2, 6, 7, 11], [3, 7, 13, 16], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
const WORDS = [12, 14, 11, 12, 13, 17, 23, 13, 17, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
