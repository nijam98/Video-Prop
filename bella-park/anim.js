// Bella Park – stickman TikTok ad (9:16). 1080x1920, deterministic renderAt(t).
// Same drawing kit as the Kitsui Belloz stickman ad. Timing comes from vo/fit.json (injected).
const W = 1080, H = 1920, FPS = 30, FLOOR = 1380;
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


// ---------- timing (from vo/fit.json) ----------
const FIT = /*FIT*/null;
const DUR = FIT.dur, LN = FIT.lines, SC = FIT.scenes;
let TG = 0; // global time of the frame being drawn
// talk amount 0..1 for a speaker at global time TG (mouth flaps on each word)
function talk(who) {
  for (const l of LN) {
    if (l.who !== who || TG < l.start - .05 || TG > l.end + .05) continue;
    for (const [st, du] of l.words) if (TG >= st && TG <= st + du + .04) return Math.abs(Math.sin((TG - st) / Math.max(.12, du) * Math.PI * 1.6)) * .85 + .15;
  }
  return 0;
}
// local start of line i (1-based) relative to scene start s0, and of a word inside it
const LS = (i, s0) => LN[i - 1].start - s0;
const LE = (i, s0) => LN[i - 1].end - s0;
function WS(i, word, s0) {
  const w = LN[i - 1].words.find(x => x[2].toLowerCase().replace(/[^a-z]/g, '').startsWith(word));
  return (w ? w[0] : LN[i - 1].start) - s0;
}

// ---------- character ----------
const POSES = {
  stand: { R: [10, 4], L: [-10, -4], tilt: 0 },
  explain: { R: [50, 125], L: [-10, -4], tilt: 0 },
  point_up: { R: [118, 150], L: [-10, -4], tilt: -5 },
  wave: { R: [112, 165], L: [-10, -4], tilt: 0 },
  surprised: { R: [125, 150], L: [-125, -150], tilt: -6 },
  nose: { R: [118, 212], L: [-10, -4], tilt: 12 },
  sit: { R: [40, 85], L: [36, 80], tilt: 0 },
  sit_chin: { R: [40, 85], L: [30, 165], tilt: 8 },
  sit_sad: { R: [14, 64], L: [16, 84], tilt: 22 },
  sit_nose: { R: [118, 212], L: [36, 80], tilt: 10 },
  hold_out: { R: [78, 98], L: [60, 104], tilt: 0 },
  hold_up: { R: [62, 150], L: [-10, -4], tilt: 0 },
  clasp: { R: [40, 150], L: [44, 156], tilt: -6 },
  spray: { R: [140, 215], L: [-10, -4], tilt: -8 },
  hips: { R: [35, -45], L: [-35, 45], tilt: 0 },
  flex: { R: [95, 185], L: [-95, -185], tilt: 0 },
  arm_in: { R: [35, 70], L: [-10, -4], tilt: -6 },
  plead: { R: [70, 120], L: [70, 118], tilt: 8 },
  shrug: { R: [60, 150], L: [-60, -150], tilt: 6 },
  cry: { R: [128, 205], L: [128, 200], tilt: 14 },
};
function blendPose(a, b, k) {
  const A = POSES[a], B = POSES[b];
  const mix = (x, y) => [lerp(x[0], y[0], k), lerp(x[1], y[1], k)];
  return { R: mix(A.R, B.R), L: mix(A.L, B.L), tilt: lerp(A.tilt, B.tilt, k) };
}

// expr: neutral happy worried sad surprised serious disgust smug love dizzy
function faceFeat(o, f, cx, cy, sc) {
  const { expr, blink, look = 0, stache, girl, tk = 0, glasses } = o;
  let g = '';
  const fx = cx + f * 14 * sc;
  const eyes = [fx - 31 * sc, fx + 31 * sc];
  const ey = cy - 10 * sc;
  if (o.blush || girl) for (const ex of eyes) g += ell(ex + (ex < fx ? -6 : 6) * sc, ey + 30 * sc, 15 * sc, 8 * sc, 'rgba(255,110,150,.45)', { stroke: 'none' });
  for (const ex of eyes) {
    const sd = ex < fx ? -1 : 1;
    let b1, b2, mid;
    if (expr === 'worried' || expr === 'sad' || expr === 'disgust') { b1 = [ex + sd * 16 * sc, ey - 30 * sc]; b2 = [ex - sd * 15 * sc, ey - 44 * sc]; mid = 0; }
    else if (expr === 'surprised') { b1 = [ex + sd * 17 * sc, ey - 46 * sc]; b2 = [ex - sd * 15 * sc, ey - 50 * sc]; mid = -6; }
    else if (expr === 'serious' || expr === 'smug') { b1 = [ex + sd * 17 * sc, ey - 42 * sc]; b2 = [ex - sd * 13 * sc, ey - 28 * sc]; mid = 0; }
    else if (expr === 'happy' || expr === 'love') { b1 = [ex + sd * 16 * sc, ey - 36 * sc]; b2 = [ex - sd * 15 * sc, ey - 40 * sc]; mid = -8; }
    else { b1 = [ex + sd * 16 * sc, ey - 32 * sc]; b2 = [ex - sd * 15 * sc, ey - 38 * sc]; mid = -5; }
    if (!glasses) g += path(`M${n(b1[0])} ${n(b1[1])} Q${n((b1[0] + b2[0]) / 2)} ${n((b1[1] + b2[1]) / 2 + mid * sc)} ${n(b2[0])} ${n(b2[1])}`, 'none', { sw: (girl ? 5 : 8) * sc });
    if (glasses) continue;
    if (expr === 'love') g += G(`translate(${n(ex)} ${n(ey)}) scale(${(sc * (1 + .12 * Math.sin(TG * 12))).toFixed(3)})`, heartPath(0, 2, .5, '#ff3d7f'));
    else if (expr === 'dizzy') g += path(`M${n(ex - 12 * sc)} ${n(ey)} a${n(12 * sc)} ${n(12 * sc)} 0 1 1 ${n(12 * sc)} ${n(12 * sc)} a${n(7 * sc)} ${n(7 * sc)} 0 1 1 ${n(-6 * sc)} ${n(-8 * sc)}`, 'none', { sw: 4 * sc, extra: `transform="rotate(${n(TG * 400)} ${n(ex)} ${n(ey)})"` });
    else if (blink && expr !== 'surprised') g += line(ex - 10 * sc, ey, ex + 10 * sc, ey, INK, 5 * sc);
    else if (expr === 'surprised') g += circ(ex, ey, 17 * sc, '#fff', { sw: 4.5 * sc }) + circ(ex + f * 2 * sc, ey + look * sc, 7 * sc, INK, { stroke: 'none' });
    else if (expr === 'happy' || expr === 'smug') g += path(`M${n(ex - 11 * sc)} ${n(ey + 3 * sc)} Q${n(ex)} ${n(ey - 15 * sc)} ${n(ex + 11 * sc)} ${n(ey + 3 * sc)}`, 'none', { sw: 6 * sc });
    else if (expr === 'disgust') g += pl([[ex - sd * 12 * sc, ey - 8 * sc], [ex + sd * 8 * sc, ey], [ex - sd * 12 * sc, ey + 8 * sc]], INK, 5.5 * sc);
    else g += ell(ex + f * 2 * sc, ey + look * sc, 8.5 * sc, 13 * sc, INK, { stroke: 'none' });
    if (girl && !(blink && expr !== 'surprised') && expr !== 'love') { // lashes
      const ox = ex + sd * 9 * sc, oy = ey - 10 * sc;
      g += line(ox, oy, ox + sd * 10 * sc, oy - 9 * sc, INK, 3.5 * sc) + line(ox - sd * 5 * sc, oy - 4 * sc, ox + sd * 2 * sc, oy - 15 * sc, INK, 3.5 * sc);
    }
  }
  if (glasses) {
    g += path(`M${n(fx - 64 * sc)} ${n(ey - 16 * sc)} L${n(fx - 4 * sc)} ${n(ey - 16 * sc)} Q${n(fx - 8 * sc)} ${n(ey + 20 * sc)} ${n(fx - 34 * sc)} ${n(ey + 18 * sc)} Q${n(fx - 62 * sc)} ${n(ey + 16 * sc)} ${n(fx - 64 * sc)} ${n(ey - 16 * sc)} Z`, INK, { sw: 3 * sc });
    g += path(`M${n(fx + 64 * sc)} ${n(ey - 16 * sc)} L${n(fx + 4 * sc)} ${n(ey - 16 * sc)} Q${n(fx + 8 * sc)} ${n(ey + 20 * sc)} ${n(fx + 34 * sc)} ${n(ey + 18 * sc)} Q${n(fx + 62 * sc)} ${n(ey + 16 * sc)} ${n(fx + 64 * sc)} ${n(ey - 16 * sc)} Z`, INK, { sw: 3 * sc });
    g += line(fx - 8 * sc, ey - 12 * sc, fx + 8 * sc, ey - 12 * sc, INK, 5 * sc) + line(fx - 52 * sc, ey - 8 * sc, fx - 40 * sc, ey + 4 * sc, 'rgba(255,255,255,.6)', 4 * sc);
  }
  if (o.tears) for (const ex of eyes) {
    const ph = (TG * 1.6 + (ex < fx ? 0 : .5)) % 1;
    g += path(`M${n(ex)} ${n(ey + 12 * sc)} Q${n(ex + (ex < fx ? -8 : 8) * sc)} ${n(ey + 60 * sc)} ${n(ex + (ex < fx ? -4 : 4) * sc)} ${n(ey + 110 * sc)}`, 'none', { sw: 9 * sc, stroke: '#5fb8f0' });
    g += ell(ex + (ex < fx ? -4 : 4) * sc, ey + (110 + ph * 160) * sc, 7 * sc, 10 * sc, '#5fb8f0', { sw: 2.5 * sc, extra: `opacity="${(1 - ph).toFixed(2)}"` });
  }
  const my = cy + 36 * sc;
  if (stache) g += path(`M${n(fx - 26 * sc)} ${n(my - 10 * sc)} Q${n(fx - 12 * sc)} ${n(my - 24 * sc)} ${n(fx)} ${n(my - 15 * sc)} Q${n(fx + 12 * sc)} ${n(my - 24 * sc)} ${n(fx + 26 * sc)} ${n(my - 10 * sc)} Q${n(fx)} ${n(my - 12 * sc)} ${n(fx - 26 * sc)} ${n(my - 10 * sc)} Z`, INK, { sw: 3 * sc });
  const lip = girl ? '#e0325f' : INK;
  if (tk > .05 && expr !== 'surprised') { // talking mouth
    const h = (6 + 20 * tk) * sc, w = (expr === 'happy' || expr === 'love' ? 24 : 18) * sc;
    g += ell(fx, my + 6 * sc, w, h, '#7a1f33', { sw: 5 * sc, stroke: lip }) + (h > 12 * sc ? ell(fx + 2 * sc, my + 6 * sc + h * .45, w * .55, h * .35, '#ef6b7f', { stroke: 'none' }) : '');
  }
  else if (expr === 'happy' || expr === 'love') g += path(`M${n(fx - 26 * sc)} ${n(my - 4 * sc)} Q${n(fx)} ${n(my + 34 * sc)} ${n(fx + 26 * sc)} ${n(my - 4 * sc)} Z`, '#7a1f33', { sw: 5 * sc, stroke: lip }) + ell(fx + 3 * sc, my + 13 * sc, 11 * sc, 6 * sc, '#ef6b7f', { stroke: 'none' });
  else if (expr === 'smug') g += path(`M${n(fx - 22 * sc)} ${n(my + 6 * sc)} Q${n(fx + 4 * sc)} ${n(my + 16 * sc)} ${n(fx + 24 * sc)} ${n(my - 6 * sc)}`, 'none', { sw: 6 * sc, stroke: lip });
  else if (expr === 'sad') g += path(`M${n(fx - 20 * sc)} ${n(my + 12 * sc)} Q${n(fx)} ${n(my - 6 * sc)} ${n(fx + 20 * sc)} ${n(my + 12 * sc)}`, 'none', { sw: 6 * sc, stroke: lip });
  else if (expr === 'worried' || expr === 'disgust' || expr === 'dizzy') g += path(`M${n(fx - 20 * sc)} ${n(my + 6 * sc)} Q${n(fx - 10 * sc)} ${n(my - 3 * sc)} ${n(fx)} ${n(my + 6 * sc)} Q${n(fx + 10 * sc)} ${n(my + 15 * sc)} ${n(fx + 20 * sc)} ${n(my + 6 * sc)}`, 'none', { sw: 6 * sc, stroke: lip });
  else if (expr === 'surprised') g += ell(fx, my + 8 * sc, 13 * sc, 17 * sc, '#7a1f33', { sw: 4 * sc, stroke: lip });
  else if (expr === 'serious') g += line(fx - 18 * sc, my + 6 * sc, fx + 18 * sc, my + 6 * sc, lip, 6.5 * sc);
  else g += path(`M${n(fx - 20 * sc)} ${n(my + 2 * sc)} Q${n(fx)} ${n(my + 18 * sc)} ${n(fx + 20 * sc)} ${n(my + 2 * sc)}`, 'none', { sw: 6 * sc, stroke: lip });
  return g;
}

