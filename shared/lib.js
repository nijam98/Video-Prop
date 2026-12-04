'use strict';
// Stick-figure episode renderer. Pure function of time: renderAt(T) draws frame T into #stage.
const W = 1080, H = 1920, INK = '#1b1b1b', BG = '#f3f2ee';
const TL = window.TIMELINE;
const D2R = Math.PI / 180;
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const lerp = (a, b, u) => a + (b - a) * u;
const sm = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const eo = u => { u = clamp(u); return 1 - Math.pow(1 - u, 3); };
const eback = u => { u = clamp(u); const c = 1.9; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const n1 = v => Math.round(v * 10) / 10;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const RM = v => 'RM' + Math.round(v).toLocaleString('en-US');

// ---------------------------------------------------------------- keyframes
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
function mix(a, b, u) {
  if (typeof a === 'number' && typeof b === 'number') return lerp(a, b, u);
  if (Array.isArray(a) && Array.isArray(b) && a.length === b.length) return a.map((v, i) => mix(v, b[i], u));
  if (isObj(a) && isObj(b)) { const o = { ...a }; for (const k in b) o[k] = k in a ? mix(a[k], b[k], u) : b[k]; return o; }
  return u < 0.5 ? a : b;
}
function merge(a, b) {
  const o = { ...a };
  for (const k in b) o[k] = isObj(b[k]) && isObj(a[k]) ? merge(a[k], b[k]) : b[k];
  return o;
}
// keys: [[time, partialState, transitionSeconds=0.25], ...]
function anim(t, base, keys) {
  let s = base;
  for (const [kt, st, tr = 0.25] of keys) {
    if (t < kt) break;
    s = mix(s, merge(s, st), sm((t - kt) / tr));
  }
  return s;
}

// ---------------------------------------------------------------- timeline helpers
const SCN = {}; TL.scenes.forEach(s => SCN[s.n] = s);
const LINE = {}; TL.lines.forEach(l => LINE[l.id] = l);
function LN(id) { const l = LINE[id], s = SCN[l.scene]; return { s: l.start - s.start, e: l.start + l.dur - s.start, d: l.dur }; }
function talkAmt(who, T) {
  for (const l of TL.lines) {
    if (l.who !== who || T < l.start || T > l.start + l.dur) continue;
    const f = (T - l.start) * TL.env_hz, i = Math.floor(f), u = f - i;
    const a = l.env[i] || 0, b = l.env[i + 1] || 0;
    return clamp(lerp(a, b, u) * 1.15);
  }
  return 0;
}

// ---------------------------------------------------------------- svg helpers
const fmt = v => typeof v === 'number' ? n1(v) : v;
function el(tag, attrs, inner) {
  let s = '<' + tag;
  for (const k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) s += ` ${k}="${fmt(attrs[k])}"`;
  return inner === undefined ? s + '/>' : s + '>' + inner + '</' + tag + '>';
}
const g = (inner, tr, extra = {}) => el('g', { transform: tr, ...extra }, inner);
const line = (x1, y1, x2, y2, w = 7, c = INK, extra = {}) => el('line', { x1, y1, x2, y2, stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', ...extra });
const circ = (cx, cy, r, fill = '#fff', sw = 7, stroke = INK, extra = {}) => el('circle', { cx, cy, r, fill, stroke: sw ? stroke : 'none', 'stroke-width': sw, ...extra });
const ell = (cx, cy, rx, ry, fill = '#fff', sw = 7, stroke = INK, extra = {}) => el('ellipse', { cx, cy, rx, ry, fill, stroke: sw ? stroke : 'none', 'stroke-width': sw, ...extra });
const path = (d, fill = 'none', sw = 7, stroke = INK, extra = {}) => el('path', { d, fill, stroke: sw ? stroke : 'none', 'stroke-width': sw, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra });
const rect = (x, y, w, h, rx = 0, fill = '#fff', sw = 7, stroke = INK, extra = {}) => el('rect', { x, y, width: w, height: h, rx, fill, stroke: sw ? stroke : 'none', 'stroke-width': sw, ...extra });
function text(x, y, s, size, o = {}) {
  const { fill = INK, anchor = 'middle', weight = 600, font = 'Fredoka', stroke, sw = 0, op, rot, ls } = o;
  return el('text', {
    x, y, 'font-family': font, 'font-size': size, 'font-weight': weight, fill, 'text-anchor': anchor,
    stroke, 'stroke-width': sw || undefined, 'paint-order': stroke ? 'stroke' : undefined, 'stroke-linejoin': 'round',
    opacity: op, transform: rot ? `rotate(${rot} ${x} ${y})` : undefined, 'letter-spacing': ls
  }, esc(s));
}
const popT = (t, t0, d = 0.35) => t < t0 ? 0 : eback((t - t0) / d);
function pop(inner, cx, cy, k, extra = {}) {
  if (k <= 0.001) return '';
  return g(inner, `translate(${n1(cx)} ${n1(cy)}) scale(${k.toFixed(3)}) translate(${n1(-cx)} ${n1(-cy)})`, extra);
}
function card(x, y, w, h, fill = '#fff', r = 28) {
  return rect(x + 10, y + 12, w, h, r, 'rgba(0,0,0,0.18)', 0) + rect(x, y, w, h, r, fill, 7);
}
let _ctx = null;
function measure(s, size, font = 'PatrickHand', weight = 400) {
  if (!_ctx) _ctx = document.createElement('canvas').getContext('2d');
  _ctx.font = `${weight} ${size}px ${font}`;
  return _ctx.measureText(s).width;
}

// ---------------------------------------------------------------- characters
const E0 = { eye: 1, lid: 0, px: 0, py: 0, browB: 0, browF: 0, byB: 0, byF: 0, curve: 0.3, open: 0, mw: 1, happy: 0, wide: 0, sweat: 0, blush: 0, star: 0, tear: 0 };
const EX = {
  neutral: {}, smile: { curve: 0.8 },
  smug: { lid: 0.3, browB: -4, browF: 18, byB: -10, byF: 2, curve: 1, mw: 1.3 },
  sideeye: { lid: 0.5, px: 0.9, browB: -2, browF: 8, curve: -0.1, open: 0.28, mw: 0.42 },
  shock: { wide: 1, browB: -16, browF: -16, byB: -16, byF: -16, curve: 0, open: 1, mw: 0.9 },
  worried: { browB: -18, browF: -18, byB: -6, byF: -6, curve: -0.5, mw: 0.8, sweat: 1 },
  concern: { browB: -12, browF: -12, byB: -4, byF: -4, curve: -0.15, mw: 0.8 },
  happy: { happy: 1, curve: 1, open: 0.45, mw: 1.2, byB: -6, byF: -6 },
  sip: { happy: 1, curve: 0.2, mw: 0.6 },
  sad: { browB: -20, browF: -20, curve: -0.9, mw: 0.8 },
  think: { px: -0.5, py: -0.7, browB: -10, browF: 10, byF: -6, curve: -0.25, mw: 0.6 },
  deadpan: { lid: 0.62, curve: 0, mw: 0.9 },
  eager: { wide: 1, browB: -8, browF: -8, byB: -12, byF: -12, curve: 0.6, open: 0.15 },
  awkward: { px: -0.9, browB: -14, browF: -14, curve: 0.25, mw: 1.1, sweat: 1 },
  confident: { browB: 8, browF: 8, curve: 0.9, mw: 1.2, lid: 0.15 },
  ohh: { wide: 1, byB: -12, byF: -12, browB: -6, browF: -6, curve: 0, open: 0.45, mw: 0.5 },
  serious: { browB: 8, browF: 8, curve: 0, lid: 0.2, mw: 0.8 },
  lookdown: { py: 0.8, px: 0.3, curve: 0, mw: 0.7 },
  hopeful: { byB: -8, byF: -8, browB: -8, browF: -8, curve: 0.6, mw: 0.8 },
  starry: { star: 1, curve: 1, open: 0.6, mw: 1.25, byB: -12, byF: -12, browB: -6, browF: -6 },
  angry: { browB: 22, browF: 22, byB: 4, byF: 4, curve: -0.3, mw: 0.9 },
};
const ex = (n, extra = {}) => ({ ...E0, ...EX[n], ...extra });

const OUT = {
  abu: { type: 'shirt', col: '#ffffff', tie: INK },
  ali: { type: 'hoodie', col: '#d6463f', dark: '#a8302b' },
  halimah: { type: 'kurung', col: '#7e64b8', dark: '#5f4a91', tudung: '#eba2b6', tdark: '#c77d92' },
  kid: { type: 'kid', col: '#ffffff', bag: '#3d7fd9', shorts: '#2b4a8a' },
  valuer: { type: 'polo', col: '#5ea3d6' },
};
function actor(id, o) {
  return { id, outfit: id, x: 540, y: 1330, f: 1, s: 1, sit: 0, lean: 0, tilt: 0, hf: null, hb: null, ff: null, fb: null,
    expr: ex('neutral'), hold: {}, gRotF: 0, gRotB: 0, ...o };
}
function ik(S, T, l1, l2, sign) {
  let dx = T[0] - S.x, dy = T[1] - S.y, d = Math.hypot(dx, dy) || 1;
  const maxd = l1 + l2 - 0.5;
  if (d > maxd) { dx *= maxd / d; dy *= maxd / d; d = maxd; }
  const base = Math.atan2(dy, dx);
  const A = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)) * sign;
  return [{ x: S.x + l1 * Math.cos(base + A), y: S.y + l1 * Math.sin(base + A) }, { x: S.x + dx, y: S.y + dy }];
}
const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 997; return h / 997; };

