// Leasehold: berbaloi ke beli? Setiap aksi diikat pada masa perkataan: w(i) = saat perkataan ke-i dalam babak itu.

/* ---------- babak ---------- */
function s0(t, w) {                         // hook: leasehold lawan freehold
  const lh = w(0), fh = w(2), mn = w(3), kr = w(5), pilih = t > mn - .05, lk = Math.sin(t * 7);
  let s = kampung(t);
  s += house(270, 1186, .86 * (1 + .05 * punch(t, lh + .08))) + house(810, 1186, .86 * (1 + .05 * punch(t, fh)), '#5FAE7B');
  s += kalendar(270, 645, .6 * (1 + .14 * punch(t, lh + .08)), 99, 'TAHUN', DARAH, -4 + Math.sin(t * 5) * 2).replace('BAKI', 'TEMPOH');
  s += infiniti(822, 645, .56 * (1 + .16 * punch(t, fh)), Math.sin(t * 5) * 3);
  s += label(280, 425, 1 + .16 * punch(t, lh + .08), 'LEASEHOLD', DARAH, 56) + label(812, 425, 1 + .16 * punch(t, fh), 'FREEHOLD', GREEN, 56);
  s += burst(270, 640, t, lh + .1, YEL, 190, 18) + burst(810, 640, t, fh + .05, YEL, 190, 18);
  s += G(540, 640, 1 + .22 * punch(t, w(1)), `<circle r="88" fill="${YEL}" stroke="${INK}" stroke-width="13"/>${T(0, 32, 'VS', 92, INK)}`, Math.sin(t * 9) * 6);
  s += aiman({ x: 165, y: 1366 + (pilih ? hop(t, 11, 16) : 0), s: .62, expr: 'grin', look: [.3, -.9], ...(pilih ? cheer(t, 12) : { front: [112, -84 + lk * 14, -1] }) });
  s += siti({ x: 915, y: 1366 + (pilih ? hop(t + .15, 11, 16) : 0), s: .62, flip: true, expr: 'grin', look: [.3, -.9], ...(pilih ? cheer(t + .1, 12) : { front: [112, -84 - lk * 14, -1] }) });
  s += mira({ x: 540, y: 1366, s: .74, expr: 'surprised', look: [lk, -.5], tilt: lk * 6, front: [44, -84, 1] });
  return s + cop(540, 1272, t, mn, 'MANA PILIHAN KORANG?', BIRU, 58, -3) + burst(540, 1272, t, kr, YEL, 420, 18);
}
function s1(t, w) {                         // hook: rumah murah dan cantik, tapi leasehold
  const mu = w(2), ca = w(5), tp = w(6), lh = w(10), bb = w(11);
  if (t < tp - .05) {
    let s = kampung(t * 2) + burst(620, 900, t, mu, '#fff', 400, 22);
    s += house(640, 1190, 1.32 * (1 + .03 * punch(t, mu)));
    s += G(700, 470, (.94 + .06 * pop(t, 0, .26)) * (1 + .1 * punch(t, mu)), kotak(520, 180, YEL, INK, 30, 14) + T(0, 42, 'MURAH!', 116, DARAH), -4 + Math.sin(t * 6));
    s += [[300, 640], [980, 640], [330, 830]].map(([x, y], i) => t > ca ? star(x, y, 62 * pop(t, ca + i * .07, .24), YEL) : '').join('');
    return s + aiman({ x: 210, y: 1350 + hop(t, 13, 34), s: .84, expr: 'grin', look: [.8, -.8], ...cheer(t, 14) });
  }
  let s = rays(t * 9, '#FFD0C4', '#FFA894');
  s += geranB(355, 740, pop(t, tp - .04, .24) * 1.16, -3 + Math.sin(t * 5), [{ n: t < lh ? '. . .' : 'LEASEHOLD', z: 58, col: t < lh ? '#F3ECD9' : YEL, teks: DARAH, p: t < lh ? 1 : pop(t, lh, .2) }]);
  s += aiman({ x: 830, y: 1350, s: .98, flip: true, expr: 'surprised', look: [.9, -.3], ...(t > lh ? pening : { front: [120, -40, -1] }), tilt: t > lh ? Math.sin(t * 22) * 3 : 0 });
  s += tutup(cop(440, 1140, t, lh, 'LEASEHOLD!', DARAH, 88, -5), t > bb - .06);
  return s + cop(540, 1150, t, bb, 'BERBALOI KE?', BIRU, 106, -4);
}
function s2(t, w) {                         // leasehold = pajakan untuk tempoh tertentu
  const mk = w(2), pj = w(3), ka = w(4), tm = w(9), bi = w(11), st = w(14);
  if (t < ka - .05) {
    let s = rays(t * 4, '#CFE2FF', '#A9CBFF');
    s += cop(540, 560, t, .02, 'LEASEHOLD', DARAH, 122, -3);
    s += G(540, 770, pop(t, mk - .05, .2), T(0, 60, '=', 190, INK, garisLuar));
    return s + cop(540, 970, t, pj, 'PAJAKAN', BIRU, 140, 3) + aiman({ x: 190, y: 1366, s: .5, expr: 'surprised', look: [.6, -.9] }) + mira({ x: 890, y: 1366, s: .5, flip: true, expr: 'confident', look: [.6, -.9], front: [110, -90 + Math.sin(t * 9) * 16, -1] });
  }
  if (t < bi - .05) {
    let s = kampung(t * 2);
    s += tapak(660, 1150, pop(t, ka, .24) * 1.02);
    s += aiman({ x: 200, y: 1350, s: .86, expr: 'grin', look: [.9, -.3], front: [150, -30 + Math.sin(t * 8) * 10, -1] });
    if (t > tm) s += G(690, 480, pop(t, tm, .22), kotak(620, 130, '#fff', INK, 60, 12) + `<circle cx="-238" r="40" fill="${YEL}" stroke="${INK}" stroke-width="9"/><path d="M-238,-24 V0 L-222,14" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/>` + T(42, 22, 'ADA TEMPOH', 66, DARAH), -2);
    return s;
  }
  const n = Math.round(99 * easeOut(seg(t, bi, st + .1)));
  let s = rays(t * 6, '#FFE9A8', '#FFD666');
  s += kalendar(540, 750, pop(t, bi, .24) * (1.32 + .12 * punch(t, st)), n, 'TAHUN', DARAH, Math.sin(t * 5) * 1.5).replace('BAKI', 'TEMPOH') + burst(540, 760, t, st + .05, YEL, 380, 22);
  return s + aiman({ x: 150, y: 1366, s: .54, expr: 'surprised', look: [.6, -.9], ...(t > st ? pening : {}) }) + mira({ x: 930, y: 1366, s: .54, flip: true, expr: 'surprised', look: [.6, -.9] });
}
function s3(t, w) {                         // freehold tiada tarikh tamat; jam leasehold berjalan
  const ln = w(1), tk = w(2), tt = w(5), tp = w(6), jm = w(8), bj = w(10), th = w(12);
  if (t < tp - .05) {
    let s = rays(t * 4, '#D3F2DF', '#AEE3C4') + lantai('#BFE0A8');
    s += house(760, 1190, .98) + label(760, 1145, 0, '', GREEN);
    s += siti({ x: 260, y: 1350 + hop(t, 11, 18), s: .86, expr: 'grin', look: [.5, -.7], ...cheer(t, 11) });
    s += tutup(cop(540, 520, t, .02, 'FREEHOLD', GREEN, 128, -4), t > tk - .04);
    if (t > tk - .04) s += infiniti(540, 520, pop(t, tk, .26) * (1 + .1 * punch(t, tt)), Math.sin(t * 4) * 2);
    return s + cop(540, 1090, t, tt, 'TIADA TARIKH TAMAT', GREEN, 66, -3);
  }
  const mula = seg(t, jm - .05, DUR[3]), a = t < jm ? 0 : 360 * 5 * mula;
  let s = rays(t * 3, '#FFD9D2', '#FFC1B5') + lantai();
  s += jamD(300, 700, pop(t, tp, .24) * (1.1 + .03 * Math.sin(t * 20) * (t > jm)), a);
  s += kalendar(800, 710, pop(t, w(7), .24) * .92, Math.round(99 - 9 * mula), 'TAHUN', DARAH, 3 + Math.sin(t * 6));
  s += aiman({ x: 540, y: 1366, s: .62, expr: t > bj ? 'surprised' : 'sad', look: [Math.sin(t * 5), -.9], ...(t > bj ? pening : {}) });
  return s + cop(540, 1262, t, th - .1, 'MAKIN BERKURANG!', DARAH, 72, -3);
}
function s4(t, w) {                         // tamat, kembali kepada negeri; sambung = mohon + premium
  const tm = w(2), tn = w(3), kb = w(4), kr = w(6), nk = w(8), mh = w(11), pr = w(14);
  if (t < tn - .05) {
    let s = rays(t * 3, '#FFD0C4', '#FFA894') + lantai();
    s += kalendar(540, 730, pop(t, .02, .24) * 1.24, t < tm ? Math.max(1, Math.ceil(5 * (1 - seg(t, .1, tm)))) : 0, 'TAHUN', DARAH, Math.sin(t * 20) * 2);
    return s + aiman({ x: 170, y: 1366, s: .56, expr: 'surprised', look: [.7, -.9], ...pening }) + cop(560, 1160, t, tm, 'TAMAT!', DARAH, 130, -6);
  }
  if (t < nk - .05) {
    const m = easeIO(seg(t, kb - .1, kr + .25));
    let s = kampung(t * 2);
    s += pejabat(800, 1190, .74).replace('PEJABAT TANAH', 'KERAJAAN NEGERI').replace('font-size="50"', 'font-size="46"');
    s += tapak(lerp(420, 800, m), lerp(1130, 690, m), .74 * lerp(1, .74, m));
    if (t > kb && t < kr + .4) s += `<path d="M430,800 Q520,560 640,560" stroke="${INK}" stroke-width="30" fill="none" stroke-linecap="round" stroke-dasharray="34 40"/><path d="M430,800 Q520,560 640,560" stroke="${YEL}" stroke-width="15" fill="none" stroke-linecap="round" stroke-dasharray="34 40"/>`;
    s += aiman({ x: 180, y: 1356, s: .84, expr: t > kb ? 'sad' : 'surprised', look: [.9, -.5], front: [140, -60 + Math.sin(t * 12) * 12, -1] }) + airmata(180, 1356, .84, t, kr);
    return s + cop(625, 1262, t, w(7), 'BALIK KEPADA NEGERI', '#5C6377', 54, -3);
  }
  let s = rays(t * 5, '#FFE9A8', '#FFD666') + lantai();
  s += G(300, 730, pop(t, nk, .24) * (1.12 + .1 * punch(t, mh)), `<rect x="-190" y="-220" width="380" height="440" rx="18" fill="#fff" stroke="${INK}" stroke-width="11"/><path d="M-190,-108 V-202 q0,-18 18,-18 H172 q18,0 18,18 V-108 Z" fill="${BIRU}" stroke="${INK}" stroke-width="11"/>${T(0, -138, 'MOHON', 74, '#fff')}${T(0, -26, 'LANJUT', 68, DARAH)}${T(0, 44, 'TEMPOH', 68, DARAH)}<path d="M-136,96 H136 M-136,140 H60" stroke="#C9C1B4" stroke-width="12" stroke-linecap="round"/>`, -4 + Math.sin(t * 4) * 1.5);
  if (t > mh) s += pen(420, 960 + Math.sin(t * 20) * 14, 24, 1.1);
  s += G(540, 740, pop(t, w(12), .2), T(0, 50, '+', 170, INK, garisLuar));
  const bp = dropP(t, w(13), .26);
  if (bp >= 0) s += bigSack(810, lerp(300, 985, bp), .98, ['PREMIUM', 'RM ???'], RED, '#C9473A', 1 - .18 * punch(t, w(13) + .26, 1, 9), 70);
  return s + aiman({ x: 540, y: 1372, s: .6, expr: t > pr ? 'tired' : 'surprised', look: [t > w(13) ? .8 : -.8, -.9], ...(t > pr ? pening : {}) }) + burst(810, 960, t, w(13) + .24, YEL, 230, 18);
}
function s5(t, w) {                         // baki makin pendek: bank berkira, pembeli kurang
  const pd = w(2), pn = w(5), bk = w(6), br = w(8), pb = w(9), kg = w(12);
  if (t < bk - .05) {
    let s = rays(t * (t > pn ? 14 : 3), '#FFE1C4', '#FFC894') + lantai();
    s += barBaki(540, 480, pop(t, .02, .24) * (1 + .06 * punch(t, pd)), lerp(99, 28, easeIO(seg(t, .15, pd + .35))));
    if (t > pn) for (let i = 0; i < 5; i++) { const a = t * 3.4 + i * 1.257; s += G(540 + Math.cos(a) * 330, 790 + Math.sin(a) * 110, .8, T(0, 50, i % 2 ? '?' : '!', 150, i % 2 ? DARAH : BIRU, garisLuar)); }
    return s + aiman({ x: 540, y: 1366, s: 1.02, expr: t > pn ? 'surprised' : t > pd ? 'sad' : 'smile', look: t > pn ? [Math.cos(t * 14), Math.sin(t * 14)] : [0, -.9], ...(t > pn - .1 ? pening : {}), tilt: t > pn ? Math.sin(t * 13) * 8 : 0 });
  }
  if (t < pb - .05) {
    let s = rays(t * 3, '#DCE3EA', '#C3CDD8') + lantai('#B9A78C');
    s += `<g transform="translate(360,1186) scale(${f(pop(t, bk, .24) * 112) / 100})">${bank}</g>`;
    s += pembeli({ x: 820, y: 1350, s: .94, flip: true, expr: 'angry', look: [.6, .2], front: [90, -150 + Math.sin(t * 14) * 10, -1], back: [-60, 80, 1] });
    return s + cop(430, 1255, t, br, 'BANK BERKIRA', DARAH, 82, -4);
  }
  let s = kampung(t * 2) + house(300, 1190, 1.02);
  s += `<g transform="translate(300,1290) scale(.9)">${papanJual}</g>`;
  [mira, ali, siti].forEach((fn, i) => { const g = seg(t, pb + .3 + i * .28, pb + .75 + i * .28), x = 620 + i * 165; s += fn({ x: x + 700 * easeIn(g), y: 1340 + (g > 0 ? hop(t + i, 18, 16) : 0), s: .7, flip: g <= 0, expr: g > 0 ? 'tired' : 'smile', look: [.7, -.3] }); });
  return s + cop(560, 560, t, kg, 'PEMBELI KURANG', DARAH, 78, -4);
}
function s6(t, w) {                         // kebaikan: murah, lokasi, sewa
  const jt = w(1), lh = w(4), mu = w(7), kl = w(8), bd = w(10), un = w(12), sn = w(13), sw = w(15);
  if (t < lh - .05) {
    let s = rays(t * 5, '#D3F2DF', '#AEE3C4');
    s += mira({ x: 540, y: 1360 + hop(t, 11, 16), s: 1.02, expr: 'grin', look: [0, 0], front: [130, -110 + Math.sin(t * 12) * 18, -1], back: [-130, -110 - Math.sin(t * 12) * 18, 1] });
    return s + cop(540, 530, t, jt, 'JANGAN TAKUT!', GREEN, 98, -4);
  }
  if (t < kl - .05) {
    let s = rays(t * 3, '#FFE9A8', '#FFD666') + lantai('#BFE0A8');
    s += house(290, 1186, .92, '#7E93B8') + house(790, 1186, .92 * (1 + .06 * punch(t, mu)));
    const tg = (x, t0, a, n, c, q = 1) => label(x, 425, pop(t, t0, .22), a, c, 56) + Array.from({ length: n }, (_, i) => G(x, 712 - i * 60, pop(t, t0 + .1 + i * .06, .2), kotak(300, 74, '#CDEFD9', INK, 14, 9) + T(0, 19, 'RM', 54, GREEN))).join('');
    s += tg(290, lh - .02, 'FREEHOLD', 4, BIRU) + tg(790, lh + .12, 'LEASEHOLD', 2, DARAH);
    return s + cop(755, 1270, t, mu, 'LEBIH MURAH', GREEN, 60, -4) + aiman({ x: 330, y: 1376, s: .5, expr: t > mu ? 'grin' : 'surprised', look: [t > mu ? .8 : 0, -.9] });
  }
  if (t < sn - .05) {
    let s = kampung(t * 2);
    if (t > kl) s += bandar(230, 1190, 1.02 * pop(t, bd - .1, .24)) + uni(850, 1190, .84 * pop(t, un - .15, .24));
    s += house(540, 1240, .74) + G(540, 800 + Math.abs(Math.sin(t * 7)) * -26, pop(t, kl, .22) * 1.1, `<path d="M0,78 C-90,-20 -66,-96 0,-96 C66,-96 90,-20 0,78 Z" fill="${DARAH}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><circle cy="-32" r="25" fill="#fff" stroke="${INK}" stroke-width="8"/>`);
    return s + label(230, 620, pop(t, bd, .2), 'BANDAR', UNGU, 54) + label(815, 700, pop(t, un, .2), 'UNIVERSITI', BIRU, 48);
  }
  let s = rays(t * 5, '#D3F2DF', '#AEE3C4') + lantai('#BFE0A8') + confetti(t, sw, 50, 540, 700) + house(540, 1186, 1.16);
  s += ali({ x: 195, y: 1356 + hop(t, 11, 16), s: .78, expr: 'grin', look: [.8, -.2], ...cheer(t, 12) }) + siti({ x: 885, y: 1356 + hop(t + .2, 11, 16), s: .78, flip: true, expr: 'grin', look: [.8, -.2], ...cheer(t + .1, 12) });
  s += kunci(540, 780, pop(t, sn, .24) * 2, -12 + Math.sin(t * 8) * 6);
  return s + cop(540, 520, t, sw - .1, 'SENANG SEWA!', GREEN, 98, -4);
}
function s7(t, w) {                         // senarai: bila berbaloi, bila fikir dua kali
  const bb = w(1), k2 = w(10), fk = w(16), kl = w(18);
  const baik = t < k2 - .05;
  if (t > fk - .05) {
    let s = rays(t * 9, '#FFD0C4', '#FFA894');
    s += aiman({ x: 300, y: 1360, s: .8, expr: 'surprised', look: [.5, -.6], front: [44, -84, 1], tilt: 5 }) + mira({ x: 790, y: 1360, s: .8, flip: true, expr: 'surprised', look: [.5, -.6], front: [44, -84, 1], tilt: 5 });
    return s + cop(540, 460, t, fk, 'FIKIR', DARAH, 104, -4) + cop(540, 655, t, w(17), '2 KALI!', DARAH, 124, 3);
  }
  let s = (baik ? rays(t * 4, '#D3F2DF', '#AEE3C4') : rays(t * 4, '#FFD9D2', '#FFC1B5')) + lantai(baik ? '#BFE0A8' : '#EAD9B8');
  if (baik) {
    s += confetti(t, w(9), 40, 540, 800) + [[w(4), 'BAKI PANJANG'], [w(6), 'LOKASI PADU'], [w(9), 'LAGI MURAH']].map(([a, x], i) => baris(540, 480 + i * 150, pop(t, a - .12, .24), x, true, GREEN)).join('');
    s += tutup(cop(540, 640, t, bb, 'BERBALOI!', GREEN, 124, -4), t > w(3) - .02);
    return s + [aiman, mira].map((fn, i) => fn({ x: 330 + i * 420, y: 1366 + hop(t + i * .15, 11, 18), s: .74, flip: !!i, expr: 'grin', look: [.3, -.9], ...(t > bb ? cheer(t + i * .1, 12) : {}) })).join('');
  }
  s += [[w(12), 'BAKI PENDEK'], [w(15), 'HARGA SAMA']].map(([a, x], i) => baris(540, 520 + i * 160, pop(t, a - .12, .24), x, false, DARAH)).join('');
  return s + aiman({ x: 330, y: 1366, s: .8, expr: 'sad', look: [.3, -.9], ...(t > w(15) ? pening : {}) }) + mira({ x: 750, y: 1366, s: .8, flip: true, expr: 'tired', look: [.3, -.9] });
}
function s8(t, w) {                         // semak tiga benda
  const tg = w(4), bk = w(6), sk = w(10), tb = w(14), bn = w(15);
  const no = (x, y, t0, n) => G(x, y, pop(t, t0, .2), `<circle r="74" fill="${DARAH}" stroke="${INK}" stroke-width="13"/>${T(0, 36, n, 104, '#fff')}`);
  if (t < bk - .05) {
    let s = rays(t * 5, '#CFE2FF', '#A9CBFF');
    s += G(690, 800, pop(t, tg - .06, .22) * (1 + .1 * punch(t, tg)), T(0, 160, '3', 560, DARAH, `stroke="#fff" stroke-width="44" paint-order="stroke" stroke-linejoin="round"`), Math.sin(t * 6) * 4);
    if (t < tg) s += resit(700, 740, 6 + Math.sin(t * 8) * 4, pop(t, .02, .22) * 2.3).replace('CUKAI', 'BAYAR') + silang(700, 800, pop(t, w(2), .2), 1.15);
    return s + mira({ x: 260, y: 1356, s: .98, expr: 'confident', look: [.8, -.4], front: [140, -110 + Math.sin(t * 10) * 14, -1] });
  }
  if (t < tb - .08) {
    const dua = t > sk - .04;
    let s = rays(t * 3, '#FFE9A8', '#FFD666') + lantai();
    s += geranB(620, 740, pop(t, bk - .03, .24) * 1.4, Math.sin(t * 4) * .7, [{ n: 'BAKI: 72 TAHUN', z: 45, col: dua ? '#CDEFD9' : YEL }, { n: 'SEKATAN: ADA?', z: 45, col: dua ? YEL : '#F3ECD9' }]);
    s += dua ? no(170, 560, sk, 2) : no(170, 560, bk, 1);
    const m = easeIO(seg(t, sk - .15, sk + .2));
    s += kanta(670 + Math.sin(t * 4.5) * 150, lerp(757, 886, m), 1.0);
    return s + aiman({ x: 190, y: 1366, s: .72, expr: dua ? 'surprised' : 'confident', look: [.9, -.8], front: [130, -80 + Math.sin(t * 5) * 8, -1] });
  }
  let s = rays(t * 4, '#D3F2DF', '#AEE3C4') + lantai('#BFE0A8');
  s += `<g transform="translate(700,1186) scale(${f(pop(t, tb, .22) * 105) / 100})">${bank}</g>` + no(170, 560, tb, 3);
  s += aiman({ x: 250, y: 1356, s: .84, expr: 'grin', look: [.9, -.3], front: [140, -80 + Math.sin(t * 10) * 12, -1] });
  return s + bual(620, 540, pop(t, bn - .1, .2), ['BOLEH LOAN?'], 330, 760, BIRU, 72);
}
function s9(t, w) {                         // komen + follow
  const c = w(6), fo = w(10) + .1, on = t > fo, a = w(5), taip = t < a - .1 ? 'Freehold!' : 'Leasehold pun ok!';
  let s = rays(t * 4) + confetti(t, fo, 60, 540, 960);
  const n = t < a - .1 ? Math.floor(clamp((t - w(1)) / (a - w(1) - .3)) * taip.length) : Math.floor(clamp((t - a + .1) / (c + .3 - a)) * taip.length), kur = Math.floor(t * 4) % 2 ? '|' : '';
  s += G(540, 560, (.92 + .08 * pop(t, 0, .26)) * (1 + .05 * punch(t, c)), `<path d="M-400,-125 H400 q40,0 40,40 V85 q0,40 -40,40 H-190 L-270,196 L-280,125 H-400 q-40,0 -40,-40 V-85 q0,-40 40,-40 Z" fill="#fff" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><circle cx="-350" r="52" fill="#BFE6FF" stroke="${INK}" stroke-width="9"/><g transform="translate(-350,34) scale(.16)">${house(0, 0, 1)}</g><text x="-274" y="-22" font-size="38" font-weight="700" fill="#8A8178" font-family="${FONT}">Komen kau</text><text x="-274" y="46" font-size="62" font-weight="700" fill="${INK}" font-family="${FONT}">${taip.slice(0, n)}${kur}</text>`, -1.5) + burst(540, 560, t, c, YEL, 420, 20);
  s += G(540, 855, .95 * pop(t, w(8), .24) * (1 + .2 * punch(t, fo, 1, 7) + (on ? 0 : .04 * Math.sin(t * 13))), `<rect x="-235" y="-62" width="470" height="124" rx="62" fill="${on ? GREEN : MERAH}" stroke="${INK}" stroke-width="10"/>${T(0, 26, on ? '✓ FOLLOWING' : '+ FOLLOW', on ? 58 : 76, '#fff')}`) + burst(540, 855, t, fo, YEL, 270, 20);
  const tpk = seg(t, fo - .35, fo), hv = 1 - seg(t, fo + .25, fo + .45);
  if (t < w(8)) s += G(540, 810 + Math.abs(Math.sin(t * 7)) * 34, pop(t, c, .24), `<path d="M-46,-90 H46 V6 H94 L0,94 L-94,6 H-46 Z" fill="${MERAH}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`);
  s += [aiman, mira, ali, siti].map((fn, i) => { const x = 180 + i * 240; return fn({ x, y: 1365 + hop(t + i * .11, 10, on ? 30 : 16), s: .6, expr: 'grin', look: [(540 - x) / 500, -.6], ...(on ? cheer(t + i * .1, 13) : { front: [100, -120 + Math.sin(t * 13 + i) * 22, -1] }) }); }).join('');
  if (tpk > 0 && hv > 0) s += `<g transform="translate(${f(lerp(760, 620, easeOut(tpk)))},${f(lerp(1110, 893, easeOut(tpk)))}) rotate(-18)" opacity="${f(hv * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
  return s;
}

/* ---------- kad atas: [indeks perkataan, html] ---------- */
// Saiz huruf dikira supaya kad tidak menyentuh logo di kanan atas.
const two = (a, b, col) => `<div style="font-size:${Math.min(56, Math.floor(860 / a.length))}px">${a}</div><div style="font-size:${Math.min(98, Math.floor(860 / b.length))}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('KORANG PILIH', 'YANG MANA?', BIRU)]],
  [[-1, () => two('RUMAH NI', 'NAMPAK BEST!', GREEN)], [6, () => two('TAPI DALAM GERAN', 'LEASEHOLD?', DARAH)], [11, () => two('LEASEHOLD', 'BERBALOI KE?', BIRU)]],
  [[-1, () => two('LEASEHOLD TU', 'APA?', BIRU)], [4, () => two('KAU PEGANG TANAH', 'IKUT TEMPOH', BIRU)], [11, () => two('BIASANYA', '99 TAHUN', DARAH)]],
  [[-1, () => two('FREEHOLD', 'LAIN!', GREEN)], [6, () => two('TAPI LEASEHOLD', 'JAM BERJALAN', DARAH)]],
  [[-1, () => two('BILA PAJAKAN', 'TAMAT?', DARAH)], [3, () => two('TANAH KEMBALI', 'PADA NEGERI', '#5C6377')], [8, () => two('NAK SAMBUNG?', 'MOHON + BAYAR', BIRU)]],
  [[-1, () => two('BAKI', 'MAKIN PENDEK', DARAH)], [6, () => two('BANK MULA', 'BERKIRA', DARAH)], [9, () => two('NAK JUAL?', 'MAKIN SUSAH', DARAH)]],
  [[-1, () => two('TAPI', 'JANGAN TAKUT!', GREEN)], [4, () => two('SELALUNYA', 'LEBIH MURAH', GREEN)], [8, () => two('KALAU LOKASI', 'STRATEGIK', BIRU)], [13, () => two('SENANG', 'NAK SEWAKAN', GREEN)]],
  [[-1, () => two('LEASEHOLD', 'BERBALOI KALAU', GREEN)], [10, () => two('TAPI KALAU', 'MACAM NI?', DARAH)], [16, () => two('JANGAN TERBURU', 'FIKIR DULU!', DARAH)]],
  [[-1, () => two('SEBELUM BOOKING', 'SEMAK 3 BENDA', BIRU)], [6, () => two('PERTAMA', 'BAKI TAHUN', DARAH)], [10, () => two('KEDUA', 'SEKATAN', DARAH)], [13, () => two('KETIGA', 'TANYA BANK', GREEN)]],
  [[-1, () => two('KAU', 'PILIH MANA?', BIRU)], [8, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, '<b>LEASEHOLD</b>'], [1, 'atau'], [2, '<b>FREEHOLD?</b>'], [3, 'Mana <b>pilihan</b>'], [5, '<b>KORANG?</b>']],
  [[0, 'Rumah ni <b>murah</b>'], [3, 'lokasi pun <b>cantik!</b>'], [6, 'Tapi dalam geran'], [9, 'tulis'], [10, '<b>LEASEHOLD</b>'], [11, '<b>Berbaloi ke</b>'], [13, 'kalau beli?']],
  [[0, '<b>Leasehold</b> tu'], [2, 'maksudnya'], [3, '<b>PAJAKAN</b>'], [4, 'Kau pegang'], [6, 'tanah tu'], [8, 'untuk <b>tempoh</b>'], [10, '<b>tertentu</b>'], [11, 'biasanya'], [12, '<b>99 TAHUN!</b>']],
  [[0, '<b>Freehold</b> lain!'], [2, 'Tak ada'], [4, '<b>tarikh tamat</b>'], [6, 'Tapi <b>leasehold</b>'], [8, 'jam dia'], [10, '<b>BERJALAN</b>'], [11, 'setiap tahun!']],
  [[0, 'Bila pajakan'], [2, '<b>TAMAT</b>'], [3, 'tanah <b>kembali</b>'], [5, 'kepada'], [6, '<b>kerajaan negeri</b>'], [8, 'Nak sambung?'], [10, 'Kena <b>mohon</b>'], [12, 'dan bayar'], [14, '<b>PREMIUM!</b>']],
  [[0, 'Baki makin'], [2, '<b>PENDEK</b>'], [3, 'kau makin'], [5, '<b>PENING!</b>'], [6, 'Bank mula'], [8, '<b>BERKIRA</b>'], [9, 'pembeli pun'], [11, '<b>makin kurang</b>']],
  [[0, 'Tapi <b>jangan takut</b>'], [3, 'dulu!'], [4, 'Leasehold'], [5, 'selalunya'], [6, '<b>lebih murah</b>'], [8, 'Kalau dekat'], [10, '<b>bandar</b>'], [11, 'dekat <b>universiti</b>'], [13, '<b>senang</b>'], [14, 'nak <b>sewakan!</b>']],
  [[0, 'Jadi <b>berbaloi</b>'], [2, 'kalau baki'], [4, '<b>PANJANG</b>'], [5, 'lokasi <b>padu</b>'], [7, 'harga <b>lagi murah</b>'], [10, 'Kalau baki'], [12, '<b>PENDEK</b>'], [13, 'harga pun <b>sama?</b>'], [16, '<b>FIKIR 2 KALI!</b>']],
  [[0, 'Sebelum bayar'], [2, '<b>booking</b>'], [3, 'semak <b>3 benda</b>'], [6, '<b>Baki tahun</b>'], [8, 'dalam geran'], [10, '<b>sekatan</b>'], [11, 'pindah milik'], [13, 'dan <b>tanya bank</b>'], [16, 'dulu!']],
  [[0, 'Kau pilih mana?'], [3, '<b>freehold</b>'], [4, 'ke <b>leasehold?</b>'], [6, '<b>KOMEN SEKARANG!</b>'], [8, 'Jangan lupa'], [10, '<b>FOLLOW TAU!</b>']],
];
const DISC = ['Info umum. Syarat berbeza ikut negeri dan bank.', 'Kisah dan nama rekaan untuk pengajaran.', 'KTN s.76: tempoh pemberimilikan tidak melebihi 99 tahun.<br>Ada juga geran yang lebih pendek.', 'Freehold pun masih tertakluk kepada undang-undang tanah,<br>termasuk pengambilan tanah oleh kerajaan.',
  'KTN s.46. Kelulusan tidak dijamin.<br>Kadar premium berbeza ikut negeri.', 'Had baki pajakan berbeza ikut bank.<br>Semak dengan bank anda.', 'Beza harga dan permintaan sewa bergantung pada lokasi.',
  'Info umum, bukan nasihat kewangan atau undang-undang.', 'Contoh sahaja. Ada geran perlu kebenaran negeri<br>sebelum boleh dipindah milik.', 'Jangan kongsi nombor geran atau maklumat peribadi.'];
const HITS = [[0, 2, 3, 5], [2, 5, 10, 11], [3, 9, 14], [1, 5, 8, 12], [2, 7, 11, 13], [2, 5, 8, 12], [1, 7, 10, 12, 15], [1, 4, 6, 9, 12, 15, 17], [2, 4, 6, 10, 15], [6, 10]];   // hentakan kamera
const FN = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9];
const WORDS = [6, 15, 16, 13, 15, 13, 16, 19, 17, 12];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
