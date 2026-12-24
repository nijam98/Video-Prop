// Penang, gaji 6K: landed untuk jual nanti dan hari tua. w(i) = saat perkataan ke-i dalam babak itu.
// Contoh jual: beli RM350k, naik 2.5% setahun, 20 tahun -> RM573,516; baki loan 90% (4.3%, 35 tahun) RM192,364; kos jual ~RM21k -> ~RM360k.
// Indeks Q1 2026 Seberang Perai: teres 267.1, bertingkat 176.1. Bahagian pulau: teres 155.5, bertingkat 233.2.

/* ---------- babak ---------- */
function s1(t, w) {                         // hook amaran: STOP -> silap area, landed pun kalah (data bahagian pulau: teres 155.5, bertingkat 233.2)
  const jg = w(6), rm6 = w(3), sl = w(10), ld = w(13), kl = w(15), ap = w(16);
  let s = rays(t);
  if (t < sl - .05) {
    s += jambatan(t, 940) + house(860, 1190, .7);
    s += stopS(540, 640, 1.12 * (1 + .16 * punch(t, w(0) + .05)) * (1 + .1 * punch(t, jg)), Math.sin(t * 22) * 5 * (1 - seg(t, .2, .9)));
    s += aiman({ x: lerp(90, 250, easeOut(seg(t, -.1, .45))), y: 1366, s: .74, expr: 'surprised', look: [.6, -.8], ...(t > .25 ? pening : { front: [130, -70, -1] }) });
    return s + tutup(cop(600, 1262, t, rm6 - .25, 'GAJI RM6,000', BIRU, 84, -3), t > jg - .06) + cop(600, 1262, t, jg, 'JANGAN BELI LAGI!', DARAH, 68, 3);
  }
  const q = easeIO(seg(t, ld, ap + .1));
  s += house(270, 1186, lerp(.8, .56, q)) + blok(800, 1186, lerp(.62, .9, q), 6);
  s += label(270, lerp(770, 860, q), pop(t, ld - .1, .2), 'LANDED', GREEN, 54) + label(780, lerp(790, 640, q), pop(t, ld, .2) * (1 + .12 * punch(t, ap)), 'APARTMENT', BIRU, 48);
  s += burst(800, 900, t, ap, YEL, 270, 20);
  s += aiman({ x: 520, y: 1372, s: .58, expr: t > kl ? 'surprised' : 'confident', look: [t > kl ? .8 : -.8, -.7], ...(t > kl ? pening : { front: [44, -84, 1] }) });
  return s + tutup(cop(540, 490, t, sl, 'SILAP PILIH AREA?', DARAH, 78, -3), t > kl - .06) + cop(540, 490, t, kl, 'LANDED PUN KALAH!', DARAH, 76, 3);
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
function s9(t, w) {                         // CTA: save, hantar pada pasangan, komen A/B/C
  const sv = w(0) + .3, ht = w(7), bw = w(11), km = w(16);
  let s = rays(t);
  if (t < ht - .05) {
    const on = t > sv;
    s += ikonSave(540, 700, 1.35 * (1 + .22 * punch(t, sv, 1, 7)), on) + burst(540, 700, t, sv, YEL, 330, 22) + confetti(t, sv, 40, 540, 700);
    s += tutup(label(540, 1010, pop(t, .02, .2), on ? '✓ DAH SAVE' : 'SAVE VIDEO NI', on ? GREEN : INK, 58), false);
    s += aiman({ x: 170, y: 1366, s: .72, expr: 'grin', look: [.7, -.7], ...(on ? cheer(t, 12) : { front: [120, -90, -1] }) }) + mira({ x: 910, y: 1366, s: .72, flip: true, expr: 'grin', look: [.7, -.7], ...(on ? cheer(t + .1, 12) : { front: [120, -90, -1] }) });
    return s + cop(540, 1262, t, w(4), 'SEBELUM TENGOK RUMAH', BIRU, 50, -3);
  }
  if (t < bw - .05) {
    const q = easeIO(seg(t, ht + .1, w(9) + .15)), sampai = t > w(9) + .15;
    s += aiman({ x: 200, y: 1366, s: .92, expr: 'grin', look: [.8, -.4], front: [130, -70, -1] }) + mira({ x: 880, y: 1366 + (sampai ? hop(t, 12, 22) : 0), s: .92, flip: true, expr: sampai ? 'grin' : 'surprised', look: [.8, -.4], ...(sampai ? cheer(t, 12) : {}) });
    s += `<path d="M330,900 Q500,600 690,740" fill="none" stroke="${INK}" stroke-width="9" stroke-dasharray="4 30" stroke-linecap="round" opacity=".45"/>`;
    s += sampai ? G(600, 700, pop(t, w(9) + .15, .22), `<path d="M0,96 C-150,0 -110,-112 -40,-104 Q-10,-100 0,-66 Q10,-100 40,-104 C110,-112 150,0 0,96 Z" fill="${MERAH}" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/>`, Math.sin(t * 8) * 5) + burst(600, 700, t, w(9) + .15, YEL, 210, 18) : ikonHantar(lerp(330, 640, q), lerp(880, 720, q) - Math.sin(Math.PI * q) * 190, 1.1, -6 + q * 16);
    return s + cop(540, 480, t, ht, 'HANTAR PASANGAN KAU', JINGGA, 62, -3);
  }
  const pil = [['BUTTERWORTH', w(11), BIRU], ['BUKIT MERTAJAM', w(12), GREEN], ['JURU', w(15), UNGU]];
  s += pil.map(([n, t0, col], i) => label(540, 440 + i * 128, pop(t, t0, .22) * (1 + .12 * punch(t, t0)) * (t > km ? 1 + .04 * Math.sin(t * 11 - i * 1.4) : 1), `${'ABC'[i]}. ${n}`, col, 62) + burst(540, 440 + i * 128, t, t0, YEL, 330, 16)).join('');
  if (t > km - .05) {
    const taip = 'A, B atau C?', n = Math.floor(clamp((t - km) / .5) * taip.length);
    s += G(540, 885, pop(t, km, .24), kotak(760, 130, '#fff', INK, 65, 12) + `<circle cx="-306" r="38" fill="#BFE6FF" stroke="${INK}" stroke-width="7"/><g transform="translate(-306,24) scale(.115)">${house(0, 0, 1)}</g><text x="-244" y="19" font-size="54" font-weight="700" fill="${INK}" font-family="${FONT}">${taip.slice(0, n)}${Math.floor(t * 4) % 2 ? '|' : ''}</text><circle cx="306" r="42" fill="${MERAH}" stroke="${INK}" stroke-width="7"/><path d="M306,20 V-18 M290,-3 L306,-20 L322,-3" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`) + burst(540, 885, t, km, YEL, 400, 18);
  }
  return s + [aiman, mira, datuk, nenek].map((fn, i) => { const x = 180 + i * 240, on = t > km; return fn({ x, y: 1365 + hop(t + i * .11, 10, on ? 30 : 16), s: .58, expr: 'grin', look: [(540 - x) / 500, -.6], ...(on ? cheer(t + i * .1, 13) : { front: [112, -84 + Math.sin(t * 13 + i) * 18, -1] }) }); }).join('');
}

/* ---------- kad atas: [indeks perkataan, html] ---------- */
// Saiz huruf dikira supaya kad tidak menyentuh logo di kanan atas.
const two = (a, b, col) => `<div style="font-size:${Math.min(56, Math.floor(860 / a.length))}px">${a}</div><div style="font-size:${Math.min(98, Math.floor(860 / b.length))}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('GAJI RM6K, PENANG', 'JANGAN BELI LAGI', DARAH)], [10, () => two('TENGOK DULU', 'AREA MANA?', BIRU)]],
  [[-1, () => two('HARGA TERES', 'PENANG MAHAL', DARAH)], [15, () => two('CARI DI', 'TANAH BESAR', GREEN)]],
  [[-1, () => two('SEBERANG PERAI', 'LANDED MENANG', GREEN)]],
  [[-1, () => two('CONTOH KIRAAN', 'BELI & SIMPAN', BIRU)], [7, () => two('SIMPAN', '20 TAHUN', GREEN)]],
  [[-1, () => two('BILA JUAL', 'DAPAT BERAPA?', GREEN)], [12, () => two('CUKAI PULA', 'BERAPA?', DARAH)]],
  [[-1, () => two('BILA DAH TUA', 'LANDED SELESA', GREEN)], [8, () => two('APARTMENT', 'KENA TUNGGU LIF', DARAH)], [12, () => two('CUCU DATANG', 'ADA LAMAN', GREEN)]],
  [[-1, () => two('HARI TUA', 'TENANG!', GREEN)]],
  [[-1, () => two('TAPI', 'INGAT!', DARAH)], [2, () => two('DI PULAU', 'LAIN CERITA', UNGU)], [11, () => two('UNTUNG PUN', 'TAK DIJAMIN', DARAH)]],
  [[-1, () => two('JANGAN HILANG', 'SAVE DULU!', BIRU)], [7, () => two('BELI BERDUA?', 'BINCANG SAMA', JINGGA)], [11, () => two('GILIRAN KAU', 'PILIH MANA?', GREEN)]],
];
const CAPS = [
  [[0, '<b>STOP!</b>'], [1, 'Gaji <b>RM6,000</b>'], [4, 'kat <b>Penang</b>'], [6, '<b>JANGAN</b> beli'], [8, 'rumah lagi!'], [10, '<b>Silap</b> pilih area'], [13, '<b>landed</b> pun'], [15, '<b>KALAH</b> apartment!']],
  [[0, 'Purata teres'], [2, '<b>Penang</b>'], [3, '<b>RM560,000</b>'], [8, 'Bajet kau'], [10, '<b>RM390,000</b>'], [15, 'Jadi cari di'], [18, '<b>SEBERANG PERAI!</b>']],
  [[0, 'Kat situ'], [2, '<b>LANDED MENANG!</b>'], [4, 'Indeks harga'], [6, '<b>teres</b>'], [7, '<b>267</b>'], [12, '<b>Apartment</b>'], [13, '<b>176</b> je!']],
  [[0, 'Contoh, beli'], [2, '<b>RM350,000</b>'], [7, '<b>20 tahun</b> nanti'], [11, 'boleh jadi'], [13, '<b>RM570,000!</b>']],
  [[0, 'Bila <b>jual</b>'], [2, 'tolak <b>baki loan</b>'], [5, 'tinggal dalam'], [7, '<b>RM360,000!</b>'], [12, '<b>Cukai</b> untung'], [14, 'rumah?'], [15, '<b>KOSONG!</b>']],
  [[0, 'Bila dah <b>tua</b>'], [3, '<b>landed</b>'], [4, 'lagi <b>selesa!</b>'], [6, 'Rumah <b>setingkat</b>'], [8, 'tak payah'], [10, 'tunggu <b>LIF</b>'], [12, '<b>Cucu</b> datang'], [14, 'ada <b>laman</b>'], [16, 'nak main!']],
  [[0, 'Loan dah <b>HABIS</b>'], [3, 'tak payah'], [5, 'fikir <b>sewa</b>'], [7, 'Nak <b>duit pencen?</b>'], [10, '<b>JUAL!</b>'], [11, 'Nak <b>wariskan</b>'], [13, 'pada anak?'], [15, '<b>Pun boleh!</b>']],
  [[0, 'Tapi <b>INGAT!</b>'], [2, 'Kat bahagian'], [4, '<b>PULAU</b>'], [5, 'lain cerita'], [7, '<b>Apartment</b>'], [8, 'lagi laju <b>naik</b>'], [11, 'Untung pun'], [13, '<b>TAK DIJAMIN!</b>']],
  [[0, '<b>SAVE</b> video ni'], [3, 'sebelum pergi'], [5, 'tengok <b>rumah!</b>'], [7, '<b>HANTAR</b> pada'], [9, '<b>pasangan</b> kau'], [11, '<b>Butterworth</b>'], [12, '<b>Bukit Mertajam</b>'], [14, 'atau <b>Juru?</b>'], [16, '<b>KOMEN</b> pilihan kau!']],
];
const JPPH = 'Indeks harga JPPH, Q1 2026, dipetik oleh Penang Property Talk.<br>Apartment = unit bertingkat tinggi.';
const DISC = ['Bahagian pulau: indeks harga teres 155, unit bertingkat 233.<br>JPPH, Q1 2026, dipetik oleh Penang Property Talk.', 'Purata teres RM562,831: NAPIC, Q2 2026 (data awalan).<br>Bajet: ansuran 30% gaji bersih, 4.3% setahun, 35 tahun.', JPPH,
  'Contoh andaian: harga naik 2.5% setahun selama 20 tahun.<br>Bukan ramalan atau jaminan.', 'Contoh: loan 90%, 4.3% setahun, 35 tahun, dijual selepas 20 tahun.<br>RPGT 0%: warganegara, tahun ke-6 dan seterusnya.', 'Keselesaan bergantung pada keadaan rumah dan kawasan.',
  'Cukai pintu, cukai tanah dan kos baiki rumah masih perlu dibayar.', JPPH, 'Semak harga semasa dan lawat kawasan sebelum beli.'];
const HITS = [[0, 3, 6, 10, 15], [2, 7, 14, 18], [3, 6, 11, 16], [1, 6, 12, 17], [1, 3, 11, 15], [5, 7, 11, 12, 15], [2, 6, 10, 16], [1, 4, 10, 14], [0, 4, 7, 11, 12, 15, 16]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9];
const WORDS = [17, 20, 18, 18, 16, 18, 17, 15, 19];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
