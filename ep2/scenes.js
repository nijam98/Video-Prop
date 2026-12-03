'use strict';
// Episode 2 scenes: Rumah naik nilai, boleh keluar duit? (cash-out refinance)
const ABU0 = () => actor('abu', { x: 290, f: 1, sit: 1, hf: [150, -222], hb: [56, -128], expr: ex('neutral') });
const ALI0 = () => actor('ali', { x: 790, f: -1, sit: 1, hf: [150, -222], hb: [56, -128], expr: ex('neutral') });
const MC = { x: 540, y: 1040, z: 1.35 };
function toScreen(p, cam) { return { x: 540 + (p.x - cam.x) * cam.z, y: 960 + (p.y - cam.y) * cam.z }; }
function mamakWorld(abu, ali, T, extra = '') {
  const A = drawChar(abu, T), B = drawChar(ali, T);
  return { svg: mamakBG() + stool(290, '#e0524a') + stool(790, '#3f7fd8') + mamakTable() + glassAt(470, 1120) + glassAt(620, 1120) + extra + A.svg + B.svg, A, B };
}
function tag(x, y, w, label, value, col, k) {
  return pop(card(x, y, w, 150, '#fff', 24) + text(x + 30, y + 52, label, 38, { anchor: 'start', weight: 500 }) +
    text(x + 30, y + 125, value, 74, { anchor: 'start', fill: col }), x + w / 2, y + 75, k);
}

// 1 — hook: valuer reveals the value
function scene1(lt, T) {
  const a = LN('s1a'), b = LN('s1b');
  const val = anim(lt, actor('valuer', { x: 300, f: 1, hf: [70, -330], hold: { f: 'clipboard', b: 'pen' }, gRotF: -8, hb: [40, -300], expr: ex('serious'), lean: 4, tilt: 4 }), [
    [a.e - 1.5, { expr: ex('serious', { curve: 0.4 }) }, 0.3],
  ]);
  const ali = anim(lt, actor('ali', { x: 780, f: -1, lean: 16, hf: [70, -330], hb: [56, -330], expr: ex('eager') }), [
    [b.s - 0.1, { expr: ex('shock'), lean: -6, hf: [60, -470], hb: [-20, -470] }, 0.12],
    [b.s + 1.4, { expr: ex('shock', { open: 0.4 }), hf: [40, -330], hb: [30, -340] }, 0.3],
  ]);
  const V = drawChar(val, T), A = drawChar(ali, T);
  const world = houseBG() + V.svg + A.svg;
  let ov = tag(50, 230, 470, 'Nilai rumah', 'RM650,000', '#1f9d55', popT(lt, a.e - 1.3));
  ov += tag(560, 230, 470, 'Baki pinjaman', 'RM465,000', '#e0322b', popT(lt, b.s + 1.5));
  const shake = lt > b.s && lt < b.s + 0.35 ? (1 - (lt - b.s) / 0.35) * 12 : 0;
  return { world, overlay: ov, cam: { x: 540, y: 1030, z: lerp(1.45, 1.32, sm(prog(lt, b.s, b.s + 0.4))) }, shake };
}

