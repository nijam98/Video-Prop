// Bahagian 2: pecah bahagian. Setiap aksi diikat pada masa perkataan: w(i) = saat perkataan ke-i dalam babak itu.
const WARNA = ['#2E8B7A', '#4C8FD6', JINGGA, '#C98F45', '#9A78CF'], TUAN = ['ALONG', 'ANGAH', 'ANAK ACIK', 'UDA', 'BONGSU'];
const ORANG = [along, angah, aiman, uda, bongsu];
const kosong = { ikon: '' };
// Geran kecil atas satu nama
const geranK = (x, y, p, i, rot = 0) => G(x, y, p, kotak(196, 250, '#FFFBEF', INK, 14, 9) + `<rect x="-86" y="-113" width="172" height="226" rx="8" fill="none" stroke="#C9A24B" stroke-width="4"/><circle cy="-74" r="20" fill="${YEL}" stroke="${INK}" stroke-width="5"/>${star(0, -74, 14, '#fff')}${T(0, -18, 'GERAN', 40, INK)}<rect x="-84" y="8" width="168" height="78" rx="12" fill="${WARNA[i]}" stroke="${INK}" stroke-width="6"/>${i === 2 ? T(0, 40, 'ANAK', 33, '#fff') + T(0, 74, 'ACIK', 33, '#fff') : T(0, 60, TUAN[i], i === 4 ? 36 : 40, '#fff')}`, rot);
const kepala = (x, y, r, i) => `<g transform="translate(${f(x)},${f(y)}) scale(${f(r * 10) / 250})"><path d="M-26,48 v-14 q0,-28 26,-28 q26,0 26,28 v14 Z" fill="${WARNA[i]}" stroke="${INK}" stroke-width="6"/><circle cy="-18" r="25" fill="${i === 3 ? HIJAB : '#fff'}" stroke="${INK}" stroke-width="6"/>${i === 3 ? `<circle cy="-16" r="16" fill="#fff" stroke="${INK}" stroke-width="4"/>` : i === 0 ? `<path d="M-24,-28 H24 L20,-52 H-20 Z" fill="${INK}"/>` : `<path d="M-25,-22 q4,-26 25,-24 q21,-2 25,24 q-24,-12 -50,0 Z" fill="${INK}"/>`}</g>`;
// Sebidang tanah condong dengan lima lot; q = kemajuan garisan 0..1
function bidang(x, y, s, q, isi = () => '', naik = () => 0) {
  const X = (u, v) => f(lerp(lerp(-400, 400, u), lerp(-300, 300, u), 1 - v)), Y = v => f(-150 + v * 300), hijau = ['#9BD586', '#B7E08F', '#8FD0A2', '#C6E59A', '#A5D98B'];
  let g = `<path d="M-400,150 V196 H400 V150 Z" fill="#8A5A3B" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><path d="M-300,-150 H300 L400,150 H-400 Z" fill="#9BD586"/>`;
  for (let i = 0; i < 5; i++) { const a = i / 5, b = (i + 1) / 5; if (q > a) g += `<path d="M${X(a, 0)},${Y(0)} L${X(b, 0)},${Y(0)} L${X(b, 1)},${Y(1)} L${X(a, 1)},${Y(1)} Z" fill="${hijau[i]}"/>`; }
  for (let i = 1; i < 5; i++) { const a = i / 5, p = clamp((q - a + .2) / .2); if (p > 0) g += `<path d="M${X(a, 0)},${Y(0)} L${X(a, p)},${Y(p)}" stroke="#fff" stroke-width="10" stroke-dasharray="24 14"/>`; }
  g += `<path d="M-300,-150 H300 L400,150 H-400 Z" fill="none" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`;
  for (let i = 0; i < 5; i++) g += `<g transform="translate(${(i - 2) * 142},${f(-naik(i))})">${isi(i)}</g>`;
  return G(x, y, s, g);
}
const langkah = (t, n, col) => G(130, 440, pop(t, .02, .26) * (1 + .1 * punch(t, .3)), `<circle r="78" fill="${col}" stroke="${INK}" stroke-width="12"/>${T(0, 40, n, 112, '#fff')}`, Math.sin(t * 4) * 5) + burst(130, 440, t, .16, '#fff', 100, 14);
function teodolit(x, y, s) {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-250 L-78,0 M0,-250 L78,0 M0,-250 V-6" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M0,-250 L-78,0 M0,-250 L78,0 M0,-250 V-6" stroke="${YEL}" stroke-width="9" stroke-linecap="round"/>${`<rect x="-44" y="-292" width="88" height="44" rx="10" fill="#5C6B7D" stroke="${INK}" stroke-width="8"/><rect x="-58" y="-350" width="116" height="62" rx="16" fill="${YEL}" stroke="${INK}" stroke-width="9"/><rect x="50" y="-338" width="36" height="38" rx="8" fill="#5C6B7D" stroke="${INK}" stroke-width="8"/>`}</g>`;
}
function mahkamah(x, y, s) {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-330,0 H330 V-40 H-330 Z M-300,-40 H300 V-76 H-300 Z" fill="#E9E3D6" stroke="${INK}" stroke-width="9"/>${[-230, -115, 0, 115, 230].map(k => `<rect x="${k - 28}" y="-330" width="56" height="254" fill="#fff" stroke="${INK}" stroke-width="8"/><path d="M${k - 8},-316 V-90 M${k + 9},-316 V-90" stroke="#D2CBBE" stroke-width="5"/>`).join('')}<rect x="-300" y="-384" width="600" height="58" fill="#E9E3D6" stroke="${INK}" stroke-width="9"/><path d="M-330,-384 L0,-530 L330,-384 Z" fill="#fff" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>${T(0, -340, 'MAHKAMAH', 48, INK)}<g transform="translate(0,-428)"><path d="M0,-42 V30 M-52,-26 H52" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M-76,2 q24,26 48,0 L-52,-26 Z M28,2 q24,26 48,0 L52,-26 Z" fill="${YEL}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></g></g>`;
}
const helaian = (x, y, p, tajuk, col, rot, extra = '') => G(x, y, p, `<rect x="-100" y="-128" width="200" height="256" rx="14" fill="#fff" stroke="${INK}" stroke-width="8"/><path d="M-100,-58 V-114 q0,-14 14,-14 H86 q14,0 14,14 V-58 Z" fill="${col}" stroke="${INK}" stroke-width="8"/>${T(0, -76, tajuk, tajuk.length > 6 ? 36 : 46, '#fff')}${extra || `<path d="M-66,-24 H66 M-66,8 H66 M-66,40 H24" stroke="#C9C1B4" stroke-width="9" stroke-linecap="round"/>`}`, rot);
const pagar = (x, y, s, p) => G(x, y, s * p, [-36, 0, 36].map(k => `<path d="M${k - 13},0 V-118 L${k},-138 L${k + 13},-118 V0 Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`).join('') + `<path d="M-56,-90 H56 M-56,-38 H56" stroke="${INK}" stroke-width="18"/><path d="M-54,-90 H54 M-54,-38 H54" stroke="#E9E3D6" stroke-width="7"/>`);

