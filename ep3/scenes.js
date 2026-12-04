'use strict';
// Episode 3 scenes: Hutang kad kredit Halimah (debt consolidation)
function toScreen(p, cam) { return { x: 540 + (p.x - cam.x) * cam.z, y: 960 + (p.y - cam.y) * cam.z }; }
const HC = { x: 610, y: 1040, z: 1.25 };   // living-room camera with Abu visiting
const ABU0 = () => actor('abu', { x: 300, f: 1, sit: 1, hf: [120, -300], hb: [56, -128], expr: ex('neutral') });
const ALI0 = () => actor('ali', { x: 690, f: -1, sit: 1, hf: [70, -130], hb: [52, -126], expr: ex('neutral') });
const HAL0 = () => actor('halimah', { x: 870, f: -1, sit: 1, hf: [70, -140], hb: [50, -140], expr: ex('neutral') });
function livingRoom(abu, ali, hal, T, extra = '') {
  const A = drawChar(abu, T), B = drawChar(ali, T), C = drawChar(hal, T);
  const svg = homeBG() + sofa() + stool(300, '#c9a06a') + table(390, 600, 1180) + glassAt(450, 1180, 0.85) + glassAt(540, 1180, 0.85) +
    extra + C.svg + B.svg + A.svg;
  return { svg, A, B, C };
}
function minicards(x, y, s, k) {
  return pop(creditCard(x - 70 * s, y + 10 * s, s, '#3d7fd9', -14) + creditCard(x, y - 10 * s, s, '#ffb020', 0) + creditCard(x + 70 * s, y + 10 * s, s, '#e0322b', 14), x, y, k);
}

// 1 — hook: three cards, RM30k, statement unrolls to the floor
function scene1(lt, T) {
  const a = LN('s1a');
  const un = eo(prog(lt, a.e - 0.7, a.e + 0.5));
  const hal = anim(lt, actor('halimah', { x: 330, f: 1, hf: [90, -350], hb: [60, -320], expr: ex('sad', { curve: -0.4 }) }), [
    [a.e - 0.8, { hf: [120, -420], expr: ex('sad', { curve: -0.6, tear: 1 }) }, 0.3],
  ]);
  const ali = anim(lt, actor('ali', { x: 770, f: -1, expr: ex('concern') }), [
    [a.e - 1.4, { expr: ex('shock', { open: 0.5 }), lean: -4 }, 0.15],
    [a.e + 0.4, { expr: ex('shock'), hf: [60, -470], hb: [-20, -470] }, 0.12],
  ]);
  const Hh = drawChar(hal, T), A = drawChar(ali, T);
  let world = homeBG() + sofa() + Hh.svg + A.svg;
  // statement paper: hangs from Halimah's hand, unrolls to the floor, then rolls toward Ali
  const hx = Hh.J.hf.x - 20, hy = Hh.J.hf.y + 10;
  const drop = lerp(120, 1330 - hy, un);
  const along = un > 0.85 ? lerp(0, 330, prog(lt, a.e + 0.3, a.e + 1.0)) : 0;
  let pp = rect(hx, hy, 90, drop, 2, '#fff', 5);
  for (let y = hy + 60; y < hy + drop - 10; y += 26) pp += line(hx + 14, y, hx + 76, y, 3, '#bbb');
  pp += text(hx + 45, hy + 32, 'PENYATA', 18, { weight: 700 });
  if (along > 0) pp += rect(hx, 1318, along + 90, 12, 2, '#fff', 4);
  pp += ell(hx + 45 + along, Math.min(hy + drop, 1316), 50, 16, '#fff', 5);
  world += pp;
  let ov = minicards(300, 330, 0.85, popT(lt, a.s + 0.3));
  ov += pop(card(560, 250, 450, 160, '#fff', 24) + text(785, 310, 'Hutang kad kredit', 36, { weight: 500 }) + text(785, 385, 'RM30,000', 76, { fill: '#e0322b' }), 785, 330, popT(lt, a.e - 1.6));
  return { world, overlay: ov, cam: { x: 540, y: 1040, z: lerp(1.3, 1.22, sm(prog(lt, a.e - 0.7, a.e + 0.5))) } };
}