function face(a, e, T, talk, o, R) {
  // features in head-local coords, forward = +x
  let out = '', s0 = '';
  const tud = o.type === 'kurung';
  const fs = tud ? 0.82 : 1, oy = tud ? 14 : 0;
  const fx = 24;
  const blink = ((T + hash(a.id) * 3.1) % 3.6) < 0.11 && !e.happy && !e.wide;
  const eyeY = -10 * fs + oy;
  const eyes = [[fx - 34 * fs, e.browB, e.byB, 1], [fx + 30 * fs, e.browF, e.byF, -1]];
  for (const [exx, brow, by, side] of eyes) {
    let s = '';
    if (e.star > 0.5) s += star(0, 0, 25 + Math.sin(T * 14) * 2, '#ffd23f', 5);
    else if (e.happy > 0.5) s += path(`M-13 5 Q0 -13 13 5`, 'none', 7);
    else if (e.wide > 0.5) {
      s += circ(0, 0, 22, '#fff', 5) + circ(e.px * 8, e.py * 8, 9.5, INK, 0);
    } else {
      const ry = 17 * (blink ? 0.08 : e.eye);
      s += ell(e.px * 6, e.py * 5, 11, Math.max(ry, 1.5), INK, 0);
      if (!blink) s += circ(e.px * 6 - 3.5, e.py * 5 - 7, 3.6, '#fff', 0);
      if (e.lid > 0.03 && !blink) {
        const ly = -19 + 36 * e.lid;
        s += rect(-18, -26, 36, ly + 26, 0, '#fff', 0) + line(-15, ly + 2 * side * 0, 15, ly, 6);
      }
    }
    // eyebrow
    const bw = brow * side;
    s += g(path('M-17 2 Q0 -7 17 2', 'none', 9), `translate(0 ${n1(-40 + by)}) rotate(${n1(bw)})`);
    out += g(s, `translate(${n1(exx)} ${n1(eyeY)}) scale(${fs})`);
  }
  if (o.type === 'polo') { // valuer: glasses + moustache
    out += circ(fx - 34, eyeY, 24, 'none', 5) + circ(fx + 30, eyeY, 24, 'none', 5) + line(fx - 10, eyeY, fx + 6, eyeY, 5);
    out += path(`M${fx - 22} 30 Q${fx - 4} 18 ${fx + 4} 28 Q${fx + 12} 18 ${fx + 30} 30 Q${fx + 4} 40 ${fx - 22} 30Z`, INK, 3);
  }
  // mouth
  const mx = fx + 6, my = 46 * fs + oy + (tud ? -4 : 0), w = 26 * e.mw * fs;
  const op = Math.max(e.open, talk * 0.95);
  if (op > 0.07) {
    const top = my + e.curve * 12 - op * 4, bot = my + e.curve * 22 + op * 46 * fs + 6;
    out += path(`M${n1(mx - w)} ${n1(my)} Q${n1(mx)} ${n1(top)} ${n1(mx + w)} ${n1(my)} Q${n1(mx)} ${n1(bot)} ${n1(mx - w)} ${n1(my)}Z`, '#3b1d1d', 6);
    if (op > 0.4) out += ell(mx, bot - 12 * op, w * 0.45, 7 * op, '#e0726b', 0);
  } else {
    out += path(`M${n1(mx - w)} ${n1(my - e.curve * 4)} Q${n1(mx)} ${n1(my + e.curve * 26)} ${n1(mx + w)} ${n1(my - e.curve * 4)}`, 'none', 7);
    if (e.curve > 0.75 && !tud) out += path(`M${mx - 8} ${my + 34} Q${mx} ${my + 40} ${mx + 8} ${my + 34}`, 'none', 5);
  }
  if (e.sweat > 0.5) out += path(`M${-R * 0.62} ${-R * 0.55} q-14 26 0 32 q14 -6 0 -32Z`, '#9ad8ff', 5);
  if (e.tear > 0.5) { const tx = fx + 30 * fs, ty = eyeY + 26 + ((T * 0.8) % 1) * 30; s0 = path(`M${n1(tx)} ${n1(ty)} q-9 16 0 20 q9 -4 0 -20Z`, '#7cc7ff', 4); out += s0; }
  if (e.blush > 0.5) out += ell(fx + 50, 30, 16, 8, '#f6a6a6', 0) + ell(fx - 52, 30, 16, 8, '#f6a6a6', 0);
  return out;
}

