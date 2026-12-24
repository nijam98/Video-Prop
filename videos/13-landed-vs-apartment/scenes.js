// Jawab komen: gaji 6K, landed ke apartment untuk 10-20 tahun? w(i) = saat perkataan ke-i dalam babak itu.
// Kiraan: 30% x RM6,000 = RM1,800; 4.3% setahun, 35 tahun -> RM390k. NAPIC Q1 2021 -> Q2 2026P: teres 220.1 -> 265.1 (+20%), unit bertingkat tinggi 196.5 -> 222.4 (+13%).

/* ---------- babak ---------- */
function s1(t, w) {                         // hook: komen follower
  const un = w(4), ld = w(10), ap = w(12), jj = w(13);
  let s = kampung(t);
  s += house(285, 1186, .74 * (1 + .1 * punch(t, ld))) + blok(800, 1186, .68 * (1 + .1 * punch(t, ap)), 6);
  s += kadKomen(540, 500, (.97 + .03 * pop(t, 0, .26)) * (1 + .05 * punch(t, un)), -1.2 + Math.sin(t * 3) * .5);
  s += label(250, 775, 1 + .2 * punch(t, ld), 'LANDED', GREEN, 54) + label(800, 755, 1 + .2 * punch(t, ap), 'APARTMENT', BIRU, 46) + burst(285, 960, t, ld, YEL, 230, 18) + burst(800, 960, t, ap, YEL, 230, 18);
  s += aiman({ x: 540, y: 1366, s: .66, expr: t > jj ? 'grin' : 'surprised', look: [Math.sin(t * 6), -.6], tilt: t > jj ? 0 : Math.sin(t * 6) * 6, ...(t > jj ? cheer(t, 13) : { front: [44, -84, 1] }) });
  return s + cop(540, 1285, t, jj, 'JOM JAWAB!', DARAH, 84, -4);
}
function s2(t, w) {                         // bajet: 30% gaji -> RM1,800 -> RM390k
  const an = w(3), tp = w(7), sr = w(9), ln = w(13), rb = w(17);
  let s = rays(t);
  if (t < sr - .05) {
    s += G(lerp(540, 290, easeIO(seg(t, an - .25, an))), 640, lerp(1.25, 1, easeIO(seg(t, an - .25, an))) * pop(t, .02, .24), kotak(400, 300, '#fff', INK, 26, 12) + `<path d="M-200,-60 V-124 q0,-26 26,-26 H174 q26,0 26,26 V-60 Z" fill="${BIRU}" stroke="${INK}" stroke-width="12"/>${T(0, -84, 'SLIP GAJI', 56, '#fff')}${T(0, 58, 'RM6,000', 88, INK)}`, -3 + Math.sin(t * 4) * 1.5);
    if (t > an - .05) s += donat(785, 640, pop(t, an, .24) * (1 + .1 * punch(t, tp)), .3 * easeOut(seg(t, an, tp))) + burst(785, 640, t, tp, YEL, 240, 18);
    s += siti({ x: 540, y: 1360, s: .74, expr: 'confident', look: [t > an ? .8 : -.8, -.8], front: [110, -84 + Math.sin(t * 9) * 12, -1] });
    return s + cop(540, 1262, t, w(4), 'ANSURAN SELAMAT', GREEN, 72, -3);
  }
  s += house(720, 1186, .95 * (1 + .05 * punch(t, rb)));
  s += tutup(cop(540, 560, t, sr, 'RM1,800 SEBULAN', GREEN, 80, -3), t > ln - .05);
  if (t > ln - .05) s += G(620, 560, pop(t, ln, .24) * (1 + .1 * punch(t, rb)), kotak(760, 250, YEL, INK, 34, 14) + T(0, -42, 'LOAN DALAM', 62, INK) + T(0, 82, rm(390000 * easeOut(seg(t, ln, rb + .15))), 128, DARAH), -2) + burst(620, 560, t, rb + .1, YEL, 400, 20);
  return s + aiman({ x: 220, y: 1356 + (t > rb ? hop(t, 12, 20) : 0), s: .84, expr: 'grin', look: [.8, -.6], ...(t > rb ? cheer(t, 12) : { front: [130, -70, -1] }) });
}
function s3(t, w) {                         // data NAPIC: teres +20%, bertingkat +13%
  const dt = w(2), tr = w(8), nk = w(9), pr = w(12), ap = w(13), bl = w(16);
  let s = rays(t);
  if (t < w(3) - .05) {
    s += G(540, 700, pop(t, .02, .24), kotak(640, 440, '#fff', INK, 34, 14) + `<path d="M-250,150 H250 M-250,150 V-160" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>` + [0, 1, 2, 3].map(i => `<rect x="${-210 + i * 118}" y="${f(144 - (70 + i * 62) * easeOut(seg(t, .1 + i * .08, .5 + i * .08)))}" width="80" height="${f((70 + i * 62) * easeOut(seg(t, .1 + i * .08, .5 + i * .08)))}" fill="${[YEL, JINGGA, BIRU, GREEN][i]}" stroke="${INK}" stroke-width="9"/>`).join(''), -2);
    return s + mira({ x: 540, y: 1366, s: .56, expr: 'confident', look: [0, -.9] }) + cop(540, 1262, t, dt, 'DATA NAPIC', BIRU, 86, -3);
  }
  // tinggi bar ikut skala sama: 21 piksel = 1%
  const bar = (x, t0, t1, v, col, nama, sz, ikon) => { const q = easeOut(seg(t, t0, t1)), h = Math.max(4, 21 * v * q); return t < t0 - .1 ? '' : `<rect x="${x - 120}" y="${f(1180 - h)}" width="240" height="${f(h)}" fill="${col}" stroke="${INK}" stroke-width="12"/>` + (t > t0 ? T(x, 1180 - h - 30, '+' + Math.round(v * q) + '%', 130, col, `stroke="#fff" stroke-width="24" paint-order="stroke" stroke-linejoin="round"`) : '') + label(x, 1255, pop(t, t0 - .1, .2), nama, col, sz) + ikon; };
  s += bar(290, tr, pr, 20.4, GREEN, 'TERES', 58, `<g opacity="${t > tr ? 1 : 0}">${house(290, 1174, .4)}</g>`);
  s += bar(790, ap, bl, 13.2, BIRU, 'APARTMENT', 46, `<g opacity="${t > ap ? 1 : 0}">${blok(790, 1174, .36, 5)}</g>`);
  s += burst(290, 700, t, pr, YEL, 200, 18) + burst(790, 860, t, bl, YEL, 200, 18);
  s += label(540, 420, pop(t, w(4) - .05, .22), 'Q1 2021 → Q2 2026', INK, 46);
  return s + aiman({ x: 530, y: 1376, s: .5, expr: t > pr ? 'grin' : 'surprised', look: [t > ap ? .8 : -.8, -.9], ...(t > pr && t < ap ? cheer(t, 12) : {}) });
}
function s4(t, w) {                         // kenapa landed: tanah, terhad, boleh besarkan
  const mn = w(2), tn = w(5), th = w(7), bs = w(11), q = easeIO(seg(t, w(9), bs + .1));
  let s = rays(t);
  s += `<g transform="translate(630,1130) scale(${f(90 * pop(t, .02, .24) * (1 + .06 * punch(t, tn))) / 100})"><path d="M-420,0 V56 H420 V0 Z" fill="#8A5A3B" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><path d="M-350,-80 H350 L420,0 H-420 Z" fill="${t > tn && t < th ? YEL : '#9BD586'}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>`;
  if (q > 0) s += `<g transform="translate(60,0)"><rect x="0" y="${f(-30 - 230 * q)}" width="${f(250 * q)}" height="${f(230 * q)}" fill="#FFE3B8" stroke="${INK}" stroke-width="7"/><path d="M-6,${f(-30 - 230 * q)} H${f(250 * q + 22)}" stroke="${RED}" stroke-width="28" stroke-linecap="round"/>${q > .9 ? `<rect x="150" y="-200" width="70" height="80" rx="6" fill="#BFE6FF" stroke="${INK}" stroke-width="6"/>` : ''}</g>`;
  s += house(-90, -28, .92) + `</g>`;
  s += aiman({ x: 165, y: 1366, s: .66, expr: t > mn ? 'grin' : 'surprised', look: [.9, -.4], ...(t > bs ? cheer(t, 12) : { front: [120, -50 + Math.sin(t * 9) * 12, -1] }) });
  s += tutup(cop(540, 500, t, mn, 'LANDED MENANG!', GREEN, 88, -4), t > tn - .06) + tutup(cop(540, 500, t, tn, 'ADA TANAH!', GREEN, 112, 3), t > th - .06) + tutup(cop(540, 500, t, th, 'TANAH TERHAD', DARAH, 98, -3), t > w(9) - .06);
  return s + cop(540, 500, t, w(10), 'BOLEH BESARKAN', BIRU, 86, 3) + burst(820, 960, t, bs, YEL, 200, 18);
}
function s5(t, w) {                         // apartment: maintenance, saingan
  const bl = w(3), mt = w(6), sg = w(7), bn = w(9), ub = w(11), nk = w(12);
  let s = rays(t);
  if (t < sg - .05) {
    s += blok(740, 1186, pop(t, .02, .24) * 1.02, 6);
    for (let i = 0; i < 3; i++) { const q = seg(t, bl + i * .22, bl + .5 + i * .22); if (q > 0) s += resit(lerp(740, 330 + i * 60, easeOut(q)), lerp(800, 640 + i * 90, easeOut(q)), -10 + i * 9, 1.05).replace('CUKAI', 'YURAN'); }
    s += aiman({ x: 200, y: 1366, s: .72, expr: t > mt ? 'tired' : 'surprised', look: [.8, -.6], ...(t > mt ? pening : { front: [120, -60, -1] }) });
    return s + cop(560, 1262, t, mt, 'MAINTENANCE!', DARAH, 86, -4);
  }
  s += [[140, .62, '#8FB8E8', 0], [935, .66, '#B7A6E0', 1], [335, .74, '#9BD5C0', 2], [745, .7, '#F2D08A', 3]].map(([x, k, c, i]) => blok(x, 1186, k * pop(t, lerp(bn - .1, nk + .1, i / 3), .24), 7, c)).join('');
  s += blok(540, 1240, .78, 5) + label(540, 760, 1 + .08 * Math.sin(t * 9), 'UNIT KAU', DARAH, 50);
  s += pembeli({ x: 210, y: 1372, s: .5, expr: 'angry', look: [.8, -.6] }) + aiman({ x: 870, y: 1372, s: .5, flip: true, expr: 'surprised', look: [.6, -.8], ...pening });
  return s + cop(540, 480, t, bn, 'SAINGAN BANYAK', DARAH, 86, -3);
}
function s6(t, w) {                         // apartment pun boleh menang
  const mn = w(3), kl = w(5), kj = w(8), un = w(10), sn = w(11), sw = w(13);
  let s = rays(t);
  if (t < kl - .05) {
    s += blok(540, 1186, .96 * (1 + .06 * punch(t, mn)), 6) + confetti(t, mn, 46, 540, 700);
    s += ali({ x: 190, y: 1360 + hop(t, 11, 18), s: .78, expr: 'grin', look: [.6, -.5], ...cheer(t, 12) }) + siti({ x: 890, y: 1360 + hop(t + .2, 11, 18), s: .78, flip: true, expr: 'grin', look: [.6, -.5], ...cheer(t + .1, 12) });
    return s + cop(540, 480, t, mn, 'BOLEH MENANG!', GREEN, 92, -4);
  }
  s += pejabatKerja(190, 1186, .96 * pop(t, kj - .3, .24)) + uni(860, 1190, .82 * pop(t, un - .2, .24)) + blok(530, 1240, .8, 6);
  s += label(245, 700, pop(t, kj - .1, .2), 'TEMPAT KERJA', UNGU, 38) + label(840, 700, pop(t, un, .2), 'UNIVERSITI', BIRU, 46);
  if (t > sn - .05) s += keySvg(545, 620, pop(t, sn, .24) * 1.5, -12 + Math.sin(t * 8) * 6) + confetti(t, sw, 44, 540, 700);
  s += ali({ x: 330, y: 1376, s: .48, expr: 'grin', look: [.6, -.6], ...(t > sw ? cheer(t, 12) : {}) }) + siti({ x: 740, y: 1376, s: .48, flip: true, expr: 'grin', look: [.6, -.6], ...(t > sw ? cheer(t, 12) : {}) });
  return s + cop(540, 480, t, sw - .1, 'SENANG SEWA', GREEN, 90, -3);
}
function s7(t, w) {                         // pilihan + contoh Kedah
  const lm = w(6), pl = w(8), ld = w(9), ct = w(10), kd = w(12), rb = w(18);
  let s = rays(t);
  if (t < ct - .05) {
    const jd = t > ld - .05;
    s += house(300, 1186, .84 * (1 + .22 * pop(t, ld, .24) * (jd ? 1 : 0))) + `<g opacity="${jd ? .45 : 1}">${blok(830, 1186, .72, 6)}</g>`;
    s += tutup(label(540, 470, pop(t, .05, .2), 'GAJI RM6K, SIMPAN LAMA', INK, 48), t > pl - .05);
    s += aiman({ x: 575, y: 1366 + (jd ? hop(t, 12, 20) : 0), s: .72, flip: jd, expr: jd ? 'grin' : 'confident', look: [jd ? .8 : Math.sin(t * 6), -.6], ...(jd ? { front: [130, -70, -1], back: [-90, -140 + Math.sin(t * 12) * 16, 1] } : { front: [44, -84, 1] }) });
    return s + confetti(t, ld, 40, 300, 800) + cop(540, 500, t, ld, 'PILIH LANDED!', GREEN, 92, -4);
  }
  s += house(770, 1186, .92);
  s += G(540, 550, pop(t, ct, .24) * (1 + .08 * punch(t, rb)), kotak(860, 300, '#fff', INK, 36, 14) + T(0, -70, t > kd - .04 ? 'PURATA TERES KEDAH' : 'CONTOH', 62, INK) + (t > w(13) - .05 ? T(0, 82, rm(280000 * easeOut(seg(t, w(14), rb))), 140, GREEN) : ''), -1.5) + burst(540, 550, t, rb, YEL, 440, 22);
  return s + mira({ x: 270, y: 1360 + (t > rb ? hop(t, 11, 18) : 0), s: .84, expr: 'grin', look: [.6, -.7], ...(t > rb ? cheer(t, 12) : { front: [120, -90 + Math.sin(t * 9) * 12, -1] }) });
}
function s8(t, w) {                         // amaran: untung tak dijamin
  const ig = w(1), dj = w(4), lk = w(5), sl = w(6), sk = w(10);
  let s = rays(t);
  if (t < lk - .05) {
    s += amaran(540, 720, pop(t, .02, .22) * (1.15 + .1 * punch(t, ig)), Math.sin(t * 18) * 3);
    s += aiman({ x: 200, y: 1366, s: .66, expr: 'surprised', look: [.6, -.8], ...pening }) + mira({ x: 880, y: 1366, s: .66, flip: true, expr: 'surprised', look: [.6, -.8] });
    return s + cop(540, 1235, t, w(2), 'UNTUNG TAK DIJAMIN', DARAH, 68, -3);
  }
  s += house(650, 1186, 1.02);
  s += `<g transform="translate(860,1300) scale(.85)">${papanJual}</g>`;
  s += [[420, 700], [930, 760], [560, 640]].map(([x, y], i) => t > sl ? G(x, y, pop(t, sl + i * .1, .2), T(0, 40, '?', 130, DARAH, garisLuar), Math.sin(t * 8 + i) * 10) : '').join('');
  s += aiman({ x: 210, y: 1360, s: .84, expr: t > sk ? 'sad' : 'tired', look: [.8, -.3], ...(t > sk ? pening : {}) }) + airmata(210, 1360, .84, t, sk);
  return s + tutup(cop(540, 490, t, sl, 'LOKASI SALAH', DARAH, 96, -4), t > sk - .06) + cop(540, 490, t, sk, 'BOLEH SANGKUT!', DARAH, 88, 3);
}
function s9(t, w) {                         // komen + follow
  const c = w(7), fo = w(14) + .1, on = t > fo, taip = 'Gaji 4k, Sungai Petani';
  let s = rays(t) + confetti(t, fo, 60, 540, 960);
  const n = Math.floor(clamp((t - w(1)) / (c + .2 - w(1))) * taip.length), kur = Math.floor(t * 4) % 2 ? '|' : '';
  s += G(540, 560, (.92 + .08 * pop(t, 0, .26)) * (1 + .05 * punch(t, c)), `<path d="M-400,-125 H400 q40,0 40,40 V85 q0,40 -40,40 H-190 L-270,196 L-280,125 H-400 q-40,0 -40,-40 V-85 q0,-40 40,-40 Z" fill="#fff" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><circle cx="-350" r="52" fill="#BFE6FF" stroke="${INK}" stroke-width="9"/><g transform="translate(-350,34) scale(.16)">${house(0, 0, 1)}</g><text x="-274" y="-22" font-size="38" font-weight="700" fill="#8A8178" font-family="${FONT}">Komen kau</text><text x="-274" y="46" font-size="58" font-weight="700" fill="${INK}" font-family="${FONT}">${taip.slice(0, n)}${kur}</text>`, -1.5) + burst(540, 560, t, c, YEL, 420, 20);
  s += G(540, 855, .95 * pop(t, w(12), .24) * (1 + .2 * punch(t, fo, 1, 7) + (on ? 0 : .04 * Math.sin(t * 13))), `<rect x="-235" y="-62" width="470" height="124" rx="62" fill="${on ? GREEN : MERAH}" stroke="${INK}" stroke-width="10"/>${T(0, 26, on ? '✓ FOLLOWING' : '+ FOLLOW', on ? 58 : 76, '#fff')}`) + burst(540, 855, t, fo, YEL, 270, 20);
  if (t < w(12)) s += G(540, 810 + Math.abs(Math.sin(t * 7)) * 34, pop(t, c, .24), `<path d="M-46,-90 H46 V6 H94 L0,94 L-94,6 H-46 Z" fill="${MERAH}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`);
  s += [aiman, mira, ali, siti].map((fn, i) => { const x = 180 + i * 240; return fn({ x, y: 1365 + hop(t + i * .11, 10, on ? 30 : 16), s: .6, expr: 'grin', look: [(540 - x) / 500, -.6], ...(on ? cheer(t + i * .1, 13) : { front: [112, -84 + Math.sin(t * 13 + i) * 18, -1] }) }); }).join('');
  const tpk = seg(t, fo - .35, fo), hv = 1 - seg(t, fo + .25, fo + .45);
  if (tpk > 0 && hv > 0) s += `<g transform="translate(${f(lerp(760, 620, easeOut(tpk)))},${f(lerp(1110, 893, easeOut(tpk)))}) rotate(-18)" opacity="${f(hv * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
  return s;
}

/* ---------- kad atas: [indeks perkataan, html] ---------- */
// Saiz huruf dikira supaya kad tidak menyentuh logo di kanan atas.
const two = (a, b, col) => `<div style="font-size:${Math.min(56, Math.floor(860 / a.length))}px">${a}</div><div style="font-size:${Math.min(98, Math.floor(860 / b.length))}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('GAJI RM6,000', 'BELI YANG MANA?', BIRU)]],
  [[-1, () => two('LANGKAH 1', 'KIRA BAJET', BIRU)], [3, () => two('ANSURAN RUMAH', '30% GAJI', GREEN)], [13, () => two('BAJET SELAMAT', 'LEBIH KURANG', GREEN)]],
  [[-1, () => two('LANGKAH 2', 'TENGOK DATA', BIRU)], [3, () => two('KENAIKAN HARGA', 'DALAM 5 TAHUN', GREEN)]],
  [[-1, () => two('KENAPA', 'LANDED MENANG?', GREEN)], [3, () => two('SEBAB', 'ADA TANAH!', GREEN)], [8, () => two('RUMAH PUN', 'BOLEH BESAR', BIRU)]],
  [[-1, () => two('APARTMENT PULA', 'ADA YURAN', DARAH)], [7, () => two('NAK JUAL NANTI', 'RAMAI PESAING', DARAH)]],
  [[-1, () => two('TAPI APARTMENT', 'BOLEH JUGA!', GREEN)], [5, () => two('KALAU', 'LOKASI PADU', BIRU)], [11, () => two('SENANG', 'NAK SEWAKAN', GREEN)]],
  [[-1, () => two('NAK SIMPAN', '10-20 TAHUN?', BIRU)], [7, () => two('JAWAPAN AKU', 'LANDED!', GREEN)], [10, () => two('DALAM BAJET', 'BOLEH DAPAT!', GREEN)]],
  [[-1, () => two('TAPI', 'INGAT!', DARAH)], [5, () => two('LANDED PUN', 'KENA PILIH', DARAH)]],
  [[-1, () => two('GILIRAN KAU', 'GAJI BERAPA?', BIRU)], [12, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, 'Gaji <b>RM6,000</b>'], [3, 'nak <b>untung</b>'], [5, '<b>10, 20 tahun</b>'], [9, 'lagi'], [10, '<b>LANDED</b> ke'], [12, '<b>APARTMENT?</b>'], [13, '<b>Jom jawab!</b>']],
  [[0, 'Kira <b>bajet</b> dulu!'], [3, 'Ansuran <b>selamat</b>'], [5, '<b>30%</b> gaji'], [9, '<b>RM1,800</b>'], [12, 'sebulan'], [13, 'loan dalam'], [15, '<b>RM390,000!</b>']],
  [[0, 'Sekarang'], [1, 'tengok <b>DATA!</b>'], [3, 'Dalam <b>5 tahun</b> ni'], [7, 'harga <b>teres</b>'], [9, 'naik <b>20%</b>'], [13, '<b>Apartment</b>'], [14, '<b>13%</b> je!']],
  [[0, 'Kenapa <b>landed</b>'], [2, '<b>MENANG?</b>'], [3, 'Sebab ada'], [5, '<b>TANAH!</b>'], [6, 'Tanah <b>terhad</b>'], [8, 'dan rumah'], [10, 'boleh <b>besarkan</b>']],
  [[0, 'Apartment pula'], [2, 'tiap bulan'], [4, 'kena bayar'], [6, '<b>MAINTENANCE</b>'], [7, 'Saingan pun'], [9, '<b>BANYAK</b>'], [10, '<b>unit baru</b>'], [12, 'naik'], [13, 'keliling kau!']],
  [[0, 'Tapi <b>apartment</b>'], [2, 'boleh <b>MENANG</b>'], [4, 'juga!'], [5, 'Kalau dekat'], [7, '<b>tempat kerja</b>'], [9, 'dekat <b>universiti</b>'], [11, '<b>senang</b>'], [12, 'nak <b>sewakan</b>']],
  [[0, 'Jadi gaji <b>RM6,000</b>'], [4, 'nak <b>simpan lama?</b>'], [7, 'Aku pilih'], [9, '<b>LANDED!</b>'], [10, 'Contoh di'], [12, '<b>Kedah</b>'], [13, 'purata <b>teres</b>'], [15, '<b>RM280,000</b> je']],
  [[0, 'Tapi <b>INGAT!</b>'], [2, 'Untung'], [3, '<b>TAK DIJAMIN</b>'], [5, '<b>Lokasi salah</b>'], [7, 'landed pun'], [9, 'boleh <b>SANGKUT!</b>']],
  [[0, 'Gaji kau <b>berapa?</b>'], [3, 'nak beli'], [5, '<b>kat mana?</b>'], [7, '<b>KOMEN SEKARANG!</b>'], [9, 'nanti aku'], [11, '<b>jawab!</b>'], [12, 'Jangan lupa'], [14, '<b>FOLLOW TAU!</b>']],
];
const DISC = ['Soalan sebenar daripada ruang komen.', 'Anggaran: gaji bersih RM6,000, 4.3% setahun, 35 tahun.<br>Tertakluk kelulusan bank dan hutang lain.', 'Indeks Harga Rumah Malaysia, NAPIC (Q2 2026 data awalan).<br>Apartment = unit bertingkat tinggi. Purata seluruh negara.',
  'Ubah suai tertakluk kelulusan pihak berkuasa tempatan.', 'Kadar yuran berbeza ikut projek.<br>Landed berpagar pun boleh ada yuran.', 'Permintaan sewa bergantung pada lokasi.',
  'Purata teres Kedah RM279,901: NAPIC, Q2 2026 (data awalan).<br>Pandangan umum, bukan nasihat pelaburan.', 'Prestasi lepas tidak menjamin harga masa depan.', 'Tulis anggaran pun boleh. Jangan kongsi maklumat peribadi lain.'];
const HITS = [[4, 10, 12, 13], [2, 4, 7, 9, 17], [2, 8, 12, 16], [2, 5, 7, 11], [3, 6, 9, 12], [3, 8, 10, 13], [6, 9, 12, 18], [1, 4, 6, 10], [7, 14]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9];
const WORDS = [15, 20, 18, 12, 15, 14, 21, 11, 16];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
