// Kitsui Belloz – 30s stickman TikTok ad. 1080x1920, deterministic renderAt(t).
// Same drawing kit as the Rumah Kampung stickman ad.
const W = 1080, H = 1920, FPS = 30, DUR = 30, FLOOR = 1380;
const INK = '#1b1b1b';
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const eio = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const eout = t => 1 - Math.pow(1 - t, 3);
const back = t => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const P = (t, a, d) => clamp((t - a) / d);
const rad = d => d * Math.PI / 180;
const n = v => Math.round(v * 10) / 10;

// ---------- svg helpers ----------
function rect(x, y, w, h, fill, o = {}) {
  return `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${o.rx || 0}" fill="${fill}" stroke="${o.stroke === undefined ? INK : o.stroke}" stroke-width="${o.sw === undefined ? 5 : o.sw}" ${o.extra || ''}/>`;
}
function circ(cx, cy, r, fill, o = {}) {
  return `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${fill}" stroke="${o.stroke === undefined ? INK : o.stroke}" stroke-width="${o.sw === undefined ? 5 : o.sw}" ${o.extra || ''}/>`;
}
function ell(cx, cy, rx, ry, fill, o = {}) {
  return `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}" stroke="${o.stroke === undefined ? INK : o.stroke}" stroke-width="${o.sw === undefined ? 5 : o.sw}" ${o.extra || ''}/>`;
}
function path(d, fill, o = {}) {
  return `<path d="${d}" fill="${fill}" stroke="${o.stroke === undefined ? INK : o.stroke}" stroke-width="${o.sw === undefined ? 5 : o.sw}" stroke-linejoin="round" stroke-linecap="round" ${o.extra || ''}/>`;
}
function line(x1, y1, x2, y2, c = INK, w = 5, extra = '') {
  return `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
}
function pl(pts, c, w) {
  return `<polyline points="${pts.map(p => n(p[0]) + ',' + n(p[1])).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function txt(x, y, s, o = {}) {
  const fam = o.font || 'Fredoka';
  const st = o.stroke ? `stroke="${o.stroke}" stroke-width="${o.sw || 10}" paint-order="stroke" stroke-linejoin="round"` : '';
  return `<text x="${n(x)}" y="${n(y)}" font-family="${fam}, sans-serif" font-size="${o.size || 40}" font-weight="${o.weight || 600}" fill="${o.fill || INK}" text-anchor="${o.anchor || 'start'}" ${st} ${o.extra || ''}>${s}</text>`;
}
const G = (tr, inner) => `<g transform="${tr}">${inner}</g>`;
const op = (a, inner) => `<g opacity="${clamp(a).toFixed(3)}">${inner}</g>`;
function popAt(t, at, cx, cy, inner, d = .35) {
  if (t < at) return '';
  const s = back(P(t, at, d));
  return G(`translate(${n(cx)} ${n(cy)}) scale(${s.toFixed(3)}) translate(${n(-cx)} ${n(-cy)})`, inner);
}
function slamAt(t, at, cx, cy, inner, d = .22) { // big -> normal, for impact text
  if (t < at) return '';
  const p = P(t, at, d), s = lerp(2.3, 1, eout(p));
  return op(p * 3, G(`translate(${n(cx)} ${n(cy)}) scale(${s.toFixed(3)}) translate(${n(-cx)} ${n(-cy)})`, inner));
}
function card(x, y, w, h, inner = '', o = {}) {
  return rect(x + 8, y + 10, w, h, 'rgba(0,0,0,.15)', { rx: o.rx || 24, stroke: 'none' }) +
    rect(x, y, w, h, o.fill || '#fff', { rx: o.rx || 24, sw: 5 }) + inner;
}
const shake = (t, at, d, amp) => (t < at || t > at + d) ? 0 : Math.sin(t * 70) * amp * (1 - (t - at) / d);

// ---------- character ----------
const POSES = {
  stand: { R: [10, 4], L: [-10, -4], tilt: 0 },
  explain: { R: [50, 125], L: [-10, -4], tilt: 0 },
  point_up: { R: [118, 150], L: [-10, -4], tilt: -5 },
  wave: { R: [112, 165], L: [-10, -4], tilt: 0 },
  surprised: { R: [125, 150], L: [-125, -150], tilt: -6 },
  nose: { R: [118, 212], L: [-10, -4], tilt: 12 },
  belly: { R: [14, 64], L: [16, 84], tilt: 6 },
  sit_belly: { R: [14, 64], L: [16, 84], tilt: 12 },
  sit_point: { R: [118, 150], L: [42, 92], tilt: -4 },
  sit_sad: { R: [14, 64], L: [16, 84], tilt: 22 },
  hold_up: { R: [62, 150], L: [-10, -4], tilt: 0 },
  hold_talk: { R: [62, 150], L: [-48, -118], tilt: 0 },
  thumb: { R: [40, 140], L: [-10, -4], tilt: -4 },
  hips: { R: [35, -45], L: [-35, 45], tilt: 0 },
};
function blendPose(a, b, k) {
  const A = POSES[a], B = POSES[b];
  const mix = (x, y) => [lerp(x[0], y[0], k), lerp(x[1], y[1], k)];
  return { R: mix(A.R, B.R), L: mix(A.L, B.L), tilt: lerp(A.tilt, B.tilt, k) };
}

