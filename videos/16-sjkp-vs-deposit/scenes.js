// SJKP atau deposit 10%? w(i) = saat perkataan ke-i dalam babak itu.
// Fakta (disemak 24 Dis 2026): sjkp.com.my (skim-hcgs, kelayakan, soalan-lazim). Kiraan ansuran dalam README.md.

/* ---------- alat video 16 ---------- */
const pegawai = o => man({ shirt: '#2F3A52', pants: '#2F3A52', tie: RED, ...o }).svg;
const perisai = (x, y, p, rot = 0) => G(x, y, p, `<path d="M0,-200 C60,-155 120,-142 172,-142 C172,30 128,140 0,212 C-128,140 -172,30 -172,-142 C-120,-142 -60,-155 0,-200 Z" fill="${GREEN}" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/><path d="M0,-168 C52,-130 100,-118 142,-116 C140,20 104,116 0,176 C-104,116 -140,20 -142,-116 C-100,-118 -52,-130 0,-168 Z" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>${T(0, -6, 'SJKP', 104, '#fff')}${T(0, 56, 'JAMIN', 58, YEL)}`, rot);
const syiling = (x, y, s = 1) => `<g transform="translate(${f(x)},${f(y)}) scale(${s})"><circle r="44" fill="${YEL}" stroke="${INK}" stroke-width="9"/>${T(0, 15, 'RM', 40, INK)}</g>`;
// Timbunan syiling: n keping, (x, y) = tapak; q = 0..1 jatuh satu demi satu
const timbun = (x, y, n, q = 1, s = 1) => { let g = ''; for (let i = 0; i < n; i++) { const p = clamp(q * n - i); if (p > 0) g += `<g transform="translate(0,${f(-i * 30 - 18 - (1 - easeOut(p)) * 260)})"><path d="M-74,-8 V10 A74,22 0 0 0 74,10 V-8 Z" fill="#E2A52B" stroke="${INK}" stroke-width="8"/><ellipse cy="-8" rx="74" ry="22" fill="${YEL}" stroke="${INK}" stroke-width="8"/></g>`; } return `<g transform="translate(${f(x)},${f(y)}) scale(${s})">${g}</g>`; };
// Tabung kucing (jangan guna tabung khinzir)
const tabung = (x, y, p, rot = 0) => { const O = '#F8B765', D = '#DE8A36', st = `stroke="${INK}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"`; return G(x, y, p, `<ellipse cy="196" rx="165" ry="18" fill="#000" opacity=".12"/>
  <path d="M118,150 C215,150 222,60 184,14" stroke="${INK}" stroke-width="54" fill="none" stroke-linecap="round"/><path d="M118,150 C215,150 222,60 184,14" stroke="${O}" stroke-width="31" fill="none" stroke-linecap="round"/><path d="M184,14 l5,12" stroke="${D}" stroke-width="31" stroke-linecap="round"/>
  <path d="M-92,30 C-160,90 -150,192 -84,192 H84 C150,192 160,90 92,30 Z" fill="${O}" ${st}/><ellipse cy="130" rx="74" ry="56" fill="#FFF6E3"/>
  <ellipse cx="-62" cy="184" rx="40" ry="20" fill="#FFF6E3" ${st}/><ellipse cx="62" cy="184" rx="40" ry="20" fill="#FFF6E3" ${st}/>
  <path d="M-124,-92 L-118,-206 L-34,-160 Z M124,-92 L118,-206 L34,-160 Z" fill="${O}" ${st}/><path d="M-103,-130 L-101,-176 L-64,-154 Z M103,-130 L101,-176 L64,-154 Z" fill="#F7A9B8"/>
  <ellipse cy="-62" rx="142" ry="108" fill="${O}" ${st}/><path d="M-134,-72 H-104 M-130,-44 H-104 M134,-72 H104 M130,-44 H104" stroke="${D}" stroke-width="13" stroke-linecap="round"/>
  <rect x="-48" y="-150" width="96" height="20" rx="10" fill="${INK}"/><ellipse cy="-20" rx="62" ry="42" fill="#FFF6E3"/>
  <circle cx="-54" cy="-68" r="16" fill="${INK}"/><circle cx="54" cy="-68" r="16" fill="${INK}"/><circle cx="-49" cy="-74" r="6" fill="#fff"/><circle cx="59" cy="-74" r="6" fill="#fff"/>
  <path d="M-13,-44 H13 L0,-29 Z" fill="#EE8DA0" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M0,-28 Q-4,-6 -28,-12 M0,-28 Q4,-6 28,-12" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M-78,-30 L-172,-44 M-78,-14 L-170,-6 M78,-30 L172,-44 M78,-14 L170,-6" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <path d="M-88,40 Q0,74 88,40" stroke="${INK}" stroke-width="28" fill="none" stroke-linecap="round"/><path d="M-88,40 Q0,74 88,40" stroke="${DARAH}" stroke-width="13" fill="none" stroke-linecap="round"/><circle cy="70" r="19" fill="${YEL}" stroke="${INK}" stroke-width="8"/>`, rot); };