// 2 — recap + why the debt barely moves
function scene2(lt, T) {
  const a = LN('s2a');
  let world = rect(0, 0, W, H, 0, '#f7f6f1', 0);
  for (let x = 0; x <= W; x += 60) world += line(x, 0, x, H, 2, '#e6e4dc');
  for (let y = 0; y <= H; y += 60) world += line(0, y, W, y, 2, '#e6e4dc');
  world += rect(0, 1400, W, H - 1400, 0, '#e8e3d8', 0) + line(0, 1400, W, 1400, 7);
  const t1 = a.s + 3.4, t2 = a.s + 5.0, t3 = a.s + 7.2;
  const hal = anim(lt, actor('halimah', { x: 175, y: 1400, f: 1, s: 0.8, hf: [80, -330], hold: { f: 'cards' }, expr: ex('concern') }), [[t2, { expr: ex('sad', { curve: -0.5 }) }, 0.3]]);
  world += drawChar(hal, T).svg;
  // RM1,000 block
  const kP = popT(lt, t1);
  world += pop(rect(430, 640, 420, 130, 20, '#9fd6a0', 7) + text(640, 728, 'RM1,000 / bln', 60), 640, 705, kP);
  if (lt > t2) {
    const u = eo(prog(lt, t2, t2 + 0.6));
    world += path(`M560 770 Q${n1(lerp(560, 470, u))} 840 ${n1(lerp(560, 470, u))} ${n1(lerp(780, 900, u))}`, 'none', 8, '#e0322b') +
      path(`M720 770 Q${n1(lerp(720, 820, u))} 840 ${n1(lerp(720, 820, u))} ${n1(lerp(780, 900, u))}`, 'none', 8, '#1f9d55');
    world += pop(fire(470, 1060, 1.1, T) + rect(370, 1070, 200, 80, 14, '#ffe3e1', 6) + text(470, 1128, 'RM450', 50, { fill: '#e0322b' }) + text(470, 1195, 'FAEDAH', 38, { fill: '#e0322b' }), 470, 1080, popT(lt, t2 + 0.4));
    world += pop(rect(720, 960, 200, 110, 14, '#dcf7e6', 6) + text(820, 1030, 'RM550', 50, { fill: '#1f9d55' }) + text(820, 1110, 'ke hutang', 34, { weight: 500 }), 820, 1010, popT(lt, t2 + 0.6));
  }
  if (lt > t3 - 0.3) {
    const k = popT(lt, t3 - 0.3);
    const bal = 30000 - 550 * clamp((lt - t3) / 1.5, 0, 2);
    world += pop(card(560, 1200, 470, 150) + text(795, 1260, 'Baki hutang', 36, { weight: 500 }) + text(795, 1330, RM(bal), 60, { fill: '#e0322b' }), 795, 1275, k);
    world += snail(lerp(420, 520, prog(lt, t3, t3 + 3)), 1400, 0.9, T);
  }
  let ov = '';
  if (lt < a.s + 2.0) ov += pop(card(110, 240, 860, 130, '#fff', 24) + text(540, 300, 'PART 2: rumah naik nilai', 48) + text(540, 350, 'boleh cash out', 34, { weight: 500, fill: '#1f9d55' }), 540, 300, popT(lt, a.s));
  else ov += pop(card(110, 240, 860, 130, '#fff', 24) + text(540, 325, 'Kenapa hutang lambat turun?', 52, { fill: '#e0322b' }), 540, 305, popT(lt, a.s + 2.0));
  return { world, overlay: ov, cam: { x: 540, y: 960, z: 1 }, flash: prog(lt, 0, 0.2), subY: 1560 };
}