function faceFeat(f, cx, cy, sc, expr, blink, look = 0, stache = false) {
  let g = '';
  const fx = cx + f * 14 * sc;
  const eyes = [fx - 31 * sc, fx + 31 * sc];
  const ey = cy - 10 * sc;
  for (const ex of eyes) {
    const sd = ex < fx ? -1 : 1;
    let b1, b2, mid;
    if (expr === 'worried' || expr === 'sad' || expr === 'disgust') { b1 = [ex + sd * 16 * sc, ey - 30 * sc]; b2 = [ex - sd * 15 * sc, ey - 44 * sc]; mid = 0; }
    else if (expr === 'surprised') { b1 = [ex + sd * 17 * sc, ey - 46 * sc]; b2 = [ex - sd * 15 * sc, ey - 50 * sc]; mid = -6; }
    else if (expr === 'serious') { b1 = [ex + sd * 17 * sc, ey - 42 * sc]; b2 = [ex - sd * 13 * sc, ey - 28 * sc]; mid = 0; }
    else if (expr === 'happy') { b1 = [ex + sd * 16 * sc, ey - 36 * sc]; b2 = [ex - sd * 15 * sc, ey - 40 * sc]; mid = -8; }
    else { b1 = [ex + sd * 16 * sc, ey - 32 * sc]; b2 = [ex - sd * 15 * sc, ey - 38 * sc]; mid = -5; }
    g += path(`M${n(b1[0])} ${n(b1[1])} Q${n((b1[0] + b2[0]) / 2)} ${n((b1[1] + b2[1]) / 2 + mid * sc)} ${n(b2[0])} ${n(b2[1])}`, 'none', { sw: 8 * sc });
    if (blink && expr !== 'surprised') g += line(ex - 10 * sc, ey, ex + 10 * sc, ey, INK, 5 * sc);
    else if (expr === 'surprised') g += circ(ex, ey, 17 * sc, '#fff', { sw: 4.5 * sc }) + circ(ex + f * 2 * sc, ey + look * sc, 7 * sc, INK, { stroke: 'none' });
    else if (expr === 'happy') g += path(`M${n(ex - 11 * sc)} ${n(ey + 3 * sc)} Q${n(ex)} ${n(ey - 15 * sc)} ${n(ex + 11 * sc)} ${n(ey + 3 * sc)}`, 'none', { sw: 6 * sc });
    else if (expr === 'disgust') g += pl([[ex - sd * 12 * sc, ey - 8 * sc], [ex + sd * 8 * sc, ey], [ex - sd * 12 * sc, ey + 8 * sc]], INK, 5.5 * sc);
    else g += ell(ex + f * 2 * sc, ey + look * sc, 8.5 * sc, 13 * sc, INK, { stroke: 'none' });
  }
  const my = cy + 36 * sc;
  if (stache) g += path(`M${n(fx - 26 * sc)} ${n(my - 10 * sc)} Q${n(fx - 12 * sc)} ${n(my - 24 * sc)} ${n(fx)} ${n(my - 15 * sc)} Q${n(fx + 12 * sc)} ${n(my - 24 * sc)} ${n(fx + 26 * sc)} ${n(my - 10 * sc)} Q${n(fx)} ${n(my - 12 * sc)} ${n(fx - 26 * sc)} ${n(my - 10 * sc)} Z`, INK, { sw: 3 * sc });
  if (expr === 'happy') g += path(`M${n(fx - 26 * sc)} ${n(my - 4 * sc)} Q${n(fx)} ${n(my + 34 * sc)} ${n(fx + 26 * sc)} ${n(my - 4 * sc)} Z`, INK, { sw: 5 * sc }) + ell(fx + 3 * sc, my + 13 * sc, 11 * sc, 6 * sc, '#ef6b7f', { stroke: 'none' });
  else if (expr === 'sad') g += path(`M${n(fx - 20 * sc)} ${n(my + 12 * sc)} Q${n(fx)} ${n(my - 6 * sc)} ${n(fx + 20 * sc)} ${n(my + 12 * sc)}`, 'none', { sw: 6 * sc });
  else if (expr === 'worried' || expr === 'disgust') g += path(`M${n(fx - 20 * sc)} ${n(my + 6 * sc)} Q${n(fx - 10 * sc)} ${n(my - 3 * sc)} ${n(fx)} ${n(my + 6 * sc)} Q${n(fx + 10 * sc)} ${n(my + 15 * sc)} ${n(fx + 20 * sc)} ${n(my + 6 * sc)}`, 'none', { sw: 6 * sc });
  else if (expr === 'surprised') g += ell(fx, my + 8 * sc, 13 * sc, 17 * sc, INK, { stroke: 'none' });
  else if (expr === 'serious') g += line(fx - 18 * sc, my + 6 * sc, fx + 18 * sc, my + 6 * sc, INK, 6.5 * sc);
  else g += path(`M${n(fx - 20 * sc)} ${n(my + 2 * sc)} Q${n(fx)} ${n(my + 18 * sc)} ${n(fx + 20 * sc)} ${n(my + 2 * sc)}`, 'none', { sw: 6 * sc });
  return g;
}

function shoe(x, f) { return ell(x + f * 9, -9, 23, 11, INK, { stroke: 'none' }); }

