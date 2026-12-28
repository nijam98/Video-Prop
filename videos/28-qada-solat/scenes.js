// Qada solat. Watak abg + kak, latar langit dan format sama dengan video 21 hingga 27.
// w(i) = saat perkataan ke-i dalam babak itu. Sumber hukum dalam README.md.

/* ---------- alat dari video 27 ---------- */
const goyang = t => Math.sin(t * 9) * 4;
const tunjuk = (t, k = 0) => ({ front: [130, -90 + Math.sin(t * 11 + k) * 22, -1], back: [-80, 40, 1], tilt: goyang(t + k) });
const pegang = { front: [36, -96, 1], back: [-36, -96, -1] };
const abg = o => man({ shirt: JINGGA, pants: '#4A5A6A', ...o }).svg;
const kak = o => siti(o);
const pasang = (t, s, eL, eR, gL, gR, hL = 0, hR = 0, xL = 145, xR = 935) => abg({ x: xL, y: 1366 + hL, s, expr: eL, look: [.7, -.6], ...gL }) + kak({ x: xR, y: 1366 + hR, s, flip: true, expr: eR, look: [.7, -.6], ...gR });
const soal = (t, arr) => arr.map(([x, y, z], i) => G(x, y + Math.sin(t * 7 + i * 2) * 20, 1, T(0, z * .36, '?', z * 1.8, i % 2 ? BIRU : DARAH, `stroke="#fff" stroke-width="22" paint-order="stroke" stroke-linejoin="round"`))).join('');
const hentak = (t, h) => t < h - .02 ? 0 : 1 + 1.5 * (1 - easeOut(clamp((t - h) / .16)));
const merahL = a => `<rect x="-200" y="-200" width="1480" height="1800" fill="${DARAH}" opacity="${f(a * 100) / 100}"/>`;
const papan = (x, y, p, txt, col, sz, rot = 0) => G(x, y, p, kotak(txt.length * sz * .64 + 80, sz * 1.7, col, INK, 28, 12) + T(0, sz * .36, txt, sz, '#fff'), rot);
const betul = (x, y, p, r = 90) => G(x, y, p, `<circle r="${r}" fill="#2EB872" stroke="${INK}" stroke-width="13"/><path d="M${-r * .45},${r * .04} L${-r * .12},${r * .38} L${r * .48},${-r * .36}" stroke="#fff" stroke-width="${r * .26}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
const jari = (x, y, o = 1) => o <= 0 ? '' : `<g transform="translate(${f(x)},${f(y)}) rotate(-18)" opacity="${f(o * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
const hargaBesar = (x, y, p, n, col, bawah, rot = -2) => G(x, y, p, kotak(760, 250, col, INK, 46, 14) + T(0, 26, n, 150, '#fff') + T(0, 94, bawah, 48, '#fff'), rot);

/* ---------- alat baru: solat ---------- */
const WAKTU = [['SUBUH', '#7A5BB5'], ['ZOHOR', '#E88B3A'], ['ASAR', '#2F6FD0'], ['MAGHRIB', '#D62839'], ['ISYAK', '#46506A']];
const kw = (x, y, p, i, rot = 0, wd = 330) => G(x, y, p, kotak(wd, 100, WAKTU[i % 5][1], INK, 20, 11) + T(0, 22, WAKTU[i % 5][0], wd < 300 ? 50 : 62, '#fff'), rot);
const jatuhK = (t, h, x, y, i, wd, rot = 0) => { const p = dropP(t, h - .16, .18); return p < 0 ? '' : kw(x, lerp(y - 1200, y, p), 1, i, rot, wd); };
const sejadah = (x, y, s, col = '#2E8B7A') => `<g transform="translate(${f(x)},${f(y)}) scale(${s})"><path d="M-150,-62 H150 L190,46 H-190 Z" fill="${col}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><path d="M-122,-44 H122 L150,28 H-150 Z" fill="none" stroke="#F2C14E" stroke-width="7" stroke-linejoin="round"/>${[-160, -120, -80, -40, 0, 40, 80, 120, 160].map(k => `<path d="M${k * 1.1},50 v14" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`).join('')}</g>`;
const gulung = (x, y, s) => `<g transform="translate(${f(x)},${f(y)}) scale(${s})"><rect x="-190" y="-90" width="380" height="90" rx="45" fill="#2E8B7A" stroke="${INK}" stroke-width="12"/><path d="M-110,-84 V-6 M110,-84 V-6" stroke="#F2C14E" stroke-width="12"/><circle cx="160" cy="-45" r="38" fill="#48A391" stroke="${INK}" stroke-width="10"/><path d="M160,-45 m-16,0 a16,16 0 1 1 16,16" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g>`;
const sarang = (x, y, s) => { let d = ''; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 10; d += `M0,0 L${f(Math.cos(a) * 150)},${f(Math.sin(a) * 150)} `; } for (const r of [50, 90, 130]) for (let i = 0; i < 5; i++) { const a = i * Math.PI / 10, b = (i + 1) * Math.PI / 10, m = (a + b) / 2; d += `M${f(Math.cos(a) * r)},${f(Math.sin(a) * r)} Q${f(Math.cos(m) * r * .82)},${f(Math.sin(m) * r * .82)} ${f(Math.cos(b) * r)},${f(Math.sin(b) * r)} `; } return `<g transform="translate(${x},${y}) scale(${s})"><path d="${d}" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".95"/></g>`; };
// Surau ringkas; (x, y) = tengah tapak
const surau = (x, y, s) => `<g transform="translate(${f(x)},${f(y)}) scale(${s})"><rect x="215" y="-430" width="66" height="430" fill="#FFF6E3" stroke="${INK}" stroke-width="10"/><path d="M203,-430 H293 L248,-520 Z" fill="${GREEN}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><rect x="231" y="-380" width="34" height="56" rx="17" fill="#BFE6FF" stroke="${INK}" stroke-width="7"/>
  <rect x="-230" y="-230" width="430" height="230" fill="#FFF6E3" stroke="${INK}" stroke-width="11"/><path d="M-135,-232 C-175,-340 -60,-370 -15,-440 C30,-370 145,-340 105,-232 Z" fill="${GREEN}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><path d="M-15,-440 V-478" stroke="${INK}" stroke-width="9"/><path d="M-3,-524 a24,24 0 1 0 8,34 a19,19 0 1 1 -8,-34 Z" fill="${YEL}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M-63,0 V-110 Q-63,-160 -15,-184 Q33,-160 33,-110 V0 Z" fill="#B57B4B" stroke="${INK}" stroke-width="10"/>${[-160, 130].map(k => `<path d="M${k - 30},-60 V-128 Q${k - 30},-158 ${k},-172 Q${k + 30},-158 ${k + 30},-128 V-60 Z" fill="#BFE6FF" stroke="${INK}" stroke-width="8"/>`).join('')}</g>`;
