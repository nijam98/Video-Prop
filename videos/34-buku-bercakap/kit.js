// Alat lukis bersama: warna, teks, latar, rumah, guni, lelaki, wau, konfeti.
// Setiap aksi diikat pada masa perkataan: w(i) = saat perkataan ke-i mula disebut dalam babak itu.
const RED = '#E25C4B', GREEN = '#1F9D5C', YEL = '#FFC83D', BLUE = '#3A5A8C';
const FONT = "Fredoka, 'Noto Color Emoji'";
const HOLD_END = 0.75, PAD = 0.08;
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
  if (o.sampin) g += `<path d="M-70,-262 Q0,-248 70,-262 L84,-128 Q0,-112 -84,-128 Z" fill="#8E2B3A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` + [-48, -16, 16, 48].map(k => `<path d="M${k},-232 l12,18 l-12,18 l-12,-18 Z M${k},-182 l12,18 l-12,18 l-12,-18 Z" fill="#F2C14E"/>`).join('');
  if (tie) g += `<path d="M-26,${shY + 2} L0,${shY + 66} L26,${shY + 2} Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-9,${shY + 14} L9,${shY + 14} L14,${shY + 100} L0,${shY + 122} L-14,${shY + 100} Z" fill="${tie}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  let h = `<circle cx="0" cy="${cy}" r="96" fill="#fff" stroke="${INK}" stroke-width="6"/>` + face(cy + 6, expr, look);
  h += hat === 'songkok'
    ? `<path d="M-94,${cy - 34} Q0,${cy - 62} 94,${cy - 34} L82,${cy - 128} Q0,${cy - 146} -82,${cy - 128} Z" fill="${o.topi || '#1E1B22'}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-74,${cy - 118} Q0,${cy - 134} 74,${cy - 118}" stroke="${o.topi ? '#CFC7BA' : '#4A4452'}" stroke-width="5" fill="none"/>`
    : hat
    ? `<path d="M-100,${cy - 40} Q-96,${cy - 134} 0,${cy - 136} Q96,${cy - 134} 100,${cy - 40} Z" fill="${YEL}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-22,${cy - 134} L-18,${cy - 44} M22,${cy - 134} L18,${cy - 44}" stroke="${INK}" stroke-width="5"/><rect x="-118" y="${cy - 50}" width="246" height="20" rx="10" fill="${YEL}" stroke="${INK}" stroke-width="6"/>`
    : `<path d="M-96,${cy - 14} Q-110,${cy - 112} 0,${cy - 112} Q110,${cy - 112} 96,${cy - 14} Q80,${cy - 62} 26,${cy - 60} Q-40,${cy - 56} -70,${cy - 62} Q-88,${cy - 44} -96,${cy - 14} Z" fill="${o.rambut || INK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  if (o.misai) h += `<path d="M0,${cy + 26} Q-22,${cy + 18} -40,${cy + 36} Q-18,${cy + 40} 0,${cy + 32} Q18,${cy + 40} 40,${cy + 36} Q22,${cy + 18} 0,${cy + 26} Z" fill="${o.misai}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  if (o.janggut) h += `<path d="M-34,${cy + 66} Q0,${cy + 76} 34,${cy + 66} Q26,${cy + 128} 0,${cy + 134} Q-26,${cy + 128} -34,${cy + 66} Z" fill="${o.janggut}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  if (o.cermin) h += `<path d="M-60,${cy - 16} H-8 V${cy + 2} Q-10,${cy + 18} -34,${cy + 18} Q-58,${cy + 18} -60,${cy + 2} Z M8,${cy - 16} H60 V${cy + 2} Q58,${cy + 18} 34,${cy + 18} Q10,${cy + 18} 8,${cy + 2} Z M-10,${cy - 12} H10" fill="${INK}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  const kp = o.kepala || 1;                 // kepala besar untuk watak budak
  g += `<g transform="rotate(${f(tilt)} 0 ${shY}) translate(0 ${shY}) scale(${kp}) translate(0 ${-shY})">${h}</g>`;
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