// o: x,y,s,face,pose{R,L,tilt},expr,shirt,sit,walkPh,blink,sweat,wiggle,bloat,front,holdR(hx,hy),armsFront
function person(o) {
  const f = o.face || 1, s = o.s || 1, sit = !!o.sit, dy = sit ? 53 : 0;
  const pose = o.pose;
  const hipY = -165 + dy, shY = -298 + dy, headY = -378 + dy;
  const shirt = o.shirt || '#2f7fd8';
  let g = '';
  const arm = side => {
    const sx = (side === 'R' ? f : -f) * 30, sy = shY + 8;
    let [a1, a2] = pose[side];
    if (side === 'R' && o.wiggle) a2 += o.wiggle;
    const ex = sx + f * Math.sin(rad(a1)) * 68, ey = sy + Math.cos(rad(a1)) * 68;
    const hx = ex + f * Math.sin(rad(a2)) * 64, hy = ey + Math.cos(rad(a2)) * 64;
    let r = pl([[sx, sy], [ex, ey], [hx, hy]], INK, 7);
    const mx = sx + (ex - sx) * .6, my = sy + (ey - sy) * .6;
    r += pl([[sx, sy], [mx, my]], INK, 31) + pl([[sx, sy], [mx, my]], shirt, 21);
    if (side === 'R' && o.holdR) r += o.holdR(hx, hy);
    r += circ(hx, hy, 12.5, '#fff', { sw: 4.5 });
    return r;
  };
  const legs = () => {
    let r = '';
    if (sit) {
      for (const k of [-1, 1]) {
        const hx = k * 12, kx = hx + f * 82, ky = hipY + 6;
        r += pl([[hx, hipY], [kx, ky], [kx + f * 4, -10]], INK, 7.5) + pl([[hx, hipY], [kx, ky]], INK, 30) + pl([[hx, hipY], [kx, ky]], o.pants || '#3b4a63', 20) + shoe(kx + f * 4, f);
      }
    } else if (o.walkPh !== undefined) {
      for (const k of [0, 1]) {
        const ph = o.walkPh + k * Math.PI;
        const a = Math.sin(ph) * 24, b = a - Math.max(0, Math.cos(ph)) * 34;
        const hx = (k ? 10 : -10);
        const kx = hx + f * Math.sin(rad(a)) * 84, ky = hipY + Math.cos(rad(a)) * 84;
        const fx = kx + f * Math.sin(rad(b)) * 84, fy = ky + Math.cos(rad(b)) * 84;
        r += pl([[hx, hipY], [kx, ky], [fx, fy]], INK, 7.5) + ell(fx + f * 9, fy - 9, 23, 11, INK, { stroke: 'none' });
      }
    } else {
      for (const k of [-1, 1]) r += pl([[k * 12, hipY], [k * 24, -10]], INK, 7.5) + shoe(k * 24, f);
    }
    return r;
  };
  if (!o.armsFront) g += arm('L');
  g += legs();
  g += path(`M-40 ${shY - 6} Q0 ${shY - 16} 40 ${shY - 6} L38 ${hipY + 8} Q0 ${hipY + 14} -38 ${hipY + 8} Z`, shirt);
  g += path(`M-15 ${shY - 9} L0 ${shY + 9} L15 ${shY - 9}`, 'none', { sw: 4 });
  if (o.bloat > .02) {
    const b = o.bloat, wob = Math.sin((o.tt || 0) * 9) * 3 * b;
    g += ell(f * (14 + 18 * b), hipY - 50, 40 + 30 * b + wob, 54 + 16 * b - wob, shirt, { sw: 5 });
    g += path(`M${f * (8 + 18 * b) - 6} ${hipY - 66} q6 8 0 14 q-6 6 0 12`, 'none', { sw: 3.5, stroke: 'rgba(0,0,0,.45)' });
  }
  if (o.armsFront) g += arm('L');
  // head
  const ff = o.front ? 0 : f;
  let hd = circ(0, headY, 88, '#fff', { sw: 5.5 });
  hd += path(`M-87 ${headY - 6} Q-94 ${headY - 104} -4 ${headY - 98} Q84 ${headY - 102} 88 ${headY - 14} Q72 ${headY - 58} 20 ${headY - 64} Q-40 ${headY - 70} -87 ${headY - 6} Z`, '#232323', { sw: 4 });
  hd += faceFeat(ff, 0, headY, 1, o.expr, o.blink, o.look, true);
  if (o.sweat) hd += path(`M${f * -66} ${headY - 64} q13 18 0 28 q-13 -10 0 -28 Z`, '#5fb8f0', { sw: 3.5 }) + path(`M${f * 74} ${headY - 30} q10 14 0 22 q-10 -8 0 -22 Z`, '#5fb8f0', { sw: 3 });
  g += G(`rotate(${n(f * pose.tilt)} 0 ${shY})`, hd);
  g += arm('R');
  return G(`translate(${n(o.x)} ${n(o.y === undefined ? FLOOR : o.y)}) scale(${s})`, g);
}

function actor(a, t) {
  let x = a.x, face = a.face || 1, pose = a.pose || 'stand', prev = pose, poseAt = -9, expr = a.expr || 'neutral', sweat = !!a.sweat, walkPh;
  for (const k of a.keys || []) {
    if (t < k.at) break;
    let arrive = k.at;
    if (k.x !== undefined) {
      const d = k.dur || Math.abs(k.x - x) / 260;
      const p = clamp((t - k.at) / d);
      face = k.x > x ? 1 : -1;
      if (p < 1) { walkPh = (t - k.at) * 10.5; x = lerp(x, k.x, eio(p)); }
      else { x = k.x; if (k.face) face = k.face; }
      arrive = k.at + d;
    } else if (k.face) face = k.face;
    if (k.pose && k.pose !== pose) { prev = pose; pose = k.pose; poseAt = arrive; }
    if (k.expr) expr = k.expr;
    if (k.sweat !== undefined) sweat = k.sweat;
  }
  const kb = eout(P(t, poseAt, .25));
  const blink = ((t + (a.blinkOff || 0)) % 3.1) < .12;
  let wiggle = 0;
  if (pose === 'wave') wiggle = Math.sin(t * 13) * 16;
  return person({ ...a, x, face, pose: blendPose(prev, pose, kb), expr, sweat, walkPh, blink, wiggle, tt: t, bloat: typeof a.bloat === 'function' ? a.bloat(t) : a.bloat });
}

