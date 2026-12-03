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
const E0 = { eye: 1, lid: 0, px: 0, py: 0, browB: 0, browF: 0, byB: 0, byF: 0, curve: 0.3, open: 0, mw: 1, happy: 0, wide: 0, sweat: 0, blush: 0 };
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
  let out = '';
  const tud = o.type === 'kurung';
  const fs = tud ? 0.82 : 1, oy = tud ? 14 : 0;
  const fx = 24;
  const blink = ((T + hash(a.id) * 3.1) % 3.6) < 0.11 && !e.happy && !e.wide;
  const eyeY = -10 * fs + oy;
  const eyes = [[fx - 34 * fs, e.browB, e.byB, 1], [fx + 30 * fs, e.browF, e.byF, -1]];
  for (const [exx, brow, by, side] of eyes) {
    let s = '';
    if (e.happy > 0.5) s += path(`M-13 5 Q0 -13 13 5`, 'none', 7);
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

// ---------------------------------------------------------------- scenes
const ABU0 = () => actor('abu', { x: 290, f: 1, sit: 1, hf: [150, -222], hb: [56, -128], expr: ex('neutral') });
const ALI0 = () => actor('ali', { x: 790, f: -1, sit: 1, hf: [150, -222], hb: [56, -128], expr: ex('neutral') });

function scene1(lt, T, opt = {}) {
  const a = LN('s1a'), b = LN('s1b'), ts = b.s - 0.05;
  const abu = anim(lt, { ...ABU0(), expr: ex('smug') }, [
    [a.s + 2.2, { lean: -6, hb: [100, -310] }, 0.35],
    [a.e - 0.4, { lean: 0, hb: [56, -128] }, 0.4],
    [ts + 0.5, { expr: ex('deadpan'), lean: -6 }, 0.15],
  ]);
  const ali = anim(lt, { ...ALI0(), hf: [74, -368], gRotF: -55, hold: { f: 'glass' }, tilt: -8, expr: ex('sip') }, [
    [a.s + 2.5, { expr: ex('sideeye') }, 0.2],
    [ts, { expr: ex('shock'), tilt: 10, lean: 10, hf: [120, -270], gRotF: -14 }, 0.1],
    [b.e + 0.1, { expr: ex('shock', { open: 0.5 }), tilt: 4, lean: 6 }, 0.4],
  ]);
  let world = mamakBG() + stool(290, '#e0524a') + stool(790, '#3f7fd8') + mamakTable() + glassAt(470, 1120);
  if (lt < ts) world += '';
  const A = drawChar(abu, T), B = drawChar(ali, T);
  world += A.svg + B.svg;
  // spray
  const dt = lt - ts;
  if (dt > 0) {
    const o = { x: B.J.mouth.x - 10, y: B.J.mouth.y };
    let sp = '';
    if (dt < 0.5) sp += ell(o.x - 90 * eo(dt / 0.5), o.y, 40 + 140 * eo(dt / 0.5), 22 + 50 * eo(dt / 0.5), '#c9915a', 0, INK, { opacity: n1(0.5 * (1 - dt / 0.5)) });
    for (let i = 0; i < 36; i++) {
      const ang = (180 + (rnd(i) - 0.5) * 44 - 6) * D2R, v = 520 + rnd(i + 50) * 700, tt = Math.min(dt, 0.75);
      const x = o.x + Math.cos(ang) * v * tt, y = o.y + Math.sin(ang) * v * tt + 900 * tt * tt;
      if (dt < 0.95) sp += circ(x, y, 4 + rnd(i + 99) * 8, '#b9783a', 0, INK, { opacity: n1(clamp(1.3 - dt * 1.2)) });
    }
    world += sp;
    if (dt > 0.45) { // drops on Abu's face
      const h = A.J.head;
      for (let i = 0; i < 7; i++) world += circ(h.x + 10 + rnd(i + 7) * 80, h.y - 40 + rnd(i + 17) * 110, 5 + rnd(i) * 5, '#b9783a', 0);
    }
  }
  let overlay = '';
  const hk = popT(lt, a.s + 2.7);
  overlay += pop(card(90, 250, 900, 230) + text(540, 360, 'RM400 KURANG', 116, { fill: '#e0322b', stroke: '#fff', sw: 18 }) +
    text(540, 450, 'SETIAP BULAN?!', 86, { stroke: '#fff', sw: 16 }), 540, 380, hk);
  const shake = dt > 0 && dt < 0.4 ? (1 - dt / 0.4) * 16 : 0;
  return { world, overlay, cam: { x: 540, y: 1040, z: lerp(1.3, 1.38, sm(lt / 6)) }, shake, parts: { ali: B.svg }, J: { ali: B.J } };
}

function scene2(lt, T) {
  const s1 = SCN[1], b = LN('s1b');
  const ft = b.s + 0.27;
  const fr = scene1(ft, s1.start + ft);
  const a = LN('s2a');
  const z = lerp(1.38, 1.9, eo(prog(lt, 0.05, 0.7)));
  const cx = lerp(540, 640, eo(prog(lt, 0.05, 0.7))), cy = lerp(1040, 1010, eo(prog(lt, 0.05, 0.7)));
  const world = g(fr.world, null, { filter: 'url(#gray)' }) + rect(-500, -500, 2200, 3000, 0, 'rgba(255,255,255,0.35)', 0) + fr.parts.ali;
  let ov = '';
  // name tag
  const k1 = eo(prog(lt, a.s + 0.05, a.s + 0.4));
  const tagX = lerp(-520, 70, k1);
  const age = lt > a.s + 1.1;
  ov += g(rect(10, 12, 430, 120, 20, 'rgba(0,0,0,0.2)', 0) + rect(0, 0, 430, 120, 20, '#e0322b', 7) +
    text(30, 86, age ? 'ALI, 38' : 'ALI', 80, { fill: '#fff', anchor: 'start' }), `translate(${n1(tagX)} 330) rotate(-3)`);
  const k2 = popT(lt, a.s + 2.6);
  const cnt = 2856 * eo(prog(lt, a.s + 3.0, a.s + 6.2));
  ov += pop(card(50, 1140, 500, 200) + text(80, 1205, 'Ansuran rumah:', 44, { anchor: 'start', weight: 500 }) +
    text(80, 1300, RM(cnt), 88, { anchor: 'start', fill: '#e0322b' }) + text(435, 1300, '/bln', 36, { anchor: 'start', weight: 500 }), 300, 1240, k2);
  // arrow to Ali
  if (lt > a.s + 0.4) ov += path('M470 400 Q560 400 590 540', 'none', 9) + path('M566 520 L592 546 L606 512', 'none', 9);
  return { world, overlay: ov, cam: { x: cx, y: cy, z }, flash: prog(lt, 0, 0.2), noEp: false };
}

function scene3(lt, T) {
  const a = LN('s3a'), b = LN('s3b');
  const hal = anim(lt, actor('halimah', { x: 330, f: 1, hf: [118, -320], hb: [-10, -222], expr: ex('concern') }), [
    [a.s + 0.4, { hf: [138, -365] }, 0.3],
    [b.s + 0.3, { expr: ex('concern', { curve: -0.4 }), hf: [100, -300] }, 0.4],
  ]);
  const kid = anim(lt, actor('kid', { outfit: 'kid', x: 150, f: 1, s: 0.62, headScale: 1.12, hf: [24, -345], hb: [8, -345], expr: ex('hopeful') }), [
    [b.s + 0.5, { expr: ex('sad', { curve: -0.3 }) }, 0.4],
  ]);
  const scratch = lt > b.s - 0.2 ? Math.sin(lt * 22) * 10 : 0;
  const ali = anim(lt, actor('ali', { x: 840, f: -1, sit: 1, hf: [70, -330], hold: { f: 'phone' }, gRotF: 20, hb: [52, -126], expr: ex('lookdown') }), [
    [a.s + 1.2, { expr: ex('worried'), hf: [60, -250] }, 0.3],
    [b.s - 0.3, { expr: ex('awkward'), hb: [-48, -470], tilt: -6 }, 0.3],
  ]);
  if (lt > b.s - 0.2) ali.hb = [ali.hb[0], ali.hb[1] + scratch];
  let world = homeBG() + sofa();
  const H = drawChar(hal, T);
  world += drawChar(kid, T).svg + H.svg + drawChar(ali, T).svg;
  // bill paper
  const pp = H.J.hf;
  world += g(rect(-10, -150, 150, 180, 6, '#fff', 6) + text(65, -110, 'YURAN', 30) + text(65, -78, 'SEKOLAH', 26) +
    line(15, -48, 115, -48, 4, '#999') + line(15, -26, 115, -26, 4, '#999') + text(65, 10, 'RM', 30, { fill: '#e0322b' }),
    `translate(${n1(pp.x - 4)} ${n1(pp.y + 14)}) rotate(6)`);
  let ov = g(rect(-200, -46, 400, 92, 10, '#ffe27a', 6) + text(0, 22, 'IMBAS KEMBALI...', 58, { font: 'PatrickHand', weight: 400 }), 'translate(540 330) rotate(-3)');
  return { world, overlay: ov, cam: { x: 520, y: 1040, z: lerp(1.22, 1.28, lt / 7) }, filter: 'sepia', vignette: 1, flash: prog(lt, 0, 0.25) };
}

function scene4(lt, T) {
  const a = LN('s4a'), b = LN('s4b');
  const shakeHead = lt > b.s && lt < b.s + 0.6 ? Math.sin((lt - b.s) * 30) * 7 : 0;
  const abu = anim(lt, { ...ABU0(), expr: ex('neutral') }, [
    [b.s - 0.15, { expr: ex('confident'), hf: [118, -372] }, 0.15],
    [b.s + 1.1, { hf: [175, -300] }, 0.35],
  ]);
  abu.tilt += shakeHead;
  const ali = anim(lt, { ...ALI0(), lean: 10, expr: ex('worried') }, [
    [b.s + 0.2, { expr: ex('ohh'), lean: 2 }, 0.2],
    [b.s + 1.4, { expr: ex('smile') }, 0.3],
  ]);
  const B = drawChar(ali, T);
  let world = mamakBG() + stool(290, '#e0524a') + stool(790, '#3f7fd8') + mamakTable() + glassAt(470, 1120) + glassAt(620, 1120) +
    drawChar(abu, T).svg + B.svg;
  const cam = { x: 540, y: 1040, z: 1.35 };
  let ov = '';
  // thought cloud
  if (lt < b.s + 0.15) {
    const k = popT(lt, 0.25) * (lt > b.s ? 1 - prog(lt, b.s, b.s + 0.15) : 1);
    const hs = toScreen(B.J.head, cam);
    let c = cloud(540, 400, 680, 360) + house(460, 500, 160) + line(680, 520, 680, 380, 8, '#8a5a3b') +
      g(rect(-80, -40, 160, 80, 8, '#e0322b', 6) + text(0, 18, 'DIJUAL', 46, { fill: '#fff' }), 'translate(680 370) rotate(-6)');
    if (lt > a.e - 0.4) c += cross(680, 370, 1.6);
    c += circ(hs.x - 60, hs.y - 175, 16, '#fff', 6) + circ(hs.x - 100, hs.y - 215, 24, '#fff', 6);
    ov += pop(c, 540, 420, k);
  }
  if (lt >= b.s) {
    const k = popT(lt, b.s + 0.05);
    let c = card(80, 205, 920, 410) + house(540, 330, 92) + text(540, 398, 'RUMAH SAMA', 46, { fill: '#1f9d55' }) + check(718, 382, 1.0);
    const k2 = prog(lt, b.s + 1.0, b.s + 1.6);
    c += bank(230, 548, 0.7, 'BANK A', k2 > 0.99 ? '#ddd' : '#fff') + bank(850, 548, 0.7, 'BANK B', k2 > 0.99 ? '#c9f2d6' : '#fff');
    c += line(310, 512, 750, 512, 6, '#999', { 'stroke-dasharray': '16 14' }) + path('M730 494 L756 512 L730 530', 'none', 6, '#999');
    const dx = lerp(310, 750, eo(k2));
    c += docIcon(dx, 500, 0.62) + text(540, 588, 'PINJAMAN PINDAH', 32, { fill: '#2457c5' });
    ov += pop(c, 540, 410, k);
  }
  return { world, overlay: ov, cam, flash: prog(lt, 0, 0.18) };
}
function toScreen(p, cam) { return { x: 540 + (p.x - cam.x) * cam.z, y: 960 + (p.y - cam.y) * cam.z }; }

function scene5(lt, T) {
  const a = LN('s5a');
  const abu = anim(lt, { ...ABU0(), expr: ex('confident'), hf: [110, -400], hold: { f: 'phone' } }, [
    [a.s + 1.6, { hf: [130, -420] }, 0.3],
  ]);
  const ali = anim(lt, { ...ALI0(), expr: ex('think'), hf: [40, -345] }, [
    [a.s + 2.3, { expr: ex('ohh'), hf: [150, -222] }, 0.25],
    [a.e, { expr: ex('smile') }, 0.3],
  ]);
  let world = mamakBG() + stool(290, '#e0524a') + stool(790, '#3f7fd8') + mamakTable() + glassAt(470, 1120) + glassAt(620, 1120) +
    drawChar(abu, T).svg + drawChar(ali, T).svg;
  const k = popT(lt, 0.2);
  let c = card(80, 205, 920, 410) + phoneBig(540, 380, 140, 250, text(540, 390, 'SAMA', 30, { fill: '#2457c5' }));
  c += text(540, 578, 'TELEFON SAMA', 44);
  const kL = popT(lt, 0.6), kR = popT(lt, a.s + 2.2);
  c += pop(g(rect(-115, -80, 230, 160, 14, '#ffe3e1', 6) + text(0, -20, 'BIL', 40) + text(0, 40, 'MAHAL', 52, { fill: '#e0322b' }), 'translate(220 400)'), 220, 400, kL);
  c += pop(g(rect(-115, -80, 230, 160, 14, '#dcf7e6', 6) + text(0, -20, 'BIL', 40) + text(0, 40, 'MURAH', 52, { fill: '#1f9d55' }), 'translate(860 400)'), 860, 400, kR);
  if (lt > a.s + 2.2) c += cross(220, 400, 1.5 * eo(prog(lt, a.s + 2.2, a.s + 2.4)));
  const ov = pop(c, 540, 410, k);
  return { world, overlay: ov, cam: { x: 540, y: 1040, z: 1.35 } };
}
function scene6(lt, T) {
  const a = LN('s6a'), b = LN('s6b'), c = LN('s6c');
  let world = rect(0, 0, W, H, 0, '#e3b39b', 0);
  for (let i = 0; i < 14; i++) world += path(`M-20 ${i * 150 + 40} Q300 ${i * 150 + 10 + rnd(i) * 40} 600 ${i * 150 + 50} T1120 ${i * 150 + 30}`, 'none', 4, '#cf9c84');
  // tissue
  const pts = [];
  const sx = 120, sy = 420, sz = 840;
  const side = (x0, y0, x1, y1, n, seed) => { for (let i = 0; i < n; i++) { const u = i / n; pts.push([lerp(x0, x1, u) + (rnd(seed + i) - 0.5) * 8, lerp(y0, y1, u) + (rnd(seed + i + 40) - 0.5) * 8]); } };
  side(sx, sy, sx + sz, sy, 24, 1); side(sx + sz, sy, sx + sz, sy + sz, 24, 2); side(sx + sz, sy + sz, sx, sy + sz, 24, 3); side(sx, sy + sz, sx, sy, 24, 4);
  const d = 'M' + pts.map(p => p.map(n1).join(' ')).join(' L') + 'Z';
  world += g(path(d, 'rgba(0,0,0,0.15)', 0), 'translate(12 16)') + path(d, '#fcfbf6', 3, '#c9c4b8');
  world += rect(sx + 40, sy + 40, sz - 80, sz - 80, 4, 'none', 3, '#e4dfd2', { 'stroke-dasharray': '6 10' });
  world += circ(820, 520, 64, 'none', 10, '#c49a6c', { opacity: 0.45 });
  // glass from top
  world += circ(1010, 300, 90, '#fff', 7) + circ(1010, 300, 70, '#f3e3c6', 4, '#c88c50');
  const ink = '#1d3fa8';
  const rows = [
    { s: 'Baki ~RM465k, 25 thn', y: 540, size: 46, t0: 0.0, t1: 0.7, col: '#777' },
    { s: '5.5%  →  RM2,856/bln', y: 680, size: 80, t0: a.s + 0.7, t1: a.e - 0.2, col: ink },
    { s: '4.0%  →  RM2,455/bln', y: 820, size: 80, t0: b.s + 0.1, t1: b.e - 0.1, col: ink },
    { s: 'BEZA: RM401/bln', y: 990, size: 84, t0: c.s + 0.1, t1: c.s + 2.0, col: '#d42a22' },
    { s: '25 thn = RM120,000+', y: 1140, size: 78, t0: c.s + 2.5, t1: c.s + 4.6, col: '#13824a' },
  ];
  let pen = null;
  for (const r of rows) {
    const wdt = measure(r.s, r.size);
    const x0 = 540 - wdt / 2;
    const u = prog(lt, r.t0, r.t1);
    if (u <= 0) continue;
    const id = 'wc' + r.y;
    world += el('clipPath', { id }, rect(x0 - 10, r.y - r.size, wdt * u + 12, r.size * 1.5, 0, '#000', 0));
    world += el('g', { 'clip-path': `url(#${id})` }, text(x0, r.y, r.s, r.size, { font: 'PatrickHand', weight: 400, anchor: 'start', fill: r.col }));
    if (u < 1) pen = { x: x0 + wdt * u, y: r.y - r.size * 0.25 + Math.sin(lt * 38) * 6 };
  }
  if (lt > b.e - 0.05) world += path(`M300 ${862} Q540 ${872} ${lerp(300, 790, eo(prog(lt, b.e - 0.05, b.e + 0.3)))} 860`, 'none', 6, ink);
  if (lt > c.s + 2.0) {
    const u = eo(prog(lt, c.s + 2.0, c.s + 2.6));
    const C = 2 * Math.PI * 330;
    world += ell(540, 965, 340, 80, 'none', 7, '#d42a22', { 'stroke-dasharray': `${n1(C * u)} ${n1(C)}`, transform: 'rotate(-4 540 965)' });
  }
  // pen + hand
  const rest = { x: 860, y: 1260 };
  const pp = pen || rest;
  const hx = pp.x + 34, hy = pp.y + 80;
  world += line(hx + 30, hy + 30, hx + 220, 1990, 14) + line(pp.x, pp.y, pp.x + 52, pp.y + 120, 14, '#2457c5') + line(pp.x, pp.y, pp.x + 8, pp.y + 18, 8) + hand(hx, hy, 24);
  // Ali peeking at the end
  if (lt > c.s + 4.4) {
    const k = eo(prog(lt, c.s + 4.4, c.s + 4.8));
    const ali = actor('ali', { expr: ex('shock', { open: 0.7 }) });
    const hh = headSVG(ali, ali.expr, T, 0, OUT.ali, 105) ;
    world += g(g(hh, 'scale(-1 1)'), `translate(${n1(lerp(1260, 990, k))} 1130) rotate(-14) scale(1.25)`);
  }
  let overlay = text(540, 1700, '*Contoh kiraan sahaja. Kadar & kos sebenar ikut bank.', 30, { fill: '#5a4a40', weight: 500 });
  return { world, overlay, cam: { x: 540, y: 960, z: lerp(1.0, 1.04, lt / 15) }, flash: prog(lt, 0, 0.18) };
}

function scene7(lt, T) {
  const a = LN('s7a'), b = LN('s7b'), c = LN('s7c');
  const abu = anim(lt, { ...ABU0(), expr: ex('neutral') }, [
    [b.s - 0.1, { expr: ex('confident'), hf: [112, -385] }, 0.25],
    [b.s + 4.4, { hf: [150, -330] }, 0.3],
    [c.s, { expr: ex('happy'), hf: [100, -340] }, 0.3],
  ]);
  const nod = lt > b.s && lt < c.s - 1 ? Math.sin(lt * 5) * 3 : 0;
  const ali = anim(lt, { ...ALI0(), expr: ex('think'), hf: [40, -345] }, [
    [a.e + 0.1, { expr: ex('neutral'), hf: [150, -222] }, 0.3],
    [b.s + 3.0, { expr: ex('concern') }, 0.3],
    [b.s + 6.3, { expr: ex('smile') }, 0.3],
    [c.s - 1.0, { hf: [110, -385], hold: { f: 'phone' }, gRotF: 15, expr: ex('lookdown') }, 0.4],
    [c.s - 0.1, { expr: ex('eager', { open: 0.3 }), lean: 6 }, 0.2],
  ]);
  ali.tilt += nod;
  let world = mamakBG() + stool(290, '#e0524a') + stool(790, '#3f7fd8') + mamakTable() + glassAt(470, 1120) + glassAt(620, 1120) +
    drawChar(abu, T).svg + drawChar(ali, T).svg;
  let ov = '';
  if (lt < c.s - 0.6) {
    const kOut = 1 - prog(lt, c.s - 0.9, c.s - 0.6);
    const k = popT(lt, b.s + 0.1) * kOut;
    let cc = card(60, 200, 960, 415);
    const items = [['Yuran guaman', b.s + 0.35], ['Penilaian', b.s + 1.35], ['Duti setem', b.s + 2.1]];
    items.forEach(([s, t0], i) => {
      const kk = popT(lt, t0, 0.3), yy = 268 + i * 72;
      cc += pop(circ(125, yy, 27, '#ffd23f', 6) + text(125, yy + 13, String(i + 1), 34) + text(170, yy + 15, s, 42, { anchor: 'start', weight: 500 }), 125, yy, kk);
    });
    const kt = popT(lt, b.s + 2.9);
    cc += pop(line(95, 475, 530, 475, 5) + text(95, 540, '≈ RM10,000', 60, { anchor: 'start', fill: '#e0322b' }) + text(95, 585, '(contoh)', 28, { anchor: 'start', weight: 500, fill: '#666' }), 300, 530, kt);
    const kc = popT(lt, b.s + 4.5);
    let cal = rect(600, 225, 360, 252, 10, '#fff', 6) + rect(600, 225, 360, 44, 10, '#e0524a', 6) + text(780, 258, '24 BULAN', 30, { fill: '#fff' });
    cal += circ(660, 225, 10, '#fff', 5) + circ(900, 225, 10, '#fff', 5);
    const filled = Math.floor(24 * prog(lt, b.s + 4.8, b.s + 7.2));
    for (let i = 0; i < 24; i++) {
      const cx = 636 + (i % 6) * 49, cy = 280 + Math.floor(i / 6) * 48;
      cal += rect(cx, cy, 42, 42, 4, '#fff', 3);
      if (i < filled) cal += path(`M${cx + 9} ${cy + 23} L${cx + 18} ${cy + 33} L${cx + 35} ${cy + 10}`, 'none', 5);
    }
    cal += text(780, 532, 'Balik modal ≈ 2 thn', 38, { fill: '#1f9d55' }) + text(780, 578, 'RM10k ÷ RM401 ≈ 25 bln', 28, { weight: 500, fill: '#555' });
    cc += pop(cal, 780, 400, kc);
    ov += pop(cc, 540, 410, k);
    if (lt > b.s + 2.9) ov += text(540, 1700, '*Contoh sahaja. Kos sebenar ikut bank & peguam.', 30, { fill: '#5a4a40', weight: 500 });
  } else {
    const k = popT(lt, c.s - 0.5);
    let cc = phoneBig(540, 420, 340, 400, text(540, 320, 'Pinjaman Rumah', 34, { weight: 500 }) + text(540, 395, 'Tempoh lock-in', 40) +
      rect(390, 425, 300, 84, 18, '#1f9d55', 0) + text(540, 484, 'TAMAT ✓', 54, { fill: '#fff' }));
    ov += pop(cc, 540, 420, k);
  }
  return { world, overlay: ov, cam: { x: 540, y: 1040, z: 1.35 } };
}

function scene8(lt, T) {
  const a = LN('s8a'), st = a.e + 0.05;
  const val = anim(lt, actor('valuer', { x: 300, f: 1, hf: [70, -330], hold: { f: 'clipboard' }, gRotF: -8, hb: [40, -300], expr: ex('serious') }), [
    [a.s + 1.6, { lean: 4, tilt: 4 }, 0.6],
  ]);
  val.hold.b = 'pen';
  const ali = anim(lt, actor('ali', { x: 780, f: -1, lean: 8, hf: [70, -330], hb: [56, -330], expr: ex('eager') }), [
    [a.s + 1.6, { lean: 16 }, 1.4],
    [st, { expr: ex('shock'), lean: 4 }, 0.08],
  ]);
  let world = houseBG();
  const V = drawChar(val, T), A = drawChar(ali, T);
  world += V.svg + A.svg;
  let cam = { x: 540, y: lerp(1050, 1020, prog(lt, a.s + 1.6, a.e)), z: lerp(1.22, 1.42, sm(prog(lt, a.s + 1.6, a.e))) };
  let ov = '';
  if (lt > st) {
    const k = eo(prog(lt, st, st + 0.12));
    cam = { x: lerp(cam.x, A.J.head.x, k), y: lerp(cam.y, A.J.head.y + 40, k), z: lerp(cam.z, 2.7, k) };
    let lines = '';
    for (let i = 0; i < 48; i++) {
      const ang = i / 48 * Math.PI * 2 + rnd(i) * 0.08, r0 = 520 + rnd(i + 3) * 160;
      const x1 = 540 + Math.cos(ang) * r0, y1 = 900 + Math.sin(ang) * r0 * 1.5;
      const x2 = 540 + Math.cos(ang) * 1500, y2 = 900 + Math.sin(ang) * 2200;
      const w = 6 + rnd(i + 8) * 14;
      lines += path(`M${n1(x1)} ${n1(y1)} L${n1(x2 + Math.sin(ang) * w)} ${n1(y2 - Math.cos(ang) * w)} L${n1(x2 - Math.sin(ang) * w)} ${n1(y2 + Math.cos(ang) * w)}Z`, INK, 0);
    }
    ov += lines;
    ov += pop(text(880, 470, '?!', 190, { fill: '#e0322b', stroke: '#fff', sw: 18, rot: 10 }), 880, 420, popT(lt, st + 0.1));
    const kb = prog(lt, st + 0.5, st + 1.2);
    if (kb > 0) {
      const full = 'BERSAMBUNG...';
      ov += rect(0, 1500, W, 150, 0, INK, 0, INK, { opacity: 0.85 }) + text(540, 1600, full.slice(0, Math.ceil(full.length * kb)), 80, { fill: '#ffd23f' });
    }
  }
  return { world, overlay: ov, cam, vignette: lt > st ? 1 : 0, noSubs: lt > st + 0.4 };
}

function scene9(lt, T) {
  const a = LN('s9a');
  let world = rect(0, 0, W, H, 0, '#fff8e6', 0);
  for (let i = 0; i < 18; i++) {
    const a0 = i / 18 * Math.PI * 2 + lt * 0.15, a1 = a0 + Math.PI / 18;
    world += path(`M540 900 L${n1(540 + Math.cos(a0) * 2000)} ${n1(900 + Math.sin(a0) * 2000)} L${n1(540 + Math.cos(a1) * 2000)} ${n1(900 + Math.sin(a1) * 2000)}Z`, '#ffefc2', 0);
  }
  world += rect(0, 1450, W, H - 1450, 0, '#efe3c8', 0) + line(0, 1450, W, 1450, 7);
  const wave = Math.sin(lt * 9) * 40;
  const abu = anim(lt, actor('abu', { x: 240, y: 1450, f: 1, s: 0.95, expr: ex('happy'), mute: 1 }), [[a.s + 1.8, { hf: [140, -560], expr: ex('confident') }, 0.3]]);
  const ali = anim(lt, actor('ali', { x: 840, y: 1450, f: -1, s: 0.95, expr: ex('smile'), mute: 1 }), [[a.s + 4.2, { hf: [80, -560], expr: ex('happy') }, 0.3]]);
  if (lt > a.s + 4.4) ali.hf = [80 + wave, -560];
  world += drawChar(abu, T).svg + drawChar(ali, T).svg;
  let ov = '';
  ov += pop(text(540, 300, 'Nak tahu berapa', 74, { stroke: '#fff', sw: 14 }) + text(540, 390, 'anda boleh JIMAT?', 80, { fill: '#e0322b', stroke: '#fff', sw: 14 }), 540, 380, popT(lt, a.s));
  const pulse = 1 + Math.max(0, Math.sin(lt * 6)) * 0.03;
  const kW = popT(lt, a.s + 1.9) * (lt > a.s + 2.3 ? pulse : 1);
  ov += pop(g(rect(150, 512, 790, 170, 85, 'rgba(0,0,0,0.2)', 0) + rect(140, 500, 790, 170, 85, '#25D366', 7) +
    circ(235, 585, 46, '#fff', 6) + path('M205 620 L195 645 L222 628Z', '#fff', 6) + path('M222 568 q-2 26 22 36 l8 -10 l-12 -8 l-6 6 q-10 -6 -12 -18 l6 -6 l-8 -12Z', '#25D366', 0) +
    text(560, 578, 'WhatsApp kami', 60, { fill: '#fff' }) + text(560, 640, 'SEMAKAN PERCUMA', 44, { fill: '#fff27a' }), 'translate(0 -40)'), 540, 545, kW);
  const kF = popT(lt, a.s + 4.3) * (lt > a.s + 4.7 ? pulse : 1);
  ov += pop(rect(250, 670, 580, 110, 55, '#ff2d55', 7) + text(540, 745, '+ FOLLOW → Part 2', 52, { fill: '#fff' }), 540, 725, kF);
  return { world, overlay: ov, cam: { x: 540, y: 960, z: 1 }, flash: prog(lt, 0, 0.2), subY: 1600 };
}

function scene10(lt, T) {
  let world = rect(0, 0, W, H, 0, '#fff4d6', 0);
  for (let i = -10; i < 30; i++) world += line(i * 80, 0, i * 80 - 600, H, 26, '#fbe9bd');
  world += rect(0, 1400, W, H - 1400, 0, '#ecdcb6', 0) + line(0, 1400, W, 1400, 7);
  world += table(250, 640, 1180, 1400) + jar(445, 1180, 1.1, T);
  const ali = anim(lt, actor('ali', { x: 830, y: 1400, f: -1, lean: 8, hf: [170, -235], expr: ex('sideeye') }), [[3.0, { expr: ex('eager'), lean: 12 }, 0.3]]);
  world += drawChar(ali, T).svg;
  const hk = popT(lt, 0.9);
  world += pop(house(170, 900, 140) + line(270, 880, 270, 700, 12, '#1f9d55') + path('M240 730 L270 690 L300 730', 'none', 12, '#1f9d55') + text(170, 960, 'NILAI ↑', 40, { fill: '#1f9d55' }), 200, 850, hk);
  let ov = '';
  ov += pop(text(540, 380, 'PART 2', 190, { fill: '#ffc928', stroke: INK, sw: 16, ls: 4 }), 540, 320, popT(lt, 0.35));
  ov += pop(text(540, 520, 'Rumah Ali Naik Nilai.', 68, { stroke: '#fff', sw: 12 }), 540, 500, popT(lt, 1.0));
  ov += pop(text(540, 610, 'Boleh Keluarkan Duit?', 72, { fill: '#e0322b', stroke: '#fff', sw: 12 }), 540, 590, popT(lt, 2.0));
  const ks = popT(lt, 3.9, 0.25);
  ov += pop(g(rect(-250, -60, 500, 120, 14, 'none', 10, '#e0322b') + text(0, 24, 'AKAN DATANG', 68, { fill: '#e0322b' }), 'translate(540 1560) rotate(-6)'), 540, 1560, ks);
  return { world, overlay: ov, cam: { x: 540, y: 960, z: lerp(1, 1.04, lt / 5.5) }, flash: prog(lt, 0, 0.2), noSubs: true, noEp: true };
}

const SCENES = { 1: scene1, 2: scene2, 3: scene3, 4: scene4, 5: scene5, 6: scene6, 7: scene7, 8: scene8, 9: scene9, 10: scene10 };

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
  if (!r.noEp) s += g(rect(0, 0, 250, 64, 32, INK, 0) + text(125, 44, 'EPISOD 1', 34, { fill: '#ffd23f' }), 'translate(40 150)');
  SUBY = r.subY || 1520;
  if (!r.noSubs) s += subtitles(T);
  if (r.flash !== undefined && r.flash < 1) s += rect(0, 0, W, H, 0, '#fff', 0, INK, { opacity: n1(1 - r.flash) });
  document.getElementById('stage').innerHTML = s;
}
window.renderAt = renderAt;
window.TOTAL = TL.total;
