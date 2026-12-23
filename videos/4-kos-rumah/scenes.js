// Enam babak "4 kos tersembunyi beli rumah".
// Setiap aksi diikat pada masa perkataan: w(i) = saat perkataan ke-i mula disebut dalam babak itu.
const RED = '#E25C4B', GREEN = '#1F9D5C', YEL = '#FFC83D', BLUE = '#3A5A8C';
const FONT = "Fredoka, 'Noto Color Emoji'";
const HOLD_END = 1.7, PAD = 0.12;
const DUR = FIT.map((x, i) => x.len + (i === FIT.length - 1 ? HOLD_END : PAD));
const STARTS = []; let TOTAL = 0; for (const d of DUR) { STARTS.push(TOTAL); TOTAL += d; }

const T = (x, y, txt, size, fill = INK, extra = '') =>
  `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${fill}" font-family="${FONT}" ${extra}>${txt}</text>`;
const G = (x, y, p, inner, rot = 0) => p <= 0 ? '' :
  `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${Math.round(p * 1000) / 1000})">${inner}</g>`;
const rm = n => 'RM' + Math.round(n).toLocaleString('en-US');
const count = (t, t0, d, to) => rm(to * easeOut(seg(t, t0, t0 + d)));
const dropP = (t, t0, d = .32) => t < t0 ? -1 : easeIn(clamp((t - t0) / d));
const shake = (t, t0, a = 12) => t < t0 || t > t0 + .35 ? 0 : Math.sin((t - t0) * 70) * a * (1 - (t - t0) / .35);

