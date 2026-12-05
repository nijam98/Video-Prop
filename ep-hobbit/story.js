// 2D flat cartoon stick-figure episode, fantasy hill-village setting.
// Exposes window.ready, window.TOTAL_FRAMES, window.SCENE_STARTS, window.renderFrame(frame).
const W = 1080, H = 1920, SH = 1400, FPS = 30;
const c = document.getElementById('c');
const ctx = c.getContext('2d');
const INK = '#1d1d1f';
const F = (w, px) => `${w} ${px}px Fredoka, "Noto Color Emoji", sans-serif`;

// ---------- math ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = k => k * k * (3 - 2 * k);
const easeOut = k => 1 - Math.pow(1 - k, 3);
const easeBack = k => { const s = 1.7; k = k - 1; return k * k * ((s + 1) * k + s) + 1; };
const seg = (t, a, b) => clamp((t - a) / (b - a));
const TAU = Math.PI * 2;

// ---------- drawing primitives ----------
function fs(fill, lw = 6, stroke = INK) {
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
}
function circle(x, y, r, fill, lw = 6) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); fs(fill, lw); }
function ellipse(x, y, rx, ry, rot, fill, lw = 6) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); fs(fill, lw); }
function rrect(x, y, w, h, r, fill, lw = 6) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); fs(fill, lw); }
function poly(pts, fill, lw = 6, close = true) { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); if (close) ctx.closePath(); fs(fill, lw); }
function line(pts, lw = 6, color = INK) { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.lineWidth = lw; ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
function limb(pts, w, fill) { line(pts, w + 10, INK); line(pts, w, fill); } // outlined thick limb
function text(str, x, y, { size = 40, weight = 700, color = INK, align = 'center', stroke = 0, strokeColor = INK, base = 'middle' } = {}) {
  ctx.font = F(weight, size); ctx.textAlign = align; ctx.textBaseline = base;
  if (stroke) { ctx.lineWidth = stroke; ctx.strokeStyle = strokeColor; ctx.lineJoin = 'round'; ctx.strokeText(str, x, y); }
  ctx.fillStyle = color; ctx.fillText(str, x, y);
}
function shadowed(fn, off = 8) { ctx.save(); ctx.translate(off, off); ctx.globalAlpha *= 0.18; fn(true); ctx.restore(); fn(false); }

// ---------- character ----------
const DEF = { lA: [-0.35, -0.12], rA: [0.35, 0.12], lL: [-0.1, 0], rL: [0.1, 0], lean: 0, tilt: 0 };
function armPts(sx, sy, a1, a2, L1 = 78, L2 = 72) {
  const ex = sx + Math.sin(a1) * L1, ey = sy + Math.cos(a1) * L1;
  const hx = ex + Math.sin(a1 + a2) * L2, hy = ey + Math.cos(a1 + a2) * L2;
  return [[sx, sy], [ex, ey], [hx, hy]];
}

function drawFace(f, t, talk = 0) {
  const expr = f.expr || 'normal';
  const blink = f.blink ?? ((t % 3.7) < 0.12);
  const gx = (f.gaze?.[0] ?? 0) * 6, gy = (f.gaze?.[1] ?? 0) * 5;
  // blush
  ctx.save(); ctx.globalAlpha = 0.45; ellipse(-38, 22, 13, 7, 0, '#ff8fa3', 0); ellipse(38, 22, 13, 7, 0, '#ff8fa3', 0); ctx.restore();
  // eyes
  const er = expr === 'shock' ? 19 : 15;
  for (const s of [-1, 1]) {
    const ex = 24 * s, ey = -4;
    if (expr === 'happy' || expr === 'laugh') { ctx.beginPath(); ctx.arc(ex, ey + 6, 11, Math.PI * 1.1, Math.PI * 1.9); fs(null, 6); continue; }
    if (blink) { line([[ex - 11, ey], [ex + 11, ey]], 6); continue; }
    circle(ex, ey, er, '#fff', 5);
    circle(ex + gx, ey + gy, expr === 'shock' ? 6 : 8, INK, 0);
    circle(ex + gx + 2.5, ey + gy - 3, 2.4, '#fff', 0);
  }
  // brows
  const browTable = { normal: [-30, 0.0], happy: [-34, 0.1], laugh: [-34, 0.1], angry: [-24, -0.45], shock: [-40, 0.15], sad: [-30, 0.45], worry: [-32, 0.35], smug: [-30, -0.2] };
  const [by, br] = browTable[expr] || browTable.normal;
  for (const s of [-1, 1]) {
    const cx = 24 * s, cy = by - (expr === 'smug' && s > 0 ? 6 : 0);
    const dx = 13 * Math.cos(br), dy = 13 * Math.sin(br);
    line([[cx - dx * s, cy + dy], [cx + dx * s, cy - dy]], 7);
  }
  // mouth
  const my = 30;
  const m = talk > 0.05 ? 'talk' : (f.mouth || { normal: 'smile', happy: 'grin', laugh: 'grin', angry: 'frown', shock: 'o', sad: 'frown', worry: 'wavy', smug: 'smirk' }[expr] || 'smile');
  if (m === 'smile') { ctx.beginPath(); ctx.arc(0, my - 10, 16, Math.PI * 0.2, Math.PI * 0.8); fs(null, 6); }
  if (m === 'smirk') { ctx.beginPath(); ctx.arc(6, my - 12, 15, Math.PI * 0.15, Math.PI * 0.6); fs(null, 6); }
  if (m === 'grin' || m === 'talk') {
    const h = m === 'talk' ? 6 + talk * 16 : 18;
    ctx.beginPath(); ctx.moveTo(-18, my - 4); ctx.quadraticCurveTo(0, my - 4 + h * 2, 18, my - 4); ctx.closePath(); fs('#9e2430', 5);
    ctx.save(); ctx.clip(); ellipse(0, my + h, 10, 7, 0, '#ff7a8a', 0); ctx.restore();
  }
  if (m === 'o') { ellipse(0, my + 2, 9, 13, 0, '#9e2430', 5); }
  if (m === 'frown') { ctx.beginPath(); ctx.arc(0, my + 12, 14, Math.PI * 1.2, Math.PI * 1.8); fs(null, 6); }
  if (m === 'wavy') { line([[-16, my], [-8, my - 5], [0, my], [8, my - 5], [16, my]], 5); }
  if (f.sweat) { ctx.beginPath(); ctx.moveTo(58, -30); ctx.quadraticCurveTo(70, -8, 58, -4); ctx.quadraticCurveTo(46, -8, 58, -30); fs('#7fd3ff', 4); }
}

const SKIN = '#f4cfa6';
function drawChar(o, t) {
  const p = { ...DEF, ...(o.pose || {}) };
  const s = o.s || 1;
  ctx.save();
  ctx.translate(o.x, o.y); ctx.scale(s, s);
  const bob = (o.still ? 0 : Math.sin(t * 2.4 + (o.x || 0) * 0.01) * 3) + (o.jump || 0);
  const hipY = -170 - bob * 0.2 - (o.jump || 0), neckY = -262 - bob, headY = -330 - bob;
  const type = o.type;
  const J = {};
  // legs
  const legLen = 82, shin = 82;
  const legs = [['l', p.lL, -12], ['r', p.rL, 12]];
  const legPts = legs.map(([k, [a, kn], ox]) => armPts(ox, hipY, a, kn, legLen, shin));
  ctx.save();
  // upper-body lean pivot
  const leanAt = (fn) => { ctx.save(); ctx.translate(0, hipY); ctx.rotate(p.lean); ctx.translate(0, -hipY); fn(); ctx.restore(); };

  // capes / robes behind
  leanAt(() => {
    if (type === 'hero') {
      const sw = Math.sin(t * 2) * 6;
      poly([[-38, neckY + 14], [38, neckY + 14], [62 + sw, hipY + 95], [-62 + sw, hipY + 95]], '#3f7d4e', 6);
    }
  });
  // legs
  for (const [i, pts] of legPts.entries()) {
    if (type === 'wizard' || type === 'hijab') continue;
    if (type === 'hero') {
      limb([pts[0], [lerp(pts[0][0], pts[1][0], 0.8), lerp(pts[0][1], pts[1][1], 0.8)]], 26, '#8a5a34');
      line([pts[1], pts[2]], 7);
      const fx = pts[2][0] + (i ? 16 : -16);
      ellipse(fx, pts[2][1] + 4, 30, 14, 0, SKIN, 5);
      line([[fx + (i ? 14 : -14), pts[2][1] - 2], [fx + (i ? 14 : -14), pts[2][1] + 6]], 3);
    } else {
      line(pts, 7);
      ellipse(pts[2][0] + (i ? 10 : -10), pts[2][1] + 4, 22, 10, 0, INK, 0);
    }
  }
  if (type === 'hijab') poly([[-40, neckY + 10], [40, neckY + 10], [62, -6], [-62, -6]], '#7a5cc8', 6);
  if (type === 'hijab') { ellipse(-22, -2, 20, 9, 0, INK, 0); ellipse(22, -2, 20, 9, 0, INK, 0); }
  if (type === 'wizard') { poly([[-42, neckY + 8], [42, neckY + 8], [72, -4], [-72, -4]], '#5f6f9a', 6); line([[0, neckY + 60], [0, -10]], 4, '#4b5a80'); ellipse(-24, -2, 20, 9, 0, INK, 0); ellipse(24, -2, 20, 9, 0, INK, 0); }
  if (type === 'landlord') {}

  leanAt(() => {
    // torso
    if (type === 'hero') {
      rrect(-34, neckY + 6, 68, hipY - neckY + 12, 18, '#fff', 6);
      poly([[-34, neckY + 16], [-8, neckY + 16], [-4, hipY + 12], [-34, hipY + 12]], '#e0a92e', 5);
      poly([[34, neckY + 16], [8, neckY + 16], [4, hipY + 12], [34, hipY + 12]], '#e0a92e', 5);
      circle(-14, neckY + 50, 3.5, INK, 0); circle(-14, neckY + 72, 3.5, INK, 0);
    } else if (type === 'tie') {
      line([[0, neckY], [0, hipY]], 7);
      rrect(-30, neckY + 6, 60, hipY - neckY, 14, '#fff', 6);
      poly([[0, neckY + 10], [7, neckY + 22], [0, hipY - 10], [-7, neckY + 22]], INK, 0);
    } else if (type === 'landlord') {
      ellipse(0, (neckY + hipY) / 2 + 8, 52, 62, 0, '#9b6a3c', 6);
      rrect(-16, neckY + 6, 32, 60, 8, '#fff', 4);
    } else if (type === 'hijab') {
      // dress already
    } else if (type === 'wizard') {
      // robe already
    } else line([[0, neckY], [0, hipY]], 7);
    // arms
    const sy = neckY + 24;
    const arms = [['l', p.lA, -1], ['r', p.rA, 1]];
    for (const [k, [a1, a2], side] of arms) {
      const pts = armPts(side * 8, sy, a1, a2);
      J[k + 'H'] = pts[2]; J[k + 'E'] = pts[1];
      if (type === 'hero') { limb([pts[0], [lerp(pts[0][0], pts[1][0], 0.55), lerp(pts[0][1], pts[1][1], 0.55)]], 18, '#fff'); line([[lerp(pts[0][0], pts[1][0], 0.5), lerp(pts[0][1], pts[1][1], 0.5)], pts[1], pts[2]], 7); }
      else if (type === 'hijab') limb(pts.slice(0, 3), 18, '#7a5cc8');
      else if (type === 'wizard') limb(pts.slice(0, 3), 20, '#5f6f9a');
      else if (type === 'tie' || type === 'landlord') { limb([pts[0], pts[1]], 16, type === 'tie' ? '#fff' : '#9b6a3c'); line([pts[1], pts[2]], 7); }
      else line(pts, 7);
      const hold = o['hold' + k.toUpperCase()];
      if (hold === 'behind') continue;
      circle(pts[2][0], pts[2][1], 13, '#fff', 5);
      if (hold) { ctx.save(); ctx.translate(pts[2][0], pts[2][1]); hold(t); ctx.restore(); }
    }
    // head
    ctx.save(); ctx.translate(0, headY); ctx.rotate(p.tilt);
    if (type === 'hijab') {
      ctx.beginPath(); ctx.arc(0, 0, 76, Math.PI * 0.92, Math.PI * 2.08); ctx.lineTo(60, 90); ctx.lineTo(-60, 90); ctx.closePath(); fs('#f4a6c1', 6);
      ellipse(0, 6, 55, 58, 0, '#fff', 5);
    } else {
      circle(0, 0, 62, '#fff', 6);
    }
    drawFace(o.face || {}, t, o.talk || 0);
    if (type === 'hero') { // curly hair
      for (let i = 0; i < 9; i++) { const a = Math.PI * (1.08 + i * 0.105); circle(Math.cos(a) * 56, Math.sin(a) * 56 + 4, 17, '#7a4a22', 5); }
    }
    if (type === 'tie') { // glasses
      ctx.save(); ctx.globalAlpha = 1; circle(-24, -4, 20, null, 4); circle(24, -4, 20, null, 4); line([[-4, -6], [4, -6]], 4); ctx.restore();
    }
    if (type === 'landlord') { // mustache + hat
      ctx.beginPath(); ctx.ellipse(-12, 18, 16, 7, 0.2, 0, TAU); ctx.ellipse(12, 18, 16, 7, -0.2, 0, TAU); fs('#4a2c14', 0);
      rrect(-50, -78, 100, 24, 10, '#4a2c14', 5); rrect(-34, -112, 68, 40, 10, '#4a2c14', 5);
    }
    if (type === 'wizard') {
      // beard
      ctx.beginPath(); ctx.moveTo(-52, 14); ctx.bezierCurveTo(-60, 90, -20, 150, 0, 160); ctx.bezierCurveTo(20, 150, 60, 90, 52, 14); ctx.quadraticCurveTo(0, 34, -52, 14); fs('#f3f3f3', 5);
      // mustache
      ctx.beginPath(); ctx.ellipse(-14, 22, 18, 8, 0.25, 0, TAU); ctx.ellipse(14, 22, 18, 8, -0.25, 0, TAU); fs('#e9e9e9', 4);
      if ((o.talk || 0) > 0.05) ellipse(0, 40, 9, 4 + o.talk * 7, 0, '#9e2430', 4);
      // hat
      ctx.beginPath(); ctx.moveTo(-60, -40); ctx.quadraticCurveTo(-10, -120, 10, -190); ctx.quadraticCurveTo(30, -200, 46, -186); ctx.quadraticCurveTo(24, -170, 30, -110); ctx.quadraticCurveTo(40, -70, 60, -40); ctx.closePath(); fs('#4f5f8e', 6);
      ellipse(0, -42, 96, 20, 0, '#4f5f8e', 6);
      rrect(-56, -62, 112, 16, 6, '#e0a92e', 4);
    }
    ctx.restore();
    if (o.after) o.after(J, t, { neckY, hipY, headY });
  });
  ctx.restore();
  ctx.restore();
  return J;
}

// ---------- props ----------
function scroll(w, h, lines, stamp, stampK = 1) {
  rrect(-w / 2, -h / 2, w, h, 6, '#f6e7c1', 5);
  rrect(-w / 2 - 10, -h / 2 - 12, w + 20, 22, 11, '#e2c98f', 5);
  rrect(-w / 2 - 10, h / 2 - 10, w + 20, 22, 11, '#e2c98f', 5);
  lines.forEach((l, i) => text(l.t, l.x ?? 0, -h / 2 + 34 + i * (l.gap ?? 30), { size: l.size ?? 22, weight: l.w ?? 600, color: l.c ?? '#5a4630' }));
  if (stamp && stampK > 0) {
    ctx.save(); ctx.rotate(-0.25); ctx.scale(lerp(2.2, 1, easeOut(stampK)), lerp(2.2, 1, easeOut(stampK))); ctx.globalAlpha = clamp(stampK * 2);
    rrect(-stamp.w / 2, -28 + (stamp.y || 0), stamp.w, 56, 8, null, 0);
    ctx.lineWidth = 6; ctx.strokeStyle = '#d62828'; ctx.stroke();
    text(stamp.t, 0, (stamp.y || 0) + 2, { size: 40, color: '#d62828' });
    ctx.restore();
  }
}
function coin(x, y, r = 14) { circle(x, y, r, '#ffcf3f', 4); text('$', x, y + 1, { size: r * 1.1, color: '#b8860b' }); }
function bigKey(scale = 1) {
  ctx.save(); ctx.scale(scale, scale);
  circle(0, -40, 26, '#ffcf3f', 6); circle(0, -40, 10, '#f5e3a0', 5);
  rrect(-8, -16, 16, 90, 6, '#ffcf3f', 6); rrect(8, 44, 22, 10, 3, '#ffcf3f', 5); rrect(8, 62, 16, 10, 3, '#ffcf3f', 5);
  ctx.restore();
}
function sparkle(x, y, r, t) { const k = 0.6 + 0.4 * Math.sin(t * 8 + x); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); poly([[0, -r], [r * 0.25, -r * 0.25], [r, 0], [r * 0.25, r * 0.25], [0, r], [-r * 0.25, r * 0.25], [-r, 0], [-r * 0.25, -r * 0.25]], '#fff6a8', 3); ctx.restore(); }