function headSVG(a, e, T, talk, o, R) {
  let s = '';
  if (o.type === 'kurung') {
    s += path(`M${-R - 14} 0 A${R + 14} ${R + 14} 0 0 1 ${R + 14} 0 Q${R + 26} ${R + 40} ${R * 0.55} ${R + 92} L${-R * 0.75} ${R + 92} Q${-R - 34} ${R + 46} ${-R - 14} 0Z`, o.tudung, 7);
    s += path(`M${-R * 0.2} ${R + 30} Q${R * 0.1} ${R + 60} ${-R * 0.05} ${R + 90}`, 'none', 4, o.tdark);
    s += ell(16, 16, R * 0.74, R * 0.82, '#fff', 6);
  } else {
    s += circ(0, 0, R, '#fff', 7);
  }
  s += face(a, e, T, talk, o, R);
  return s;
}

function heldProp(kind, rot, a) {
  // drawn at hand (0,0) in actor-local coords
  if (kind === 'glass') {
    return g(path('M-21 36 L-25 -40 L25 -40 L21 36Z', 'rgba(255,255,255,0.85)', 0) +
      path('M-21 36 L-24 -22 L24 -22 L21 36Z', '#c88c50', 0) + rect(-24.5, -30, 49, 10, 2, '#f3e3c6', 0) +
      path('M-21 36 L-25 -40 L25 -40 L21 36Z', 'none', 5), `rotate(${n1(rot)})`);
  }
  if (kind === 'phone') return g(rect(-20, -38, 40, 72, 8, '#2a2a2a', 5) + rect(-14, -30, 28, 52, 3, '#9fd3ff', 0), `rotate(${n1(rot)})`);
  if (kind === 'clipboard') return g(rect(-10, -80, 86, 110, 8, '#b77b45', 6) + rect(-2, -70, 70, 92, 2, '#fff', 4) +
    line(8, -48, 56, -48, 4) + line(8, -30, 56, -30, 4) + line(8, -12, 40, -12, 4) + rect(18, -88, 34, 16, 4, '#888', 4), `rotate(${n1(rot)})`);
  if (kind === 'envelope') return g(envelope(30, -10, 1), `rotate(${n1(rot)})`);
  if (kind === 'cards') return g(creditCard(10, -30, 0.7, '#3d7fd9', -20) + creditCard(24, -26, 0.7, '#ffb020', -5) + creditCard(36, -20, 0.7, '#e0322b', 12), `rotate(${n1(rot)})`);
  if (kind === 'pen') return g(line(0, 0, 18, -46, 8, '#2457c5') + line(0, 0, 4, -10, 6), `rotate(${n1(rot)})`);
  return '';
}

function hand(x, y, r = 17) {
  return ell(x, y, r + 2, r, '#fff', 6) + path(`M${n1(x + 6)} ${n1(y - r + 2)} q10 -6 12 6`, 'none', 5);
}

