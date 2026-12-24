// SJKP untuk peniaga khemah dan pasar malam. w(i) = saat perkataan ke-i dalam babak itu.
// Fakta (disemak 24 Dis 2026): Ucapan Belanjawan 2027 perenggan 55 dan ms. 119-120; sjkp.com.my (kelayakan, dokumen, soalan lazim).

/* ---------- alat video 15 ---------- */
const pakTeh = o => man({ shirt: '#3FA7A0', pants: '#3B4252', hat: 'songkok', misai: '#6B5F55', ...o }).svg;   // peniaga
const pegawai = o => man({ shirt: '#2F3A52', pants: '#2F3A52', tie: RED, ...o }).svg;                          // pegawai bank / pekerja tetap
function bumbung(w, y, h) {                 // bumbung khemah berjalur
  let g = ''; const n = 8, a = w / n;
  for (let i = 0; i < n; i++) { const c = i % 2 ? '#fff' : MERAH, x = -w / 2 + i * a, k = .8;
    g += `<path d="M${f(x * k)},${y} H${f((x + a) * k)} L${f(x + a)},${y + h} a${f(a / 2)},${f(a / 2)} 0 0 1 ${f(-a)},0 Z" fill="${c}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`; }
  return g;
}
const sate = (x, y) => `<path d="M${x},${y} V${y - 92}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` + [0, 1, 2].map(i => `<ellipse cx="${x}" cy="${y - 34 - i * 24}" rx="17" ry="13" fill="${i % 2 ? '#B5622E' : '#D07A3C'}" stroke="${INK}" stroke-width="5"/>`).join('');
const air = (x, y, c) => `<path d="M${x + 6},${y - 74} L${x + 20},${y - 122}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M${x - 32},${y - 78} L${x - 23},${y} H${x + 23} L${x + 32},${y - 78} Z" fill="${c}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M${x - 38},${y - 80} H${x + 38}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`;
// Gerai: penjual (svg) dilukis di antara tiang dan meja; (x, y) = tengah tapak
function gerai(t, x, y, s, penjual, nama = 'SEDAP!') {
  const ay = Math.sin(t * 2.2) * 1.1;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${s})">${[-290, 290].map(k => `<path d="M${k},0 V-640" stroke="${INK}" stroke-width="26"/><path d="M${k},0 V-640" stroke="#C9C1B4" stroke-width="12"/>`).join('')}${penjual}
   ${sate(-240, -212)}${sate(-196, -212)}${sate(-152, -212)}${air(176, -208, '#7ED3C4')}${air(250, -208, '#F7A9B8')}
   <rect x="-300" y="-176" width="600" height="180" fill="#B57B4B" stroke="${INK}" stroke-width="11"/><rect x="-330" y="-212" width="660" height="42" rx="10" fill="#E8C88C" stroke="${INK}" stroke-width="11"/>${T(0, -62, nama, 92, YEL, `stroke="${INK}" stroke-width="16" paint-order="stroke" stroke-linejoin="round"`)}
   <g transform="rotate(${f(ay)} 0 -700)">${bumbung(740, -760, 130)}</g></g>`;
}
const perisai = (x, y, p, rot = 0) => G(x, y, p, `<path d="M0,-200 C60,-155 120,-142 172,-142 C172,30 128,140 0,212 C-128,140 -172,30 -172,-142 C-120,-142 -60,-155 0,-200 Z" fill="${GREEN}" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/><path d="M0,-168 C52,-130 100,-118 142,-116 C140,20 104,116 0,176 C-104,116 -140,20 -142,-116 C-100,-118 -52,-130 0,-168 Z" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>${T(0, -6, 'SJKP', 104, '#fff')}${T(0, 56, 'JAMIN', 58, YEL)}`, rot);
const slip = (x, y, p, rot = 0) => G(x, y, p, kotak(400, 300, '#fff', INK, 26, 12) + `<path d="M-200,-60 V-124 q0,-26 26,-26 H174 q26,0 26,26 V-60 Z" fill="${BIRU}" stroke="${INK}" stroke-width="12"/>${T(0, -84, 'SLIP GAJI', 56, '#fff')}${T(0, 66, 'RM ? ? ?', 88, INK)}`, rot);
const dok = (x, y, p, tajuk, col, isi, rot) => G(x, y, p, `<rect x="-138" y="-178" width="290" height="372" rx="20" fill="#000" opacity=".15"/>` + kotak(290, 372, '#fff', INK, 20, 11) + `<path d="M-145,-96 V-166 q0,-20 20,-20 H125 q20,0 20,20 V-96 Z" fill="${col}" stroke="${INK}" stroke-width="11"/>${T(0, -122, tajuk, 56, '#fff')}<path d="M-100,-52 H100 M-100,-16 H100 M-100,20 H30" stroke="#C9C1B4" stroke-width="11" stroke-linecap="round"/>${isi}`, rot);
const syiling = (x, y, s = 1) => `<g transform="translate(${f(x)},${f(y)}) scale(${s})"><circle r="44" fill="${YEL}" stroke="${INK}" stroke-width="9"/>${T(0, 15, 'RM', 40, INK)}</g>`;

/* ---------- babak ---------- */
function s1(t, w0) {                         // hook: khemah + pasar malam -> rumah guna SJKP
  const w = k => w0(k + 1);               // perkataan 0 = 'Yang'
  const pm = w(3), an = w(4), ly = w(6), ru = w(8), sj = w(10), bk = w(11), tt = w(15);
  const q = easeIO(seg(t, an - .1, an + .35)), menang = t > ru;
  let s = rays(t);
  if (t > ru - .05) s += house(800, 1186, .92 * pop(t, ru, .24) * (1 + .08 * punch(t, sj))) + confetti(t, ru, 50, 760, 800);
  const pj = aiman({ x: -95, y: 0, s: .78, expr: t < an ? 'confident' : 'grin', look: [.6, -.5], legs: false, ...(menang && t < bk ? cheer(t, 13) : { front: [112, -84 + Math.sin(t * 9) * 12, -1] }) }) +
    siti({ x: 110, y: 0, s: .74, flip: true, expr: 'grin', look: [.6, -.5], ...(menang && t < bk ? cheer(t + .1, 13) : { front: [90, 40, -1] }) });
  s += gerai(t, lerp(540, 318, q), 1372, lerp(.98, .7, q), pj);
  if (t < an - .05) s += cop(540, 400, t + 1, .1, 'BERNIAGA KHEMAH?', BIRU, 74, -2) + (t > w(2) - .05 ? cop(540, 548, t, w(2), 'PASAR MALAM?', DARAH, 84, 2) : '');
  else {
    s += tutup(cop(540, 460, t, ly - .3, 'ANDA PUN LAYAK!', GREEN, 80, -3), t > sj - .05);
    if (t > sj - .05) s += cop(540, 480, t, sj, 'GUNA SJKP!', GREEN, 118, -4);
  }
  if (t > bk - .05) s += pegawai({ x: lerp(1230, 900, easeOut(seg(t, bk, bk + .4))), y: 1366 + hop(t, 11, 12), s: .68, flip: true, expr: 'grin', look: [.8, -.4], front: [112, -84 + Math.sin(t * 9) * 12, -1] }) + label(835, 710, pop(t, w(14), .2) * (1 + .1 * punch(t, tt)), 'KERJA TETAP', BIRU, 44) + label(318, 770, pop(t, w(14), .2), 'BERNIAGA', JINGGA, 46);
  return s;
}
function s2(t, w) {                         // masalah: bank minta slip gaji
  const bk = w(2), sg = w(4), kt = w(6), mn = w(8), hb = w(10);
  let s = rays(t) + `<g transform="translate(790,1186) scale(.95)">${bank}</g>`;
  s += pegawai({ x: 800, y: 1366, s: .72, flip: true, expr: t > mn ? 'surprised' : 'confident', look: [.8, -.2], front: t > sg && t < kt ? [120, -30 + Math.sin(t * 12) * 12, -1] : [60, 110, -1] });
  s += `<rect x="600" y="1240" width="420" height="140" fill="${BIRU}" stroke="${INK}" stroke-width="11"/><rect x="575" y="1206" width="470" height="40" rx="10" fill="#E8C88C" stroke="${INK}" stroke-width="11"/>${T(810, 1338, 'KAUNTER', 64, '#fff')}`;
  s += pakTeh({ x: 260, y: 1366, s: .78, expr: t > mn ? 'tired' : t > sg ? 'surprised' : 'smile', look: [.8, -.3], ...(t > mn ? { front: [110, 40, 1], back: [-110, 40, -1] } : t > sg ? pening : {}) });
  if (t > bk - .05) s += slip(t > mn - .1 ? 540 : 620, 520, pop(t, sg - .15, .24) * (1 + .08 * punch(t, w(5))), -4 + Math.sin(t * 4) * 1.5 + 14 * punch(t, hb, 1, 5) * Math.sin(t * 50)) + silang(t > mn - .1 ? 540 : 620, 520, pop(t, hb, .2), 1.35) + burst(540, 520, t, hb, YEL, 260, 18);
  if (t > sg - .05 && t < mn - .1) s += bual(490, 800, pop(t, sg, .22), ['Slip gaji?'], 700, 985, INK, 58);
  if (t > mn - .1) s += bual(300, 755, pop(t, mn, .22), ['MANA ADA!'], 270, 868, DARAH, 66);
  return s;
}
function s3(t, w) {                         // kerajaan jamin loan dengan bank
  const sj = w(3), kj = w(4), jm = w(5), bk = w(9), ks = w(10), pd = w(12), bo = w(15), mo = w(16);
  let s = rays(t);
  if (t < ks - .05) {
    s += `<g transform="translate(838,1186) scale(.74)">${bank}</g>` + label(830, 800, pop(t, bk, .2), 'BANK YAKIN', GREEN, 44);
    s += perisai(lerp(540, 455, easeIO(seg(t, kj, jm))), 770, 1.15 * pop(t, sj, .24) * (1 + .1 * punch(t, jm)), Math.sin(t * 4) * 2) + burst(520, 800, t, sj, YEL, 300, 20) + burst(455, 770, t, jm, '#fff', 300, 18);
    if (t > kj - .05) s += label(520, 460, pop(t, kj, .2), 'KERAJAAN JAMIN LOAN', BIRU, 54);
    return s + pakTeh({ x: 190, y: 1366 + (t > jm ? hop(t, 12, 16) : 0), s: .76, expr: t > sj ? 'grin' : 'smile', look: [.8, -.6], ...(t > bk ? cheer(t, 12) : { front: [120, -60, -1] }) });
  }
  s += house(540, 1186, .8) + confetti(t, mo, 50, 540, 800) + baris(540, 430, pop(t, ks, .22), 'KERJA SENDIRI', true, INK) + baris(540, 575, pop(t, pd, .22), 'GAJI TAK TETAP', true, INK);
  const g = t > bo ? { ...cheer(t, 13) } : { front: [120, -110, -1] };
  s += pakTeh({ x: 190, y: 1366 + (t > bo ? hop(t, 12, 20) : 0), s: .74, expr: 'grin', look: [.6, -.7], ...g }) + siti({ x: 890, y: 1366 + (t > bo ? hop(t + .1, 12, 20) : 0), s: .72, flip: true, expr: 'grin', look: [.6, -.7], ...g });
  return s + cop(540, 1262, t, bo, 'BOLEH MOHON!', GREEN, 88, -4);
}
function s4(t, w) {                         // Belanjawan 2027: RM20 bilion, 80,000 pembeli
  const bj = w(2), th = w(7), jm = w(8), bl = w(11), lp = w(14), rb = w(16), pb = w(19);
  let s = rays(t);
  if (t > bj - .05 && t < jm - .05) s += cop(540, 620, t, bj, 'BELANJAWAN', BIRU, 104, -3) + (t > w(3) - .05 ? cop(540, 810, t, w(5) - .1, '2027', DARAH, 150, 3) : '');
  if (t > jm - .05) s += G(540, 500, pop(t, jm, .24) * (1 + .08 * punch(t, bl)), kotak(860, 270, YEL, INK, 34, 14) + T(0, -50, 'JAMINAN KERAJAAN', 62, INK) + T(0, 84, `RM${Math.round(20 * easeOut(seg(t, w(9), bl)))} BILION`, 134, DARAH), -1.5) + burst(540, 500, t, bl, YEL, 440, 22);
  if (t > lp - .05) {
    for (let i = 0; i < 12; i++) s += G(130 + (i % 6) * 164, 1010 + Math.floor(i / 6) * 165, pop(t, lp + i * .05, .22), house(0, 0, .32, ['#E07A5F', '#4C8FD6', '#7CC56B'][i % 3]));
    s += label(540, 725, pop(t, lp, .2) * (1 + .08 * punch(t, rb)), `${Math.round(80 * easeOut(seg(t, lp, rb + .2)))},000 PEMBELI RUMAH PERTAMA`, GREEN, 46) + confetti(t, pb, 46, 540, 800);
  }
  const g = t > pb ? cheer(t, 12) : { front: [120, -110 + Math.sin(t * 8) * 12, -1] };
  if (t < lp - .05) return s + aiman({ x: 220, y: 1366, s: .72, expr: t > bl ? 'surprised' : 'grin', look: [.6, -.8], ...g }) + mira({ x: 860, y: 1366, s: .72, flip: true, expr: 'grin', look: [.6, -.8], ...g });
  return s + aiman({ x: 200, y: 1384, s: .4, expr: 'grin', look: [.3, -.8], ...cheer(t, 12) }) + mira({ x: 540, y: 1384, s: .4, expr: 'grin', look: [0, -.8], ...cheer(t + .1, 12) }) + pakTeh({ x: 880, y: 1384, s: .4, flip: true, expr: 'grin', look: [.3, -.8], ...cheer(t + .2, 12) });
}
function s5(t, w) {                         // had RM500k, 35 tahun
  const lm = w(3), rb = w(5), tp = w(6), tg = w(8), th = w(11), q = easeIO(seg(t, lm, rb));
  let s = rays(t) + house(700, 1186, lerp(.62, .98, q) * (1 + .05 * punch(t, rb))) + confetti(t, rb, 44, 600, 640);
  s += G(540, 490, pop(t, .02, .24) * (1 + .06 * punch(t, rb)), kotak(860, 270, YEL, INK, 34, 14) + T(0, -50, 'LOAN SEHINGGA', 62, INK) + T(0, 84, rm(500000 * easeOut(seg(t, lm, rb))), 134, DARAH), -1.5) + burst(540, 490, t, rb, YEL, 440, 22);
  s += aiman({ x: 215, y: 1366 + (t > rb ? hop(t, 12, 18) : 0), s: .8, expr: t > lm ? 'grin' : 'surprised', look: [.7, -.7], ...(t > rb ? cheer(t, 12) : { front: [120, -90, -1] }) });
  if (t > tp - .05) { const v = 35 * easeOut(seg(t, tg - .2, th)); s += G(540, 1262, pop(t, tp, .24) * (1 + .08 * punch(t, th)), kotak(840, 150, '#fff', INK, 40, 14) + `<rect x="-396" y="-51" width="${f(Math.max(40, 792 * v / 35))}" height="102" rx="24" fill="#2EB872"/>` + T(0, 26, `TEMPOH ${Math.round(v)} TAHUN`, 72, INK, `stroke="#fff" stroke-width="14" paint-order="stroke" stroke-linejoin="round"`)); }
  return s;
}
function s6(t, w) {                         // syarat asas
  const wg = w(2), um = w(3), rp = w(8), dd = w(11), rk = w(14), ck = w(16);
  let s = rays(t) + house(540, 1186, .56 * (1 + .08 * punch(t, rp))) + confetti(t, ck, 40, 540, 760);
  s += [['WARGANEGARA', wg], ['UMUR 18 KE ATAS', um], ['RUMAH PERTAMA', rp], ['REKOD KREDIT OK', rk]].map(([n, t0], i) => baris(540, 428 + i * 132, pop(t, t0, .22) * (1 + .05 * punch(t, t0)), n, true, INK)).join('');
  if (t > dd - .05) s += keySvg(540, 1290 + Math.sin(t * 6) * 8, 1.1 * pop(t, dd, .2), -10);
  const g = t > ck ? cheer(t, 12) : { front: [104, -150 + Math.sin(t * 7) * 10, -1] };
  return s + pakTeh({ x: 185, y: 1366 + (t > ck ? hop(t, 12, 16) : 0), s: .62, expr: 'grin', look: [.4, -.9], ...g }) + siti({ x: 895, y: 1366 + (t > ck ? hop(t + .1, 12, 16) : 0), s: .6, flip: true, expr: 'grin', look: [.4, -.9], ...g });
}
function s7(t, w) {                         // dokumen ganti slip gaji
  const sd = w(4), pb = w(5), ln = w(9), sr = w(12), pg = w(13), pd = w(14);
  let s = rays(t);
  if (t < sd - .05) s += slip(540, 600, 1.15 * pop(t, .02, .22), -3) + silang(540, 600, pop(t, w(2), .2), 1.45) + burst(540, 600, t, w(2), YEL, 280, 18);
  const ay = k => Math.sin(t * 3 + k) * 8;
  s += dok(205, 620 + ay(0), 0.93 * pop(t, pb, .24), 'BANK', BIRU, [50, 80, 62, 100].map((h, i) => `<rect x="${-96 + i * 52}" y="${160 - h}" width="38" height="${h}" fill="#2EB872" stroke="${INK}" stroke-width="6"/>`).join(''), -4) + label(205, 850, pop(t, w(7), .2), '6 BULAN', BIRU, 46);
  s += dok(540, 620 + ay(1.5), 0.93 * pop(t, ln, .24), 'LESEN', DARAH, `<g transform="translate(0,150) scale(.24)">${bumbung(740, -330, 130)}<rect x="-300" y="-150" width="600" height="150" fill="#B57B4B" stroke="${INK}" stroke-width="22"/></g>`, 0) + label(540, 850, pop(t, w(10), .2), 'JIKA ADA', DARAH, 46);
  s += dok(875, 620 + ay(3), 0.93 * pop(t, sr, .24), 'SURAT', GREEN, `<path d="M-92,120 q18,-44 34,0 q12,22 28,-14 q16,-18 32,10" stroke="${BLUE}" stroke-width="9" fill="none" stroke-linecap="round"/>` + (t > pg ? G(66, 112, 1 + 1.4 * (1 - easeOut(clamp((t - pg) / .16))), `<circle r="54" fill="#fff" stroke="${DARAH}" stroke-width="11"/>${T(0, 16, 'SAH', 46, DARAH)}`, -14) : ''), 4) + label(872, 850, pop(t, pd, .2), 'PENDAPATAN', GREEN, 38);
  s += burst(195, 620, t, pb, YEL, 200, 14) + burst(540, 620, t, ln, YEL, 200, 14) + burst(885, 620, t, sr, YEL, 200, 14);
  const siap = t > pg;
  return s + pakTeh({ x: 370, y: 1366 + (siap ? hop(t, 12, 16) : 0), s: .68, expr: t < sd ? 'tired' : 'grin', look: [.3, -.9], ...(t < sd ? pening : siap ? cheer(t, 12) : { front: [96, -150, -1] }) }) + siti({ x: 720, y: 1366 + (siap ? hop(t + .1, 12, 16) : 0), s: .66, flip: true, expr: t < sd ? 'surprised' : 'grin', look: [.3, -.9], ...(siap ? cheer(t + .1, 12) : t < sd ? {} : { front: [96, -150, -1] }) });
}
function s8(t, w) {                         // bank nilai kemampuan; simpan duit niaga dalam bank
  const ig = w(1), bn = w(2), km = w(5), jd = w(7), dt = w(10), ms = w(12), bk = w(14);
  let s = rays(t);
  if (t < bn - .05) return s + amaran(540, 720, pop(t, .02, .22) * (1.15 + .1 * punch(t, ig)), Math.sin(t * 18) * 3) + pakTeh({ x: 200, y: 1366, s: .66, expr: 'surprised', look: [.6, -.8], ...pening }) + siti({ x: 880, y: 1366, s: .66, flip: true, expr: 'surprised', look: [.6, -.8] });
  if (t < jd - .05) {
    s += `<g transform="translate(800,1186) scale(.9)">${bank}</g>` + G(400, 640, pop(t, bn, .24) * (1 + .06 * punch(t, km)), kotak(640, 330, '#fff', INK, 34, 13) + T(0, -76, 'SEMUA ANSURAN', 60, INK) + T(0, 16, 'MAKSIMUM', 60, INK) + T(0, 126, '65% PENDAPATAN', 74, DARAH), -2) + burst(400, 640, t, km, YEL, 360, 18);
    return s + pegawai({ x: 800, y: 1366, s: .72, flip: true, expr: 'confident', look: [.8, -.6], front: [112, -90, -1] }) + kanta(640, 940, .9, Math.sin(t * 5) * 8) + pakTeh({ x: 250, y: 1366, s: .72, expr: 'surprised', look: [.6, -.9] });
  }
  s += `<g transform="translate(800,1186) scale(.98)">${bank}</g>` + confetti(t, bk, 44, 780, 800);
  if (t > dt - .05) for (let i = 0; i < 7; i++) { const q = ((t - dt) * .95 + i / 7) % 1; if (t - dt > i / 7 * .8) s += syiling(lerp(400, 790, q), lerp(1030, 960, q) - Math.sin(q * Math.PI) * 280, 1 - .25 * q); }
  s += label(300, 790, pop(t, dt, .2), 'DUIT NIAGA', JINGGA, 50) + pakTeh({ x: 240, y: 1366 + (t > bk ? hop(t, 12, 18) : 0), s: .76, expr: 'grin', look: [.8, -.5], ...(t > bk ? cheer(t, 12) : { front: [130, -80 + Math.sin(t * 14) * 20, -1] }) });
  if (t < ms - .05) return s + cop(540, 480, t, w(8), 'MULA SEKARANG!', BIRU, 84, -3);
  return s + cop(540, 480, t, ms, 'SIMPAN DI BANK!', GREEN, 80, -4);
}
function s9(t, w) {                         // komen + tag + follow
  const ap = w(2), ko = w(3), tg = w(5), pm = w(7), fo = w(12) + .1, fl = w(10), on = t > fo;
  let s = rays(t) + confetti(t, fo, 60, 540, 960);
  const teks = 'Saya jual satay!'.slice(0, Math.max(0, Math.floor((t - ko) * 18)));
  if (t < fl - .05) s += G(540, 560, pop(t, w(1), .24) * (1 + .05 * punch(t, tg)), `<path d="M-440,-130 q0,-36 36,-36 H404 q36,0 36,36 V100 q0,36 -36,36 H-230 L-300,206 L-318,136 H-404 q-36,0 -36,-36 Z" fill="#fff" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><circle cx="-350" cy="-20" r="58" fill="${YEL}" stroke="${INK}" stroke-width="8"/><g transform="translate(-350,24) scale(.11)">${bumbung(740, -560, 200)}<rect x="-300" y="-200" width="600" height="200" fill="#B57B4B" stroke="${INK}" stroke-width="40"/></g><text x="-262" y="-58" font-size="42" font-weight="700" fill="#8A8178" font-family="${FONT}">Komen anda</text><text x="-262" y="22" font-size="64" font-weight="700" fill="${INK}" font-family="${FONT}">${teks}${Math.floor(t * 4) % 2 || t > tg ? '' : '|'}</text>` + (t > tg ? `<text x="-262" y="96" font-size="54" font-weight="700" fill="${BIRU}" font-family="${FONT}">@kawan_pasar_malam</text>` : ''), -1);
  else s += G(540, 620, 1.35 * pop(t, fl, .24) * (1 + .2 * punch(t, fo, 1, 7) + (on ? 0 : .04 * Math.sin(t * 13))), `<rect x="-235" y="-62" width="470" height="124" rx="62" fill="${on ? GREEN : MERAH}" stroke="${INK}" stroke-width="10"/>${T(0, 26, on ? '✓ FOLLOWING' : '+ FOLLOW', on ? 58 : 76, '#fff')}`) + burst(540, 620, t, fo, YEL, 370, 20);
  s += [aiman, siti, pakTeh, mira].map((fn, i) => { const x = 180 + i * 240; return fn({ x, y: 1365 + hop(t + i * .11, 10, on ? 30 : 16), s: .6, expr: 'grin', look: [(540 - x) / 500, -.6], ...(on ? cheer(t + i * .1, 13) : { front: [112, -84 + Math.sin(t * 13 + i) * 18, -1] }) }); }).join('');
  const tpk = seg(t, fo - .35, fo), hv = 1 - seg(t, fo + .25, fo + .45);
  if (tpk > 0 && hv > 0) s += `<g transform="translate(${f(lerp(790, 650, easeOut(tpk)))},${f(lerp(920, 670, easeOut(tpk)))}) rotate(-18)" opacity="${f(hv * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
  return s;
}