// ---------- background pieces ----------
function sky(top, bottom) { const g = ctx.createLinearGradient(0, 0, 0, SH); g.addColorStop(0, top); g.addColorStop(1, bottom); ctx.fillStyle = g; ctx.fillRect(0, 0, W, SH); }
function cloud(x, y, s, t) { const dx = (t * 8) % 1400; ctx.save(); ctx.translate(((x + dx) % 1400) - 160, y); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 40, Math.PI * 0.5, Math.PI * 1.5); ctx.arc(40, -26, 42, Math.PI, 0); ctx.arc(92, -10, 34, Math.PI * 1.2, Math.PI * 0.2); ctx.arc(56, 18, 30, 0, Math.PI); ctx.closePath(); fs('#fff', 5); ctx.restore(); }
function hill(pts, color, lw = 6) { ctx.beginPath(); ctx.moveTo(-20, SH + 20); ctx.lineTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; ctx.quadraticCurveTo(x0 + (x1 - x0) / 2, Math.min(y0, y1) - 60, x1, y1); } ctx.lineTo(W + 20, SH + 20); ctx.closePath(); fs(color, lw); }
function tree(x, y, s = 1, col = '#4e9a52') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(-10, -70, 20, 72, 6, '#8a5a34', 5); circle(0, -100, 52, col, 6); circle(-30, -80, 30, col, 0); circle(30, -82, 30, col, 0); ctx.beginPath(); ctx.arc(0, -100, 52, 0, TAU); fs(null, 6); ctx.restore(); }
function flowers(y0, n, seed = 1) { let r = seed; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < n; i++) { const x = rnd() * W, y = y0 + rnd() * 120; circle(x, y, 6, ['#ff6b8b', '#ffd23f', '#ffffff', '#b48cff'][i % 4], 2.5); } }
function roundDoor(x, y, r, col = '#3f8f4e', { sign, knob = true, frame = '#c9a070' } = {}) {
  circle(x, y, r + 16, frame, 6);
  circle(x, y, r, col, 6);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  for (let i = -3; i <= 3; i++) line([[x + i * r / 3.5, y - r], [x + i * r / 3.5, y + r]], 3, 'rgba(0,0,0,0.25)');
  ctx.restore();
  if (knob) circle(x, y + 4, r * 0.1, '#ffcf3f', 4);
  if (sign) { rrect(x - 90, y - r - 86, 180, 52, 10, '#f6e7c1', 5); text(sign, x, y - r - 58, { size: 32, color: '#6b3d1a' }); line([[x - 50, y - r - 34], [x - 50, y - r - 16]], 5); line([[x + 50, y - r - 34], [x + 50, y - r - 16]], 5); }
}
function roundWindow(x, y, r) { circle(x, y, r + 10, '#c9a070', 6); circle(x, y, r, '#bfe6ff', 5); line([[x - r, y], [x + r, y]], 4); line([[x, y - r], [x, y + r]], 4); }
function chimney(x, y, t) { rrect(x - 16, y - 70, 32, 70, 4, '#b5654a', 5); for (let i = 0; i < 3; i++) { const k = ((t * 0.5 + i / 3) % 1); ctx.save(); ctx.globalAlpha = 0.7 * (1 - k); circle(x + Math.sin(k * 6) * 12, y - 90 - k * 140, 14 + k * 20, '#fff', 4); ctx.restore(); } }
function fence(y, x0, x1) { line([[x0, y - 40], [x1, y - 40]], 6); line([[x0, y - 18], [x1, y - 18]], 6); for (let x = x0; x <= x1; x += 44) rrect(x - 7, y - 64, 14, 70, 4, '#f6e7c1', 5); }
function groundPath(t) { ctx.beginPath(); ctx.moveTo(380, SH); ctx.quadraticCurveTo(470, 1180, 560, 1060); ctx.lineTo(620, 1060); ctx.quadraticCurveTo(640, 1180, 760, SH); ctx.closePath(); fs('#e8d4a2', 6); }