// 2 — 5-second recap of Part 1 as polaroids
function polaroid(cx, cy, rot, k, inner, caption, id) {
  if (k <= 0) return '';
  const w = 400, h = 450;
  const body = rect(-w / 2 + 10, -h / 2 + 14, w, h, 6, 'rgba(0,0,0,0.2)', 0) + rect(-w / 2, -h / 2, w, h, 6, '#fff', 6) +
    el('clipPath', { id }, rect(-w / 2 + 22, -h / 2 + 22, w - 44, 320, 0, '#000', 0)) +
    el('g', { 'clip-path': `url(#${id})` }, rect(-w / 2 + 22, -h / 2 + 22, w - 44, 320, 0, '#eee', 0) + inner) +
    rect(-w / 2 + 22, -h / 2 + 22, w - 44, 320, 0, 'none', 4) +
    text(0, h / 2 - 40, caption, 46, { font: 'PatrickHand', weight: 400 });
  const sc = lerp(1.8, 1.25, eo(k)), rr = lerp(rot * 3, rot, eo(k));
  return g(body, `translate(${cx} ${cy}) rotate(${n1(rr)}) scale(${sc.toFixed(3)})`, { opacity: n1(clamp(k * 3)) });
}
function scene2(lt, T) {
  const a = LN('s2a');
  let world = rect(0, 0, W, H, 0, '#d9b48a', 0);
  for (let i = 0; i < 300; i++) world += circ(rnd(i) * W, rnd(i + 500) * H, 3 + rnd(i + 900) * 4, '#c49d72', 0);
  const mini = g(mamakBG() + stool(290, '#e0524a') + stool(790, '#3f7fd8') + mamakTable() + glassAt(470, 1120) + glassAt(620, 1120) +
    drawChar({ ...ABU0(), expr: ex('smug') }, T).svg + drawChar({ ...ALI0(), expr: ex('shock') }, T).svg, 'translate(0 -43) scale(0.52) translate(-540 -1050)');
  const tis = rect(-180, -200, 360, 340, 0, '#fcfbf6', 0) + text(0, -110, '5.5% → 4%', 64, { font: 'PatrickHand', weight: 400, fill: '#1d3fa8' }) +
    text(0, -20, 'RM2,856', 52, { font: 'PatrickHand', weight: 400, fill: '#999' }) + line(-90, -36, 90, -36, 5, '#d42a22') +
    text(0, 60, 'RM2,455', 60, { font: 'PatrickHand', weight: 400, fill: '#13824a' });
  const sav = rect(-180, -200, 360, 340, 0, '#dcf7e6', 0) + text(0, -80, 'JIMAT', 70, { fill: '#1f9d55' }) + text(0, 20, 'RM401', 96, { fill: '#1f9d55' }) + text(0, 80, 'sebulan', 40, { weight: 500 });
  let ov = '';
  ov += polaroid(330, 620, -6, prog(lt, 0.35, 0.65), mini, 'Kedai mamak', 'pa');
  ov += polaroid(745, 890, 5, prog(lt, 1.85, 2.15), tis, 'Tukar kadar', 'pb');
  ov += polaroid(350, 1130, -3, prog(lt, 3.55, 3.85), sav, 'Jimat tiap bulan!', 'pc');
  ov += g(rect(-210, -50, 420, 100, 50, '#e0322b', 7) + text(0, 22, 'RECAP PART 1', 54, { fill: '#fff' }), 'translate(760 300) rotate(3)');
  return { world, overlay: ov, cam: { x: 540, y: 960, z: lerp(1, 1.05, lt / 6.5) }, flash: prog(lt, 0, 0.2) };
}

