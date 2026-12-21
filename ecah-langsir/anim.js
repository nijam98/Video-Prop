// Ecah & Kain Langsir – stickman comedy (9:16). 1080x1920, deterministic renderAt(t).
// Same drawing kit as the Bella Park / Kitsui Belloz stickman ads. Timing comes from vo/fit.json (injected).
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
  surprised: { R: [125, 150], L: [-125, -150], tilt: -6 },
  hands_head: { R: [160, 150], L: [-160, -150], tilt: -4 },
  rage: { R: [130, 165], L: [-130, -165], tilt: 4 },
  hold_out: { R: [78, 98], L: [-10, -4], tilt: 0 },
  hold_up: { R: [62, 150], L: [-10, -4], tilt: -4 },
  inspect: { R: [78, 98], L: [70, 150], tilt: 6 },
  sit: { R: [40, 85], L: [36, 80], tilt: 0 },
  sit_hug: { R: [40, 120], L: [44, 125], tilt: 14 },
  sit_cry: { R: [128, 205], L: [128, 200], tilt: 16 },
  clasp: { R: [40, 150], L: [44, 156], tilt: -6 },
  hips: { R: [35, -45], L: [-35, 45], tilt: 0 },
  glam: { R: [120, 165], L: [-35, 45], tilt: -6 },
  hair_flip: { R: [160, 215], L: [-35, 45], tilt: -10 },
  point_self: { R: [30, 200], L: [-35, 45], tilt: -4 },
  kiss: { R: [60, 215], L: [-35, 45], tilt: -8 },
  search: { R: [165, 170], L: [-10, -4], tilt: 6 },
  wave: { R: [125, 150], L: [-125, -150], tilt: 0 },
  shrug: { R: [60, 150], L: [-60, -150], tilt: 6 },
  laugh: { R: [40, 150], L: [-30, -10], tilt: -10 },
};
function blendPose(a, b, k) {
  const A = POSES[a], B = POSES[b];
  const mix = (x, y) => [lerp(x[0], y[0], k), lerp(x[1], y[1], k)];
  return { R: mix(A.R, B.R), L: mix(A.L, B.L), tilt: lerp(A.tilt, B.tilt, k) };
}

// expr: neutral happy proud worried sad cry surprised shock angry suspicious wink smug love serious
function faceFeat(o, f, cx, cy, sc) {
  const { expr, blink, look = 0, girl, tk = 0 } = o;
  let g = '';
  const fx = cx + f * 14 * sc;
  const eyes = [fx - 31 * sc, fx + 31 * sc];
  const ey = cy - 10 * sc;
  if (o.blush || girl) for (const ex of eyes) g += ell(ex + (ex < fx ? -6 : 6) * sc, ey + 30 * sc, 15 * sc, 8 * sc, expr === 'angry' ? 'rgba(255,60,60,.55)' : 'rgba(255,110,150,.45)', { stroke: 'none' });
  for (const ex of eyes) {
    const sd = ex < fx ? -1 : 1;
    let b1, b2, mid, bw = (girl ? 6 : 8) * sc;
    if (['worried', 'sad', 'cry'].includes(expr)) { b1 = [ex + sd * 16 * sc, ey - 30 * sc]; b2 = [ex - sd * 15 * sc, ey - 46 * sc]; mid = 0; }
    else if (expr === 'surprised' || expr === 'shock') { b1 = [ex + sd * 17 * sc, ey - 50 * sc]; b2 = [ex - sd * 15 * sc, ey - 56 * sc]; mid = -9; bw *= 1.2; }
    else if (expr === 'angry') { b1 = [ex + sd * 18 * sc, ey - 50 * sc]; b2 = [ex - sd * 12 * sc, ey - 22 * sc]; mid = 0; bw *= 1.5; }
    else if (expr === 'serious' || expr === 'smug') { b1 = [ex + sd * 17 * sc, ey - 42 * sc]; b2 = [ex - sd * 13 * sc, ey - 28 * sc]; mid = 0; }
    else if (expr === 'suspicious') { if (sd < 0) { b1 = [ex - 17 * sc, ey - 26 * sc]; b2 = [ex + 15 * sc, ey - 24 * sc]; mid = 0; } else { b1 = [ex + 17 * sc, ey - 44 * sc]; b2 = [ex - 15 * sc, ey - 50 * sc]; mid = -10; } }
    else if (['happy', 'love', 'proud', 'wink'].includes(expr)) { b1 = [ex + sd * 16 * sc, ey - 38 * sc]; b2 = [ex - sd * 15 * sc, ey - 42 * sc]; mid = -8; }
    else { b1 = [ex + sd * 16 * sc, ey - 32 * sc]; b2 = [ex - sd * 15 * sc, ey - 38 * sc]; mid = -5; }
    g += path(`M${n(b1[0])} ${n(b1[1])} Q${n((b1[0] + b2[0]) / 2)} ${n((b1[1] + b2[1]) / 2 + mid * sc)} ${n(b2[0])} ${n(b2[1])}`, 'none', { sw: bw });
    let lashes = girl;
    if (expr === 'love') { g += G(`translate(${n(ex)} ${n(ey)}) scale(${(sc * (1 + .12 * Math.sin(TG * 12))).toFixed(3)})`, heartPath(0, 2, .5, '#ff3d7f')); lashes = false; }
    else if (expr === 'cry') { g += pl([[ex - sd * 13 * sc, ey - 9 * sc], [ex + sd * 7 * sc, ey], [ex - sd * 13 * sc, ey + 9 * sc]], INK, 6 * sc); lashes = false; }
    else if (expr === 'wink' && sd > 0) { g += path(`M${n(ex - 13 * sc)} ${n(ey - 2 * sc)} Q${n(ex)} ${n(ey + 10 * sc)} ${n(ex + 13 * sc)} ${n(ey - 2 * sc)}`, 'none', { sw: 6 * sc }); }
    else if (blink && expr !== 'surprised' && expr !== 'shock') { g += line(ex - 10 * sc, ey, ex + 10 * sc, ey, INK, 5 * sc); lashes = false; }
    else if (expr === 'surprised' || expr === 'shock') { const r = expr === 'shock' ? 21 : 17; g += circ(ex, ey, r * sc, '#fff', { sw: 4.5 * sc }) + circ(ex + f * 2 * sc, ey + look * sc, (expr === 'shock' ? 5.5 : 7) * sc, INK, { stroke: 'none' }); }
    else if (['happy', 'smug', 'proud'].includes(expr)) { g += path(`M${n(ex - 11 * sc)} ${n(ey + 3 * sc)} Q${n(ex)} ${n(ey - 15 * sc)} ${n(ex + 11 * sc)} ${n(ey + 3 * sc)}`, 'none', { sw: 6 * sc }); }
    else if (expr === 'suspicious') { const px = ex + f * 6 * sc; g += path(`M${n(px - 10 * sc)} ${n(ey - 2 * sc)} Q${n(px)} ${n(ey + 16 * sc)} ${n(px + 10 * sc)} ${n(ey - 2 * sc)} Z`, INK, { sw: 3 * sc }) + line(ex - 15 * sc, ey - 2 * sc, ex + 15 * sc, ey - 2 * sc, INK, 5 * sc); }
    else if (expr === 'angry') { g += ell(ex + f * 2 * sc, ey + 3 * sc, 8 * sc, 10 * sc, INK, { stroke: 'none' }) + line(ex - 13 * sc, ey - 12 * sc - sd * 4 * sc, ex + 13 * sc, ey - 12 * sc + sd * 4 * sc, INK, 5 * sc); lashes = false; }
    else g += ell(ex + f * 2 * sc, ey + look * sc, 8.5 * sc, 13 * sc, INK, { stroke: 'none' });
    if (lashes) {
      const ox = ex + sd * 9 * sc, oy = ey - 10 * sc;
      g += line(ox, oy, ox + sd * 10 * sc, oy - 9 * sc, INK, 3.5 * sc) + line(ox - sd * 5 * sc, oy - 4 * sc, ox + sd * 2 * sc, oy - 15 * sc, INK, 3.5 * sc);
    }
  }
  if (o.tears || expr === 'cry') for (const ex of eyes) {
    const ph = (TG * 1.8 + (ex < fx ? 0 : .5)) % 1;
    g += path(`M${n(ex)} ${n(ey + 10 * sc)} Q${n(ex + (ex < fx ? -10 : 10) * sc)} ${n(ey + 60 * sc)} ${n(ex + (ex < fx ? -5 : 5) * sc)} ${n(ey + 115 * sc)}`, 'none', { sw: 11 * sc, stroke: '#5fb8f0' });
    g += ell(ex + (ex < fx ? -5 : 5) * sc, ey + (115 + ph * 170) * sc, 8 * sc, 11 * sc, '#5fb8f0', { sw: 2.5 * sc, extra: `opacity="${(1 - ph).toFixed(2)}"` });
  }
  const my = cy + 36 * sc;
  const lip = girl ? '#e0325f' : INK;
  if (tk > .05 && expr !== 'surprised') { // talking mouth
    const big = ['shock', 'angry'].includes(expr) ? 1.35 : 1;
    const h = (6 + 20 * tk) * sc * big, w = (['happy', 'love', 'proud', 'angry'].includes(expr) ? 25 : 19) * sc * big;
    const wob = expr === 'cry' ? Math.sin(TG * 45) * 3 * sc : 0;
    g += ell(fx, my + 6 * sc + wob, w, h, '#7a1f33', { sw: 5 * sc, stroke: lip }) + (h > 12 * sc ? ell(fx + 2 * sc, my + 6 * sc + h * .45 + wob, w * .55, h * .35, '#ef6b7f', { stroke: 'none' }) : '');
    if (expr === 'angry') g += rect(fx - w * .7, my + 6 * sc - h + 3 * sc, w * 1.4, 8 * sc, '#fff', { rx: 3, sw: 2.5 * sc });
  }
  else if (['happy', 'love', 'proud'].includes(expr)) g += path(`M${n(fx - 26 * sc)} ${n(my - 4 * sc)} Q${n(fx)} ${n(my + 34 * sc)} ${n(fx + 26 * sc)} ${n(my - 4 * sc)} Z`, '#7a1f33', { sw: 5 * sc, stroke: lip }) + ell(fx + 3 * sc, my + 13 * sc, 11 * sc, 6 * sc, '#ef6b7f', { stroke: 'none' });
  else if (expr === 'smug' || expr === 'wink') g += path(`M${n(fx - 22 * sc)} ${n(my + 6 * sc)} Q${n(fx + 4 * sc)} ${n(my + 18 * sc)} ${n(fx + 24 * sc)} ${n(my - 6 * sc)}`, 'none', { sw: 6 * sc, stroke: lip });
  else if (expr === 'sad') g += path(`M${n(fx - 20 * sc)} ${n(my + 12 * sc)} Q${n(fx)} ${n(my - 6 * sc)} ${n(fx + 20 * sc)} ${n(my + 12 * sc)}`, 'none', { sw: 6 * sc, stroke: lip });
  else if (expr === 'cry') { const j = k => n(Math.sin(TG * 40 + k) * 3 * sc); g += path(`M${n(fx - 26 * sc)} ${n(my + 12 * sc)} q${n(6.5 * sc)} ${j(1) - 10 * sc} ${n(13 * sc)} 0 q${n(6.5 * sc)} ${j(2) + 10 * sc} ${n(13 * sc)} 0 q${n(6.5 * sc)} ${j(3) - 10 * sc} ${n(13 * sc)} 0 q${n(6.5 * sc)} ${j(4) + 10 * sc} ${n(13 * sc)} 0`, 'none', { sw: 6 * sc, stroke: lip }); }
  else if (expr === 'worried') g += path(`M${n(fx - 20 * sc)} ${n(my + 6 * sc)} Q${n(fx - 10 * sc)} ${n(my - 3 * sc)} ${n(fx)} ${n(my + 6 * sc)} Q${n(fx + 10 * sc)} ${n(my + 15 * sc)} ${n(fx + 20 * sc)} ${n(my + 6 * sc)}`, 'none', { sw: 6 * sc, stroke: lip });
  else if (expr === 'surprised' || expr === 'shock') g += ell(fx, my + 10 * sc, (expr === 'shock' ? 17 : 13) * sc, (expr === 'shock' ? 24 : 17) * sc, '#7a1f33', { sw: 4 * sc, stroke: lip });
  else if (expr === 'angry') g += rect(fx - 24 * sc, my, 48 * sc, 20 * sc, '#fff', { rx: 6, sw: 4.5 * sc, stroke: lip }) + line(fx - 22 * sc, my + 10 * sc, fx + 22 * sc, my + 10 * sc, INK, 2.5 * sc) + line(fx - 8 * sc, my, fx - 8 * sc, my + 20 * sc, INK, 2.5 * sc) + line(fx + 8 * sc, my, fx + 8 * sc, my + 20 * sc, INK, 2.5 * sc);
  else if (expr === 'suspicious') g += line(fx - 18 * sc, my + 10 * sc, fx + 16 * sc, my + 3 * sc, lip, 6 * sc);
  else if (expr === 'serious') g += line(fx - 18 * sc, my + 6 * sc, fx + 18 * sc, my + 6 * sc, lip, 6.5 * sc);
  else g += path(`M${n(fx - 20 * sc)} ${n(my + 2 * sc)} Q${n(fx)} ${n(my + 18 * sc)} ${n(fx + 20 * sc)} ${n(my + 2 * sc)}`, 'none', { sw: 6 * sc, stroke: lip });
  return g;
}