function villageBG(t, { golden = false, bankSign = null, doorSign = null, doorCol = '#3f8f4e', farHouse = true } = {}) {
  if (golden) sky('#ffb35c', '#ffe1a3'); else sky('#8fd3ff', '#d9f1ff');
  circle(golden ? 820 : 880, golden ? 330 : 170, golden ? 90 : 60, golden ? '#ffe36b' : '#fff27a', 6);
  cloud(100, 220, 1, t); cloud(700, 140, 0.8, t);
  hill([[-20, 760], [300, 640], [700, 700], [1100, 600]], golden ? '#c9c35a' : '#9fd27a');
  if (farHouse) { circle(240, 735, 30, '#3f8f4e', 5); circle(820, 680, 26, '#c0392b', 5); }
  hill([[-20, 980], [400, 860], [1100, 900]], golden ? '#a7b84a' : '#7cc067');
  tree(90, 940, 0.9, golden ? '#6f9a3a' : '#4e9a52'); tree(1000, 900, 1.1, golden ? '#6f9a3a' : '#4e9a52');
  // hill-house mound
  ctx.beginPath(); ctx.moveTo(150, 1160); ctx.quadraticCurveTo(540, 640, 930, 1160); ctx.closePath(); fs(golden ? '#9fb14a' : '#6bb35a', 6);
  ctx.save(); ctx.beginPath(); ctx.moveTo(150, 1160); ctx.quadraticCurveTo(540, 640, 930, 1160); ctx.closePath(); ctx.clip();
  for (let i = 0; i < 40; i++) line([[150 + i * 20, 1160], [160 + i * 20, 1140]], 3, 'rgba(0,0,0,0.12)'); ctx.restore();
  chimney(760, 900, t);
  roundDoor(540, 1040, 92, doorCol, { sign: bankSign || doorSign });
  roundWindow(330, 1060, 36); roundWindow(750, 1060, 36);
  // ground
  ctx.fillStyle = golden ? '#b9b25a' : '#8ccf6a'; ctx.fillRect(0, 1150, W, SH - 1150); line([[0, 1150], [W, 1150]], 6);
  groundPath(t);
  flowers(1170, 26, 3);
}