// 3 — the house as a glass jar; equity flows out as cash
function jarHouse(lt, debtU, eqU, tapU, drain) {
  const L = 380, R = 820, B = 1300, Tp = 880, apex = 690;
  const shape = `M${L} ${B} L${L} ${Tp} L600 ${apex} L${R} ${Tp} L${R} ${B}Z`;
  const cap = B - 10 - Tp;
  const debtTop = B - 10 - cap * 0.715 * debtU;
  const eqTop = lerp(debtTop, Tp + drain, eqU);
  let s = el('clipPath', { id: 'jarclip' }, path(shape, '#000', 0));
  let liq = rect(L, debtTop, R - L, B - debtTop, 0, '#e8645c', 0);
  if (eqU > 0) liq += path(`M${L} ${n1(eqTop)} Q500 ${n1(eqTop - 8 + Math.sin(lt * 4) * 6)} 600 ${n1(eqTop)} T${R} ${n1(eqTop)} L${R} ${n1(debtTop)} L${L} ${n1(debtTop)}Z`, '#5cc98a', 0);
  liq += line(L, debtTop, R, debtTop, 4, '#b8463f', { opacity: debtU > 0 ? 1 : 0 });
  s += rect(L, 700, R - L, 600, 0, 'rgba(200,230,255,0.35)', 0, INK, { 'clip-path': 'url(#jarclip)' });
  s += el('g', { 'clip-path': 'url(#jarclip)' }, liq);
  // glass shine + outline + door frame
  s += path(`M${L + 30} ${B - 40} L${L + 30} ${Tp + 30}`, 'none', 10, 'rgba(255,255,255,0.8)') + path(shape, 'none', 9);
  s += rect(560, 1180, 80, 120, 4, 'none', 5, 'rgba(27,27,27,0.35)');
  // labels inside the liquid
  const lab = { fill: '#fff', stroke: INK, sw: 8 };
  if (debtU > 0.3) s += pop(text(600, (debtTop + B) / 2 - 10, 'HUTANG BANK', 46, lab) + text(600, (debtTop + B) / 2 + 48, 'RM465k', 58, lab), 600, (debtTop + B) / 2, eback(prog(debtU, 0.3, 1)));
  if (eqU > 0.3) s += pop(text(600, (Tp + debtTop) / 2 + 2, 'NILAI LEBIH', 42, lab) + text(600, (Tp + debtTop) / 2 + 50, 'RM185k', 50, lab), 600, (Tp + debtTop) / 2 + 20, eback(prog(eqU, 0.3, 1)));
  // tap
  if (tapU > 0) {
    const ty = 950;
    s += rect(R - 4, ty - 16, 60, 32, 6, '#bbb', 6) + rect(R + 40, ty - 40, 16, 30, 4, '#999', 5) + rect(R + 44, ty + 14, 14, 20, 3, '#bbb', 5);
  }
  return s;
}
function scene3(lt, T) {
  const a = LN('s3a'), b = LN('s3b'), c = LN('s3c');
  const sw = b.s - 0.15;
  if (lt < sw) {
    const abu = { ...ABU0(), expr: ex('confident') };
    const ali = anim(lt, { ...ALI0(), expr: ex('think'), hf: [40, -345] }, []);
    const M = mamakWorld(abu, ali, T);
    return { world: M.svg, overlay: tapeLabel('Malam tu, kedai mamak...'), cam: MC, flash: prog(lt, 0, 0.2) };
  }
  let world = rect(0, 0, W, H, 0, '#f7f6f1', 0);
  for (let x = 0; x <= W; x += 60) world += line(x, 0, x, H, 2, '#e6e4dc');
  for (let y = 0; y <= H; y += 60) world += line(0, y, W, y, 2, '#e6e4dc');
  world += rect(0, 1400, W, H - 1400, 0, '#e8e3d8', 0) + line(0, 1400, W, 1400, 7);
  const debtU = eo(prog(lt, b.s + 2.0, b.s + 3.0)), eqU = eo(prog(lt, b.s + 3.3, b.s + 4.3));
  const tapU = prog(lt, c.s + 0.6, c.s + 0.9), flow = prog(lt, c.s + 0.9, c.s + 1.2);
  const drain = 60 * prog(lt, c.s + 1.0, c.s + 4.5);
  const k = popT(lt, sw + 0.1);
  world += pop(jarHouse(lt, debtU, eqU, tapU, drain), 600, 1000, k);
  if (flow > 0) {
    const fx = 878, fy = 984;
    const len = flow;
    world += path(`M${fx} ${fy} Q${fx + 10} ${fy + 120} ${fx + 40} ${n1(fy + 300 * len)}`, 'none', 16, '#5cc98a');
    const pileN = Math.floor(14 * prog(lt, c.s + 1.2, c.s + 4.2));
    for (let i = 0; i < pileN; i++) world += banknote(900 + (rnd(i) - 0.5) * 110, 1370 - Math.floor(i / 3) * 18, (rnd(i + 4) - 0.5) * 50);
    for (let i = 0; i < 6; i++) {
      const tt = ((lt - c.s - 1.0) * 1.3 + i / 6) % 1;
      if (lt > c.s + 1.0) world += banknote(fx + 30 + Math.sin(tt * 6 + i) * 30, fy + 40 + tt * 320, tt * 360 + i * 40, 0.8);
    }
  }
  const abu = anim(lt, actor('abu', { x: 170, y: 1400, f: 1, s: 0.85, expr: ex('confident'), hf: [140, -400] }), [
    [b.s + 2.0, { hf: [170, -300] }, 0.3],
    [b.s + 3.3, { hf: [170, -470] }, 0.3],
    [c.s + 0.5, { hf: [150, -420], expr: ex('happy') }, 0.3],
  ]);
  world += drawChar(abu, T).svg;
  let ov = pop(card(140, 230, 800, 150, '#fff', 24) + text(540, 300, 'CASH OUT', 70, { fill: '#1f9d55' }) + text(540, 356, '= keluarkan nilai lebih jadi duit', 36, { weight: 500 }), 540, 300, popT(lt, c.s + 0.3));
  if (lt < c.s + 0.3) ov += pop(card(190, 240, 700, 110, '#fff', 24) + text(540, 315, 'Rumah = tabung kaca', 56), 540, 295, popT(lt, sw + 0.3));
  return { world, overlay: ov, cam: { x: 540, y: 960, z: 1 }, flash: lt < sw + 0.2 ? prog(lt, sw, sw + 0.2) : undefined, subY: 1560 };
}

// 4 — napkin maths
function scene4(lt, T) {
  const a = LN('s4a'), b = LN('s4b');
  const ink = '#1d3fa8';
  const rows = [
    { s: 'Nilai rumah RM650k', y: 540, size: 46, t0: a.s, t1: a.s + 0.8, col: '#777' },
    { s: 'Bank bagi ≤ 90%', y: 610, size: 46, t0: a.s + 1.0, t1: a.s + 2.6, col: '#777' },
    { s: '90% × RM650k', y: 730, size: 82, t0: a.s + 2.8, t1: a.s + 5.8, col: ink },
    { s: '= RM585k', y: 840, size: 82, t0: a.s + 6.0, t1: a.e - 0.1, col: ink },
    { s: '− baki RM465k', y: 960, size: 82, t0: b.s + 0.1, t1: b.s + 1.4, col: '#d42a22' },
    { line: 1, x0: 280, x1: 800, y: 1000, t0: b.s + 1.4, t1: b.s + 1.7, col: ink },
    { s: '= RM120k', y: 1130, size: 104, t0: b.s + 1.8, t1: b.e - 0.2, col: '#13824a' },
    { ring: 1, rx: 250, ry: 82, y: 1100, t0: b.e - 0.2, t1: b.e + 0.4, col: '#13824a' },
  ];
  const world = tissueWorld(lt, rows);
  const ov = text(540, 1700, '*Margin & kelayakan ikut bank (DSR, profil kredit).', 30, { fill: '#5a4a40', weight: 500 });
  return { world, overlay: ov, cam: { x: 540, y: 960, z: lerp(1.0, 1.04, lt / 12) }, flash: prog(lt, 0, 0.18) };
}