function shoe(x, f, c = INK, y = -9, white) { return white ? ell(x + f * 9, y, 25, 12, '#fff', { sw: 4 }) + line(x + f * 9 - 18, y + 4, x + f * 9 + 18, y + 4, '#e0325f', 3) : ell(x + f * 9, y, 23, 11, c, { stroke: 'none' }); }

// o: x,y,s,face,pose,expr,shirt,pants,outfit('casual'|'dress'),sit,walkPh,blink,sweat,front,holdR,holdL,girl,tudung,tears,tk,tremble,camo,patAt
let PUID = 0;
function person(o) {
  const f = o.face || 1, s = o.s || 1, sit = !!o.sit, dy = sit ? 53 : 0;
  const pose = o.pose, girl = !!o.girl, casual = girl && o.outfit === 'casual';
  const hipY = -165 + dy, shY = -298 + dy, headY = -378 + dy;
  const y0 = o.y === undefined ? FLOOR : o.y;
  let shirt = o.shirt || '#2f7fd8', skin = o.skin || '#fff', defs = '';
  if (o.pattern) { // floral dress: pattern fixed to the world at patAt, so it lines up with the curtain
    const id = 'fp' + (PUID++), ax = o.patAt ? o.patAt[0] : o.x, ay = o.patAt ? o.patAt[1] : y0;
    defs = PAT(id, `scale(${(1 / s).toFixed(5)}) translate(${n(-ax)} ${n(-ay)})`); shirt = `url(#${id})`;
  }
  const camo = o.camo || 0, cso = camo > 0 ? `stroke-opacity="${(1 - camo).toFixed(2)}"` : '';
  const shX = 30;
  let g = defs;
  const arm = side => {
    const sx = (side === 'R' ? f : -f) * shX, sy = shY + 8;
    let [a1, a2] = pose[side];
    if (side === 'R' && o.wiggle) a2 += o.wiggle;
    if (side === 'L' && o.wiggle && o.wiggleBoth) a2 -= o.wiggle;
    const L1 = 68, L2 = 64;
    const ex = sx + f * Math.sin(rad(a1)) * L1, ey = sy + Math.cos(rad(a1)) * L1;
    const hx = ex + f * Math.sin(rad(a2)) * L2, hy = ey + Math.cos(rad(a2)) * L2;
    let r = pl([[sx, sy], [ex, ey], [hx, hy]], INK, 7);
    const mx = sx + (ex - sx) * (girl ? .38 : .6), my = sy + (ey - sy) * (girl ? .38 : .6);
    r += `<g ${cso}>` + pl([[sx, sy], [mx, my]], INK, girl ? 36 : 31) + '</g>' + pl([[sx, sy], [mx, my]], shirt, girl ? 26 : 21);
    if (side === 'R' && o.holdR) r += o.holdR(hx, hy);
    if (side === 'L' && o.holdL) r += o.holdL(hx, hy);
    r += circ(hx, hy, 12.5, skin, { sw: 4.5 });
    return r;
  };
  const pants = o.pants || (girl ? '#fff' : '#3b4a63');
  const legs = () => {
    let r = '';
    const lw = girl ? 6.5 : 7.5, shoeC = girl ? (o.shoe || '#e0325f') : INK, wide = casual;
    const pantLeg = pts => pl(pts, INK, 32) + pl(pts, pants, 22);
    if (sit) {
      for (const k of [-1, 1]) {
        const hx = k * 12, kx = hx + f * 82, ky = hipY + 6;
        r += pl([[hx, hipY], [kx, ky], [kx + f * 4, -10]], INK, lw);
        if (wide) r += pantLeg([[hx, hipY], [kx, ky], [kx + f * 4, -22]]);
        else if (girl) r += pl([[hx, hipY], [kx - f * 10, ky]], INK, 32) + pl([[hx, hipY], [kx - f * 10, ky]], shirt, 22);
        else r += pl([[hx, hipY], [kx, ky]], INK, 30) + pl([[hx, hipY], [kx, ky]], pants, 20);
        r += shoe(kx + f * 4, f, shoeC, -9, wide);
      }
    } else if (o.walkPh !== undefined) {
      for (const k of [0, 1]) {
        const ph = o.walkPh + k * Math.PI;
        const a = Math.sin(ph) * 24, b = a - Math.max(0, Math.cos(ph)) * 34;
        const hx = (k ? 10 : -10);
        const kx = hx + f * Math.sin(rad(a)) * 84, ky = hipY + Math.cos(rad(a)) * 84;
        const fx = kx + f * Math.sin(rad(b)) * 84, fy = ky + Math.cos(rad(b)) * 84;
        r += pl([[hx, hipY], [kx, ky], [fx, fy]], INK, lw);
        if (wide) r += pantLeg([[hx, hipY], [kx, ky], [fx, fy - 14]]);
        r += wide ? shoe(fx, f, '', fy - 9, true) : ell(fx + f * 9, fy - 9, 23, 11, shoeC, { stroke: 'none' });
      }
    } else {
      const sp = 24;
      for (const k of [-1, 1]) r += pl([[k * 12, hipY], [k * sp, -10]], INK, lw) + (wide ? pantLeg([[k * 12, hipY], [k * (sp + 3), -24]]) : '') + shoe(k * sp, f, shoeC, -9, wide);
    }
    return r;
  };
  const ff = o.front ? 0 : f;
  const hc = o.hair || '#1d1411';
  if (o.tudung) g += G(`rotate(${n(f * pose.tilt)} 0 ${shY})`, circ(-ff * 6, headY, 106, o.tudung, { sw: 5 }) + path(`M-100 ${headY + 20} Q-112 ${headY + 140} -66 ${shY + 46} L66 ${shY + 46} Q112 ${headY + 140} 100 ${headY + 20} Z`, o.tudung, { sw: 5 }));
  else if (girl) { // shoulder-length hair behind the head, flicked ends
    const hx = -ff * 14;
    g += G(`rotate(${n(f * pose.tilt)} 0 ${shY})`, path(`M${hx - 96} ${headY - 10} Q${hx - 114} ${headY + 88} ${hx - 100} ${headY + 120} Q${hx - 122} ${headY + 146} ${hx - 78} ${headY + 138} Q${hx} ${headY + 124} ${hx + 78} ${headY + 138} Q${hx + 122} ${headY + 146} ${hx + 100} ${headY + 120} Q${hx + 114} ${headY + 88} ${hx + 96} ${headY - 10} Z`, hc, { sw: 5 }));
  }
  if (!o.armsFront) g += arm('L');
  g += legs();
  if (casual) { // fitted top + high-waist wide jeans
    g += rect(-42, hipY - 26, 84, 40, pants, { rx: 10, sw: 5 });
    g += path(`M-38 ${shY - 6} Q0 ${shY - 16} 38 ${shY - 6} L40 ${hipY - 18} Q0 ${hipY - 8} -40 ${hipY - 18} Z`, shirt);
    g += path(`M-16 ${shY - 9} Q0 ${shY + 14} 16 ${shY - 9}`, 'none', { sw: 4 }) + circ(0, shY + 12, 6, '#ffd43b', { sw: 3 });
    g += line(-30, hipY - 6, 30, hipY - 6, '#1b1b1b', 4);
  } else if (girl) { // dress
    g += path(`M-36 ${shY - 6} Q0 ${shY - 14} 36 ${shY - 6} L44 ${hipY - 30} L${sit ? 66 : 76} ${hipY + (sit ? 26 : 70)} Q0 ${hipY + (sit ? 40 : 86)} ${sit ? -66 : -76} ${hipY + (sit ? 26 : 70)} L-44 ${hipY - 30} Z`, shirt, { extra: cso });
    g += `<g ${cso}>` + path(`M-42 ${hipY - 34} Q0 ${hipY - 24} 42 ${hipY - 34}`, 'none', { sw: 9, stroke: o.belt || '#13b5a7' }) + path(`M-16 ${shY - 9} Q0 ${shY + 12} 16 ${shY - 9}`, 'none', { sw: 4 }) + '</g>';
  } else {
    g += path(`M-40 ${shY - 6} Q0 ${shY - 16} 40 ${shY - 6} L38 ${hipY + 8} Q0 ${hipY + 14} -38 ${hipY + 8} Z`, shirt);
    g += path(`M-15 ${shY - 9} L0 ${shY + 9} L15 ${shY - 9}`, 'none', { sw: 4 });
  }
  if (o.armsFront) g += arm('L');
  // head
  let hd = circ(0, headY, 88, skin, { sw: 5.5 });
  if (o.tudung) {
    hd += path(`M-94 ${headY + 14} Q-104 ${headY - 110} 0 ${headY - 108} Q104 ${headY - 110} 94 ${headY + 14} Q74 ${headY - 58} 0 ${headY - 60} Q-74 ${headY - 58} -94 ${headY + 14} Z`, o.tudung, { sw: 4 });
    hd += path(`M-60 ${headY + 66} Q0 ${headY + 116} 60 ${headY + 66} L70 ${headY + 100} Q0 ${headY + 140} -70 ${headY + 100} Z`, o.tudung, { sw: 4 });
  } else if (girl) {
    hd += path(`M-90 ${headY + 10} Q-98 ${headY - 106} 0 ${headY - 100} Q98 ${headY - 106} 92 ${headY + 20} Q86 ${headY - 40} ${ff * 34 + 24} ${headY - 56} Q${ff * 10 - 10} ${headY - 30} ${ff * 10 - 56} ${headY - 50} Q-78 ${headY - 40} -90 ${headY + 10} Z`, hc, { sw: 4 });
    hd += path(`M-50 ${headY - 82} Q0 ${headY - 96} 46 ${headY - 84}`, 'none', { sw: 5, stroke: 'rgba(255,255,255,.28)' });
    for (const k of [-1, 1]) hd += circ(k * 86, headY + 40, 13, 'none', { sw: 4.5, stroke: '#e0a526' });
  } else {
    hd += path(`M-87 ${headY - 6} Q-94 ${headY - 104} -4 ${headY - 98} Q84 ${headY - 102} 88 ${headY - 14} Q72 ${headY - 58} 20 ${headY - 64} Q-40 ${headY - 70} -87 ${headY - 6} Z`, '#232323', { sw: 4 });
  }
  hd += faceFeat(o, ff, 0, headY, 1);
  if (o.sweat) hd += path(`M${f * -66} ${headY - 64} q13 18 0 28 q-13 -10 0 -28 Z`, '#5fb8f0', { sw: 3.5 }) + path(`M${f * 74} ${headY - 30} q10 14 0 22 q-10 -8 0 -22 Z`, '#5fb8f0', { sw: 3 });
  const bob = o.bounce ? Math.abs(Math.sin(TG * 7)) * -8 : 0;
  const jit = o.tremble ? Math.sin(TG * 57) * 2.5 : 0;
  g += G(`translate(${n(jit)} ${n(bob)}) rotate(${n(f * pose.tilt)} 0 ${shY})`, hd);
  g += arm('R');
  const sx = o.spin === undefined ? 1 : o.spin;
  return G(`translate(${n(o.x)} ${n(y0)}) scale(${(s * sx).toFixed(4)} ${s})`, g);
}