function roomBG(t) {
  ctx.fillStyle = '#d9a86c'; ctx.fillRect(0, 0, W, SH);
  for (let y = 60; y < 1150; y += 70) line([[0, y], [W, y]], 3, 'rgba(90,50,20,0.25)');
  // low curved ceiling beams
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 260); ctx.quadraticCurveTo(540, 120, 0, 260); ctx.closePath(); fs('#7a4a22', 6);
  roundWindow(800, 560, 120);
  // view through window: hill house
  ctx.save(); ctx.beginPath(); ctx.arc(800, 560, 120, 0, TAU); ctx.clip();
  ctx.fillStyle = '#bfe6ff'; ctx.fillRect(660, 420, 280, 280); ctx.beginPath(); ctx.ellipse(800, 680, 170, 90, 0, Math.PI, 0); fs('#7cc067', 5); circle(800, 640, 26, '#3f8f4e', 4);
  ctx.restore(); line([[680, 560], [920, 560]], 5); line([[800, 440], [800, 680]], 5); ctx.beginPath(); ctx.arc(800, 560, 120, 0, TAU); fs(null, 6);
  // shelf + leaking bucket (cramped rented room)
  rrect(90, 470, 300, 22, 6, '#8a5a34', 5); rrect(120, 410, 50, 60, 6, '#c0392b', 5); rrect(190, 400, 40, 70, 6, '#2e86de', 5); circle(290, 440, 30, '#f6e7c1', 5);
  rrect(160, 1050, 110, 100, 14, '#9aa5b1', 5);
  const dk = (t * 1.2) % 1; ellipse(215, lerp(300, 1040, dk), 8, 12, 0, '#7fd3ff', 3);
  ctx.fillStyle = '#a0683a'; ctx.fillRect(0, 1150, W, SH - 1150); line([[0, 1150], [W, 1150]], 6);
  for (let x = 0; x < W; x += 120) line([[x, 1150], [x - 60, SH]], 3, 'rgba(0,0,0,0.2)');
}

function bridgeBG(t) {
  sky('#a9dcff', '#e4f5ff'); cloud(200, 200, 1, t); cloud(760, 300, 0.7, t);
  hill([[-20, 820], [380, 700], [800, 760], [1100, 680]], '#93cd74');
  tree(120, 860, 1); tree(960, 820, 0.9);
  // river
  ctx.fillStyle = '#5bb8f0'; ctx.fillRect(0, 1000, W, SH - 1000); line([[0, 1000], [W, 1000]], 6);
  for (let i = 0; i < 10; i++) { const x = ((i * 140 + t * 60) % (W + 100)) - 50; line([[x, 1100 + (i % 3) * 80], [x + 50, 1100 + (i % 3) * 80]], 5, '#d6f0ff'); }
  // stone arch bridge
  ctx.beginPath(); ctx.moveTo(-20, 1060); ctx.quadraticCurveTo(540, 860, 1100, 1060); ctx.lineTo(1100, 1170); ctx.quadraticCurveTo(540, 980, -20, 1170); ctx.closePath(); fs('#b8b1a5', 6);
  for (let i = 0; i < 14; i++) { const x = 40 + i * 76; const y = 1060 - Math.sin((x / 1080) * Math.PI) * 140 + 30; line([[x, y - 26], [x, y + 46]], 3, 'rgba(0,0,0,0.25)'); }
  ctx.beginPath(); ctx.ellipse(540, 1240, 240, 150, 0, Math.PI, 0); fs('#2f7fb8', 6);
}

function forestBG(t) {
  sky('#1d1430', '#3b2a55');
  circle(830, 200, 70, '#efe7c8', 6);
  for (let i = 0; i < 9; i++) {
    const x = i * 135 - 20, h = 900 + (i % 3) * 120;
    ctx.beginPath(); ctx.moveTo(x - 30, SH); ctx.bezierCurveTo(x - 10, 900, x + 40, 700, x - 20, SH - h); ctx.lineTo(x + 30, SH - h + 20); ctx.bezierCurveTo(x + 70, 700, x + 30, 900, x + 60, SH); ctx.closePath(); fs('#2a1f3d', 6);
    line([[x + 10, SH - h + 260], [x + 90, SH - h + 180], [x + 120, SH - h + 200]], 8, '#2a1f3d');
  }
  // glowing eyes
  [[150, 700], [930, 560], [420, 480], [780, 860]].forEach(([x, y], i) => { const on = Math.sin(t * 2 + i * 1.7) > -0.3; if (!on) return; ellipse(x - 14, y, 9, 6, 0, '#fff36b', 0); ellipse(x + 14, y, 9, 6, 0, '#fff36b', 0); });
  ctx.fillStyle = '#211832'; ctx.fillRect(0, 1150, W, SH - 1150); line([[0, 1150], [W, 1150]], 6);
  ctx.save(); for (let i = 0; i < 6; i++) { ctx.globalAlpha = 0.18; ellipse(((i * 260 + t * 30) % (W + 300)) - 150, 1130 + (i % 2) * 40, 220, 40, 0, '#cbb8ff', 0); } ctx.restore();
}