/* ---------- babak ---------- */
const XS = [120, 330, 540, 750, 960];
const barisB = (t, y, s, opt) => ORANG.map((fn, i) => fn({ x: XS[i], y: y + hop(t + i * .11, 11, opt.h ?? 14), s, expr: 'grin', look: [(540 - XS[i]) / 500, -.7], ...(opt.f ? opt.f(i) : {}) })).join('');
function s1(t, w) {                         // hook: satu geran pecah jadi lima
  const j = w(4), bo = w(8), pb = w(10);
  let s = rays(t * 5, '#FFE9A8', '#FFD666');
  const g = t > j ? Math.sin(t * 46) * 9 * seg(t, j, bo) : 0, k = pop(t, .02, .3);
  if (t < bo) {
    s += geran(540 + g, 692, k * (1 + .06 * punch(t, w(2)) + .12 * seg(t, j, bo)), g * .4, i => ({ p: pop(t, w(2) + i * .06 - .1, .2), col: '#F3ECD9' }));
    const r = seg(t, w(5), bo); if (r > 0) s += `<g transform="translate(0,32)"><path d="M540,360 L512,470 L566,560 L508,680 L570,790 L530,${f(960)}" stroke="${INK}" stroke-width="16" fill="none" stroke-linejoin="round" stroke-dasharray="680" stroke-dashoffset="${f(680 * (1 - r))}"/><path d="M540,360 L512,470 L566,560 L508,680 L570,790 L530,960" stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round" stroke-dasharray="680" stroke-dashoffset="${f(680 * (1 - r))}"/></g>`;
    s += G(860, 520, pop(t, w(6), .22), `<g>${T(0, 40, '5?', 190, MERAH, 'stroke="#fff" stroke-width="24" paint-order="stroke" stroke-linejoin="round"')}</g>`, 10);
  } else {
    const p = backOut(seg(t, bo, bo + .35));
    for (let i = 0; i < 5; i++) s += geranK(lerp(540, 540 + (i - 2) * 188, p), lerp(692, 620 + Math.abs(i - 2) * 22, p) + Math.sin(t * 4 + i) * 7, (.35 + .55 * p), i, (i - 2) * 5 * p);
    s += confetti(t, bo, 54, 540, 640) + burst(540, 660, t, bo, '#fff', 300, 22);
    s += cop(540, 890, t, pb, 'PECAH BAHAGIAN', GREEN, 86, -3);
  }
  s += barisB(t, 1352, .47, { h: t > bo ? 26 : 10, f: i => t > bo ? cheer(t + i * .1, 12) : { expr: t > j ? 'surprised' : 'smile' } });
  return s;
}
function s2(t, w) {                         // pecah sempadan lawan pecah bahagian
  const a = w(2), nm = w(8), b = w(11), gs = w(13);
  let s = rays(t * 2.5, '#CFE2FF', '#A9CBFF');
  const lot = (i, isi) => `<rect x="-72" y="-62" width="144" height="124" rx="10" fill="${['#9BD586', '#B7E08F', '#8FD0A2', '#C6E59A', '#A5D98B'][i]}" stroke="${INK}" stroke-width="7"/>${isi}`;
  const kad = (y, p, tajuk, col, isi, redup) => G(540, y, p, `<g opacity="${redup}">${kotak(900, 330, '#fff', INK, 34)}<path d="M-450,-76 V-131 q0,-34 34,-34 H416 q34,0 34,34 V-76 Z" fill="${col}" stroke="${INK}" stroke-width="11"/>${T(0, -98, tajuk, 64, '#fff')}${isi}</g>`);
  s += kad(540, pop(t, a - .05, .26), 'PECAH SEMPADAN', MERAH, [0, 1, 2, 3, 4].map(i => { const p = pop(t, w(4) + i * .07, .2); return p <= 0 ? '' : `<g transform="translate(${(i - 2) * 166},10) scale(${f(p * 100) / 100})">${lot(i, t > w(7) ? [0, 1, 2, 3, 4].map(k => kepala(-42 + (k % 3) * 42 + (k > 2 ? 21 : 0), k > 2 ? 34 : -22, 13.5, k)).join('') : T(0, 24, i + 1, 70, '#fff', `stroke="${INK}" stroke-width="12" paint-order="stroke"`))}</g>`; }).join('') + G(0, 118, pop(t, nm, .22), T(0, 16, 'SETIAP LOT, MASIH 5 NAMA', 50, DARAH)), 1);
  s += kad(900, pop(t, b - .05, .26) * (1 + .05 * punch(t, w(15))), 'PECAH BAHAGIAN', GREEN, [0, 1, 2, 3, 4].map(i => { const p = pop(t, gs + i * .12, .2); return `<g transform="translate(${(i - 2) * 166},10)">${lot(i, p > 0 ? `<g transform="scale(${f(p * 100) / 100})">${kepala(0, 2, 34, i)}</g>` : '')}</g>`; }).join('') + G(0, 118, pop(t, w(15), .22), T(0, 16, 'SEORANG, SATU GERAN', 54, GREEN)), 1) + burst(540, 900, t, w(17), YEL, 420, 20);
  s += cop(540, 700, t, 0.02, 'JANGAN KELIRU!', DARAH, 92, -5).replace(/^<g/, `<g opacity="${t > a - .06 ? 0 : 1}"`);
  const k = t > w(15);
  s += uda({ x: 200, y: 1356 + hop(t, 11, k ? 16 : 6), s: .41, expr: k ? 'grin' : t > nm ? 'surprised' : 'smile', look: [.6, -.9], ...(k ? cheer(t) : { front: [110, -120, -1] }) }) + bongsu({ x: 880, y: 1356 + hop(t + .15, 11, k ? 16 : 6), s: .41, expr: k ? 'grin' : t > nm ? 'surprised' : 'smile', look: [-.6, -.9], ...(k ? cheer(t + .1) : { back: [-110, -120, 1] }) });
  return s;
}
function s3(t, w) {                         // langkah 1: kumpul nama, urus pusaka
  const k = w(2), ac = w(5), ps = w(9), wr = w(13), sg = w(14);
  let s = `<rect width="1080" height="1400" fill="#E9E1F4"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${i * 150 - 20}" y="0" width="70" height="1180" fill="#DED2EE"/>`).join('') + `<rect y="1180" width="1080" height="220" fill="#B9A78C"/><path d="M0,1180 H1080" stroke="${INK}" stroke-width="7"/>`;
  s += geran(395, 760, pop(t, .1, .28) * 1.06, -2, i => {
    if (i === 2) return t > wr ? { col: '#C9F2D6', tebal: 9, p: 1 + .14 * punch(t, wr), ikon: t > sg ? G(0, 0, pop(t, sg, .2) * 1.2, tick) : '' } : t > ac ? { col: '#FFD3CC', teks: DARAH, tebal: 9, p: 1 + .12 * punch(t, ac) + .02 * Math.sin(t * 12), ikon: T(0, 20, '!', 60, DARAH) } : {};
    const h = k + .08 + [0, 1, 1, 2, 3][i] * .28; return t > h ? { col: '#C9F2D6', p: 1 + .14 * punch(t, h), ikon: G(0, 0, pop(t, h, .2) * 1.2, tick) } : {};
  });
  s += langkah(t, 1, UNGU);
  const by = t > ac && t < wr;
  s += aiman({ x: 850, y: 1290 + (t > sg ? hop(t, 11, 26) : 0), s: .92, expr: t > sg ? 'grin' : by ? 'sad' : 'smile', look: [-.8, -.2], ...(t > sg ? { back: [-120, -90 + Math.sin(t * 14) * 14, 1], front: [90, -140, -1] } : t > wr ? { back: [-120, 0, 1] } : {}) });
  if (t > wr) { const h = t > sg ? [850 - 172 * .92, 1290 + hop(t, 11, 26) + (-359 - 90 + Math.sin(t * 14) * 14) * .92] : [850 - 172 * .92, 1290 - 359 * .92]; s += pen(h[0] - 14, h[1] + 62, 24, .9 * pop(t, wr, .2)); }
  s += tanda(850, 1346, pop(t, w(3)), t > wr ? 'WARIS ACIK' : 'ANAK ACIK', JINGGA, 40);
  s += G(840, 560, pop(t, ac, .24) * (1 - seg(t, wr - .1, wr)) * .52, bingkaiAcik(t), 3);
  s += cop(455, 1118, t, ps, 'URUS PUSAKA DULU', DARAH, 62, -3) .replace(/^<g/, `<g opacity="${t > wr ? 0 : 1}"`);
  s += badge(820, 590, pop(t, sg, .24), ['BOLEH', 'SIGN!'], GREEN, '#E7F8EE', 330, 5, 80) + burst(820, 590, t, sg, YEL, 200, 16);
  return s;
}
const bingkaiAcik = t => bingkai(0, 0, 1, acik({ x: 0, y: 480, s: .92, expr: 'happy' }), 0, 1);
function s4(t, w) {                         // langkah 2: juruukur + pelan + keluasan minimum
  const j = w(3), u = w(5), p = w(8), ig = w(10), lb = w(12), mn = w(14);
  let s = kampung(t * 2), q = seg(t, p - .1, w(9) + .35);
  s += bidang(620, 575, .8 * backOut(clamp(t / .3)), q, i => t > lb ? G(0, 30, pop(t, lb + i * .08, .2), `<rect x="-62" y="-54" width="124" height="104" rx="14" fill="#fff" stroke="${INK}" stroke-width="7"/>${T(0, -4, '1', 56, GREEN)}${T(0, 36, 'EKAR', 36, INK)}`) : q > i / 5 ? T(0, 34, i + 1, 86, '#fff', `stroke="${INK}" stroke-width="14" paint-order="stroke" stroke-linejoin="round"`) : '', i => 20 * punch(t, p + i * .1, 1, 6));
  s += langkah(t, 2, BIRU);
  // laser ukur
  if (t > u && t < ig) { const c = (Math.sin((t - u) * 3.4 - 1.57) + 1) / 2, x2 = lerp(360, 880, c); s += `<path d="M535,1022 L${f(x2)},690" stroke="${DARAH}" stroke-width="9" stroke-dasharray="26 12" stroke-dashoffset="${f(-t * 200)}"/><circle cx="${f(x2)}" cy="690" r="20" fill="${DARAH}" stroke="#fff" stroke-width="7"/>`; }
  const x = lerp(-250, 250, easeOut(seg(t, w(2) - .1, j + .2)));
  s += teodolit(470, 1330, .95 * pop(t, j, .24));
  s += man({ shirt: JINGGA, pants: '#34425A', hat: true, x, y: 1290 + (t < j + .2 ? hop(t, 13, 20) : hop(t, 6, 5)), s: .85, expr: t > ig ? 'surprised' : 'confident', look: [.8, t > ig ? -.8 : 0], front: t > ig ? [110, -140 + Math.sin(t * 12) * 16, -1] : [130, 20, -1] }).svg;
  s += tanda(x, 1346, pop(t, j, .2), 'JURUUKUR', BIRU, 40);
  s += along({ x: 880, y: 1312 + hop(t, 8, 8), s: .6, expr: t > mn ? 'grin' : 'smile', look: [-.8, -.4], ...(t > mn ? cheer(t) : {}) });
  s += cop(625, 815, t, mn, 'CUKUP KELUASAN?*', DARAH, 62, -3, 690);
  return s;
}
function s5(t, w) {                         // langkah 3: Borang 9B + dokumen -> pejabat tanah
  const it = [w(3), w(7), w(9), w(13)], hr = w(16), en = w(18);
  let s = `<rect width="1080" height="1400" fill="#D5ECE3"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${i * 150 - 20}" y="0" width="70" height="1180" fill="#C5E2D7"/>`).join('') + `<rect y="1180" width="1080" height="220" fill="#B9A78C"/><path d="M0,1180 H1080" stroke="${INK}" stroke-width="7"/>`;
  s += langkah(t, 3, GREEN);
  s += woman({ hijab: '#8FB3E0', hijabD: '#6F95C6', x: 780, y: 1240, s: .88, expr: t > en ? 'grin' : 'smile', look: [-.6, t > hr ? .4 : -.4], ...(t > hr ? { front: [-20, 110, 1], back: [-110, 90, 1] } : {}) }).svg;
  s += `<path d="M560,1050 H1090 V1400 H560 Z" fill="#C99A5B" stroke="${INK}" stroke-width="10"/><path d="M530,1020 H1090 V1062 H530 Z" fill="#E8C88C" stroke="${INK}" stroke-width="10"/><g transform="translate(790,1180)">${kotak(420, 110, '#fff', INK, 20, 9)}${T(0, 21, 'PEJABAT TANAH', 50, BIRU)}</g>`;
  s += along({ x: 230, y: 1290 + hop(t, 9, 8), s: .9, expr: t > en ? 'grin' : 'confident', look: [.8, -.5], ...(t > en ? cheer(t) : t > hr ? { front: [150, 20, -1] } : { front: [110, -110 + Math.sin(t * 12) * 14, -1] }) });
  const D = [['9B', DARAH, 330, 540], ['PELAN', BIRU, 525, 505], ['GERAN', '#B8862B', 720, 505], ['CUKAI', GREEN, 915, 540]];
  const ek = ['', `<path d="M-60,-34 H60 L74,54 H-74 Z M-30,-34 L-38,54 M0,-34 V54 M30,-34 L38,54" fill="#C6E59A" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`, `<circle cy="6" r="34" fill="${YEL}" stroke="${INK}" stroke-width="7"/>${star(0, 6, 24, '#fff')}`, T(0, 22, 'LANGSAI', 40, GREEN) + `<path d="M-66,54 H66" stroke="#C9C1B4" stroke-width="9" stroke-linecap="round"/>`];
  D.forEach(([n, c, x, y], i) => { const fl = easeIO(seg(t, hr - .1 + i * .08, hr + .35 + i * .08)); s += helaian(lerp(x, 700 + i * 14, fl), lerp(y, 985, fl), pop(t, it[i] - .05, .24) * (1 - .45 * fl), n, c, lerp((i - 1.5) * 5, 82 + i * 3, fl), ek[i]); if (fl === 0) s += burst(x, y, t, it[i], '#fff', 130, 12) + G(x + 80, y + 118, pop(t, it[i] + .15, .2) * 1.7, tick); });
  if (t < it[1] - .1 && t > w(3)) s += badge(690, 540, pop(t, w(4), .22), ['BORANG 9B'], DARAH, '#fff', 480, 3, 76);
  s += cop(650, 640, t, en, 'HANTAR!', GREEN, 112, -5);
  return s;
}
function s6(t, w) {                         // majoriti syer + bantahan 28 hari
  const no = w(3), mj = w(5), bl = w(9), yl = w(11), h = w(14), h2 = w(17);
  let s = rays(t * 2.5, '#E8DDF7', '#D3BFEF');
  s += bual(650, 740, pop(t, no, .22) * (1 - seg(t, mj - .1, mj)), ['TAK SETUJU!'], 905, 1005, DARAH, 92) ;
  if (t > mj - .05 && t < yl) {
    s += G(540, 590, pop(t, mj - .05, .26), kotak(880, 330, '#fff') + T(0, -96, 'SYER TANAH', 58, INK) + [0, 1, 2, 3, 4].map(i => { const p = pop(t, mj + .1 + i * .09, .2), ya = i < 3; return p <= 0 ? '' : `<g transform="translate(${(i - 2) * 160},4) scale(${f(p * 100) / 100})"><rect x="-74" y="-56" width="148" height="112" rx="14" fill="${t > w(7) ? (ya ? '#2EB872' : '#D8D2C6') : '#F3ECD9'}" stroke="${INK}" stroke-width="8"/>${kepala(0, 0, 32, i)}</g>`; }).join('') + G(0, 116, pop(t, w(7), .22), T(0, 18, '3 DARIPADA 5 = MAJORITI', 54, GREEN)));
    s += cop(540, 850, t, bl, 'MASIH BOLEH MOHON', GREEN, 76, -3);
  }
  if (t >= yl) {
    const n = Math.max(1, Math.floor(lerp(1, 28, seg(t, h, h2 + .1)))), c = i => i < n && t > h;
    s += G(540, 690, pop(t, yl, .28) * (1 + .05 * punch(t, h2)), kotak(700, 620, '#fff', INK, 34) + `<path d="M-350,-190 V-276 q0,-34 34,-34 H316 q34,0 34,34 V-190 Z" fill="${DARAH}" stroke="${INK}" stroke-width="11"/>${T(0, -226, 'TEMPOH BANTAHAN', 62, '#fff')}` + [-200, 200].map(k => `<rect x="${k - 14}" y="-346" width="28" height="68" rx="14" fill="#D9DEE6" stroke="${INK}" stroke-width="7"/>`).join('') + Array.from({ length: 28 }, (_, i) => `<rect x="${-320 + (i % 7) * 92}" y="${-166 + Math.floor(i / 7) * 76}" width="82" height="66" rx="10" fill="${c(i) ? '#FFD3CC' : '#F3ECD9'}" stroke="${INK}" stroke-width="5"/>${T(-279 + (i % 7) * 92, -120 + Math.floor(i / 7) * 76, i + 1, 38, c(i) ? DARAH : '#8A8178')}`).join('') + T(0, 228, t > h ? n + ' HARI' : '. . .', 88, DARAH), -1.5) + burst(540, 690, t, h2, YEL, 400, 20);
  }
  ORANG.forEach((fn, i) => { const bt = i === 4; s += fn({ x: XS[i], y: 1352 + (t > w(7) && !bt ? hop(t + i * .1, 11, 14) : 0), s: .47, expr: t < no ? 'smile' : bt ? (t > yl ? 'surprised' : 'angry') : t > w(7) ? 'grin' : 'surprised', look: [bt ? -.6 : .8, bt ? 0 : -.2], ...(bt && t > no ? { front: [-70, 70, 1], back: [70, 90, -1] } : i < 3 && t > w(7) && t < yl ? { front: [60, -170, -1] } : {}) }); });
  return s;
}
function s7(t, w) {                         // mahkamah: kos tinggi, mungkin dijual
  const m = w(4), k = w(6), a = w(11), d = w(13);
  let s = `<rect width="1080" height="1400" fill="#AEB9D6"/>` + `<path d="M0,1010 Q270,900 540,990 T1080,960 L1080,1190 L0,1190 Z" fill="#8FAF8A" stroke="${INK}" stroke-width="6"/><rect y="1180" width="1080" height="220" fill="#C9BFAF"/><path d="M0,1180 H1080" stroke="${INK}" stroke-width="7"/>`;
  s += t > w(2) - .1 ? `<g transform="translate(${f(shake(t, m, 12))},${f(lerp(700, 0, backOut(seg(t, w(2) - .1, m))))})">${mahkamah(540, 1186, 1.08)}</g>` : '';
  s += G(540, 620, pop(t, .05, .24) * (1 - seg(t, w(2) - .15, w(2))), T(0, 90, '?', 330, MERAH, 'stroke="#fff" stroke-width="30" paint-order="stroke" stroke-linejoin="round"'), Math.sin(t * 9) * 8);
  // kos
  const kb = 1 - seg(t, a - .15, a);
  if (t > k - .1 && kb > 0) for (let i = 0; i < 3; i++) { const p = dropP(t, k - .1 + i * .16, .22); if (p >= 0) s += `<g opacity="${f(kb * 10) / 10}">${bigSack(300 + i * 240, lerp(200, 1190, p), .74, ['KOS'], RED, '#C9473A', p < 1 ? 1.05 : 1 - .12 * punch(t, k + .12 + i * .16, 1, 9), 100)}</g>`; }
  s += cop(540, 560, t, w(7), 'KOS TINGGI!', DARAH, 108, -5).replace(/^<g/, `<g opacity="${t > w(9) - .05 ? 0 : 1}"`);
  if (t > a - .1) s += bidang(540, 900, .78 * pop(t, a - .1, .26), 0) + G(540, 800, pop(t, d - .05, .2) * (1 + .1 * punch(t, d)), `<path d="M0,40 V170" stroke="${INK}" stroke-width="26" stroke-linecap="round"/>${kotak(480, 170, DARAH, INK, 22, 12)}${T(0, 40, 'DIJUAL', 116, '#fff')}`, -4) + burst(540, 800, t, d, YEL, 290, 20);
  // tukul
  const hit = t < a ? 0 : t < d ? -50 * seg(t, a, d - .1) : -50 + 80 * easeIn(seg(t, d - .1, d));
  if (t > w(9)) s += G(800, 560, pop(t, w(9), .24), `<g transform="rotate(${f(hit)} 120 60)"><path d="M20,10 L130,70" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M20,10 L130,70" stroke="#C98A4B" stroke-width="18" stroke-linecap="round"/><g transform="rotate(28)"><rect x="-56" y="-62" width="92" height="136" rx="16" fill="#A66B3F" stroke="${INK}" stroke-width="10"/><path d="M-56,-32 H36 M-56,44 H36" stroke="${YEL}" stroke-width="10"/></g></g>`);
  const sd = t > k; s += along({ x: 130, y: 1356, s: .47, expr: sd ? 'sad' : 'smile', look: [.6, -.7], ...(sd ? { front: [36, -96, 1], back: [-36, -96, -1] } : {}) }) + uda({ x: 950, y: 1356, s: .47, expr: sd ? 'sad' : 'smile', look: [-.6, -.7], ...(sd ? { front: [36, -96, 1], back: [-36, -96, -1] } : {}) });
  return s;
}
function s8(t, w) {                         // lima geran siap; pagar tak payah
  const sp = w(1), tn = w(6), pg = w(7), tp = w(12), ht = w(16), st = w(18), pr = pop(t, pg, .22), jt = easeIn(seg(t, tp, tp + .4));
  let s = kampung(t * 2);
  s += confetti(t, w(3), 54, 540, 620);
  const c = easeOut(seg(t, ht, ht + .4)), Yb = 1330, k = .62, xs = XS.map(x => lerp(x, 540 + (x - 540) * .9, c));
  ORANG.forEach((fn, i) => {
    const up = t < tn || t > tp, peluk = t > ht;
    s += fn({ x: xs[i], y: Yb + hop(t + i * .11, 10, up ? 18 : 5), s: k, expr: t > ht ? 'happy' : t > pg && t < tp ? (i === 4 ? 'smile' : 'surprised') : 'grin', look: [(i === 4 ? -1 : (540 - xs[i]) / 500), -.2], ...(peluk ? { front: [i === 4 ? 96 : 140, i === 4 ? -140 : -10, -1], back: [i ? -140 : -96, i ? -10 : -140, 1] } : {}) });
    const p = pop(t, sp + i * .12 - .05, .24), fx = xs[i], fy = 740 + (i % 2) * 40 + Math.sin(t * 4 + i) * 8;
    s += geranK(lerp(fx, 540 + (i - 2) * 196, 1), t > tn - .1 && t < tp ? fy - 210 * easeOut(seg(t, tn - .1, tn + .15)) : t >= tp ? fy - 210 + 0 : fy, .92 * p, i, (i - 2) * 3);
  });
  if (pr > 0 && jt < 1) for (let i = 0; i < 4; i++) s += `<g transform="translate(0,${f(jt * 420)}) rotate(${f(jt * (i % 2 ? 40 : -40))} ${(XS[i] + XS[i + 1]) / 2} 1300)">${pagar((XS[i] + XS[i + 1]) / 2, 1370, 1.25, pop(t, pg + i * .07, .2))}</g>`;
  s += bual(590, 830, pop(t, tn, .22) * (1 - seg(t, w(10) - .05, w(10) + .05)), ['PASANG PAGAR TAK?'], 945, 925, INK, 62);
  s += bual(400, 820, pop(t, tp, .22) * (1 - seg(t, w(14) - .05, w(14) + .05)), ['TAK PAYAH!'], 150, 920, GREEN, 92);
  s += G(540, 778 + Math.sin(t * 5) * 6, pop(t, ht, .26) * (4.2 + .5 * Math.max(0, Math.sin(t * 9))), `<path d="M0,30 C-60,-10 -40,-50 0,-22 C40,-50 60,-10 0,30 Z" fill="${RED}" stroke="${INK}" stroke-width="3"/>`) + (t > st ? T(540, 790, 'SATU', 78, '#fff') : '') + burst(540, 800, t, st, YEL, 230, 20) + confetti(t, ht, 50, 540, 760);
  return s;
}
function s9(t, w) {                         // komen + follow
  const c = w(9), fo = w(13) + .1, on = t > fo;
  let s = rays(t * 4) + confetti(t, fo, 60, 540, 960);
  const taip = t < w(4) ? 'Masih kongsi, 5 nama!' : 'Dah ada geran sendiri!', n = t < w(4) ? Math.floor(clamp((t - w(0)) / (w(4) - w(0) - .2)) * taip.length) : Math.floor(clamp((t - w(4)) / (w(9) - .1 - w(4))) * taip.length), kur = Math.floor(t * 4) % 2 ? '|' : '';
  s += G(540, 560, pop(t, .02, .26) * (1 + .05 * punch(t, c)), `<path d="M-400,-125 H400 q40,0 40,40 V85 q0,40 -40,40 H-190 L-270,196 L-280,125 H-400 q-40,0 -40,-40 V-85 q0,-40 40,-40 Z" fill="#fff" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><circle cx="-350" r="52" fill="#BFE6FF" stroke="${INK}" stroke-width="9"/><g transform="translate(-350,34) scale(.16)">${house(0, 0, 1)}</g><text x="-274" y="-22" font-size="38" font-weight="700" fill="#8A8178" font-family="${FONT}">Komen kau</text><text x="-274" y="46" font-size="60" font-weight="700" fill="${INK}" font-family="${FONT}">${taip.slice(0, n)}${kur}</text>`, -1.5) + burst(540, 560, t, c, YEL, 420, 20);
  s += G(540, 855, .95 * pop(t, w(11), .24) * (1 + .2 * punch(t, fo, 1, 7) + (on ? 0 : .04 * Math.sin(t * 13))), `<rect x="-235" y="-62" width="470" height="124" rx="62" fill="${on ? GREEN : MERAH}" stroke="${INK}" stroke-width="10"/>${T(0, 26, on ? '✓ FOLLOWING' : '+ FOLLOW', on ? 58 : 76, '#fff')}`) + burst(540, 855, t, fo, YEL, 270, 20);
  const tpk = seg(t, fo - .35, fo), hv = 1 - seg(t, fo + .25, fo + .45);
  if (tpk > 0 && hv > 0) s += `<g transform="translate(${f(lerp(760, 620, easeOut(tpk)))},${f(lerp(1110, 893, easeOut(tpk)))}) rotate(-18)" opacity="${f(hv * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
  if (t < w(11)) s += G(540, 810 + Math.abs(Math.sin(t * 7)) * 34, pop(t, c, .24), `<path d="M-46,-90 H46 V6 H94 L0,94 L-94,6 H-46 Z" fill="${MERAH}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`);
  s += ORANG.map((fn, i) => { const x = 150 + i * 195; return fn({ x, y: 1350 + hop(t + i * .11, 10, on ? 30 : 16), s: .54, expr: 'grin', look: [(540 - x) / 500, -.6], ...(on ? cheer(t + i * .1, 13) : { front: [100, -120 + Math.sin(t * 13 + i) * 22, -1] }) }); }).join('');
  return s;
}