// 3 — emotional beat
function scene3(lt, T) {
  const a = LN('s3a'), b = LN('s3b');
  const hal = anim(lt, actor('halimah', { x: 380, f: 1, hf: [40, -330], hb: [30, -320], tilt: 10, expr: ex('sad', { curve: -0.6, tear: 1, py: 0.6 }) }), [
    [b.s + 0.4, { tilt: 0, expr: ex('hopeful', { tear: 1 }) }, 0.4],
    [b.e, { expr: ex('happy') }, 0.3],
  ]);
  const wEnd = a.e;
  const wx = lerp(800, 615, sm(prog(lt, 0.4, wEnd)));
  let ali = anim(lt, actor('ali', { x: wx, f: -1, expr: ex('concern') }), [
    [wEnd, { hf: [185, -395] }, 0.4],
    [b.s - 0.1, { expr: ex('smile') }, 0.3],
  ]);
  if (lt > 0.4 && lt < wEnd) { const ph = (800 - wx) / 45; Object.assign(ali, walkPose(ph)); ali.y = 1330 - Math.abs(Math.cos(ph)) * 6; }
  let world = homeBG() + sofa() + drawChar(hal, T).svg + drawChar(ali, T).svg;
  let ov = '';
  const kh = popT(lt, b.e - 0.2);
  if (kh > 0) ov += g(path('M0 30 C-60 -10 -40 -70 0 -40 C40 -70 60 -10 0 30Z', '#ff5a7a', 7), `translate(540 ${n1(560 - prog(lt, b.e, b.e + 1.2) * 60)}) scale(${(kh * 1.4).toFixed(3)})`);
  return { world, overlay: ov, cam: { x: 520, y: 1040, z: lerp(1.25, 1.42, sm(prog(lt, 0, b.e))) }, flash: prog(lt, 0, 0.2) };
}

// 4 — interest burning: 18% vs 4%
function scene4(lt, T) {
  const a = LN('s4a'), b = LN('s4b');
  const abu = anim(lt, { ...ABU0(), expr: ex('confident'), hf: [130, -380] }, [[b.s, { hf: [150, -320] }, 0.3]]);
  const ali = anim(lt, { ...ALI0(), expr: ex('think') }, [[a.s + 3.4, { expr: ex('shock', { open: 0.3 }) }, 0.2], [b.s + 1.6, { expr: ex('ohh') }, 0.25]]);
  const hal = anim(lt, { ...HAL0(), expr: ex('concern') }, [[a.s + 5.8, { expr: ex('sad', { curve: -0.4 }) }, 0.3]]);
  const M = livingRoom(abu, ali, hal, T);
  let cc = card(70, 205, 940, 425);
  cc += rect(90, 222, 440, 66, 14, '#ffe3e1', 0) + text(310, 268, 'KAD KREDIT 18%', 40, { fill: '#e0322b' });
  const kL = popT(lt, a.s + 3.2);
  const big = lt > a.s + 5.8 ? 1.25 : 1;
  cc += pop(fire(310, 470, 1.2 * big, T) + text(310, 560, 'RM450', 70, { fill: '#e0322b' }) + text(310, 605, 'faedah / bulan', 30, { weight: 500 }), 310, 470, kL);
  if (lt > a.s + 5.8) cc += pop(g(rect(-90, -32, 180, 64, 10, 'none', 7, '#e0322b') + text(0, 18, 'HANGUS!', 42, { fill: '#e0322b' }), 'translate(450 345) rotate(-12)'), 450, 345, popT(lt, a.s + 5.8, 0.25));
  const kR = popT(lt, b.s);
  cc += pop(rect(550, 222, 440, 66, 14, '#dcf7e6', 0) + text(770, 268, 'PINJAMAN RUMAH 4%', 38, { fill: '#1f9d55' }), 770, 255, kR);
  cc += pop(banknote(770, 430, -6, 1.3) + text(770, 560, 'RM100', 70, { fill: '#1f9d55' }) + text(770, 605, 'faedah / bulan', 30, { weight: 500 }), 770, 470, popT(lt, b.s + 1.6));
  let ov = pop(cc, 540, 410, popT(lt, a.s));
  if (lt < a.s + 0.4) ov = tapeLabel('Esoknya, Abu datang...');
  ov += text(540, 1700, '*Anggaran faedah bulan pertama atas baki RM30k.', 30, { fill: '#5a4a40', weight: 500 });
  return { world: M.svg, overlay: ov, cam: HC, flash: prog(lt, 0, 0.2) };
}

