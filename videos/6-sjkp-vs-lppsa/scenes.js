// SJKP vs LPPSA untuk penjawat awam. Setiap aksi diikat pada masa perkataan: w(i) = saat perkataan ke-i dalam babak itu.
const MERAH = '#E8503E', BIRU = '#2F6FD0';
function split(t) {                         // gelanggang dua warna
  let s = `<rect width="1080" height="1400" fill="${MERAH}"/><path d="M640,0 H1080 V1400 H440 Z" fill="${BIRU}"/>`;
  for (let i = 0; i < 9; i++) { const y = ((i * 190 + t * 260) % 1710) - 200; s += `<path d="M0,${f(y)} L620,${f(y - 150)} L612,${f(y - 90)} L0,${f(y + 60)} Z" fill="#fff" opacity=".08"/><path d="M1080,${f(1400 - y)} L520,${f(1550 - y)} L528,${f(1490 - y)} L1080,${f(1340 - y)} Z" fill="#fff" opacity=".08"/>`; }
  return s + `<path d="M640,0 L440,1400" stroke="#fff" stroke-width="18"/><rect y="1180" width="1080" height="220" fill="#2B2622" opacity=".28"/>`;
}
const kad = (x, y, p, txt, sub, col, rot, k = 1) => G(x, y, p * k, `<rect x="-215" y="-120" width="430" height="240" rx="38" fill="#fff" stroke="${INK}" stroke-width="11"/><rect x="-195" y="-100" width="390" height="200" rx="26" fill="none" stroke="${col}" stroke-width="9"/>${T(0, sub ? 18 : 40, txt, 122, col)}${sub ? T(0, 74, sub, 42, INK) : ''}`, rot);
const vs = (x, y, p, t) => { let d = ''; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, r = i % 2 ? 92 : 138; d += `${i ? 'L' : 'M'}${f(Math.cos(a) * r)},${f(Math.sin(a) * r)} `; }
  return G(x, y, p, `<path d="${d}Z" fill="${YEL}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>${T(0, 36, 'VS', 108, INK)}`, Math.sin(t * 8) * 8); };