// ---------- props ----------
const PRODUCT_IMG = /*PRODUCT_IMG*/null; // real Kitsui Belloss Fiber box, injected by build.py from product.webp
// box with fake 3D turn. rot in degrees (-60..60)
function productBox(cx, cy, s, rot = 0, glow = 0) {
  const bw = 300, bh = 430, dep = 110;
  const c = Math.cos(rad(rot)), sn = Math.sin(rad(rot));
  const fw = bw * Math.abs(c), sw = dep * Math.abs(sn);
  const tot = fw + sw, x0 = -tot / 2;
  let g = '';
  if (glow > 0) g += op(glow, circ(0, 0, 330, 'url(#glow)', { stroke: 'none' }));
  g += ell(0, bh / 2 + 18, tot * .62, 26, 'rgba(0,0,0,.18)', { stroke: 'none' });
  if (PRODUCT_IMG) { // real packaging photo: gentle tilt, scaleX only during the intro spin
    const ih = 470, iw = ih * 631 / 821, ar = Math.abs(rot);
    const tilt = clamp(rot, -30, 30) * .2, spin = Math.max(.04, Math.abs(Math.cos(rad(Math.max(0, ar - 30)))));
    g = (glow > 0 ? op(glow, circ(0, 0, 360, 'url(#glow)', { stroke: 'none' })) : '') + ell(0, ih / 2 + 16, iw * .55 * spin, 26, 'rgba(0,0,0,.2)', { stroke: 'none' });
    g += G(`rotate(${n(tilt)}) scale(${spin.toFixed(3)} 1)`, `<image href="${PRODUCT_IMG}" x="${n(-iw / 2)}" y="${-ih / 2}" width="${n(iw)}" height="${ih}" style="filter:drop-shadow(10px 14px 0 rgba(0,0,0,.22))"/>`);
    return G(`translate(${n(cx)} ${n(cy)}) scale(${s})`, g);
  }
  const fx = sn > 0 ? x0 : x0 + sw;          // front face left x
  const sx = sn > 0 ? x0 + fw : x0;          // side face left x
  // side
  if (sw > 1) {
    const top = -bh / 2, sk = 26;
    g += path(sn > 0 ? `M${n(sx)} ${top} L${n(sx + sw)} ${top - sk * Math.abs(sn)} L${n(sx + sw)} ${bh / 2 - sk * Math.abs(sn)} L${n(sx)} ${bh / 2} Z`
      : `M${n(sx)} ${top - sk * Math.abs(sn)} L${n(sx + sw)} ${top} L${n(sx + sw)} ${bh / 2} L${n(sx)} ${bh / 2 - sk * Math.abs(sn)} Z`, '#0b7d6e', { sw: 5 });
  }
  // top lid
  const skT = 26 * Math.abs(sn);
  g += path(sn > 0 ? `M${n(fx)} ${-bh / 2} L${n(fx + fw)} ${-bh / 2} L${n(fx + fw + sw)} ${n(-bh / 2 - skT)} L${n(fx + sw)} ${n(-bh / 2 - skT)} Z`
    : `M${n(fx)} ${-bh / 2} L${n(fx + fw)} ${-bh / 2} L${n(fx + fw - sw)} ${n(-bh / 2 - skT)} L${n(fx - sw)} ${n(-bh / 2 - skT)} Z`, '#e9fbf6', { sw: 4.5 });
  // front (draw at full width, squash by |cos|)
  let fr = rect(-bw / 2, -bh / 2, bw, bh, '#f7fffc', { rx: 6, sw: 5 });
  fr += rect(-bw / 2, -bh / 2, bw, 120, '#0f9d8a', { rx: 6, sw: 5 });
  fr += txt(0, -bh / 2 + 82, 'KITSUI', { size: 62, weight: 800, fill: '#fff', anchor: 'middle', font: 'Baloo' });
  // leaf + swirl emblem
  fr += circ(0, -30, 70, '#dff7ee', { sw: 4.5 });
  fr += path('M-34 -6 Q-36 -70 30 -82 Q36 -16 -34 -6 Z', '#4fc07a', { sw: 4.5 }) + path('M-30 -10 Q0 -40 24 -74', 'none', { sw: 3.5 });
  fr += txt(0, 108, 'BELLOZ', { size: 70, weight: 800, fill: '#0b5f55', anchor: 'middle', font: 'Baloo' });
  fr += rect(-bw / 2, bh / 2 - 62, bw, 62, '#ff8a3d', { rx: 0, sw: 5 });
  fr += txt(0, bh / 2 - 20, 'PENJAGAAN DIRI', { size: 28, weight: 700, fill: '#fff', anchor: 'middle' });
  g += G(`translate(${n(fx + fw / 2)} 0) scale(${Math.max(.02, Math.abs(c)).toFixed(3)} 1)`, fr);
  // gloss sweep
  return G(`translate(${n(cx)} ${n(cy)}) scale(${s})`, g);
}

function toiletSide(x, f, y = FLOOR) { // f: direction the user faces
  let g = '';
  g += rect(-f * 108 - 38, -360, 76, 200, '#fff', { rx: 12, sw: 5 }); // tank
  g += rect(-f * 108 - 46, -372, 92, 22, '#f2f2f2', { rx: 8, sw: 5 });
  g += rect(-f * 108 + (f > 0 ? 20 : -40), -330, 20, 10, '#cfd8dc', { rx: 4, sw: 3 });
  g += path(`M${-f * 80} -150 L${f * 92} -150 Q${f * 96} -60 ${f * 30} -48 L${f * 40} 0 L${-f * 60} 0 L${-f * 52} -54 Q${-f * 84} -80 ${-f * 80} -150 Z`, '#fff', { sw: 5 });
  g += rect(Math.min(-f * 86, f * 98), -164, 184, 18, '#e8eef1', { rx: 9, sw: 5 });
  return G(`translate(${n(x)} ${n(y)})`, g);
}