/* ---------- tenaga ---------- */
const punch = (t, t0, a = 1, k = 8) => t < t0 ? 0 : a * Math.exp(-(t - t0) * k);
const hop = (t, sp = 9, h = 26) => -Math.abs(Math.sin(t * sp)) * h;
// Pancaran garis semasa hentakan
function burst(x, y, t, t0, col = '#fff', r0 = 120, n = 12) {
  const p = seg(t, t0, t0 + .4); if (p <= 0 || p >= 1) return '';
  const a = r0 + 190 * easeOut(p), b = r0 + 260 * easeOut(clamp(p * 1.5)); let s = '';
  for (let i = 0; i < n; i++) { const q = i * 2 * Math.PI / n + .2; s += `M${f(x + Math.cos(q) * a)},${f(y + Math.sin(q) * a)} L${f(x + Math.cos(q) * b)},${f(y + Math.sin(q) * b)} `; }
  return `<path d="${s}" stroke="${INK}" stroke-width="${f(24 * (1 - p))}" stroke-linecap="round"/><path d="${s}" stroke="${col}" stroke-width="${f(14 * (1 - p))}" stroke-linecap="round"/>`;
}
const rnd = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
function confetti(t, t0, n = 46, x0 = 540, y0 = 700) {
  const q = t - t0; if (q <= 0 || q > 2.6) return ''; let s = '';
  for (let i = 0; i < n; i++) {
    const a = rnd(i) * 2 * Math.PI, v = 350 + rnd(i + 50) * 850, x = x0 + Math.cos(a) * v * q * .8, y = y0 + Math.sin(a) * v * q * .8 - 330 * q + 760 * q * q;
    if (y > 1400) continue;
    s += `<rect x="-13" y="-8" width="26" height="16" rx="3" fill="${[RED, '#2EB872', YEL, '#4C8FD6', '#fff'][i % 5]}" stroke="${INK}" stroke-width="3" transform="translate(${f(x)},${f(y)}) rotate(${f(q * 400 * (rnd(i + 9) - .5) + i * 40)}) scale(1,${f(Math.cos(q * 9 + i) * 10) / 10})"/>`;
  }
  return s;
}
// Garis laju di tepi skrin
function speed(t, p) {
  if (p <= .02) return ''; let s = '';
  for (let i = 0; i < 26; i++) { const a = i / 26 * 2 * Math.PI + rnd(i + Math.floor(t * 15)) * .2, r = 640 + rnd(i * 3 + Math.floor(t * 15)) * 160; const c = Math.cos(a), n = Math.sin(a);
    s += `<path d="M${f(540 + c * r - n * 16)},${f(760 + n * r + c * 16)} L${f(540 + c * 1300 - n * 44)},${f(760 + n * 1300 + c * 44)} L${f(540 + c * 1300 + n * 44)},${f(760 + n * 1300 - c * 44)} Z"/>`; }
  return `<g fill="#fff" opacity="${f(p * 10) / 10}">${s}</g>`;
}
// Wau bulan
function wau(x, y, s, rot) {
  const G2 = '#F2C14E';
  return `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${s})">
   <path d="M0,-20 L0,140" stroke="${INK}" stroke-width="9"/>
   <path d="M-190,-40 Q-120,-150 0,-120 Q120,-150 190,-40 Q110,-20 0,-8 Q-110,-20 -190,-40 Z" fill="${RED}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
   <path d="M-150,-48 Q-90,-112 -20,-92 M150,-48 Q90,-112 20,-92" stroke="${G2}" stroke-width="9" fill="none" stroke-linecap="round"/>
   ${[-104, -58, 58, 104].map(k => `<circle cx="${k}" cy="-56" r="13" fill="${G2}" stroke="${INK}" stroke-width="4"/>`).join('')}
   <path d="M-112,66 A116,116 0 1 0 112,66 A124,96 0 0 1 -112,66 Z" fill="#2E8B7A" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
   <path d="M-78,178 Q0,226 78,178" stroke="${G2}" stroke-width="9" fill="none" stroke-linecap="round"/>
   <circle cx="0" cy="-62" r="24" fill="${G2}" stroke="${INK}" stroke-width="6"/><circle cx="0" cy="40" r="17" fill="${G2}" stroke="${INK}" stroke-width="5"/>
   ${[-1, 1].map(k => `<path d="M${k * 190},-40 q${k * 22},34 ${k * 4},66" stroke="${G2}" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
}
// Guni besar berlabel
function bigSack(x, y, k, lines, col = RED, dark = '#C9473A', sq = 1, size = 62) {
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k * (2 - sq) * 1000) / 1000},${f(k * sq * 1000) / 1000})">
   <path d="M-76,-330 Q-226,-232 -206,-66 Q-196,0 0,0 Q196,0 206,-66 Q226,-232 76,-330 Z" fill="${col}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>
   <path d="M-96,-416 Q-34,-374 0,-410 Q34,-374 96,-416 L70,-326 L-70,-326 Z" fill="${dark}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
   ${lines.map((l, i) => T(0, -160 + (i - (lines.length - 1) / 2) * (size + 6) + size * .35, l, size, '#fff')).join('')}</g>`;
}
const cheer = (t, sp = 11) => ({ front: [96, -150 + Math.sin(t * sp) * 22, -1], back: [-96, -150 - Math.sin(t * sp) * 22, 1] });