function bank(x, y, s) {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-230,-300 L0,-430 L230,-300 Z" fill="#F4EFE4" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><rect x="-210" y="-300" width="420" height="58" fill="${BLUE}" stroke="${INK}" stroke-width="8"/>${T(0, -255, 'BANK', 50, '#fff')}
   ${[-160, -55, 55, 160].map(k => `<rect x="${k - 27}" y="-242" width="54" height="198" fill="#fff" stroke="${INK}" stroke-width="8"/>`).join('')}<rect x="-236" y="-46" width="472" height="46" fill="#DCD3C2" stroke="${INK}" stroke-width="9"/></g>`;
}
const perisai = (x, y, p, lines, col, rot = 0) => G(x, y, p, `<path d="M0,-190 Q90,-140 180,-150 Q190,60 0,190 Q-190,60 -180,-150 Q-90,-140 0,-190 Z" fill="${col}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><path d="M0,-152 Q76,-114 148,-120 Q152,46 0,148 Q-152,46 -148,-120 Q-76,-114 0,-152 Z" fill="none" stroke="#fff" stroke-width="7" opacity=".8"/>${lines.map((l, i) => T(0, -22 + i * 60, l, 52, '#fff')).join('')}`, rot);
const orang = (t, o) => man({ s: 1, shirt: '#2E8B7A', pants: '#2E8B7A', hat: 'songkok', sampin: true, ...o });

function s1(t, w) {                         // hook: STOP, kemudian dua kad berlanggar
  let s = split(t);
  const a = w(7), b = w(9);
  const L = backOut(seg(t, a - .08, a + .2)), R = backOut(seg(t, b - .08, b + .2));
  if (t > a - .08) s += kad(lerp(-300, 285, L), 500 + Math.sin(t * 9) * 8, 1, 'SJKP', '', MERAH, -5, .98);
  if (t > b - .08) s += kad(lerp(1380, 795, R), 500 - Math.sin(t * 9) * 8, 1, 'LPPSA', '', BIRU, 5, .98);
  s += vs(540, 672, .84 * pop(t, w(8) - .02, .25) * (1 + .12 * punch(t, b + .05)), t);
  s += burst(540, 540, t, b + .08, YEL, 210, 20);
  const st = pop(t, w(2) - .06, .2) * (1 - easeIn(seg(t, w(5) - .1, w(5) + .12)));
  const oc = 'M-66,-160 H66 L160,-66 V66 L66,160 H-66 L-160,66 V-66 Z';
  s += G(540, 560, st * 1.35, `<path d="${oc}" fill="#D62839" stroke="${INK}" stroke-width="12"/><path d="${oc}" fill="none" stroke="#fff" stroke-width="9" transform="scale(.87)"/>${T(0, 34, 'STOP!', 98, '#fff')}`, shake(t, w(2), 14));
  s += burst(540, 560, t, w(2), '#fff', 250, 18);
  const end = t > w(10), wag = Math.sin(t * 16) * 26;
  s += woman({ x: 330, y: 1300 + (t < w(2) ? hop(t, 11, 24) : 0) + shake(t, b, 14), s: .92, expr: end ? 'sad' : t > w(2) ? 'surprised' : 'grin', look: [.4, -.6], sway: Math.sin(t * 9) * 9,
    ...(end ? { front: [36, -96, 1], back: [-36, -96, -1] } : t > w(2) && t < w(5) ? { front: [70, -160, -1], back: [-90, -120, 1] } : { front: [90 + wag, -130, -1], back: [-90 - wag, -130, 1] }), tilt: Math.sin(t * 9) * 4 }).svg;
  s += orang(t, { x: 750, y: 1300 + (t < w(2) ? hop(t + .15, 11, 24) : 0) + shake(t, b, 14), s: .92, expr: end ? 'sad' : t > w(2) ? 'surprised' : 'grin', look: [-.4, -.6],
    ...(end ? { front: [40, -100, 1], back: [-40, -100, -1] } : { front: [110, -110 + wag, -1], back: [-60, -80 - wag, 1] }), tilt: -Math.sin(t * 9) * 4 }).svg;
  return s;
}
function s2(t, w) {                         // LPPSA: 100%, tetap 4%
  let s = rays(t * 3, '#CFE2FF', '#A9CBFF') + confetti(t, w(11), 40, 690, 900) + kad(690, 500, pop(t, 0, .28), 'LPPSA', 'penjawat awam', BIRU, -3, .92);
  s += G(690, 810, pop(t, w(7), .26), `<circle r="170" fill="${GREEN}" stroke="${INK}" stroke-width="11"/><circle r="146" fill="none" stroke="#fff" stroke-width="8"/>${T(0, -52, 'SAMPAI', 44, '#fff')}${T(-4, 48, '100%*', 98, '#fff')}`, Math.sin(t * 6) * 4);
  s += burst(690, 790, t, w(7), YEL, 190, 18);
  s += badge(690, 1090, pop(t, w(9), .26) * (1 + .04 * Math.sin(t * 11)), ['KADAR TETAP', '4%* SETAHUN'], BIRU, '#fff', 560, 3, 74) + burst(690, 1090, t, w(11), '#fff', 300, 16);
  s += woman({ x: 200, y: 1290 + hop(t, 10, t > w(7) ? 32 : 16), expr: 'grin', look: [.9, -.3], sway: Math.sin(t * 9) * 10, ...(t > w(11) ? cheer(t, 13) : { front: [140, -90 + Math.sin(t * 11) * 20, -1], back: [-84, 30, 1] }), tilt: Math.sin(t * 9) * 4 }).svg;
  return s;
}
function s3(t, w) {                         // SJKP: kerajaan jamin loan bank
  let s = rays(t * 3, '#FFE0D6', '#FFC4B3') + kad(690, 500, pop(t, 0, .28), 'SJKP', 'rumah pertama', MERAH, 3, .92);
  const sh = pop(t, w(3), .26), rise = backOut(seg(t, w(2), w(2) + .3)), nxt = seg(t, w(8) - .1, w(8) + .2);
  if (t > w(2) && nxt < 1) s += `<g transform="translate(${f(nxt * 700)},0)">` + bank(690, lerp(1700, 1240, rise), 1.12) + perisai(800, 1010, sh, ['KERAJAAN', 'JAMIN'], GREEN, 6) + '</g>' + burst(800, 1010, t, w(3), YEL, 210, 16);
  if (nxt > 0) s += house(690, 1240, 1.15 * backOut(nxt)) + badge(690, 960, pop(t, w(10), .26), ['MAKSIMUM', 'RM500,000*'], MERAH, '#FFF1EE', 540, -4, 80) + burst(690, 960, t, w(11), '#fff', 300, 16);
  s += orang(t, { x: 200, y: 1290 + hop(t, 10, 20), expr: t > w(3) ? 'grin' : 'smile', look: [.8, -.2], front: [130, -80 + Math.sin(t * 11) * 24, -1], back: [-80, 50, 1], tilt: Math.sin(t * 8) * 4 }).svg;
  return s;
}
function s4(t, w) {                         // duduk sendiri -> LPPSA
  const pk = w(8);
  let s = street(t * 3) + wau(170, 440 + Math.sin(t * 2) * 18, .5, Math.sin(t * 2.4) * 14) + house(700, 1184, 1.35 * (1 + .06 * punch(t, w(2))), '#4C8FD6');
  s += badge(700, 540, pop(t, w(1), .26) * (1 - seg(t, pk - .1, pk + .05)), ['1 RUMAH'], BLUE, '#fff', 380, -4, 78);
  s += confetti(t, w(9), 44, 640, 760);
  for (let i = 0; i < 3; i++) { const q = (t * .8 + i / 3) % 1, y = 980 - q * 330; if (t > w(5)) s += `<path transform="translate(${f(700 + (i - 1) * 130 + Math.sin(q * 7 + i) * 24)},${f(y)}) scale(${f((1 - q) * 12) / 10})" d="M0,30 C-60,-10 -40,-50 0,-22 C40,-50 60,-10 0,30 Z" fill="${RED}" stroke="${INK}" stroke-width="6"/>`; }
  s += kad(700, 680, pop(t, w(9) - .1, .26) * (1 + .04 * Math.sin(t * 11)), 'LPPSA', 'pilihan padu ✓', BIRU, -5, 1.15) + burst(700, 680, t, w(9), YEL, 280, 20);
  s += woman({ x: 215, y: 1290 + hop(t, 10, t > w(7) ? 36 : 14), expr: t > w(5) ? 'grin' : 'confident', look: [.8, -.2], sway: Math.sin(t * 9) * 9, holdF: t > w(5) ? 'key' : undefined,
    front: t > w(5) ? [100, -130 + Math.sin(t * 12) * 16, -1] : [120, -110 + Math.sin(t * 12) * 24, -1], back: t > w(7) ? [-96, -140, 1] : [-80, 40, 1], tilt: Math.sin(t * 9) * 4 }).svg;
  return s;
}
function s5(t, w) {                         // tiga rumah bertangga
  let s = rays(t * 4);
  const R = [['SJKP', 'sampai 100%', MERAH, w(9), 370, 130, '#E07A5F'], ['BANK', 'sampai 90%', '#7A5BB5', w(11), 622, 240, '#9B6FC4'], ['LPPSA', 'sampai 100%', BIRU, w(15), 874, 350, '#4C8FD6']];
  R.forEach(([n, sub, c, h, x, tall, roof], i) => {
    const up = easeOut(seg(t, w(5) + i * .1, w(5) + .3 + i * .1)), y0 = 1330 - tall * up;
    if (up > 0) s += `<rect x="${x - 122}" y="${f(y0)}" width="244" height="${f(1330 - y0)}" fill="#F4EFE4" stroke="${INK}" stroke-width="9"/>` + G(x, y0 + 58, up, `<circle r="42" fill="${c}" stroke="${INK}" stroke-width="7"/>${T(0, 20, i + 1, 58, '#fff')}`);
    const d = dropP(t, h - .16, .18); if (d < 0) return;
    const sq = d < 1 ? 1.08 : 1 - .2 * punch(t, h + .02, 1, 9);
    s += `<g transform="translate(${x},${f(lerp(-100, y0, d))}) scale(${f((2 - sq) * 51) / 100},${f(sq * 51) / 100})">${house(0, 0, 1, roof)}</g>`;
    s += G(x, y0 - 305, pop(t, h + .04, .24), `<rect x="-128" y="-74" width="256" height="136" rx="24" fill="${c}" stroke="${INK}" stroke-width="8"/>${T(0, -6, n, 74, '#fff')}${T(0, 42, sub, 36, '#fff')}`, i % 2 ? 3 : -3) + burst(x, y0 - 110, t, h + .02, '#fff', 150, 14);
  });
  s += woman({ x: 135, y: 1310 + hop(t, 10, 22), s: .7, expr: t > w(15) ? 'grin' : t > w(5) ? 'confident' : 'surprised', look: [.8, -.4], sway: Math.sin(t * 9) * 9, ...(t > w(15) ? cheer(t, 13) : { front: [130, -100 + Math.sin(t * 11) * 22, -1], back: [-70, 40, 1] }), tilt: Math.sin(t * 9) * 4 }).svg;
  return s;
}
function s6(t, w) {                         // SJKP: untuk didiami, bukan terus sewa
  const no = w(8);
  let s = rays(t * 3, '#FFD9CF', '#FFBFAF') + house(700, 1240, 1.3);
  s += badge(655, 520, pop(t, w(4), .26) * (1 + .04 * Math.sin(t * 11)), ['✓ DUDUK SENDIRI'], GREEN, '#E7F8EE', 600, -3, 62) + burst(700, 520, t, w(4), YEL, 320, 16);
  s += G(700, 930, pop(t, w(7), .26), `<path d="M-90,-150 L-90,-90 M90,-150 L90,-90" stroke="${INK}" stroke-width="9"/><rect x="-215" y="-95" width="430" height="170" rx="22" fill="${YEL}" stroke="${INK}" stroke-width="10"/>${T(0, 24, 'UNTUK DISEWA', 60, INK)}`, Math.sin(t * 7) * 4);
  s += G(700, 920, pop(t, no + .05, .22), `<path d="M-180,-130 L180,130 M180,-130 L-180,130" stroke="${INK}" stroke-width="50" stroke-linecap="round"/><path d="M-180,-130 L180,130 M180,-130 L-180,130" stroke="#D62839" stroke-width="28" stroke-linecap="round"/>`) + burst(700, 920, t, no + .05, '#fff', 270, 18);
  const wag = Math.sin(t * 17) * 34;
  s += orang(t, { x: 200, y: 1290 + shake(t, no, 18) + (t < w(1) ? hop(t, 12, 26) : 0), expr: t > w(6) || t < w(1) ? 'surprised' : 'smile', look: [.8, -.2], front: t > w(6) || t < w(1) ? [100 + wag, -130, -1] : [130, -70, -1], back: t > w(6) ? [-90 + wag, -120, 1] : [-80, 40, 1], tilt: Math.sin(t * 9) * 4 }).svg;
  return s;
}
function s7(t, w) {                         // berita baru: LPPSA kali kedua
  let s = `<rect width="1080" height="1400" fill="#16305F"/>`;
  for (let i = 0; i < 14; i++) s += `<path d="M${f(((i * 170 + t * 190) % 2380) - 700)},0 l-420,1400 h80 l420,-1400 Z" fill="#fff" opacity=".05"/>`;
  s += `<rect y="1180" width="1080" height="220" fill="#0F2247"/><line y1="1180" y2="1180" x2="1080" stroke="${INK}" stroke-width="7"/>`;
  s += G(680, 460, pop(t, w(0), .24) * (1 + .05 * Math.sin(t * 13)), `<rect x="-250" y="-62" width="500" height="124" rx="18" fill="#D62839" stroke="#fff" stroke-width="8"/>${T(0, 26, 'BERITA BAIK!', 74, '#fff')}`, -3) + burst(680, 460, t, w(0), YEL, 280, 16);
  const col = (x, n, h, roof) => { const p = dropP(t, h - .16, .18); return p < 0 ? '' : `<g transform="translate(${x},${f(lerp(200, 1184, p))}) scale(.78,${f((.78 - .14 * punch(t, h + .02, 1, 9)) * 100) / 100})">${house(0, 0, 1, roof)}</g>` + burst(x, 1010, t, h + .02, '#fff', 160, 14) + G(x, 760, pop(t, h + .05, .24), `<rect x="-150" y="-52" width="300" height="104" rx="22" fill="${BIRU}" stroke="${INK}" stroke-width="8"/>${T(0, 24, n, 64, '#fff')}`, -3); };
  s += col(515, 'LPPSA 1', w(3), '#4C8FD6') + col(848, 'LPPSA 2', w(6), '#2EB872');
  const bar = pop(t, w(9), .24), pr = .35 + .05 * Math.sin(t * 6);
  s += G(515, 1270, bar, `<rect x="-160" y="-44" width="320" height="88" rx="20" fill="#fff" stroke="${INK}" stroke-width="8"/><rect x="-144" y="8" width="288" height="24" rx="12" fill="#D9D2C5"/><rect x="-144" y="8" width="${f(288 * pr)}" height="24" rx="12" fill="${YEL}"/>${T(0, -4, 'belum habis', 42, INK)}`, 2);
  s += badge(848, 1270, pop(t, w(11), .24), ['BOLEH! 90%*'], GREEN, '#E7F8EE', 316, -4, 47) + burst(870, 1270, t, w(11), YEL, 190, 14);
  s += woman({ x: 175, y: 1300 + hop(t, 11, t > w(6) ? 36 : 18), s: .9, expr: 'grin', look: [.8, -.3], sway: Math.sin(t * 9) * 10, ...(t > w(6) ? cheer(t, 13) : { front: [120, -110 + Math.sin(t * 12) * 22, -1], back: [-80, 30, 1] }), tilt: Math.sin(t * 9) * 4 }).svg;
  return s + confetti(t, w(6), 46, 700, 800);
}
function s8(t, w) {                         // undi: team mana?
  let s = split(t);
  const a = w(2), b = w(5), pul = (h) => 1 + .14 * punch(t, h, 1, 6) + .035 * Math.sin(t * 10 + h);
  s += kad(285, 500, pop(t, .02, .24) * pul(a), 'SJKP', 'TEAM MERAH', MERAH, -6) + kad(795, 500, pop(t, .08, .24) * pul(b), 'LPPSA', 'TEAM BIRU', BIRU, 6) + vs(540, 668, pop(t, .12, .24) * .78, t);
  s += burst(268, 500, t, a, YEL, 250, 18) + burst(812, 500, t, b, YEL, 250, 18);
  const wv = Math.sin(t * 14) * 24;
  s += woman({ x: 240, y: 1300 + (t > a ? hop(t, 11, 40) : 0), s: .92, expr: 'grin', look: [.3, -.4], sway: Math.sin(t * 9) * 10, front: [90, -150 + wv, -1], back: [-90, -150 - wv, 1], tilt: Math.sin(t * 9) * 5 }).svg;
  s += orang(t, { x: 840, y: 1300 + (t > b ? hop(t + .1, 11, 40) : 0), s: .92, expr: 'grin', look: [-.3, -.4], front: [90, -150 - wv, -1], back: [-90, -150 + wv, 1], tilt: -Math.sin(t * 9) * 5 }).svg;
  return s + confetti(t, b, 44, 540, 760);
}
function s9(t, w) {                         // ajakan: follow, kemudian komen
  const tap = w(2) + .12, on = t > tap, c = w(8);
  let s = rays(t * 4) + wau(160, 440 + Math.sin(t * 2.2) * 18, .5, Math.sin(t * 2) * 12) + wau(930, 450 - Math.sin(t * 2.2) * 18, .5, -Math.sin(t * 2) * 12) + confetti(t, tap, 60, 540, 640);
  s += G(540, 510, pop(t, 0, .26), `<circle r="122" fill="#fff" stroke="${INK}" stroke-width="10"/><circle r="104" fill="#BFE6FF" stroke="${on ? GREEN : MERAH}" stroke-width="10"/>` + house(0, 74, .34));
  s += G(540, 722, pop(t, .08, .26) * (1 + .2 * punch(t, tap, 1, 7) + (on ? 0 : .04 * Math.sin(t * 13))), `<rect x="-235" y="-62" width="470" height="124" rx="62" fill="${on ? GREEN : MERAH}" stroke="${INK}" stroke-width="10"/>${T(0, 26, on ? '✓ FOLLOWING' : '+ FOLLOW', on ? 58 : 76, '#fff')}`);
  s += burst(540, 700, t, tap, YEL, 250, 20);
  const tp = seg(t, tap - .35, tap), hv = 1 - seg(t, tap + .25, tap + .45);     // jari menekan butang
  if (tp > 0 && hv > 0) s += `<g transform="translate(${f(lerp(760, 610, easeOut(tp)))},${f(lerp(1000, 760, easeOut(tp)) + (on ? 0 : 6))}) rotate(-18)" opacity="${f(hv * 10) / 10}"><path d="M-20,0 q0,-26 20,-26 q20,0 20,26 V76 l44,10 q26,8 22,36 l-12,70 H-28 L-66,118 q-12,-22 8,-30 q16,-4 38,16 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></g>`;
  [['TIPS', MERAH, w(11)], ['ILMU', BIRU, w(13)], ['PROPERTY', GREEN, w(15)]].forEach(([n, col, h], i) => { s += G(540, 888 + i * 122, pop(t, h - .03, .24) * (1 + .03 * Math.sin(t * 11 + i)), `<rect x="-190" y="-52" width="380" height="104" rx="30" fill="#fff" stroke="${col}" stroke-width="11"/>${T(0, 25, n, 70, col)}`, i % 2 ? 3 : -3) + burst(540, 888 + i * 122, t, h, YEL, 200, 14); });
  s += G(540, 1262 + Math.abs(Math.sin(t * 7)) * 18, .66 * pop(t, w(15) + .35, .24), `<path d="M-46,-90 H46 V6 H94 L0,94 L-94,6 H-46 Z" fill="${MERAH}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`);
  const wv = Math.sin(t * 13) * 22, H = o => hop(t + o, 10, on ? 34 : 14);
  s += woman({ x: 180, y: 1305 + H(0), s: .86, expr: 'grin', look: [.6, -.3], sway: Math.sin(t * 9) * 10, ...(t > c ? { front: [110, 30 + wv, -1], back: [-90, -140 + wv, 1] } : { front: [120, -110 + wv, -1], back: [-80, 30, 1] }), tilt: Math.sin(t * 9) * 4 }).svg;
  s += orang(t, { x: 900, y: 1305 + H(.15), s: .86, expr: 'grin', look: [-.6, -.3], front: t > c ? [90, -140 - wv, -1] : [70, 40, -1], back: t > c ? [-110, 30 + wv, 1] : [-120, -110 + wv, 1], tilt: -Math.sin(t * 9) * 4 }).svg;
  return s;
}

/* ---------- kad atas: [indeks perkataan, html] ---------- */
const two = (a, b, col, z = 98) => `<div style="font-size:58px">${a}</div><div style="font-size:${z}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('PENJAWAT AWAM', 'RUMAH PERTAMA?', MERAH, 88)], [10, () => two('SILAP PILIH', 'MENYESAL!', MERAH)]],
  [[-1, () => two('PILIHAN 1', 'LPPSA', BIRU)]],
  [[-1, () => two('PILIHAN 2', 'SJKP', MERAH)]],
  [[-1, () => two('SITUASI 1', 'DUDUK SENDIRI', BLUE, 86)], [8, () => two('DUDUK SENDIRI?', 'AMBIL LPPSA!', BIRU, 90)]],
  [[-1, () => two('SITUASI 2', 'KUMPUL RUMAH', BLUE, 86)], [5, () => two('INI SUSUNAN DIA', 'STRATEGI 3 RUMAH', GREEN, 78)]],
  [[-1, () => two('⚠️ SYARAT SJKP', 'JANGAN SILAP!', MERAH, 90)]],
  [[-1, () => two('BARU! MULAI OKT 2026', 'LPPSA KALI KE-2', BIRU, 84)]],
  [[-1, () => two('UNDI SEKARANG', 'TEAM MANA?', INK)]],
  [[-1, () => two('JANGAN LUPA', 'FOLLOW TAU!', MERAH, 94)], [7, () => two('NAK TAHU APA?', 'KOMEN BAWAH!', BIRU, 90)]],
];
const CAPS = [
  [[0, 'Penjawat awam,'], [2, '<b>STOP!</b>'], [3, 'Rumah pertama'], [5, 'nak guna <b>SJKP</b>'], [8, 'ke <b>LPPSA?</b>'], [10, 'Silap pilih,'], [12, '<b>MENYESAL!</b>']],
  [[0, '<b>LPPSA</b>'], [1, 'loan khas'], [3, '<b>penjawat awam</b>'], [5, 'Boleh sampai'], [7, '<b>100%</b>'], [9, 'kadar <b>tetap 4%!</b>']],
  [[0, '<b>SJKP</b> pula'], [2, '<b>kerajaan jamin</b>'], [4, 'loan bank kau'], [7, 'Untuk <b>rumah pertama</b>'], [10, 'maksimum'], [11, '<b>RM500 ribu</b>']],
  [[0, 'Nak <b>1 rumah</b> je?'], [4, 'untuk'], [5, '<b>duduk sendiri?</b>'], [7, '<b>SENANG!</b>'], [8, 'Pilih <b>LPPSA!</b>']],
  [[0, 'Tapi nak <b>kumpul</b>'], [3, '<b>banyak rumah?</b>'], [5, 'Ini strategi dia!'], [8, 'Pertama <b>SJKP</b>'], [10, 'Kedua <b>loan bank</b>'], [13, 'Ketiga'], [14, 'baru <b>LPPSA!</b>']],
  [[0, '<b>INGAT!</b>'], [1, 'Rumah <b>SJKP</b>'], [3, 'kena <b>duduk sendiri</b>'], [6, 'Bukan beli'], [8, '<b>terus sewa!</b>']],
  [[0, '<b>BERITA BAIK!</b>'], [2, 'Sekarang <b>LPPSA</b>'], [4, 'boleh mohon'], [6, '<b>KALI KEDUA!</b>'], [8, 'walaupun yang'], [10, 'pertama <b>belum habis!</b>']],
  [[0, 'Kau <b>team SJKP</b>'], [3, 'ke <b>team LPPSA?</b>']],
  [[0, 'Jangan lupa'], [2, '<b>FOLLOW TAU!</b>'], [4, 'untuk <b>lebih info</b>'], [7, 'Korang <b>KOMEN</b>'], [9, 'nak tahu <b>tips</b>'], [12, 'atau <b>ilmu</b>'], [14, 'tentang <b>PROPERTY!</b>']],
];
const DISC = ['Info umum. Semak kelayakan dengan LPPSA dan bank.', '*Tertakluk kelayakan. Kadar 4% bagi pembiayaan sehingga RM750k.', '*Jumlah pembiayaan. Tertakluk syarat SJKP dan bank.', 'Info umum. Semak kelayakan dengan LPPSA.',
  'Contoh strategi, bukan nasihat kewangan.<br>Setiap loan tertakluk gaji, komitmen dan kelulusan.', '*Syarat SJKP: pembelian kali pertama untuk didiami.', '*Mulai 4 Okt 2026. Sehingga 90% jika yang pertama belum selesai.<br>Tertakluk baki kelayakan LPPSA.', 'Info umum. Semak kelayakan dengan LPPSA dan bank.', 'Info umum. Semak kelayakan dengan LPPSA dan bank.'];
const HITS = [[2, 7, 9, 12], [0, 7, 11], [3, 11], [2, 9], [9, 11, 15], [0, 4, 8], [0, 6, 11], [2, 5], [2, 8, 15]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8, s9];
const WORDS = [13, 13, 14, 10, 16, 10, 13, 6, 16];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });

const $ = id => document.getElementById(id);
const cache = {};
function setHTML(id, html) { if (cache[id] !== html) { $(id).innerHTML = html; cache[id] = html; } }
$('stage').style.background = '#FFE9A8';
setHTML('tag', 'SJKP vs LPPSA' + (devicePixelRatio < 1 ? ' · PREVIEW' : ''));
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