function dragonBG(t) {
  sky('#ff8c42', '#ffd08a');
  poly([[-20, 1150], [260, 520], [480, 900], [700, 380], [1100, 1150]], '#8d5a4a', 6);
  poly([[640, 470], [700, 380], [760, 470], [730, 450], [700, 480], [670, 450]], '#fff', 5);
  ctx.fillStyle = '#6e4a3a'; ctx.fillRect(0, 1150, W, SH - 1150); line([[0, 1150], [W, 1150]], 6);
  // treasure glints
  for (let i = 0; i < 18; i++) coin(620 + (i % 6) * 60 + (i > 11 ? 30 : 0), 1170 + Math.floor(i / 6) * -24, 16);
}
function drawDragon(x, y, t, fire) {
  ctx.save(); ctx.translate(x, y);
  const br = Math.sin(t * 2) * 6;
  // wing
  poly([[40, -260], [180, -520 + br], [240, -360], [320, -440 + br], [300, -260]], '#a8323a', 6);
  // tail
  ctx.beginPath(); ctx.moveTo(160, -40); ctx.quadraticCurveTo(360, 0, 330, -140); fs(null, 40); line([[160, -40], [250, -20], [330, -140]], 28, '#d64550');
  poly([[320, -150], [360, -190], [345, -125]], '#a8323a', 5);
  // body
  ellipse(120, -150, 150, 110, 0, '#d64550', 6); ellipse(100, -120, 90, 60, 0, '#ffb085', 5);
  // neck + head
  ctx.beginPath(); ctx.moveTo(30, -220); ctx.quadraticCurveTo(-40, -330, -120, -330); ctx.lineTo(-110, -270); ctx.quadraticCurveTo(-30, -270, 40, -150); ctx.closePath(); fs('#d64550', 6);
  ctx.save(); ctx.translate(-160, -310); ctx.rotate(-0.15 + Math.sin(t * 2.5) * 0.05);
  poly([[20, -50], [40, -100], [60, -46]], '#f6e7c1', 5); poly([[-10, -50], [0, -96], [24, -48]], '#f6e7c1', 5);
  ellipse(0, 0, 80, 54, 0, '#d64550', 6);
  ctx.beginPath(); ctx.moveTo(-80, 6); ctx.lineTo(-10, 6); ctx.lineTo(-30, 40 + (fire ? 10 : 0)); ctx.lineTo(-86, 26); ctx.closePath(); fs('#7a1520', 5);
  circle(10, -16, 14, '#fff36b', 5); ellipse(12, -16, 4, 11, 0, INK, 0); line([[-6, -36], [28, -30]], 7);
  circle(-62, -14, 4, INK, 0);
  ctx.restore();
  // legs
  rrect(40, -70, 44, 80, 16, '#d64550', 6); rrect(170, -70, 44, 80, 16, '#d64550', 6);
  ctx.restore();
}
function flame(x0, y0, x1, y1, t, k) {
  if (k <= 0) return;
  const n = 16;
  for (let i = n; i >= 0; i--) {
    const u = (i / n) * k;
    const x = lerp(x0, x1, u) + Math.sin(t * 30 + i) * 8, y = lerp(y0, y1, u) + Math.cos(t * 26 + i * 2) * 8;
    const r = 18 + u * 60;
    circle(x, y, r, i % 3 === 0 ? '#ffd23f' : i % 3 === 1 ? '#ff8a1f' : '#ff5a1f', 0);
  }
  for (let i = 0; i <= n; i += 2) { const u = (i / n) * k; circle(lerp(x0, x1, u), lerp(y0, y1, u), 10 + u * 26, '#fff4b0', 0); }
}

function tavernBG(t) {
  ctx.fillStyle = '#b07a46'; ctx.fillRect(0, 0, W, SH);
  for (let x = 0; x < W; x += 90) line([[x, 0], [x, 1150]], 3, 'rgba(70,40,15,0.3)');
  rrect(-10, 120, W + 20, 40, 0, '#6b3d1a', 6); rrect(-10, 560, W + 20, 26, 0, '#6b3d1a', 6);
  // sign + menu board
  rrect(80, 220, 440, 90, 14, '#2f2a26', 6); text('KEDAI KOPI BUKIT', 300, 266, { size: 40, color: '#ffd23f' });
  rrect(640, 200, 360, 300, 14, '#2f3b33', 8);
  text('MENU', 820, 245, { size: 38, color: '#fff' });
  [['Teh Tarik', '2.50'], ['Roti Bakar', '3.00'], ['Pai Daging', '6.00'], ['Sup Cendawan', '5.50']].forEach(([a, b], i) => { text(a, 670, 300 + i * 46, { size: 28, weight: 500, color: '#fff', align: 'left' }); text(b, 975, 300 + i * 46, { size: 28, weight: 500, color: '#fff', align: 'right' }); });
  // lanterns
  [[180, 420], [540, 420], [900, 640]].forEach(([x, y], i) => { line([[x, y - 90], [x, y - 40]], 4); rrect(x - 26, y - 40, 52, 66, 12, '#ffcf3f', 5); ctx.save(); ctx.globalAlpha = 0.25 + 0.05 * Math.sin(t * 5 + i); circle(x, y, 90, '#fff2a8', 0); ctx.restore(); });
  roundWindow(150, 780, 80);
  ctx.fillStyle = '#7a4a22'; ctx.fillRect(0, 1150, W, SH - 1150); line([[0, 1150], [W, 1150]], 6);
}
function table(x, y, w) { rrect(x - w / 2, y, w, 30, 10, '#8a5a34', 6); rrect(x - w / 2 + 30, y + 30, 24, 160, 6, '#6b3d1a', 5); rrect(x + w / 2 - 54, y + 30, 24, 160, 6, '#6b3d1a', 5); }
function mug(x, y) { rrect(x - 22, y - 50, 44, 50, 8, '#fff', 5); ctx.beginPath(); ctx.arc(x + 24, y - 26, 12, -1.3, 1.3); fs(null, 5); rrect(x - 22, y - 50, 44, 14, 6, '#c68642', 4); }

function burstBG(t) {
  ctx.fillStyle = '#fff3c4'; ctx.fillRect(0, 0, W, SH);
  ctx.save(); ctx.translate(W / 2, 760); ctx.rotate(t * 0.15);
  for (let i = 0; i < 24; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1600, (i / 24) * TAU, ((i + 0.5) / 24) * TAU); ctx.closePath(); ctx.fillStyle = '#ffe28a'; ctx.fill(); }
  ctx.restore();
  ctx.fillStyle = '#efe0b4'; ctx.fillRect(0, 1150, W, SH - 1150); line([[0, 1150], [W, 1150]], 6);
}