function poop(cx, cy, s = 1, t = 0) {
  const wob = Math.sin(t * 6) * 1.5;
  let g = ell(0, 26, 125, 40, 'rgba(60,40,20,.18)', { stroke: 'none' });
  g += ell(0, 0, 118, 48, '#8a5a2b', { sw: 6 });
  g += ell(0, -44, 88, 40, '#97652f', { sw: 6 });
  g += ell(0, -82, 58, 32, '#a3703a', { sw: 6 });
  g += path(`M-18 -108 Q-6 ${-150 + wob} 22 -136 Q8 -128 14 -112 Z`, '#a3703a', { sw: 6 });
  g += path('M-70 -6 Q-40 10 -10 4', 'none', { sw: 4, stroke: '#c58c4f' }) + path('M-50 -52 Q-26 -40 0 -46', 'none', { sw: 4, stroke: '#c58c4f' }) + path('M-30 -90 Q-14 -80 6 -86', 'none', { sw: 4, stroke: '#c58c4f' });
  return G(`translate(${n(cx)} ${n(cy)}) scale(${s})`, g);
}
function fly(cx, cy, r, t, ph) {
  const x = cx + Math.cos(t * 4.2 + ph) * r, y = cy + Math.sin(t * 5.6 + ph * 2) * r * .55;
  const fl = Math.abs(Math.sin(t * 60 + ph)) * .6 + .4;
  return G(`translate(${n(x)} ${n(y)})`, ell(-7, -10, 9, 13 * fl, 'rgba(255,255,255,.85)', { sw: 2.5 }) + ell(7, -10, 9, 13 * fl, 'rgba(255,255,255,.85)', { sw: 2.5 }) + ell(0, 0, 10, 8, INK, { stroke: 'none' }));
}
function stink(cx, cy, t, h = 220, c = '#86c440') {
  let g = '';
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * 70, ph = t * 4 + i;
    let d = `M${x} ${cy}`;
    for (let k = 1; k <= 6; k++) d += ` Q${n(x + Math.sin(ph + k) * 26)} ${n(cy - h * (k - .5) / 6)} ${n(x + Math.sin(ph + k + .5) * 8)} ${n(cy - h * k / 6)}`;
    const a = .55 + .35 * Math.sin(t * 3 + i);
    g += `<path d="${d}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" opacity="${a.toFixed(2)}"/>`;
  }
  return g;
}
function toiletTop(cx, cy, t) {
  let g = rect(cx - 210, cy - 640, 420, 190, '#fff', { rx: 26, sw: 6 }) + rect(cx - 60, cy - 610, 120, 34, '#dfe7ea', { rx: 14, sw: 4 });
  g += ell(cx, cy, 360, 450, '#fff', { sw: 7 });
  g += ell(cx, cy + 10, 300, 385, '#eef3f5', { sw: 5 });
  g += ell(cx, cy + 40, 230, 300, '#bfe6f5', { sw: 5 });
  for (let i = 0; i < 3; i++) { const p = ((t * .6 + i / 3) % 1); g += ell(cx, cy + 120, 60 + p * 150, 20 + p * 50, 'none', { sw: 3, stroke: `rgba(255,255,255,${(1 - p).toFixed(2)})` }); }
  g += path(`M${cx - 200} ${cy - 160} Q${cx - 150} ${cy - 250} ${cx - 60} ${cy - 270}`, 'none', { sw: 10, stroke: 'rgba(255,255,255,.8)' });
  return g;
}
function bathroom(t, o = {}) {
  let g = rect(0, 0, W, H, o.wall || '#dff1f7', { stroke: 'none' });
  for (let x = 0; x <= W; x += 90) g += line(x, 0, x, FLOOR, '#c4e2ec', 3);
  for (let y = 60; y < FLOOR; y += 90) g += line(0, y, W, y, '#c4e2ec', 3);
  // mirror + towel
  g += rect(780, 560, 220, 290, '#eaf8ff', { rx: 100, sw: 6 }) + path('M820 640 L870 590', 'none', { sw: 8, stroke: '#fff' });
  g += line(70, 760, 300, 760, '#9aa7ad', 8) + rect(110, 760, 150, 230, '#ffb347', { rx: 10, sw: 5 }) + line(110, 930, 260, 930, '#ff8a3d', 10);
  g += rect(-10, FLOOR, W + 20, H - FLOOR + 10, '#c9d4d8', { sw: 6 });
  for (let i = -6; i <= 6; i++) g += line(540 + i * 120, FLOOR, 540 + i * 360, H, '#b5c2c7', 3);
  return g;
}
function sunburst(t, cx, cy, c1, c2, speed = 8) {
  let rays = '';
  for (let i = 0; i < 18; i++) { const a = rad(i * 20), b = rad(i * 20 + 10); rays += `<path d="M0 0 L${n(Math.cos(a) * 2000)} ${n(Math.sin(a) * 2000)} L${n(Math.cos(b) * 2000)} ${n(Math.sin(b) * 2000)} Z" fill="${c2}"/>`; }
  return rect(0, 0, W, H, c1, { stroke: 'none' }) + G(`translate(${cx} ${cy}) rotate(${n(t * speed)})`, rays);
}
function sparkle(x, y, s, t, ph, c = '#ffd43b') {
  const k = s * (.55 + .45 * Math.abs(Math.sin(t * 4 + ph)));
  return G(`translate(${n(x)} ${n(y)}) scale(${k.toFixed(3)})`, path('M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z', c, { sw: 4 }));
}
function crossMark(x, y, s = 1) { return G(`translate(${x} ${y}) scale(${s})`, circ(0, 0, 24, '#e5484d', { sw: 4.5 }) + line(-9, -9, 9, 9, '#fff', 6) + line(9, -9, -9, 9, '#fff', 6)); }
function checkMark(x, y, s = 1) { return G(`translate(${x} ${y}) scale(${s})`, circ(0, 0, 26, '#22b45a', { sw: 4.5 }) + pl([[-12, 1], [-3, 11], [13, -9]], '#fff', 7)); }
function puff(x, y, r, a) { return op(a, circ(x, y, r, '#d6ecb0', { sw: 4, stroke: '#9cc46a' }) + circ(x - r * .7, y + r * .3, r * .7, '#d6ecb0', { sw: 4, stroke: '#9cc46a' }) + circ(x + r * .6, y + r * .35, r * .6, '#d6ecb0', { sw: 4, stroke: '#9cc46a' })); }
function banner(x, y, w, h, fill, rot, inner) { return G(`rotate(${rot} ${x + w / 2} ${y + h / 2})`, rect(x + 10, y + 12, w, h, 'rgba(0,0,0,.25)', { rx: 22, stroke: 'none' }) + rect(x, y, w, h, fill, { rx: 22, sw: 7 }) + inner); }
function disclaimer() { return txt(540, 1790, '*Bukan untuk mendiagnosis, merawat atau menyembuhkan sebarang penyakit.', { size: 24, weight: 500, fill: 'rgba(255,255,255,.85)', anchor: 'middle', stroke: 'rgba(0,0,0,.55)', sw: 5 }); }
function clock(cx, cy, r, t) {
  const a = t * 360;
  return circ(cx, cy, r, '#fff', { sw: 7 }) + circ(cx, cy, r * .82, 'none', { sw: 3, stroke: '#ccc' }) + line(cx, cy, cx + Math.sin(rad(a)) * r * .7, cy - Math.cos(rad(a)) * r * .7, '#e5262d', 7) + line(cx, cy, cx + Math.sin(rad(a / 12 + 40)) * r * .45, cy - Math.cos(rad(a / 12 + 40)) * r * .45, INK, 9) + circ(cx, cy, 8, INK, { stroke: 'none' }) + rect(cx - 18, cy - r - 30, 36, 24, '#e5262d', { rx: 6, sw: 5 });
}

// ---------- captions (word-synced, filled in by build.py) ----------
const CAPW = /*CAPW*/[];
function captions(t) {
  // CAPW: [start, end, word, chunkId]
  let cur = -1;
  for (let i = 0; i < CAPW.length; i++) if (t >= CAPW[i][0] - .04) cur = i;
  if (cur < 0) return '';
  const cid = CAPW[cur][3];
  const words = CAPW.filter(w => w[3] === cid);
  const last = words[words.length - 1];
  const next = CAPW.find(w => w[3] === cid + 1);
  if (t > last[1] + .5 && !(next && t >= next[0] - .04)) return '';
  const first = words[0];
  let spans = '';
  words.forEach(w => { const on = t >= w[0] - .04; const hot = w === CAPW[cur]; spans += `<tspan fill="${hot ? '#ffd43b' : '#fff'}" ${on ? '' : 'opacity="0.55"'}>${w[2]} </tspan>`; });
  const len = words.reduce((s, w) => s + w[2].length + 1, 0);
  const size = len > 20 ? 72 : len > 14 ? 84 : 96;
  const sc = back(P(t, first[0] - .04, .16)) * .22 + .78;
  return G(`translate(540 1640) scale(${sc.toFixed(3)})`, `<text x="0" y="0" font-family="Baloo, sans-serif" font-size="${size}" font-weight="800" text-anchor="middle" word-spacing="10" xml:space="preserve" stroke="${INK}" stroke-width="17" paint-order="stroke" stroke-linejoin="round">${spans}</text>`);
}

// ---------- scenes ----------
const SFX = [];
const sfx = (t, type) => SFX.push({ t, type });