function actor(a, t) {
  let front = !!a.front, x = a.x, face = a.face || 1, pose = a.pose || 'stand', prev = pose, poseAt = -9, expr = a.expr || 'neutral', sweat = !!a.sweat, walkPh, sit = !!a.sit, tears = !!a.tears, tremble = !!a.tremble, camo = a.camo || 0, camoAt = -9, camoFrom = camo;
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
    if (k.tears !== undefined) tears = k.tears;
    if (k.front !== undefined) front = k.front;
    if (k.tremble !== undefined) tremble = k.tremble;
    if (k.camo !== undefined) { camoFrom = lerp(camoFrom, camo, clamp((k.at - camoAt) / .6)); camo = k.camo; camoAt = k.at; }
  }
  const kb = eout(P(t, poseAt, .22));
  const blink = ((t + (a.blinkOff || 0)) % 3.1) < .12;
  let wiggle = 0;
  if (pose === 'wave' || a.wiggleBoth) wiggle = Math.sin(t * 16) * 18;
  if (pose === 'rage') wiggle = Math.sin(t * 30) * 10;
  const tk = a.who ? talk(a.who) : 0;
  const cm = lerp(camoFrom, camo, eio(clamp((t - camoAt) / .6)));
  return person({ ...a, front, x, face, pose: blendPose(prev, pose, kb), expr, sweat, walkPh, blink, wiggle, wiggleBoth: pose === 'wave' || pose === 'rage', sit, tears, tremble, tk, camo: cm });
}
const ECAH = { girl: true, outfit: 'casual', shirt: '#b388ff', pants: '#3f6fb5', who: 'E' };
const ECAH_DRESS = { girl: true, outfit: 'dress', pattern: true, who: 'E' };
const ABANG = { shirt: '#2f7fd8', who: 'BF' };
const MAK = { girl: true, outfit: 'dress', bounce: false, shirt: '#8e5cc8', tudung: '#f6c6da', belt: '#ffd43b', shoe: '#7a4a2a' };