// 5 — Ali dreams of a car; Abu: it's debt
function barChart(lt, bars) {
  // bars: [{label, v, col, t0}]
  let s = '';
  const base = 570, sc = 0.22, x0 = 250, gap = 290;
  s += line(110, base, 970, base, 6);
  const asal = base - (2856 - 2000) * sc;
  s += line(120, asal, 960, asal, 4, '#888', { 'stroke-dasharray': '12 10' }) + text(965, asal - 10, 'asal', 28, { anchor: 'end', fill: '#888', weight: 500 });
  bars.forEach((b, i) => {
    const u = eo(prog(lt, b.t0, b.t0 + 0.6));
    if (u <= 0) return;
    const h = (b.v - 2000) * sc * u, x = x0 + i * gap;
    s += rect(x - 70, base - h, 140, h, 8, b.col, 6, INK, { opacity: b.dim ? 0.45 : 1 });
    s += text(x, base - h - 16, RM(lerp(2000, b.v, u)), 40, { fill: b.tc || INK });
    s += text(x, base + 40, b.label, 30, { weight: 500 });
  });
  return s;
}
function scene5(lt, T) {
  const a = LN('s5a'), b = LN('s5b'), c = LN('s5c');
  const bounce = lt < b.s ? Math.abs(Math.sin(lt * 8)) * 8 : 0;
  const ali = anim(lt, { ...ALI0(), expr: ex('starry'), hf: [90, -470], hb: [-10, -470] }, [
    [b.s, { expr: ex('shock', { open: 0.3 }), hf: [150, -222], hb: [56, -128] }, 0.15],
    [b.e, { expr: ex('awkward') }, 0.3],
    [c.s + 4.4, { expr: ex('worried') }, 0.3],
  ]);
  ali.y -= bounce;
  const abu = anim(lt, { ...ABU0(), expr: ex('neutral') }, [
    [b.s - 0.1, { expr: ex('angry'), hf: [120, -380], lean: 6 }, 0.12],
    [c.s, { expr: ex('confident'), hf: [150, -320], lean: 0 }, 0.3],
  ]);
  const M = mamakWorld(abu, ali, T);
  let ov = '';
  if (lt < b.s + 0.2) {
    const k = popT(lt, 0.3) * (lt > b.s ? 1 - prog(lt, b.s, b.s + 0.15) : 1);
    const hs = toScreen(M.B.J.head, MC);
    let cl = cloud(540, 410, 760, 380) + car(540, 520, 1.25 + Math.sin(lt * 3) * 0.02, '#e0322b');
    for (let i = 0; i < 4; i++) cl += star([270, 330, 760, 820][i], [380, 500, 380, 500][i], 16 + Math.sin(lt * 9 + i) * 5, '#ffd23f', 4);
    cl += text(540, 330, 'KERETA BARU!', 46, { fill: '#e0322b' });
    cl += circ(hs.x - 60, hs.y - 175, 16, '#fff', 6) + circ(hs.x - 100, hs.y - 215, 24, '#fff', 6);
    ov += pop(cl, 540, 420, k);
  }
  if (lt > b.s && lt < b.s + 0.5) { // pop burst
    const u = prog(lt, b.s, b.s + 0.5);
    for (let i = 0; i < 12; i++) { const ang = i / 12 * Math.PI * 2; ov += line(540 + Math.cos(ang) * 200 * u, 420 + Math.sin(ang) * 150 * u, 540 + Math.cos(ang) * (200 * u + 60), 420 + Math.sin(ang) * (150 * u + 45), 9, INK, { opacity: n1(1 - u) }); }
  }
  if (lt > b.s + 0.1 && lt < c.s) ov += pop(card(160, 250, 760, 200) + text(540, 330, 'INI HUTANG,', 66, { fill: '#e0322b' }) + text(540, 410, 'BUKAN DUIT FREE!', 62), 540, 350, popT(lt, b.s + 0.1));
  if (lt >= c.s) {
    let cc = card(80, 205, 920, 420) + barChart(lt, [
      { label: 'Asal', v: 2856, col: '#cfcfcf', t0: c.s + 0.2 },
      { label: 'Ambil semua', v: 3088, col: '#e8645c', t0: c.s + 1.9, tc: '#e0322b' },
    ]);
    if (lt > c.s + 4.5) cc += pop(g(rect(-120, -40, 240, 80, 10, 'none', 8, '#e0322b') + text(0, 20, 'MAHAL!', 56, { fill: '#e0322b' }), 'translate(820 330) rotate(-10)'), 820, 330, popT(lt, c.s + 4.5, 0.25));
    ov += pop(cc, 540, 410, popT(lt, c.s));
  }
  const shake = lt > b.s && lt < b.s + 0.3 ? (1 - (lt - b.s) / 0.3) * 10 : 0;
  return { world: M.svg, overlay: ov, cam: MC, shake, flash: prog(lt, 0, 0.18) };
}