function drawChar(a, T) {
  const o = OUT[a.outfit];
  const e = a.expr;
  const R = 105 * (a.headScale || 1);
  const talk = a.mute ? 0 : talkAmt(a.id, T);
  const hipY = a.sit ? -120 : -230;
  const lean = (a.lean || 0) * D2R;
  const Hp = { x: 0, y: hipY };
  const u = { x: Math.sin(lean), y: -Math.cos(lean) }, p = { x: Math.cos(lean), y: Math.sin(lean) };
  const TLn = 190 + Math.sin(T * 2.3 + hash(a.id) * 9) * 1.5;
  const P = (al, ac) => ({ x: Hp.x + u.x * al + p.x * ac, y: Hp.y + u.y * al + p.y * ac });
  const N = P(TLn, 0), SH = P(TLn - 16, 0);
  const tilt = (a.tilt || 0) + Math.sin(T * 10) * talk * 3;
  const hc = { x: N.x + u.x * (14 + R) + (a.headDx || 0), y: N.y + u.y * (14 + R) };
  const hf = a.hf || (a.sit ? [72, -128] : [18, -218]);
  const hb = a.hb || (a.sit ? [52, -126] : [-12, -220]);
  const ffo = a.ff || (a.sit ? [118, 0] : [16, 0]);
  const fbo = a.fb || (a.sit ? [96, 0] : [-16, 0]);
  const LW = 11;
  let s = '';
  const leg = (F) => {
    const [K, Fp] = ik(Hp, F, 117, 117, -1);
    let r = '';
    if (o.type !== 'kurung') r += path(`M${n1(Hp.x)} ${n1(Hp.y)} L${n1(K.x)} ${n1(K.y)} L${n1(Fp.x)} ${n1(Fp.y)}`, 'none', LW);
    r += ell(Fp.x + 13, Fp.y - 9, 28, 13, INK, 0);
    return r;
  };
  const arm = (T2, front) => {
    const S = { x: SH.x + (front ? 4 : -4), y: SH.y };
    const [E, Hn] = ik(S, T2, 96, 96, 1);
    let r = '';
    const d = `M${n1(S.x)} ${n1(S.y)} L${n1(E.x)} ${n1(E.y)} L${n1(Hn.x)} ${n1(Hn.y)}`;
    const sleeve = o.type === 'hoodie' || o.type === 'kurung' ? o.col : o.type === 'polo' ? null : null;
    if (sleeve) {
      const cx = lerp(E.x, Hn.x, 0.8), cy = lerp(E.y, Hn.y, 0.8);
      const d2 = `M${n1(S.x)} ${n1(S.y)} L${n1(E.x)} ${n1(E.y)} L${n1(cx)} ${n1(cy)}`;
      r += path(d, 'none', LW) + path(d2, 'none', 34) + path(d2, 'none', 21, sleeve);
    } else {
      r += path(d, 'none', LW);
    }
    const kind = front ? a.hold.f : a.hold.b;
    const rot = front ? a.gRotF : a.gRotB;
    if (kind && kind !== 'pen') r += g(heldProp(kind, rot, a), `translate(${n1(Hn.x)} ${n1(Hn.y)})`);
    r += hand(Hn.x, Hn.y);
    if (kind === 'pen') r += g(heldProp(kind, rot, a), `translate(${n1(Hn.x)} ${n1(Hn.y)})`);
    return { svg: r, H: Hn };
  };
  // order: legs, skirt, bag, back arm, torso, head, front arm
  s += leg(fbo) + leg(ffo);
  if (o.type === 'kurung') {
    const a1 = P(-20, -46), a2 = P(-20, 46);
    const fy = a.sit ? -40 : -24;
    s += path(`M${n1(a1.x)} ${n1(a1.y)} L${n1(a2.x)} ${n1(a2.y)} L${n1(a2.x + 30)} ${fy} L${n1(a1.x - 26)} ${fy}Z`, o.dark, 7);
  }
  if (o.type === 'kid') {
    const b = P(TLn * 0.55, -48);
    s += rect(b.x - 30, b.y - 50, 50, 100, 14, o.bag, 7);
  }
  const back = arm(hb, false);
  s += back.svg;
  // torso
  const tor = (wt, wb, below = 0) => {
    const A = P(TLn - 4, -wt), B = P(TLn - 4, wt), C = P(-below, wb), D = P(-below, -wb), top = P(TLn + 12, 0);
    return `M${n1(A.x)} ${n1(A.y)} Q${n1(top.x)} ${n1(top.y)} ${n1(B.x)} ${n1(B.y)} L${n1(C.x)} ${n1(C.y)} Q${n1(P(-below - 6, 0).x)} ${n1(P(-below - 6, 0).y)} ${n1(D.x)} ${n1(D.y)}Z`;
  };
  if (o.type === 'shirt' || o.type === 'kid') {
    s += path(tor(36, 40), o.col, 7);
    const c1 = P(TLn - 2, -20), c2 = P(TLn - 26, -4), c3 = P(TLn - 2, 20), c4 = P(TLn - 26, 4), nk = P(TLn - 6, 0);
    s += path(`M${n1(c1.x)} ${n1(c1.y)} L${n1(c2.x)} ${n1(c2.y)} L${n1(nk.x)} ${n1(nk.y)}Z M${n1(c3.x)} ${n1(c3.y)} L${n1(c4.x)} ${n1(c4.y)} L${n1(nk.x)} ${n1(nk.y)}Z`, '#fff', 5);
    if (o.type === 'shirt') {
      const k1 = P(TLn - 10, -7), k2 = P(TLn - 10, 7), k3 = P(TLn - 30, 6), k4 = P(TLn - 30, -6), t1 = P(60, -13), t2 = P(60, 13), t3 = P(40, 0);
      s += path(`M${n1(k1.x)} ${n1(k1.y)} L${n1(k2.x)} ${n1(k2.y)} L${n1(k3.x)} ${n1(k3.y)} L${n1(t2.x)} ${n1(t2.y)} L${n1(t3.x)} ${n1(t3.y)} L${n1(t1.x)} ${n1(t1.y)} L${n1(k4.x)} ${n1(k4.y)}Z`, o.tie, 4);
      const b1 = P(4, -38), b2 = P(4, 38);
      s += line(b1.x, b1.y, b2.x, b2.y, 7);
    } else {
      const s1 = P(0, -40), s2 = P(0, 40), s3 = P(-34, 44), s4 = P(-34, -44);
      s += path(`M${n1(s1.x)} ${n1(s1.y)} L${n1(s2.x)} ${n1(s2.y)} L${n1(s3.x)} ${n1(s3.y)} L${n1(s4.x)} ${n1(s4.y)}Z`, o.shorts, 6);
      const st = P(TLn - 10, -24), sb = P(TLn * 0.35, -30);
      s += line(st.x, st.y, sb.x, sb.y, 8, o.bag);
    }
  } else if (o.type === 'hoodie') {
    s += path(tor(40, 44), 'url(#hatchRed)', 7);
    const hd = P(TLn + 4, -16);
    s += ell(hd.x, hd.y, 50, 28, o.col, 7);
    const d1 = P(TLn - 10, -8), d2 = P(TLn - 54, -10), d3 = P(TLn - 10, 14), d4 = P(TLn - 54, 16);
    s += line(d1.x, d1.y, d2.x, d2.y, 4, '#fff') + line(d3.x, d3.y, d4.x, d4.y, 4, '#fff');
    const k1 = P(18, -30), k2 = P(18, 32), k3 = P(70, 22), k4 = P(70, -20);
    s += path(`M${n1(k1.x)} ${n1(k1.y)} L${n1(k2.x)} ${n1(k2.y)} L${n1(k3.x)} ${n1(k3.y)} L${n1(k4.x)} ${n1(k4.y)}Z`, 'none', 4, o.dark);
    const b1 = P(10, -43), b2 = P(10, 43);
    s += line(b1.x, b1.y, b2.x, b2.y, 5, o.dark);
  } else if (o.type === 'kurung') {
    s += path(tor(36, 54, 80), o.col, 7);
    const m1 = P(-60, -50), m2 = P(-60, 50);
    s += line(m1.x, m1.y, m2.x, m2.y, 4, o.dark);
  } else if (o.type === 'polo') {
    s += path(tor(38, 42), o.col, 7);
    const c1 = P(TLn - 2, -22), c2 = P(TLn - 22, -6), c3 = P(TLn - 2, 22), c4 = P(TLn - 22, 6), nk = P(TLn - 8, 0);
    s += path(`M${n1(c1.x)} ${n1(c1.y)} L${n1(c2.x)} ${n1(c2.y)} L${n1(nk.x)} ${n1(nk.y)}Z M${n1(c3.x)} ${n1(c3.y)} L${n1(c4.x)} ${n1(c4.y)} L${n1(nk.x)} ${n1(nk.y)}Z`, '#fff', 5);
    const q1 = P(TLn - 30, 0), q2 = P(TLn - 48, 0);
    s += circ(q1.x, q1.y, 3.5, INK, 0) + circ(q2.x, q2.y, 3.5, INK, 0);
  }
  // head
  s += g(headSVG(a, e, T, talk, o, R), `translate(${n1(hc.x)} ${n1(hc.y)}) rotate(${n1(tilt)})`);
  if (a.decor) s += a.decor(hc, R);
  const front = arm(hf, true);
  s += front.svg;
  const k = a.s, f = a.f;
  const W2 = (pt) => ({ x: a.x + f * k * pt.x, y: a.y + k * pt.y });
  const J = { head: W2(hc), R: R * k, mouth: W2({ x: hc.x + 30, y: hc.y + 46 }), hf: W2(front.H), hb: W2(back.H) };
  return { svg: g(s, `translate(${n1(a.x)} ${n1(a.y)}) scale(${n1(f * k * 1000) / 1000} ${k})`), J };
}