// ---------- floral fabric (the dress = the curtain) ----------
function patTile() {
  let g = rect(0, 0, 160, 160, '#ff7a3d', { stroke: 'none' });
  for (const [x, y, r] of [[40, 40, 0], [120, 120, 36]]) {
    let fl = ell(26, 18, 18, 8, '#2e9e5b', { sw: 2.5, extra: 'transform="rotate(30 26 18)"' }) + ell(-24, -20, 18, 8, '#2e9e5b', { sw: 2.5, extra: 'transform="rotate(30 -24 -20)"' });
    for (let i = 0; i < 5; i++) fl += G(`rotate(${i * 72})`, ell(0, -15, 10, 15, '#12b3a6', { sw: 2.5 }));
    fl += circ(0, 0, 8, '#ffe14d', { sw: 2.5 });
    g += G(`translate(${x} ${y}) rotate(${r})`, fl);
  }
  g += circ(120, 40, 7, '#fff', { stroke: 'none' }) + circ(40, 120, 7, '#fff', { stroke: 'none' }) + circ(100, 70, 4, '#ffe14d', { stroke: 'none' }) + circ(60, 92, 4, '#ffe14d', { stroke: 'none' });
  return g;
}
const PAT = (id, tr = '') => `<pattern id="${id}" patternUnits="userSpaceOnUse" width="160" height="160" ${tr ? `patternTransform="${tr}"` : ''}>${patTile()}</pattern>`;
const FLO = 'url(#flo)';