function shoe(x, f, c = INK, y = -9) { return ell(x + f * 9, y, 23, 11, c, { stroke: 'none' }); }

// o: x,y,s,face,pose,expr,shirt,sit,walkPh,blink,sweat,front,holdR(hx,hy),holdL,girl,buff,skin,tears,tk
function person(o) {
  const f = o.face || 1, s = o.s || 1, sit = !!o.sit, dy = sit ? 53 : 0;
  const pose = o.pose, girl = !!o.girl, buff = !!o.buff;
  const hipY = -165 + dy, shY = -298 + dy, headY = -378 + dy;
  const shirt = o.shirt || '#2f7fd8', skin = o.skin || '#fff';
  const shX = buff ? 62 : 30;
  let g = '';
  const arm = side => {
    const sx = (side === 'R' ? f : -f) * shX, sy = shY + (buff ? 4 : 8);
    let [a1, a2] = pose[side];
    if (side === 'R' && o.wiggle) a2 += o.wiggle;
    const L1 = buff ? 74 : 68, L2 = buff ? 66 : 64;
    const ex = sx + f * Math.sin(rad(a1)) * L1, ey = sy + Math.cos(rad(a1)) * L1;
    const hx = ex + f * Math.sin(rad(a2)) * L2, hy = ey + Math.cos(rad(a2)) * L2;
    let r = '';
    if (buff) {
      r += pl([[sx, sy], [ex, ey], [hx, hy]], INK, 30) + pl([[sx, sy], [ex, ey], [hx, hy]], skin, 20);
      const bx = sx + (ex - sx) * .5, by = sy + (ey - sy) * .5, ang = Math.atan2(ey - sy, ex - sx) * 180 / Math.PI;
      const pump = o.pump ? 1 + .18 * o.pump : 1;
      r += ell(bx, by, 36 * pump, 25 * pump, skin, { sw: 5, extra: `transform="rotate(${n(ang)} ${n(bx)} ${n(by)})"` });
    } else {
      r += pl([[sx, sy], [ex, ey], [hx, hy]], INK, 7);
      const mx = sx + (ex - sx) * (girl ? .32 : .6), my = sy + (ey - sy) * (girl ? .32 : .6);
      r += pl([[sx, sy], [mx, my]], INK, girl ? 36 : 31) + pl([[sx, sy], [mx, my]], shirt, girl ? 26 : 21);
    }
    if (side === 'R' && o.holdR) r += o.holdR(hx, hy);
    if (side === 'L' && o.holdL) r += o.holdL(hx, hy);
    r += circ(hx, hy, buff ? 15 : 12.5, skin, { sw: 4.5 });
    return r;
  };
  const legC = girl ? INK : INK, pants = o.pants || (girl ? '#fff' : '#3b4a63');
  const legs = () => {
    let r = '';
    const lw = girl ? 6.5 : 7.5, shoeC = girl ? (o.shoe || '#e0325f') : INK;
    if (sit) {
      for (const k of [-1, 1]) {
        const hx = k * 12, kx = hx + f * 82, ky = hipY + 6;
        r += pl([[hx, hipY], [kx, ky], [kx + f * 4, -10]], legC, lw);
        if (girl) r += pl([[hx, hipY], [kx - f * 10, ky]], INK, 32) + pl([[hx, hipY], [kx - f * 10, ky]], shirt, 22);
        else r += pl([[hx, hipY], [kx, ky]], INK, 30) + pl([[hx, hipY], [kx, ky]], pants, 20);
        r += shoe(kx + f * 4, f, shoeC);
      }
    } else if (o.walkPh !== undefined) {
      for (const k of [0, 1]) {
        const ph = o.walkPh + k * Math.PI;
        const a = Math.sin(ph) * 24, b = a - Math.max(0, Math.cos(ph)) * 34;
        const hx = (k ? 10 : -10);
        const kx = hx + f * Math.sin(rad(a)) * 84, ky = hipY + Math.cos(rad(a)) * 84;
        const fx = kx + f * Math.sin(rad(b)) * 84, fy = ky + Math.cos(rad(b)) * 84;
        r += pl([[hx, hipY], [kx, ky], [fx, fy]], legC, lw) + ell(fx + f * 9, fy - 9, 23, 11, shoeC, { stroke: 'none' });
      }
    } else {
      const sp = buff ? 34 : 24;
      for (const k of [-1, 1]) r += pl([[k * 12, hipY], [k * sp, -10]], legC, lw) + (buff ? pl([[k * 12, hipY], [k * (sp - 4), hipY + 70]], INK, 34) + pl([[k * 12, hipY], [k * (sp - 4), hipY + 70]], pants, 24) : '') + shoe(k * sp, f, shoeC);
    }
    return r;
  };
  // long hair behind the head
  const ff = o.front ? 0 : f;
  if (girl) {
    const hx = -ff * 14;
    g += G(`rotate(${n(f * pose.tilt)} 0 ${shY})`, path(`M${hx - 96} ${headY - 10} Q${hx - 120} ${headY + 120} ${hx - 92} ${headY + 175} Q${hx - 40} ${headY + 192} ${hx} ${headY + 176} Q${hx + 40} ${headY + 192} ${hx + 92} ${headY + 175} Q${hx + 120} ${headY + 120} ${hx + 96} ${headY - 10} Z`, o.hair || '#5a3523', { sw: 5 }));
  }
  if (!o.armsFront) g += arm('L');
  g += legs();
  if (girl) { // dress
    g += path(`M-36 ${shY - 6} Q0 ${shY - 14} 36 ${shY - 6} L44 ${hipY - 30} L${sit ? 66 : 74} ${hipY + (sit ? 26 : 52)} Q0 ${hipY + (sit ? 40 : 68)} ${sit ? -66 : -74} ${hipY + (sit ? 26 : 52)} L-44 ${hipY - 30} Z`, shirt);
    g += path(`M-40 ${hipY - 34} Q0 ${hipY - 24} 40 ${hipY - 34}`, 'none', { sw: 9, stroke: 'rgba(255,255,255,.75)' });
    g += path(`M-16 ${shY - 9} Q0 ${shY + 12} 16 ${shY - 9}`, 'none', { sw: 4 });
  } else if (buff) {
    g += path(`M-82 ${shY - 8} Q0 ${shY - 26} 82 ${shY - 8} Q78 ${shY + 60} 44 ${hipY + 8} Q0 ${hipY + 16} -44 ${hipY + 8} Q-78 ${shY + 60} -82 ${shY - 8} Z`, skin);
    g += path(`M-50 ${shY - 14} Q-40 ${shY + 40} -46 ${shY + 60} L-42 ${hipY + 8} Q0 ${hipY + 16} 42 ${hipY + 8} L46 ${shY + 60} Q40 ${shY + 40} 50 ${shY - 14} Q0 ${shY + 40} -50 ${shY - 14} Z`, shirt);
    g += path(`M-34 ${shY - 6} Q0 ${shY + 56} 34 ${shY - 6}`, 'none', { sw: 6, stroke: '#ffc928' }) + circ(0, shY + 34, 12, '#ffc928', { sw: 4 });
    g += path(`M-26 ${shY + 96} Q0 ${shY + 110} 26 ${shY + 96} M-24 ${shY + 128} Q0 ${shY + 140} 24 ${shY + 128}`, 'none', { sw: 4, stroke: 'rgba(255,255,255,.35)' });
  } else {
    g += path(`M-40 ${shY - 6} Q0 ${shY - 16} 40 ${shY - 6} L38 ${hipY + 8} Q0 ${hipY + 14} -38 ${hipY + 8} Z`, shirt);
    g += path(`M-15 ${shY - 9} L0 ${shY + 9} L15 ${shY - 9}`, 'none', { sw: 4 });
  }
  if (o.armsFront) g += arm('L');
  // head
  let hd = circ(0, headY, 88, skin, { sw: 5.5 });
  if (girl) {
    const hc = o.hair || '#5a3523';
    hd += path(`M-90 ${headY + 4} Q-96 ${headY - 104} 0 ${headY - 98} Q96 ${headY - 104} 90 ${headY + 4} Q80 ${headY - 46} ${ff * 30 + 30} ${headY - 52} Q${ff * 20} ${headY - 36} ${ff * 20 - 40} ${headY - 54} Q-70 ${headY - 50} -90 ${headY + 4} Z`, hc, { sw: 4 });
    const bx = -ff * 58 + (ff ? 0 : 60), by = headY - 82;
    hd += G(`translate(${n(bx)} ${by}) rotate(${-ff * 18})`, path('M0 0 L-40 -22 L-40 22 Z', o.bow || '#ff3d7f', { sw: 4 }) + path('M0 0 L40 -22 L40 22 Z', o.bow || '#ff3d7f', { sw: 4 }) + circ(0, 0, 11, o.bow || '#ff3d7f', { sw: 4 }));
  } else if (buff) {
    hd += path(`M-86 ${headY - 20} Q-90 ${headY - 100} 0 ${headY - 100} Q90 ${headY - 100} 86 ${headY - 20} L80 ${headY - 50} Q0 ${headY - 70} -80 ${headY - 50} Z`, '#1d1d1d', { sw: 4 });
    hd += path(`M-60 ${headY - 96} Q0 ${headY - 118} 70 ${headY - 90}`, 'none', { sw: 6, stroke: '#555' });
  } else {
    hd += path(`M-87 ${headY - 6} Q-94 ${headY - 104} -4 ${headY - 98} Q84 ${headY - 102} 88 ${headY - 14} Q72 ${headY - 58} 20 ${headY - 64} Q-40 ${headY - 70} -87 ${headY - 6} Z`, '#232323', { sw: 4 });
  }
  hd += faceFeat({ ...o, glasses: buff && o.glasses !== false }, ff, 0, headY, 1);
  if (o.sweat) hd += path(`M${f * -66} ${headY - 64} q13 18 0 28 q-13 -10 0 -28 Z`, '#5fb8f0', { sw: 3.5 }) + path(`M${f * 74} ${headY - 30} q10 14 0 22 q-10 -8 0 -22 Z`, '#5fb8f0', { sw: 3 });
  const bob = o.bounce ? Math.abs(Math.sin(TG * 7)) * -8 : 0;
  g += G(`translate(0 ${n(bob)}) rotate(${n(f * pose.tilt)} 0 ${shY})`, hd);
  g += arm('R');
  return G(`translate(${n(o.x)} ${n(o.y === undefined ? FLOOR : o.y)}) scale(${s})`, g);
}