// Bar terbahagi: bahagian loan (biru) + deposit (kuning); h = nisbah deposit
const garisPutih = `stroke="${INK}" stroke-width="13" paint-order="stroke" stroke-linejoin="round"`;
const belah = (x, y, p, dep, a, b) => { const W = 880, d = W * dep; return G(x, y, p, `<clipPath id="bl"><rect x="-440" y="-72" width="880" height="144" rx="34"/></clipPath><g clip-path="url(#bl)"><rect x="-440" y="-72" width="880" height="144" fill="${BIRU}"/><rect x="-440" y="-72" width="${f(d)}" height="144" fill="${YEL}"/>${dep > 0 ? `<path d="M${f(-440 + d)},-72 V72" stroke="${INK}" stroke-width="11"/>` : ''}</g><rect x="-440" y="-72" width="880" height="144" rx="34" fill="none" stroke="${INK}" stroke-width="14"/>` + T(d / 2, 25, a, 70, '#fff', garisPutih) + (dep > .08 ? T(-440 + d / 2, 17, b, 44, INK) : '')); };
const kadHarga = (x, y, p, atas, bawah, col, w = 860, rot = 0) => G(x, y, p, kotak(w, 158, '#fff', INK, 30, 12) + `<text x="${-w / 2 + 44}" y="21" font-size="58" font-weight="700" fill="${INK}" font-family="${FONT}">${atas}</text><text x="${w / 2 - 44}" y="27" text-anchor="end" font-size="78" font-weight="700" fill="${col}" font-family="${FONT}">${bawah}</text>`, rot);
const jari = (x, y, o = 1) => o <= 0 ? '' : `<g transform="translate(${f(x)},${f(y)}) rotate(-18)" opacity="${f(o * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
const tuju = (t, k = 9) => ({ front: [112, -84 + Math.sin(t * k) * 12, -1] });
const beg = (x, y, k, t) => bigSack(x, y, k, ['DEPOSIT', '10%'], JINGGA, '#C9732A', 1 + Math.sin(t * 5) * .015, 74);

/* ---------- babak ---------- */
function s1(t, w) {                          // hook: SJKP vs deposit 10%
  const rp = w(2), sj = w(5), at = w(6), dp = w(8), ps = w(10), ms = w(11), bg = w(14);
  const q = easeIO(seg(t, w(4) - .2, w(4) + .2));
  let s = rays(t) + house(540, 1186, lerp(1.02, .62, q) * (1 + .07 * punch(t, rp)));
  if (t < sj) s += confetti(t, rp, 40, 540, 760);
  if (t > sj - .05) s += perisai(265, 640, 1.02 * pop(t, sj, .24) * (1 + (t > ms ? .05 * Math.sin(t * 12) : 0)), Math.sin(t * 4) * 3) + burst(265, 640, t, sj, YEL, 230, 18);
  if (t > dp - .05) s += G(795, 850, pop(t, dp, .24) * (1 + .1 * punch(t, ps) - (t > ms ? .05 * Math.sin(t * 12) : 0)), beg(0, 0, 1, t), -Math.sin(t * 4) * 3) + burst(815, 660, t, ps, YEL, 230, 18);
  if (t > at - .05) s += G(540, 650, pop(t, at, .22), T(0, 36, 'VS', 120, DARAH, `stroke="#fff" stroke-width="26" paint-order="stroke" stroke-linejoin="round"`), -6);
  const f1 = t > ms ? pening : t > sj && t < at ? tuju(t) : {};
  s += aiman({ x: lerp(190, 230, q), y: 1366, s: .76, expr: t > ms ? 'surprised' : 'grin', look: [.5, -.7], ...(t < w(4) ? cheer(t, 11) : f1) });
  s += mira({ x: lerp(890, 850, q), y: 1366, s: .74, flip: true, expr: t > ms ? 'surprised' : 'grin', look: [.5, -.7], ...(t < w(4) ? cheer(t + .1, 11) : t > dp && t < ms ? tuju(t) : {}) });
  return s + (t > ms - .05 ? cop(540, 1275, t, ms, 'MANA LAGI BAGUS?', DARAH, 80, -3) + burst(540, 1275, t, bg, YEL, 420, 20) : '');
}
function s2(t, w) {                          // dua-dua bagus, ikut kemampuan
  const dd = w(2), bg = w(3), ik = w(4), km = w(5), dt = w(6), mm = w(7), q = easeIO(seg(t, ik - .15, ik + .25));
  let s = rays(t);
  s += perisai(300, 700, 1.02 * (1 + .1 * punch(t, dd))) + beg(780, 910, 1, t);
  for (const x of [390, 885]) s += G(x, 545, pop(t, x < 500 ? dd : dd + .18, .22) * 1.2, `<circle r="62" fill="#2EB872" stroke="${INK}" stroke-width="12"/><path d="M-28,2 L-8,24 L30,-22" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
  if (t < ik) s += confetti(t, bg, 50, 540, 760);
  if (t > ik - .05) s += timbun(420, 1366, 3, seg(t, km, km + .35), .95) + timbun(660, 1366, 9, seg(t, dt - .15, mm + .35), .95);
  s += siti({ x: 215, y: 1366 + (t < ik ? hop(t, 11, 18) : 0), s: .74, expr: 'grin', look: [.6, q > .5 ? .2 : -.7], ...(t < ik ? cheer(t, 12) : { front: [118, 40, -1] }) });
  s += aiman({ x: 870, y: 1366 + (t < ik ? hop(t + .1, 11, 18) : 0), s: .76, flip: true, expr: 'grin', look: [.6, q > .5 ? .1 : -.7], ...(t < ik ? cheer(t + .1, 12) : { front: [118, 20, -1] }) });
  if (t < ik - .05) return s + cop(540, 1275, t, dd, 'DUA-DUA BAGUS!', GREEN, 88, -3);
  return s + label(540, 985, pop(t, ik, .22) * (1 + .1 * punch(t, km)), 'IKUT KEMAMPUAN', BIRU, 47);
}
function s3(t, w) {                          // pilihan 1: SJKP, belum cukup deposit
  const sj = w(2), ss = w(3), bl = w(7), ck = w(8), dp = w(10), q = easeIO(seg(t, ss - .15, ss + .25));
  let s = rays(t);
  if (t < sj - .05) s += cop(540, 650, t, .08, 'PILIHAN 1', BIRU, 124, -4);
  else s += perisai(lerp(540, 250, q), lerp(700, 640, q), lerp(1.45, .98, q) * pop(t, sj, .24), Math.sin(t * 4) * 2) + burst(540, 700, t, sj, YEL, 330, 22);
  if (t > ss - .05) {
    s += tabung(720, 650, 1.02 * pop(t, ss, .24), t > bl ? Math.sin(t * 24) * 5 * punch(t, bl, 1, 2) : 0);
    const v = .35 * easeOut(seg(t, bl - .2, ck));
    if (t > bl - .3) s += G(540, 1275, pop(t, bl - .3, .22), kotak(490, 130, '#fff', INK, 40, 14) + `<rect x="-223" y="-43" width="${f(Math.max(30, 446 * v))}" height="86" rx="22" fill="${JINGGA}"/>` + T(0, 18, 'DUIT DEPOSIT', 52, INK, `stroke="#fff" stroke-width="14" paint-order="stroke" stroke-linejoin="round"`)) + (t > ck - .05 ? cop(735, 815, t, ck, 'BELUM CUKUP', DARAH, 62, -4) : '');
  }
  s += siti({ x: 230, y: 1366, s: .78, expr: t < ss ? 'grin' : t > bl ? 'tired' : 'smile', look: [.7, -.6], ...(t < ss ? cheer(t, 12) : t > dp ? pening : tuju(t)) });
  return s + zul({ x: 850, y: 1366, s: .76, flip: true, expr: t < ss ? 'grin' : t > bl ? 'tired' : 'smile', look: [.7, -.6], ...(t < ss ? cheer(t + .1, 12) : {}) });
}
function s4(t, w) {                          // kerajaan jamin -> loan 100%; rumah pertama sahaja
  const jm = w(1), ln = w(2), pl = w(6), sr = w(9), pr = w(10), tp = w(11), ig = w(12), rp = w(14), sh = w(16);
  let s = rays(t);
  if (t < pl - .1) {
    s += `<g transform="translate(760,1186) scale(.8)">${bank}</g>` + perisai(lerp(330, 440, easeIO(seg(t, jm - .1, ln + .1))), 720, 1.1 * (1 + .1 * punch(t, ln)), Math.sin(t * 4) * 2) + burst(440, 720, t, ln, '#fff', 260, 18);
    s += label(540, 455, pop(t, .02, .2), 'KERAJAAN JAMIN', GREEN, 66);
    return s + siti({ x: 200, y: 1366, s: .76, expr: 'grin', look: [.8, -.6], ...tuju(t) }) + pegawai({ x: 940, y: 1366, s: .72, flip: true, expr: 'confident', look: [.8, -.5], front: [100, 20, -1] });
  }
  if (t < tp - .05) {
    const q = easeOut(seg(t, pl, pr));
    s += donat(540, 680, 1.35 * pop(t, pl - .1, .24) * (1 + .08 * punch(t, pr)), q) + label(540, 1040, pop(t, w(7), .2), 'LOAN PENUH', GREEN, 58) + burst(540, 680, t, pr, YEL, 320, 22) + confetti(t, pr, 54, 540, 760);
    const g = t > sr ? cheer(t, 13) : { front: [120, -110, -1] };
    return s + siti({ x: 200, y: 1366 + (t > sr ? hop(t, 12, 20) : 0), s: .74, expr: 'grin', look: [.6, -.7], ...g }) + zul({ x: 880, y: 1366 + (t > sr ? hop(t + .1, 12, 20) : 0), s: .74, flip: true, expr: 'grin', look: [.6, -.7], ...g });
  }
  if (t < w(13) - .05) return s + amaran(540, 720, pop(t, tp, .22) * (1.15 + .1 * punch(t, ig)), Math.sin(t * 18) * 3) + siti({ x: 200, y: 1366, s: .7, expr: 'surprised', look: [.6, -.8], ...pening }) + zul({ x: 880, y: 1366, s: .7, flip: true, expr: 'surprised', look: [.6, -.8] });
  s += house(540, 1186, .86 * (1 + .06 * punch(t, rp))) + baris(540, 455, pop(t, w(13), .22) * (1 + .05 * punch(t, rp)), 'RUMAH PERTAMA', true, INK) + baris(540, 605, pop(t, sh - .1, .22), 'RUMAH KEDUA', false, INK);
  s += keySvg(540, 1290 + Math.sin(t * 6) * 8, 1.1 * pop(t, rp, .2), -10);
  return s + siti({ x: 195, y: 1366, s: .72, expr: 'grin', look: [.5, -.8], front: [112, -110 + Math.sin(t * 8) * 10, -1] }) + zul({ x: 885, y: 1366, s: .72, flip: true, expr: 'grin', look: [.5, -.8], front: [112, -110 + Math.sin(t * 8) * 10, -1] });
}
function s5(t, w) {                          // pilihan 2: ada deposit 10%
  const da = w(2), dp = w(4), ps = w(6), ct = w(7), ln = w(8), sm = w(10), pr = w(12);
  let s = rays(t);
  if (t < da - .05) s += cop(540, 650, t, .08, 'PILIHAN 2', JINGGA, 124, -4);
  else if (t < ln - .05) {
    s += beg(540, 940, 1.25 * pop(t, da, .24) * (1 + .08 * punch(t, ps)), t) + burst(540, 700, t, ps, YEL, 320, 20) + confetti(t, ct, 50, 540, 760);
    for (let i = 0; i < 6; i++) { const q = ((t - da) * 1.1 + i / 6) % 1; if (t - da > i / 6 * .8 && t < ct) s += syiling(lerp(i % 2 ? 330 : 760, 540, q), lerp(900, 560, q) - Math.sin(q * Math.PI) * 150, 1 - .4 * q); }
    if (t > ct - .05) s += cop(540, 1050, t, ct, 'CANTIK!', GREEN, 90, -5);
  } else {
    const q = easeIO(seg(t, ln, sm + .2)) * .2;
    s += house(540, 1186, .72) + belah(540, 480, pop(t, ln - .05, .24) * (1 + .05 * punch(t, pr)), q, `LOAN ${Math.round(100 - 50 * q)}%`, '10%');
    s += label(210, 610, pop(t, sm, .2), 'DEPOSIT', JINGGA, 46) + label(660, 610, pop(t, pr - .2, .2), 'LOAN LAGI KECIL', BIRU, 46) + burst(660, 480, t, pr, YEL, 340, 20);
  }
  const on = t < da || (t > ct && t < ln) || t > pr;
  return s + aiman({ x: 190, y: 1366 + (on ? hop(t, 12, 20) : 0), s: .78, expr: 'grin', look: [.6, -.6], ...(on ? cheer(t, 13) : tuju(t)) }) + mira({ x: 890, y: 1366 + (on ? hop(t + .1, 12, 20) : 0), s: .76, flip: true, expr: 'grin', look: [.6, -.6], ...(on ? cheer(t + .1, 13) : tuju(t + .2)) });
}
function s6(t, w) {                          // contoh RM300,000
  const rm0 = w(2), rb = w(4), by = w(5), tg = w(7), r2 = w(9), ln = w(10), du = w(12), r3 = w(16);
  let s = rays(t) + house(540, 1186, .74 * (1 + .07 * punch(t, rb)));
  s += kadHarga(540, 440, pop(t, w(1), .24), 'Harga rumah', rm(300000 * easeOut(seg(t, rm0 - .1, rb))), INK);
  if (t > by - .05) s += kadHarga(540, 615, pop(t, by, .24) * (1 + .05 * punch(t, r2)), 'Deposit 10%', '− ' + rm(30000 * easeOut(seg(t, tg - .1, r2))), JINGGA);
  if (t > ln - .05) s += G(540, 795, pop(t, ln, .24) * (1 + .06 * punch(t, r3)), kotak(880, 172, YEL, INK, 30, 14) + `<text x="-396" y="23" font-size="62" font-weight="700" fill="${INK}" font-family="${FONT}">LOAN</text><text x="396" y="34" text-anchor="end" font-size="98" font-weight="700" fill="${DARAH}" font-family="${FONT}">${rm(lerp(300000, 270000, easeIO(seg(t, du, r3))))}</text>`) + burst(540, 795, t, r3, YEL, 440, 22) + confetti(t, r3, 40, 540, 800);
  const on = t > r3;
  return s + aiman({ x: 185, y: 1372 + (on ? hop(t, 12, 14) : 0), s: .66, expr: on ? 'grin' : 'confident', look: [.5, -.9], ...(on ? cheer(t, 12) : { front: [104, -120 + Math.sin(t * 7) * 10, -1] }) }) + mira({ x: 895, y: 1372 + (on ? hop(t + .1, 12, 14) : 0), s: .64, flip: true, expr: on ? 'grin' : 'smile', look: [.5, -.9], ...(on ? cheer(t + .1, 12) : {}) });
}
function s7(t, w) {                          // ansuran lagi rendah
  const an = w(1), bl = w(2), rd = w(5), bz = w(6), st = w(9), rg = w(12), sb = w(13);
  let s = rays(t);
  const tiang = (x, h, col, a, b, p, k) => p <= 0 ? '' : G(x, 1186, 1, `<rect x="-135" y="${f(-h * p)}" width="270" height="${f(h * p)}" rx="16" fill="${col}" stroke="${INK}" stroke-width="13"/>` + (p > .85 ? T(0, -h * p + 82, a, 64, '#fff', garisPutih) + T(0, -h * p + 134, 'sebulan', 44, '#fff', garisPutih.replace('13', '9')) : '')) + label(x, 1262, k, b, INK, 40);
  s += tiang(385, 560, BIRU, 'RM1,328', 'LOAN 100%', easeOut(seg(t, .05, an + .2)), pop(t, .1, .2)) + tiang(695, 505, GREEN, 'RM1,195', 'LOAN 90%', easeOut(seg(t, bl - .1, bl + .3)) * (1 + .03 * punch(t, rd)), pop(t, bl, .2));
  if (t > rd - .05) s += G(910, 770 + Math.sin(t * 9) * 14, pop(t, rd - .1, .22), `<path d="M-30,-90 H30 V10 H72 L0,96 L-72,10 H-30 Z" fill="${GREEN}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>`);
  if (t > bz - .05) s += G(540, 470, pop(t, bz, .24) * (1 + .07 * punch(t, rg)), kotak(880, 230, YEL, INK, 34, 14) + T(0, -36, 'BEZA LEBIH KURANG', 60, INK) + T(0, 76, `${rm(130 * easeOut(seg(t, st - .1, rg)))} SEBULAN`, 104, DARAH), -1.5) + burst(540, 470, t, rg, YEL, 440, 22) + confetti(t, sb, 46, 540, 760);
  const on = t > rg;
  return s + aiman({ x: 145, y: 1376, s: .52, expr: 'grin', look: [.6, -.8], ...(on ? cheer(t, 13) : tuju(t)) }) + mira({ x: 935, y: 1376, s: .5, flip: true, expr: 'grin', look: [.6, -.8], ...(on ? cheer(t + .1, 13) : tuju(t + .2)) });
}
function s8(t, w) {                          // rumusan + team mana
  const bl = w(2), sj = w(6), da = w(7), sp = w(9), dp = w(11), an = w(12), tm = w(13), mn = w(14), ajak = t > an - .05;
  let s = rays(t);
  const kad = (x, p, atas, col) => G(x, 790, p, `<rect x="-202" y="-332" width="420" height="700" rx="36" fill="#000" opacity=".14"/>` + kotak(420, 690, '#fff', INK, 36, 13) + `<path d="M-210,-222 V-309 q0,-36 36,-36 H174 q36,0 36,36 V-222 Z" fill="${col}" stroke="${INK}" stroke-width="13"/>` + atas.map((l, i) => T(0, -297 + i * 54, l, 46, '#fff')).join(''));
  s += kad(305, pop(t, .05, .24) * (1 + .05 * punch(t, bl)), ['BELUM CUKUP', 'DEPOSIT?'], BIRU) + kad(775, pop(t, .2, .24) * (1 + .05 * punch(t, da)), ['DAH ADA', 'SIMPANAN?'], JINGGA);
  if (t > sj - .05) s += perisai(305, 760, .82 * pop(t, sj, .24) * (1 + (ajak ? .05 * Math.sin(t * 13) : 0)), Math.sin(t * 4) * 3) + burst(305, 760, t, sj, YEL, 200, 16);
  if (t > sp - .05) s += G(775, 925, pop(t, sp, .24) * (1 + .1 * punch(t, dp) - (ajak ? .05 * Math.sin(t * 13) : 0)), beg(0, 0, .82, t)) + burst(775, 760, t, dp, YEL, 200, 16);
  s += siti({ x: 305, y: 1376 + (ajak ? hop(t, 12, 16) : 0), s: .6, expr: t > sj ? 'grin' : 'tired', look: [.2, -.8], ...(ajak ? cheer(t, 12) : t > sj ? tuju(t) : pening) });
  s += aiman({ x: 775, y: 1376 + (ajak ? hop(t + .1, 12, 16) : 0), s: .6, flip: true, expr: 'grin', look: [.2, -.8], ...(ajak ? cheer(t + .1, 12) : t > da ? tuju(t) : {}) });
  if (ajak) s += burst(540, 760, t, an, YEL, 420, 20) + burst(540, 1190, t, mn, YEL, 200, 16) + G(540, 1190, 1.25 * pop(t, tm, .22) * (1 + .05 * Math.sin(t * 14)), `<path d="M-150,-62 q0,-30 30,-30 H120 q30,0 30,30 V30 q0,30 -30,30 H-20 L-62,104 L-68,60 H-120 q-30,0 -30,-30 Z" fill="${GREEN}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>${T(0, 10, 'KOMEN!', 66, '#fff')}`);
  return s;
}
function s9(t, w) {                          // CTA: klik nombor di bio, jangan lupa follow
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
  [[-1, () => two('NAK BELI', 'RUMAH PERTAMA?', BIRU)], [4, () => two('SJKP ATAU', 'DEPOSIT 10%?', DARAH)]],
  [[-1, () => two('JAWAPAN DIA', 'DUA-DUA BAGUS', GREEN)], [4, () => two('IKUT DUIT', 'MASING-MASING', BIRU)]],
  [[-1, () => two('PILIHAN 1', 'GUNA SJKP', GREEN)]],
  [[-1, () => two('PILIHAN 1', 'GUNA SJKP', GREEN)], [5, () => two('ADA PELUANG', 'LOAN 100%', GREEN)], [11, () => two('TAPI', 'INGAT!', DARAH)], [13, () => two('SJKP UNTUK', 'RUMAH PERTAMA', GREEN)]],
  [[-1, () => two('PILIHAN 2', 'BAYAR DEPOSIT', JINGGA)]],
  [[-1, () => two('CONTOH', 'KIRAAN', BIRU)]],
  [[-1, () => two('ANSURAN BULANAN', 'LAGI RENDAH', GREEN)]],
  [[-1, () => two('SENANG', 'CERITA', BIRU)], [12, () => two('ANDA TEAM', 'MANA?', DARAH)]],
  [[-1, () => two('NAK TAHU', 'MAKLUMAT?', BIRU)], [3, () => two('KLIK NOMBOR', 'DI BIO!', GREEN)], [7, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
];
const CAPS = [
  [[0, 'Nak beli'], [2, '<b>rumah pertama?</b>'], [4, 'Guna <b>SJKP</b>'], [6, 'atau sediakan'], [8, '<b>DEPOSIT 10%?</b>'], [11, 'Mana satu'], [13, '<b>lagi bagus?</b>']],
  [[0, 'Jawapan dia'], [2, '<b>DUA-DUA BAGUS!</b>'], [4, 'Ikut <b>kemampuan</b>'], [6, 'duit'], [7, '<b>masing-masing</b>']],
  [[0, 'Pilihan <b>satu</b>'], [2, '<b>SJKP!</b>'], [3, 'Sesuai untuk anda'], [6, 'yang <b>belum cukup</b>'], [9, 'duit <b>deposit</b>']],
  [[0, 'Kerajaan <b>jamin</b>'], [2, 'loan anda'], [4, 'jadi ada <b>peluang</b>'], [7, 'dapat loan'], [9, '<b>100%!</b>'], [11, 'Tapi <b>INGAT!</b>'], [13, 'untuk'], [14, '<b>rumah pertama</b>'], [16, 'sahaja tau!']],
  [[0, 'Pilihan <b>dua!</b>'], [2, 'Dah ada'], [4, '<b>DEPOSIT 10%?</b>'], [7, '<b>CANTIK!</b>'], [8, 'Loan cuma'], [10, '<b>90%</b> je!']],
  [[0, 'Contoh, rumah'], [2, '<b>RM300,000</b>'], [5, 'Bayar deposit'], [7, '<b>RM30,000</b>'], [10, 'loan tinggal'], [12, '<b>RM270,000!</b>']],
  [[0, 'Jadi, <b>ansuran</b>'], [2, 'bulanan pun'], [4, '<b>LAGI RENDAH!</b>'], [6, 'Beza lebih kurang'], [9, '<b>RM130 sebulan!</b>']],
  [[0, 'Senang cerita'], [2, '<b>belum cukup</b> deposit'], [5, 'guna <b>SJKP</b>'], [7, 'Dah ada <b>simpanan</b>'], [10, 'bayar <b>deposit</b>'], [12, 'Anda <b>TEAM MANA?</b>']],
  [[0, 'Nak tahu <b>maklumat?</b>'], [3, 'Klik <b>NOMBOR</b>'], [5, '<b>DI BIO!</b>'], [7, 'Jangan lupa'], [9, '<b>FOLLOW</b> tau!'], [11, 'untuk <b>info</b>'], [13, '<b>lebih lanjut!</b>']],
];
const DISC = ['SJKP = Skim Jaminan Kredit Perumahan.<br>Tertakluk syarat skim dan kelulusan bank.', 'Bergantung pada profil kewangan masing-masing.', 'SJKP = Skim Jaminan Kredit Perumahan.<br>Tertakluk syarat skim dan kelulusan bank.',
  'Untuk rumah pertama yang didiami sendiri. Kelulusan dan<br>jumlah loan tertakluk kepada bank. Sumber: sjkp.com.my', 'Tertakluk kelulusan bank. Kos lain seperti yuran guaman<br>tidak termasuk dalam deposit 10%.', 'Contoh kiraan sahaja. Kos lain seperti yuran guaman<br>tidak termasuk.',
  'Anggaran: rumah RM300,000, kadar 4% setahun, tempoh 35 tahun.<br>Kadar sebenar ikut bank.', 'Bergantung pada profil kewangan masing-masing.<br>Tertakluk kelulusan bank.', 'Info rasmi SJKP: sjkp.com.my'];
const HITS = [[2, 5, 8, 10, 11], [2, 5, 7], [1, 2, 8], [2, 6, 10, 12, 14], [1, 4, 6, 7, 10, 12], [4, 9, 16], [1, 5, 9, 12], [2, 6, 9, 11, 13], [2, 4, 6, 9, 12]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9];
const WORDS = [15, 8, 11, 18, 14, 17, 14, 15, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });
