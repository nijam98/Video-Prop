// Watak dan latar dari video stickman 'RM500 Zero Deposit' (stickman-rm500).
const INK = '#2B2622';
let MULUT = 0;                               // 0..1, bukaan mulut ikut suara (mulut.js, dibuat oleh audio.py)
const HIJAB = '#EAD4B2', HIJAB_D = '#D7BC93', SKIRT = '#3E8E7E', SKIN = '#F2D3B3';
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const easeOut = p => 1 - Math.pow(1 - p, 3);
const easeIn = p => p * p * p;
const easeIO = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
const backOut = p => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };
const pop = (t, t0, d = .35) => t < t0 ? 0 : backOut(clamp((t - t0) / d));
const f = n => Math.round(n * 10) / 10;
function mixHex(a, b, p) {
  const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16));
  return '#' + pa.map((v, i) => Math.round(lerp(v, pb[i], p)).toString(16).padStart(2, '0')).join('');
}

/* ---------- rig ---------- */
function ik(sx, sy, tx, ty, bend = 1, L1 = 105, L2 = 98) {
  let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy);
  const maxD = L1 + L2 - 2; if (d > maxD) { dx *= maxD / d; dy *= maxD / d; d = maxD; }
  d = Math.max(d, 30);
  const th = Math.atan2(dy, dx);
  const a = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const ex = sx + L1 * Math.cos(th + bend * a), ey = sy + L1 * Math.sin(th + bend * a);
  return { ex, ey, hx: sx + dx, hy: sy + dy };
}
function armSvg(sx, sy, A) {
  return `<path d="M${f(sx)},${f(sy)} L${f(A.ex)},${f(A.ey)}" stroke="${INK}" stroke-width="31" stroke-linecap="round" fill="none"/>
  <path d="M${f(sx)},${f(sy)} L${f(A.ex)},${f(A.ey)}" stroke="#fff" stroke-width="18" stroke-linecap="round" fill="none"/>
  <path d="M${f(A.ex)},${f(A.ey)} L${f(A.hx)},${f(A.hy)}" stroke="${INK}" stroke-width="8" stroke-linecap="round" fill="none"/>`;
}
const handSvg = (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="17" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
function phoneSvg(x, y, glow = 0) {
  let s = '';
  if (glow > 0) s += `<circle cx="${f(x)}" cy="${f(y - 34)}" r="${f(70 + 30 * glow)}" fill="#FFE27A" opacity="${f(.45 * glow * 100) / 100}"/>`;
  s += `<rect x="${f(x - 24)}" y="${f(y - 78)}" width="48" height="84" rx="9" fill="${INK}"/>
  <rect x="${f(x - 17)}" y="${f(y - 70)}" width="34" height="62" rx="4" fill="${glow > 0 ? mixHex('#9FD8F5', '#FFF4B8', glow) : '#9FD8F5'}"/>`;
  return s;
}
function keySvg(x, y, sc = 1, rot = 0) {
  return `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${sc})">
   <circle cx="-62" cy="-6" r="26" fill="none" stroke="${INK}" stroke-width="7"/>
   <circle cx="-62" cy="-6" r="26" fill="none" stroke="#E2B53A" stroke-width="3"/>
   <path d="M-6,-14 L92,-14 L92,0 L80,0 L80,16 L68,16 L68,0 L58,0 L58,12 L46,12 L46,0 L-6,0 Z" fill="#D5DCE4" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
   <circle cx="-16" cy="-7" r="30" fill="#D5DCE4" stroke="${INK}" stroke-width="6"/>
   <circle cx="-22" cy="-7" r="9" fill="#fff" stroke="${INK}" stroke-width="5"/>
   <path d="M-34,-24 Q-26,-32 -12,-30" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
  </g>`;
}
const star = (x, y, r, col = '#FFD84D') => `<path d="M${f(x)},${f(y - r)} Q${f(x)},${f(y)} ${f(x + r)},${f(y)} Q${f(x)},${f(y)} ${f(x)},${f(y + r)} Q${f(x)},${f(y)} ${f(x - r)},${f(y)} Q${f(x)},${f(y)} ${f(x)},${f(y - r)} Z" fill="${col}" stroke="${INK}" stroke-width="3"/>`;

function face(cy, expr, look) {
  const [lx, ly] = look; let s = '';
  const ey = cy - 8;
  for (const sx of [-31, 31]) {
    const ex = sx;
    if (expr === 'happy' || expr === 'grin') {
      s += `<path d="M${ex - 16},${ey + 5} Q${ex},${ey - 17} ${ex + 16},${ey + 5}" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    } else {
      const r = expr === 'surprised' ? 23 : 19, pr = expr === 'surprised' ? 8 : 9.5;
      s += `<circle cx="${ex}" cy="${ey}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
      s += `<circle cx="${f(ex + lx * 7)}" cy="${f(ey + ly * 7)}" r="${pr}" fill="${INK}"/>`;
      s += `<circle cx="${f(ex + lx * 7 + 3)}" cy="${f(ey + ly * 7 - 3)}" r="3" fill="#fff"/>`;
      if (expr === 'tired' || expr === 'sad') {
        // heavy lid
        s += `<path d="M${ex - 21},${ey - 1} Q${ex},${ey - 10} ${ex + 21},${ey - 1} L${ex + 21},${ey - 24} L${ex - 21},${ey - 24} Z" fill="#fff"/>`;
        s += `<path d="M${ex - 20},${ey - 1} Q${ex},${ey - 9} ${ex + 20},${ey - 1}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      }
    }
    // brows
    const side = Math.sign(sx);
    if (expr === 'sad' || expr === 'tired') s += `<path d="M${ex + side * 18},${ey - 30} L${ex - side * 12},${ey - 38}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
    else if (expr === 'surprised') s += `<path d="M${ex - 14},${ey - 40} Q${ex},${ey - 50} ${ex + 14},${ey - 40}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    else if (expr === 'angry') s += `<path d="M${ex + side * 20},${ey - 42} L${ex - side * 14},${ey - 22}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
    else if (expr === 'confident') s += `<path d="M${ex - 14},${ey - 33} Q${ex},${ey - 39} ${ex + 14},${ey - 35}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  }
  s += `<ellipse cx="-54" cy="${cy + 22}" rx="16" ry="9" fill="#F7A9B8" opacity=".85"/><ellipse cx="54" cy="${cy + 22}" rx="16" ry="9" fill="#F7A9B8" opacity=".85"/>`;
  const my = cy + 38;
  if (expr === 'smile' || expr === 'happy' || expr === 'confident') s += `<path d="M-20,${my - 4} Q0,${my + 16} 20,${my - 4}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  else if (expr === 'grin' && look[2]) { const b = my + 2 + 30 * MULUT, l = 20 + 7 * MULUT; s += `<path d="M${f(-l)},${my - 8} Q0,${my - 5} ${f(l)},${my - 8} Q${f(l - 2)},${f(b)} 0,${f(b)} Q${f(2 - l)},${f(b)} ${f(-l)},${my - 8} Z" fill="#7A2E2E" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`; }
  else if (expr === 'grin') s += `<path d="M-26,${my - 8} Q0,${my - 6} 26,${my - 8} Q24,${my + 26} 0,${my + 26} Q-24,${my + 26} -26,${my - 8} Z" fill="#7A2E2E" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-12,${my + 18} Q0,${my + 8} 12,${my + 18} Q0,${my + 25} -12,${my + 18} Z" fill="#F08B99"/>`;
  else if (expr === 'sad' || expr === 'tired') s += `<path d="M-18,${my + 8} Q0,${my - 8} 18,${my + 8}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  else if (expr === 'angry') s += `<path d="M-24,${my + 18} Q-26,${my - 8} 0,${my - 8} Q26,${my - 8} 24,${my + 18} Q0,${my + 8} -24,${my + 18} Z" fill="#7A2E2E" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  else if (expr === 'surprised') s += `<ellipse cx="0" cy="${my + 4}" rx="11" ry="14" fill="#7A2E2E" stroke="${INK}" stroke-width="5"/>`;
  return s;
}

/* woman: o = {x,y,s,flip,expr,look,sit,walk,front:[tx,ty,bend],back:[tx,ty,bend],holdF,holdB,sway,tilt,glow} (targets relative to shoulder) */
function woman(o) {
  const { x, y, s = 1, flip = false, expr = 'smile', look = [0, 0], sit = false, walk = null, sway = 0, tilt = 0, glow = 0 } = o;
  let bob = 0, g = '';
  const by = sit ? 58 : 0;
  if (walk !== null) bob = -Math.abs(Math.sin(walk)) * 9;
  const up = by + bob;
  const waistY = -250 + up, shY = -395 + up, headY = -525 + up, faceCy = headY + 12;
  // shadow
  g += `<ellipse cx="${sit ? 40 : 0}" cy="4" rx="${sit ? 150 : 115}" ry="16" fill="#000" opacity=".12"/>`;
  // lower body
  if (!sit) {
    let fl = -26, fr = 26, ll = 0, lr = 0;
    if (walk !== null) { fl += Math.sin(walk) * 36; fr -= Math.sin(walk) * 36; ll = -Math.max(0, Math.cos(walk)) * 14; lr = -Math.max(0, -Math.cos(walk)) * 14; }
    for (const [hx, fx, lift] of [[-26, fl, ll], [26, fr, lr]]) {
      g += `<path d="M${hx},${-50 + bob} L${f(fx)},${f(-12 + lift)}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
      g += `<ellipse cx="${f(fx + 10)}" cy="${f(-8 + lift)}" rx="31" ry="13" fill="${SKIN}" stroke="${INK}" stroke-width="5"/>`;
    }
    g += `<path d="M-62,${waistY} L62,${waistY} L104,${-46 + bob} Q0,${-30 + bob} -104,${-46 + bob} Z" fill="${o.skirt || SKIRT}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
    g += `<path d="M-20,${waistY + 30} L-34,${-44 + bob} M24,${waistY + 30} L38,${-42 + bob}" stroke="#2F7365" stroke-width="5" stroke-linecap="round"/>`;
  } else {
    for (const fx of [118, 156]) {
      g += `<path d="M${fx},-46 L${fx},-12" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
      g += `<ellipse cx="${fx + 12}" cy="-8" rx="29" ry="13" fill="${SKIN}" stroke="${INK}" stroke-width="5"/>`;
    }
    g += `<path d="M-66,${waistY} L58,${waistY - 6} Q150,-218 178,-196 Q190,-170 178,-150 L184,-44 Q140,-34 98,-44 L104,-138 L-70,-136 Z" fill="${o.skirt || SKIRT}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  }
  // torso (blouse)
  g += `<path d="M-56,${shY + 12} Q0,${shY - 4} 56,${shY + 12} L70,${waistY + 6} Q0,${waistY + 16} -70,${waistY + 6} Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  // head group (hijab + face)
  let h = '';
  const sw = sway;
  h += `<path d="M-98,${headY + 40} Q-128,${shY + 10} ${f(-92 + sw * .6)},${shY + 74} Q0,${shY + 100} ${f(92 + sw)},${shY + 74} Q128,${shY + 10} 98,${headY + 40} Z" fill="${o.hijab || HIJAB}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  h += `<path d="M-40,${shY + 40} Q${f(-10 + sw * .4)},${shY + 70} ${f(30 + sw * .5)},${shY + 86}" stroke="${o.hijabD || HIJAB_D}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  h += `<circle cx="0" cy="${headY - 2}" r="112" fill="${o.hijab || HIJAB}" stroke="${INK}" stroke-width="6"/>`;
  h += `<path d="M-70,${headY - 70} Q0,${headY - 112} 70,${headY - 70}" stroke="${o.hijabD || HIJAB_D}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  h += `<ellipse cx="0" cy="${faceCy}" rx="81" ry="86" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  h += face(faceCy, expr, look);
  if (o.kaca) h += `<path d="M-8,${faceCy - 8} H8" stroke="#8A5A3B" stroke-width="6"/>` + [-32, 32].map(k => `<circle cx="${k}" cy="${faceCy - 8}" r="25" fill="none" stroke="#8A5A3B" stroke-width="6"/>`).join('');
  g += `<g transform="rotate(${f(tilt)} 0 ${shY})">${h}</g>`;
  // arms (targets relative to shoulder)
  const SF = [50, shY + 34], SB = [-50, shY + 34];
  const fr = o.front || [26, 188, -1], bk = o.back || [-26, 188, 1];
  const AF = ik(SF[0], SF[1], SF[0] + fr[0], SF[1] + fr[1], fr[2]);
  const AB = ik(SB[0], SB[1], SB[0] + bk[0], SB[1] + bk[1], bk[2]);
  g += armSvg(SB[0], SB[1], AB);
  if (o.holdB === 'phone') g += phoneSvg(AB.hx + 4, AB.hy + 10, glow);
  g += handSvg(AB.hx, AB.hy);
  g += armSvg(SF[0], SF[1], AF);
  if (o.holdF === 'phone') g += phoneSvg(AF.hx + 4, AF.hy + 10, glow);
  if (o.holdF === 'key') g += keySvg(AF.hx + 4, AF.hy - 36, .75, -70);
  if (o.holdF === 'point') g += `<path d="M${f(AF.hx)},${f(AF.hy)} L${f(AF.hx + (AF.hx - AF.ex) * .32)},${f(AF.hy + (AF.hy - AF.ey) * .32)}" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M${f(AF.hx)},${f(AF.hy)} L${f(AF.hx + (AF.hx - AF.ex) * .32)},${f(AF.hy + (AF.hy - AF.ey) * .32)}" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`;
  g += handSvg(AF.hx, AF.hy);
  const sx = s * (flip ? -1 : 1);
  return { svg: `<g transform="translate(${f(x)},${f(y)}) scale(${sx},${s})">${g}</g>`, AF, AB, shY,
    hand: (A) => [x + A.hx * sx, y + A.hy * s] };
}

/* ---------- shared backdrop bits ---------- */
function planks(x0, y0, x1, y1, base, line, step = 70) {
  let s = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="${base}"/>`;
  for (let y = y0 + step; y < y1; y += step) s += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${line}" stroke-width="4"/>`;
  return s;
}
function floorBoards(y0, base, line) {
  let s = `<rect x="0" y="${y0}" width="1080" height="${1400 - y0}" fill="${base}"/><line x1="0" y1="${y0}" x2="1080" y2="${y0}" stroke="${INK}" stroke-width="7"/>`;
  for (let i = -2; i < 14; i++) s += `<line x1="${i * 110}" y1="${y0}" x2="${i * 110 - 60}" y2="1400" stroke="${line}" stroke-width="4"/>`;
  return s;
}
function windowSvg(x, y, w, h, sky = '#BFE6FF', hill = '#7CC56B') {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${sky}" stroke="${INK}" stroke-width="8"/>
   <path d="M${x + 6},${y + h * .72} Q${x + w * .35},${y + h * .55} ${x + w * .6},${y + h * .7} T${x + w - 6},${y + h * .66} L${x + w - 6},${y + h - 6} L${x + 6},${y + h - 6} Z" fill="${hill}"/>
   <line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="${INK}" stroke-width="7"/>
   <line x1="${x}" y1="${y + h / 2}" x2="${x + w}" y2="${y + h / 2}" stroke="${INK}" stroke-width="7"/>
   <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="none" stroke="${INK}" stroke-width="8"/>`;
}
function box(x, y, w, h) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#C99A5B" stroke="${INK}" stroke-width="6"/>
   <rect x="${x + w / 2 - 16}" y="${y}" width="32" height="${h}" fill="#E8C88C" stroke="${INK}" stroke-width="4"/>
   <line x1="${x + 14}" y1="${y + h - 22}" x2="${x + 50}" y2="${y + h - 22}" stroke="#8E6A3A" stroke-width="5" stroke-linecap="round"/>`;
}
function bill(x, y, w = 190, rot = 0, flap = null) {
  const h = w * .5;
  let s = `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)})">`;
  if (flap !== null) {
    const a = Math.sin(flap) * 35;
    s += `<g transform="translate(-10,${-h / 2 + 4}) rotate(${f(-20 - a)})"><path d="M0,0 Q-60,-40 -90,-10 Q-50,-5 0,0 Z" fill="#fff" stroke="${INK}" stroke-width="5"/></g>`;
    s += `<g transform="translate(10,${-h / 2 + 4}) rotate(${f(20 + a)})"><path d="M0,0 Q60,-40 90,-10 Q50,-5 0,0 Z" fill="#fff" stroke="${INK}" stroke-width="5"/></g>`;
  }
  s += `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="9" fill="#9B6FC4" stroke="${INK}" stroke-width="5"/>
   <rect x="${-w / 2 + 10}" y="${-h / 2 + 10}" width="${w - 20}" height="${h - 20}" rx="6" fill="none" stroke="#D2B8EC" stroke-width="4"/>
   <circle cx="${w * .22}" cy="0" r="${h * .26}" fill="#C7A8E6" stroke="${INK}" stroke-width="4"/>
   <text x="${-w * .2}" y="${h * .16}" font-size="${h * .42}" font-weight="700" fill="#fff" text-anchor="middle" font-family="Fredoka">100</text>
  </g>`;
  return s;
}
function bubbleCloud(cx, cy, w, h, tail) {
  let s = '';
  const [tx, ty] = tail;
  s += `<circle cx="${tx}" cy="${ty}" r="12" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  s += `<circle cx="${lerp(tx, cx, .35)}" cy="${lerp(ty, cy + h / 2, .5)}" r="19" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  s += `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="${h / 2.4}" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
  return s;
}
function palm(x, y, h, trunk = '#8A5A3B', leaf = '#4F9A57', sway = 0) {
  const tx = x + 30 + sway, ty = y - h;
  let s = `<path d="M${x},${y} Q${x + 10},${y - h * .5} ${f(tx)},${ty}" stroke="${INK}" stroke-width="26" fill="none" stroke-linecap="round"/>
   <path d="M${x},${y} Q${x + 10},${y - h * .5} ${f(tx)},${ty}" stroke="${trunk}" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  for (const a of [-160, -120, -60, -20, 200, 90]) {
    const r = a * Math.PI / 180, L = 120;
    const ex = tx + Math.cos(r) * L, ey = ty + Math.sin(r) * L * .7 + 30;
    const mx = tx + Math.cos(r) * L * .5, my = ty + Math.sin(r) * L * .5 - 30;
    s += `<path d="M${f(tx)},${ty} Q${f(mx)},${f(my)} ${f(ex)},${f(ey)} Q${f(mx)},${f(my + 30)} ${f(tx)},${ty} Z" fill="${leaf}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  }
  return s;
}

function livingRoom(lt) {
  let s = '';
  s += planks(0, 0, 1080, 1180, '#FBF7EF', '#EFE7D8', 90);
  // big windows
  s += windowSvg(330, 470, 230, 470, '#BFE6FF', '#7CC56B') + windowSvg(600, 470, 230, 470, '#BFE6FF', '#7CC56B');
  s += `<polygon points="330,470 830,470 1080,1180 560,1180" fill="#FFF3C4" opacity=".4"/>`;
  // stairs on the right (double storey)
  let st = 'M1080,1180 ';
  for (let i = 0; i < 7; i++) st += `L${1080 - 30 - i * 0},${1180 - i * 70} `;
  s += `<path d="M880,1180 L880,1110 L930,1110 L930,1040 L980,1040 L980,970 L1030,970 L1030,900 L1080,900 L1080,1180 Z" fill="#E8DCC6" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<path d="M880,1000 L1080,800" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  for (const x of [900, 950, 1000, 1050]) s += `<line x1="${x}" y1="${1180 - (x - 880) * 1 - 70}" x2="${x}" y2="${1000 - (x - 880)}" stroke="${INK}" stroke-width="5"/>`;
  // door (open) on left
  s += `<rect x="40" y="700" width="210" height="480" fill="#FFF9DD" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="M40,700 L110,730 L110,1150 L40,1180 Z" fill="#B57B4B" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<circle cx="95" cy="950" r="8" fill="#E2B53A" stroke="${INK}" stroke-width="3"/>`;
  // tiled floor
  s += `<rect x="0" y="1180" width="1080" height="220" fill="#E9E4DA"/><line x1="0" y1="1180" x2="1080" y2="1180" stroke="${INK}" stroke-width="7"/>`;
  for (let i = 0; i < 9; i++) s += `<line x1="${i * 135}" y1="1180" x2="${i * 135 - 80}" y2="1400" stroke="#D2CBBE" stroke-width="4"/>`;
  s += `<line x1="0" y1="1280" x2="1080" y2="1280" stroke="#D2CBBE" stroke-width="4"/>`;
  return s;
}