function actor(a, t) {
  let front = !!a.front, x = a.x, face = a.face || 1, pose = a.pose || 'stand', prev = pose, poseAt = -9, expr = a.expr || 'neutral', sweat = !!a.sweat, walkPh, sit = !!a.sit, skin = a.skin, tears = !!a.tears;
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
    if (k.sit !== undefined) sit = k.sit;
    if (k.skin !== undefined) skin = k.skin;
    if (k.tears !== undefined) tears = k.tears;
    if (k.front !== undefined) front = k.front;
  }
  const kb = eout(P(t, poseAt, .25));
  const blink = ((t + (a.blinkOff || 0)) % 3.1) < .12;
  let wiggle = 0;
  if (pose === 'wave') wiggle = Math.sin(t * 13) * 16;
  const tk = a.who ? talk(a.who) : 0;
  return person({ ...a, front, x, face, pose: blendPose(prev, pose, kb), expr, sweat, walkPh, blink, wiggle, sit, skin, tears, tk });
}
const ECAH = { girl: true, shirt: '#ff6fa5', who: 'E', hair: '#5a3523' };
const ABANG = { shirt: '#2f7fd8', who: 'BF' };
const SADO = { buff: true, shirt: '#1f1f1f', pants: '#2b2b2b' };

// ---------- props ----------
function heartPath(cx, cy, s, fill, o = {}) {
  return G(`translate(${n(cx)} ${n(cy)}) scale(${s})`, path('M0 30 C-60 -10 -40 -60 0 -32 C40 -60 60 -10 0 30 Z', fill, { sw: o.sw || 6, stroke: o.stroke }));
}
function brokenHeart(cx, cy, s, split) {
  const L = path('M0 30 C-60 -10 -40 -60 0 -32 L-8 -14 L6 0 L-6 14 Z', '#ff3d7f', { sw: 6 });
  const R = path('M0 30 C60 -10 40 -60 0 -32 L-8 -14 L6 0 L-6 14 Z', '#ff3d7f', { sw: 6 });
  return G(`translate(${n(cx)} ${n(cy)}) scale(${s})`, G(`translate(${n(-split * 22)} ${n(split * 10)}) rotate(${n(-split * 16)})`, L) + G(`translate(${n(split * 22)} ${n(split * 10)}) rotate(${n(split * 16)})`, R));
}
function sparkle(x, y, s, t, ph, c = '#ffd43b') {
  const k = s * (.55 + .45 * Math.abs(Math.sin(t * 4 + ph)));
  return G(`translate(${n(x)} ${n(y)}) scale(${k.toFixed(3)})`, path('M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z', c, { sw: 4 }));
}
function flower(x, y, s, rot = 0, c = '#ff8fb8') {
  let g = '';
  for (let i = 0; i < 5; i++) g += G(`rotate(${i * 72})`, ell(0, -20, 13, 20, c, { sw: 3.5 }));
  return G(`translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${s})`, g + circ(0, 0, 10, '#ffd43b', { sw: 3.5 }));
}
function musicNote(x, y, s, c = '#ff3d7f') {
  return G(`translate(${n(x)} ${n(y)}) scale(${s})`, ell(0, 0, 16, 12, c, { sw: 3.5, extra: 'transform="rotate(-20)"' }) + line(14, -4, 14, -64, INK, 5) + path('M14 -64 Q34 -56 34 -36', 'none', { sw: 5 }));
}
function stink(cx, cy, t, h = 220, c = '#86c440', n3 = 3, spread = 70) {
  let g = '';
  for (let i = 0; i < n3; i++) {
    const x = cx + (i - (n3 - 1) / 2) * spread, ph = t * 4 + i;
    let d = `M${x} ${cy}`;
    for (let k = 1; k <= 6; k++) d += ` Q${n(x + Math.sin(ph + k) * 26)} ${n(cy - h * (k - .5) / 6)} ${n(x + Math.sin(ph + k + .5) * 8)} ${n(cy - h * k / 6)}`;
    const a = .55 + .35 * Math.sin(t * 3 + i);
    g += `<path d="${d}" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" opacity="${a.toFixed(2)}"/>`;
  }
  return g;
}
function fly(cx, cy, r, t, ph) {
  const x = cx + Math.cos(t * 4.2 + ph) * r, y = cy + Math.sin(t * 5.6 + ph * 2) * r * .55;
  const fl = Math.abs(Math.sin(t * 60 + ph)) * .6 + .4;
  return G(`translate(${n(x)} ${n(y)})`, ell(-7, -10, 9, 13 * fl, 'rgba(255,255,255,.85)', { sw: 2.5 }) + ell(7, -10, 9, 13 * fl, 'rgba(255,255,255,.85)', { sw: 2.5 }) + ell(0, 0, 10, 8, INK, { stroke: 'none' }));
}
function crossMark(x, y, s = 1) { return G(`translate(${x} ${y}) scale(${s})`, circ(0, 0, 24, '#e5484d', { sw: 4.5 }) + line(-9, -9, 9, 9, '#fff', 6) + line(9, -9, -9, 9, '#fff', 6)); }
function checkMark(x, y, s = 1) { return G(`translate(${x} ${y}) scale(${s})`, circ(0, 0, 26, '#22b45a', { sw: 4.5 }) + pl([[-12, 1], [-3, 11], [13, -9]], '#fff', 7)); }
function banner(x, y, w, h, fill, rot, inner) { return G(`rotate(${rot} ${x + w / 2} ${y + h / 2})`, rect(x + 10, y + 12, w, h, 'rgba(0,0,0,.25)', { rx: 22, stroke: 'none' }) + rect(x, y, w, h, fill, { rx: 22, sw: 7 }) + inner); }
const BIG = (x, y, s, size, fill, o = {}) => txt(x, y, s, { size, weight: 800, fill, anchor: 'middle', font: 'Baloo', stroke: o.stroke || INK, sw: o.sw || 12, extra: o.extra });
function headline(t, at, l1, l2, fill = '#e5262d', c1 = '#fff', c2 = '#ffd43b', rot = -3, out = 99) {
  if (t < at || t > out + .25) return '';
  const sh = shake(t, at + .05, .45, 9);
  const g = slamAt(t, at, 540, 300, banner(55, l2 ? 165 : 190, 970, l2 ? 270 : 200, fill, rot,
    BIG(540, l2 ? 278 : 322, l1, l2 ? 108 : 112, c1) + (l2 ? BIG(540, 392, l2, 70, c2, { sw: 10 }) : '')));
  return op(1 - P(t, out, .25), G(`translate(${n(sh)} 0)`, g));
}
function sunburst(t, cx, cy, c1, c2, speed = 8) {
  let rays = '';
  for (let i = 0; i < 18; i++) { const a = rad(i * 20), b = rad(i * 20 + 10); rays += `<path d="M0 0 L${n(Math.cos(a) * 2200)} ${n(Math.sin(a) * 2200)} L${n(Math.cos(b) * 2200)} ${n(Math.sin(b) * 2200)} Z" fill="${c2}"/>`; }
  return rect(0, 0, W, H, c1, { stroke: 'none' }) + G(`translate(${cx} ${cy}) rotate(${n(t * speed)})`, rays);
}
function clock(cx, cy, r, t, spd = 1) {
  const a = t * 360 * spd;
  return circ(cx, cy, r, '#fff', { sw: 7 }) + circ(cx, cy, r * .82, 'none', { sw: 3, stroke: '#ccc' }) + line(cx, cy, cx + Math.sin(rad(a)) * r * .7, cy - Math.cos(rad(a)) * r * .7, '#e5262d', 7) + line(cx, cy, cx + Math.sin(rad(a / 12 + 40)) * r * .45, cy - Math.cos(rad(a / 12 + 40)) * r * .45, INK, 9) + circ(cx, cy, 8, INK, { stroke: 'none' }) + rect(cx - 18, cy - r - 30, 36, 24, '#e5262d', { rx: 6, sw: 5 });
}
function cup(x, y, c = '#fff') { return rect(x - 22, y - 46, 44, 46, c, { rx: 8, sw: 4.5 }) + path(`M${x + 22} ${y - 36} q20 4 0 24`, 'none', { sw: 4.5 }) + ell(x, y + 2, 34, 6, '#fff', { sw: 4 }); }
function cafeTable(x, y = FLOOR) {
  return rect(x - 12, y - 176, 24, 170, '#7a4a2a', { sw: 5 }) + ell(x, y - 6, 80, 14, '#7a4a2a', { sw: 5 }) + ell(x, y - 180, 175, 26, '#f6e3cf', { sw: 6 }) + rect(x - 175, y - 190, 350, 14, '#f6e3cf', { stroke: 'none' }) + ell(x, y - 192, 175, 26, '#fff4e6', { sw: 6 });
}
function chair(x, f, y = FLOOR, c = '#c97b4a') { // f = way the sitter faces; back on the other side
  const bx = x - f * 58;
  return rect(bx - 9, y - 330, 18, 324, c, { rx: 6, sw: 5 }) + rect(x - 62, y - 120, 124, 18, c, { rx: 6, sw: 5 }) + rect(x + f * 50 - 8, y - 110, 16, 104, c, { rx: 5, sw: 4.5 }) + rect(bx - 28, y - 330, 56, 70, c, { rx: 16, sw: 5 });
}
function cafe(t, dark = 0) {
  let g = rect(0, 0, W, H, '#ffe6ee', { stroke: 'none' });
  for (let x = 30; x < W; x += 110) g += rect(x, 0, 48, FLOOR, '#ffd9e5', { stroke: 'none' });
  // window with city
  g += rect(90, 470, 400, 360, '#bfe6ff', { rx: 16, sw: 7 });
  g += rect(130, 650, 60, 180, '#9cc9e8', { stroke: 'none' }) + rect(210, 600, 80, 230, '#8dbde0', { stroke: 'none' }) + rect(310, 690, 70, 140, '#9cc9e8', { stroke: 'none' }) + rect(400, 630, 60, 200, '#8dbde0', { stroke: 'none' });
  g += line(290, 470, 290, 830, INK, 6) + line(90, 650, 490, 650, INK, 6);
  g += rect(90, 470, 400, 360, 'none', { rx: 16, sw: 7 });
  // framed heart + lamps
  g += rect(700, 520, 200, 200, '#fff', { rx: 10, sw: 6 }) + heartPath(800, 626, 1.4, '#ff6fa5', { sw: 5 });
  for (const lx of [300, 780]) g += line(lx, 0, lx, 300, INK, 4) + path(`M${lx - 70} 370 Q${lx} 270 ${lx + 70} 370 Z`, '#ffcf3a', { sw: 5 }) + op(.35 + .1 * Math.sin(t * 3), ell(lx, 400, 120, 40, '#fff6c8', { stroke: 'none' }));
  g += rect(-10, FLOOR, W + 20, H - FLOOR + 10, '#e8b48f', { sw: 6 });
  for (let x = -40; x < W; x += 160) g += line(x, FLOOR, x + 120, H, '#d39b74', 4);
  if (dark) g += op(dark, rect(0, 0, W, H, '#1a0f2e', { stroke: 'none' }));
  return g;
}
function giftBox(cx, cy, s, open = 0) {
  let g = rect(-90, -80, 180, 150, '#ff3d7f', { rx: 8, sw: 6 }) + rect(-18, -80, 36, 150, '#ffd43b', { sw: 5 });
  const ly = -open * 170, lr = -open * 25;
  g += G(`translate(0 ${n(ly)}) rotate(${n(lr)} -100 -80)`, rect(-104, -112, 208, 40, '#ff6fa5', { rx: 8, sw: 6 }) + rect(-18, -112, 36, 40, '#ffd43b', { sw: 5 }) +
    path('M0 -112 C-60 -170 -80 -110 0 -112 Z', '#ffd43b', { sw: 5 }) + path('M0 -112 C60 -170 80 -110 0 -112 Z', '#ffd43b', { sw: 5 }));
  return G(`translate(${n(cx)} ${n(cy)}) scale(${s})`, g);
}
// simple drawn Bella Park bottle (for hands); real photo is PRODUCT_IMG
function bottle(cx, cy, s, rot = 0) {
  let g = rect(-46, -64, 92, 120, '#f7b6c8', { rx: 16, sw: 5 });
  g += rect(-34, -50, 14, 92, 'rgba(255,255,255,.45)', { rx: 7, stroke: 'none' });
  g += rect(-26, -80, 52, 16, '#d9a93c', { rx: 4, sw: 4 });
  g += rect(-30, -130, 60, 52, '#f7b6c8', { rx: 10, sw: 5 }) + rect(-30, -134, 60, 8, '#d9a93c', { rx: 3, sw: 3 });
  g += txt(6, 2, 'BELLA', { size: 17, weight: 700, fill: '#9b6a1c', anchor: 'middle', extra: 'transform="rotate(-90 6 2)"' });
  return G(`translate(${n(cx)} ${n(cy)}) rotate(${n(rot)}) scale(${s})`, g);
}
const PRODUCT_IMG = /*PRODUCT_IMG*/null;
function productCard(cx, cy, s, rot = 0, glow = 0) {
  const iw = 560, ih = iw * 770 / 700;
  let g = '';
  if (glow > 0) g += op(glow, circ(0, 0, 470, 'url(#glow)', { stroke: 'none' }));
  g += rect(-iw / 2 - 22 + 12, -ih / 2 - 22 + 16, iw + 44, ih + 44, 'rgba(0,0,0,.22)', { rx: 40, stroke: 'none' });
  g += rect(-iw / 2 - 22, -ih / 2 - 22, iw + 44, ih + 44, '#fff', { rx: 40, sw: 7 });
  g += `<clipPath id="pc"><rect x="${-iw / 2}" y="${n(-ih / 2)}" width="${iw}" height="${n(ih)}" rx="24"/></clipPath>`;
  g += PRODUCT_IMG ? `<image href="${PRODUCT_IMG}" x="${-iw / 2}" y="${n(-ih / 2)}" width="${iw}" height="${n(ih)}" clip-path="url(#pc)" preserveAspectRatio="xMidYMid slice"/>` : rect(-iw / 2, -ih / 2, iw, ih, '#f7c6d4', { rx: 24, sw: 0 });
  // gloss sweep
  return G(`translate(${n(cx)} ${n(cy)}) rotate(${n(rot)}) scale(${s})`, g);
}
function note(x, y, rot, s = 1) {
  return G(`translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${s})`, rect(-60, -30, 120, 60, '#7ed88a', { rx: 6, sw: 4.5 }) + circ(0, 0, 18, '#b9f0be', { sw: 3.5 }) + txt(0, 9, 'RM', { size: 22, weight: 800, anchor: 'middle', fill: '#1d6b2a' }) + txt(-40, -10, '100', { size: 14, weight: 700, fill: '#1d6b2a' }));
}
function whiteFlag(x, y, s, t) {
  const w = Math.sin(t * 10) * 10;
  return G(`translate(${n(x)} ${n(y)}) scale(${s})`, line(0, 0, 0, -150, '#8b5a2b', 8) + path(`M0 -150 Q30 ${-165 + w} 60 -150 Q90 ${-135 - w} 110 -150 L110 -90 Q90 ${-75 - w} 60 -90 Q30 ${-105 + w} 0 -90 Z`, '#fff', { sw: 5 }));
}
function cloud(cx, cy, s, c = '#7d8796') {
  return G(`translate(${n(cx)} ${n(cy)}) scale(${s})`, circ(-70, 10, 55, c, { sw: 5 }) + circ(0, -20, 75, c, { sw: 5 }) + circ(75, 8, 58, c, { sw: 5 }) + rect(-110, 10, 220, 58, c, { rx: 29, sw: 5 }) + rect(-104, 4, 208, 40, c, { stroke: 'none' }));
}
function rain(t, x0, x1, y0, y1, k = 1) {
  let g = '';
  for (let i = 0; i < 22 * k; i++) {
    const x = x0 + ((i * 97) % (x1 - x0)), p = ((t * 1.6 + i * .37) % 1), y = y0 + p * (y1 - y0);
    g += line(x, y, x - 8, y + 40, 'rgba(120,180,255,.8)', 5);
  }
  return g;
}
function mist(cx, cy, t, at) { // pink perfume spray particles
  let g = '';
  for (let i = 0; i < 16; i++) {
    const p = ((t - at) * 1.3 + i / 16) % 1;
    if (t < at + i * .02) continue;
    const a = rad(-40 + (i * 37) % 80), r = 30 + p * 260;
    g += op((1 - p) * .9, circ(cx + Math.cos(a) * r, cy + Math.sin(a) * r * .6, 6 + p * 16, i % 3 ? '#ffc2d8' : '#fff', { stroke: 'none' }));
  }
  return g;
}
function speechTag(x, y, s, fill, rot = 0) {
  return G(`rotate(${rot} ${x} ${y})`, rect(x - 150, y - 50, 300, 100, fill, { rx: 50, sw: 6 }) + txt(x, y + 18, s, { size: 50, weight: 800, anchor: 'middle', fill: '#fff', font: 'Baloo', stroke: INK, sw: 8 }));
}
POSES.spray = { R: [135, 135], L: [-10, -4], tilt: -4 };
POSES.hold_bf = { R: [12, 6], L: [-58, -100], tilt: -6 };