// 5 — consolidate: cash-out RM30k pays off all three cards
function scene5(lt, T) {
  const a = LN('s5a');
  const abu = anim(lt, { ...ABU0(), expr: ex('confident'), hf: [140, -400] }, []);
  const ali = anim(lt, { ...ALI0(), expr: ex('neutral') }, [[a.s + 3.0, { expr: ex('smile') }, 0.3]]);
  const hal = anim(lt, { ...HAL0(), expr: ex('concern') }, [[a.s + 2.0, { expr: ex('hopeful') }, 0.3]]);
  const M = livingRoom(abu, ali, hal, T);
  let cc = card(70, 205, 940, 425) + house(220, 520, 150) + text(220, 585, 'Cash out RM30k', 34, { fill: '#1f9d55' });
  const mg = eo(prog(lt, a.s + 3.0, a.s + 3.6));
  cc += line(330, 420, 560, 420, 8) + path('M540 400 L566 420 L540 440', 'none', 8);
  const cols = ['#3d7fd9', '#ffb020', '#e0322b'];
  if (mg < 1) cols.forEach((c, i) => {
    const y = lerp(300 + i * 108, 410, mg), x = 780;
    cc += g(creditCard(0, 0, 0.92, c, (i - 1) * 4), `translate(${x} ${n1(y)})`, { opacity: n1(1 - mg) });
    const st = [2.0, 2.3, 2.6][i];
    if (lt > a.s + st) cc += pop(g(rect(-110, -34, 220, 68, 10, '#fff', 7, '#1f9d55') + text(0, 18, 'LANGSAI', 50, { fill: '#1f9d55' }), `translate(${x + 20} ${n1(y)}) rotate(-12)`), x + 20, y, popT(lt, a.s + st, 0.2) * (1 - mg), {});
  });
  if (mg > 0.5) cc += pop(text(780, 400, '3 HUTANG', 56, { fill: '#e0322b' }) + text(780, 480, '→ 1', 90, { fill: '#1f9d55' }), 780, 430, popT(lt, a.s + 3.3));
  const ov = pop(cc, 540, 410, popT(lt, 0.1));
  return { world: M.svg, overlay: ov, cam: HC };
}

// 6 — the trap: "only RM158 more" but RM17,505 interest over 25 years
function scene6(lt, T) {
  const a = LN('s6a'), b = LN('s6b'), st = b.e - 2.2;
  const abu = anim(lt, { ...ABU0(), expr: ex('neutral') }, [[b.s - 0.1, { expr: ex('serious'), hf: [130, -400] }, 0.2]]);
  const ali = anim(lt, { ...ALI0(), expr: ex('starry'), hf: [90, -470], hb: [-10, -470] }, [
    [b.s, { expr: ex('neutral'), hf: [70, -130], hb: [52, -126] }, 0.3],
    [st, { expr: ex('shock') }, 0.12],
  ]);
  const hal = anim(lt, { ...HAL0(), expr: ex('happy') }, [[b.s, { expr: ex('neutral') }, 0.3], [st, { expr: ex('shock', { open: 0.4 }) }, 0.12]]);
  const M = livingRoom(abu, ali, hal, T);
  let ov = '';
  if (lt < b.s) {
    ov += pop(card(170, 230, 740, 300) + text(540, 320, 'Ansuran naik', 48, { weight: 500 }) + text(540, 450, '+RM158 /bln', 100, { fill: '#1f9d55' }), 540, 380, popT(lt, a.s + 0.5));
  } else {
    let cc = card(70, 205, 940, 425);
    cc += text(540, 270, 'RM158 × 300 bulan (25 thn)', 42, { weight: 500 });
    const tl = eo(prog(lt, b.s + 0.6, b.s + 2.6));
    cc += line(140, 340, lerp(140, 940, tl), 340, 10, '#ffb020');
    for (let i = 0; i <= 25; i += 5) if (140 + i * 32 <= lerp(140, 940, tl) + 1) cc += line(140 + i * 32, 325, 140 + i * 32, 355, 6) + text(140 + i * 32, 395, `${i}`, 26, { weight: 500 });
    cc += pop(text(540, 490, 'Faedah:', 40, { weight: 500 }) + text(540, 580, 'RM17,505', 96, { fill: '#e0322b' }), 540, 530, popT(lt, b.s + 3.4));
    if (lt > st) cc += pop(g(rect(-170, -36, 340, 72, 10, 'none', 7, '#e0322b') + text(0, 20, '> kad kredit!', 44, { fill: '#e0322b' }), 'translate(820 460) rotate(-10)'), 820, 460, popT(lt, st, 0.25));
    ov += pop(cc, 540, 410, popT(lt, b.s));
  }
  const shake = lt > st && lt < st + 0.35 ? (1 - (lt - st) / 0.35) * 10 : 0;
  ov += text(540, 1700, '*Tambahan RM30k pada 4%, 25 tahun.', 30, { fill: '#5a4a40', weight: 500 });
  return { world: M.svg, overlay: ov, cam: HC, shake };
}