function headline1(t) {
  const sh = shake(t, .05, .5, 9);
  return G(`translate(${n(sh)} 0)`, slamAt(t, .05, 540, 300, banner(55, 160, 970, 290, '#e5262d', -3,
    txt(540, 282, 'NAJIS KAU', { size: 118, weight: 800, fill: '#fff', anchor: 'middle', font: 'Baloo', stroke: INK, sw: 12 }) +
    txt(540, 405, 'NORMAL KE TAK?!', { size: 104, weight: 800, fill: '#ffd43b', anchor: 'middle', font: 'Baloo', stroke: INK, sw: 12 }))));
}

function scene1(t) { // 0–5 hook
  sfx(0, 'boom'); sfx(.05, 'slam'); sfx(.4, 'buzz'); sfx(2.35, 'scratch'); sfx(2.45, 'whoosh'); sfx(3.55, 'boing');
  let g;
  if (t < 2.35) {
    const z = lerp(1, 1.32, eout(P(t, 0, .7))) + .06 * P(t, .7, 1.6);
    const sh = shake(t, 0, .45, 14);
    let world = rect(0, 0, W, H, '#cfe9f2', { stroke: 'none' });
    for (let x = 0; x <= W; x += 120) world += line(x, 0, x, H, '#b5dbe7', 3);
    for (let y = 0; y <= H; y += 120) world += line(0, y, W, y, '#b5dbe7', 3);
    world += toiletTop(540, 1060, t) + poop(540, 1210, 1.05, t);
    world += stink(540, 1080, t, 260);
    world += fly(540, 960, 150, t, 0) + fly(560, 1000, 110, t, 2.1);
    g = G(`translate(${n(sh)} ${n(sh * .6)}) translate(540 1150) scale(${z.toFixed(4)}) translate(-540 -1150)`, world);
    // vignette flash
    g += op(1 - P(t, 0, .25), rect(0, 0, W, H, '#fff', { stroke: 'none' }));
    if (t > .2) g += popAt(t, .2, 860, 640, G('rotate(12 860 640)', txt(860, 680, '!?', { size: 170, weight: 800, fill: '#e5262d', anchor: 'middle', font: 'Baloo', stroke: INK, sw: 10 })), .25);
  } else {
    const lt = t - 2.35;
    g = bathroom(t) + toiletSide(700, -1) + poop(700, FLOOR - 172, .28, t);
    g += stink(700, FLOOR - 190, t, 230);
    g += fly(700, FLOOR - 330, 90, t, 1) + fly(720, FLOOR - 300, 70, t, 3.3);
    g += actor({ x: 380, s: 1.35, face: 1, expr: 'disgust', pose: 'nose', blinkOff: .4, keys: [{ at: 3.5, pose: 'surprised', expr: 'surprised', sweat: true }] }, t);
    if (t > 3.55) for (const [qx, qy, r] of [[180, 820, -14], [600, 760, 12]]) g += popAt(t, 3.55, qx, qy, txt(qx, qy, '?', { size: 140, weight: 800, fill: '#ffd43b', anchor: 'middle', font: 'Baloo', stroke: INK, sw: 10, extra: `transform="rotate(${r} ${qx} ${qy})"` }));
    g += op(1 - P(lt, 0, .12), rect(0, 0, W, H, '#fff', { stroke: 'none' }));
  }
  g += headline1(t);
  return g;
}

function scene2(t) { // 5–11 worried
  const T0 = 5;
  sfx(T0, 'whoosh'); sfx(T0 + .55, 'inflate'); sfx(T0 + .75, 'pop'); sfx(T0 + 1.25, 'fart'); sfx(T0 + 1.3, 'pop'); sfx(T0 + 2.35, 'pop'); sfx(T0 + 2.4, 'groan'); sfx(T0 + 3.75, 'alarm');
  let g = bathroom(t + T0);
  g += toiletSide(700, -1);
  // gas puffs
  for (let i = 0; i < 3; i++) { const st = 1.25 + i * .12, p = P(t, st, 1.2); if (t > st && p < 1) g += puff(800 + i * 40 + p * 120, FLOOR - 140 - p * 120 - i * 30, 30 + p * 50, 1 - p); }
  if (t > 1.25 && t < 2.6) g += popAt(t, 1.25, 900, 1060, G('rotate(10 900 1060)', txt(900, 1080, 'PUUT!', { size: 92, weight: 800, fill: '#9cd13f', anchor: 'middle', font: 'Baloo', stroke: INK, sw: 10 })), .2);
  g += actor({
    x: 700, s: 1.5, sit: true, face: -1, expr: 'worried', pose: 'sit_belly', armsFront: true, blinkOff: .9,
    bloat: tt => eout(P(tt, .55, .9)) * (1 - .3 * P(tt, 3.6, .5)),
    keys: [{ at: 1.25, expr: 'surprised', sweat: true }, { at: 1.7, expr: 'worried' }, { at: 2.35, pose: 'sit_sad', expr: 'sad' }, { at: 3.7, pose: 'sit_point', expr: 'serious' }]
  }, t);
  // discomfort swirls around belly
  if (t > 2.35 && t < 3.7) for (let i = 0; i < 3; i++) { const a = t * 5 + i * 2.1; g += op(.8, path(`M${n(560 + Math.cos(a) * 120)} ${n(1170 + Math.sin(a) * 60)} q12 -12 24 0 q12 12 24 0`, 'none', { sw: 6, stroke: '#e5484d' })); }
  if (t < 3.7) {
    const items = [[.6, 'Perut kembung'], [1.25, 'Berangin'], [2.35, 'Rasa tak selesa']];
    let inner = rect(64, 250, 260, 56, '#ffe1e1', { rx: 16, sw: 0 }) + txt(194, 291, 'SELALU RASA?', { size: 34, weight: 700, fill: '#e5484d', anchor: 'middle' });
    items.forEach(([at, s], i) => { const y = 375 + i * 76; inner += popAt(t, at, 100, y - 12, crossMark(100, y - 12, .95) + txt(142, y, s, { size: 46, weight: 600 })); });
    g += op(1 - P(t, 3.5, .2), popAt(t, .05, 300, 420, card(40, 228, 560, 400, inner), .3));
  } else {
    const sh = shake(t, 3.7, .5, 8);
    g += G(`translate(${n(sh)} 0)`, slamAt(t, 3.7, 540, 330, banner(60, 190, 960, 270, '#ffcf3a', 2,
      txt(540, 300, 'JANGAN ABAIKAN!', { size: 104, weight: 800, fill: '#e5262d', anchor: 'middle', font: 'Baloo', stroke: INK, sw: 10 }) +
      txt(540, 400, 'Penjagaan penghadaman', { size: 58, weight: 700, fill: INK, anchor: 'middle' }))));
    g += popAt(t, 4.0, 300, 760, path('M300 670 L380 810 L220 810 Z', '#ffcf3a', { sw: 7 }) + txt(300, 798, '!', { size: 110, weight: 800, anchor: 'middle', font: 'Baloo' }));
  }
  return g;
}