// ---------- captions (word-synced, filled in by build.py) ----------
const CAPW = /*CAPW*/[]; // [start, end, word, chunkId, who]
const HOT = { N: '#ffd43b', E: '#ff9ccc', BF: '#8fd0ff' };
const TAG = { E: ['ECAH', '#ff4f93'], BF: ['ABANG', '#2f7fd8'] };
function captions(t) {
  let cur = -1;
  for (let i = 0; i < CAPW.length; i++) if (t >= CAPW[i][0] - .04) cur = i;
  if (cur < 0) return '';
  const cid = CAPW[cur][3];
  const words = CAPW.filter(w => w[3] === cid);
  const last = words[words.length - 1];
  const next = CAPW.find(w => w[3] === cid + 1);
  if (t > last[1] + .5 && !(next && t >= next[0] - .04)) return '';
  const first = words[0], who = first[4];
  let spans = '';
  words.forEach(w => { const on = t >= w[0] - .04; const hot = w === CAPW[cur]; spans += `<tspan fill="${hot ? HOT[who] : '#fff'}" ${on ? '' : 'opacity="0.55"'}>${w[2]} </tspan>`; });
  const len = words.reduce((s, w) => s + w[2].length + 1, 0);
  const size = len > 20 ? 72 : len > 14 ? 84 : 96;
  const sc = back(P(t, first[0] - .04, .16)) * .22 + .78;
  let tag = '';
  if (TAG[who]) tag = rect(-95, -size - 70, 190, 56, TAG[who][1], { rx: 28, sw: 5 }) + txt(0, -size - 30, TAG[who][0], { size: 36, weight: 800, anchor: 'middle', fill: '#fff', font: 'Baloo' });
  return G(`translate(540 1650) scale(${sc.toFixed(3)})`, tag + `<text x="0" y="0" font-family="Baloo, sans-serif" font-size="${size}" font-weight="800" text-anchor="middle" word-spacing="10" xml:space="preserve" stroke="${INK}" stroke-width="17" paint-order="stroke" stroke-linejoin="round">${spans}</text>`);
}

