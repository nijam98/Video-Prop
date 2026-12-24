// Penang, gaji 6K: landed untuk jual nanti dan hari tua. w(i) = saat perkataan ke-i dalam babak itu.
// Contoh jual: beli RM350k, naik 2.5% setahun, 20 tahun -> RM573,516; baki loan 90% (4.3%, 35 tahun) RM192,364; kos jual ~RM21k -> ~RM360k.
// Indeks Q1 2026 Seberang Perai: teres 267.1, bertingkat 176.1. Bahagian pulau: teres 155.5, bertingkat 233.2.

/* ---------- babak ---------- */
function s1(t, w) {                         // hook: Penang, untung jual, selesa bila tua
  const jl = w(8), tu = w(13), pl = w(15), ld = w(16);
  let s = rays(t) + jambatan(t, 940);
  if (t < w(5) - .05) s += cop(540, 520, Math.max(t, .3), 0, 'GAJI RM6K DI PENANG', BIRU, 72, -3);
  else {
    s += G(290, 560, pop(t, w(5), .24) * (1 + .1 * punch(t, jl)), kotak(440, 290, '#fff', INK, 34, 13) + T(0, -50, 'BILA JUAL', 62, INK) + T(0, 70, 'UNTUNG', 96, GREEN), -3);
    s += G(790, 560, pop(t, w(9), .24) * (1 + .1 * punch(t, tu)), kotak(440, 290, '#fff', INK, 34, 13) + T(0, -50, 'BILA TUA', 62, INK) + T(0, 70, 'SELESA', 96, BIRU), 3);
    if (t > pl - .05) s += house(540, 1190, .72 * pop(t, pl, .24) * (1 + .15 * punch(t, ld)));
  }
  s += aiman({ x: 190, y: 1366 + (t > ld ? hop(t, 12, 18) : 0), s: .72, expr: t > jl ? 'grin' : 'confident', look: [.6, -.7], ...(t > ld ? cheer(t, 13) : { front: [112, -84 + Math.sin(t * 9) * 12, -1] }) });
  if (t > w(9) - .05) s += datuk({ x: 890, y: 1366 + (t > ld ? hop(t + .1, 12, 14) : 0), s: .72 * pop(t, w(9), .24), flip: true, expr: 'grin', look: [.6, -.6], ...(t > ld ? cheer(t, 12) : {}) });
  return s + cop(540, 1262, t, ld, 'PILIH LANDED!', GREEN, 76, -4);
}
function s2(t, w) {                         // purata Penang RM560k > bajet RM390k -> Seberang Perai
  const hg = w(7), bj = w(8), bb = w(14), cr = w(16), sp = w(18);
  let s = rays(t);
  if (t < w(15) - .05) {
    s += G(540, 470, pop(t, .02, .24), kotak(860, 220, '#fff', INK, 32, 13) + T(0, -32, 'PURATA TERES PENANG', 56, INK) + T(0, 76, rm(560000 * easeOut(seg(t, w(3), hg))), 112, DARAH), -1.5) + burst(540, 470, t, hg, YEL, 430, 18);
    if (t > bj - .05) s += G(540, 735, pop(t, bj, .24) * (1 + .06 * punch(t, bb)), kotak(860, 220, YEL, INK, 32, 13) + T(0, -32, 'BAJET KAU', 56, INK) + T(0, 76, rm(390000 * easeOut(seg(t, w(10), bb))), 112, GREEN), 1.5);
    s += house(790, 1186, .72);
    return s + aiman({ x: 270, y: 1366, s: .72, expr: t > bj ? 'tired' : 'surprised', look: [.6, -.9], ...pening }) + cop(560, 1262, t, bb, 'TAK CUKUP!', DARAH, 82, -4);
  }
  s += jambatan(t, 940) + label(210, 560, pop(t, w(15), .2), 'PULAU', UNGU, 56) + label(735, 560, pop(t, sp, .2) * (1 + .06 * punch(t, w(19))), 'SEBERANG PERAI', GREEN, 48);
  s += G(470, 700, pop(t, cr, .24), `<path d="M-190,-30 H70 V-84 L190,0 L70,84 V30 H-190 Z" fill="${YEL}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>`) + burst(770, 560, t, sp, YEL, 330, 20);
  s += house(870, 1190, .6 * pop(t, sp, .24));
  return s + aiman({ x: lerp(230, 560, easeIO(seg(t, cr, w(19) + .3))), y: 1366 + hop(t, 12, 16), s: .72, expr: 'grin', look: [.8, -.5], front: [130, -70, -1] });
}
function s3(t, w) {                         // indeks Seberang Perai: teres 267, apartment 176
  const mn = w(3), tr = w(6), nk = w(11), ap = w(12), bl = w(16);
  let s = rays(t);
  if (t < w(4) - .05) {
    s += house(540, 1186, 1.02 * (1 + .1 * punch(t, mn))) + confetti(t, mn, 46, 540, 700);
    return s + aiman({ x: 175, y: 1366, s: .7, expr: 'grin', look: [.8, -.6], ...cheer(t, 12) }) + mira({ x: 905, y: 1366, s: .7, flip: true, expr: 'grin', look: [.8, -.6], ...cheer(t + .1, 12) }) + cop(540, 500, t, w(2), 'LANDED MENANG!', GREEN, 88, -4);
  }
  // tinggi bar ikut skala sama: 1.9 piksel = 1 mata indeks
  const bar = (x, t0, t1, v, col, nama, sz, ikon) => { if (t < t0 - .1) return ''; const q = easeOut(seg(t, t0, t1)), h = Math.max(4, 1.9 * v * q); return `<rect x="${x - 120}" y="${f(1180 - h)}" width="240" height="${f(h)}" fill="${col}" stroke="${INK}" stroke-width="12"/>` + (t > t0 ? T(x, 1180 - h - 30, String(Math.round(v * q)), 140, col, `stroke="#fff" stroke-width="24" paint-order="stroke" stroke-linejoin="round"`) : '') + label(x, 1255, pop(t, t0 - .1, .2), nama, col, sz) + ikon; };
  s += bar(290, tr, nk, 267, GREEN, 'TERES', 58, house(290, 1174, .4)) + bar(790, ap, bl, 176, BIRU, 'APARTMENT', 46, blok(790, 1174, .36, 5));
  s += burst(290, 690, t, nk, YEL, 200, 18) + burst(790, 850, t, bl, YEL, 200, 18) + label(540, 420, pop(t, w(4) - .05, .22), 'INDEKS HARGA RUMAH', INK, 48);
  return s + aiman({ x: 530, y: 1376, s: .5, expr: t > nk ? 'grin' : 'surprised', look: [t > ap ? .8 : -.8, -.9], ...(t > nk && t < ap ? cheer(t, 12) : {}) });
}
function s4(t, w) {                         // contoh: RM350k -> RM570k dalam 20 tahun
  const bl = w(1), hb = w(6), dt = w(7), jd = w(12), rb = w(17), q = easeIO(seg(t, dt, rb));
  let s = rays(t);
  s += confetti(t, rb, 44, 540, 640) + house(700, 1186, lerp(.72, .92, q) * (1 + .05 * punch(t, rb)));
  const nilai = t < dt ? 350000 * easeOut(seg(t, w(2), hb)) : lerp(350000, 570000, easeOut(seg(t, jd, rb)));
  s += G(540, 520, pop(t, .02, .24) * (1 + .06 * punch(t, rb)), kotak(860, 270, t > jd ? YEL : '#fff', INK, 34, 14) + T(0, -50, t > jd ? '20 TAHUN NANTI' : 'HARGA BELI', 62, INK) + T(0, 84, rm(nilai), 134, t > jd ? DARAH : BIRU), -1.5) + burst(540, 520, t, rb, YEL, 440, 22);
  if (t > dt - .05) s += label(700, 735, pop(t, dt, .2), `TAHUN KE-${Math.round(20 * easeOut(seg(t, dt, jd)))}`, INK, 48);
  const o = { x: 215, y: 1360 + (t > rb ? hop(t, 12, 18) : 0), s: .8, expr: 'grin', look: [.8, -.6], ...(t > rb ? cheer(t, 12) : { front: [130, -70, -1] }) };
  return s + (t > jd ? datuk(o) : aiman(o)) + (t > jd - .1 && t < jd + .35 ? burst(215, 1010, t, jd - .05, '#fff', 210, 18) : '') ;
}
function s5(t, w) {                         // jual: tolak baki loan + kos -> RM360k; cukai kosong
  const jl = w(1), bk = w(3), tg = w(5), rb = w(11), ck = w(12), ks = w(15);
  let s = rays(t);
  if (t < ck - .05) {
    const baris2 = (y, t0, a, b, col) => t > t0 - .05 ? G(0, y, pop(t, t0, .22), `<text x="-385" y="0" font-size="54" font-weight="700" fill="${INK}" font-family="${FONT}">${a}</text><text x="385" y="0" text-anchor="end" font-size="60" font-weight="700" fill="${col}" font-family="${FONT}">${b}</text>`) : '';
    s += G(540, 640, pop(t, .02, .24), kotak(880, 540, '#fff', INK, 34, 14) + baris2(-165, jl, 'Harga jual', 'RM573,000', INK) + baris2(-75, bk, 'Baki loan', '− RM192,000', DARAH) + baris2(15, bk + .3, 'Kos jual (agak)', '− RM21,000', DARAH) + `<path d="M-385,55 H385" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>` + (t > tg ? T(0, 125, 'DUIT DI TANGAN', 48, INK) + T(0, 236, rm(360000 * easeOut(seg(t, tg, rb))), 118, GREEN) : ''), 0) + burst(540, 830, t, rb, YEL, 420, 20);
    return s + datuk({ x: 250, y: 1376, s: .56, expr: 'grin', look: [.4, -.9], ...(t > rb ? cheer(t, 12) : {}) }) + nenek({ x: 830, y: 1376, s: .56, flip: true, expr: 'grin', look: [.4, -.9], ...(t > rb ? cheer(t + .1, 12) : {}) });
  }
  s += confetti(t, ks, 50, 540, 700) + G(540, 740, pop(t, ck, .24) * (1 + .12 * punch(t, ks)), kotak(700, 440, '#fff', INK, 34, 14) + T(0, -110, 'CUKAI UNTUNG', 72, INK) + T(0, -30, 'RUMAH (RPGT)', 60, INK) + (t > ks - .05 ? T(0, 160, 'RM0', 190, GREEN) : T(0, 150, '?', 190, DARAH)), -2) + burst(540, 760, t, ks, YEL, 400, 22);
  return s + datuk({ x: 180, y: 1366 + (t > ks ? hop(t, 12, 18) : 0), s: .68, expr: t > ks ? 'grin' : 'surprised', look: [.7, -.8], ...(t > ks ? cheer(t, 12) : { front: [44, -84, 1] }) }) + cop(620, 1235, t, ks, 'LEPAS 5 TAHUN', GREEN, 78, -4);
}
function s6(t, w) {                         // tua: setingkat, tak tunggu lif, cucu di laman
  const ld = w(3), sl = w(5), st = w(7), tp = w(8), lf = w(11), cu = w(12), lm = w(15), mn = w(17);
  let s = rays(t);
  if (t > tp - .05 && t < cu - .05) {
    s += lif(720, 1186, 1.25, String(14 - Math.floor((t - tp) * 5))) + silang(720, 900, pop(t, lf, .22), 1.3);
    s += datuk({ x: 220, y: 1366, s: .78, expr: 'tired', look: [.8, -.6] }) + nenek({ x: 430, y: 1372, s: .7, expr: 'tired', look: [.8, -.6] });
    return s + cop(540, 480, t, w(10), 'TUNGGU LIF?', DARAH, 92, -4);
  }
  s += house(t > cu ? 780 : 600, 1186, t > cu ? .84 : 1.04);
  if (t < tp) {
    s += datuk({ x: 180, y: 1366, s: .76, expr: 'grin', look: [.6, -.5], front: [112, -84 + Math.sin(t * 9) * 12, -1] }) + nenek({ x: 920, y: 1366, s: .7, flip: true, expr: 'grin', look: [.6, -.5] });
    return s + tutup(cop(540, 490, t, sl, 'LAGI SELESA!', GREEN, 94, -4), t > w(6) - .06) + cop(540, 490, t, st, 'RUMAH SETINGKAT', BIRU, 82, 3);
  }
  const bx = 540 + Math.sin(t * 3.2) * 130;
  s += confetti(t, mn, 40, 540, 760) + palm(80, 1186, 390, '#8A5A3B', '#4F9A57', Math.sin(t * 1.6) * 12);
  s += datuk({ x: 170, y: 1340, s: .7, expr: 'grin', look: [.8, -.1], ...(t > mn ? cheer(t, 11) : {}) });
  s += ali({ x: 400, y: 1380 + hop(t, 11, 34), s: .4 * pop(t, cu, .24), expr: 'grin', look: [.8, 0], ...cheer(t, 13) }) + mira({ x: 690, y: 1380 + hop(t + .2, 11, 34), s: .4 * pop(t, cu + .15, .24), flip: true, expr: 'grin', look: [.8, 0], ...cheer(t + .1, 13) }) + bola(bx, 1335 - Math.abs(Math.sin(t * 6.4)) * 130);
  return s + tutup(cop(540, 490, t, cu, 'CUCU DATANG!', JINGGA, 92, -4), t > lm - .06) + cop(540, 490, t, lm, 'ADA LAMAN!', GREEN, 100, 3);
}
function s7(t, w) {                         // loan habis: tak bayar sewa, jual, wariskan
  const hb = w(2), sw = w(6), jl = w(10), an = w(14), bo = w(16);
  let s = rays(t) + confetti(t, bo, 44, 540, 760) + house(570, 1186, .8);
  s += baris(540, 440, pop(t, hb, .22), 'LOAN HABIS', true, GREEN) + baris(540, 575, pop(t, sw, .22), 'TAK PAYAH SEWA', true, GREEN) + baris(540, 710, pop(t, jl, .22), 'BOLEH JUAL', true, GREEN);
  s += datuk({ x: 170, y: 1366 + (t > bo ? hop(t, 12, 16) : 0), s: .66, expr: 'grin', look: [.6, -.7], ...(t > bo ? cheer(t, 12) : { front: [120, -60 + Math.sin(t * 9) * 12, -1] }) });
  if (t > w(11) - .05) s += ali({ x: 890, y: 1366 + (t > bo ? hop(t + .1, 12, 16) : 0), s: .66 * pop(t, w(11), .24), flip: true, expr: 'grin', look: [.6, -.6], ...(t > bo ? cheer(t + .1, 12) : {}) }) + keySvg(lerp(300, 740, easeIO(seg(t, w(12), an + .1))), 1190 - Math.sin(Math.PI * seg(t, w(12), an + .1)) * 110, 1.0 * pop(t, w(11), .2), -12);
  return s + cop(540, 1262, t, bo, 'WARISKAN PUN BOLEH', BIRU, 66, -3);
}
function s8(t, w) {                         // amaran: bahagian pulau sebaliknya
  const ig = w(1), pu = w(4), ap = w(7), nk = w(10), un = w(11), dj = w(14);
  let s = rays(t);
  if (t < w(2) - .05) return s + amaran(540, 720, pop(t, .02, .22) * (1.15 + .1 * punch(t, ig)), Math.sin(t * 18) * 3) + aiman({ x: 200, y: 1366, s: .66, expr: 'surprised', look: [.6, -.8], ...pening }) + mira({ x: 880, y: 1366, s: .66, flip: true, expr: 'surprised', look: [.6, -.8] });
  if (t < un - .05) {
    // skala sama dengan babak 3: 1.9 piksel = 1 mata
    const bar = (x, t0, t1, v, col, nama, sz, ikon) => { if (t < t0 - .1) return ''; const h = Math.max(4, 1.9 * v * easeOut(seg(t, t0, t1))); return `<rect x="${x - 120}" y="${f(1180 - h)}" width="240" height="${f(h)}" fill="${col}" stroke="${INK}" stroke-width="12"/>` + T(x, 1180 - h - 30, String(Math.round(h / 1.9)), 130, col, garisLuar) + label(x, 1255, pop(t, t0 - .1, .2), nama, col, sz) + ikon; };
    s += bar(290, pu, w(6), 155, GREEN, 'TERES', 58, house(290, 1174, .4)) + bar(790, ap, nk, 233, BIRU, 'APARTMENT', 46, blok(790, 1174, .36, 5)) + burst(790, 740, t, nk, YEL, 200, 18);
    return s + label(540, 420, pop(t, w(3), .22), 'BAHAGIAN PULAU', UNGU, 54) + aiman({ x: 530, y: 1376, s: .5, expr: 'surprised', look: [t > ap ? .8 : -.8, -.9], ...(t > nk ? pening : {}) });
  }
  s += amaran(540, 780, pop(t, un, .22) * 1.05, Math.sin(t * 10) * 2);
  return s + aiman({ x: 190, y: 1366, s: .68, expr: 'tired', look: [.6, -.6] }) + mira({ x: 890, y: 1366, s: .68, flip: true, expr: 'surprised', look: [.6, -.6] }) + cop(540, 480, t, dj, 'TAK DIJAMIN!', DARAH, 96, -4);
}
function s9(t, w) {                         // komen + follow
  const c = w(8), fo = w(12) + .15, on = t > fo;
  let s = rays(t) + confetti(t, fo, 60, 540, 960);
  const pil = [['BUTTERWORTH', w(3), BIRU], ['BUKIT MERTAJAM', w(4), GREEN], ['JURU', w(7), UNGU]];
  if (t < w(10) - .05) s += pil.map(([n, t0, col], i) => label(540, 440 + i * 125, pop(t, t0, .22) * (1 + .12 * punch(t, t0)), `${'ABC'[i]}. ${n}`, col, 60) + burst(540, 440 + i * 125, t, t0, YEL, 330, 16)).join('');
  if (t > c - .05 && t < w(10) - .05) s += G(540, 860 + Math.abs(Math.sin(t * 7)) * 30, pop(t, c, .24), `<path d="M-46,-90 H46 V6 H94 L0,94 L-94,6 H-46 Z" fill="${MERAH}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`);
  if (t > w(10) - .05) s += G(540, 640, 1.35 * pop(t, w(10), .24) * (1 + .2 * punch(t, fo, 1, 7) + (on ? 0 : .04 * Math.sin(t * 13))), `<rect x="-235" y="-62" width="470" height="124" rx="62" fill="${on ? GREEN : MERAH}" stroke="${INK}" stroke-width="10"/>${T(0, 26, on ? '✓ FOLLOWING' : '+ FOLLOW', on ? 58 : 76, '#fff')}`) + burst(540, 640, t, fo, YEL, 370, 20);
  s += [aiman, mira, datuk, nenek].map((fn, i) => { const x = 180 + i * 240; return fn({ x, y: 1365 + hop(t + i * .11, 10, on ? 30 : 16), s: .6, expr: 'grin', look: [(540 - x) / 500, -.6], ...(on ? cheer(t + i * .1, 13) : { front: [112, -84 + Math.sin(t * 13 + i) * 18, -1] }) }); }).join('');
  const tpk = seg(t, fo - .35, fo), hv = 1 - seg(t, fo + .25, fo + .45);
  if (tpk > 0 && hv > 0) s += `<g transform="translate(${f(lerp(790, 650, easeOut(tpk)))},${f(lerp(940, 690, easeOut(tpk)))}) rotate(-18)" opacity="${f(hv * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
  return s;
}

/* ---------- kad atas: [indeks perkataan, html] ---------- */
// Saiz huruf dikira supaya kad tidak menyentuh logo di kanan atas.
const two = (a, b, col) => `<div style="font-size:${Math.min(56, Math.floor(860 / a.length))}px">${a}</div><div style="font-size:${Math.min(98, Math.floor(860 / b.length))}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('GAJI RM6K, PENANG', 'BELI APA?', BIRU)], [14, () => two('JAWAPAN AKU', 'LANDED!', GREEN)]],
  [[-1, () => two('HARGA TERES', 'PENANG MAHAL', DARAH)], [15, () => two('CARI DI', 'TANAH BESAR', GREEN)]],
  [[-1, () => two('SEBERANG PERAI', 'LANDED MENANG', GREEN)]],
  [[-1, () => two('CONTOH KIRAAN', 'BELI & SIMPAN', BIRU)], [7, () => two('SIMPAN', '20 TAHUN', GREEN)]],
  [[-1, () => two('BILA JUAL', 'DAPAT BERAPA?', GREEN)], [12, () => two('CUKAI PULA', 'BERAPA?', DARAH)]],
  [[-1, () => two('BILA DAH TUA', 'LANDED SELESA', GREEN)], [8, () => two('APARTMENT', 'KENA TUNGGU LIF', DARAH)], [12, () => two('CUCU DATANG', 'ADA LAMAN', GREEN)]],
  [[-1, () => two('HARI TUA', 'TENANG!', GREEN)]],
  [[-1, () => two('TAPI', 'INGAT!', DARAH)], [2, () => two('DI PULAU', 'LAIN CERITA', UNGU)], [11, () => two('UNTUNG PUN', 'TAK DIJAMIN', DARAH)]],
  [[-1, () => two('GILIRAN KAU', 'PILIH MANA?', BIRU)], [10, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, 'Gaji <b>RM6,000</b>'], [3, 'duduk <b>PENANG!</b>'], [5, 'Nak <b>untung</b>'], [7, 'bila <b>jual</b>'], [9, 'nak <b>selesa</b>'], [11, 'bila dah <b>tua?</b>'], [14, 'Aku pilih'], [16, '<b>LANDED!</b>']],
  [[0, 'Purata teres'], [2, '<b>Penang</b>'], [3, '<b>RM560,000</b>'], [8, 'Bajet kau'], [10, '<b>RM390,000</b>'], [15, 'Jadi cari di'], [18, '<b>SEBERANG PERAI!</b>']],
  [[0, 'Kat situ'], [2, '<b>LANDED MENANG!</b>'], [4, 'Indeks harga'], [6, '<b>teres</b>'], [7, '<b>267</b>'], [12, '<b>Apartment</b>'], [13, '<b>176</b> je!']],
  [[0, 'Contoh, beli'], [2, '<b>RM350,000</b>'], [7, '<b>20 tahun</b> nanti'], [11, 'boleh jadi'], [13, '<b>RM570,000!</b>']],
  [[0, 'Bila <b>jual</b>'], [2, 'tolak <b>baki loan</b>'], [5, 'tinggal dalam'], [7, '<b>RM360,000!</b>'], [12, '<b>Cukai</b> untung'], [14, 'rumah?'], [15, '<b>KOSONG!</b>']],
  [[0, 'Bila dah <b>tua</b>'], [3, '<b>landed</b>'], [4, 'lagi <b>selesa!</b>'], [6, 'Rumah <b>setingkat</b>'], [8, 'tak payah'], [10, 'tunggu <b>LIF</b>'], [12, '<b>Cucu</b> datang'], [14, 'ada <b>laman</b>'], [16, 'nak main!']],
  [[0, 'Loan dah <b>HABIS</b>'], [3, 'tak payah'], [5, 'fikir <b>sewa</b>'], [7, 'Nak <b>duit pencen?</b>'], [10, '<b>JUAL!</b>'], [11, 'Nak <b>wariskan</b>'], [13, 'pada anak?'], [15, '<b>Pun boleh!</b>']],
  [[0, 'Tapi <b>INGAT!</b>'], [2, 'Kat bahagian'], [4, '<b>PULAU</b>'], [5, 'lain cerita'], [7, '<b>Apartment</b>'], [8, 'lagi laju <b>naik</b>'], [11, 'Untung pun'], [13, '<b>TAK DIJAMIN!</b>']],
  [[0, 'Kau pilih <b>mana?</b>'], [3, '<b>Butterworth</b>'], [4, '<b>Bukit Mertajam</b>'], [6, 'atau <b>Juru?</b>'], [8, '<b>KOMEN SEKARANG!</b>'], [10, 'Jangan lupa'], [12, '<b>FOLLOW TAU!</b>']],
];
const JPPH = 'Indeks harga JPPH, Q1 2026, dipetik oleh Penang Property Talk.<br>Apartment = unit bertingkat tinggi.';
const DISC = ['Pandangan umum, bukan nasihat pelaburan.', 'Purata teres RM562,831: NAPIC, Q2 2026 (data awalan).<br>Bajet: ansuran 30% gaji bersih, 4.3% setahun, 35 tahun.', JPPH,
  'Contoh andaian: harga naik 2.5% setahun selama 20 tahun.<br>Bukan ramalan atau jaminan.', 'Contoh: loan 90%, 4.3% setahun, 35 tahun, dijual selepas 20 tahun.<br>RPGT 0%: warganegara, tahun ke-6 dan seterusnya.', 'Keselesaan bergantung pada keadaan rumah dan kawasan.',
  'Cukai pintu, cukai tanah dan kos baiki rumah masih perlu dibayar.', JPPH, 'Semak harga semasa dan lawat kawasan sebelum beli.'];
const HITS = [[4, 8, 13, 16], [2, 7, 14, 18], [3, 6, 11, 16], [1, 6, 12, 17], [1, 3, 11, 15], [5, 7, 11, 12, 15], [2, 6, 10, 16], [1, 4, 10, 14], [3, 4, 7, 8, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9];
const WORDS = [17, 20, 18, 18, 16, 18, 17, 15, 14];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