/* ---------- kad atas: [indeks perkataan, html] ---------- */
const two = (a, b, col) => `<div style="font-size:${Math.min(56, Math.floor(860 / a.length))}px">${a}</div><div style="font-size:${Math.min(98, Math.floor(860 / b.length))}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('PENIAGA PUN', 'LAYAK RUMAH!', GREEN)], [12, () => two('BUKAN UNTUK', 'KERJA TETAP JE', BIRU)]],
  [[-1, () => two('MASALAH', 'PENIAGA', DARAH)], [8, () => two('KITA BERNIAGA', 'TAK ADA SLIP!', DARAH)]],
  [[-1, () => two('SKIM JAMINAN', 'KREDIT PERUMAHAN', GREEN)], [10, () => two('PENDAPATAN TAK TETAP', 'BOLEH!', GREEN)]],
  [[-1, () => two('BERITA', 'BAIK!', GREEN)], [8, () => two('BELANJAWAN', '2027', BIRU)]],
  [[-1, () => two('BERAPA', 'BOLEH LOAN?', BIRU)], [6, () => two('BAYAR', 'SAMPAI BILA?', GREEN)]],
  [[-1, () => two('SYARAT', 'ASAS SJKP', BIRU)]],
  [[-1, () => two('TAK ADA', 'SLIP GAJI?', DARAH)], [4, () => two('SEDIAKAN', '3 DOKUMEN', GREEN)]],
  [[-1, () => two('TAPI', 'INGAT!', DARAH)], [2, () => two('BANK NILAI', 'KEMAMPUAN', DARAH)], [7, () => two('CANTIKKAN', 'REKOD BANK', GREEN)]],
  [[-1, () => two('GILIRAN ANDA', 'NIAGA APA?', BIRU)], [10, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, 'Yang <b>berniaga</b>'], [2, '<b>khemah?</b>'], [3, '<b>Pasar malam?</b>'], [5, 'Anda pun <b>LAYAK</b>'], [8, 'miliki <b>RUMAH</b>'], [10, 'guna <b>SJKP!</b>'], [12, 'Bukan untuk'], [14, 'yang <b>kerja tetap</b> je!']],
  [[0, 'Masalah <b>peniaga</b>'], [2, 'bank minta'], [4, '<b>SLIP GAJI</b>'], [6, 'Kita <b>berniaga</b>'], [8, '<b>MANA ADA</b>'], [10, 'slip gaji!']],
  [[0, 'Sebab tu ada'], [3, '<b>SJKP!</b>'], [4, 'Kerajaan <b>jamin</b>'], [6, 'loan anda'], [8, 'dengan <b>bank</b>'], [10, '<b>Kerja sendiri</b>'], [12, 'pendapatan'], [13, '<b>tak tetap</b>'], [15, '<b>BOLEH MOHON!</b>']],
  [[0, '<b>Berita baik!</b>'], [2, 'Belanjawan <b>2027</b>'], [8, 'jaminan'], [9, '<b>RM20 BILION</b>'], [13, 'untuk <b>80,000</b>'], [17, 'pembeli'], [18, '<b>rumah pertama!</b>']],
  [[0, 'Loan boleh sampai'], [3, '<b>RM500,000</b>'], [6, 'tempoh sampai'], [8, '<b>35 TAHUN!</b>']],
  [[0, '<b>Syarat asas!</b>'], [2, '<b>Warganegara</b>'], [3, 'umur <b>18</b> ke atas'], [8, '<b>rumah pertama</b>'], [10, 'untuk'], [11, '<b>duduk sendiri</b>'], [13, 'dan <b>rekod kredit</b>'], [16, '<b>CANTIK!</b>']],
  [[0, 'Tak ada <b>slip gaji?</b>'], [4, 'Sediakan'], [5, '<b>penyata bank</b>'], [7, '<b>6 bulan</b>'], [9, '<b>lesen niaga</b>'], [11, 'dan surat'], [13, '<b>pengesahan</b>'], [14, '<b>pendapatan!</b>']],
  [[0, 'Tapi <b>INGAT!</b>'], [2, 'Bank tetap nilai'], [5, '<b>kemampuan</b> anda'], [7, 'Jadi mula'], [9, '<b>SEKARANG!</b>'], [10, '<b>duit niaga</b>'], [12, 'masukkan'], [13, '<b>dalam bank!</b>']],
  [[0, 'Anda <b>berniaga apa?</b>'], [3, '<b>KOMEN SEKARANG!</b>'], [5, 'Tag kawan'], [7, '<b>pasar malam</b>'], [9, 'dan jangan lupa'], [12, '<b>FOLLOW TAU!</b>']],
];
const DISC = ['SJKP = Skim Jaminan Kredit Perumahan.<br>Tertakluk syarat skim dan kelulusan bank.', 'Bagi pekerja bergaji, slip gaji ialah bukti pendapatan biasa.', 'Terbuka untuk yang bekerja sendiri dan pendapatan tak tetap.<br>Sumber: sjkp.com.my',
  'Sasaran termasuk pekerja gig, bekerja sendiri dan usahawan mikro.<br>Sumber: Ucapan Belanjawan 2027.', 'Skim SJKP MADANI: rumah bawah RM300,000, had RM360,000.<br>Sumber: Ucapan Belanjawan 2027, sjkp.com.my',
  'Tiada tunggakan CCRIS lebih 2 bulan dalam 12 bulan terkini.<br>Sumber: sjkp.com.my', 'Surat disahkan JKKK, Penghulu/Ketua Kampung, pegawai kerajaan<br>Kategori A atau Pengurus Bank. Bank mungkin minta dokumen lain.',
  'Semua bayaran pinjaman ≤ 65% pendapatan kasar bulanan.<br>Kelulusan tertakluk kepada pihak bank.', 'Mohon di cawangan bank yang menyertai SJKP.<br>Info rasmi: sjkp.com.my'];
const HITS = [[2, 4, 7, 9, 11, 16], [4, 8, 10], [3, 5, 10, 12, 15], [1, 7, 11, 16, 19], [5, 11], [2, 3, 8, 14, 16], [2, 5, 9, 12, 13], [1, 5, 9, 12, 14], [2, 3, 7, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9];
const WORDS = [18, 12, 17, 20, 12, 17, 15, 15, 14];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