// ---------- scenes ----------
const SFX = [];
const sfx = (t, type) => SFX.push({ t, type });
const flash = (t, at, c = '#fff', d = .22) => (t >= at && t < at + d) ? op(1 - P(t, at, d), rect(0, 0, W, H, c, { stroke: 'none' })) : '';

function scene1(t, s0) { // date that always ends in 10 minutes
  const l2 = LS(2, s0), l3 = LS(3, s0), l4 = LS(4, s0), m10 = WS(2, 'sepuluh', s0);
  sfx(0, 'whoosh'); sfx(.1, 'pop'); sfx(.35, 'sparkle'); sfx(l2, 'scratch'); sfx(l2 + .1, 'slam'); sfx(m10, 'tick3'); sfx(l3, 'boing'); sfx(l3 + .3, 'pop');
  sfx(l4 + .25, 'whoosh'); sfx(l4 + .3, 'run'); sfx(l4 + .1, 'pop');
  let g = cafe(t), w = '';
  w += chair(300, 1) + chair(780, -1);
  w += actor({ ...ECAH, x: 300, sit: true, face: 1, pose: 'sit_chin', expr: 'love', blinkOff: .4,
    keys: [{ at: l2, expr: 'happy', pose: 'sit' }, { at: l4, expr: 'surprised', pose: 'surprised' }, { at: l4 + 1.1, expr: 'sad', pose: 'sit' }] }, t);
  w += actor({ ...ABANG, x: 780, sit: true, face: -1, pose: 'sit', expr: 'happy', blinkOff: 1.2,
    keys: [{ at: m10, expr: 'worried', sweat: true, pose: 'sit_nose' }, { at: l3, sit: false, pose: 'wave', expr: 'worried', skin: '#e6f7d2' }, { at: l4 + .25, x: 1350, dur: 1.2 }] }, t);
  w += cafeTable(540) + cup(470, FLOOR - 196, '#ffd1e0') + cup(610, FLOOR - 196, '#d6ecff');
  w += G(`translate(540 ${FLOOR - 230})`, rect(-14, -50, 28, 50, '#bfe6ff', { rx: 8, sw: 4 }) + line(0, -50, 0, -90, '#3fa34d', 4) + flower(0, -98, .8, t * 20));
  g += G(`translate(540 ${FLOOR}) scale(1.28) translate(-540 ${-FLOOR})`, w);
  // rising hearts while it's sweet
  if (t < l2 + .4) for (let i = 0; i < 5; i++) { const p = ((t * .45 + i / 5) % 1); g += op((1 - p) * (1 - P(t, l2, .4)), heartPath(380 + i * 80 + Math.sin(t * 3 + i) * 20, 980 - p * 380, .5 + .3 * (i % 2), '#ff6fa5', { sw: 4 })); }
  // run-off dust
  if (t > l4 + .3) for (let i = 0; i < 4; i++) { const p = P(t, l4 + .3 + i * .15, .6); if (p > 0 && p < 1) g += op(1 - p, circ(900 + i * 90 - p * 60, FLOOR - 30 - p * 40, 20 + p * 30, '#f1e2d4', { sw: 4 })); }
  if (t > l4) g += popAt(t, l4 + .05, 235, 740, BIG(235, 760, '?!', 150, '#ffd43b', { sw: 10 }), .25);
  if (t > l3 && t < l4 + .4) g += popAt(t, l3 + .1, 790, 712, G('rotate(8 790 712)', speechTag(790, 712, 'KECEMASAN!', '#e5262d')), .25);
  g += headline(t, .05, 'DATING LAGI!', 'Ecah & boyfriend', '#ff4f93', '#fff', '#fff', -3, l2 - .05);
  g += headline(t, l2, 'TAK SAMPAI', '10 MINIT?!', '#e5262d', '#fff', '#ffd43b', 2);
  if (t > m10) g += popAt(t, m10, 930, 560, clock(930, 560, 80, t, 6));
  return g;
}