// ---------------------------------------------------------------- props & sets
function star(x, y, r, fill = '#ffd23f', sw = 5) {
  let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + n1(x + Math.cos(a) * rr) + ' ' + n1(y + Math.sin(a) * rr); }
  return path(d + 'Z', fill, sw);
}
function car(x, y, s = 1, col = '#e0322b') {
  return g(path('M-170 -30 L-150 -75 Q-60 -80 -40 -80 L30 -130 Q90 -135 120 -80 L170 -70 Q190 -60 185 -30 Z', col, 7) +
    path('M-20 -80 L35 -122 Q80 -124 100 -80Z', '#bfe3ff', 5) + line(40, -122, 40, -80, 5) +
    circ(-100, -25, 34, INK, 0) + circ(-100, -25, 15, '#ddd', 0) + circ(110, -25, 34, INK, 0) + circ(110, -25, 15, '#ddd', 0) +
    ell(170, -55, 12, 8, '#ffe27a', 4), `translate(${n1(x)} ${n1(y)}) scale(${s})`);
}
function envelope(x, y, s = 1, rot = 0) {
  return g(rect(-60, -40, 120, 80, 6, '#fff', 6) + path('M-58 -38 L0 6 L58 -38', 'none', 5) + rect(-46, 14, 60, 14, 3, '#e0322b', 0),
    `translate(${n1(x)} ${n1(y)}) rotate(${n1(rot)}) scale(${s})`);
}
function creditCard(x, y, s = 1, col = '#3d7fd9', rot = 0, label = '') {
  return g(rect(-80, -50, 160, 100, 12, col, 6) + rect(-80, -28, 160, 20, 0, INK, 0) + rect(-62, 2, 34, 24, 4, '#ffd23f', 4) +
    line(-10, 30, 58, 30, 5, '#fff') + (label ? text(0, 24, label, 30, { fill: '#fff' }) : ''),
    `translate(${n1(x)} ${n1(y)}) rotate(${n1(rot)}) scale(${s})`);
}
function coinStack(x, y, n, s = 1, col = '#ffc928') {
  let r = '';
  for (let i = 0; i < n; i++) r += ell(x, y - i * 14 * s, 44 * s, 15 * s, col, 5 * s);
  return r;
}
function banknote(x, y, rot = 0, s = 1) {
  return g(rect(-44, -22, 88, 44, 4, '#9fd6a0', 5) + circ(0, 0, 11, 'none', 4) + text(-28, -6, 'RM', 14, { weight: 700 }), `translate(${n1(x)} ${n1(y)}) rotate(${n1(rot)}) scale(${s})`);
}
function speedLines(cx = 540, cy = 900) {
  let lines = '';
  for (let i = 0; i < 48; i++) {
    const ang = i / 48 * Math.PI * 2 + rnd(i) * 0.08, r0 = 520 + rnd(i + 3) * 160;
    const x1 = cx + Math.cos(ang) * r0, y1 = cy + Math.sin(ang) * r0 * 1.5;
    const x2 = cx + Math.cos(ang) * 1500, y2 = cy + Math.sin(ang) * 2200;
    const w = 6 + rnd(i + 8) * 14;
    lines += path(`M${n1(x1)} ${n1(y1)} L${n1(x2 + Math.sin(ang) * w)} ${n1(y2 - Math.cos(ang) * w)} L${n1(x2 - Math.sin(ang) * w)} ${n1(y2 + Math.cos(ang) * w)}Z`, INK, 0);
  }
  return lines;
}
function bersambung(lt, st) {
  const kb = prog(lt, st + 0.5, st + 1.2);
  if (kb <= 0) return '';
  const full = 'BERSAMBUNG...';
  return rect(0, 1500, W, 150, 0, INK, 0, INK, { opacity: 0.85 }) + text(540, 1600, full.slice(0, Math.ceil(full.length * kb)), 80, { fill: '#ffd23f' });
}
function tapeLabel(s, x = 540, y = 330, rot = -3) {
  const w = measure(s, 58) + 70;
  return g(rect(-w / 2, -46, w, 92, 10, '#ffe27a', 6) + text(0, 22, s, 58, { font: 'PatrickHand', weight: 400 }), `translate(${x} ${y}) rotate(${rot})`);
}
function fire(x, y, s = 1, T = 0) {
  const f = (k) => 1 + Math.sin(T * 13 + k) * 0.08;
  return g(path(`M0 0 Q-46 -30 -26 -${n1(90 * f(1))} Q-12 -60 0 -${n1(120 * f(2))} Q14 -70 26 -${n1(96 * f(3))} Q48 -36 0 0Z`, '#ff7a2f', 6) +
    path(`M0 -4 Q-22 -24 -12 -${n1(56 * f(4))} Q0 -40 4 -${n1(72 * f(5))} Q24 -30 0 -4Z`, '#ffd23f', 0), `translate(${n1(x)} ${n1(y)}) scale(${s})`);
}
function lockIcon(x, y, s = 1, open = 0) {
  return g(path(`M-40 -40 L-40 -80 A40 40 0 0 1 40 -80 L40 ${n1(-40 - open * 30)}`, 'none', 14) +
    rect(-60, -46, 120, 100, 14, '#ffc928', 7) + circ(0, -6, 12, INK, 0) + rect(-5, -4, 10, 28, 3, INK, 0), `translate(${n1(x)} ${n1(y)}) scale(${s})`);
}
function snail(x, y, s = 1, T = 0) {
  return g(path('M-60 0 Q-70 -20 -50 -22 L40 -22 Q60 -22 64 -6 Q66 0 60 0Z', '#f6d58e', 6) +
    line(48, -20, 58, -50, 5) + line(58, -20, 72, -46, 5) + circ(58, -52, 6, INK, 0) + circ(72, -48, 6, INK, 0) +
    circ(-6, -50, 40, '#d98c4a', 7) + path('M-6 -50 m-24 0 a24 24 0 1 0 24 -24 a14 14 0 1 0 14 14', 'none', 5),
    `translate(${n1(x)} ${n1(y)}) scale(${s})`);
}
function scissors(x, y, s = 1, open = 0.5, rot = 0) {
  const a = 8 + open * 22;
  return g(g(line(0, 0, 90, 0, 9, '#9aa3ad'), `rotate(${-a})`) + g(line(0, 0, 90, 0, 9, '#9aa3ad'), `rotate(${a})`) +
    circ(-22, -14, 15, 'none', 8, '#e0322b') + circ(-22, 14, 15, 'none', 8, '#e0322b') + circ(0, 0, 5, INK, 0),
    `translate(${n1(x)} ${n1(y)}) rotate(${n1(rot)}) scale(${s})`);
}
// walking: returns feet/hand targets for a stride phase
function walkPose(ph) {
  const sn = Math.sin(ph), cs = Math.cos(ph);
  return { ff: [16 + 40 * sn, -20 * Math.max(0, cs)], fb: [-16 - 40 * sn, -20 * Math.max(0, -cs)],
    hf: [18 - 34 * sn, -222], hb: [-12 + 34 * sn, -222] };
}
// napkin on a mamak table with handwritten rows that write on over time
function tissueWorld(lt, rows, opt = {}) {
  let world = rect(0, 0, W, H, 0, '#e3b39b', 0);
  for (let i = 0; i < 14; i++) world += path(`M-20 ${i * 150 + 40} Q300 ${i * 150 + 10 + rnd(i) * 40} 600 ${i * 150 + 50} T1120 ${i * 150 + 30}`, 'none', 4, '#cf9c84');
  const pts = [], sx = 120, sy = 420, sz = 840;
  const side = (x0, y0, x1, y1, n, seed) => { for (let i = 0; i < n; i++) { const u = i / n; pts.push([lerp(x0, x1, u) + (rnd(seed + i) - 0.5) * 8, lerp(y0, y1, u) + (rnd(seed + i + 40) - 0.5) * 8]); } };
  side(sx, sy, sx + sz, sy, 24, 11); side(sx + sz, sy, sx + sz, sy + sz, 24, 12); side(sx + sz, sy + sz, sx, sy + sz, 24, 13); side(sx, sy + sz, sx, sy, 24, 14);
  const d = 'M' + pts.map(p => p.map(n1).join(' ')).join(' L') + 'Z';
  world += g(path(d, 'rgba(0,0,0,0.15)', 0), 'translate(12 16)') + path(d, '#fcfbf6', 3, '#c9c4b8');
  world += rect(sx + 40, sy + 40, sz - 80, sz - 80, 4, 'none', 3, '#e4dfd2', { 'stroke-dasharray': '6 10' });
  world += circ(300, 1120, 60, 'none', 10, '#c49a6c', { opacity: 0.4 });
  world += circ(1010, 300, 90, '#fff', 7) + circ(1010, 300, 70, '#f3e3c6', 4, '#c88c50');
  let pen = null;
  for (const r of rows) {
    if (r.line) { // underline
      const u = eo(prog(lt, r.t0, r.t1));
      if (u > 0) world += path(`M${r.x0} ${r.y} Q540 ${r.y + 10} ${n1(lerp(r.x0, r.x1, u))} ${r.y - 2}`, 'none', 6, r.col || '#1d3fa8');
      continue;
    }
    if (r.ring) {
      const u = eo(prog(lt, r.t0, r.t1)), C = 2 * Math.PI * r.rx;
      if (u > 0) world += ell(540, r.y, r.rx, r.ry, 'none', 7, r.col, { 'stroke-dasharray': `${n1(C * u)} ${n1(C)}`, transform: `rotate(-4 540 ${r.y})` });
      continue;
    }
    const wdt = measure(r.s, r.size), x0 = 540 - wdt / 2, u = prog(lt, r.t0, r.t1);
    if (u <= 0) continue;
    const id = 'wc' + r.y;
    world += el('clipPath', { id }, rect(x0 - 10, r.y - r.size, wdt * u + 12, r.size * 1.5, 0, '#000', 0));
    world += el('g', { 'clip-path': `url(#${id})` }, text(x0, r.y, r.s, r.size, { font: 'PatrickHand', weight: 400, anchor: 'start', fill: r.col }));
    if (u < 1) pen = { x: x0 + wdt * u, y: r.y - r.size * 0.25 + Math.sin(lt * 38) * 6 };
  }
  const pp = pen || { x: 860, y: 1260 };
  const hx = pp.x + 34, hy = pp.y + 80;
  world += line(hx + 30, hy + 30, hx + 220, 1990, 14) + line(pp.x, pp.y, pp.x + 52, pp.y + 120, 14, '#2457c5') + line(pp.x, pp.y, pp.x + 8, pp.y + 18, 8) + hand(hx, hy, 24);
  return world;
}
function glassAt(x, y, sc = 1) { return g(heldProp('glass', 0), `translate(${x} ${y - 36 * sc}) scale(${sc})`); }
function house(x, y, w, col = '#f6e3b4', roof = '#c8553d') {
  const h = w * 0.75;
  return path(`M${x - w / 2} ${y} L${x - w / 2} ${y - h} L${x + w / 2} ${y - h} L${x + w / 2} ${y}Z`, col, 7) +
    path(`M${x - w * 0.62} ${y - h + 4} L${x} ${y - h - w * 0.5} L${x + w * 0.62} ${y - h + 4}Z`, roof, 7) +
    rect(x - w * 0.12, y - h * 0.5, w * 0.24, h * 0.5, 4, '#8a5a3b', 6) +
    rect(x - w * 0.38, y - h * 0.78, w * 0.18, w * 0.18, 3, '#bfe3ff', 5) + rect(x + w * 0.2, y - h * 0.78, w * 0.18, w * 0.18, 3, '#bfe3ff', 5);
}
function bank(x, y, s, label, col = '#fff') {
  return g(path('M-60 -70 L0 -105 L60 -70Z', col, 6) + rect(-58, -70, 116, 12, 2, col, 6) +
    [-40, -14, 14, 40].map(c => rect(c - 7, -56, 14, 46, 2, col, 5)).join('') + rect(-64, -10, 128, 14, 2, col, 6),
    `translate(${x} ${y}) scale(${s})`) + text(x, y + 52 * s, label, 38 * s);
}
function docIcon(x, y, s = 1) {
  return g(path('M-34 -44 L16 -44 L34 -26 L34 44 L-34 44Z', '#fff', 6) + path('M16 -44 L16 -26 L34 -26', 'none', 5) +
    line(-20, -14, 20, -14, 5) + line(-20, 2, 20, 2, 5) + line(-20, 18, 8, 18, 5), `translate(${x} ${y}) scale(${s})`);
}
function check(x, y, s = 1, c = '#1f9d55') { return path(`M${x - 22 * s} ${y} L${x - 6 * s} ${y + 18 * s} L${x + 26 * s} ${y - 20 * s}`, 'none', 12 * s, c); }
function cross(x, y, s = 1, c = '#e0322b') { return line(x - 30 * s, y - 30 * s, x + 30 * s, y + 30 * s, 14 * s, c) + line(x + 30 * s, y - 30 * s, x - 30 * s, y + 30 * s, 14 * s, c); }
function phoneBig(x, y, w, h, inner = '') {
  return rect(x - w / 2 + 8, y - h / 2 + 10, w, h, 26, 'rgba(0,0,0,0.18)', 0) + rect(x - w / 2, y - h / 2, w, h, 26, '#2a2a2a', 7) +
    rect(x - w / 2 + 12, y - h / 2 + 30, w - 24, h - 64, 8, '#eaf6ff', 0) + circ(x, y + h / 2 - 17, 7, '#555', 0) + inner;
}
function cloud(cx, cy, w, h) {
  const bumps = [];
  const nb = 9;
  for (let i = 0; i < nb; i++) {
    const a = i / nb * Math.PI * 2;
    bumps.push([cx + Math.cos(a) * w * 0.4, cy + Math.sin(a) * h * 0.36, Math.min(w, h) * (0.24 + 0.04 * rnd(i))]);
  }
  bumps.push([cx, cy, Math.min(w, h) * 0.42]);
  return bumps.map(([x, y, r]) => circ(x, y, r, INK, 0, INK, { r: r + 7 })).join('') + bumps.map(([x, y, r]) => circ(x, y, r, '#fff', 0)).join('');
}
function stool(x, col) {
  return line(x - 48, 1214, x - 64, 1330, 9, INK) + line(x + 48, 1214, x + 64, 1330, 9, INK) + line(x - 56, 1280, x + 56, 1280, 6) +
    ell(x, 1212, 66, 15, col, 7);
}
function table(x0, x1, top, legBottom = 1330) {
  return line(x0 + 50, top + 30, x0 + 50, legBottom - 30, 8, '#999') + line(x1 - 50, top + 30, x1 - 50, legBottom - 30, 8, '#999') +
    line(x0 + 18, top + 50, x0 + 18, legBottom, 10) + line(x1 - 18, top + 50, x1 - 18, legBottom, 10) +
    path(`M${x0 + 30} ${top} L${x1 - 30} ${top} L${x1} ${top + 32} L${x0} ${top + 32}Z`, 'url(#hatchDesk)', 7) +
    rect(x0, top + 32, x1 - x0, 22, 3, '#d99f8a', 7);
}
function mamakBG() {
  let s = rect(0, 0, W, H, 0, BG, 0);
  s += rect(0, 1060, W, 270, 0, '#e5eee8', 0);
  for (let x = 0; x <= W; x += 60) s += line(x, 1060, x, 1330, 2, '#cbd8cf');
  for (let y = 1060; y <= 1330; y += 60) s += line(0, y, W, y, 2, '#cbd8cf');
  s += line(0, 1060, W, 1060, 5);
  s += rect(0, 1330, W, H - 1330, 0, '#e2ddd3', 0) + line(0, 1330, W, 1330, 7);
  for (let i = 0; i < 6; i++) s += line(-200 + i * 260, 1920, 140 + i * 160, 1330, 3, '#d1cbbe');
  // sign
  s += rect(80, 470, 500, 120, 18, '#2f8f5b', 7) + text(330, 552, 'KEDAI MAMAK', 62, { fill: '#fff' });
  s += g(circ(0, 0, 50, '#ffd23f', 7) + text(0, -2, '24', 40) + text(0, 30, 'JAM', 22), 'translate(580 476) rotate(12)');
  // menu board
  s += rect(650, 450, 350, 330, 10, '#2d3330', 12, '#8a5a3b');
  const ch = { fill: '#f4f4ee', font: 'PatrickHand', weight: 400, anchor: 'start' };
  s += text(825, 510, 'MENU', 46, { ...ch, anchor: 'middle' });
  [['Roti Canai', '1.50'], ['Teh Tarik', '2.50'], ['Nasi Lemak', '4.00'], ['Maggi Goreng', '6.50']].forEach(([n, pz], i) => {
    s += text(680, 570 + i * 52, n, 36, ch) + text(970, 570 + i * 52, pz, 36, { ...ch, anchor: 'end' });
  });
  return s;
}
function mamakTable() {
  return table(400, 680, 1118) + ell(545, 1118, 44, 11, '#fff', 5) + path('M515 1116 Q545 1094 575 1116Z', '#f0c870', 5);
}
function homeBG() {
  let s = rect(0, 0, W, H, 0, '#f5efe4', 0);
  s += rect(0, 1330, W, H - 1330, 0, '#e6d2b5', 0) + line(0, 1330, W, 1330, 7);
  for (let y = 1400; y < H; y += 90) s += line(0, y, W, y, 3, '#d4bc9a');
  // window
  s += rect(70, 440, 270, 300, 8, '#cfeaff', 8) + line(205, 440, 205, 740, 6) + line(70, 590, 340, 590, 6);
  s += path('M60 430 Q90 600 70 760 L120 760 Q140 600 110 430Z', '#a9cbe6', 6) + path('M350 430 Q320 600 340 760 L290 760 Q270 600 300 430Z', '#a9cbe6', 6);
  // calendar
  s += rect(400, 470, 190, 200, 8, '#fff', 6) + rect(400, 470, 190, 46, 8, '#e0524a', 6) + text(495, 505, 'DIS', 30, { fill: '#fff' });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) s += rect(414 + c * 34, 528 + r * 34, 28, 28, 3, '#fff', 3);
  s += circ(414 + 3 * 34 + 14, 528 + 2 * 34 + 14, 20, 'none', 5, '#e0322b');
  // frame
  s += rect(700, 560, 260, 170, 6, '#fff7e6', 8, '#8a5a3b');
  s += circ(770, 640, 26, '#fff', 4) + circ(840, 640, 26, '#fff', 4) + circ(895, 660, 18, '#fff', 4);
  return s;
}
function sofa() {
  return rect(615, 1040, 440, 180, 40, 'url(#hatchTeal)', 7) + rect(600, 1170, 470, 100, 26, '#5fa8a0', 7) +
    rect(585, 1110, 70, 170, 30, '#5fa8a0', 7) + rect(1020, 1110, 70, 170, 30, '#5fa8a0', 7) +
    line(640, 1272, 632, 1330, 10) + line(1040, 1272, 1048, 1330, 10);
}
function houseBG() {
  let s = rect(0, 0, W, H, 0, '#eef5f8', 0);
  s += circ(900, 300, 70, '#ffe08a', 7);
  s += rect(0, 1330, W, H - 1330, 0, '#dfe6d6', 0) + line(0, 1330, W, 1330, 7);
  s += rect(70, 620, 940, 710, 0, '#f7ecd2', 7);
  s += path('M30 630 L180 430 L900 430 L1050 630Z', 'url(#hatchRoof)', 7);
  s += rect(430, 960, 200, 370, 6, '#9a6a45', 7) + circ(600, 1150, 9, INK, 0);
  s += rect(140, 760, 220, 180, 6, '#cfeaff', 7) + line(250, 760, 250, 940, 6) + rect(720, 760, 220, 180, 6, '#cfeaff', 7) + line(830, 760, 830, 940, 6);
  for (let x = 30; x < 1060; x += 46) s += line(x, 1200, x, 1330, 6, '#777');
  s += line(20, 1210, 1060, 1210, 6, '#777') + line(20, 1270, 1060, 1270, 6, '#777');
  s += rect(780, 650, 130, 60, 6, '#fff', 5) + text(845, 692, '12', 36);
  return s;
}
function jar(x, y, s = 1, T = 0) {
  let notes = '';
  for (let i = 0; i < 9; i++) {
    const nx = -42 + (i % 3) * 30 + rnd(i) * 10, ny = -30 - Math.floor(i / 3) * 34 + rnd(i + 9) * 8;
    notes += g(rect(-26, -13, 52, 26, 3, '#9fd6a0', 4) + circ(0, 0, 7, 'none', 3), `translate(${nx + 14} ${ny}) rotate(${n1((rnd(i + 3) - 0.5) * 50 + Math.sin(T * 3 + i) * 3)})`);
  }
  return g(rect(-70, -150, 140, 150, 26, 'rgba(220,240,255,0.5)', 0) + notes +
    rect(-70, -150, 140, 150, 26, 'none', 6) + rect(-58, -172, 116, 26, 6, '#c9c9c9', 6), `translate(${x} ${y}) scale(${s})`);
}