// 7 — the smart way: keep paying RM1,000
function scene7(lt, T) {
  const a = LN('s7a'), b = LN('s7b');
  const abu = anim(lt, { ...ABU0(), expr: ex('confident'), hf: [130, -400] }, [[b.s, { hf: [150, -330] }, 0.3]]);
  const ali = anim(lt, { ...ALI0(), expr: ex('think') }, [[a.s + 5.3, { expr: ex('happy') }, 0.3], [b.s + 1.5, { expr: ex('ohh') }, 0.25], [b.e, { expr: ex('smile') }, 0.3]]);
  const hal = anim(lt, { ...HAL0(), expr: ex('concern') }, [[a.s + 5.3, { expr: ex('happy') }, 0.3]]);
  ali.tilt += Math.sin(lt * 5) * 2;
  const M = livingRoom(abu, ali, hal, T);
  let cc = card(70, 205, 940, 425) + text(540, 262, 'Jumlah faedah', 40, { weight: 500 });
  const base = 548, sc = 190 / 17505;
  const bars = [
    { x: 250, v: 10155, col: '#e8645c', t0: b.s + 1.4, l1: 'Kekal kad', l2: 'kredit', tc: '#e0322b' },
    { x: 540, v: 17505, col: '#ffb020', t0: -1, l1: '+RM158', l2: '25 tahun', tc: '#b36b00' },
    { x: 830, v: 1661, col: '#5cc98a', t0: a.s + 5.2, l1: 'RM1,000/bln', l2: 'pada 4%', tc: '#1f9d55' },
  ];
  cc += line(110, base, 970, base, 6);
  for (const br of bars) {
    const u = br.t0 < 0 ? 1 : eo(prog(lt, br.t0, br.t0 + 0.6));
    if (u <= 0) continue;
    const h = br.v * sc * u;
    cc += rect(br.x - 70, base - h, 140, h, 8, br.col, 6) + text(br.x, base - h - 14, RM(br.v * u), 40, { fill: br.tc });
    cc += text(br.x, base + 34, br.l1, 28, { weight: 600 }) + text(br.x, base + 66, br.l2, 26, { weight: 500, fill: '#555' });
  }
  if (lt > a.s + 3.3) cc += pop(rect(700, 300, 260, 70, 35, '#dcf7e6', 5, '#1f9d55') + text(830, 348, 'Habis 32 bln', 36, { fill: '#1f9d55' }), 830, 335, popT(lt, a.s + 3.3));
  if (lt > a.s + 6.0) cc += check(920, 440, 1.1);
  const ov = pop(cc, 540, 410, popT(lt, 0.05, 0.25)) + text(540, 1700, '*Bayar RM1,000 sebulan sampai habis. Kad kredit 18%: 41 bulan.', 28, { fill: '#5a4a40', weight: 500 });
  return { world: M.svg, overlay: ov, cam: HC };
}

// 8 — Halimah cuts the card
function scene8(lt, T) {
  const a = LN('s8a'), cut = a.e + 0.15;
  const abu = anim(lt, { ...ABU0(), expr: ex('serious'), hf: [140, -420] }, [[cut, { expr: ex('smile') }, 0.3]]);
  const ali = { ...ALI0(), expr: ex('smile'), lean: -6 };
  const hal = anim(lt, { ...HAL0(), x: 935, sit: 0, hf: [90, -370], hb: [80, -330], expr: ex('angry', { curve: 0.1 }) }, [[cut + 0.2, { expr: ex('happy') }, 0.3]]);
  const M = livingRoom(abu, ali, hal, T);
  let world = M.svg;
  const hp = M.C.J.hf;
  const op = lt < cut - 0.4 ? 0.9 : lt < cut ? lerp(0.9, 0, prog(lt, cut - 0.4, cut)) : 0;
  if (lt < cut) world += creditCard(hp.x - 10, hp.y - 50, 0.75, '#e0322b', -4);
  else {
    const f = prog(lt, cut, cut + 0.8), fall = 900 * f * f;
    world += g(rect(-60, -38, 60, 76, 6, '#e0322b', 5), `translate(${n1(hp.x - 10 - 30 * f)} ${n1(hp.y - 50 + Math.min(fall, 1330 - hp.y))}) rotate(${n1(-60 * f)})`);
    world += g(rect(0, -38, 60, 76, 6, '#e0322b', 5), `translate(${n1(hp.x - 10 + 30 * f)} ${n1(hp.y - 50 + Math.min(fall, 1330 - hp.y))}) rotate(${n1(70 * f)})`);
  }
  world += scissors(hp.x - 10, hp.y + 60, 0.9, op, -90);
  let ov = '';
  if (lt > cut) ov += pop(card(150, 250, 780, 150, '#fff', 24) + text(540, 350, 'STOP GUNA KAD! ✂', 72, { fill: '#e0322b' }), 540, 325, popT(lt, cut));
  return { world, overlay: ov, cam: { x: 730, y: 1000, z: 1.4 }, flash: prog(lt, 0, 0.18) };
}