function scene2(t, s0) { // the secret
  const l6 = LS(6, s0), l7 = LS(7, s0), bau = WS(5, 'badan', s0), sur = WS(6, 'surrender', s0);
  sfx(0, 'whoosh'); sfx(.05, 'suspense'); sfx(bau, 'boom'); sfx(bau + .05, 'stinky'); sfx(l6, 'whoosh'); sfx(l6 + .2, 'gag'); sfx(sur, 'pop'); sfx(sur + .05, 'boing'); sfx(l7, 'whoosh'); sfx(l7 + .3, 'pop'); sfx(l7 + .6, 'pop');
  let g;
  if (t < l6) {
    g = rect(0, 0, W, H, '#2a1747', { stroke: 'none' });
    g += `<path d="M380 -20 L700 -20 L960 ${FLOOR + 40} L120 ${FLOOR + 40} Z" fill="url(#spot)"/>`;
    g += rect(-10, FLOOR, W + 20, H - FLOOR + 10, '#3a2560', { sw: 6 }) + ell(540, FLOOR + 10, 300, 50, 'rgba(255,240,200,.25)', { stroke: 'none' });
    const smelly = t > bau;
    if (smelly) { g += stink(540, FLOOR - 120, t, 520, '#9be04a', 5, 110); g += fly(540, 900, 200, t, 0) + fly(520, 980, 150, t, 2.1) + fly(560, 1050, 230, t, 4); }
    g += actor({ ...ECAH, x: 540, s: 1.35, face: 1, front: true, pose: 'clasp', expr: 'happy', bounce: true, blinkOff: .2 }, t);
    for (let i = 0; i < 3; i++) { const p = ((t * .5 + i / 3) % 1); g += op(1 - p, musicNote(700 + i * 60 + Math.sin(t * 2 + i) * 30, 1000 - p * 300, .9, ['#ff6fa5', '#ffd43b', '#8fd0ff'][i])); }
    g += headline(t, .1, 'SSHH... RAHSIA!', null, '#6b3fb5', '#fff', '#fff', -2, bau - .05);
    g += headline(t, bau, 'BADAN DIA', 'BERBAU!', '#86c440', '#fff', '#ffef5c', 2);
    g += flash(t, bau, '#c8ff7a', .25);
  } else if (t < l7) {
    const lt = t - l6;
    g = rect(0, 0, W, H, '#e3f5d0', { stroke: 'none' });
    for (let i = 0; i < 9; i++) { const y = 520 + i * 120; g += op(.5, path(`M${n(-100 + ((lt * 500 + i * 140) % 700))} ${y} q40 -30 80 0 q40 30 80 0 q40 -30 80 0`, 'none', { sw: 10, stroke: '#9be04a' })); }
    const sh = Math.sin(t * 40) * 4;
    g += G(`translate(${n(sh)} 0)`, actor({ ...ABANG, x: 600, y: 1800, s: 2.35, face: -1, pose: 'nose', expr: 'disgust', sweat: true, skin: '#d9f5b8', blinkOff: .1,
      keys: [{ at: l6 + .9, tears: true }, { at: sur, expr: 'dizzy' }] }, t));
    if (t > sur) g += popAt(t, sur, 760, 900, whiteFlag(840, 1030, 1.5, t), .3);
    g += headline(t, l6 + .05, 'KUATNYA BAU!', null, '#86c440', '#fff', '#fff', -3, sur - .05);
    g += headline(t, sur, 'HIDUNG DAH', 'SURRENDER!', '#ffffff', '#e5262d', '#1b1b1b', 2);
    g += flash(t, l6, '#fff', .18);
  } else {
    const lt = t - l7;
    g = rect(0, 0, 540, H, '#ffe0ec', { stroke: 'none' }) + rect(540, 0, 540, H, '#dff3cf', { stroke: 'none' });
    g += rect(-10, FLOOR, 560, H, '#ffc0d6', { sw: 6 }) + rect(540, FLOOR, 560, H, '#bfe3a4', { sw: 6 });
    g += stink(270, FLOOR - 140, t, 300, '#9be04a', 3, 80);
    g += actor({ ...ECAH, x: 270, s: 1.05, face: 1, pose: 'shrug', expr: 'happy', bounce: true, blinkOff: .5 }, t);
    g += actor({ ...ABANG, x: 810, s: 1.05, face: -1, pose: 'nose', expr: 'dizzy', skin: '#d9f5b8', sweat: true }, t);
    g += path(`M540 0 L560 300 L520 600 L560 900 L520 1200 L540 ${H}`, 'none', { sw: 12, stroke: '#fff' }) + path(`M540 0 L560 300 L520 600 L560 900 L520 1200 L540 ${H}`, 'none', { sw: 5 });
    g += popAt(t, l7 + .3, 270, 420, card(60, 300, 420, 200, txt(270, 380, 'ECAH', { size: 64, weight: 800, anchor: 'middle', font: 'Baloo', fill: '#ff4f93' }) + txt(250, 455, 'TAK TAHU', { size: 48, weight: 800, anchor: 'middle', font: 'Baloo' }) + crossMark(410, 440, 1.1)));
    g += popAt(t, l7 + .6, 810, 420, card(600, 300, 420, 200, txt(810, 380, 'BOYFRIEND', { size: 58, weight: 800, anchor: 'middle', font: 'Baloo', fill: '#2f7fd8' }) + txt(790, 455, 'SAJA TAHU!', { size: 48, weight: 800, anchor: 'middle', font: 'Baloo' }) + checkMark(960, 440, 1.1)));
    for (const [qx, r] of [[150, -12], [400, 10]]) g += popAt(t, l7 + .8, qx, 760, BIG(qx, 790, '?', 120, '#ffd43b', { sw: 10, extra: `transform="rotate(${r} ${qx} 760)"` }));
    g += flash(t, l7, '#fff', .18);
  }
  return g;
}