// ---------------------------------------------------------------- subtitles
function wordWeight(w) {
  let n = w.replace(/[^\p{L}\p{N}]/gu, '').length;
  const dg = (w.match(/\d/g) || []).length;
  if (dg) n += dg * 8 + (w.includes('RM') ? 6 : 0) + (w.includes('%') ? 6 : 0);
  if (/[,.!?]$/.test(w)) n += 3;
  if (w.includes('...')) n += 8;
  return Math.max(n, 1) + 1;
}
const CHUNKS = {};
function chunksFor(l) {
  if (CHUNKS[l.id]) return CHUNKS[l.id];
  const words = l.sub.split(/\s+/).filter(Boolean);
  const wts = words.map(wordWeight), tot = wts.reduce((a, b) => a + b, 0);
  let acc = 0;
  const timed = words.map((w, i) => { const s = l.start + l.dur * acc / tot; acc += wts[i]; return { w, s, e: l.start + l.dur * acc / tot }; });
  const ch = []; let cur = [];
  for (const t of timed) {
    cur.push(t);
    const len = cur.map(x => x.w).join(' ').length;
    if (cur.length >= 4 || len >= 17 || /[,.!?]$/.test(t.w)) { ch.push(cur); cur = []; }
  }
  if (cur.length) ch.push(cur);
  return (CHUNKS[l.id] = ch);
}
function subtitles(T) {
  const l = TL.lines.find(l => T >= l.start - 0.05 && T < l.start + l.dur + 0.25);
  if (!l) return '';
  const ch = chunksFor(l);
  let c = ch.find((c, i) => T < (ch[i + 1] ? ch[i + 1][0].s : 1e9));
  if (!c) return '';
  const k = 0.85 + 0.15 * eo((T - c[0].s) / 0.1);
  const y = SUBY;
  const spans = c.map(t => el('tspan', { fill: T >= t.s && T < t.e + 0.05 ? '#ffd400' : '#fff' }, esc(t.w))).join(' ');
  const s = el('text', { x: 540, y, 'font-family': 'Fredoka', 'font-size': 70, 'font-weight': 700, 'text-anchor': 'middle',
    stroke: INK, 'stroke-width': 16, 'paint-order': 'stroke', 'stroke-linejoin': 'round', 'word-spacing': 14 }, spans);
  return pop(s, 540, y - 20, k);
}
let SUBY = 1520;