// 9 — cliffhanger: Abu agrees to refinance again
function scene9(lt, T) {
  const a = LN('s9a'), b = LN('s9b'), st = b.e + 0.05;
  const ring = lt < a.s;
  const abu = anim(lt, { ...ABU0(), expr: ex('neutral'), hf: [120, -300], hold: { f: 'phone' }, gRotF: 0 }, [
    [a.s - 0.3, { hf: [30, -420], gRotF: -20, expr: ex('smile') }, 0.3],
    [a.s + 2.0, { expr: ex('happy') }, 0.3],
    [b.s, { expr: ex('neutral') }, 0.3],
    [st, { expr: ex('shock', { sweat: 1 }), hf: [120, -300] }, 0.08],
  ]);
  if (ring) abu.hf = [120 + Math.sin(lt * 60) * 3, -300];
  const ali = anim(lt, { ...ALI0(), expr: ex('neutral') }, [[b.s - 0.2, { expr: ex('think', { px: 0.4, py: 0 }), lean: 8 }, 0.3]]);
  const hal = anim(lt, { ...HAL0(), expr: ex('smile') }, [[b.s + 1.5, { expr: ex('ohh') }, 0.3]]);
  const M = livingRoom(abu, ali, hal, T);
  let world = M.svg;
  if (ring) { const p = M.A.J.hf; for (let i = 0; i < 3; i++) world += path(`M${p.x + 30 + i * 14} ${p.y - 30} q12 30 0 60`, 'none', 5); }
  let cam = { ...HC };
  let ov = '';
  if (lt > st) {
    const k = eo(prog(lt, st, st + 0.12)), h = M.A.J.head;
    cam = { x: lerp(cam.x, h.x, k), y: lerp(cam.y, h.y + 40, k), z: lerp(cam.z, 2.7, k) };
    ov += speedLines() + pop(text(880, 470, '?!', 190, { fill: '#e0322b', stroke: '#fff', sw: 18, rot: 10 }), 880, 420, popT(lt, st + 0.1)) + bersambung(lt, st);
  }
  return { world, overlay: ov, cam, vignette: lt > st ? 1 : 0, noSubs: lt > st + 0.4, flash: prog(lt, 0, 0.2) };
}

