'use strict';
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
