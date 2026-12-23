// Lot lidi lawan kongsi nama. Setiap aksi diikat pada masa perkataan: w(i) = saat perkataan ke-i dalam babak itu.

/* ---------- watak ---------- */
const zul = o => man({ shirt: '#3FA7A0', pants: '#3B4252', ...o }).svg;                 // pembeli lot lidi
const amanah = o => man({ shirt: UNGU, pants: '#3D3557', misai: '#3B332D', hat: 'songkok', ...o }).svg;
const mira = o => woman({ hijab: '#F3B6C2', hijabD: '#DB93A3', skirt: '#3A5A8C', ...o }).svg;
const ali = o => man({ shirt: '#4C8FD6', pants: '#3B4252', ...o }).svg;
const siti = o => woman({ hijab: '#6CC7B4', hijabD: '#48A391', skirt: '#C98F45', ...o }).svg;
const TIGA = [mira, ali, siti], NAMA3 = ['MIRA', 'ALI', 'SITI'], WARNA3 = ['#C75B7A', BIRU, '#2E8B7A'];

/* ---------- alat ---------- */
const silang = (x, y, p, s = 1) => G(x, y, p * s, `<path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="${INK}" stroke-width="54" stroke-linecap="round"/><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="${DARAH}" stroke-width="32" stroke-linecap="round"/>`);
const hati = (x, y, s, teks) => G(x, y, s, `<path d="M0,120 C-240,-40 -160,-200 0,-88 C160,-200 240,-40 0,120 Z" fill="${RED}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>${T(0, 12, teks || '', 66, '#fff')}`);
const kilat = (x, y, s, rot) => G(x, y, s, `<path d="M18,-150 L-62,20 H-8 L-34,150 L66,-34 H8 L52,-150 Z" fill="${YEL}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>`, rot);
const lantai = (col = '#EAD9B8') => `<rect y="1180" width="1080" height="220" fill="${col}"/><path d="M0,1180 H1080" stroke="${INK}" stroke-width="7"/>`;
const pening = { front: [36, -96, 1], back: [-36, -96, -1] };           // dua tangan pegang kepala
// Geran dengan baris bebas: { n: nama, v: teks kanan, p: muncul, col, teks, ikon, garis: putus-putus }
function geranB(x, y, s, rot, rows) {
  const H = 230 + rows.length * 92, a = -H / 2;
  let g = `<rect x="${-222}" y="${a + 10}" width="460" height="${H}" rx="18" fill="#000" opacity=".16"/>` + kotak(460, H, '#FFFBEF', INK, 18, 10) + `<rect x="-210" y="${a + 20}" width="420" height="${H - 40}" rx="10" fill="none" stroke="#C9A24B" stroke-width="5"/>`;
  g += `<circle cy="${a + 66}" r="26" fill="${YEL}" stroke="${INK}" stroke-width="6"/>` + star(0, a + 66, 18, '#fff') + T(0, a + 142, 'GERAN TANAH', 52, INK) + `<path d="M-180,${a + 164} H180" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  rows.forEach((r, i) => {
    const b = { p: 1, col: '#F3ECD9', teks: INK, v: '', ikon: '', z: 44, ...r };
    if (b.p > 0) g += `<g transform="translate(0,${a + 222 + i * 92}) scale(${f(b.p * 100) / 100})"><rect x="-192" y="-38" width="384" height="76" rx="14" fill="${b.col}" stroke="${b.garis ? DARAH : INK}" stroke-width="${b.garis ? 7 : 5}" ${b.garis ? 'stroke-dasharray="16 11"' : ''}/>` +
      (b.v || b.ikon ? `<text x="-170" y="${b.z * .36}" font-size="${b.z}" font-weight="700" fill="${b.teks}" font-family="${FONT}">${b.n}</text>` : T(0, b.z * .36, b.n, b.z, b.teks)) + (b.v ? T(132, 17, b.v, 50, b.vc || DARAH) : '') + (b.ikon ? `<g transform="translate(152,0)">${b.ikon}</g>` : '') + `</g>`;
  });
  return G(x, y, s, g, rot);
}
// Sebidang tanah condong, n lot; q = kemajuan garisan 0..1; isi(i) dilukis di tengah setiap lot
function petak(x, y, s, n, q, isi = () => '', putus = true) {
  const X = (u, v) => f(lerp(lerp(-400, 400, u), lerp(-300, 300, u), 1 - v)), Y = v => f(-150 + v * 300), hijau = ['#9BD586', '#B7E08F', '#8FD0A2', '#C6E59A', '#A5D98B', '#BFE58C'];
  let g = `<path d="M-400,150 V196 H400 V150 Z" fill="#8A5A3B" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><path d="M-300,-150 H300 L400,150 H-400 Z" fill="#9BD586"/>`;
  for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n; if (q > a) g += `<path d="M${X(a, 0)},${Y(0)} L${X(b, 0)},${Y(0)} L${X(b, 1)},${Y(1)} L${X(a, 1)},${Y(1)} Z" fill="${hijau[i % 6]}"/>`; }
  for (let i = 1; i < n; i++) { const a = i / n, p = clamp((q - a + 1 / n) * n); if (p > 0) g += `<path d="M${X(a, 0)},${Y(0)} L${X(a, p)},${Y(p)}" stroke="#fff" stroke-width="11" ${putus ? 'stroke-dasharray="24 14"' : ''}/>`; }
  g += `<path d="M-300,-150 H300 L400,150 H-400 Z" fill="none" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`;
  for (let i = 0; i < n; i++) g += `<g transform="translate(${f(((i + .5) / n - .5) * 700)},0)">${isi(i)}</g>`;
  return G(x, y, s, g);
}
const geranN = (x, y, p, i, rot = 0) => G(x, y, p, kotak(230, 290, '#FFFBEF', INK, 14, 9) + `<rect x="-103" y="-133" width="206" height="266" rx="8" fill="none" stroke="#C9A24B" stroke-width="4"/><circle cy="-88" r="23" fill="${YEL}" stroke="${INK}" stroke-width="5"/>${star(0, -88, 16, '#fff')}${T(0, -20, 'GERAN', 48, INK)}<rect x="-94" y="16" width="188" height="86" rx="12" fill="${WARNA3[i]}" stroke="${INK}" stroke-width="6"/>${T(0, 76, NAMA3[i], 52, '#fff')}`, rot);
const kanta = (x, y, s, rot = 0) => `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${s})"><path d="M52,52 L128,128" stroke="${INK}" stroke-width="44" stroke-linecap="round"/><path d="M62,62 L126,126" stroke="${JINGGA}" stroke-width="22" stroke-linecap="round"/><circle r="74" fill="#D8F0FF" fill-opacity=".35" stroke="${INK}" stroke-width="30"/><circle r="74" fill="none" stroke="${YEL}" stroke-width="12"/><path d="M-40,-28 Q-26,-48 -4,-50" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/></g>`;
function pejabat(x, y, s) {                  // bangunan pejabat tanah
  return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-270" y="-330" width="540" height="330" fill="#FFF6E3" stroke="${INK}" stroke-width="11"/><path d="M-310,-326 L-240,-440 H240 L310,-326 Z" fill="${BIRU}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>${kotakT(0, -280, 460, 76, 'PEJABAT TANAH')}${[-180, 180].map(k => `<rect x="${k - 52}" y="-200" width="104" height="104" rx="8" fill="#BFE6FF" stroke="${INK}" stroke-width="9"/><path d="M${k},-198 V-98 M${k - 50},-148 H${k + 50}" stroke="${INK}" stroke-width="6"/>`).join('')}<rect x="-62" y="-196" width="124" height="196" fill="#B57B4B" stroke="${INK}" stroke-width="9"/><path d="M0,-192 V-4" stroke="${INK}" stroke-width="7"/><circle cx="-16" cy="-94" r="7" fill="${YEL}"/><circle cx="16" cy="-94" r="7" fill="${YEL}"/></g>`;
}
const kotakT = (x, y, w, h, t) => `<g transform="translate(${x},${y})">${kotak(w, h, '#fff', INK, 12, 8)}${T(0, 18, t, 50, INK)}</g>`;
const tutup = (svg, mati) => svg.replace(/^<g/, `<g opacity="${mati ? 0 : 1}"`);
const pudar = (t, t1) => 1 - seg(t, t1 - .12, t1 - .02);