// ---------- info card ----------
function card(x, y, w, h, k, draw) {
  if (k <= 0) return;
  const s = easeBack(clamp(k));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shadowed(sh => rrect(-w / 2, -h / 2, w, h, 22, sh ? INK : '#fff', sh ? 0 : 6));
  draw(w, h);
  ctx.restore();
}
function titleCard(str, k, y = 150, color = INK, sub = null) {
  ctx.font = F(700, 54); const w = Math.min(1000, ctx.measureText(str).width + 90);
  card(W / 2, y, w, sub ? 138 : 100, k, () => { text(str, 0, sub ? -20 : 4, { size: 54, color }); if (sub) text(sub, 0, 36, { size: 30, weight: 500, color: '#555' }); });
}

// ---------- captions ----------
let TIMING = null;
function chunks(caption) {
  const words = caption.split(' ');
  const out = []; let cur = [];
  for (const w of words) { cur.push(w); const raw = cur.join(' ').replace(/\*/g, ''); if (cur.length >= 3 || /[.,!?]$/.test(w.replace(/\*/g, '')) && cur.length >= 2) { out.push(cur); cur = []; } }
  if (cur.length) out.push(cur);
  return out;
}
function drawCaption(si, t) {
  const tm = TIMING[si]; if (!tm) return;
  const ch = chunks(tm.caption);
  const nCap = ch.reduce((a, c) => a + c.length, 0);
  const spoken = tm.words; const M = spoken.length;
  // start time of each caption word, mapped proportionally onto spoken words
  let idx = 0, cur = -1;
  for (let i = 0; i < ch.length; i++) {
    const sw = spoken[Math.min(M - 1, Math.floor(idx * M / nCap))];
    if (t + 0.05 >= sw.t) cur = i;
    idx += ch[i].length;
  }
  if (cur < 0) return;
  const words = ch[cur];
  ctx.font = F(700, 72);
  const parts = words.map(w => ({ hl: w.includes('*'), s: w.replace(/\*/g, '') }));
  const space = ctx.measureText(' ').width;
  const total = parts.reduce((a, p) => a + ctx.measureText(p.s).width, 0) + space * (parts.length - 1);
  const pop = easeBack(clamp((t - (cur >= 0 ? 0 : 0)) * 6));
  let x = W / 2 - total / 2;
  ctx.save(); ctx.translate(W / 2, 1560); ctx.scale(pop, pop); ctx.translate(-W / 2, -1560);
  for (const p of parts) {
    const w = ctx.measureText(p.s).width;
    text(p.s, x, 1560, { size: 72, align: 'left', color: p.hl ? '#ffd23f' : '#ffffff', stroke: 16 });
    x += w + space;
  }
  ctx.restore();
}

// ---------- scenes ----------
// word time helper: time of the n-th spoken word in scene
const ww = (si, w) => (TIMING[si].words.find(x => x.w.toLowerCase().startsWith(w)) || TIMING[si].words.at(-1)).t;
const wt = (si, n) => TIMING[si].words[Math.min(n, TIMING[si].words.length - 1)].t;
function talkAmt(si, t) { const w = TIMING[si].words.find(w => t >= w.t && t <= w.t + w.d); if (!w) return 0; return 0.4 + 0.6 * Math.abs(Math.sin((t - w.t) * 18)); }