function scene3(t) { // 11–19 product reveal
  const T0 = 11;
  sfx(T0 - .35, 'riser'); sfx(T0, 'impact'); sfx(T0 + .05, 'shine'); sfx(T0 + 1.0, 'pop'); sfx(T0 + 2.6, 'whoosh'); for (let i = 0; i < 7; i++) sfx(T0 + 3.3 + i * .28, 'tick2'); sfx(T0 + 5.4, 'ding');
  let g = sunburst(t, 540, 900, '#d8fff3', '#bff5e4', 10);
  g += rect(-10, FLOOR, W + 20, H - FLOOR + 10, '#9fe3cf', { sw: 6 });
  // podium
  const mv = eio(P(t, 2.6, .7));
  const px = lerp(540, 330, mv), py = lerp(980, 1040, mv), ps = lerp(1.45, 1.1, mv);
  const rise = back(P(t, 0, .7));
  const rot = Math.sin(t * 1.3) * 28 + (1 - eout(P(t, 0, 1.2))) * 200;
  g += G(`translate(0 ${n((1 - rise) * 600)})`, productBox(px, py, ps, rot, .9));
  for (const [sx, sy, ph] of [[180, 760, 0], [900, 700, 1.1], [860, 1160, 2.2], [200, 1180, 3.1]]) if (t > .3) g += sparkle(sx * (1 - mv * .15), sy, 1.1, t, ph);
  // title
  g += popAt(t, .1, 540, 250, txt(540, 268, 'JOM KENALI', { size: 72, weight: 800, fill: '#fff', anchor: 'middle', font: 'Baloo', stroke: INK, sw: 12 }));
  g += slamAt(t, 1.0, 540, 380, txt(540, 420, 'KITSUI BELLOSS', { size: 128, weight: 800, fill: '#0f9d8a', anchor: 'middle', font: 'Baloo', stroke: '#fff', sw: 16, extra: 'style="filter:drop-shadow(6px 8px 0 rgba(0,0,0,.25))"' }));
  // routine strip
  if (t > 2.6) {
    const days = ['I', 'S', 'R', 'K', 'J', 'S', 'A'];
    let s = rect(70, 0, 940, 150, '#fff', { rx: 30, sw: 5 }) + txt(540, -22, 'RUTIN PENJAGAAN DIRI', { size: 46, weight: 800, anchor: 'middle', font: 'Baloo', fill: '#0b5f55', stroke: '#fff', sw: 10 });
    days.forEach((d, i) => {
      const cx = 150 + i * 130;
      s += circ(cx, 75, 46, '#eefaf6', { sw: 4 }) + txt(cx, 92, d, { size: 44, weight: 700, anchor: 'middle' });
      s += popAt(t, 3.3 + i * .28, cx + 26, 40, checkMark(cx + 26, 40, .8), .25);
    });
    g += popAt(t, 2.6, 540, 560, G('translate(0 510)', s));
  }
  g += actor({ x: 1250, s: 1.12, face: -1, expr: 'happy', blinkOff: .3, keys: [{ at: 2.6, x: 800, dur: 1.0, face: -1 }, { at: 3.7, pose: 'explain' }, { at: 5.4, pose: 'thumb' }] }, t);
  g += op(1 - P(t, 0, .25), rect(0, 0, W, H, '#fff', { stroke: 'none' }));
  g += disclaimer();
  return g;
}

function scene4(t) { // 19–25 urgency
  const T0 = 19;
  sfx(T0, 'whoosh'); sfx(T0 + .1, 'slam'); for (let i = 0; i < 9; i++) sfx(T0 + .6 + i * .5, 'tick'); sfx(T0 + 2.0, 'thud'); sfx(T0 + 3.3, 'pop');
  let g = sunburst(t, 540, 1000, '#ff9f43', '#ffb766', 14);
  // speed lines
  for (let i = 0; i < 26; i++) { const a = rad(i * 13.8 + 4), r0 = 620 + ((t * 900 + i * 97) % 500); g += line(540 + Math.cos(a) * r0, 1000 + Math.sin(a) * r0, 540 + Math.cos(a) * (r0 + 180), 1000 + Math.sin(a) * (r0 + 180), 'rgba(255,255,255,.55)', 8); }
  const z = 1 + .12 * eio(P(t, 0, 6)) + .05 * (1 - eout(P(t, 2.0, .3))) * (t > 2 ? 1 : 0);
  let world = rect(-200, 1450, W + 400, 700, '#e8742a', { sw: 6 });
  world += actor({
    x: 330, y: 1450, s: 1.85, face: 1, front: true, expr: 'serious', pose: 'hold_up', blinkOff: 1.3, shirt: '#2f7fd8',
    holdR: (hx, hy) => productBox(hx + 50, hy - 60, .44, Math.sin(t * 1.5) * 14),
    keys: [{ at: 2.0, pose: 'hold_talk' }, { at: 3.3, expr: 'happy' }]
  }, t);
  g += G(`translate(540 1150) scale(${z.toFixed(4)}) translate(-540 -1150)`, world);
  const sh = shake(t, .1, .45, 10);
  g += G(`translate(${n(sh)} 0)`, slamAt(t, .1, 540, 300, banner(70, 170, 940, 260, '#e5262d', -2,
    txt(540, 290, 'JANGAN TUNGGU', { size: 112, weight: 800, fill: '#fff', anchor: 'middle', font: 'Baloo', stroke: INK, sw: 12 }) +
    txt(540, 390, 'sampai rasa tak selesa!', { size: 58, weight: 700, fill: '#ffd43b', anchor: 'middle', stroke: INK, sw: 8 }))));
  g += popAt(t, .5, 920, 590, clock(920, 590, 82, t));
  if (t > 2.0) g += popAt(t, 2.0, 870, 1040, G('rotate(6 870 1040)', card(705, 965, 330, 160, txt(870, 1033, 'Ambil berat', { size: 46, weight: 700, anchor: 'middle' }) + txt(870, 1097, 'DIRI SENDIRI', { size: 50, weight: 800, anchor: 'middle', font: 'Baloo', fill: '#e5262d' }), { fill: '#fff7d6' })));
  if (t > 3.3) g += popAt(t, 3.3, 980, 930, G(`translate(980 930) scale(${(1 + .08 * Math.sin(t * 10)).toFixed(3)}) translate(-980 -930)`, path('M980 975 C900 915 930 855 980 890 C1030 855 1060 915 980 975 Z', '#ff4d6d', { sw: 6 })));
  g += disclaimer();
  return g;
}