function rays(lt, a = '#FFE9A8', b = '#FFD666') {
  let s = `<rect width="1080" height="1400" fill="${a}"/><g transform="translate(540,760) rotate(${f(lt * 8)})">`;
  for (let i = 0; i < 18; i++) {
    const p = i * Math.PI / 9;
    s += `<path d="M0,0 L${f(Math.cos(p) * 1500)},${f(Math.sin(p) * 1500)} L${f(Math.cos(p + .17) * 1500)},${f(Math.sin(p + .17) * 1500)} Z" fill="${b}"/>`;
  }
  return s + `</g><rect x="0" y="1180" width="1080" height="220" fill="#EAD9B8"/><line x1="0" y1="1180" x2="1080" y2="1180" stroke="${INK}" stroke-width="7"/>`;
}
function street(lt) {
  let s = `<rect width="1080" height="1400" fill="#BFE6FF"/>`;
  for (const [x, y, k] of [[180, 470, 1], [820, 400, 1.2]]) {
    const cx = x + Math.sin(lt * .5 + k) * 18;
    s += `<g transform="translate(${f(cx)},${y}) scale(${k})"><path d="M-80,30 a34,34 0 0 1 10,-64 a48,48 0 0 1 88,-12 a38,38 0 0 1 62,42 a20,20 0 0 1 -6,34 Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`;
  }
  s += `<path d="M0,1010 Q270,900 540,990 T1080,960 L1080,1190 L0,1190 Z" fill="#9BD586" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="0" y="1180" width="1080" height="220" fill="#D9CDB8"/><line x1="0" y1="1180" x2="1080" y2="1180" stroke="${INK}" stroke-width="7"/>`;
  for (let i = 0; i < 8; i++) s += `<line x1="${i * 160}" y1="1184" x2="${i * 160 - 70}" y2="1400" stroke="#C2B59E" stroke-width="4"/>`;
  return s;
}
// Rumah teres; (x, y) = tengah tapak
function house(x, y, s = 1, roof = '#E07A5F') {
  return `<g transform="translate(${f(x)},${f(y)}) scale(${s})">
   <rect x="-200" y="-290" width="400" height="290" fill="#FFF6E3" stroke="${INK}" stroke-width="7"/>
   <path d="M-246,-280 L0,-470 L246,-280 Z" fill="${roof}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
   <circle cx="0" cy="-350" r="32" fill="#BFE6FF" stroke="${INK}" stroke-width="6"/>
   <rect x="-45" y="-170" width="90" height="170" rx="6" fill="#B57B4B" stroke="${INK}" stroke-width="6"/><circle cx="26" cy="-84" r="7" fill="#E2B53A" stroke="${INK}" stroke-width="3"/>
   ${[-130, 130].map(wx => `<rect x="${wx - 48}" y="-215" width="96" height="100" rx="6" fill="#BFE6FF" stroke="${INK}" stroke-width="6"/><path d="M${wx},-215 V-115 M${wx - 48},-165 H${wx + 48}" stroke="${INK}" stroke-width="5"/>`).join('')}
  </g>`;
}
// Guni kos bernombor; (x, y) = tapak
function sack(x, y, n, sq = 1, col = RED, dark = '#C9473A') {
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f((2 - sq) * 100) / 100},${f(sq * 100) / 100})">
   <path d="M-34,-128 Q-92,-90 -84,-26 Q-80,0 0,0 Q80,0 84,-26 Q92,-90 34,-128 Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
   <path d="M-42,-164 Q-14,-146 0,-162 Q14,-146 42,-164 L30,-126 L-30,-126 Z" fill="${dark}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
   <circle cx="0" cy="-60" r="39" fill="#fff" stroke="${INK}" stroke-width="6"/>${T(0, -42, n, 54, col)}</g>`;
}
function paper(x, y, p, title, col, rot = 0) {
  return G(x, y, p, `<rect x="-92" y="-124" width="184" height="248" rx="12" fill="#fff" stroke="${INK}" stroke-width="6"/>
   <rect x="-92" y="-124" width="184" height="66" rx="12" fill="${col}" stroke="${INK}" stroke-width="6"/>${T(0, -76, title, 46, '#fff')}
   ${[-28, 2, 32].map(k => `<line x1="-62" y1="${k}" x2="${k === 32 ? 20 : 62}" y2="${k}" stroke="#C9C1B4" stroke-width="8" stroke-linecap="round"/>`).join('')}
   <path d="M-56,84 q14,-30 26,0 q10,16 22,-10 q14,-14 26,8" stroke="${BLUE}" stroke-width="6" fill="none" stroke-linecap="round"/>`, rot);
}
function badge(x, y, p, lines, col = GREEN, bg = '#E7F8EE', w = 470, rot = -6, size = 46) {
  const h = lines.length * (size + 8) + 44;
  return G(x, y, p, `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="20" fill="${bg}" stroke="${col}" stroke-width="10"/>` +
    lines.map((l, i) => T(0, -h / 2 + 22 + (i + .82) * (size + 8), l, size, col)).join(''), rot);
}
// Lelaki lidi: badan sama besar dengan watak perempuan
function man(o) {
  const { x, y, s = 1, flip = false, expr = 'smile', look = [0, 0], shirt = '#34425A', pants = '#4A4A55', tie = null, hat = false, tilt = 0, legs = true } = o;
  const shY = -395, headY = -525, cy = headY + 6;
  let g = legs ? `<ellipse cx="0" cy="4" rx="105" ry="16" fill="#000" opacity=".12"/>` : '';
  if (legs) for (const k of [-1, 1]) {
    g += `<path d="M${k * 26},-210 L${k * 30},-16" stroke="${INK}" stroke-width="44"/><path d="M${k * 26},-216 L${k * 30},-18" stroke="${pants}" stroke-width="32"/>`;
    g += `<ellipse cx="${k * 30 + 10}" cy="-8" rx="36" ry="15" fill="${INK}"/>`;
  }
  g += `<path d="M-64,${shY + 14} Q0,${shY - 10} 64,${shY + 14} L68,-196 Q0,-184 -68,-196 Z" fill="${shirt}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  if (tie) g += `<path d="M-26,${shY + 2} L0,${shY + 66} L26,${shY + 2} Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-9,${shY + 14} L9,${shY + 14} L14,${shY + 100} L0,${shY + 122} L-14,${shY + 100} Z" fill="${tie}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  let h = `<circle cx="0" cy="${cy}" r="96" fill="#fff" stroke="${INK}" stroke-width="6"/>` + face(cy + 6, expr, look);
  h += hat
    ? `<path d="M-100,${cy - 40} Q-96,${cy - 134} 0,${cy - 136} Q96,${cy - 134} 100,${cy - 40} Z" fill="${YEL}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-22,${cy - 134} L-18,${cy - 44} M22,${cy - 134} L18,${cy - 44}" stroke="${INK}" stroke-width="5"/><rect x="-118" y="${cy - 50}" width="246" height="20" rx="10" fill="${YEL}" stroke="${INK}" stroke-width="6"/>`
    : `<path d="M-96,${cy - 14} Q-110,${cy - 112} 0,${cy - 112} Q110,${cy - 112} 96,${cy - 14} Q80,${cy - 62} 26,${cy - 60} Q-40,${cy - 56} -70,${cy - 62} Q-88,${cy - 44} -96,${cy - 14} Z" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  g += `<g transform="rotate(${f(tilt)} 0 ${shY})">${h}</g>`;
  const arm = (sx, a) => {
    const A = ik(sx, shY + 36, sx + a[0], shY + 36 + a[1], a[2]);
    g += `<path d="M${sx},${shY + 36} L${f(A.ex)},${f(A.ey)} L${f(A.hx)},${f(A.hy)}" stroke="${INK}" stroke-width="33" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
     <path d="M${sx},${shY + 36} L${f(A.ex)},${f(A.ey)} L${f(A.hx)},${f(A.hy)}" stroke="${shirt}" stroke-width="21" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` + handSvg(A.hx, A.hy);
    return A;
  };
  arm(-52, o.back || [-26, 186, 1]);
  const AF = arm(52, o.front || [26, 186, -1]);
  const k = s * (flip ? -1 : 1);
  return { svg: `<g transform="translate(${f(x)},${f(y)}) scale(${k},${s})">${g}</g>`, hand: [x + AF.hx * k, y + AF.hy * s] };
}

/* ---------- babak ---------- */
function s1(t, w) {                         // hook: harga rumah, kemudian 4 guni kos jatuh
  let s = street(t) + house(690, 1184, 1.18);
  const no = w(3), hit = [0, 1, 2, 3].map(i => w(8) + i * .3);
  const tag = pop(t, -.4), sway = Math.sin(t * 2.4) * 3;
  s += G(700, 890, tag, `<rect x="-190" y="-62" width="380" height="124" rx="24" fill="${YEL}" stroke="${INK}" stroke-width="7"/>` + T(0, 26, 'RM500,000', 66), sway);
  const xp = pop(t, w(4), .3);
  s += G(700, 890, xp, `<path d="M-150,-62 L150,62 M150,-62 L-150,62" stroke="${INK}" stroke-width="36" stroke-linecap="round"/><path d="M-150,-62 L150,62 M150,-62 L-150,62" stroke="${RED}" stroke-width="22" stroke-linecap="round"/>`);
  const shock = seg(t, hit[0], hit[0] + .25), wag = t > no && t < w(7) ? Math.sin(t * 16) * 34 : 0;
  s += woman({ x: 215, y: 1270, s: 1.02, expr: t < no ? 'grin' : t < hit[0] ? 'confident' : 'surprised', look: [.8, t < hit[0] ? -.2 : .3],
    front: t < no ? [150, -70, -1] : shock > 0 ? [lerp(110, 36, shock), lerp(-130, -92, shock), 1] : [110 + wag, -130, -1],
    back: shock > 0 ? [lerp(-26, -36, shock), lerp(188, -92, shock), -1] : [-26, 188, 1], tilt: shake(t, hit[0], 6) }).svg;
  hit.forEach((h, i) => {
    const p = dropP(t, h - .25, .25); if (p < 0) return;
    const sq = p < 1 ? 1.1 : 1 - .22 * Math.max(0, 1 - (t - h) / .22);
    s += sack(440 + i * 172, lerp(300, 1330 - (i % 2) * 26, p), i + 1, sq);
  });
  return s;
}
function s2(t, w) {                         // yuran guaman
  let s = planks(0, 0, 1080, 1180, '#E9DEC9', '#DACCB1', 90) + windowSvg(90, 560, 220, 260);
  s += `<rect x="640" y="560" width="350" height="250" fill="#A9754A" stroke="${INK}" stroke-width="7"/>`;
  [RED, BLUE, '#3E8E7E', YEL, '#9B6FC4', RED, '#4C8FD6'].forEach((c, i) => { s += `<rect x="${662 + i * 44}" y="${590 + (i % 3) * 14}" width="38" height="${90 - (i % 3) * 14}" fill="${c}" stroke="${INK}" stroke-width="5"/>`; });
  s += `<line x1="640" y1="682" x2="990" y2="682" stroke="${INK}" stroke-width="7"/>` + T(815, 766, '⚖️', 66);
  s += floorBoards(1180, '#C99B6D', '#B48657');
  s += man({ x: 820, y: 1262, flip: true, legs: false, tie: RED, expr: t > w(9) ? 'happy' : 'confident', look: [.5, .2],
    front: [130, 30 + Math.sin(t * 5) * 14, -1] }).svg;
  const dev = easeOut(seg(t, w(9), w(9) + .4));
  s += woman({ x: 215, y: 1290, expr: t < w(3) ? 'smile' : dev > .5 ? 'grin' : 'surprised', look: [.8, .2],
    front: dev > 0 ? [lerp(130, 110, dev), lerp(30, -150, dev), -1] : [130, 40, -1], back: [-26, 188, 1] }).svg;
  s += `<rect x="360" y="1090" width="690" height="48" rx="12" fill="#B57B4B" stroke="${INK}" stroke-width="7"/><path d="M400,1138 V1340 M1010,1138 V1340" stroke="${INK}" stroke-width="26"/><path d="M400,1138 V1336 M1010,1138 V1336" stroke="#B57B4B" stroke-width="13"/>`;
  s += paper(480, 966, pop(t, w(6)), 'SPA', BLUE, -6) + paper(655, 966, pop(t, w(8)), 'LOAN', RED, 5);
  // bil terbang kepada peguam
  for (let i = 0; i < 3; i++) { const p = seg(t, w(3) + i * .16, w(3) + i * .16 + .75); if (p > 0 && p < 1) s += bill(lerp(330, 830, p), 900 - Math.sin(p * Math.PI) * 190, 130, lerp(-20, 20, p)); }
  s += badge(560, 455, pop(t, w(11)), ['RUMAH BARU?', 'Developer mungkin', 'tanggung!'], GREEN, '#E7F8EE', 520, -4);
  return s;
}
function s3(t, w) {                         // duti setem: cop besar, kemudian RM0
  const ex = w(15);
  let s = planks(0, 0, 1080, 1180, '#DCE6F0', '#C9D6E3', 90) + floorBoards(1180, '#B8A58C', '#A3917A');
  s += `<rect x="610" y="470" width="360" height="92" rx="18" fill="${BLUE}" stroke="${INK}" stroke-width="7"/>` + T(790, 535, 'KAUNTER LHDN', 44, '#fff');
  s += `<rect x="470" y="1040" width="580" height="240" rx="14" fill="#8FA7C2" stroke="${INK}" stroke-width="7"/><rect x="446" y="1012" width="628" height="44" rx="12" fill="#B9CADD" stroke="${INK}" stroke-width="7"/>`;
  // dokumen
  const land = w(5);
  s += `<g transform="translate(760,${f(870 + shake(t, land, 8))})"><rect x="-170" y="-150" width="340" height="296" rx="14" fill="#fff" stroke="${INK}" stroke-width="7"/>` + (t < w(9) ? T(0, -88, 'PERJANJIAN', 42) : '') +
    [-54, -26].map(k => `<line x1="-126" y1="${k}" x2="126" y2="${k}" stroke="#C9C1B4" stroke-width="8" stroke-linecap="round"/>`).join('') +
    (t >= land ? `<g transform="translate(0,62) rotate(-8)"><circle r="66" fill="none" stroke="${RED}" stroke-width="9"/><circle r="50" fill="none" stroke="${RED}" stroke-width="4"/>${T(0, 14, 'SETEM', 36, RED)}</g>` : '') + `</g>`;
  // cop
  const up = t < land ? 1 - easeIn(seg(t, land - .28, land)) : easeOut(seg(t, land + .18, land + .6));
  const sy = lerp(880, 690, up), away = easeIO(seg(t, land + .5, land + .95));
  if (away < 1) s += `<g transform="translate(${f(760 + away * 520)},${f(sy)})"><rect x="-86" y="0" width="172" height="46" rx="10" fill="#7A4B2A" stroke="${INK}" stroke-width="7"/><path d="M-26,0 L-18,-70 L18,-70 L26,0 Z" fill="#A9693C" stroke="${INK}" stroke-width="7"/><circle cx="0" cy="-92" r="40" fill="#A9693C" stroke="${INK}" stroke-width="7"/></g>`;
  const joy = easeOut(seg(t, ex, ex + .3)), hope = t > w(7);
  s += woman({ x: 225, y: 1290, expr: joy > 0 ? 'grin' : hope ? 'smile' : t > land ? 'sad' : 'surprised', look: [.8, -.1],
    front: joy > 0 ? [lerp(60, 110, joy), lerp(100, -150, joy) + Math.sin(t * 12) * 10, -1] : [90, 60, -1],
    back: joy > 0 ? [-110, -150 - Math.sin(t * 12) * 10, 1] : [-26, 188, 1] }).svg;
  s += G(700, 625, pop(t, w(9), .4), `<rect x="-265" y="-125" width="530" height="250" rx="32" fill="#fff" stroke="${BLUE}" stroke-width="12"/>` + T(0, -62, 'RUMAH PERTAMA', 50) + T(0, 22, 'SAMPAI RM750K', 61, BLUE) + T(0, 90, 'ADA PENGECUALIAN*', 46, BLUE), -3);
  const z = pop(t, w(17), .4), big = pop(t, w(21), .35);
  s += G(700, 890, z, `<rect x="-265" y="-125" width="530" height="250" rx="32" fill="#E7F8EE" stroke="${GREEN}" stroke-width="13"/>` + T(0, -58, 'RM500K PERTAMA', 52) + G(0, 34, big, T(0, 0, 'PERCUMA!', 96, GREEN)) + (big > 0 ? T(0, 96, 'baki: diskaun 50%*', 42, BLUE) : ''), 3);
  if (big > 0) [[400, 560, 0], [1010, 760, 1.5], [410, 860, 2.7], [1010, 1000, 3.6]].forEach(([x, y, k]) => { const r = 20 + 12 * Math.sin(t * 8 + k); if (r > 9) s += star(x, y, r); });
  return s;
}
function s4(t, w) {                         // yuran penilaian
  let s = street(t + 5) + house(730, 1184, 1.0, '#4C8FD6');
  s += `<g transform="translate(770,1184)"><path d="M190,0 V-120" stroke="${INK}" stroke-width="12"/><rect x="118" y="-190" width="170" height="80" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/>${T(203, -137, 'SUBSALE', 36, RED)}</g>`;
  // bank lantik penilai
  const b = pop(t, w(5)) * (1 - seg(t, w(11) - .15, w(11)));
  s += G(250, 480, b, `<path d="M-130,-40 L0,-120 L130,-40 Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><rect x="-130" y="-40" width="260" height="24" fill="#fff" stroke="${INK}" stroke-width="6"/>${[-90, -30, 30, 90].map(x => `<rect x="${x - 14}" y="-16" width="28" height="84" fill="#E8EDF3" stroke="${INK}" stroke-width="6"/>`).join('')}<rect x="-142" y="68" width="284" height="26" fill="#fff" stroke="${INK}" stroke-width="6"/>` + T(0, -58, 'BANK', 36, BLUE));
  const a = easeOut(seg(t, w(6), w(6) + .4));
  if (a > 0 && b > 0) s += `<path d="M410,480 Q${f(410 + 150 * a)},${f(480 - 10 * a)} ${f(410 + 200 * a)},${f(480 + 130 * a)}" stroke="${INK}" stroke-width="12" fill="none" stroke-linecap="round"/>` + (a > .95 ? `<path d="M580,588 L611,614 L632,580" stroke="${INK}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : '');
  const vx = lerp(1300, 640, easeOut(seg(t, w(5), w(7)))), insp = t > w(7) && t < w(10);
  const pay = w(10), M = man({ x: vx, y: 1290, s: .95, hat: true, shirt: '#F08A3C', flip: !insp, expr: t > pay ? 'grin' : 'confident', look: [.6, 0],
    front: insp ? [130, -70 + Math.sin(t * 6) * 20, -1] : [140, 30, -1] });
  s += M.svg;
  if (insp) { const [hx, hy] = M.hand; s += `<path d="M${f(hx)},${f(hy)} l28,-34" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><circle cx="${f(hx + 58)}" cy="${f(hy - 70)}" r="44" fill="#DDF3FF" fill-opacity=".7" stroke="${INK}" stroke-width="9"/>`; }
  const kita = w(11);
  s += woman({ x: 215, y: 1290, expr: t > kita ? 'tired' : t > pay ? 'surprised' : 'smile', look: [.8, 0],
    front: t > pay ? [140, 30, -1] : [26, 188, -1], back: t > kita ? [-36, -92, -1] : [-26, 188, 1] }).svg;
  for (let i = 0; i < 4; i++) { const p = seg(t, pay + i * .22, pay + i * .22 + .8); if (p > 0 && p < 1) s += bill(lerp(380, 520, p), 960 - Math.sin(p * Math.PI) * 150, 120, lerp(-20, 25, p)); }
  s += G(300, 500, pop(t, kita, .3), `<rect x="-215" y="-92" width="430" height="176" rx="34" fill="${RED}" stroke="${INK}" stroke-width="9"/>` + T(0, 42, 'KITA! 😭', 104, '#fff'), -6);
  return s;
}
function s5(t, w) {                         // MRTA/MLTA: premium naik ikut umur, melepasi had bank
  let s = planks(0, 0, 1080, 1180, '#F7E3EA', '#EBD0DA', 90) + floorBoards(1180, '#C9A08F', '#B48A79');
  // carta (ilustrasi)
  s += `<rect x="400" y="500" width="640" height="660" rx="28" fill="#fff" stroke="${INK}" stroke-width="7"/>` + T(720, 566, 'PREMIUM IKUT UMUR', 44);
  const LIM = 800, base = 1070, bars = [[500, 110, '25', w(7)], [690, 215, '35', w(8)], [880, 420, '45', w(9)]];
  const over = w(20), loan = t >= w(11) && t < w(20) - .1;
  for (const [x, h, age, t0] of bars) {
    const p = backOut(seg(t, t0, t0 + .5)); if (t < t0) continue;
    const hh = Math.max(2, h * p);
    s += `<rect x="${x - 62}" y="${f(base - hh)}" width="124" height="${f(hh)}" fill="${age === '45' ? '#F2A65A' : '#8CC8A8'}" stroke="${INK}" stroke-width="6"/>`;
  }
  s += `<line x1="430" y1="${base}" x2="1010" y2="${base}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  for (const [x, , age] of bars) s += T(x, 1126, age + ' thn', 44);
  const lp = easeOut(seg(t, over, over + .45));
  if (lp > 0) {
    s += `<rect x="818" y="${base - 420}" width="124" height="${LIM - base + 420}" fill="${RED}" stroke="${INK}" stroke-width="6" opacity="${f(lp * 100) / 100}"/>`;
    s += `<line x1="430" y1="${LIM}" x2="${f(430 + 580 * lp)}" y2="${LIM}" stroke="${INK}" stroke-width="8" stroke-dasharray="22 16"/>` + (lp > .6 ? T(560, LIM - 20, 'HAD BANK', 44, BLUE) : '');
  }
  s += woman({ x: 205, y: 1290, expr: t < w(7) ? 'smile' : loan ? 'grin' : t < w(10) ? 'surprised' : 'tired', look: [.8, -.4],
    front: t < w(7) ? [120, -40, -1] : t < w(24) ? [140, -80, -1] : [36, -92, 1], back: t > w(24) ? [-36, -92, -1] : [-26, 188, 1] }).svg;
  // payung perlindungan
  const u = pop(t, w(1)) * (1 - seg(t, w(7) - .2, w(7)));
  s += G(710, 850, u, `<rect x="-290" y="-255" width="610" height="560" fill="#fff"/><path d="M0,-150 V210 q0,40 -36,40 q-34,0 -34,-34" stroke="${INK}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M-240,-10 Q-220,-210 0,-215 Q220,-210 240,-10 Q200,-50 160,-10 Q120,-50 80,-10 Q40,-50 0,-10 Q-40,-50 -80,-10 Q-120,-50 -160,-10 Q-200,-50 -240,-10 Z" fill="#9B6FC4" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` + house(130, 250, .42));
  // insurans dan kos penilai jatuh ke dalam kotak loan
  if (loan) {
    const fall = [w(17), w(17) + .22], bump = 1 + .06 * fall.reduce((m, h) => Math.max(m, Math.sin(Math.PI * seg(t, h + .28, h + .5))), 0);
    s += `<rect x="404" y="504" width="632" height="652" rx="25" fill="#fff"/><path d="M500,900 L920,900 L900,960 L520,960 Z" fill="#23385C" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
    [['MRTT / MLTT', '#9B6FC4', 575, w(12)], ['KOS PENILAI', '#F08A3C', 868, w(14)]].forEach(([txt, col, x, t0], i) => {
      const p = easeIn(seg(t, fall[i], fall[i] + .32));
      if (p < 1) s += G(lerp(x, 710, p), lerp(670, 960, p), pop(t, t0) * lerp(1, .6, p), `<rect x="-138" y="-62" width="276" height="124" rx="20" fill="${col}" stroke="${INK}" stroke-width="7"/>` + T(0, 14, txt, 40, '#fff'), lerp(i ? 4 : -4, 0, p));
    });
    s += `<g transform="translate(710,1120) scale(${f(bump * 100) / 100})"><path d="M-220,-190 L220,-190 L196,0 L-196,0 Z" fill="${BLUE}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` + T(0, -72, 'LOAN RUMAH', 62, '#fff') + `</g>`;
    s += badge(715, 690, pop(t, w(19)), ['MASUK LOAN ✓', 'kebanyakan bank*'], GREEN, '#E7F8EE', 570, -4, 58);
  }
  s += badge(650, 900, pop(t, w(24), .3), ['LEBIHAN?', 'BAYAR SENDIRI!'], RED, '#FFF1EE', 510, -5, 58);
  return s;
}
// Babak 6 dan 7 berkongsi pentas yang sama supaya potongannya nampak bersambung.
const SX = i => 450 + i * 168, SY = i => 1330 - (i % 2) * 26;
function s6(t, w) {                         // rumusan: 4 kos dikira satu-satu
  let s = rays(t) + house(800, 1184, .72);
  s += woman({ x: 215, y: 1290, expr: t < w(3) ? 'confident' : 'surprised', look: [.5, -.7], front: [100, -140, -1], back: [-30, 170, 1] }).svg;
  for (let i = 0; i < 4; i++) { const h = w(3) + i * .2, p = dropP(t, h - .2, .2); if (p >= 0) s += sack(SX(i), lerp(500, SY(i), p), i + 1, p < 1 ? 1.1 : 1 - .2 * Math.max(0, 1 - (t - h) / .2)); }
  return s;
}
function s7(t, w) {                         // boleh jimat + komen "bahagian 2"
  const cut = w(4), com = w(8), t6 = t + DUR[5];
  let s = rays(t6) + house(800, 1184, .72);
  const joy = easeOut(seg(t, cut, cut + .3)), talk = t > com;
  s += woman({ x: 215, y: 1290, expr: joy > 0 ? 'grin' : 'surprised', look: [.5, joy > 0 ? 0 : -.7],
    front: talk ? [140, -10 + Math.sin(t * 7) * 12, -1] : [100, -140 - joy * 14 * Math.sin(t * 12), -1],
    back: joy > 0 && !talk ? [lerp(-30, -110, joy), lerp(170, -150, joy), 1] : [-30, 170, 1], sway: Math.sin(t * 2) * 6 }).svg;
  // guni mengecil dan jadi hijau
  const gone = easeIn(seg(t, com - .25, com));
  for (let i = 0; i < 4; i++) {
    const h = cut + i * .12, k = (1 - .42 * backOut(seg(t, h, h + .35))) * (1 - gone);
    if (k > 0) s += G(SX(i), SY(i), k, sack(0, 0, t > h + .1 ? '✓' : i + 1, 1, t > h + .1 ? '#2EB872' : RED, t > h + .1 ? GREEN : '#C9473A'));
    const r = 22 * Math.sin(Math.PI * seg(t, h, h + .7)); if (r > 6) s += star(SX(i) + 50, SY(i) - 170, r);
  }
  // kotak komen, ditaip ikut suara
  const full = 'bahagian 2', n = Math.floor(full.length * seg(t, w(9) - .05, w(10) + .3)), sent = pop(t, w(11), .3);
  s += G(690, 1060, pop(t, com - .05), `<path d="M-300,-86 H300 q36,0 36,36 V50 q0,36 -36,36 H60 L20,140 L-10,86 H-300 q-36,0 -36,-36 V-50 q0,-36 36,-36 Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
    <circle cx="-262" cy="0" r="46" fill="${HIJAB}" stroke="${INK}" stroke-width="6"/><circle cx="-262" cy="4" r="28" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <text x="-196" y="22" font-size="66" font-weight="700" fill="${INK}" font-family="${FONT}">${full.slice(0, n)}${sent <= 0 && Math.sin(t * 14) > 0 ? '|' : ''}</text>
    <g transform="translate(268,0) scale(${f((1 + .18 * Math.sin(Math.PI * seg(t, w(11) - .1, w(11) + .25))) * 100) / 100})"><circle r="46" fill="${n === full.length ? RED : '#C9C1B4'}" stroke="${INK}" stroke-width="6"/><path d="M-18,-20 L24,0 L-18,20 L-8,0 Z" fill="#fff"/></g>`);
  const b = Math.abs(Math.sin(t * 5)) * 22;
  s += G(690, 1296 + b, pop(t, w(11)), `<path d="M-36,-60 H36 V4 H74 L0,74 L-74,4 H-36 Z" fill="${RED}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`);
  return s;
}