// 6 — the sensible option: take only RM50k
function scene6(lt, T) {
  const a = LN('s6a'), b = LN('s6b');
  const abu = anim(lt, { ...ABU0(), expr: ex('confident'), hf: [112, -385] }, [
    [b.s, { hf: [150, -320] }, 0.3],
  ]);
  const ali = anim(lt, { ...ALI0(), expr: ex('think'), hf: [40, -345] }, [
    [a.s + 4.3, { expr: ex('smile'), hf: [150, -222] }, 0.3],
    [b.s + 4.6, { expr: ex('ohh') }, 0.25],
    [b.e - 0.3, { expr: ex('concern') }, 0.3],
  ]);
  const M = mamakWorld(abu, ali, T);
  let ov = '';
  if (lt < b.s - 0.1) {
    let cc = card(80, 205, 920, 420) + barChart(lt, [
      { label: 'Asal', v: 2856, col: '#cfcfcf', t0: -1 },
      { label: 'Ambil semua', v: 3088, col: '#e8645c', t0: -1, dim: 1, tc: '#c99' },
      { label: 'Ambil RM50k', v: 2718, col: '#5cc98a', t0: a.s + 2.2, tc: '#1f9d55' },
    ]);
    if (lt > a.s + 4.3) cc += check(850, 270, 1.3);
    ov += pop(cc, 540, 410, popT(lt, 0.05, 0.25));
  } else {
    let cc = card(80, 205, 920, 420);
    cc += text(270, 270, 'PINJAM', 44) + text(810, 270, 'BAYAR BALIK', 44);
    cc += coinStack(270, 520, 8) + text(270, 590, 'RM50k', 52);
    const n = Math.round(lerp(8, 13, prog(lt, b.s + 3.6, b.s + 5.6)));
    cc += coinStack(810, 520, n, 1, '#ffb020') + (lt > b.s + 4.6 ? text(810, 590, '≈ RM79k', 52, { fill: '#e0322b' }) : '');
    cc += line(380, 450, 680, 450, 8) + path('M660 430 L690 450 L660 470', 'none', 8) + text(530, 425, '25 tahun', 36, { weight: 500 });
    if (lt > b.s + 5.2) cc += text(530, 500, '(faedah ≈ RM29k)', 30, { weight: 500, fill: '#666' });
    ov += pop(cc, 540, 410, popT(lt, b.s - 0.1));
  }
  ov += text(540, 1700, '*Contoh pada kadar 4%, 25 tahun.', 30, { fill: '#5a4a40', weight: 500 });
  return { world: M.svg, overlay: ov, cam: MC };
}

// 7 — what to use it for
function scene7(lt, T) {
  const a = LN('s7a'), b = LN('s7b'), c = LN('s7c');
  const abu = anim(lt, { ...ABU0(), expr: ex('confident'), hf: [112, -385] }, [
    [b.s, { expr: ex('serious'), hf: [130, -400] }, 0.2],
    [c.s, { expr: ex('smile'), hf: [150, -222] }, 0.3],
  ]);
  const nod = lt < c.s ? Math.sin(lt * 5) * 3 : 0;
  const ali = anim(lt, { ...ALI0(), expr: ex('neutral') }, [
    [c.s - 0.1, { expr: ex('awkward', { open: 0.1 }), hf: [70, -460], hb: [10, -460] }, 0.2],
  ]);
  ali.tilt += nod;
  const M = mamakWorld(abu, ali, T);
  let cc = card(60, 200, 960, 425);
  cc += rect(80, 220, 440, 70, 16, '#dcf7e6', 0) + text(300, 270, '✔ GUNA UNTUK', 44, { fill: '#1f9d55' });
  cc += rect(560, 220, 440, 70, 16, '#ffe3e1', 0) + text(780, 270, '✘ ELAK', 44, { fill: '#e0322b' });
  const good = [['Hutang faedah tinggi', a.s + 1.4], ['Renovate rumah', a.s + 2.9], ['Dana kecemasan', a.s + 4.0]];
  const bad = [['Kereta mewah', b.s + 0.6], ['Percutian', b.s + 1.3], ['Gaya hidup', b.s + 2.0]];
  good.forEach(([s, t0], i) => { const y = 350 + i * 85; cc += pop(check(115, y - 12, 0.8) + text(150, y, s, 36, { anchor: 'start', weight: 500 }), 300, y - 12, popT(lt, t0, 0.3)); });
  bad.forEach(([s, t0], i) => { const y = 350 + i * 85; cc += pop(cross(600, y - 12, 0.55) + text(635, y, s, 36, { anchor: 'start', weight: 500 }), 780, y - 12, popT(lt, t0, 0.3)); });
  const ov = pop(cc, 540, 410, popT(lt, 0.1));
  return { world: M.svg, overlay: ov, cam: MC };
}