/* ---------- babak ---------- */
function s1(t, w) {                         // hook: tanah murah, tapi tiada nama
  const hg = w(2), tp = w(6), tk = w(9), ll = w(15);
  if (t < tp - .05) {
    let s = kampung(t * 2);
    s += G(560, 1200, .93 + .07 * pop(t, 0, .26), `<path d="M-210,0 V-330 M210,0 V-330" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M-210,0 V-330 M210,0 V-330" stroke="#B57B4B" stroke-width="20" stroke-linecap="round"/><g transform="translate(0,-560)">${kotak(820, 470, YEL, INK, 34, 15)}<rect x="-384" y="-209" width="768" height="418" rx="22" fill="none" stroke="#fff" stroke-width="8"/>${T(0, -78, 'TANAH MURAH!', 104, DARAH, `stroke="#fff" stroke-width="16" paint-order="stroke" stroke-linejoin="round"`)}${t > hg ? G(0, 96, pop(t, hg, .24) * (1 + .1 * punch(t, w(4))), kotak(640, 170, DARAH, INK, 26, 10) + T(0, 46, rm(30000 * easeOut(seg(t, hg, w(4) + .1))), 132, '#fff')) : T(0, 130, 'RM ? ? ?', 120, INK)}</g>`, Math.sin(t * 6) * .8);
    s += burst(560, 640, t, w(4), '#fff', 420, 22);
    return s + zul({ x: 250, y: 1360 + hop(t, 13, 34), s: .74, expr: 'grin', look: [.6, -.9], ...cheer(t, 14) });
  }
  let s = rays(t * 9, '#FFD0C4', '#FFA894');
  s += geranB(330, 760, pop(t, tp - .04, .24) * 1.12, -3 + Math.sin(t * 5), [{ n: 'PAK DIN', ikon: tick }, { n: t > tk ? 'NAMA KAU?' : '. . .', p: pop(t, w(8), .2), col: '#FFD9D2', teks: DARAH, garis: true, ikon: t > tk ? `<g transform="scale(${f(pop(t, tk, .2) * 24) / 100})">${silang(0, 0, 1)}</g>` : '' }]);
  s += zul({ x: 830, y: 1350, s: .96, flip: true, expr: 'surprised', look: [.9, -.3], ...pening, tilt: Math.sin(t * 22) * 3 });
  s += tutup(cop(560, 1130, t, tk, 'TAK ADA NAMA!', DARAH, 104, -5), t > ll - .06);
  return s + cop(540, 1130, t, ll, 'LOT LIDI!', DARAH, 132, -5);
}
function s2(t, w) {                         // sebidang tanah, dibahagi atas kertas, geran masih satu
  const sb = w(5), bh = w(7), jd = w(10), kc = w(12), gr = w(13), st = w(16), m = easeIO(seg(t, gr - .1, gr + .3));
  let s = rays(t * 3, '#D9F2D0', '#BCE5AE') + lantai('#A9D67F');
  if (t < sb) s += G(540, 740, pop(t, .02, .24) * (1 + .06 * Math.sin(t * 9)), T(0, 120, '?', 420, DARAH, `stroke="#fff" stroke-width="34" paint-order="stroke" stroke-linejoin="round"`), Math.sin(t * 7) * 7);
  const q = clamp(seg(t, bh, w(12)) * 1.02);
  s += petak(540, lerp(770, 935, m), pop(t, sb - .04, .26) * lerp(1.12, .95, m), 6, t < bh ? 0 : q, i => {
    const p = pop(t, jd + i * .09, .2); return p > 0 ? G(0, 0, p * (1 + .12 * punch(t, kc)), `<circle r="47" fill="#fff" stroke="${INK}" stroke-width="8"/>${T(0, 22, i + 1, 62, DARAH)}`) : '';
  });
  if (t > bh - .05 && t < kc + .2) { const u = clamp(q), x = lerp(170, 930, u); s += pen(x, 760 + Math.sin(t * 24) * 80, 18, 1.25); }
  s += tutup(cop(540, 520, t, w(9), 'ATAS KERTAS JE', BIRU, 84, -4), t > gr - .08);
  if (t > gr - .05) {
    s += [-330, -200, -70, 70, 200, 330].map(k => `<path d="M540,690 L${540 + k * .9},806" stroke="${DARAH}" stroke-width="10" stroke-dasharray="20 14" stroke-linecap="round" opacity="${f(seg(t, gr + .2, gr + .4) * 10) / 10}"/>`).join('');
    s += geranB(540, 560, pop(t, gr, .26) * (.86 + .1 * punch(t, st)), Math.sin(t * 4), [{ n: '1 GERAN SAHAJA', z: 42, col: YEL }]).replace('GERAN TANAH', 'GERAN') + burst(540, 560, t, st, YEL, 240, 20);
  }
  return s + zul({ x: 200, y: 1366, s: .5, expr: t > gr ? 'surprised' : 'confident', look: [.5, -.9], ...(t > gr ? {} : { front: [110, -90 + Math.sin(t * 9) * 16, -1] }) })
    + amanah({ x: 890, y: 1366, s: .5, flip: true, expr: 'grin', look: [.5, -.9], ...(t > gr ? cheer(t, 9) : {}) });
}
function s3(t, w) {                         // hanya nama pemegang amanah; pembeli dapat surat
  const pa = w(5), ka = w(8), sr = w(11), je = w(13);
  if (t < ka - .05) {
    let s = rays(t * 3, '#E5D9F7', '#CDB9EE') + lantai('#D9C7EE');
    s += geranB(330, 720, pop(t, .02, .26) * 1.2, -2 + Math.sin(t * 4), [{ n: t < pa ? 'NAMA SIAPA?' : 'PAK DIN', z: 52, col: t < pa ? '#F3ECD9' : YEL, ikon: t < pa ? '' : `<g transform="scale(${f(pop(t, pa, .2) * 130) / 100})">${tick}</g>` }]);
    s += amanah({ x: 800, y: 1330 + hop(t, 8, 10), s: .96, flip: true, expr: 'grin', look: [.8, -.4], front: [150, -96 + Math.sin(t * 10) * 14, -1], back: [-70, 90, 1] });
    return s + cop(410, 1235, t, w(6), 'PEMEGANG AMANAH', UNGU, 62, -3);
  }
  let s = rays(t * 3, '#DCE3EA', '#C3CDD8') + lantai('#B9A78C');
  s += geranB(815, 560, pop(t, ka, .24) * .72, 5, [{ n: 'PAK DIN', ikon: tick }, { n: 'KAU', col: '#FFD9D2', teks: DARAH, garis: true, ikon: `<g transform="scale(.24)">${silang(0, 0, 1)}</g>` }]);
  s += zul({ x: 300, y: 1340, s: .96, expr: t > je ? 'tired' : t > sr ? 'sad' : 'surprised', look: [.8, -.3], front: [142, 34, -1], tilt: t > je ? 5 : 0 });
  s += G(620, 1010, pop(t, sr - .06, .26) * 1.32, `<rect x="-130" y="-165" width="260" height="330" rx="14" fill="#fff" stroke="${INK}" stroke-width="8"/><path d="M-130,-86 V-151 q0,-14 14,-14 H116 q14,0 14,14 V-86 Z" fill="${UNGU}" stroke="${INK}" stroke-width="8"/>${T(0, -108, 'SURAT', 54, '#fff')}${T(0, -36, 'PERJANJIAN', 38, INK)}<path d="M-92,2 H92 M-92,34 H92 M-92,66 H30" stroke="#C9C1B4" stroke-width="9" stroke-linecap="round"/><path d="M-84,124 q18,-40 34,0 q14,20 30,-14 q18,-18 36,10" stroke="${BLUE}" stroke-width="8" fill="none" stroke-linecap="round"/>`, 6 + Math.sin(t * 5) * 3);
  return s + cop(710, 1270, t, je, 'SURAT JE?', DARAH, 84, -4);
}
function s4(t, w) {                         // risiko: pemegang amanah meninggal, jual, gadai
  const mg = w(3), kp = w(4), jl = w(7), gd = w(10);
  if (t < kp - .04) {
    let s = rays(t * 1.5, '#DADCE6', '#C6C9D8') + lantai('#B9A78C'), g = seg(t, mg - .1, mg + .4);
    s += bingkai(540, 740, pop(t, .02, .26) * 1.28, amanah({ x: 0, y: 400, s: .8, expr: 'smile', look: [0, 0] }), Math.sin(t * 2) * 1.2, g);
    s += zul({ x: 170, y: 1356, s: .56, expr: t > mg ? 'surprised' : 'smile', look: [.8, -.8] });
    return s + cop(540, 1160, t, mg, 'MENINGGAL DUNIA', '#5C6377', 78, 0);
  }
  if (t < jl - .05) {
    let s = rays(t * 14, '#FFD0C4', '#FFA894');
    for (let i = 0; i < 6; i++) { const a = t * 3.4 + i * Math.PI / 3; s += G(540 + Math.cos(a) * 370, 720 + Math.sin(a) * 210, .95, T(0, 60, i % 2 ? '?' : '!', 170, i % 2 ? DARAH : BIRU, `stroke="#fff" stroke-width="20" paint-order="stroke" stroke-linejoin="round"`)); }
    s += zul({ x: 540, y: 1360, s: 1.12, expr: 'surprised', look: [Math.cos(t * 14), Math.sin(t * 14)], ...pening, tilt: Math.sin(t * 13) * 9 });
    return s;
  }
  let s = rays(t * 4, '#FFD9D2', '#FFC1B5') + lantai();
  const kad = (x, t0, tj, isi, tc, v) => G(x, 670, pop(t, t0 - .06, .24) * .95 * (1 + .05 * punch(t, tc)), kotak(450, 560, '#fff', INK, 34, 13) + `<path d="M-225,-160 V-246 q0,-34 34,-34 H191 q34,0 34,34 V-160 Z" fill="${v}" stroke="${INK}" stroke-width="13"/>${T(0, -192, tj, 64, '#fff')}${isi}`);
  s += kad(302, jl, 'NAK JUAL', `<g transform="translate(0,170)">${papanJual}</g>`, w(9), JINGGA) + kad(778, gd, 'NAK GADAI', `<g transform="translate(0,176) scale(.62)">${bank}</g>`, w(14), BIRU);
  s += cop(292, 880, t, w(9), 'SUSAH!', JINGGA, 88, -6) + silang(788, 700, pop(t, w(14), .2), 1.5) + cop(788, 880, t, w(15), 'TAK BOLEH!', DARAH, 60, 5);
  return s + zul({ x: 540, y: 1372, s: .6, expr: t > gd ? 'sad' : 'tired', look: [t > gd ? .8 : -.8, -.9], ...(t > w(14) ? pening : {}) }) + airmata(540, 1372, .6, t, w(14));
}
const papanJual = `<path d="M0,40 V-60" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M0,40 V-60" stroke="#B57B4B" stroke-width="16" stroke-linecap="round"/><g transform="translate(0,-160) rotate(-4)">${kotak(330, 190, YEL, INK, 20, 11)}${T(0, -14, 'UNTUK', 52, INK)}${T(0, 58, 'DIJUAL', 72, DARAH)}</g>`;
const bank = `<path d="M-250,0 H250 V-44 H-250 Z" fill="#E9E3D6" stroke="${INK}" stroke-width="12"/>${[-170, -57, 57, 170].map(k => `<rect x="${k - 27}" y="-230" width="54" height="186" fill="#fff" stroke="${INK}" stroke-width="11"/>`).join('')}<rect x="-230" y="-290" width="460" height="62" fill="#E9E3D6" stroke="${INK}" stroke-width="12"/><path d="M-260,-290 L0,-430 L260,-290 Z" fill="${YEL}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>${T(0, -305, 'BANK', 74, INK)}`;
const baris3 = (t, y, s, xs, opt = () => ({})) => TIGA.map((fn, i) => fn({ x: xs[i], y: y + hop(t + i * .13, 10, 14), s, expr: 'grin', look: [(540 - xs[i]) / 500, -.7], ...opt(i) })).join('');
function s5(t, w) {                         // kongsi nama: semua nama dalam geran
  const ln = w(2), sm = w(3), nm = w(5), bh = w(9), mm = w(12);
  let s = rays(t * 4, '#D3F2DF', '#AEE3C4') + lantai('#BFE0A8') + confetti(t, mm, 50, 540, 700);
  if (t < sm - .04) {
    s += baris3(t, 1350, .82, [200, 540, 880], () => cheer(t, 12));
    return s + tutup(cop(540, 590, t, .02, 'KONGSI NAMA', GREEN, 112, -4), t > ln - .06) + cop(540, 590, t, ln, 'LAIN CERITA!', GREEN, 112, 3);
  }
  const it = [nm - .25, nm + .1, nm + .45];
  s += geranB(540, 700, pop(t, sm - .02, .26) * (1.15 + .05 * punch(t, mm)), Math.sin(t * 4) * .8, NAMA3.map((n, i) => ({ n, p: pop(t, it[i], .22), col: ['#FBE3EA', '#DCE8FA', '#D6F0E8'][i], teks: WARNA3[i], z: 50, ikon: t < bh ? tick : '', v: t < bh ? '' : ' ' })));
  if (t > bh) s += NAMA3.map((_, i) => G(540 + 132 * 1.15, 700 + (-253 + 222 + i * 92) * 1.15, pop(t, bh + .1 + i * .28, .24) * 1.15, kotak(98, 62, YEL, INK, 14, 6) + T(0, 17, '1/3', 48, INK))).join('');
  return s + baris3(t, 1372, .5, [230, 540, 850], i => t > it[i] ? cheer(t + i * .1, 12) : { front: [100, -100, -1] });
}
function jalan(t) {                         // tanah kosong di tepi jalan raya
  let s = kampung(t * 2);
  s += `<rect y="1184" width="1080" height="216" fill="#A9D67F"/><path d="M0,1290 H1080 V1400 H0 Z" fill="#6B717C"/><path d="M0,1290 H1080" stroke="${INK}" stroke-width="8"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="${i * 140 - 40}" y="1340" width="80" height="14" rx="4" fill="#fff"/>`;
  return s;
}
function s6(t, w) {                         // geran sebut bahagian, bukan kedudukan
  const gr = w(4), st = w(6), bk = w(9), mn = w(12), hr = w(13), es = w(16), br = w(17);
  if (t < bk - .05) {
    let s = rays(t * 5, '#FFE9A8', '#FFD666');
    if (t < gr - .04) s += G(540, 800, pop(t, .02, .22) * (1.5 + .1 * punch(t, w(1), 1, 5)), `<path d="M0,-210 L230,190 H-230 Z" fill="${YEL}" stroke="${INK}" stroke-width="20" stroke-linejoin="round"/>${T(0, 150, '!', 260, INK)}`, Math.sin(t * 18) * 4);
    else s += geranB(540, 760, pop(t, gr, .24) * 1.36, Math.sin(t * 4) * .8, NAMA3.map((n, i) => ({ n, z: 50, teks: WARNA3[i], v: '1/3', col: t > st ? YEL : '#F3ECD9' }))) + burst(540, 760, t, w(8), YEL, 330, 20);
    return s;
  }
  if (t < hr - .05) {
    let s = rays(t * 4, '#CFE2FF', '#A9CBFF') + lantai('#A9D67F');
    s += petak(540, 790, pop(t, bk, .24) * 1.2, 3, 0, i => G(0, 0, pop(t, bk + .1 + i * .12, .2) * (1 + .15 * punch(t, mn)), T(0, 62, '?', 190, DARAH, `stroke="#fff" stroke-width="22" paint-order="stroke" stroke-linejoin="round"`), Math.sin(t * 9 + i) * 9));
    s += baris3(t, 1372, .52, [230, 540, 850], () => ({ expr: 'surprised', front: [96, 60, -1], back: [-96, 60, 1] }));
    return s + cop(540, 505, t, mn - .1, 'YANG MANA?', DARAH, 104, -4);
  }
  const gd = t > es, k = Math.sin(t * 32) * (gd ? 6 : 0);
  let s = jalan(t);
  if (gd) s = s.replace('#BFE6FF', '#FFC6B4');
  s += gd ? kilat(368, 850, pop(t, br, .2) * (.95 + .08 * Math.sin(t * 22)), 8) + kilat(712, 850, pop(t, br + .1, .2) * (.95 + .08 * Math.sin(t * 20)), -8) : hati(540, 640, pop(t, w(15), .24) * (.85 + .07 * Math.abs(Math.sin(t * 8))), 'KAWAN');
  s += mira({ x: 190 + k, y: 1330, s: .8, expr: gd ? 'angry' : 'grin', look: [1, 0], front: gd ? [130, -40 + Math.sin(t * 16) * 18, -1] : [120, -20, -1] });
  s += siti({ x: 890 - k, y: 1330, s: .8, flip: true, expr: gd ? 'angry' : 'grin', look: [1, 0], front: gd ? [130, -40 - Math.sin(t * 16) * 18, -1] : [120, -20, -1] });
  s += ali({ x: 540, y: 1330 + (gd ? 0 : hop(t, 10, 12)), s: .8, expr: gd ? 'angry' : 'grin', look: [gd ? Math.sin(t * 7) : 0, 0], ...(gd ? { front: [120, -110 + Math.sin(t * 15) * 16, -1], back: [-120, -110 - Math.sin(t * 15) * 16, 1] } : { front: [130, 10, -1], back: [-130, 10, 1] }) });
  return s + (gd ? cop(540, 500, t, w(18), 'LOT TEPI JALAN AKU!', DARAH, 62, -4) : '');
}
function s7(t, w) {                         // pecah bahagian: satu geran jadi tiga
  const kn = w(3), pb = w(5), tg = w(8), lu = w(9), sp = w(10) + .1;
  if (t < kn - .04) {
    let s = rays(t * 5, '#FFE9A8', '#FFD666');
    s += mira({ x: 270, y: 1345, s: .92, expr: 'confident', look: [.8, -.6], front: [120, -90 + Math.sin(t * 10) * 14, -1] });
    return s + geranN(730, 760, pop(t, w(1) - .05, .24) * 1.6, 0, 5 + Math.sin(t * 5) * 2) + G(730, 1090, pop(t, w(2), .2), T(0, 40, '? ? ?', 130, DARAH, `stroke="#fff" stroke-width="20" paint-order="stroke" stroke-linejoin="round"`));
  }
  let s = kampung(t * 2);
  if (t < sp - .03) {
    const m = easeIO(seg(t, w(7), tg + .1));
    s += pejabat(790, 1190, .78);
    s += mira({ x: 190, y: 1356, s: .66, expr: t > lu ? 'grin' : 'smile', look: [.8, -.5], ...(t > lu ? cheer(t) : { front: [140, -30, -1] }) });
    s += G(lerp(400, 560, m), lerp(740, 700, m), pop(t, kn, .24) * 1.12, `<rect x="-190" y="-220" width="380" height="440" rx="18" fill="#fff" stroke="${INK}" stroke-width="11"/><path d="M-190,-108 V-202 q0,-18 18,-18 H172 q18,0 18,18 V-108 Z" fill="${BIRU}" stroke="${INK}" stroke-width="11"/>${T(0, -138, 'MOHON', 74, '#fff')}${t > pb - .04 ? G(0, -8, pop(t, pb - .04, .2), T(0, -14, 'PECAH', 66, DARAH) + T(0, 50, 'BAHAGIAN', 66, DARAH)) : ''}<path d="M-136,96 H136 M-136,140 H60" stroke="#C9C1B4" stroke-width="12" stroke-linecap="round"/>`, -3 + Math.sin(t * 4) * 1.5);
    if (t > tg && t < lu) s += G(890, 560, pop(t, tg, .2), `<circle r="82" fill="#fff" stroke="${INK}" stroke-width="13"/><path d="M0,0 V-50 M0,0 L${f(Math.cos(t * 12) * 44)},${f(Math.sin(t * 12) * 44)}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`);
    return s + cop(600, 860, t, lu, 'LULUS', GREEN, 130, -9);
  }
  s = rays(t * 5, '#D3F2DF', '#AEE3C4') + lantai('#BFE0A8') + confetti(t, sp, 60, 540, 700);
  s += [0, 1, 2].map(i => geranN(212 + i * 328, 700, pop(t, sp + i * .08, .24) * 1.2, i, (i - 1) * 5 + Math.sin(t * 5 + i) * 1.5)).join('');
  return s + baris3(t, 1360, .62, [200, 540, 880], i => cheer(t + i * .1, 12));
}
function s8(t, w) {                         // ringkasan + carian rasmi
  const a = w(4), a2 = w(6), b = w(9), b2 = w(11), ad = w(13), sb = w(14), cr = w(17);
  if (t < sb - .05) {
    const belah = `<rect width="540" height="1400" fill="${t < a ? '#FFE9A8' : '#FFC9BD'}"/><rect x="540" width="540" height="1400" fill="${t < b ? '#FFE9A8' : '#BDE8CD'}"/><path d="M540,0 V1400" stroke="${INK}" stroke-width="12"/>` + lantai();
    let s = belah + `<path d="M540,1180 V1400" stroke="${INK}" stroke-width="12"/>`;
    s += cop(275, 470, t, a, 'LOT LIDI', DARAH, 70, -3) + cop(805, 470, t, b, 'KONGSI NAMA', GREEN, 52, 3);
    s += geranB(275, 760, pop(t, .02, .26) * .92, -2, [{ n: t < a2 ? '?' : 'ORANG LAIN', z: 46, col: t < a2 ? '#F3ECD9' : '#FFD9D2', teks: DARAH, p: t < a2 ? 1 : pop(t, a2, .22) }]);
    s += geranB(805, 760, pop(t, .12, .26) * .92, 2, [{ n: t < b2 ? '?' : 'NAMA KAU', z: 50, col: t < b2 ? '#F3ECD9' : '#CDEFD9', teks: GREEN, p: t < b2 ? 1 : pop(t, b2, .22) }]);
    s += silang(275, 960, pop(t, w(8), .2), .62) + G(805, 960, pop(t, ad, .22) * 3.2, tick) + burst(805, 960, t, ad, YEL, 130, 16);
    s += zul({ x: 275, y: 1362, s: .5, expr: t > a2 ? 'sad' : 'smile', look: [.2, -.9], ...(t > w(8) ? pening : {}) });
    return s + mira({ x: 805, y: 1362 + (t > b2 ? hop(t, 11, 18) : 0), s: .5, flip: true, expr: t > b2 ? 'grin' : 'smile', look: [.2, -.9], ...(t > b2 ? cheer(t) : {}) });
  }
  let s = kampung(t * 2) + pejabat(770, 1190, .86);
  const c = t > cr;
  s += zul({ x: 200, y: 1360, s: .8, expr: c ? 'grin' : 'confident', look: [.8, -.4], front: [150, -34 + Math.sin(t * 4) * 8, -1] });
  s += geranB(560, 660, pop(t, sb - .02, .26) * .92, -2, [{ n: 'NAMA SIAPA?', z: 44, col: c ? YEL : '#F3ECD9' }]);
  if (t > w(16)) s += kanta(lerp(1000, 590 + Math.sin(t * 4.5) * 80, easeOut(seg(t, w(16), cr))), lerp(420, 700, easeOut(seg(t, w(16), cr))), 1.15, 0);
  return s + cop(550, 1255, t, cr, 'CARIAN RASMI!', BIRU, 88, -3);
}
function s9(t, w) {                         // komen + follow
  const c = w(9), fo = w(13) + .1, on = t > fo, a = w(6), taip = t < a ? 'Lot lidi...' : 'Kongsi nama, 3 orang!';
  let s = rays(t * 4) + confetti(t, fo, 60, 540, 960);
  const n = t < a ? Math.floor(clamp((t - w(1)) / (a - w(1) - .15)) * taip.length) : Math.floor(clamp((t - a) / (c - .1 - a)) * taip.length), kur = Math.floor(t * 4) % 2 ? '|' : '';
  s += G(540, 560, pop(t, .02, .26) * (1 + .05 * punch(t, c)), `<path d="M-400,-125 H400 q40,0 40,40 V85 q0,40 -40,40 H-190 L-270,196 L-280,125 H-400 q-40,0 -40,-40 V-85 q0,-40 40,-40 Z" fill="#fff" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><circle cx="-350" r="52" fill="#BFE6FF" stroke="${INK}" stroke-width="9"/><g transform="translate(-350,34) scale(.16)">${house(0, 0, 1)}</g><text x="-274" y="-22" font-size="38" font-weight="700" fill="#8A8178" font-family="${FONT}">Komen kau</text><text x="-274" y="46" font-size="60" font-weight="700" fill="${INK}" font-family="${FONT}">${taip.slice(0, n)}${kur}</text>`, -1.5) + burst(540, 560, t, c, YEL, 420, 20);
  s += G(540, 855, .95 * pop(t, w(11), .24) * (1 + .2 * punch(t, fo, 1, 7) + (on ? 0 : .04 * Math.sin(t * 13))), `<rect x="-235" y="-62" width="470" height="124" rx="62" fill="${on ? GREEN : MERAH}" stroke="${INK}" stroke-width="10"/>${T(0, 26, on ? '✓ FOLLOWING' : '+ FOLLOW', on ? 58 : 76, '#fff')}`) + burst(540, 855, t, fo, YEL, 270, 20);
  const tpk = seg(t, fo - .35, fo), hv = 1 - seg(t, fo + .25, fo + .45);
  if (tpk > 0 && hv > 0) s += `<g transform="translate(${f(lerp(760, 620, easeOut(tpk)))},${f(lerp(1110, 893, easeOut(tpk)))}) rotate(-18)" opacity="${f(hv * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
  if (t < w(11)) s += G(540, 810 + Math.abs(Math.sin(t * 7)) * 34, pop(t, c, .24), `<path d="M-46,-90 H46 V6 H94 L0,94 L-94,6 H-46 Z" fill="${MERAH}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`);
  return s + [zul, mira, amanah, siti, ali].map((fn, i) => { const x = 150 + i * 195; return fn({ x, y: 1365 + hop(t + i * .11, 10, on ? 30 : 16), s: .56, expr: 'grin', look: [(540 - x) / 500, -.6], ...(on ? cheer(t + i * .1, 13) : { front: [100, -120 + Math.sin(t * 13 + i) * 22, -1] }) }); }).join('');
}