/* ---------- kad atas ---------- */
const kos = (n, title, amt, col = INK) => `<div><span class="num">${n}</span><span style="vertical-align:middle">${title}</span></div><div class="amt" style="color:${col}">${amt}</div>`;
const PILL = `<span style="background:${GREEN};color:#fff;font-size:28px;border-radius:20px;padding:4px 14px;vertical-align:middle">MASUK LOAN</span>`;
const LIST = at => {
    const rows = [['Legal fees', 'RM11,875'], ['Stamp duty', 'RM11,250*'], [`Valuation ${PILL}`, 'RM1,500'], [`MRTT / MLTT ${PILL}`, 'ikut umur']];
    return rows.map(([a, b], i) => `<div class="li" style="opacity:${at >= i * .2 ? 1 : .12}"><span>${a}</span><span style="color:${RED}">${b}</span></div>`).join('') +
      `<div class="li" style="border-top:6px solid ${INK};padding-top:10px;font-size:60px;opacity:${at >= .85 ? 1 : .12}"><span>JUMLAH</span><span style="color:${RED}">± RM24,600++</span></div>` +
      `<div style="font-size:32px;color:#7E7468;opacity:${at >= .85 ? 1 : 0}">belum termasuk deposit &amp; MRTT/MLTT</div>`;
};
const HEAD = [
  () => `<div style="font-size:104px;color:${RED};line-height:1">4 KOS</div><div style="font-size:70px">TERSEMBUNYI BELI RUMAH</div>`,
  (t, w) => kos(1, 'LEGAL FEES', '± ' + count(t, w(1), 1.0, 11875), RED),
  (t, w) => t < w(21) ? kos(2, 'STAMP DUTY', '± ' + count(t, w(1), 1.0, 11250), RED)
    : kos(2, 'STAMP DUTY', `<span style="text-decoration:line-through;text-decoration-thickness:12px;opacity:.55">RM11,250</span>`, INK),
  (t, w) => kos(3, 'VALUATION FEE', '± ' + count(t, w(1), 1.0, 1500), RED),
  () => kos(4, 'MRTT / MLTT', '<span style="font-size:70px">ikut umur &amp; loan</span>', RED),
  (t, w) => LIST(t - w(3)),
  (t, w) => t < w(4) ? LIST(9)
    : t < w(13) ? `<div style="font-size:62px">RUMAH PERTAMA?</div><div style="font-size:104px;color:${GREEN};line-height:1.05">BOLEH JIMAT!</div>`
    : `<div style="font-size:104px;color:${RED};line-height:1.05">BAHAGIAN 2</div><div style="font-size:56px">Cara jimat beli rumah pertama</div>`,
];
// [indeks perkataan pertama, teks]
const CAPS = [
  [[0, 'Nak beli <b>rumah?</b>'], [3, '<b>Jangan</b> tengok'], [5, 'harga je!'], [7, 'Ada <b>4 kos</b> lagi'], [11, 'yang ramai orang'], [14, '<b>terlupa!</b>']],
  [[0, 'Satu, <b>yuran guaman.</b>'], [3, 'Bayar peguam'], [5, 'untuk <b>SPA</b> &amp; <b>loan.</b>'], [9, 'Rumah <b>developer,</b>'], [11, 'kadang-kadang'], [12, '<b>dia tanggung.</b>']],
  [[0, 'Dua, <b>duti setem.</b>'], [3, 'Cukai pada <b>LHDN.</b>'], [6, 'Tapi rumah pertama'], [9, 'sampai <b>RM750 ribu,</b>'], [15, 'dapat <b>pengecualian!</b>'], [17, '<b>RM500 ribu</b> pertama,'], [21, '<b>PERCUMA!</b>']],
  [[0, 'Tiga, <b>yuran penilaian.</b>'], [3, 'Beli <b>subsale,</b>'], [5, 'bank lantik penilai.'], [8, 'Tapi yang bayar?'], [11, '<b>KITA!</b>']],
  [[0, 'Empat, <b>insurans loan</b>'], [3, '<b>MRTT</b> dan <b>MLTT.</b>'], [7, 'Makin berumur,'], [9, '<b>makin mahal.</b>'], [11, 'Tapi <b>insurans</b>'], [13, 'dan <b>kos penilai,</b>'], [16, 'kebanyakannya'], [17, '<b>masuk dalam loan!</b>'], [20, 'Lebih had bank?'], [23, 'Baru <b>bayar sendiri.</b>']],
  [[0, 'Jadi sebelum <b>booking,</b>'], [3, 'kira <b>semua kos</b>'], [6, 'ni dulu.'], ],
  [[0, 'Tapi <b>semua ini</b>'], [3, '<b>boleh jimat</b>'], [5, 'untuk <b>rumah pertama!</b>'], [8, 'Komen <b>"bahagian dua"</b>'], [11, 'saya bagi cara'], [14, '<b>penjimatan</b>'], [15, 'membeli rumah pertama']],
];
const EST = '*Anggaran: rumah RM500k, loan 90%, belum SST.';
const DISC = [EST, EST, '*Rumah pertama, tertakluk syarat LHDN.<br>Kadar RM750k: SPA mulai 1 Jan 2027, semak warta.', EST, '*Ikut polisi, had dan kelulusan bank.<br>Carta ilustrasi sahaja.', '*RM0 jika layak pengecualian rumah pertama.<br>' + EST.slice(1), '*Jumlah jimat ikut syarat, kelayakan, bank dan projek.'];
const FN = [s1, s2, s3, s4, s5, s6, s7];
const WORDS = [15, 14, 22, 12, 26, 8, 18];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });

const $ = id => document.getElementById(id);
const cache = {};
function setHTML(id, html) { if (cache[id] !== html) { $(id).innerHTML = html; cache[id] = html; } }
$('stage').style.background = '#FFE9A8';
if (PREVIEW) setHTML('tag', 'TIPS BELI RUMAH &nbsp;·&nbsp; PREVIEW, suara sementara');

window.renderAt = function (T0) {
  const gt = clamp(T0, 0, TOTAL - 1e-4);
  let i = 0; while (i < FN.length - 1 && gt >= STARTS[i + 1]) i++;
  const t = gt - STARTS[i], w = k => FIT[i].words[k][0];
  const z = 1 + (i === 6 ? .035 : .035 * easeIO(t / DUR[i])) + (i && i < 6 ? .07 * (1 - easeOut(clamp(t / .3))) : 0);   // zum perlahan + hentakan setiap potongan
  $('stage').innerHTML = `<g transform="translate(540,1000) scale(${z.toFixed(4)}) translate(-540,-1000)">${FN[i](t, w)}</g>`;
  setHTML('header', HEAD[i](t, w));
  const p = i === 0 ? 1 + .04 * Math.max(0, Math.sin((t - w(8)) * 9)) * (t > w(8) && t < w(8) + 1.2 ? 1 : 0) : i < 6 ? pop(t, .02, .32) : t < w(4) ? 1 : t < w(13) ? pop(t, w(4), .32) : pop(t, w(13), .32);
  $('header').style.transform = `translateX(-50%) scale(${p.toFixed(3)})`;
  let cap = '', c0 = 0;
  for (const [k, txt] of CAPS[i]) if (t >= w(k) - .04) { cap = txt; c0 = w(k) - .04; }
  setHTML('caption', cap);
  $('caption').style.transform = `scale(${(cap ? .86 + .14 * easeOut(clamp((t - c0) / .12)) : 1).toFixed(3)})`;
  setHTML('disc', DISC[i]);
};
window.TOTAL = TOTAL;
if (!window.__CAPTURE__) {
  const t0 = performance.now();
  const loop = () => { renderAt(((performance.now() - t0) / 1000) % TOTAL); requestAnimationFrame(loop); };
  document.fonts.ready.then(loop);
}