const SCENES = [
  { // 1 HOOK: rejection scroll at the village bank
    bg: t => villageBG(t, { bankSign: 'BANK BUKIT', doorCol: '#8a5a34' }),
    draw(t, si) {
      const rej = ww(si, 'reject');
      const k = seg(t, rej - 0.05, rej + 0.25);
      const shock = t > rej;
      drawChar({ type: 'hero', x: 540, y: 1340, s: 1.55, face: { expr: shock ? 'shock' : 'happy', sweat: shock }, jump: shock && t < rej + 0.3 ? Math.sin(seg(t, rej, rej + 0.3) * Math.PI) * 30 : 0,
        pose: { lA: [-0.35, 1.95], rA: [0.35, -1.95], tilt: shock ? Math.sin(t * 30) * 0.03 : 0 },
        after: (J) => { ctx.save(); ctx.translate((J.lH[0] + J.rH[0]) / 2, J.lH[1] + 70); scroll(230, 190, [{ t: 'PERMOHONAN', size: 26, w: 700 }, { t: 'PINJAMAN RUMAH', size: 22 }, { t: 'Gaji: RM8,000', size: 22, c: '#2b6cb0' }], { t: 'DITOLAK', w: 200, y: 50 }, k); ctx.restore(); } }, t);
      titleCard('❌ GAJI RM8K KENA REJECT', seg(t, 0.1, 0.45), 150, '#d62828');
    },
  },
  { // 2 neighbour approved with key
    bg: t => villageBG(t, { doorSign: 'RUMAH SAYA!', doorCol: '#2e8b57' }),
    draw(t, si) {
      const hop = Math.abs(Math.sin(t * 5)) * 26;
      drawChar({ type: 'hijab', x: 740, y: 1340, s: 1.42, jump: hop, face: { expr: 'laugh' }, pose: { lA: [-0.4, -0.3], rA: [2.6, 0.3] }, holdR: (tt) => { ctx.rotate(Math.sin(tt * 6) * 0.2); bigKey(1.1); sparkle(40, -80, 18, tt); sparkle(-40, -20, 12, tt + 1); } }, t);
      const jaw = t > ww(si, 'lulus');
      drawChar({ type: 'hero', x: 280, y: 1340, s: 1.42, face: { expr: jaw ? 'shock' : 'worry', sweat: true, gaze: [1, 0] }, pose: { lA: [-0.3, -0.2], rA: [0.6, 2.2] } }, t);
      titleCard('✅ RM3.5K LULUS?!', seg(t, 0.1, 0.45), 150, '#2e9e4f', 'Gaji RM3,500 → Rumah RM300K');
    },
  },
  { // 3 tired of renting
    bg: t => roomBG(t),
    draw(t, si) {
      const pay = seg(t, 1.6, 2.6);
      drawChar({ type: 'landlord', x: 800, y: 1340, s: 1.45, face: { expr: 'smug', gaze: [-1, 0] }, pose: { lA: [-1.3, -0.4] } }, t);
      drawChar({ type: 'hero', x: 290, y: 1340, s: 1.45, face: { expr: 'sad', gaze: [1, 0.3] }, pose: { rA: [1.25, 0.25], lA: [-0.3, -0.2], tilt: -0.06 } }, t);
      for (let i = 0; i < 4; i++) { const k = clamp(pay * 1.4 - i * 0.15); if (k <= 0) continue; const x = lerp(500, 650, k), y = 900 - Math.sin(k * Math.PI) * 120; coin(x, y + i * 4, 16); }
      // thought bubble: dream round-door house
      const bk = seg(t, 2.8, 3.3);
      if (bk > 0) { ctx.save(); ctx.translate(250, 520); ctx.scale(easeBack(bk), easeBack(bk)); circle(30, 150, 12, '#fff', 5); circle(55, 110, 18, '#fff', 5); ellipse(0, 0, 170, 110, 0, '#fff', 6); ctx.beginPath(); ctx.ellipse(0, 50, 130, 70, 0, Math.PI, 0); fs('#7cc067', 5); circle(0, 30, 32, '#3f8f4e', 5); circle(0, 32, 4, '#ffcf3f', 0); text('❤️', 95, -55, { size: 40 }); ctx.restore(); }
      titleCard('🏠 PENAT BAYAR SEWA?', seg(t, 0.1, 0.45), 150, '#b8860b');
    },
  },
  { // 4 three traps + trap 1 heavy debt sack on bridge
    bg: t => bridgeBG(t),
    draw(t, si) {
      const satu = ww(si, 'satu');
      const walk = t * 2.4;
      const x = lerp(250, 520, seg(t, 0, satu + 2.5));
      const heavy = t > satu;
      drawChar({ type: 'hero', x, y: 1000 - Math.sin((x / 1080) * Math.PI) * 140 + 70, s: 1.2, face: { expr: heavy ? 'worry' : 'normal', sweat: heavy, gaze: [1, 0] },
        pose: { lean: heavy ? 0.28 : 0.05, lL: [Math.sin(walk) * 0.35, 0], rL: [-Math.sin(walk) * 0.35, 0], lA: [-2.6, -0.6], rA: [2.6, 0.6] },
        after: (J, tt, b) => { if (!heavy) return; const k = easeBack(seg(t, satu, satu + 0.4)); ctx.save(); ctx.translate(-20, b.neckY - 40); ctx.scale(k, k); ellipse(0, 0, 130, 110, 0, '#c8a46a', 6); line([[-30, -100], [0, -120], [30, -100]], 6); text('HUTANG', 0, -30, { size: 30, color: '#5a3d1a' }); text('🚗 KERETA', 0, 10, { size: 24, color: '#5a3d1a' }); text('💳 KAD KREDIT', 0, 46, { size: 24, color: '#5a3d1a' }); ctx.restore(); } }, t);
      // map of 3 traps, then DSR meter
      if (t < satu) {
        card(W / 2, 260, 860, 300, seg(t, 0.1, 0.45), (w, h) => {
          text('PERJALANAN KE RUMAH', 0, -110, { size: 40 });
          ctx.setLineDash([14, 12]); line([[-360, 60], [-180, 0], [0, 60], [180, 0], [360, 40]], 6, '#8a5a34'); ctx.setLineDash([]);
          [[-180, 0, '1'], [0, 60, '2'], [180, 0, '3']].forEach(([px, py, n], i) => { const kk = seg(t, 1.0 + i * 0.35, 1.3 + i * 0.35); if (kk <= 0) return; circle(px, py, 34 * easeBack(kk), '#d62828', 5); text('✕', px, py + 2, { size: 40 * easeBack(kk), color: '#fff' }); text(`Perangkap ${n}`, px, py + 66, { size: 24, weight: 600 }); });
          text('🏡', 380, 20, { size: 64 });
        });
      } else {
        card(W / 2, 270, 640, 320, seg(t, satu, satu + 0.35), () => {
          text('1️⃣ DSR TINGGI', 0, -115, { size: 48, color: '#d9480f' });
          const cx = 0, cy = 90, r = 150;
          [['#2e9e4f', 0, 0.4], ['#ffb703', 0.4, 0.7], ['#d62828', 0.7, 1]].forEach(([col, a, b]) => { ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI + a * Math.PI, Math.PI + b * Math.PI); ctx.lineWidth = 40; ctx.strokeStyle = col; ctx.lineCap = 'butt'; ctx.stroke(); });
          ctx.beginPath(); ctx.arc(cx, cy, r + 22, Math.PI, TAU); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
          const v = lerp(0.2, 0.88, easeOut(seg(t, satu + 0.3, satu + 2))) + Math.sin(t * 20) * 0.01;
          const a = Math.PI + v * Math.PI; line([[cx, cy], [cx + Math.cos(a) * (r - 20), cy + Math.sin(a) * (r - 20)]], 9); circle(cx, cy, 14, INK, 0);
          text(`DSR ${Math.round(lerp(30, 78, easeOut(seg(t, satu + 0.3, satu + 2))))}%`, 0, cy - 50, { size: 34 });
        });
      }
    },
  },
  { // 5 dark forest, red credit record
    bg: t => forestBG(t),
    draw(t, si) {
      const k = seg(t, ww(si, 'rosak') - 0.2, ww(si, 'rosak') + 0.3);
      ctx.save(); ctx.globalAlpha = 0.35 * k; circle(540, 860, 300 + Math.sin(t * 6) * 10, '#ff2b3a', 0); ctx.restore();
      drawChar({ type: 'hero', x: 540, y: 1340, s: 1.55, face: { expr: k > 0.5 ? 'shock' : 'worry', sweat: true }, pose: { lA: [-0.35, 1.95], rA: [0.35, -1.95] },
        after: (J) => { ctx.save(); ctx.translate((J.lH[0] + J.rH[0]) / 2, J.lH[1] + 95); scroll(240, 220, [{ t: 'REKOD KREDIT', size: 26, w: 700 }, ...['Jan', 'Feb', 'Mac', 'Apr'].map((m, i) => ({ t: `${m}   ${i % 2 ? '✕ LEWAT' : '✕ TAK BAYAR'}`, size: 20, c: '#d62828', gap: 34 }))], null); ctx.restore(); } }, t);
      titleCard('2️⃣ REKOD KREDIT MERAH', seg(t, 0.1, 0.45), 150, '#d62828');
    },
  },
  { // 6 dragon burns booking money
    bg: t => dragonBG(t),
    draw(t, si) {
      const fireStart = ww(si, 'reject') - 0.15;
      const fk = seg(t, fireStart, fireStart + 0.35) * (1 - seg(t, fireStart + 1.6, fireStart + 2.0));
      drawDragon(820, 1180, t, fk > 0);
      // bag of booking money on a rock
      const burnt = seg(t, fireStart + 0.4, fireStart + 1.4);
      rrect(380, 1080, 200, 80, 30, '#8f8f8f', 6);
      ctx.save(); ctx.translate(480, 1000);
      if (burnt < 1) { ctx.globalAlpha = 1 - burnt * 0.7; ellipse(0, 0, 90, 80, 0, '#c8a46a', 6); line([[-30, -76], [0, -96], [30, -76]], 6); text('BOOKING', 0, -10, { size: 26, color: '#5a3d1a' }); text('RM10,000', 0, 24, { size: 26, color: '#5a3d1a' }); }
      ctx.globalAlpha = 1; if (burnt > 0) { ellipse(0, 50, 80 * burnt, 20 * burnt, 0, '#333', 4); for (let i = 0; i < 4; i++) { const kk = (t * 0.8 + i / 4) % 1; ctx.save(); ctx.globalAlpha = (1 - kk) * burnt; circle(Math.sin(kk * 7 + i) * 30, -kk * 260, 24 + kk * 30, '#555', 0); ctx.restore(); } }
      ctx.restore();
      flame(560, 880, 470, 990, t, fk);
      const x = 190;
      drawChar({ type: 'hero', x, y: 1340, s: 1.35, face: { expr: t > fireStart + 0.3 ? 'shock' : 'worry', sweat: true, gaze: [1, 0] }, pose: t > fireStart + 0.3 ? { lA: [-2.7, -0.9], rA: [2.7, 0.9] } : { rA: [1.4, 0.2] } }, t);
      titleCard('3️⃣ BOOKING HANGUS 🔥', seg(t, 0.1, 0.45), 150, '#d9480f');
    },
  },
  { // 7 wise elder with map at the tavern
    bg: t => tavernBG(t),
    draw(t, si) {
      const talk = talkAmt(si, t);
      drawChar({ type: 'wizard', x: 270, y: 1340, s: 1.4, talk, face: { expr: 'smug', gaze: [1, 0] }, pose: { rA: [1.7, 0.2], lA: [-0.2, -0.1] },
        holdL: () => { line([[0, -40], [0, 260]], 12, '#8a5a34'); circle(0, -60, 22, '#9fe8ff', 5); ctx.save(); ctx.globalAlpha = 0.3 + 0.1 * Math.sin(t * 6); circle(0, -60, 50, '#cfffff', 0); ctx.restore(); } }, t);
      drawChar({ type: 'hero', x: 830, y: 1340, s: 1.35, face: { expr: t > ww(si, 'semak') ? 'happy' : 'normal', gaze: [-1, 0] }, pose: { lA: [-0.4, -0.3] } }, t);
      table(560, 1100, 480); mug(400, 1100); mug(720, 1100);
      // map card with reversed order
      const mk = seg(t, 0.15, 0.5);
      card(W / 2, 330, 900, 420, mk, () => {
        rrect(-420, -190, 840, 380, 16, '#f6e7c1', 0);
        text('🔑 SEMAK KELAYAKAN DULU!', 0, -140, { size: 46, color: '#2e9e4f' });
        const step = (n, label, sub, y, k, good) => { if (k <= 0) return; ctx.save(); ctx.translate(0, y); ctx.scale(easeBack(k), easeBack(k)); rrect(-360, -55, 720, 110, 18, good ? '#dff5e3' : '#fff', 5); circle(-300, 0, 34, good ? '#2e9e4f' : '#ffb703', 5); text(n, -300, 2, { size: 36, color: '#fff' }); text(label, -240, -12, { size: 38, align: 'left' }); text(sub, -240, 28, { size: 24, weight: 500, align: 'left', color: '#555' }); ctx.restore(); };
        step('1', 'SEMAK KELAYAKAN ✅', 'Tahu bajet & peluang lulus loan', -30, seg(t, ww(si, 'semak') - 0.1, ww(si, 'semak') + 0.3), true);
        step('2', 'BARU CARI RUMAH 🏡', 'Survey ikut bajet yang layak', 110, seg(t, ww(si, 'baru') - 0.1, ww(si, 'baru') + 0.3), false);
      });
    },
  },
  { // 8 CTA
    bg: t => burstBG(t),
    draw(t, si) {
      const talk = talkAmt(si, t);
      const beat = Math.abs(Math.sin(t * 5));
      drawChar({ type: 'wizard', x: 300, y: 1340, s: 1.4, talk, face: { expr: 'happy' }, pose: { lA: [-0.6, -0.2], rA: [0.6 + beat * 0.1, -0.1] } }, t);
      drawChar({ type: 'hero', x: 790, y: 1340, s: 1.4, face: { expr: 'laugh' }, jump: beat * 12, pose: { lA: [-0.6 - beat * 0.1, 0.1], rA: [0.6, 0.1] } }, t);
      card(W / 2, 330, 860, 380, seg(t, 0.1, 0.45), () => {
        text('Nak rumah bukit sendiri?', 0, -120, { size: 46, color: '#2e9e4f' });
        rrect(-330, -60, 660, 120, 60, '#25d366', 6); text('💬 KOMEN "RUMAH"', 0, -12, { size: 50, color: '#fff' }); text('SEMAKAN KELAYAKAN PERCUMA', 0, 34, { size: 24, color: '#eaffea' });
        rrect(-200, 90, 400, 64, 32, '#ff4d6d', 5); text('+ FOLLOW → Part 2', 0, 123, { size: 30, color: '#fff' });
      });
      const b = Math.sin(t * 6) * 12;
      ctx.save(); ctx.translate(W / 2, 1180 + b); poly([[-40, -40], [40, -40], [40, 0], [72, 0], [0, 70], [-72, 0], [-40, 0]], '#ffd23f', 6); ctx.restore();
    },
  },
];