// cloth held at its top-left corner (hx,hy). k = sleeves 0..1, b = buttons 0..1, z = zip glint 0..1
function cloth(hx, hy, w, h, rot, k = 0, b = 0, z = 0) {
  let g = '';
  if (k > 0) for (const sd of [-1, 1]) {
    const x0 = sd < 0 ? 0 : w;
    g += path(`M${x0} 30 L${x0 + sd * 90 * k} ${30 + 40 * k} L${x0 + sd * 70 * k} ${30 + 120 * k} L${x0} 130 Z`, FLO, { sw: 5 });
  }
  g += rect(0, 0, w, h, FLO, { sw: 6, rx: 6 });
  for (const fx of [w * .33, w * .66]) g += line(fx, 8, fx + 6, h - 8, 'rgba(0,0,0,.16)', 7);
  g += line(8, h * .5, w - 8, h * .5 + 4, 'rgba(0,0,0,.12)', 6);
  // zip down the top middle
  const zx = w / 2;
  g += line(zx, 4, zx, 110, '#c9c9c9', 8) + line(zx, 4, zx, 110, INK, 2);
  for (let y = 12; y < 108; y += 10) g += line(zx - 6, y, zx + 6, y, '#8a8a8a', 3);
  g += rect(zx - 9, 96, 18, 22, '#d9d9d9', { rx: 4, sw: 3 });
  if (z > 0) g += sparkle(zx + 26, 40, 1.2 * z, TG, 0, '#fff');
  if (b > 0) for (let i = 0; i < 3; i++) { const p = back(clamp(b * 3 - i)); if (p > 0) g += circ(zx, 150 + i * 55, 14 * p, '#ffd43b', { sw: 4 }) + circ(zx - 4, 146 + i * 55, 2.5 * p, INK, { stroke: 'none' }) + circ(zx + 4, 154 + i * 55, 2.5 * p, INK, { stroke: 'none' }); }
  return G(`translate(${n(hx - 18)} ${n(hy - 14)}) rotate(${n(rot)} 18 14)`, g);
}
// dress hanging from its left shoulder at (hx,hy)
function dressProp(hx, hy, s, rot = 0) {
  const d = 'M-40 0 Q0 18 40 0 L64 8 L92 66 L60 80 L48 56 L50 150 L112 330 Q0 360 -112 330 L-50 150 L-48 56 L-60 80 L-92 66 L-64 8 Z';
  const g = path(d, FLO, { sw: 6 }) + path('M-48 150 Q0 162 48 150', 'none', { sw: 10, stroke: '#13b5a7' }) + path('M-18 2 Q0 26 18 2', 'none', { sw: 4 });
  return G(`translate(${n(hx)} ${n(hy)}) rotate(${n(rot)}) scale(${s}) translate(62 6)`, g);
}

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
function crossMark(x, y, s = 1) { return G(`translate(${x} ${y}) scale(${s})`, circ(0, 0, 24, '#e5484d', { sw: 4.5 }) + line(-9, -9, 9, 9, '#fff', 6) + line(9, -9, -9, 9, '#fff', 6)); }
function checkMark(x, y, s = 1) { return G(`translate(${x} ${y}) scale(${s})`, circ(0, 0, 26, '#22b45a', { sw: 4.5 }) + pl([[-12, 1], [-3, 11], [13, -9]], '#fff', 7)); }
function banner(x, y, w, h, fill, rot, inner) { return G(`rotate(${rot} ${x + w / 2} ${y + h / 2})`, rect(x + 10, y + 12, w, h, 'rgba(0,0,0,.25)', { rx: 22, stroke: 'none' }) + rect(x, y, w, h, fill, { rx: 22, sw: 7 }) + inner); }
const BIG = (x, y, s, size, fill, o = {}) => txt(x, y, s, { size, weight: 800, fill, anchor: 'middle', font: 'Baloo', stroke: o.stroke || INK, sw: o.sw || 12, extra: o.extra });
function headline(t, at, l1, l2, fill = '#e5262d', c1 = '#fff', c2 = '#ffd43b', rot = -3, out = 99, s1 = 108) {
  if (t < at || t > out + .25) return '';
  const sh = shake(t, at + .05, .45, 9);
  const g = slamAt(t, at, 540, 300, banner(55, l2 ? 165 : 190, 970, l2 ? 270 : 200, fill, rot,
    BIG(540, l2 ? 278 : 322, l1, l2 ? s1 : 112, c1) + (l2 ? BIG(540, 392, l2, 70, c2, { sw: 10 }) : '')));
  return op(1 - P(t, out, .25), G(`translate(${n(sh)} 0)`, g));
}
function sunburst(t, cx, cy, c1, c2, speed = 8) {
  let rays = '';
  for (let i = 0; i < 18; i++) { const a = rad(i * 20), b = rad(i * 20 + 10); rays += `<path d="M0 0 L${n(Math.cos(a) * 2200)} ${n(Math.sin(a) * 2200)} L${n(Math.cos(b) * 2200)} ${n(Math.sin(b) * 2200)} Z" fill="${c2}"/>`; }
  return rect(0, 0, W, H, c1, { stroke: 'none' }) + G(`translate(${cx} ${cy}) rotate(${n(t * speed)})`, rays);
}
function rain(t, x0, x1, y0, y1, k = 1) {
  let g = '';
  for (let i = 0; i < 22 * k; i++) {
    const x = x0 + ((i * 97) % (x1 - x0)), p = ((t * 1.6 + i * .37) % 1), y = y0 + p * (y1 - y0);
    g += line(x, y, x - 8, y + 40, 'rgba(160,200,255,.8)', 5);
  }
  return g;
}
function speechTag(x, y, s, fill, rot = 0, w = 300) {
  return G(`rotate(${rot} ${x} ${y})`, rect(x - w / 2, y - 50, w, 100, fill, { rx: 50, sw: 6 }) + txt(x, y + 18, s, { size: 50, weight: 800, anchor: 'middle', fill: '#fff', font: 'Baloo', stroke: INK, sw: 8 }));
}
function box(cx, s = 1, open = 1) { // cardboard parcel on the floor
  let g = rect(-120, -170, 240, 170, '#c98d4b', { sw: 6, rx: 4 });
  g += rect(-120, -170, 240, 30, '#b77a3a', { sw: 0, stroke: 'none' });
  g += rect(-40, -120, 120, 70, '#fff', { rx: 6, sw: 4 }) + line(-26, -100, 60, -100, '#999', 4) + line(-26, -84, 40, -84, '#999', 4) + line(-26, -68, 52, -68, '#999', 4);
  g += txt(-100, -20, 'FRAGILE', { size: 26, weight: 800, fill: '#e5262d', font: 'Baloo' });
  g += path(`M-120 -170 L${n(-120 - 70 * open)} ${n(-170 - 60 * open)} L${n(-40 - 70 * open)} ${n(-170 - 60 * open)} L-40 -170 Z`, '#d9a262', { sw: 5 });
  g += path(`M120 -170 L${n(120 + 70 * open)} ${n(-170 - 60 * open)} L${n(40 + 70 * open)} ${n(-170 - 60 * open)} L40 -170 Z`, '#d9a262', { sw: 5 });
  return G(`translate(${n(cx)} ${FLOOR}) scale(${s})`, g);
}
function steam(cx, cy, t, s = 1) {
  let g = '';
  for (let i = 0; i < 6; i++) {
    const p = (t * 1.6 + i / 6) % 1, sd = i % 2 ? 1 : -1;
    g += op((1 - p) * .9, circ(cx + sd * (70 + p * 60) * s, cy - p * 150 * s, (14 + p * 26) * s, '#f2f2f2', { sw: 4 }));
  }
  return g;
}
function vein(x, y, s) {
  return G(`translate(${n(x)} ${n(y)}) scale(${s.toFixed(3)})`, path('M-26 -8 Q-8 -8 -8 -26 M8 -26 Q8 -8 26 -8 M26 8 Q8 8 8 26 M-8 26 Q-8 8 -26 8', 'none', { sw: 8, stroke: '#e5262d' }));
}
function magnifier(hx, hy, glint) {
  return line(hx, hy, hx + 34, hy - 34, '#6b4226', 12) + circ(hx + 60, hy - 60, 40, 'rgba(190,235,255,.45)', { sw: 8 }) + path(`M${hx + 40} ${hy - 76} Q${hx + 52} ${hy - 88} ${hx + 70} ${hy - 86}`, 'none', { sw: 5, stroke: '#fff' }) + (glint ? sparkle(hx + 98, hy - 98, .8, TG, 1, '#fff') : '');
}
function thoughtBubble(cx, cy, s, inner) {
  let g = '';
  for (const [x, y, r] of [[-110, 20, 70], [-40, -40, 85], [60, -40, 85], [120, 30, 70], [40, 80, 80], [-60, 80, 75]]) g += circ(x, y, r, '#fff', { sw: 6 });
  for (const [x, y, r] of [[-60, 80, 75], [40, 80, 80], [-110, 20, 70], [120, 30, 70], [-40, -40, 85], [60, -40, 85]]) g += circ(x, y, r - 6, '#fff', { stroke: 'none' });
  g += circ(-150, 190, 22, '#fff', { sw: 5 }) + circ(-185, 240, 13, '#fff', { sw: 4 });
  return G(`translate(${n(cx)} ${n(cy)}) scale(${s.toFixed(3)})`, g + inner);
}
function calendar(cx, cy, s, crossed) {
  let g = rect(-130, -120, 260, 240, '#fff', { rx: 18, sw: 6 }) + rect(-130, -120, 260, 60, '#e5262d', { rx: 18, sw: 6 }) + rect(-126, -80, 252, 22, '#e5262d', { stroke: 'none' });
  g += txt(0, -77, '14 HARI', { size: 40, weight: 800, anchor: 'middle', fill: '#fff', font: 'Baloo' });
  for (let i = 0; i < 14; i++) {
    const x = -100 + (i % 5) * 50, y = -30 + Math.floor(i / 5) * 50;
    g += rect(x - 18, y - 18, 36, 36, '#f4f4f4', { rx: 6, sw: 3 });
    if (i < crossed) g += line(x - 12, y - 12, x + 12, y + 12, '#e5262d', 5) + line(x + 12, y - 12, x - 12, y + 12, '#e5262d', 5);
  }
  return G(`translate(${n(cx)} ${n(cy)}) scale(${s.toFixed(3)}) rotate(-6)`, g);
}
function arrow(x, y, s, rot) {
  return G(`translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${s})`, path('M0 0 L-70 -60 L-70 -28 L-190 -28 L-190 28 L-70 28 L-70 60 Z', '#ffd43b', { sw: 7 }));
}
function camFlash(x, y, p) {
  if (p <= 0 || p >= 1) return '';
  const r = 40 + p * 220;
  return op((1 - p) * .95, circ(x, y, r, 'url(#flashG)', { stroke: 'none' }) + G(`translate(${x} ${y}) scale(${(1 + p * 2).toFixed(2)})`, path('M0 -60 L10 -10 L60 0 L10 10 L0 60 L-10 10 L-60 0 L-10 -10 Z', '#fff', { stroke: 'none' })));
}
function swatch(x, y, label, color) {
  return card(x - 170, y - 110, 340, 220, rect(x - 140, y - 85, 280, 120, FLO, { rx: 12, sw: 4 }) + txt(x, y + 82, label, { size: 44, weight: 800, anchor: 'middle', font: 'Baloo', fill: color }));
}

// ---------- backgrounds ----------
function room(t, dark = 0) { // Ecah's living room
  let g = rect(0, 0, W, H, '#fff1dc', { stroke: 'none' });
  for (let x = 0; x < W; x += 120) g += rect(x, 0, 60, FLOOR, '#ffe8c9', { stroke: 'none' });
  g += rect(90, 470, 360, 340, '#bfe6ff', { rx: 14, sw: 7 }) + circ(360, 560, 40, '#ffe27a', { sw: 0, stroke: 'none' });
  g += rect(120, 680, 70, 130, '#9cc9e8', { stroke: 'none' }) + rect(210, 630, 80, 180, '#8dbde0', { stroke: 'none' }) + rect(320, 700, 90, 110, '#9cc9e8', { stroke: 'none' });
  g += line(270, 470, 270, 810, INK, 6) + rect(90, 470, 360, 340, 'none', { rx: 14, sw: 7 });
  g += rect(640, 540, 170, 130, '#fff', { rx: 8, sw: 6 }) + heartPath(725, 615, 1, '#ff6fa5', { sw: 4 });
  g += rect(850, 600, 120, 90, '#fff', { rx: 8, sw: 6 }) + path('M865 675 L900 630 L925 655 L945 635 L960 675 Z', '#7ed88a', { sw: 3 });
  // plant
  g += rect(960, FLOOR - 140, 80, 140, '#e07a5f', { rx: 10, sw: 5 });
  for (const a of [-40, -15, 10, 35]) g += G(`rotate(${a + Math.sin(t * 2 + a) * 3} 1000 ${FLOOR - 140})`, ell(1000, FLOOR - 230, 22, 80, '#3fa34d', { sw: 4 }));
  g += rect(-10, FLOOR, W + 20, H - FLOOR + 10, '#d9a77c', { sw: 6 });
  for (let x = -40; x < W; x += 160) g += line(x, FLOOR, x + 120, H, '#c48f63', 4);
  if (dark) g += op(dark, rect(0, 0, W, H, '#14203d', { stroke: 'none' }));
  return g;
}
function makHouse(t, curtainOnly) { // big window with floral curtains (same fabric!)
  let g = '';
  if (!curtainOnly) {
    g += rect(0, 0, W, H, '#f6ead2', { stroke: 'none' });
    for (let x = 0; x < W; x += 90) g += line(x + 45, 0, x + 45, FLOOR, '#ecdcbc', 10);
    // door on the left
    g += rect(-10, 560, 170, FLOOR - 560, '#9c6b45', { sw: 6 }) + rect(10, 590, 130, 300, '#b07e55', { rx: 6, sw: 4 }) + circ(135, 1000, 9, '#ffd43b', { sw: 3 });
    // photo frame + clock
    g += rect(220, 520, 160, 120, '#fff', { rx: 8, sw: 6 }) + circ(300, 580, 30, '#ffc2d8', { sw: 4 });
    g += rect(-10, FLOOR, W + 20, H - FLOOR + 10, '#b57f55', { sw: 6 });
    for (let x = -40; x < W; x += 160) g += line(x, FLOOR, x + 120, H, '#9e6b45', 4);
    g += rect(430, 300, 640, 40, '#7a4a2a', { rx: 12, sw: 6 });
  }
  // curtains: 2 panels, floor length, pattern in world space
  let c = rect(450, 330, 610, FLOOR - 330 + 4, FLO, { sw: 6 });
  for (let x = 450; x < 1060; x += 61) c += rect(x, 330, 30, FLOOR - 330, 'rgba(0,0,0,.07)', { stroke: 'none' });
  c += line(755, 330, 755, FLOOR, 'rgba(0,0,0,.25)', 5);
  for (let x = 470; x < 1060; x += 61) c += circ(x, 336, 10, '#d9a93c', { sw: 3 });
  return g + c;
}

// ---------- captions (word-synced, filled in by build.py) ----------
const CAPW = /*CAPW*/[]; // [start, end, word, chunkId, who]
const HOT = { E: '#ff9ccc', BF: '#8fd0ff' };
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

// ---------- camera + scenes ----------
const SFX = [];
const sfx = (t, type) => SFX.push({ t, type });
const flash = (t, at, c = '#fff', d = .22) => (t >= at && t < at + d) ? op(1 - P(t, at, d), rect(0, 0, W, H, c, { stroke: 'none' })) : '';
const env = (t, a, b, din = .25, dout = .35) => eio(P(t, a, din)) * (1 - eio(P(t, b, dout)));
function cam(inner, k, fx, fy, z) { // move the camera toward (fx,fy) and zoom to z, by k (0..1)
  if (k <= .001) return inner;
  const zz = lerp(1, z, k), cx = lerp(540, fx, k), cy = lerp(960, fy, k);
  return G(`translate(540 960) scale(${zz.toFixed(4)}) translate(${n(-cx)} ${n(-cy)})`, inner);
}
const HEAD = (x, s) => FLOOR - 378 * s; // y of a standing actor's head

function scene1(t, s0) { // parcel: "kain langsir?!" (shock, frustration)
  const l1 = LS(1, s0), l2 = LS(2, s0), l3 = LS(3, s0), wDress = WS(2, 'dress', s0), wKain = WS(2, 'kain', s0), e3 = LE(3, s0);
  sfx(0, 'open'); sfx(.05, 'whoosh'); sfx(l1, 'boom'); sfx(l1 + .02, 'gasp'); sfx(wDress, 'pop'); sfx(wKain, 'scratch'); sfx(wKain + .05, 'slam'); sfx(l3, 'stomp'); sfx(l3 + .05, 'impact'); sfx(e3 - .1, 'boing');
  const EX = 360, ES = 1.3;
  let w = room(t);
  w += box(880, 1.05, eout(P(t, 0, .4)));
  // cloth floating out of the box before she grabs it
  if (t < l2) {
    const p = eout(P(t, .05, .6)), hgt = 40 + 300 * p;
    w += G(`translate(0 ${n(Math.sin(t * 5) * 6)})`, cloth(740, FLOOR - 190 - hgt, 300, hgt, -4));
    if (t > l1) for (const [sx, sy, ph] of [[700, 900, 0], [1010, 980, 2]]) w += sparkle(sx, sy, .9, t, ph);
  }
  const dropped = t > l3 + .15;
  if (dropped) { const p = eout(P(t, l3 + .15, .3)); w += G(`translate(760 ${FLOOR}) scale(1 ${n(p)})`, path('M-200 0 Q-180 -70 -90 -60 Q-40 -110 30 -70 Q110 -100 170 -40 Q210 -20 200 0 Z', FLO, { sw: 6 })); }
  w += actor({ ...ECAH, x: EX, s: ES, face: 1, pose: 'surprised', expr: 'shock', blinkOff: .3,
    holdR: (hx, hy) => t >= l2 && !dropped ? cloth(hx, hy, 300, 340, 4 + Math.sin(t * 3) * 2) : '',
    keys: [{ at: l2, pose: 'hold_out', expr: 'angry' }, { at: l3, pose: 'rage', expr: 'angry', tremble: true }] }, t);
  if (t > l3) { const hy = HEAD(EX, ES); w += steam(EX, hy - 40, t, 1.2) + vein(EX + 120, hy - 110, 1 + .15 * Math.sin(t * 14)); }
  // camera: punch in on the gasp, pull back for the cloth, shake when she rages
  const kIn = env(t, l1, l2 - .15, .14, .3);
  let g = cam(w, kIn, EX + 40, HEAD(EX, ES) + 60, 1.75);
  g = G(`translate(${n(shake(t, l3, e3 - l3, 14))} ${n(shake(t + .3, l3, e3 - l3, 8))})`, g);
  if (t > l3) g += op(.18 + .08 * Math.sin(t * 20), rect(0, 0, W, H, '#ff2d2d', { stroke: 'none' }));
  if (t > l1 && t < l2) g += popAt(t, l1 + .05, 800, 560, BIG(800, 600, 'HAH?!', 170, '#ffd43b', { sw: 14, extra: 'transform="rotate(8 800 560)"' }), .25);
  if (t > wDress && t < l3) g += popAt(t, wDress, 280, 540, card(70, 470, 420, 140, txt(250, 525, 'ORDER:', { size: 40, weight: 800, anchor: 'middle', font: 'Baloo', fill: '#777' }) + txt(250, 585, 'DRESS', { size: 64, weight: 800, anchor: 'middle', font: 'Baloo', fill: '#ff4f93' }) + checkMark(445, 540, 1.2)));
  if (t > wKain && t < l3) g += popAt(t, wKain, 800, 540, card(590, 470, 420, 140, txt(770, 525, 'DAPAT:', { size: 40, weight: 800, anchor: 'middle', font: 'Baloo', fill: '#777' }) + txt(770, 585, 'LANGSIR', { size: 64, weight: 800, anchor: 'middle', font: 'Baloo', fill: '#e5262d' }) + crossMark(965, 540, 1.2)));
  g += headline(t, wKain, 'KAIN LANGSIR?!', null, '#e5262d', '#fff', '#fff', -3, l3 - .05);
  g += headline(t, l3, 'SELLER!!!', 'siap kau...', '#1b1b1b', '#ff4d4d', '#fff', 2);
  g += flash(t, l1, '#fff', .2);
  return g;
}