// Pakaian solat dan gaya
const abgS = o => man({ shirt: JINGGA, pants: '#4A5A6A', hat: 'songkok', ...o }).svg;
const kakS = o => woman({ hijab: '#FFFFFF', hijabD: '#C9D2DC', skirt: '#FFFFFF', ...o }).svg.replace(/#2F7365/g, '#C9D2DC');
const qiyam = { front: [-58, 92, 1], back: [58, 100, -1] };                  // tangan di atas perut
const doa = t => ({ front: [-6, 8 + Math.sin(t * 3) * 3, -1], back: [6, 8 + Math.sin(t * 3) * 3, 1] });
const jemaah = (t, s, g, e = 'smile', xL = 300, xR = 780, y = 1366, lk = [0, .5]) => sejadah(xL, y + 6, s * 1.15) + sejadah(xR, y + 6, s * 1.15, '#8E2B3A') + abgS({ x: xL, y, s, expr: e, look: lk, ...g }) + kakS({ x: xR, y, s, expr: e, look: lk, ...g });
// Timbunan dua lajur; n = bilangan kotak, y0 = kotak paling bawah
const timbun = (t, n, y0 = 1256, k = 0) => { let s = ''; for (let i = 0; i < n; i++) s += kw(i % 2 ? 684 : 396, y0 - Math.floor(i / 2) * 98, 1, (i * 2 + 1) % 5, Math.sin(i * 5) * 2.4 + Math.sin(t * 9 + i) * k, 276); return s; };
const kadS = (x, y, p, no, atas, nama, bawah, col, rot, siap) => G(x, y, p, `<rect x="-218" y="-170" width="450" height="360" rx="38" fill="#000" opacity=".15"/>` + kotak(450, 350, '#fff', INK, 38, 13) + `<path d="M-225,-80 V-137 q0,-38 38,-38 H187 q38,0 38,38 V-80 Z" fill="${col}" stroke="${INK}" stroke-width="13"/>` + T(18, -104, atas, 52, '#fff') + T(0, 34, nama, 112, INK) + T(0, 122, bawah, 66, col) +
  G(-212, -190, 1, `<circle r="52" fill="${YEL}" stroke="${INK}" stroke-width="11"/>` + T(0, 25, no, 72, INK)), rot) + betul(x + 168, y + 172, siap, 46);
// Baris senarai waktu solat: st = 1 siap, -1 terlepas, 0 kosong
const barisW = (x, y, p, i, st, k = 0, kanan = '') => G(x, y, p, kotak(kanan ? 680 : 560, 104, st < 0 ? '#FBE3E3' : '#fff', st < 0 ? DARAH : INK, 28, 11) + (kanan ? T(130, 20, kanan, 54, GREEN) : '') + `<g transform="translate(${kanan ? -58 : 0},0)"><rect x="-262" y="-34" width="22" height="68" rx="11" fill="${WAKTU[i][1]}"/><text x="-216" y="22" font-size="62" font-weight="700" fill="${st < 0 ? DARAH : INK}" font-family="${FONT}">${WAKTU[i][0]}</text></g>`) +
  (st > 0 ? betul(x + (kanan ? 285 : 225), y, p * k, 38) : st < 0 ? silang(x + 218, y, p * k, .42) : '');

/* ---------- babak ---------- */
function s1(t, w) {                          // HOOK
  const so = w(2), sk = w(3), sb = w(4), bt = w(6), jg = w(7), hl = w(10), kn = w(14), qd = w(15);
  let s = langit();
  if (t < sk - .06) {                        // soalan besar dari bingkai pertama
    s += surau(540, 1184, .62) + soal(t, [[330, 905, 70], [775, 905, 70]]) + burst(540, 690, t, so, YEL, 430, 30);
    s += pasang(t, .84, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 13, 20), hop(t + .1, 13, 20), 165, 915);
    return s + cop(540, 452, t, -.3, 'PERNAH TINGGAL', BIRU, 86, -3) + G(540, 676, 1 + .1 * punch(t, so) + .02 * Math.sin(t * 14), kotak(800, 236, DARAH, INK, 38, 15) + T(0, 62, 'SOLAT?', 176, '#fff'), 2);
  }
  if (t < jg - .06) {
    if (t > bt - .05) s += merahL(.16 + .07 * Math.sin(t * 14));
    s += pasang(t, .84, t > bt ? 'surprised' : 'sad', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, shake(t, bt, 22), shake(t, bt, 22), 165, 915) + (t > bt ? airmata(165, 1366, .84, t, bt) : '') + surau(540, 1184, .5);
    return s + cop(540, 420, t, sk, 'SEKALI?', JINGGA, 84, -3) + (t > sb - .05 ? cop(540, 588, t, sb, 'SEBULAN?', '#C7541A', 92, 2) : '') + (t > bt - .05 ? cop(540, 770, t, bt, 'BERTAHUN-TAHUN?', DARAH, 84, -2) : '');
  }
  if (t < kn - .06) {                        // ingat dia hilang: kotak solat jadi lut sinar, kemudian dipangkah
    const g = easeIO(seg(t, jg + .1, hl)), x = t > hl - .05;
    s += `<g opacity="${f((1 - .6 * g) * 100) / 100}">` + G(540, 800 - 90 * g + Math.sin(t * 5) * 12, 1.9, kotak(330, 170, GREEN, INK, 26, 9) + T(0, 30, 'SOLAT', 84, '#fff'), Math.sin(t * 4) * 5) + `</g>` + [0, 1, 2, 3, 4].map(i => star(300 + i * 120, 560 + (i % 2) * 400 + Math.sin(t * 6 + i) * 18, 34 * g)).join('');
    if (x) s += silang(540, 720, hentak(t, hl), 2) + burst(540, 720, t, hl, DARAH, 330, 26);
    s += pasang(t, .8, x ? 'surprised' : 'smile', x ? 'surprised' : 'smile', x ? { ...pegang, tilt: goyang(t) } : { front: [70, 120, -1] }, x ? { ...pegang, tilt: goyang(t + 1) } : { front: [70, 120, -1] }, shake(t, hl, 14), 0, 150, 930);
    return s + (x ? cop(540, 1262, t, hl, 'TAK HILANG PUN!', DARAH, 82, -3) : '');
  }
  s += merahL(.12 + .06 * Math.sin(t * 13));
  for (let i = 0; i < 8; i++) s += jatuhK(t, kn + .02 + i * .07, i % 2 ? 684 : 396, 1256 - Math.floor(i / 2) * 98, (i * 2 + 1) % 5, 276, Math.sin(i * 5) * 2.4);
  s += pasang(t, .84, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, shake(t, qd, 20), shake(t, qd, 20), 128, 952);
  return s + burst(540, 640, t, qd, YEL, 420, 30) + cop(540, 462, t, kn - .02, 'KENA', DARAH, 100, -4) + (t > qd - .05 ? G(540, 674, hentak(t, qd), kotak(760, 230, YEL, INK, 38, 15) + T(0, 62, 'QADA!', 180, INK), 2) : '');
}
function s2(t, w) {                          // maksud qada
  const gt = w(2), bl = w(3), sl = w(4), fd = w(5), tl = w(9);
  let s = langit();
  if (t < sl - .06) {
    s += surau(540, 1184, .66) + pasang(t, .82, 'grin', 'grin', tunjuk(t), tunjuk(t, .3), hop(t, 12, 18), hop(t + .1, 12, 18), 150, 930);
    return s + G(540, 470, pop(t + .1, 0, .2) * (1 + .05 * Math.sin(t * 10)), kotak(560, 200, YEL, INK, 38, 14) + T(0, 54, 'QADA', 152, INK), -3) + (t > gt - .05 ? T(540, 640, '=', 110, INK, garisLuar) + cop(540, 750, t, gt, 'GANTI BALIK', GREEN, 104, 2) + burst(540, 750, t, bl, YEL, 400, 26) : '');
  }
  const x = t > tl - .05;
  if (x) s += merahL(.1);
  for (let i = 0; i < 5; i++) s += barisW(540, 452 + i * 124, pop(t, sl - .06 + i * .09, .2) * (1 + .05 * punch(t, tl) * (i === 1 || i === 3)), i, i === 1 || i === 3 ? (x ? -1 : 0) : 1, i === 1 || i === 3 ? hentak(t, tl) : pop(t, fd + i * .05, .2));
  s += pasang(t, .74, x ? 'surprised' : 'smile', x ? 'surprised' : 'smile', x ? { ...pegang, tilt: goyang(t) } : tunjuk(t), x ? { ...pegang, tilt: goyang(t + 1) } : tunjuk(t, .3), hop(t, 11, 10), hop(t + .1, 11, 10), 130, 950);
  return s + (x ? cop(540, 1262, t, tl, 'TERLEPAS!', DARAH, 104, -3) : '');
}
function s3(t, w) {                          // macam hutang, makin menimbun
  const ht = w(2), a = w(3), s1a = w(5), b = w(6), s2a = w(8), ll = w(10), mn = w(11);
  let s = langit();
  if (t < a - .06) {
    const sq = 1 + .05 * Math.sin(t * 12);
    s += bigSack(540, 1250, 1.5 * pop(t + .1, 0, .22) * (1 + .1 * punch(t, ht)), ['HUTANG', 'SOLAT'], RED, '#C9473A', sq, 78) + burst(540, 960, t, ht, YEL, 380, 28);
    return s + pasang(t, .82, 'surprised', 'surprised', tunjuk(t), tunjuk(t, .3), hop(t, 12, 16), hop(t + .1, 12, 16), 130, 950);
  }
  if (t < ll - .06) {
    s += jatuhK(t, a, 540, 1250, 0, 380) + jatuhK(t, b, 540, 1150, 2, 380, -2) + burst(540, 1250, t, a, YEL, 240, 20) + burst(540, 1150, t, b, YEL, 240, 20);
    const n = t > s2a - .05 ? 2 : t > s1a - .05 ? 1 : 0, h = n > 1 ? s2a : s1a;
    if (n) s += G(540, 740, (t < h ? .9 : hentak(t, h)), `<circle r="185" fill="${n > 1 ? DARAH : JINGGA}" stroke="${INK}" stroke-width="16"/><circle r="158" fill="none" stroke="#fff" stroke-width="8"/>` + T(0, 60, n, 230, '#fff') + T(0, 122, 'HUTANG', 52, '#fff')) + burst(540, 740, t, h, YEL, 250, 24);
    return s + pasang(t, .84, 'surprised', n > 1 ? 'surprised' : 'sad', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, shake(t, b, 16), shake(t, a, 16), 150, 930);
  }
  const x = t > mn - .05;
  s += merahL(.14 + .07 * Math.sin(t * 13)) + timbun(t, 2, 1256);
  for (let i = 2; i < 16; i++) s += jatuhK(t, ll + .02 + (i - 2) * .062, i % 2 ? 684 : 396, 1256 - Math.floor(i / 2) * 98, (i * 2 + 1) % 5, 276, Math.sin(i * 5) * 2.4);
  s += pasang(t, .84, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, shake(t, mn, 22), shake(t, mn, 22), 128, 952) + airmata(128, 1366, .84, t, mn) + airmata(952, 1366, .84, t, mn);
  return s + (x ? cop(540, 860, t, mn, 'MENIMBUN!', DARAH, 128, -6) : '');
}
function s4(t, w) {                          // buntu, tak buat langsung
  const bn = w(2), bu = w(6), nk = w(7), mn = w(10), ll = w(11), tk = w(12), lg = w(14);
  let s = langit();
  if (t < nk - .06) {
    const x = t > bu - .05;
    s += merahL(.1) + timbun(t, 16, 1256, .8);
    s += pasang(t, .84, x ? 'tired' : 'surprised', x ? 'tired' : 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, shake(t, bu, 18), 0, 128, 952) + burst(540, 860, t, bn, YEL, 380, 26);
    return s + (x ? cop(540, 860, t, bu, 'BUNTU!', DARAH, 150, -6) : '');
  }
  if (t < ll - .06) {                        // seorang diri dengan tanda soal, papan arah
    s += G(800, 1290, pop(t, nk - .06, .2), `<path d="M0,40 V-560" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M0,40 V-560" stroke="#B57B4B" stroke-width="20" stroke-linecap="round"/>` + [['SUBUH?', -500, 1], ['ZOHOR?', -360, -1], ['ISYAK?', -220, 1]].map(([n, y, k]) => `<g transform="translate(${k * 24},${y}) rotate(${f(Math.sin(t * 6 + y) * 3)})"><path d="M${-k * 170},-54 H${k * 130} L${k * 195},0 L${k * 130},54 H${-k * 170} Z" fill="${YEL}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>${T(-k * 10, 22, n, 62, INK)}</g>`).join(''));
    s += abg({ x: 320, y: 1366, s: 1.02, expr: 'surprised', look: [Math.sin(t * 7), -.5], ...pegang, tilt: Math.sin(t * 7) * 7 }) + soal(t, [[150, 620, 84], [330, 520, 100], [520, 640, 80]]);
    return s + (t > mn - .05 ? cop(540, 455, t, mn, 'DARI MANA?', BIRU, 104, -3) : '');
  }
  const x = t > tk - .05;                    // sejadah bergulung, bersawang
  s += `<rect x="-200" y="-200" width="1480" height="1800" fill="#2B3350" opacity=".34"/>` + timbun(t, 6, 1120) + gulung(540, 1330, 1.25) + sarang(318, 1212, 1) + sarang(276, 876, .8);
  s += pasang(t, .82, 'tired', 'tired', { front: [22, 190, -1], back: [-22, 190, 1], tilt: 7 }, { front: [22, 190, -1], back: [-22, 190, 1], tilt: 7 }, 0, 0, 130, 950) + [0, 1, 2].map(i => { const q = (t * .5 + i / 3) % 1; return `<g opacity="${f((1 - q) * 10) / 10}">` + T(190 + q * 90 + i * 8, 800 - q * 170, 'Z', 60 + q * 44, '#fff', `stroke="${INK}" stroke-width="16" paint-order="stroke" stroke-linejoin="round"`) + `</g>`; }).join('');
  return s + (x ? cop(540, 520, t, tk, 'TAK BUAT', DARAH, 120, -4) : '') + (t > lg - .05 ? cop(540, 716, t, lg, 'LANGSUNG!', DARAH, 120, 2) : '');
}
function s5(t, w) {                          // caranya: fardu semasa dulu, kemudian qada
  const sn = w(2), lp = w(4), zh = w(6), hn = w(7), ss = w(10), qd = w(11), z2 = w(13), lm = w(15);
  let s = langit();
  if (t < lp - .06) {
    const x = t > sn - .05;
    s += surau(540, 1184, .72) + G(540, 640, 1.25 * pop(t + .1, 0, .22) * (1 + .1 * punch(t, sn)), `<path d="M-46,86 Q-48,40 -78,10 A104,104 0 1 1 78,10 Q48,40 46,86 Z" fill="${YEL}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><rect x="-46" y="88" width="92" height="50" rx="12" fill="#D5DCE4" stroke="${INK}" stroke-width="11"/><path d="M-14,82 V24 Q-14,2 0,2 Q14,2 14,24 V82" stroke="${INK}" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`, Math.sin(t * 5) * 5) + burst(540, 600, t, sn, YEL, 230, 24);
    s += pasang(t, .84, 'grin', 'grin', x ? cheer(t, 13) : tunjuk(t), x ? cheer(t + .1, 13) : tunjuk(t, .3), hop(t, 12, 26), hop(t + .1, 12, 26), 160, 920);
    return s + (x ? cop(540, 1262, t, sn, 'SENANG JE!', GREEN, 110, -3) : '');
  }
  s += surau(540, 1184, .5) + jemaah(t, .78, { ...qiyam }, 'smile', 285, 795);
  s += kadS(290, 575, .86 * pop(t, zh - .1, .2) * (1 + .06 * punch(t, hn)), '1', 'SOLAT FARDU', 'ZOHOR', 'HARI NI', BIRU, -3, pop(t, ss - .3, .2)) + burst(268, 560, t, zh, YEL, 260, 22);
  s += kadS(792, 575, .86 * pop(t, qd - .1, .2) * (1 + .06 * punch(t, z2) + .06 * punch(t, lm)), '2', 'SOLAT QADA', 'ZOHOR', 'YANG LAMA', GREEN, 3, pop(t, lm + .1, .2)) + burst(812, 560, t, qd, YEL, 260, 22);
  s += G(541, 575, .86 * pop(t, ss - .06, .18) * (1 + .06 * Math.sin(t * 12)), `<circle r="62" fill="${YEL}" stroke="${INK}" stroke-width="12"/><path d="M-26,0 H22 M4,-22 L28,0 L4,22" stroke="${INK}" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
  return s + confetti(t, lm + .1, 30, 540, 760);
}
function s6(t, w) {                          // 5 sehari, 150 sebulan
  const lw = w(1), mt = w(3), sh = w(5), lm = w(6), sl = w(8), sb = w(9), sr = w(10);
  let s = langit();
  if (t < sh - .06) {
    for (let i = 0; i < 5; i++) { const h = lw - .1 + i * (mt - lw + .25) / 4; s += barisW(540, 446 + i * 122, pop(t, h - i * .02, .2), i, 1, pop(t, h + .12, .2), '+1 QADA'); }
    return s + jemaah(t, .5, tunjuk(t), 'grin', 150, 930, 1372, [.3, -.6]);
  }
  const n = Math.round(150 * easeOut(seg(t, sr - .05, sr + .75)));
  s += surau(540, 1184, .5);
  s += hargaBesar(540, 490, pop(t, sh - .06, .2) * (1 + .08 * punch(t, lm)), t > lm - .05 ? '5 QADA' : 'SEHARI', BIRU, t > lm - .05 ? 'SETIAP HARI' : 'BERAPA DAPAT?', -2) + burst(540, 490, t, lm, YEL, 400, 26) + betul(890, 590, pop(t, sl - .05, .2), 64);
  if (t > sb - .06) s += hargaBesar(540, 800, pop(t, sb - .06, .2) * (1 + .1 * punch(t, sr + .75)), t > sr - .06 ? n + ' QADA' : 'SEBULAN', GREEN, '5 SEHARI × 30 HARI', 2) + burst(540, 800, t, sr, YEL, 420, 30) + confetti(t, sr + .3, 56, 540, 820);
  return s + pasang(t, .58, 'grin', 'grin', cheer(t, 13), cheer(t + .1, 13), hop(t, 12, 30), hop(t + .1, 12, 30), 170, 910);
}
function s7(t, w) {                          // anggaran; haid
  const br = w(2), by = w(3), bt = w(4), ag = w(5), qd = w(7), yk = w(9), ck = w(11), wh = w(12), hd = w(13), tk = w(14), q2 = w(16);
  let s = langit();
  if (t < bt - .06) {
    s += timbun(t, 8, 1256, .8) + soal(t, [[330, 720, 86], [750, 720, 86], [540, 680, 110]]);
    return s + pasang(t, .84, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 11, 12), hop(t + .1, 11, 12), 128, 952) + (t > br - .05 ? cop(540, 440, t, br, 'BERAPA BANYAK?', DARAH, 88, -3) : '');
  }
  if (t < wh - .06) {                        // buku nota anggaran + bar sampai yakin
    const x = t > yk - .05, q = easeIO(seg(t, qd - .1, yk));
    let g = `<rect x="-300" y="-262" width="630" height="590" rx="26" fill="#000" opacity=".15"/>` + kotak(620, 570, '#FFFDF6', INK, 26, 13) + `<path d="M-310,-180 V-259 q0,-26 26,-26 H284 q26,0 26,26 V-180 Z" fill="${BIRU}" stroke="${INK}" stroke-width="13"/>` + T(0, -210, 'ANGGARAN', 70, '#fff');
    WAKTU.forEach(([n, c], i) => { const Y = -122 + i * 82, p = easeOut(seg(t, ag - .15 + i * .07, ag + .3 + i * .07)); g += `<text x="-272" y="${Y + 17}" font-size="48" font-weight="700" fill="${INK}" font-family="${FONT}">${n}</text><rect x="-20" y="${Y - 24}" width="290" height="48" rx="24" fill="#E9E3D6"/><rect x="-20" y="${Y - 24}" width="${f(Math.max(48, [250, 150, 200, 120, 180][i] * p))}" height="48" rx="24" fill="${c}" stroke="${INK}" stroke-width="7"/>`; });
    s += G(540, 640, pop(t, bt - .06, .2) * (1 + .05 * punch(t, ag)), g, -1.5);
    if (t < qd) s += pen(780 + Math.sin(t * 16) * 26, 800 + Math.cos(t * 13) * 20, 24, 1.3);
    if (t > qd - .1) s += G(540, 1040, pop(t, qd - .1, .2), kotak(840, 130, '#fff', INK, 40, 14) + `<rect x="-396" y="-41" width="${f(792 * Math.max(.1, q))}" height="82" rx="24" fill="${x ? '#2EB872' : JINGGA}"/>` + T(0, 22, x ? 'YAKIN DAH CUKUP!' : 'TERUSKAN QADA...', 62, INK, `stroke="#fff" stroke-width="13" paint-order="stroke" stroke-linejoin="round"`)) + burst(540, 1040, t, yk, YEL, 420, 26);
    return s + pasang(t, .56, x ? 'grin' : 'confident', x ? 'grin' : 'confident', x ? cheer(t, 13) : tunjuk(t), x ? cheer(t + .1, 13) : tunjuk(t, .3), hop(t, 12, x ? 26 : 8) + 12, hop(t + .1, 12, x ? 26 : 8) + 12, 120, 960) + (x ? confetti(t, yk, 34, 540, 900) : '');
  }
  const x = t > tk - .05;                    // solat waktu haid tidak diqada
  let c = `<rect x="-250" y="-225" width="530" height="520" rx="36" fill="#000" opacity=".15"/>` + kotak(520, 500, '#fff', INK, 36, 13) + `<path d="M-260,-130 V-214 q0,-36 36,-36 H224 q36,0 36,36 V-130 Z" fill="#E77A93" stroke="${INK}" stroke-width="13"/>` + [-130, 130].map(k => `<rect x="${k - 15}" y="-288" width="30" height="82" rx="15" fill="#D5DCE4" stroke="${INK}" stroke-width="9"/>`).join('') + T(0, -164, 'WAKTU HAID', 66, '#fff');
  for (let i = 0; i < 20; i++) { const X = -196 + (i % 5) * 98, Y = -76 + Math.floor(i / 5) * 82, h = i >= 6 && i <= 12; c += `<rect x="${X - 38}" y="${Y - 30}" width="76" height="62" rx="14" fill="${h ? '#F7B8C6' : '#F1ECE2'}" stroke="${h ? '#E77A93' : '#D9D2C5'}" stroke-width="6"/>`; }
  s += G(600, 740, pop(t, wh - .06, .2) * 1.12 * (1 + .06 * punch(t, hd)), c, 2) + burst(600, 740, t, hd, YEL, 380, 26);
  s += kak({ x: 190, y: 1370 + hop(t, 11, x ? 20 : 8), s: .98, expr: x ? 'grin' : 'smile', look: [.8, -.4], ...tunjuk(t) });
  return s + (x ? cop(600, 1150, t, tk, 'TAK PERLU QADA', GREEN, 82, -4) + betul(850, 980, pop(t, q2, .2), 84) : '');
}
function s8(t, w) {                          // jaga solat baru, taubat, istiqamah
  const pt = w(1), sl = w(2), jg = w(5), tg = w(6), tb = w(8), is = w(10), sk = w(11), ta = w(13);
  let s = langit();
  if (t < sl - .06) return s + amaran(540, 800, 1.35 * pop(t + .1, 0, .2) * (1 + .1 * punch(t, pt)), Math.sin(t * 12) * 4) + burst(540, 800, t, pt, YEL, 380, 28) + pasang(t, .82, 'surprised', 'surprised', { ...pegang, tilt: goyang(t) }, { ...pegang, tilt: goyang(t + 1) }, hop(t, 12, 14), hop(t + .1, 12, 14), 160, 920) + cop(540, 1262, t, .02, 'PALING PENTING!', DARAH, 83, -3);
  if (t < tb - .06) {
    const x = t > jg - .05;
    s += surau(540, 1184, .5) + jemaah(t, .78, { ...qiyam }, 'smile', 200, 880);
    s += jamD(540, 505, .82 * pop(t, sl - .06, .2) * (1 + .06 * punch(t, jg)), t * 420) + burst(540, 505, t, jg, YEL, 230, 26);
    return s + (x ? cop(540, 770, t, jg, 'JANGAN TINGGAL', DARAH, 84, -2) : papan(540, 770, pop(t, sl, .2), 'SOLAT HARI NI', BIRU, 76, -2)) + (t > tg - .02 ? cop(540, 1010, t, tg + .02, 'LAGI!', DARAH, 104, 4) : '');
  }
  const x = t > sk - .05;
  s += surau(540, 1184, .6) + jemaah(t, .78, x ? cheer(t, 10) : doa(t), x ? 'grin' : 'smile', 200, 880, 1366 + (x ? hop(t, 10, 14) : 0), x ? [0, -.5] : [0, -.8]);
  s += cop(540, 440, t, tb, 'TAUBAT', GREEN, 92, -3) + (t > is - .05 ? cop(540, 598, t, is, 'ISTIQAMAH', BIRU, 92, 2) : '');
  return s + (x ? G(540, 758, hentak(t, sk), kotak(860, 142, YEL, INK, 34, 13) + T(0, 27, 'SIKIT-SIKIT PUN OK!', 76, INK), -2) + burst(540, 758, t, sk, YEL, 420, 26) + confetti(t, ta, 44, 540, 1050) : '');
}
function s9(t, w) {                          // mula dengan satu; simpan, kongsi, follow
  const ml = w(2), st = w(4), sv = w(6) + .1, ko = w(9) + .1, kl = w(11), jl = w(13), fo = w(15) + .12;
  let s = langit();
  if (t < w(6) - .1) {
    const x = t > st - .05, h = hop(t, 12, x ? 30 : 12), k = 1 + .08 * punch(t, st);
    s += surau(540, 1184, .6) + sejadah(540, 1378, 1.1) + kakS({ x: 885, y: 1366 + hop(t + .1, 12, 22), s: .74, flip: true, expr: 'grin', look: [.8, -.6], ...(x ? cheer(t + .1, 13) : tunjuk(t, .3)) });
    s += abgS({ x: 540, y: 1366 + h, s: .94, expr: 'grin', look: [0, -.8], front: [70, -166, 1], back: [-70, -166, -1] }) + G(540, 650 + h, 1.2 * k, kotak(400, 130, GREEN, INK, 26, 11) + T(0, 30, 'QADA 1', 88, '#fff'), Math.sin(t * 8) * 2);
    return s + burst(540, 676, t, st, YEL, 330, 26) + cop(540, 440, t, ml, 'MULA HARI NI!', DARAH, 88, -3) + (x ? confetti(t, st, 46, 540, 700) : '');
  }
  const t0 = w(6) - .1, a = t > sv, b = t > ko, on = t > fo;
  s += confetti(t, sv, 30, 540, 900) + confetti(t, fo, 60, 540, 800);
  const y0 = 860 + (1 - easeOut(seg(t, t0, t0 + .22))) * 900;
  const tb = (Y, ada, h, txt, ik, col) => G(0, Y, 1 + .14 * punch(t, h, 1, 7), `<rect x="-232" y="-72" width="464" height="144" rx="32" fill="${ada ? '#2EB872' : col}" stroke="${INK}" stroke-width="11"/><g transform="translate(-152,0)">${ik}</g>${T(56, 24, txt, 66, ada ? '#fff' : INK)}`);
  let p = `<rect x="-282" y="-470" width="580" height="960" rx="66" fill="#000" opacity=".16"/>` + kotak(564, 940, INK, INK, 64, 8) + `<rect x="-258" y="-446" width="516" height="892" rx="44" fill="#fff"/><rect x="-66" y="-430" width="132" height="30" rx="15" fill="${INK}"/>`;
  p += `<circle cy="-286" r="92" fill="#1B2A4A" stroke="${YEL}" stroke-width="10"/><g transform="translate(-10,-222) scale(.25)">${surau(0, 0, 1)}</g><rect x="-120" y="-172" width="240" height="26" rx="13" fill="#D9D2C5"/>`;
  p += G(0, -72, 1 + .16 * punch(t, fo, 1, 7) + (t > jl && !on ? .05 * Math.sin(t * 14) : 0), `<rect x="-205" y="-56" width="410" height="112" rx="56" fill="${on ? GREEN : MERAH}" stroke="${INK}" stroke-width="10"/>${T(0, 22, on ? '✓ FOLLOWING' : '+ FOLLOW', on ? 50 : 64, '#fff')}`);
  p += tb(100, a, sv, a ? 'DISIMPAN' : 'SIMPAN', `<path d="M-30,-42 H30 V42 L0,16 L-30,42 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`, YEL).replace('font-size="66"', `font-size="${a ? 58 : 66}"`);
  p += tb(280, b, ko, 'KONGSI', `<path d="M4,-42 L46,-4 L4,34 V12 Q-28,10 -44,38 Q-42,-16 4,-20 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`, '#8FC7F5');
  s += G(540, y0, .98, p) + burst(540, 958, t, sv, YEL, 300, 20) + burst(540, 1134, t, ko, YEL, 300, 20) + burst(540, 790, t, fo, YEL, 280, 20);
  const q1 = easeOut(seg(t, t0, sv)), q2 = easeIO(seg(t, sv + .25, ko)), q3 = easeIO(seg(t, kl, fo));
  const px = lerp(lerp(960, 690, q1), 640, q3), py = lerp(lerp(lerp(1300, 990, q1), 1166, q2), 830, q3);
  const g = i => (on || (a && t < sv + .5) || (b && t < ko + .5)) ? cheer(t + i * .1, 13) : { front: [112, -60 + Math.sin(t * 10 + i) * 16, -1] };
  s += abgS({ x: 135, y: 1372 + hop(t, 10, on ? 26 : 10), s: .56, expr: 'grin', look: [.7, -.5], ...g(0) }) + kakS({ x: 945, y: 1372 + hop(t + .15, 10, on ? 26 : 10), s: .55, flip: true, expr: 'grin', look: [.7, -.5], ...g(1) });
  return s + jari(px, py, Math.min(clamp((t - t0) * 8), 1 - seg(t, fo + .35, fo + .55)));
}

// Beg kuning dan buku panduan umum (bukan kulit buku sebenar mana-mana penerbit)
const begK = (x, y, p, sq = 1) => p <= 0 ? '' : `<g transform="translate(${f(x)},${f(y)}) scale(${f(p * (2 - sq) * 1000) / 1000},${f(p * sq * 1000) / 1000})"><path d="M-88,-300 V-350 a88,88 0 0 1 176,0 V-300" fill="none" stroke="${INK}" stroke-width="46" stroke-linecap="round"/><path d="M-88,-300 V-350 a88,88 0 0 1 176,0 V-300" fill="none" stroke="#E8A317" stroke-width="22" stroke-linecap="round"/><path d="M-178,-300 H178 L206,-34 Q208,0 172,0 H-172 Q-208,0 -206,-34 Z" fill="${YEL}" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/><path d="M-92,-196 Q-88,-100 0,-100 Q88,-100 92,-196" fill="none" stroke="#fff" stroke-width="28" stroke-linecap="round"/></g>`;
const bukuP = (x, y, p, rot = 0) => G(x, y, p, `<path d="M-150,-190 H140 q22,0 22,22 V196 H-128 q-22,0 -22,-22 Z" fill="#fff" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/><path d="M-150,-202 H128 V172 H-150 Z" fill="${GREEN}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/><path d="M-116,-202 V172" stroke="${INK}" stroke-width="8"/><g transform="translate(6,146) scale(.24)">${surau(0, 0, 1)}</g>` + T(8, -118, 'PANDUAN', 46, '#fff') + T(8, -48, 'SOLAT', 68, YEL), rot);
const anakP = (x, y, p, col = DARAH) => G(x, y, p, `<path d="M-34,-120 H34 V10 H86 L0,116 L-86,10 H-34 Z" fill="${col}" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/>`, 38);
function s10(t, w) {                         // CTA: tekan beg kuning, buku panduan solat
  const dt = w(3), lj = w(5), tk = w(7), bg = w(8) + .1, ad = w(10), bk = w(11), so = w(13);
  let s = langit();
  if (t < tk - .06) {
    s += surau(540, 1184, .72) + soal(t, [[300, 700, 92], [780, 700, 92], [540, 640, 120]]);
    s += abgS({ x: 165, y: 1366 + hop(t, 11, 14), s: .84, expr: 'surprised', look: [.6, -.7], ...tunjuk(t) }) + kakS({ x: 915, y: 1366 + hop(t + .1, 11, 14), s: .84, flip: true, expr: 'smile', look: [.6, -.7], ...tunjuk(t, .3) });
    return s + (t > dt - .05 ? cop(540, 450, t, dt, 'NAK TAHU LAGI?', BIRU, 88, -3) + burst(540, 450, t, lj, YEL, 420, 24) : '');
  }
  const tap = t > bg, x = t > ad - .05, u = x ? backOut(clamp((t - ad + .05) / .3)) : 0;
  s += surau(790, 1184, .5);
  s += abgS({ x: 720, y: 1366 + hop(t, 12, tap ? 24 : 10), s: .72, flip: true, expr: 'grin', look: [.8, -.3], ...(so < t ? cheer(t, 13) : tunjuk(t)) }) + kakS({ x: 945, y: 1366 + hop(t + .1, 12, tap ? 24 : 10), s: .72, flip: true, expr: 'grin', look: [.8, -.3], ...(so < t ? cheer(t + .1, 13) : tunjuk(t, .3)) });
  if (x) s += bukuP(345, lerp(1040, 772, u), .55 + .6 * Math.min(u, 1) + .06 * punch(t, bk) + .06 * punch(t, so), -5 + Math.sin(t * 5) * 2);   // buku keluar dari beg
  s += begK(345, 1236, 1.02 * pop(t, tk - .06, .2) * (1 + .12 * punch(t, bg, 1, 7)), 1 + .02 * Math.sin(t * 12)) + burst(345, 1080, t, bg, YEL, 280, 24);
  s += anakP(168 - Math.abs(Math.sin(t * 7)) * 22, 1262 + Math.abs(Math.sin(t * 7)) * 28, pop(t, bg, .2));                                       // arah beg kuning dalam TikTok: bawah kiri
  s += cop(540, 440, t, tk, 'TEKAN BEG KUNING', DARAH, 80, -2);
  if (t > so - .05) s += confetti(t, so, 50, 400, 760);
  const a = easeOut(seg(t, tk - .05, bg));
  return s + jari(lerp(760, 385, a), lerp(1320, 1090, a), Math.min(clamp((t - tk + .1) * 8), 1 - seg(t, ad - .1, ad + .1)));
}

/* ---------- kad atas: [indeks perkataan, html] ---------- */
const two = (a, b, col) => `<div style="font-size:${Math.min(56, Math.floor(860 / a.length))}px">${a}</div><div style="font-size:${Math.min(98, Math.floor(860 / b.length))}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('RAMAI ANGGAP', 'BENDA BIASA', DARAH)], [3, () => two('ADA YANG DAH', 'LAMA TINGGAL', DARAH)], [7, () => two('JANGAN INGAT', 'DIA HILANG', DARAH)], [14, () => two('SOLAT FARDU', 'WAJIB GANTI!', DARAH)]],
  [[-1, () => two('APA MAKSUD', 'QADA?', BIRU)], [4, () => two('GANTI SOLAT', 'YANG TERLEPAS', GREEN)]],
  [[-1, () => two('BAYANGKAN', 'MACAM HUTANG', DARAH)], [3, () => two('SUBUH TERLEPAS', 'HUTANG 1', JINGGA)], [6, () => two('ASAR TERLEPAS', 'HUTANG 2', DARAH)], [10, () => two('KALAU DIBIAR', 'MENIMBUN!', DARAH)]],
  [[-1, () => two('DAH BANYAK', 'JADI BUNTU', DARAH)], [7, () => two('NAK MULA', 'MACAM MANA?', BIRU)], [11, () => two('AKHIRNYA', 'TAK MULA!', DARAH)]],
  [[-1, () => two('CARA QADA', 'YANG MUDAH', GREEN)], [4, () => two('LEPAS FARDU', 'SAMBUNG QADA', GREEN)]],
  [[-1, () => two('SETIAP WAKTU', 'TAMBAH SATU', BIRU)], [5, () => two('KALAU BUAT', 'SETIAP HARI', GREEN)]],
  [[-1, () => two('TAK INGAT', 'JUMLAHNYA?', DARAH)], [4, () => two('BUAT', 'ANGGARAN', BIRU)], [12, () => two('UNTUK', 'WANITA', '#D65A78')]],
  [[-1, () => two('JANGAN LUPA', 'YANG INI!', DARAH)], [2, () => two('JAGA SOLAT', 'YANG BARU', BIRU)], [8, () => two('SAMBIL QADA', 'TAUBAT JUGA', GREEN)]],
  [[-1, () => two('JOM', 'MULA SATU!', GREEN)], [6, () => two('UNTUK PERINGATAN', 'SIMPAN VIDEO', BIRU)], [9, () => two('AJAK', 'KELUARGA', GREEN)], [13, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH)]],
  [[-1, () => two('NAK DETAIL', 'LEBIH LANJUT?', BIRU)], [7, () => two('BUKU PANDUAN', 'DI BEG KUNING', '#C77A12')]],
];
const CAPS = [
  [[0, 'Pernah tinggal'], [2, '<b>SOLAT?</b>'], [3, '<b>Sekali?</b>'], [4, '<b>Sebulan?</b>'], [5, '<b>BERTAHUN-TAHUN?</b>'], [7, 'Jangan ingat'], [9, 'dia <b>HILANG</b>'], [11, 'macam tu je!'], [14, '<b>KENA QADA!</b>']],
  [[0, '<b>QADA</b> maksudnya'], [2, '<b>GANTI BALIK</b>'], [4, 'solat <b>FARDU</b>'], [6, 'yang kita dah'], [9, '<b>TERLEPAS!</b>']],
  [[0, 'Bayangkan'], [1, 'macam <b>HUTANG!</b>'], [3, '<b>Subuh</b> terlepas'], [5, '<b>SATU!</b>'], [6, '<b>Asar</b> terlepas'], [8, '<b>SATU LAGI!</b>'], [10, 'Lama-lama'], [11, '<b>MENIMBUN!</b>']],
  [[0, 'Bila dah'], [2, '<b>banyak sangat</b>'], [4, 'kita pun'], [6, '<b>BUNTU!</b>'], [7, 'Nak mula'], [9, '<b>DARI MANA?</b>'], [11, 'Last-last'], [12, 'tak buat'], [14, '<b>LANGSUNG!</b>']],
  [[0, 'Padahal caranya'], [2, '<b>SENANG JE!</b>'], [4, 'Lepas solat'], [6, '<b>Zohor hari ni</b>'], [9, 'terus sambung'], [11, '<b>QADA SATU</b>'], [13, 'Zohor yang <b>LAMA!</b>']],
  [[0, 'Buat <b>5 WAKTU</b>'], [3, 'macam tu!'], [5, 'Sehari'], [6, '<b>5 HUTANG</b>'], [8, 'selesai!'], [9, 'Sebulan'], [10, '<b>150!</b>']],
  [[0, 'Tak ingat'], [2, '<b>BERAPA BANYAK?</b>'], [4, 'Buat <b>ANGGARAN</b>'], [6, 'dan qada'], [8, '<b>SAMPAI YAKIN</b>'], [10, 'dah cukup!'], [12, 'Waktu <b>HAID</b>'], [14, '<b>TAK PERLU</b> qada!']],
  [[0, '<b>PALING PENTING!</b>'], [2, 'Solat yang <b>BARU</b>'], [5, '<b>JANGAN</b> tinggal lagi!'], [8, '<b>TAUBAT</b>'], [9, 'dan <b>ISTIQAMAH!</b>'], [11, '<b>Sikit-sikit</b>'], [12, 'pun tak apa!']],
  [[0, 'Hari ni, mula'], [3, 'dengan <b>SATU</b> dulu!'], [6, '<b>SIMPAN</b> video ni'], [9, '<b>KONGSI</b> dengan'], [11, '<b>keluarga</b>'], [13, 'Jangan lupa'], [15, '<b>FOLLOW</b> tau!']],
  [[0, 'Kalau nak tahu'], [3, '<b>DETAIL</b>'], [4, 'lebih lanjut'], [6, 'boleh <b>TEKAN</b>'], [8, '<b>BEG KUNING!</b>'], [10, 'Ada <b>BUKU</b>'], [12, '<b>PANDUAN SOLAT!</b>']],
];
const UMUM = 'Panduan umum. Untuk keadaan anda, rujuk ustaz<br>atau pejabat agama negeri.';
const DISC = ['Mengikut pandangan majoriti ulama,<br>termasuk mazhab Syafi\'i.', 'Contoh sahaja. Waktu yang terlepas<br>berbeza bagi setiap orang.', 'Perumpamaan untuk mudah faham.', 'Tinggal tanpa keuzuran syarie?<br>Qada perlu disegerakan.', 'Qada boleh dibuat pada bila-bila masa.<br>Rakaatnya sama seperti solat asal.', 'Contoh kiraan: 5 qada sehari × 30 hari = 150.<br>Tiada had maksimum sehari.', 'Solat waktu haid tidak diqada.<br>Puasa Ramadan yang tertinggal tetap perlu diqada.', UMUM, UMUM, 'Buku panduan solat ada di beg kuning.'];
const HITS = [[0, 2, 3, 4, 6, 10, 14, 15], [0, 2, 5, 9], [2, 3, 5, 6, 8, 11], [2, 6, 10, 12, 14], [2, 6, 11, 13, 15], [1, 6, 8, 10], [2, 5, 9, 13, 14], [1, 5, 8, 10, 11], [2, 4, 6, 9, 15], [3, 8, 11, 13]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
const WORDS = [16, 10, 12, 15, 16, 13, 17, 15, 17, 14];