function scene5(t) { // 25–30 CTA
  const T0 = 25;
  sfx(T0, 'impact'); sfx(T0 + .05, 'shine'); sfx(T0 + 1.5, 'pop'); sfx(T0 + 3.2, 'slam'); sfx(T0 + 3.3, 'chime');
  let g = rect(0, 0, W, H, '#0f1b33', { stroke: 'none' });
  // spotlight
  g += `<path d="M420 -20 L660 -20 L940 1320 L140 1320 Z" fill="url(#spot)"/>`;
  g += ell(540, 1300, 400, 70, 'rgba(255,240,180,.25)', { stroke: 'none' });
  g += ell(540, 1300, 300, 50, '#1d2f52', { sw: 5, stroke: '#3a5385' });
  for (let i = 0; i < 12; i++) { const a = t * .6 + i * .52; g += sparkle(540 + Math.cos(a) * (380 + (i % 3) * 40), 950 + Math.sin(a * 1.3) * 380, .7 + (i % 3) * .2, t, i, i % 2 ? '#ffd43b' : '#fff'); }
  const rise = back(P(t, 0, .6));
  g += G(`translate(0 ${n((1 - rise) * 500)})`, productBox(540, 1010, 1.35, Math.sin(t * 1.1) * 32 + (1 - eout(P(t, 0, 1))) * -180, 1));
  g += popAt(t, .15, 540, 230, txt(540, 240, 'NAK TAHU LEBIH LANJUT?', { size: 60, weight: 800, fill: '#fff', anchor: 'middle', font: 'Baloo', stroke: INK, sw: 10 }));
  g += slamAt(t, .25, 540, 380, txt(540, 420, 'KITSUI BELLOSS', { size: 132, weight: 800, fill: '#ffd43b', anchor: 'middle', font: 'Baloo', stroke: INK, sw: 14 }));
  if (t > 3.2) g += slamAt(t, 3.2, 860, 560, G('rotate(-10 860 560)', rect(690, 500, 330, 110, '#e5262d', { rx: 18, sw: 7 }) + txt(855, 580, 'HARI INI!', { size: 70, weight: 800, fill: '#fff', anchor: 'middle', font: 'Baloo' })));
  // CTA button
  const bob = Math.sin(t * 7) * 6, pul = 1 + .04 * Math.sin(t * 9);
  g += popAt(t, 1.5, 540, 1440, G(`translate(540 ${n(1440 + bob)}) scale(${pul.toFixed(3)}) translate(-540 -1440)`,
    rect(150, 1368, 780, 150, 'rgba(0,0,0,.35)', { rx: 75, stroke: 'none', extra: 'transform="translate(8 12)"' }) + rect(150, 1368, 780, 150, '#22c55e', { rx: 75, sw: 7 }) +
    txt(540, 1468, 'KLIK LINK SEKARANG', { size: 70, weight: 800, anchor: 'middle', fill: '#fff', font: 'Baloo', stroke: INK, sw: 10 })));
  if (t > 1.8) for (const ax of [95, 985]) { const yy = 1440 - Math.abs(Math.sin(t * 5)) * 34; g += popAt(t, 1.8, ax, yy, path(`M${ax} ${n(yy + 50)} L${ax + 34} ${n(yy + 8)} L${ax + 13} ${n(yy + 8)} L${ax + 13} ${n(yy - 40)} L${ax - 13} ${n(yy - 40)} L${ax - 13} ${n(yy + 8)} L${ax - 34} ${n(yy + 8)} Z`, '#ffd43b', { sw: 5 })); }
  g += op(1 - P(t, 0, .22), rect(0, 0, W, H, '#fff', { stroke: 'none' }));
  g += disclaimer();
  return g;
}

const SCENES = [[0, 5, scene1], [5, 11, scene2], [11, 19, scene3], [19, 25, scene4], [25, 30.01, scene5]];

function frame(t) {
  SFX.length = 0;
  let body = '';
  for (const [a, b, fn] of SCENES) {
    if (t >= a && t < b) {
      const lt = t - a;
      const s = 1 + .06 * (1 - eout(P(lt, 0, .3)));
      body = G(`translate(540 960) scale(${s.toFixed(4)}) translate(-540 -960)`, fn(lt));
    }
  }
  const defs = `<defs><radialGradient id="glow"><stop offset="0" stop-color="#fff8c2" stop-opacity=".95"/><stop offset=".6" stop-color="#fff3a0" stop-opacity=".35"/><stop offset="1" stop-color="#fff3a0" stop-opacity="0"/></radialGradient>
  <linearGradient id="spot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c8" stop-opacity=".05"/></linearGradient></defs>`;
  return defs + body + captions(t);
}
function collectSfx() {
  const all = [];
  for (const [a, b, fn] of SCENES) { SFX.length = 0; fn(0); all.push(...SFX.map(e => ({ ...e }))); }
  return all.sort((a, b) => a.t - b.t);
}

const svg = document.getElementById('s');
window.renderAt = t => { svg.innerHTML = frame(Math.min(t, DUR - 0.001)); };
window.getSfx = collectSfx;
if (!/record/.test(location.search)) {
  const wrap = document.getElementById('wrap');
  const fit = () => { const k = Math.min(innerWidth / W, (innerHeight - 10) / H); wrap.style.transform = `translate(${(innerWidth - W * k) / 2}px, ${(innerHeight - H * k) / 2}px) scale(${k})`; };
  addEventListener('resize', fit); fit();
  let t0 = performance.now();
  document.body.addEventListener('click', () => { t0 = performance.now(); });
  const loop = now => { const t = ((now - t0) / 1000) % DUR; renderAt(t); requestAnimationFrame(loop); };
  document.fonts.ready.then(() => requestAnimationFrame(loop));
} else { document.getElementById('wrap').style.transform = 'none'; renderAt(0); }