function scene2(t, s0) { // heartbroken
  const l4 = LS(4, s0), l5 = LS(5, s0), wMak = WS(4, 'bakal', s0), wDua = WS(5, 'dua', s0), wHati = WS(5, 'sampai', s0);
  sfx(0, 'whoosh'); sfx(.1, 'wahwah'); sfx(wMak, 'pop'); sfx(wMak + .1, 'thud'); sfx(wDua, 'pop'); sfx(wDua + .2, 'tick3'); sfx(wHati, 'crack');
  const EX = 520, ES = 1.35;
  let w = room(t, .78);
  w += rain(t, 95, 445, 480, 800, .5);
  w += `<path d="M330 -20 L750 -20 L1000 ${FLOOR + 40} L80 ${FLOOR + 40} Z" fill="url(#spot)"/>`;
  // sofa
  w += rect(220, FLOOR - 260, 640, 150, '#5b4b8a', { rx: 40, sw: 6 }) + rect(190, FLOOR - 170, 700, 120, '#6d5aa3', { rx: 34, sw: 6 }) + rect(230, FLOOR - 52, 30, 52, '#3a2f5c', { sw: 4 }) + rect(820, FLOOR - 52, 30, 52, '#3a2f5c', { sw: 4 });
  const crying = t > wHati;
  w += actor({ ...ECAH, x: EX, s: ES, sit: true, face: 1, pose: 'sit_hug', expr: 'sad', tears: true, tremble: true, blinkOff: .5,
    holdR: (hx, hy) => !crying ? G(`translate(${n(hx)} ${n(hy)})`, path('M-70 -20 Q-90 60 -40 90 Q20 110 70 80 Q100 30 60 -30 Q0 -50 -70 -20 Z', FLO, { sw: 5 })) : '',
    keys: [{ at: wHati, pose: 'sit_cry', expr: 'cry' }] }, t);
  if (crying) w += G(`translate(${EX + 60} ${FLOOR - 100})`, path('M-90 -10 Q-70 -60 0 -50 Q80 -60 100 -10 Q60 20 -90 -10 Z', FLO, { sw: 5 }));
  // slow push-in on her face
  const kIn = eio(P(t, 0, LE(5, s0)));
  let g = cam(w, kIn, EX + 40, FLOOR - 330 * ES + 40, 1.28);
  if (t > wMak) g += popAt(t, wMak, 800, 640, thoughtBubble(800, 640, .95,
    person({ ...MAK, x: 0, y: 160, s: .55, face: -1, front: true, pose: POSES.hips, expr: 'serious', tk: 0 }) +
    rect(40, -110, 150, 56, '#e5262d', { rx: 14, sw: 4 }) + txt(115, -70, '8 MLM', { size: 34, weight: 800, anchor: 'middle', fill: '#fff', font: 'Baloo' })), .35);
  if (t > wDua) g += popAt(t, wDua, 230, 640, calendar(230, 640, .9, Math.floor(clamp((t - wDua - .2) / .8) * 14)), .35);
  if (crying) { const sp = eout(P(t, wHati, .5)); g += G(`translate(0 ${n(Math.sin(t * 3) * 8)})`, brokenHeart(860, 1060, 1.8, sp)); }
  g += headline(t, .1, 'HABIS LAH AKU...', null, '#3d5a99', '#fff', '#fff', -2, wHati - .05);
  g += headline(t, wHati, 'SAMPAI HATI...', 'huhuhu', '#3d5a99', '#fff', '#8fd0ff', 2);
  g += flash(t, 0, '#000', .25);
  return g;
}

function scene3(t, s0) { // suspicious -> it IS a dress
  const l6 = LS(6, s0), l7 = LS(7, s0), l8 = LS(8, s0), wZip = WS(6, 'zip', s0), wLengan = WS(7, 'lengan', s0), wButang = WS(7, 'butang', s0), wDress = WS(8, 'dress', s0);
  sfx(0, 'whoosh'); sfx(.05, 'suspense'); sfx(wZip, 'tick3'); sfx(wZip + .1, 'sparkle'); sfx(wLengan, 'pop'); sfx(wLengan + .15, 'boing'); sfx(wButang, 'pop'); sfx(wButang + .12, 'pop'); sfx(wButang + .24, 'pop');
  sfx(l8, 'impact'); sfx(l8 + .05, 'gasp'); sfx(wDress - .2, 'whoosh'); sfx(wDress, 'shine'); sfx(wDress + .3, 'chime');
  const EX = 330, ES = 1.3;
  let w = room(t);
  const spinA = wDress - .25, spin = P(t, spinA, .5), isDress = spin >= .5;
  const sl = eout(P(t, wLengan, .4)), bt = P(t, wButang, .6), zg = env(t, wZip, l7 + .3, .2, .3);
  w += actor({ ...ECAH, x: EX, s: ES, face: 1, pose: 'inspect', expr: 'suspicious', blinkOff: .2,
    holdR: (hx, hy) => {
      const sx = spin > 0 && spin < 1 ? Math.abs(Math.cos(spin * Math.PI)) : 1;
      const inner = isDress ? dressProp(hx, hy, 1.15) : cloth(hx, hy, 300, 340, 3, sl, bt, zg);
      return G(`translate(${n(hx)} 0) scale(${sx.toFixed(3)} 1) translate(${n(-hx)} 0)`, inner);
    },
    holdL: (hx, hy) => t < l8 ? magnifier(hx, hy, t > wZip && t < l7) : '',
    keys: [{ at: l8, pose: 'surprised', expr: 'shock' }, { at: wDress + .1, pose: 'hold_out', expr: 'happy' }] }, t);
  if (isDress) for (let i = 0; i < 7; i++) { const a = t * 1.5 + i * .9; w += sparkle(660 + Math.cos(a) * 230, 1000 + Math.sin(a) * 260, .9 + (i % 3) * .25, t, i, i % 2 ? '#ffd43b' : '#fff'); }
  // camera: zoom to the zip, back out for sleeves & buttons, punch on the reveal
  const kZip = env(t, wZip - .1, l7 + .2, .3, .4);
  const kRev = env(t, l8, wDress - .1, .15, .3);
  let g = cam(w, kZip, 560, 1000, 1.7);
  g = cam(g, kRev, EX + 40, HEAD(EX, ES) + 60, 1.6);
  if (t < l8) g += op(.35, `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#vig)"/>`);
  if (t > wZip && t < l7 + .2) g += popAt(t, wZip, 830, 640, speechTag(830, 640, 'ZIP?!', '#6b3fb5', 6), .25);
  if (t > wLengan && t < l8) for (const [qx, qy, r, d] of [[780, 600, -10, 0], [900, 560, 12, .15], [1000, 640, -6, .3]]) g += popAt(t, wLengan + d, qx, qy, BIG(qx, qy + 40, '?', 130, '#ffd43b', { sw: 10, extra: `transform="rotate(${r} ${qx} ${qy})"` }), .25);
  g += headline(t, .05, 'EH... KEJAP!', null, '#6b3fb5', '#fff', '#fff', -2, l8 - .05);
  g += headline(t, wDress, 'RUPANYA', 'MEMANG DRESS!', '#22b45a', '#fff', '#ffef5c', 2);
  g += flash(t, wDress, '#fff', .3);
  return g;
}