// 10 — CTA
function scene10(lt, T) {
  const a = LN('s10a');
  let world = rect(0, 0, W, H, 0, '#fff8e6', 0);
  for (let i = 0; i < 18; i++) {
    const a0 = i / 18 * Math.PI * 2 + lt * 0.15, a1 = a0 + Math.PI / 18;
    world += path(`M540 900 L${n1(540 + Math.cos(a0) * 2000)} ${n1(900 + Math.sin(a0) * 2000)} L${n1(540 + Math.cos(a1) * 2000)} ${n1(900 + Math.sin(a1) * 2000)}Z`, '#ffefc2', 0);
  }
  world += rect(0, 1450, W, H - 1450, 0, '#efe3c8', 0) + line(0, 1450, W, 1450, 7);
  const wave = Math.sin(lt * 9) * 40;
  const abu = anim(lt, actor('abu', { x: 190, y: 1450, f: 1, s: 0.88, expr: ex('happy'), mute: 1 }), [[a.s + 1.6, { hf: [140, -560], expr: ex('confident') }, 0.3]]);
  const hal = actor('halimah', { x: 540, y: 1450, f: 1, s: 0.88, expr: ex('happy'), mute: 1 });
  const ali = anim(lt, actor('ali', { x: 890, y: 1450, f: -1, s: 0.88, expr: ex('smile'), mute: 1 }), [[a.s + 3.8, { hf: [80, -560], expr: ex('happy') }, 0.3]]);
  if (lt > a.s + 4.0) ali.hf = [80 + wave, -560];
  world += drawChar(abu, T).svg + drawChar(hal, T).svg + drawChar(ali, T).svg;
  let ov = pop(text(540, 300, 'Ada hutang', 74, { stroke: '#fff', sw: 14 }) + text(540, 390, 'KAD KREDIT?', 84, { fill: '#e0322b', stroke: '#fff', sw: 14 }), 540, 350, popT(lt, a.s));
  const pulse = 1 + Math.max(0, Math.sin(lt * 6)) * 0.03;
  ov += pop(g(rect(150, 512, 790, 170, 85, 'rgba(0,0,0,0.2)', 0) + rect(140, 500, 790, 170, 85, '#25D366', 7) +
    circ(235, 585, 46, '#fff', 6) + path('M205 620 L195 645 L222 628Z', '#fff', 6) + path('M222 568 q-2 26 22 36 l8 -10 l-12 -8 l-6 6 q-10 -6 -12 -18 l6 -6 l-8 -12Z', '#25D366', 0) +
    text(560, 578, 'WhatsApp kami', 60, { fill: '#fff' }) + text(560, 640, 'SEMAKAN PERCUMA', 44, { fill: '#fff27a' }), 'translate(0 -40)'), 540, 545, popT(lt, a.s + 1.4) * (lt > a.s + 1.8 ? pulse : 1));
  ov += pop(rect(250, 670, 580, 110, 55, '#ff2d55', 7) + text(540, 745, '+ FOLLOW → Part 4', 52, { fill: '#fff' }), 540, 725, popT(lt, a.s + 3.7) * (lt > a.s + 4.1 ? pulse : 1));
  return { world, overlay: ov, cam: { x: 540, y: 960, z: 1 }, flash: prog(lt, 0, 0.2), subY: 1600 };
}

// 11 — Part 4 teaser
function scene11(lt, T) {
  let world = rect(0, 0, W, H, 0, '#fff4d6', 0);
  for (let i = -10; i < 30; i++) world += line(i * 80, 0, i * 80 - 600, H, 26, '#fbe9bd');
  world += rect(0, 1400, W, H - 1400, 0, '#ecdcb6', 0) + line(0, 1400, W, 1400, 7);
  world += pop(lockIcon(330, 1120, 1.7) + g(rect(-150, -40, 300, 80, 10, 'none', 9, '#e0322b') + text(0, 22, 'PENALTI', 58, { fill: '#e0322b' }), 'translate(330 1270) rotate(-8)'), 330, 1150, popT(lt, 1.2));
  const abu = anim(lt, actor('abu', { x: 790, y: 1400, f: -1, hf: [60, -470], hb: [-20, -470], expr: ex('shock', { sweat: 1 }) }), [[3.0, { expr: ex('worried') }, 0.3]]);
  abu.x += Math.sin(lt * 40) * 2;
  world += drawChar(abu, T).svg;
  let ov = pop(text(540, 380, 'PART 4', 190, { fill: '#ffc928', stroke: INK, sw: 16, ls: 4 }), 540, 320, popT(lt, 0.35));
  ov += pop(text(540, 520, 'Abu Hampir Kena', 66, { stroke: '#fff', sw: 12 }), 540, 500, popT(lt, 1.0));
  ov += pop(text(540, 610, 'Penalti Lock-in!', 76, { fill: '#e0322b', stroke: '#fff', sw: 12 }), 540, 590, popT(lt, 1.8));
  ov += pop(g(rect(-250, -60, 500, 120, 14, 'none', 10, '#e0322b') + text(0, 24, 'AKAN DATANG', 68, { fill: '#e0322b' }), 'translate(540 1560) rotate(-6)'), 540, 1560, popT(lt, 3.4, 0.25));
  return { world, overlay: ov, cam: { x: 540, y: 960, z: lerp(1, 1.04, lt / 5) }, flash: prog(lt, 0, 0.2), noSubs: true, noEp: true };
}

const SCENES = { 1: scene1, 2: scene2, 3: scene3, 4: scene4, 5: scene5, 6: scene6, 7: scene7, 8: scene8, 9: scene9, 10: scene10, 11: scene11 };