// 8 — cliffhanger at home
function scene8(lt, T) {
  const a = LN('s8a'), st = a.e + 0.05;
  const walkEnd = 1.7;
  const wx = lerp(1220, 770, sm(prog(lt, 0.1, walkEnd)));
  let ali = anim(lt, actor('ali', { x: wx, f: -1, expr: ex('happy') }), [
    [a.s - 0.2, { expr: ex('smile') }, 0.3],
    [a.s + 1.2, { expr: ex('concern') }, 0.3],
    [st, { expr: ex('shock'), lean: -6, hf: [60, -470], hb: [-20, -470] }, 0.08],
  ]);
  if (lt < walkEnd) { Object.assign(ali, walkPose((1220 - wx) / 45)); ali.y = 1330 - Math.abs(Math.cos((1220 - wx) / 45)) * 6; }
  const hal = anim(lt, actor('halimah', { x: 330, f: 1, hf: [80, -330], hb: [60, -320], hold: { f: 'envelope' }, gRotF: 0, expr: ex('concern') }), [
    [a.s, { expr: ex('sad', { curve: -0.4 }) }, 0.4],
    [a.s + 1.8, { hf: [130, -400], gRotF: -8 }, 0.35],
  ]);
  let world = homeBG() + sofa();
  const Hh = drawChar(hal, T), A = drawChar(ali, T);
  world += Hh.svg + A.svg;
  if (lt > a.s + 2.0) world += pop(text(Hh.J.hf.x + 40, Hh.J.hf.y - 70, 'KAD KREDIT', 30, { fill: '#e0322b', stroke: '#fff', sw: 8 }), Hh.J.hf.x + 40, Hh.J.hf.y - 80, popT(lt, a.s + 2.0));
  let cam = { x: 540, y: 1040, z: lerp(1.22, 1.38, sm(prog(lt, a.s, a.e))) };
  let ov = lt < walkEnd + 0.6 ? tapeLabel('Malam tu, di rumah...') : '';
  if (lt > st) {
    const k = eo(prog(lt, st, st + 0.12));
    cam = { x: lerp(cam.x, A.J.head.x, k), y: lerp(cam.y, A.J.head.y + 40, k), z: lerp(cam.z, 2.7, k) };
    ov += speedLines();
    ov += pop(text(880, 470, '?!', 190, { fill: '#e0322b', stroke: '#fff', sw: 18, rot: 10 }), 880, 420, popT(lt, st + 0.1));
    ov += bersambung(lt, st);
  }
  return { world, overlay: ov, cam, vignette: lt > st ? 1 : 0, noSubs: lt > st + 0.4, flash: prog(lt, 0, 0.2) };
}