function scene4(t, s0) { // glamour
  const l9 = LS(9, s0), l10 = LS(10, s0), wC = WS(10, 'cantik', s0), wA = WS(10, 'anggun', s0), wM = WS(10, 'macam', s0), wMak = WS(10, 'mak', s0), wConf = WS(10, 'confirm', s0);
  const FL = [.5, 1.1, 1.7, wC + .1, wA + .2, wM + .2, wM + .5, wConf + .1, wConf + .4];
  sfx(0, 'whoosh'); sfx(.05, 'sparkle'); sfx(.3, 'shine'); for (const f of FL) sfx(f, 'shutter');
  sfx(wC, 'pop'); sfx(wA, 'pop'); sfx(wM, 'pop'); sfx(wMak, 'aww'); sfx(wConf, 'slam');
  let g = sunburst(t, 540, 900, '#ffcf8a', '#ffb36b', 10);
  g += rect(-10, FLOOR, W + 20, H - FLOOR + 10, '#d94f7a', { sw: 6 }) + rect(300, FLOOR, 480, H - FLOOR, '#ff6f9a', { sw: 5 });
  g += `<path d="M360 -20 L720 -20 L940 ${FLOOR + 40} L140 ${FLOOR + 40} Z" fill="url(#spot)"/>`;
  for (let i = 0; i < 10; i++) { const a = t * .5 + i * .63; g += sparkle(540 + Math.cos(a) * (430 + (i % 3) * 30), 900 + Math.sin(a * 1.2) * 450, .7 + (i % 3) * .2, t, i, i % 2 ? '#fff' : '#ffd43b'); }
  const spinIn = P(t, 0, .6), sp = spinIn < 1 ? Math.cos(spinIn * Math.PI * 3) : 1;
  let w = actor({ ...ECAH_DRESS, x: 540, s: 1.5, face: 1, front: true, pose: 'glam', expr: 'proud', spin: sp, blinkOff: .8,
    keys: [{ at: l9, pose: 'point_self' }, { at: wC, pose: 'glam', expr: 'happy' }, { at: wA, pose: 'hair_flip', expr: 'proud' }, { at: wM, pose: 'kiss', expr: 'wink' }, { at: wMak, pose: 'clasp', expr: 'love' }] }, t);
  if (t > wMak) for (let i = 0; i < 6; i++) { const p = ((t - wMak) * .7 + i / 6) % 1; w += op(1 - p, heartPath(540 + Math.sin(i * 2.1 + t) * 260, 900 - p * 500, .6 + (i % 2) * .3, '#ff3d7f', { sw: 4 })); }
  const z = lerp(1.12, 1, eio(P(t, 0, LE(10, s0))));
  g += cam(w, 1, 540, 960 + (z - 1) * 300, z);
  for (let i = 0; i < FL.length; i++) { const p = P(t, FL[i], .35); const x = i % 2 ? 960 : 120, y = 640 + (i * 137) % 520; g += camFlash(x, y, p); }
  const items = [[wC, 'CANTIK'], [wA, 'ANGGUN'], [wM, 'MACAM ARTIS']];
  items.forEach(([at, s], i) => { if (t > at && t < wMak + .2) g += popAt(t, at, 200, 600 + i * 130, card(20, 545 + i * 130, 330, 104, txt(160, 615 + i * 130, s, { size: s.length > 8 ? 40 : 52, weight: 800, anchor: 'middle', font: 'Baloo' }) + checkMark(305, 597 + i * 130, 1)), .3); });
  g += headline(t, .05, 'WAH, MELETOP!', null, '#ff4f93', '#fff', '#fff', -3, wConf - .05);
  g += headline(t, wConf, 'CONFIRM', 'TERPIKAT!', '#ffd43b', '#e5262d', '#1b1b1b', 2);
  g += flash(t, 0, '#fff', .25);
  return g;
}

function scene5(t, s0) { // flirty -> camouflaged by the curtain
  const l11 = LS(11, s0), l12 = LS(12, s0), l13 = LS(13, s0), l14 = LS(14, s0), e14 = LE(14, s0), wMana = WS(12, 'mana', s0), wNampak = WS(12, 'nampak', s0), wBaju = WS(14, 'baju', s0), wLangsir = WS(14, 'langsir', s0);
  sfx(0, 'whoosh'); sfx(.2, 'sparkle'); sfx(l11 + .3, 'aww'); sfx(l12, 'scratch'); sfx(l12 + .3, 'cricket'); sfx(wMana, 'boing'); sfx(l13, 'gasp'); sfx(l13 + .1, 'whoosh');
  sfx(l14, 'boom'); sfx(wBaju, 'slam'); sfx(wLangsir, 'impact'); sfx(e14 + .15, 'stomp'); sfx(e14 + .25, 'wahwah');
  const EX = 760, ES = 1.22, AX = 250;
  let w = makHouse(t);
  const mak = t > l14 - .1;
  if (mak) w += actor({ ...MAK, x: -90, s: 1.1, face: 1, pose: 'stand', expr: 'happy', blinkOff: .9, bounce: t > l14 + .7, keys: [{ at: l14 - .1, x: 105, dur: .7, face: 1 }, { at: l14 + .7, pose: 'laugh' }] }, t);
  w += actor({ ...ABANG, x: AX, s: ES, face: 1, pose: 'stand', expr: 'happy', blinkOff: 1.4,
    keys: [{ at: l11 + .4, expr: 'love' }, { at: l12, pose: 'search', expr: 'suspicious', face: -1 }, { at: wMana, face: 1 }, { at: wNampak, face: -1, expr: 'worried' }, { at: l13 + .6, face: 1 }, { at: l14 + .2, x: 340, dur: .5, face: 1 }, { at: l14 + .75, face: 1, pose: 'shrug' }, { at: e14 + .2, pose: 'surprised', expr: 'shock' }] }, t);
  w += actor({ ...ECAH_DRESS, x: 1250, s: ES, face: -1, pose: 'stand', expr: 'happy', blinkOff: .3, patAt: [EX, FLOOR],
    keys: [{ at: 0, x: EX, dur: 1.1, face: -1 }, { at: l11, pose: 'hair_flip', expr: 'wink' }, { at: l11 + 1.3, pose: 'kiss' }, { at: l12, pose: 'glam', expr: 'smug', camo: .9 },
      { at: l13, pose: 'wave', expr: 'shock' }, { at: l14, pose: 'hands_head', expr: 'shock' }, { at: e14 + .2, camo: 0, pose: 'surprised' }] }, t);
  if (t > l11 && t < l12) for (let i = 0; i < 5; i++) { const p = ((t - l11) * .6 + i / 5) % 1; w += op(1 - p, heartPath(lerp(EX - 100, AX + 120, p), 900 - Math.sin(p * Math.PI) * 220 + i * 18, .5 + (i % 2) * .2, '#ff3d7f', { sw: 4 })); }
  if (t > l12 && t < l14) for (const [qx, d] of [[AX - 40, 0], [AX + 50, .2], [AX + 130, .4]]) w += popAt(t, l12 + d, qx, 680, BIG(qx, 720, '?', 110, '#fff', { sw: 10 }), .25);
  // camera: gentle 2-shot, pull wide for the gag, punch in on her face, then wide again
  const kPunch = env(t, l14, wBaju - .05, .12, .25);
  let g = cam(w, 1, 560, 1000 - 60 * env(t, l12, l14, .5, .3), 1.06 - .06 * env(t, l12, l14, .5, .3));
  g = cam(g, kPunch, EX, HEAD(EX, ES) + 50, 1.8);
  if (t > l13 && t < l14) { const bob = Math.sin(t * 10) * 14; g += popAt(t, l13 + .1, 820, 620, arrow(EX + 40 + bob, 760, 1, 90) + speechTag(EX + 30, 590, 'ECAH KAT SINI!', '#e5262d', -4, 440), .3); }
  if (t > wBaju) {
    g += popAt(t, wBaju, 290, 600, swatch(290, 600, 'BAJU ECAH', '#ff4f93'), .3);
    g += popAt(t, wLangsir, 790, 600, swatch(790, 600, 'LANGSIR MAK', '#7a4a2a'), .3);
    g += popAt(t, wLangsir + .15, 540, 600, BIG(540, 640, '=', 150, '#ffd43b', { sw: 12 }), .3);
  }
  g += headline(t, l11, 'HAI ABANG~', null, '#ff4f93', '#fff', '#fff', -3, l12 - .05);
  g += headline(t, l12, 'ECAH HILANG?!', null, '#2f7fd8', '#fff', '#fff', 2, l14 - .05);
  g += headline(t, l14, 'YA ALLAH!', null, '#e5262d', '#fff', '#fff', -2, e14 + .1);
  g += headline(t, e14 + .15, 'SEDONDON', 'DENGAN LANGSIR MAK!', '#ffd43b', '#e5262d', '#1b1b1b', 2);
  if (t > e14 + .3) { const p = P(t, e14 + .3, .3); g += op(p, BIG(190, 830 - Math.abs(Math.sin(t * 8)) * 20, 'HAHAHA!', 76, '#fff', { sw: 10, extra: 'transform="rotate(-10 190 830)"' })); }
  g += flash(t, l14, '#fff', .2);
  return g;
}

const FNS = [scene1, scene2, scene3, scene4, scene5];

function frame(t) {
  SFX.length = 0; TG = t; PUID = 0;
  let body = '';
  SC.forEach(([a, b], i) => {
    if (t >= a && (t < b || i === SC.length - 1)) {
      const lt = t - a;
      const s = 1 + .06 * (1 - eout(P(lt, 0, .3)));
      body = G(`translate(540 960) scale(${s.toFixed(4)}) translate(-540 -960)`, FNS[i](lt, a));
    }
  });
  const defs = `<defs>${PAT('flo')}<radialGradient id="glow"><stop offset="0" stop-color="#fff8c2" stop-opacity=".95"/><stop offset=".6" stop-color="#ffd1e3" stop-opacity=".35"/><stop offset="1" stop-color="#ffd1e3" stop-opacity="0"/></radialGradient>
  <radialGradient id="flashG"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="1"/></radialGradient>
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