// ---------------------------------------------------------------- compose
const DEFS = `<defs>
<pattern id="hatchRed" patternUnits="userSpaceOnUse" width="14" height="14" patternTransform="rotate(35)"><rect width="14" height="14" fill="#d6463f"/><line x1="0" y1="0" x2="0" y2="14" stroke="#b5362f" stroke-width="5"/></pattern>
<pattern id="hatchDesk" patternUnits="userSpaceOnUse" width="16" height="16" patternTransform="rotate(-20)"><rect width="16" height="16" fill="#eab7a3"/><line x1="0" y1="0" x2="0" y2="16" stroke="#d99a85" stroke-width="4"/></pattern>
<pattern id="hatchTeal" patternUnits="userSpaceOnUse" width="16" height="16" patternTransform="rotate(30)"><rect width="16" height="16" fill="#6cb5ad"/><line x1="0" y1="0" x2="0" y2="16" stroke="#58a097" stroke-width="5"/></pattern>
<pattern id="hatchRoof" patternUnits="userSpaceOnUse" width="40" height="30"><rect width="40" height="30" fill="#c8553d"/><path d="M0 30 Q20 10 40 30" fill="none" stroke="#9c3d2a" stroke-width="4"/></pattern>
<filter id="gray"><feColorMatrix type="saturate" values="0.05"/><feComponentTransfer><feFuncR type="linear" slope="0.85" intercept="0.1"/><feFuncG type="linear" slope="0.85" intercept="0.1"/><feFuncB type="linear" slope="0.85" intercept="0.12"/></feComponentTransfer></filter>
<filter id="sepia"><feColorMatrix type="matrix" values="0.393 0.769 0.189 0 0  0.349 0.686 0.168 0 0  0.272 0.534 0.131 0 0  0 0 0 1 0"/></filter>
<radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity="0.55"/></radialGradient>
</defs>`;