// 9 — CTA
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
  const ali = anim(lt, actor('ali', { x: 840, y: 1450, f: -1, s: 0.95, expr: ex('smile'), mute: 1 }), [[a.s + 4.4, { hf: [80, -560], expr: ex('happy') }, 0.3]]);
  if (lt > a.s + 4.6) ali.hf = [80 + wave, -560];
  world += drawChar(abu, T).svg + drawChar(ali, T).svg;
  let ov = '';
  ov += pop(text(540, 300, 'Berapa NILAI LEBIH', 74, { fill: '#1f9d55', stroke: '#fff', sw: 14 }) + text(540, 390, 'rumah anda?', 80, { stroke: '#fff', sw: 14 }), 540, 350, popT(lt, a.s));
  const pulse = 1 + Math.max(0, Math.sin(lt * 6)) * 0.03;
  const kW = popT(lt, a.s + 2.3) * (lt > a.s + 2.7 ? pulse : 1);
  ov += pop(g(rect(150, 512, 790, 170, 85, 'rgba(0,0,0,0.2)', 0) + rect(140, 500, 790, 170, 85, '#25D366', 7) +
    circ(235, 585, 46, '#fff', 6) + path('M205 620 L195 645 L222 628Z', '#fff', 6) + path('M222 568 q-2 26 22 36 l8 -10 l-12 -8 l-6 6 q-10 -6 -12 -18 l6 -6 l-8 -12Z', '#25D366', 0) +
    text(560, 578, 'WhatsApp kami', 60, { fill: '#fff' }) + text(560, 640, 'SEMAKAN PERCUMA', 44, { fill: '#fff27a' }), 'translate(0 -40)'), 540, 545, kW);
  const kF = popT(lt, a.s + 4.5) * (lt > a.s + 4.9 ? pulse : 1);
  ov += pop(rect(250, 670, 580, 110, 55, '#ff2d55', 7) + text(540, 745, '+ FOLLOW → Part 3', 52, { fill: '#fff' }), 540, 725, kF);
  return { world, overlay: ov, cam: { x: 540, y: 960, z: 1 }, flash: prog(lt, 0, 0.2), subY: 1600 };
}

// 10 — Part 3 teaser
function scene10(lt, T) {
  let world = rect(0, 0, W, H, 0, '#fff4d6', 0);
  for (let i = -10; i < 30; i++) world += line(i * 80, 0, i * 80 - 600, H, 26, '#fbe9bd');
  world += rect(0, 1400, W, H - 1400, 0, '#ecdcb6', 0) + line(0, 1400, W, 1400, 7);
  world += table(200, 640, 1180, 1400);
  const m = eo(prog(lt, 2.4, 3.3));
  const cards = [[-120, -30, '#3d7fd9'], [0, -60, '#ffb020'], [120, -30, '#e0322b']];
  if (m < 1) cards.forEach(([dx, dy, col], i) => { world += creditCard(420 + dx * (1 - m), 1100 + dy * (1 - m), 0.9, col, (i - 1) * 14 * (1 - m)); });
  if (m > 0.6) world += pop(creditCard(420, 1080, 1.15, '#1f9d55', 0, 'SATU'), 420, 1080, popT(lt, 3.1));
  const hal = anim(lt, actor('halimah', { x: 820, y: 1400, f: -1, hf: [90, -330], hold: { f: 'cards' }, expr: ex('worried') }), [[3.3, { expr: ex('hopeful') }, 0.3]]);
  world += drawChar(hal, T).svg;
  let ov = '';
  ov += pop(text(540, 380, 'PART 3', 190, { fill: '#ffc928', stroke: INK, sw: 16, ls: 4 }), 540, 320, popT(lt, 0.35));
  ov += pop(text(540, 520, 'Hutang Kad Kredit Halimah.', 62, { stroke: '#fff', sw: 12 }), 540, 500, popT(lt, 1.0));
  ov += pop(text(540, 610, 'Satukan Jadi Satu?', 72, { fill: '#e0322b', stroke: '#fff', sw: 12 }), 540, 590, popT(lt, 2.0));
  ov += pop(g(rect(-250, -60, 500, 120, 14, 'none', 10, '#e0322b') + text(0, 24, 'AKAN DATANG', 68, { fill: '#e0322b' }), 'translate(540 1560) rotate(-6)'), 540, 1560, popT(lt, 3.9, 0.25));
  return { world, overlay: ov, cam: { x: 540, y: 960, z: lerp(1, 1.04, lt / 5.5) }, flash: prog(lt, 0, 0.2), noSubs: true, noEp: true };
}

const SCENES = { 1: scene1, 2: scene2, 3: scene3, 4: scene4, 5: scene5, 6: scene6, 7: scene7, 8: scene8, 9: scene9, 10: scene10 };