/* ---------- kad atas: [indeks perkataan, html] ---------- */
const two = (a, b, col, z = 98) => `<div style="font-size:58px">${a}</div><div style="font-size:${z}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('1 GERAN, 5 NAMA', 'JADI 5 GERAN?', MERAH, 90)], [8, () => two('BOLEH! NAMANYA', 'PECAH BAHAGIAN', GREEN, 84)]],
  [[-1, () => two('SEMPADAN VS BAHAGIAN', 'JANGAN KELIRU!', DARAH, 84)]],
  [[-1, () => two('LANGKAH 1', 'KUMPUL NAMA', UNGU)], [9, () => two('NAMA ARWAH?', 'URUS PUSAKA', DARAH)]],
  [[-1, () => two('LANGKAH 2', 'JURUUKUR', BIRU)], [10, () => two('INGAT! ADA', 'KELUASAN MINIMUM', DARAH, 78)]],
  [[-1, () => two('LANGKAH 3', 'BORANG 9B', GREEN)], [10, () => two('CUKAI TANAH', 'KENA LANGSAI!', DARAH, 90)], [14, () => two('LEPAS TU', 'HANTAR!', GREEN)]],
  [[-1, () => two('KALAU ADA YANG', 'TAK SETUJU?', DARAH)], [7, () => two('SYER MAJORITI', 'BOLEH MOHON', GREEN, 90)], [11, () => two('YANG LAIN ADA', '28 HARI', DARAH)]],
  [[-1, () => two('MASIH BUNTU?', 'MAHKAMAH', BIRU)], [5, () => two('TAPI AWAS', 'KOS TINGGI!', DARAH)], [9, () => two('TANAH BOLEH', 'DIARAH JUAL!', DARAH, 90)]],
  [[-1, () => two('AKHIRNYA', '5 GERAN SIAP!', GREEN, 92)], [14, () => two('GERAN ASING', 'HATI TETAP SATU', RED, 82)]],
  [[-1, () => two('TANAH KAU', 'MASIH KONGSI?', BIRU, 92)], [11, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH, 94)]],
];
const CAPS = [
  [[0, 'Satu geran'], [2, '<b>lima nama</b>'], [4, 'Nak jadi'], [6, '<b>lima geran?</b>'], [8, '<b>BOLEH!</b>'], [9, 'Namanya'], [10, '<b>PECAH BAHAGIAN</b>']],
  [[0, '<b>Jangan keliru!</b>'], [2, '<b>Pecah sempadan</b>'], [4, 'lot jadi banyak'], [7, 'tapi nama'], [9, '<b>tetap sama</b>'], [11, '<b>Pecah bahagian</b>'], [13, 'setiap orang'], [15, 'dapat <b>geran sendiri!</b>']],
  [[0, 'Langkah <b>SATU</b>'], [2, 'kumpul <b>semua nama</b>'], [5, 'Acik dah meninggal'], [8, 'jadi urus'], [10, '<b>pusaka dulu</b>'], [12, 'supaya waris'], [14, 'boleh <b>tandatangan</b>']],
  [[0, 'Langkah <b>DUA</b>'], [2, 'panggil <b>juruukur</b>'], [4, '<b>berlesen</b>'], [5, 'Dia ukur'], [7, 'dan buat <b>pelan</b>'], [10, '<b>INGAT!</b>'], [11, 'setiap bahagian ada'], [14, '<b>keluasan minimum!</b>']],
  [[0, 'Langkah <b>TIGA</b>'], [2, 'isi <b>Borang 9B</b>'], [6, 'sertakan <b>pelan</b>'], [8, 'dan <b>geran</b>'], [10, 'Cukai tanah'], [12, 'kena <b>LANGSAI!</b>'], [14, 'Lepas tu hantar'], [17, '<b>pejabat tanah</b>']],
  [[0, 'Kalau ada yang'], [3, '<b>TAK SETUJU?</b>'], [5, 'Pemegang syer'], [7, '<b>MAJORITI</b>'], [8, 'masih boleh mohon'], [11, 'Yang lain diberi'], [14, '<b>28 HARI</b>'], [18, 'untuk <b>bantah</b>']],
  [[0, 'Masih <b>buntu?</b>'], [2, 'Boleh pergi'], [4, '<b>mahkamah</b>'], [5, 'Tapi <b>KOS TINGGI</b>'], [8, 'dan mahkamah'], [10, 'boleh arah tanah'], [13, '<b>DIJUAL!</b>']],
  [[0, 'Akhirnya'], [1, '<b>5 geran</b> siap!'], [4, 'Bongsu tanya:'], [6, 'Perlu pasang <b>pagar</b> tak?'], [10, 'Along jawab:'], [12, '<b>TAK PAYAH!</b>'], [14, 'Geran asing'], [16, 'hati tetap <b>SATU!</b>']],
  [[0, 'Tanah kau'], [2, '<b>masih kongsi</b>'], [4, 'atau dah ada'], [7, '<b>geran sendiri?</b>'], [9, '<b>KOMEN SEKARANG!</b>'], [11, 'Jangan lupa'], [13, '<b>FOLLOW TAU!</b>']],
];
const REKA = 'Kisah rekaan untuk pengajaran.', UMUM = 'Info umum, bukan nasihat undang-undang.<br>';
const DISC = [REKA + '<br>Permohonan tertakluk kelulusan pihak berkuasa.', UMUM + 'Rujuk pejabat tanah negeri anda.', 'Bahagian si mati diuruskan melalui wakil / waris yang sah.<br>Rujuk pejabat tanah.',
  '*Tanah pertanian: lazimnya 0.4 hektar (1 ekar) setiap lot.<br>Berbeza ikut negeri. Semak pejabat tanah.', 'Dokumen dan bayaran berbeza ikut negeri.<br>Semak senarai semak pejabat tanah anda.',
  'KTN s.141A dan s.142. Contoh: lima syer sama rata.<br>Permohonan boleh ditolak jika bantahan munasabah.', 'KTN s.145. Dapatkan nasihat peguam dahulu.', REKA, 'Jangan kongsi nombor geran atau maklumat peribadi.'];
const HITS = [[2, 8, 10], [0, 9, 17], [5, 10, 15], [3, 9, 14], [3, 13, 18], [3, 7, 17], [4, 7, 13], [3, 12, 18], [9, 13]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9];
const WORDS = [12, 18, 16, 16, 19, 20, 14, 19, 15];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });

const $ = id => document.getElementById(id);
const cache = {};
function setHTML(id, html) { if (cache[id] !== html) { $(id).innerHTML = html; cache[id] = html; } }
$('stage').style.background = '#FFE9A8';
setHTML('tag', 'KISAH TANAH · BAHAGIAN 2' + (devicePixelRatio < 1 ? ' · PREVIEW' : ''));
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