function scene3(t, s0) { // the gift
  const l9 = LS(9, s0), l10 = LS(10, s0), l11 = LS(11, s0);
  sfx(0, 'whoosh'); sfx(.1, 'sparkle'); sfx(l9, 'aww'); sfx(l9 + .05, 'pop'); sfx(l10, 'open'); sfx(l10 + .15, 'shine'); sfx(l10 + .5, 'impact'); sfx(l11, 'spray'); sfx(l11 + .7, 'spray'); sfx(l11 + .4, 'ding');
  let g = sunburst(t, 540, 900, '#ffd9e8', '#ffc6dc', 8);
  g += rect(-10, FLOOR, W + 20, H - FLOOR + 10, '#ffb3cf', { sw: 6 });
  for (let i = 0; i < 6; i++) { const p = ((t * .3 + i / 6) % 1); g += op(.7 * (1 - p), heartPath(100 + i * 175, 1300 - p * 900, .5 + .25 * (i % 3), i % 2 ? '#ff6fa5' : '#fff', { sw: 4 })); }
  let w = '';
  const sprayed = t > l11 + .3;
  if (!sprayed) w += op(1 - P(t, l11, .3), stink(760, FLOOR - 150, t, 300, '#9be04a', 3, 70));
  else for (let i = 0; i < 6; i++) { const a = t * .8 + i * 1.05; w += popAt(t, l11 + .3 + i * .08, 760 + Math.cos(a) * 190, 980 + Math.sin(a) * 120, flower(760 + Math.cos(a) * 190, 980 + Math.sin(a) * 120, .9, t * 40 + i * 30)); }
  const open = eout(P(t, l10, .5));
  w += actor({ ...ABANG, x: 300, face: 1, pose: 'hold_out', expr: 'happy', blush: true, blinkOff: .7,
    holdR: (hx, hy) => t < l11 ? giftBox(hx + 70, hy + 10, .75, open) + (t > l10 ? bottle(hx + 70, hy - 40 - 130 * eout(P(t, l10 + .1, .5)), .9 + .1 * Math.sin(t * 4)) : '') : '',
    keys: [{ at: l11, pose: 'clasp', expr: 'love' }] }, t);
  w += actor({ ...ECAH, x: 770, face: -1, pose: 'stand', expr: 'neutral', blinkOff: .2,
    holdR: (hx, hy) => t > l11 ? bottle(hx, hy - 30, .75, 25) : '',
    keys: [{ at: l9, pose: 'clasp', expr: 'love' }, { at: l11, pose: 'spray', expr: 'happy' }] }, t);
  if (t > l11 + .05) w += mist(665, 925, t, l11 + .05);
  if (t > l10 && t < l11 + .2) for (const [sx, sy, ph] of [[460, 1040, 0], [210, 980, 1], [520, 900, 2]]) w += sparkle(sx, sy, 1, t, ph);
  g += G(`translate(540 ${FLOOR}) scale(1.3) translate(-540 ${-FLOOR})`, w);
  if (t > l9 && t < l10) { g += popAt(t, l9, 790, 640, BIG(790, 660, 'AWWW!', 110, '#ff4f93', { stroke: '#fff', sw: 14 })); for (let i = 0; i < 5; i++) { const p = P(t, l9 + i * .06, .8); g += op(1 - p, heartPath(820 + Math.cos(i * 1.3) * 220 * p, 760 - 200 * p + Math.sin(i) * 60, .6, '#ff3d7f', { sw: 4 })); } }
  // product reveal
  if (t > l10 + .25 && t < l11 + .5) {
    const k = back(P(t, l10 + .25, .4)) * (1 - eio(P(t, l11 + .2, .3)));
    g += op(.6 * Math.min(1, k), rect(0, 0, W, H, '#4a1030', { stroke: 'none' }));
    for (const [sx, sy, ph] of [[150, 700, 0], [930, 640, 1], [880, 1280, 2], [190, 1250, 3]]) g += op(k, sparkle(sx, sy, 1.4, t, ph, '#ffd43b'));
    g += G(`translate(540 920) scale(${Math.max(0, k).toFixed(3)}) translate(-540 -920)`, productCard(540, 920, .95, Math.sin(t * 2) * 2, 1));
  }
  if (sprayed) g += popAt(t, l11 + .4, 250, 650, speechTag(250, 650, 'WANGI!', '#ff4f93', -8), .3);
  g += headline(t, .05, 'HADIAH', 'ISTIMEWA!', '#ff4f93', '#fff', '#fff', -2, l10 - .05);
  g += headline(t, l10, 'BELLA PARK', 'PERFUME', '#ffffff', '#c8326b', '#b48a3c', 2, l11 - .05);
  g += headline(t, l11, 'MASALAH', 'SELESAI!', '#22b45a', '#fff', '#ffef5c', -2);
  g += flash(t, 0, '#fff', .2);
  return g;
}

function scene4(t, s0) { // plot twist
  const l13 = LS(13, s0), l14 = LS(14, s0), l15 = LS(15, s0), end = WS(12, 'putus', s0);
  sfx(0, 'scratch'); sfx(.05, 'thunder'); sfx(.15, 'slam'); sfx(end, 'crack'); sfx(l13, 'whoosh'); sfx(l13 + .1, 'stomp'); sfx(l14, 'gasp'); sfx(l15, 'flex'); sfx(l15 + .1, 'cash'); sfx(l15 + .5, 'pop'); sfx(l15 + .9, 'pop');
  let g;
  if (t < l13) {
    g = rect(0, 0, W, H, '#1d2340', { stroke: 'none' }) + rain(t, 0, W, -60, H, 2);
    const fl = (t % 2.2) < .08 || (t > .05 && t < .15);
    if (fl) g += rect(0, 0, W, H, 'rgba(255,255,255,.55)', { stroke: 'none' });
    const split = eout(P(t, end, .5));
    g += G(`translate(${n(shake(t, end, .4, 12))} 0)`, brokenHeart(540, 950, 6, split));
    // glitchy PLOT TWIST
    const gl = t < .6 ? Math.sin(t * 80) * 14 : Math.sin(t * 7) * 2;
    let tw = '';
    for (const [dx, c] of [[-gl, '#ff2d55'], [gl, '#22d3ee']]) tw += op(.8, BIG(540 + dx, 420, 'PLOT TWIST!', 150, c, { stroke: 'none' }));
    tw += BIG(540, 420, 'PLOT TWIST!', 150, '#fff');
    g += slamAt(t, .05, 540, 380, tw);
  } else {
    g = rect(0, 0, W, H, '#5b6a8a', { stroke: 'none' }) + rect(0, 0, W, 700, '#4a587a', { stroke: 'none' });
    for (let i = 0; i < 6; i++) g += rect(i * 190 - 20, 520 - (i % 3) * 90, 150, 900, '#3f4c6b', { sw: 5 });
    g += rect(-10, FLOOR, W + 20, H - FLOOR + 10, '#2f3a52', { sw: 6 });
    if (t < l15) g += rain(t, 0, W, -60, FLOOR, 1);
    const fl = t > l15;
    if (fl) { g += sunburst(t, 820, 900, 'rgba(0,0,0,0)', 'rgba(255,215,90,.35)', 20); for (let i = 0; i < 14; i++) { const p = ((t - l15) * .7 + i / 14) % 1; g += note(80 + ((i * 173) % 940), -80 + p * 1500, Math.sin(t * 3 + i) * 40 + i * 20, .9); } }
    // Sado walks in
    g += actor({ ...SADO, x: 1300, s: 1.18, face: -1, pose: 'hips', expr: 'smug', blinkOff: .3,
      keys: [{ at: l13 - .1, x: 820, dur: .9, face: -1 }, { at: l15, pose: 'flex', front: true }] }, t);
    g += actor({ ...ECAH, x: 610, face: -1, pose: 'hold_bf', expr: 'serious', blinkOff: .6, keys: [{ at: l15, expr: 'love', pose: 'clasp', face: 1 }] }, t);
    g += actor({ ...ABANG, x: 230, face: 1, pose: 'stand', expr: 'surprised', blinkOff: .9,
      holdR: (hx, hy) => t > l14 && t < l15 ? bottle(hx + 10, hy - 50, .75, 10) : '',
      keys: [{ at: l14, pose: 'hold_up', expr: 'sad', tears: true }, { at: l15, pose: 'cry', expr: 'sad' }] }, t);
    if (fl) {
      g += popAt(t, l15 + .4, 860, 620, card(720, 560, 280, 110, txt(830, 636, 'SADO', { size: 60, weight: 800, anchor: 'middle', font: 'Baloo' }) + checkMark(950, 615, 1)));
      g += popAt(t, l15 + .8, 860, 760, card(720, 700, 280, 110, txt(830, 776, 'KAYA', { size: 60, weight: 800, anchor: 'middle', font: 'Baloo' }) + checkMark(950, 755, 1)));
    }
    if (t > l14 && t < l15) g += popAt(t, l14, 230, 760, BIG(230, 780, 'KENAPA?!', 96, '#fff', { sw: 12 }));
    g += headline(t, l13, 'BOYFRIEND', 'BARU?!', '#e5262d', '#fff', '#ffd43b', -3, l15 - .05);
    g += headline(t, l15, 'LAGI SADO!', 'LAGI KAYA!', '#ffc928', '#1b1b1b', '#e5262d', 2);
    g += flash(t, l13, '#fff', .18);
  }
  return g;
}