// ---------- frame driver ----------
const starts = []; let total = 0; const durs = [];
window.ready = (async () => {
  TIMING = await (await fetch('vo/timing.json')).json();
  for (const tm of TIMING) { starts.push(total); const d = tm.audio + 0.25; durs.push(d); total += d; }
  window.TOTAL_FRAMES = Math.ceil(total * FPS);
  window.SCENE_STARTS = starts.slice(); window.SCENE_DURS = durs.slice();
  for (const w of [500, 600, 700]) await document.fonts.load(F(w, 40));
  await document.fonts.load('40px "Noto Color Emoji"', '✅🔑💬🏠');
  return true;
})();

window.renderFrame = (frame, quality = 0.92, fmt = 'jpeg') => {
  const time = frame / FPS;
  let si = 0; while (si < SCENES.length - 1 && time >= starts[si + 1]) si++;
  const t = time - starts[si];
  const sc = SCENES[si];
  ctx.save();
  ctx.clearRect(0, 0, W, H);
  // illustration area with gentle push-in and a small punch on scene cut
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, SH); ctx.clip();
  const z = 1 + 0.035 * ease(clamp(t / durs[si])) + 0.04 * (1 - easeOut(clamp(t / 0.25)));
  ctx.translate(W / 2, SH * 0.6); ctx.scale(z, z); ctx.translate(-W / 2, -SH * 0.6);
  sc.bg(t, si);
  sc.draw(t, si);
  ctx.restore();
  line([[0, SH], [W, SH]], 8);
  // bottom band
  ctx.fillStyle = '#efe6d6'; ctx.fillRect(0, SH + 4, W, H - SH);
  drawCaption(si, t);
  text('*Contoh ilustrasi. Kelayakan tertakluk kepada bank.', W / 2, 1860, { size: 22, weight: 500, color: '#8a8070' });
  // part badge
  rrect(36, 40, 170, 50, 25, '#2b2b2b', 0); text('PART 1', 121, 66, { size: 28, color: '#ffd23f' });
  ctx.restore();
  return c.toDataURL('image/' + fmt, quality);
};