function sceneAt(T) {
  for (const s of TL.scenes) if (T < s.end) return s;
  return TL.scenes[TL.scenes.length - 1];
}
function renderAt(T) {
  const sc = sceneAt(T);
  const lt = T - sc.start;
  const r = SCENES[sc.n](lt, T);
  const cam = r.cam || { x: 540, y: 960, z: 1 };
  let sx = 0, sy = 0;
  if (r.shake) { sx = Math.sin(T * 90) * r.shake; sy = Math.cos(T * 77) * r.shake; }
  const camT = `translate(${n1(540 + sx)} ${n1(960 + sy)}) scale(${cam.z.toFixed(4)}) translate(${n1(-cam.x)} ${n1(-cam.y)})`;
  let s = DEFS + rect(0, 0, W, H, 0, BG, 0);
  s += g(g(r.world, camT), null, r.filter ? { filter: `url(#${r.filter})` } : {});
  if (r.vignette) s += rect(0, 0, W, H, 0, 'url(#vig)', 0);
  s += r.overlay || '';
  if (!r.noEp) s += g(rect(0, 0, 250, 64, 32, INK, 0) + text(125, 44, TL.title.split(':')[0].toUpperCase(), 34, { fill: '#ffd23f' }), 'translate(40 150)');
  SUBY = r.subY || 1520;
  if (!r.noSubs) s += subtitles(T);
  if (r.flash !== undefined && r.flash < 1) s += rect(0, 0, W, H, 0, '#fff', 0, INK, { opacity: n1(1 - r.flash) });
  document.getElementById('stage').innerHTML = s;
}
window.renderAt = renderAt;
window.TOTAL = TL.total;