function scene5(t, s0) { // punchline + CTA
  const l17 = LS(17, s0), nak = WS(17, 'nak', s0), dap = WS(17, 'dapatkan', s0);
  sfx(0, 'whoosh'); sfx(.2, 'wahwah'); sfx(l17, 'impact'); sfx(l17 + .05, 'shine'); sfx(l17 + .5, 'slam'); sfx(nak, 'pop'); sfx(nak + .35, 'pop'); sfx(dap, 'slam'); sfx(dap + .1, 'chime');
  let g;
  if (t < l17) {
    g = rect(0, 0, W, H, '#6c7891', { stroke: 'none' }) + rect(-10, FLOOR, W + 20, H - FLOOR + 10, '#4b556b', { sw: 6 });
    g += ell(560, FLOOR + 40, 260, 34, 'rgba(120,180,255,.55)', { sw: 4, stroke: '#5fb8f0' });
    g += rect(340, FLOOR - 120, 420, 26, '#9a6a44', { rx: 8, sw: 5 }) + rect(370, FLOOR - 96, 20, 96, '#7a4a2a', { sw: 4 }) + rect(710, FLOOR - 96, 20, 96, '#7a4a2a', { sw: 4 });
    g += actor({ ...ABANG, x: 520, s: 1.25, sit: true, face: 1, pose: 'sit_sad', expr: 'sad', tears: true, blinkOff: .5 }, t);
    g += rain(t, 360, 760, 720, FLOOR, .6) + cloud(560, 650, 1.3);
    for (let i = 0; i < 6; i++) { const p = ((t * .5 + i / 6) % 1); g += op(1 - p, note(560 + (i - 2.5) * 90 + p * 300 * (i % 2 ? 1 : -1), 900 - p * 700, p * 300 + i * 40, .8)); }
    g += headline(t, .1, 'CINTA KALAH', 'DENGAN DUIT!', '#5b6a8a', '#fff', '#7ed88a', -2);
    g += flash(t, 0, '#fff', .18);
  } else {
    const lt = t - l17;
    g = rect(0, 0, W, H, '#2a1030', { stroke: 'none' });
    g += sunburst(t, 540, 900, 'rgba(0,0,0,0)', 'rgba(255,111,165,.18)', 10);
    g += `<path d="M400 -20 L680 -20 L960 1320 L120 1320 Z" fill="url(#spot)"/>`;
    for (let i = 0; i < 12; i++) { const a = t * .6 + i * .52; g += sparkle(540 + Math.cos(a) * (420 + (i % 3) * 40), 900 + Math.sin(a * 1.3) * 420, .7 + (i % 3) * .2, t, i, i % 2 ? '#ffd43b' : '#ffc2d8'); }
    for (let i = 0; i < 5; i++) { const p = ((t * .35 + i / 5) % 1); g += op(.8 * (1 - p), flower(120 + i * 210, 1300 - p * 1000, .9, t * 30 + i * 50)); }
    const rise = back(P(lt, 0, .6));
    g += G(`translate(0 ${n((1 - rise) * 600)})`, productCard(540, 900, .92 + .015 * Math.sin(t * 3), Math.sin(t * 1.4) * 2.5, 1));
    g += popAt(lt, .1, 540, 230, BIG(540, 250, 'NASIB BAIK...', 70, '#fff', { sw: 10 }));
    g += slamAt(lt, .5, 540, 380, BIG(540, 410, 'BELLA PARK', 150, '#ff6fa5', { stroke: '#fff', sw: 16, extra: 'style="filter:drop-shadow(6px 8px 0 rgba(0,0,0,.35))"' }));
    if (lt > .9) g += slamAt(lt, .9, 820, 540, G('rotate(-8 820 540)', rect(640, 485, 370, 104, '#e5262d', { rx: 20, sw: 7 }) + BIG(800, 560, 'TETAP SETIA', 62, '#fff', { sw: 8 }) + heartPath(975, 535, .55, '#ffd43b', { sw: 4 })));
    if (t > nak) { g += popAt(t, nak, 175, 1060, G('rotate(-8 175 1060)', speechTag(175, 1060, 'WANGI', '#ff4f93'))); g += popAt(t, nak + .35, 905, 1160, G('rotate(7 905 1160)', speechTag(905, 1160, 'YAKIN', '#2f7fd8'))); }
    const bob = Math.sin(t * 7) * 6, pul = 1 + .04 * Math.sin(t * 9);
    if (t > dap) {
      g += popAt(t, dap, 540, 1450, G(`translate(540 ${n(1450 + bob)}) scale(${pul.toFixed(3)}) translate(-540 -1450)`,
        rect(110, 1378, 860, 150, 'rgba(0,0,0,.35)', { rx: 75, stroke: 'none', extra: 'transform="translate(8 12)"' }) + rect(110, 1378, 860, 150, '#22c55e', { rx: 75, sw: 7 }) +
        BIG(540, 1478, 'DAPATKAN SEKARANG', 68, '#fff', { sw: 10 })));
      for (const ax of [60, 1020]) { const yy = 1450 - Math.abs(Math.sin(t * 5)) * 34; g += popAt(t, dap + .2, ax, yy, path(`M${ax} ${n(yy + 50)} L${ax + 30} ${n(yy + 8)} L${ax + 12} ${n(yy + 8)} L${ax + 12} ${n(yy - 40)} L${ax - 12} ${n(yy - 40)} L${ax - 12} ${n(yy + 8)} L${ax - 30} ${n(yy + 8)} Z`, '#ffd43b', { sw: 5 })); }
    }
    g += flash(t, l17, '#ffe0ec', .25);
  }
  return g;
}

const FNS = [scene1, scene2, scene3, scene4, scene5];

function frame(t) {
  SFX.length = 0; TG = t;
  let body = '';
  SC.forEach(([a, b], i) => {
    if (t >= a && (t < b || i === SC.length - 1)) {
      const lt = t - a;
      const s = 1 + .06 * (1 - eout(P(lt, 0, .3)));
      body = G(`translate(540 960) scale(${s.toFixed(4)}) translate(-540 -960)`, FNS[i](lt, a));
    }
  });
  const defs = `<defs><radialGradient id="glow"><stop offset="0" stop-color="#fff8c2" stop-opacity=".95"/><stop offset=".6" stop-color="#ffd1e3" stop-opacity=".35"/><stop offset="1" stop-color="#ffd1e3" stop-opacity="0"/></radialGradient>
  <linearGradient id="spot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".5"/><stop offset="1" stop-color="#fff6c8" stop-opacity=".05"/></linearGradient></defs>`;
  return defs + body + captions(t);
}
function collectSfx() {
  const all = [];
  SC.forEach(([a], i) => { SFX.length = 0; TG = a; FNS[i](0, a); all.push(...SFX.map(e => ({ t: Math.round((e.t + a) * 1000) / 1000, type: e.type }))); });
  return all.sort((a, b) => a.t - b.t);
}

const svg = document.getElementById('s');
window.DUR = DUR;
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