/* ---------- kad atas: [indeks perkataan, html] ---------- */
const two = (a, b, col, z = 98) => `<div style="font-size:58px">${a}</div><div style="font-size:${z}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('TANAH MURAH', 'RM30,000 JE?', GREEN)], [6, () => two('TAPI DALAM GERAN', 'TAK ADA NAMA KAU!', DARAH, 82)], [13, () => two('HATI-HATI!', 'ITU LOT LIDI', DARAH)]],
  [[-1, () => two('LOT LIDI', 'MACAM MANA?', BIRU, 92)], [5, () => two('SEBIDANG TANAH', 'JADI LOT KECIL', GREEN, 88)], [13, () => two('TAPI GERANNYA', 'MASIH SATU!', DARAH)]],
  [[-1, () => two('DALAM GERAN', 'CUMA 1 NAMA', UNGU, 96)], [8, () => two('KAU PULA', 'DAPAT SURAT JE', DARAH, 88)]],
  [[-1, () => two('KALAU', 'DIA MENINGGAL?', '#5C6377', 88)], [4, () => two('PEMBELI LOT', 'YANG PENING!', DARAH, 92)], [7, () => two('NAK BUAT APA-APA', 'SEMUA PAYAH', DARAH, 90)]],
  [[-1, () => two('BEZA DENGAN', 'KONGSI NAMA', GREEN)], [3, () => two('SEMUA PEMILIK', 'ADA NAMA!', GREEN)], [9, () => two('SIAP TULIS', 'BAHAGIAN SENDIRI', BIRU, 80)]],
  [[-1, () => two('TAPI', 'JANGAN LEGA DULU', DARAH, 80)], [4, () => two('GERAN TULIS', '1/3 BAHAGIAN', BIRU, 92)], [9, () => two('BUKAN', 'LOT YANG MANA', DARAH, 88)], [13, () => two('HARI NI', 'KAWAN...', GREEN)], [16, () => two('ESOK', 'BEREBUT!', DARAH)]],
  [[-1, () => two('NAK', 'GERAN SENDIRI?', GREEN, 90)], [3, () => two('KENA MOHON', 'PECAH BAHAGIAN', BIRU, 84)], [8, () => two('TUNGGU', 'KELULUSAN', GREEN)], [10, () => two('BARU DAPAT', 'GERAN SENDIRI!', GREEN, 90)]],
  [[-1, () => two('SENANG JE', 'NAK INGAT', BIRU)], [4, () => two('BEZA UTAMA', 'NAMA DALAM GERAN', DARAH, 76)], [14, () => two('SEBELUM BAYAR', 'BUAT CARIAN!', BIRU, 92)]],
  [[-1, () => two('TANAH KAU', 'YANG MANA SATU?', BIRU, 82)], [11, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH, 94)]],
];
const CAPS = [
  [[0, 'Tanah murah'], [2, '<b>RM30,000</b> je!'], [6, 'Tapi dalam geran'], [9, '<b>tak ada</b>'], [11, '<b>NAMA KAU!</b>'], [13, 'Hati-hati'], [14, 'itu <b>LOT LIDI!</b>']],
  [[0, '<b>Lot lidi</b> ni'], [3, 'macam mana?'], [5, 'Sebidang tanah'], [7, 'dibahagi'], [8, '<b>atas kertas</b>'], [10, 'jadi lot'], [12, '<b>kecil-kecil</b>'], [13, 'Tapi gerannya'], [15, '<b>MASIH SATU!</b>']],
  [[0, 'Dalam geran'], [2, 'biasanya cuma ada'], [5, 'nama <b>pemegang</b>'], [7, '<b>amanah</b>'], [8, 'Kau pula?'], [10, 'Dapat <b>surat</b>'], [12, '<b>perjanjian je!</b>']],
  [[0, 'Kalau pemegang'], [2, 'amanah <b>meninggal</b>'], [4, 'kau yang <b>PENING!</b>'], [7, 'Nak jual'], [9, '<b>SUSAH</b>'], [10, 'Nak gadai'], [12, 'pada bank'], [14, '<b>TAK BOLEH!</b>']],
  [[0, '<b>Kongsi nama</b>'], [2, '<b>LAIN!</b>'], [3, 'Semua pemilik'], [5, '<b>ada nama</b>'], [7, 'dalam geran'], [9, 'Siap tulis'], [11, 'bahagian'], [12, '<b>masing-masing</b>']],
  [[0, 'Tapi'], [1, '<b>jangan lega dulu!</b>'], [4, 'Geran tulis'], [6, '<b>satu per tiga</b>'], [9, 'bukan'], [10, '<b>lot yang mana</b>'], [13, 'Hari ni <b>kawan</b>'], [16, 'esok <b>BEREBUT</b>'], [18, '<b>tepi jalan!</b>']],
  [[0, 'Nak geran <b>sendiri?</b>'], [3, 'Kena mohon'], [5, '<b>pecah bahagian</b>'], [7, 'dan tunggu'], [9, '<b>kelulusan</b>'], [10, 'pejabat tanah']],
  [[0, 'Senang je nak ingat'], [4, '<b>Lot lidi</b>'], [6, 'nama orang lain'], [9, '<b>Kongsi nama</b>'], [11, 'nama <b>kau</b> ada!'], [14, 'Sebelum bayar'], [16, 'buat <b>CARIAN</b>'], [18, '<b>RASMI</b>'], [19, 'di pejabat tanah!']],
  [[0, 'Tanah yang'], [2, 'kau beli'], [4, '<b>lot lidi</b>'], [6, 'ke <b>kongsi nama?</b>'], [9, '<b>KOMEN SEKARANG!</b>'], [11, 'Jangan lupa'], [13, '<b>FOLLOW TAU!</b>']],
];
const REKA = 'Kisah dan nama rekaan untuk pengajaran.';
const DISC = [REKA, 'Selalunya melibatkan tanah pertanian.', 'Amalan biasa lot lidi. Semak dokumen anda sendiri.<br>' + REKA, 'Info umum, bukan nasihat undang-undang.<br>Rujuk peguam hartanah.',
  'KTN s.343: bahagian dianggap sama rata,<br>kecuali kadar lain dicatat pada geran.', 'KTN s.343: selagi dimiliki bersama, setiap pemilik<br>berhak ke atas keseluruhan tanah.',
  'Tertakluk syarat dan kelulusan.<br>Berbeza ikut negeri dan kategori tanah.', 'Ada penjual sebut "geran kongsi" untuk lot lidi.<br>Semak NAMA dalam geran, bukan nama iklan.', 'Jangan kongsi nombor geran atau maklumat peribadi.'];
const HITS = [[4, 9, 15], [5, 9, 12, 16], [6, 11, 13], [3, 6, 9, 15], [2, 5, 9, 12], [1, 6, 12, 17], [2, 5, 9], [4, 8, 9, 13, 17], [9, 13]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9];
const WORDS = [17, 17, 14, 16, 13, 20, 12, 22, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });

const $ = id => document.getElementById(id);
const cache = {};
function setHTML(id, html) { if (cache[id] !== html) { $(id).innerHTML = html; cache[id] = html; } }
$('stage').style.background = '#FFE9A8';
setHTML('tag', 'KISAH TANAH' + (devicePixelRatio < 1 ? ' · PREVIEW' : ''));
{ // jalur songket
  let s = `<rect width="1080" height="46" fill="#8E2B3A"/><path d="M0,5 H1080 M0,41 H1080" stroke="#F2C14E" stroke-width="4"/>`;
  for (let x = 20; x < 1080; x += 40) s += `<path d="M${x},10 l13,13 l-13,13 l-13,-13 Z" fill="#F2C14E"/><path d="M${x},18 l5,5 l-5,5 l-5,-5 Z" fill="#8E2B3A"/><circle cx="${x + 20}" cy="23" r="3.5" fill="#F2C14E"/>`;
  setHTML('songket', s);
}

window.renderAt = function (T0) {
  const gt = clamp(T0, 0, TOTAL - 1e-4);
  let i = 0; while (i < FN.length - 1 && gt >= STARTS[i + 1]) i++;
  const t = gt - STARTS[i], w = k => k < 0 ? 0 : FIT[i].words[k][0];
  const hit = HITS[i].reduce((m, k) => Math.max(m, punch(t, w(k) + .05, 1, 7)), 0), cut = i ? 1 - easeOut(clamp(t / .28)) : 0;
  const z = 1.045 + .05 * (t / DUR[i]) + .075 * hit + .16 * cut, dx = Math.sin(t * 75) * 13 * hit, dy = Math.cos(t * 63) * 11 * hit;
  $('stage').innerHTML = `<g transform="translate(${f(540 + dx)},${f(1000 + dy)}) scale(${z.toFixed(4)}) rotate(${f(cut * (i % 2 ? 5 : -5))}) translate(-540,-1000)">${FN[i](t, w)}</g>` + speed(t, Math.max(hit * .8, cut));
  let hd = HEAD[i][0], h0 = i ? .02 : -1;
  for (const x of HEAD[i]) if (x[0] >= 0 && t >= w(x[0]) - .02) { hd = x; h0 = w(x[0]) - .02; }
  setHTML('header', hd[1](t, w));
  $('header').style.transform = `translateX(-50%) scale(${(pop(t, h0, .28) * (1 + .06 * hit)).toFixed(3)}) rotate(${(Math.sin(t * 5) * .8).toFixed(2)}deg)`;
  let cap = '', c0 = 0;
  for (const [k, txt] of CAPS[i]) if (t >= w(k) - .04) { cap = txt; c0 = w(k) - .04; }
  setHTML('caption', cap);
  $('caption').style.transform = `scale(${(cap ? .7 + .3 * backOut(clamp((t - c0) / .16)) : 1).toFixed(3)}) rotate(${(Math.sin(c0 * 9) * 1.6).toFixed(2)}deg)`;
  setHTML('disc', DISC[i]);
};
window.TOTAL = TOTAL;
if (!window.__CAPTURE__) {
  const t0 = performance.now();
  const loop = () => { renderAt(((performance.now() - t0) / 1000) % TOTAL); requestAnimationFrame(loop); };
  document.fonts.ready.then(loop);
}
