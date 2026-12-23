// Bahagian 2: jimat duti setem. Setiap aksi diikat pada masa perkataan: w(i) = saat perkataan ke-i dalam babak itu.
function s1(t, w) {                         // hook: guni besar DUTI SETEM mengecil
  const cut = w(7), k = lerp(1.02, .5, backOut(seg(t, cut, cut + .3)));
  let s = rays(t * 3) + wau(860, 480 + Math.sin(t * 2.2) * 24, .72, Math.sin(t * 2) * 12);
  const on = t > cut + .06, land = t < w(4) ? 0 : easeIn(seg(t, w(4) - .02, w(4) + .16)), sq = 1 - .2 * punch(t, w(4) + .16, 1, 9) * (land >= 1);
  s += house(700, 1184, .95);
  if (t >= w(4) - .02) s += bigSack(700, lerp(300, 1330, land), k, on ? ['JIMAT!'] : ['DUTI', 'SETEM'], on ? '#2EB872' : RED, on ? GREEN : '#C9473A', sq, on ? 92 : 84);
  s += burst(700, 1130, t, w(4) + .14) + burst(700, 1200, t, cut, YEL, 150, 16);
  const glad = t > cut || t < w(1);
  s += woman({ x: 215, y: 1290 + (glad ? hop(t, 10, 34) : 0), s: 1.02, expr: t < w(4) || t > cut ? 'grin' : 'surprised', look: [.8, 0], sway: Math.sin(t * 9) * 10,
    ...(glad ? cheer(t, 13) : t < w(4) ? { front: [150, -80, -1], back: [-90, 40, 1] } : { front: [110, -110, -1], back: [-60, -80, -1] }), tilt: Math.sin(t * 9) * 3 }).svg;
  return s + confetti(t, cut, 60, 640, 900);
}
function doc(x, y, title, col, done, t, t0, rot) {
  return G(x, y + shake(t, t0, 10), 1, `<rect x="-140" y="-185" width="280" height="370" rx="16" fill="#fff" stroke="${INK}" stroke-width="8"/><rect x="-140" y="-185" width="280" height="86" rx="16" fill="${col}" stroke="${INK}" stroke-width="8"/>${T(0, -124, title, 44, '#fff')}
    ${[-62, -30].map(k => `<line x1="-100" y1="${k}" x2="100" y2="${k}" stroke="#C9C1B4" stroke-width="10" stroke-linecap="round"/>`).join('')}` +
    (done ? `<g transform="translate(0,76) rotate(-10)"><circle r="82" fill="#FFF1EE" stroke="${RED}" stroke-width="11"/><circle r="64" fill="none" stroke="${RED}" stroke-width="5"/>${T(0, 17, 'SETEM', 46, RED)}</g>` : ''), rot);
}
function s2(t, w) {                         // dua dokumen dihentak cop
  let s = planks(0, 0, 1080, 1180, '#CFE3F5', '#BAD3EA', 90) + floorBoards(1180, '#B8A58C', '#A3917A');
  s += `<rect x="560" y="420" width="380" height="96" rx="20" fill="${BLUE}" stroke="${INK}" stroke-width="8"/>` + T(750, 488, 'KAUNTER LHDN', 48, '#fff');
  s += `<rect x="410" y="1060" width="650" height="230" rx="16" fill="#8FA7C2" stroke="${INK}" stroke-width="8"/><rect x="390" y="1024" width="690" height="50" rx="14" fill="#B9CADD" stroke="${INK}" stroke-width="8"/>`;
  const hit = [w(7), w(11)], X = [545, 845];
  [['TUKAR NAMA', '#3E8E7E', w(5)], ['LOAN', '#9B6FC4', w(9)]].forEach(([n, c, t0], i) => {
    const p = pop(t, t0 - .1, .28); if (p <= 0) return;
    s += `<g transform="translate(${X[i]},1030) scale(${f(p * 100) / 100}) translate(${-X[i]},-1030)">${doc(X[i], 838, n, c, t >= hit[i], t, hit[i], i ? 3 : -3)}</g>`;
    if (t > hit[i] - .3 && t < hit[i] + .45) {
      const y = t < hit[i] ? lerp(560, 850, easeIn(seg(t, hit[i] - .2, hit[i]))) : lerp(850, 420, easeOut(seg(t, hit[i] + .1, hit[i] + .45)));
      s += `<g transform="translate(${X[i]},${f(y)}) scale(1.25)"><rect x="-86" y="0" width="172" height="46" rx="10" fill="#7A4B2A" stroke="${INK}" stroke-width="7"/><path d="M-26,0 L-18,-70 L18,-70 L26,0 Z" fill="#A9693C" stroke="${INK}" stroke-width="7"/><circle cy="-92" r="40" fill="#A9693C" stroke="${INK}" stroke-width="7"/></g>`;
    }
    s += burst(X[i], 910, t, hit[i], YEL, 130);
  });
  const h = t >= hit[0];
  s += woman({ x: 200, y: 1290 + shake(t, hit[0], 14) + shake(t, hit[1], 14), expr: t < w(3) ? 'confident' : 'surprised', look: [.9, h ? .3 : -.2], sway: Math.sin(t * 7) * 8,
    front: t < w(3) ? [120, -120 + Math.sin(t * 13) * 24, -1] : [90, -60 + Math.sin(t * 13) * 16, -1], back: h ? [-40, -90, -1] : [-70, 60, 1], tilt: Math.sin(t * 8) * 3 }).svg;
  return s;
}
function s3(t, w) {                         // contoh RM750k, cukai RM16,500 menghempap
  let s = street(t * 3) + wau(150, 440 + Math.sin(t * 2) * 18, .5, Math.sin(t * 2.4) * 14);
  const hit = w(10) + .12, d = t < w(10) - .06 ? -1 : easeIn(seg(t, w(10) - .06, hit)), sq = 1 - .13 * punch(t, hit, 1, 8);
  s += `<g transform="translate(690,1184) scale(${f((2 - sq) * 125) / 100},${f(sq * 125) / 100})">${house(0, 0, 1)}</g>`;
  s += G(690, 890, pop(t, w(2) - .05, .3), `<rect x="-215" y="-70" width="430" height="140" rx="28" fill="${YEL}" stroke="${INK}" stroke-width="8"/>` + T(0, 28, 'RM750,000', 78), Math.sin(t * 5) * 3);
  if (d >= 0) s += G(690, lerp(180, 830, d), 1, bigSack(0, 0, 1.0, ['CUKAI', 'RM16,500'], RED, '#C9473A', d < 1 ? 1.08 : 1 - .18 * punch(t, hit, 1, 8), 74), 3);
  s += burst(690, 700, t, hit, '#fff', 240, 16);
  s += woman({ x: 205, y: 1290 + (t > hit ? shake(t, hit, 20) : hop(t, 8, 18)), expr: d >= 0 ? 'surprised' : t > w(7) ? 'confident' : 'grin', look: [.8, d >= 0 ? -.7 : -.1], sway: Math.sin(t * 8) * 8,
    ...(d >= 0 ? { front: [40, -96, 1], back: [-40, -96, -1] } : { front: [140, -90 + Math.sin(t * 10) * 18, -1], back: [-80, 40, 1] }), tilt: Math.sin(t * 8) * 3 }).svg;
  return s;
}
function s4(t, w) {                         // RM16,500 jadi RM3,750, jimat RM12,750
  const pay = w(5), win = w(12);
  let s = rays(t * 4, t > win ? '#C9F2D8' : '#FFE9A8', t > win ? '#9FE5BB' : '#FFD666');
  s += house(540, 1184, .8, '#4C8FD6') + confetti(t, win, 70, 540, 800) + confetti(t, win + .5, 40, 540, 600);
  const bp = pop(t, -.2, .3);
  s += G(540, 590, bp, `<rect x="-330" y="-190" width="660" height="380" rx="38" fill="#fff" stroke="${INK}" stroke-width="10"/>` +
    `<g opacity="${t > pay ? .55 : 1}">${T(0, -72, 'RM16,500', t > pay ? 84 : 118, t > pay ? '#7E7468' : RED)}</g>` +
    (t > w(3) ? `<path d="M-215,-102 L${f(-215 + 430 * easeOut(seg(t, w(3), w(3) + .22)))},-102" stroke="${RED}" stroke-width="18" stroke-linecap="round"/>` : '') +
    G(0, 78, pop(t, pay - .05, .3), T(0, 0, 'RM3,750', 148, GREEN) + T(0, 66, 'je!', 58, INK)), Math.sin(t * 4) * 1.5);
  s += burst(540, 620, t, pay, YEL, 330, 18);
  const joy = t > pay, H = (o = 0) => joy ? hop(t + o, 10, t > win ? 46 : 26) : 0;
  s += woman({ x: 180, y: 1300 + H(), s: .84, expr: joy ? 'grin' : 'confident', look: [.6, -.6], sway: Math.sin(t * 9) * 10, ...(joy ? cheer(t, 13) : { front: [110, -130, -1], back: [-60, 80, 1] }), tilt: Math.sin(t * 9) * 4 }).svg;
  s += man({ x: 900, y: 1300 + H(.16), s: .84, expr: joy ? 'grin' : 'surprised', look: [-.6, -.6], shirt: '#2E8B7A', pants: '#2E8B7A', hat: 'songkok', sampin: true, ...(joy ? cheer(t + .2, 13) : { front: [60, 90, -1], back: [-110, -120, 1] }), tilt: -Math.sin(t * 9) * 4 }).svg;
  s += badge(540, 1010, pop(t, win - .05, .28) * (1 + .05 * Math.sin(t * 12)), ['JIMAT', 'RM12,750!'], GREEN, '#E7F8EE', 430, -5, 84);
  return s + burst(540, 1010, t, win, '#fff', 240, 18);
}
function flag(x, y, k, t) {                 // Jalur Gemilang
  let s = ''; for (let i = 0; i < 14; i++) s += `<rect x="0" y="${i * 14}" width="392" height="14.6" fill="${i % 2 ? '#fff' : '#CC1F2F'}"/>`;
  let st = ''; for (let i = 0; i < 28; i++) { const a = i * Math.PI / 14 - Math.PI / 2, r = i % 2 ? 17 : 35; st += `${i ? 'L' : 'M'}${f(136 + Math.cos(a) * r)},${f(56 + Math.sin(a) * r)} `; }
  s += `<rect width="196" height="112.6" fill="#1B2F7A"/><path d="M98,16 A42,42 0 1 0 98,96 A34,34 0 1 1 98,16 Z" fill="#FFCC00"/><path d="${st}Z" fill="#FFCC00"/>`;
  return `<g transform="translate(${x},${y}) scale(${k}) skewY(${f(Math.sin(t * 6) * 3)})"><path d="M-10,-20 V430" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>${s}<rect width="392" height="196" fill="none" stroke="${INK}" stroke-width="7"/></g>`;
}
function s5(t, w) {                         // senarai syarat
  let s = planks(0, 0, 1080, 1180, '#D9F0E3', '#C3E4D1', 90) + floorBoards(1180, '#C2A583', '#AC906F');
  if (t > w(2) - .1) s += flag(700, lerp(1200, 430, backOut(seg(t, w(2) - .1, w(2) + .3))), .75, t);
  const row = (y, t0, a, b) => G(675, y, pop(t, t0, .28), `<rect x="-320" y="-105" width="640" height="210" rx="34" fill="#fff" stroke="${INK}" stroke-width="8"/><rect x="-292" y="-62" width="124" height="124" rx="28" fill="#2EB872" stroke="${INK}" stroke-width="7"/><path d="M-262,2 L-238,30 L-196,-28" stroke="#fff" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<text x="-142" y="-8" font-size="62" font-weight="700" fill="${INK}" font-family="${FONT}">${a}</text><text x="-142" y="58" font-size="52" font-weight="700" fill="${GREEN}" font-family="${FONT}">${b}</text>`, y > 900 ? 1.5 : -1.5);
  s += row(800, w(2), 'Warganegara', 'MALAYSIA') + row(1050, w(5), 'Belum ada', 'RUMAH KEDIAMAN');
  s += burst(700, 800, t, w(2), YEL, 300, 16) + burst(700, 1050, t, w(5), YEL, 300, 16);
  s += woman({ x: 200, y: 1290 + (t > w(2) ? hop(t, 9, 22) : 0), expr: t > w(2) ? 'grin' : 'confident', look: [.9, 0], sway: Math.sin(t * 8) * 9,
    front: t < w(2) ? [100, -140 + Math.sin(t * 12) * 18, -1] : t < w(5) ? [150, -90, -1] : [150, 30 + Math.sin(t * 14) * 14, -1], back: [-90, 30 + Math.sin(t * 9) * 24, 1], tilt: Math.sin(t * 8) * 3 }).svg;
  return s;
}
function s6(t, w) {                         // rumah pusaka / hadiah dikira ada rumah
  const no = w(9);
  let s = rays(t * 3, '#FFD9CF', '#FFBFAF');
  const up = backOut(seg(t, w(3) - .05, w(3) + .3)), open = seg(t, w(2), w(2) + .2);
  if (up > 0) s += house(700, lerp(1240, 1010, up), lerp(.4, .92, up));
  const jig = t < w(3) ? Math.sin(t * 40) * 6 : 0;
  s += `<g transform="translate(${f(680 + jig)},1290)"><rect x="-190" y="-250" width="380" height="250" rx="14" fill="#4C8FD6" stroke="${INK}" stroke-width="9"/><rect x="-32" y="-250" width="64" height="250" fill="${YEL}" stroke="${INK}" stroke-width="7"/>
    <g transform="translate(${f(open * 250)},${f(-250 - open * 30)}) rotate(${f(open * 72)})"><rect x="-214" y="-66" width="428" height="74" rx="14" fill="#6BA6E4" stroke="${INK}" stroke-width="9"/><rect x="-32" y="-66" width="64" height="74" fill="${YEL}" stroke="${INK}" stroke-width="7"/><path d="M0,-66 q-90,-90 -110,-20 q10,30 110,20 q90,-90 110,-20 q-10,30 -110,20" fill="${YEL}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/></g></g>`;
  s += badge(560, 1130, pop(t, w(4), .26), ['PUSAKA'], '#8E5A2B', '#FFF3DC', 290, -8, 60) + badge(850, 1200, pop(t, w(6), .26), ['HADIAH'], '#8E5A2B', '#FFF3DC', 290, 6, 60);
  const x = pop(t, no, .24);
  s += G(700, 800, x, `<path d="M-190,-170 L190,170 M190,-170 L-190,170" stroke="${INK}" stroke-width="84" stroke-linecap="round"/><path d="M-190,-170 L190,170 M190,-170 L-190,170" stroke="${RED}" stroke-width="58" stroke-linecap="round"/>`);
  s += burst(700, 800, t, no, '#fff', 270, 18);
  const wag = Math.sin(t * 17) * 36;
  s += woman({ x: 200, y: 1290 + shake(t, no, 18) + (t < w(2) ? hop(t, 11, 24) : 0), expr: t > w(2) && t < no ? 'grin' : 'surprised', look: [.8, -.1], sway: Math.sin(t * 9) * 9,
    front: t < w(2) || t > no ? [96 + wag, -140, -1] : [140, -40, -1], back: t < w(2) || t > no ? [-84, -70, 1] : [-80, 40, 1], tilt: Math.sin(t * 9) * 4 }).svg;
  return s;
}
function s7(t, w) {                         // kalendar bertukar ke 1 Jan 2027, SPA ditandatangani
  const fl = w(5), p = seg(t, fl - .2, fl + .1), neu = p >= .5;
  let s = planks(0, 0, 1080, 1180, '#E7DCF5', '#D6C6EC', 90) + floorBoards(1180, '#C2A583', '#AC906F') + wau(170, 470 + Math.sin(t * 2) * 14, .52, Math.sin(t * 2) * 10);
  s += confetti(t, fl + .1, 50, 700, 700);
  const pg = (m, d, y, c) => `<rect x="-250" y="-270" width="500" height="540" rx="34" fill="#fff" stroke="${INK}" stroke-width="10"/><path d="M-250,-130 V-236 q0,-34 34,-34 H216 q34,0 34,34 V-130 Z" fill="${c}" stroke="${INK}" stroke-width="10"/>${T(0, -170, m, 78, '#fff')}${T(0, 116, d, 270, INK)}${T(0, 220, y, 84, c)}`;
  s += `<g transform="translate(700,690) scale(${f(Math.max(.03, Math.abs(Math.cos(p * Math.PI))) * (1 + .1 * punch(t, fl + .1)) * 1000) / 1000},${f((1 + .1 * punch(t, fl + .1)) * 1000) / 1000})">${neu ? pg('JANUARI', '1', '2027', GREEN) : pg('DISEMBER', '31', '2026', RED)}</g>`;
  s += [-130, 130].map(k => `<rect x="${686 + k}" y="386" width="28" height="78" rx="14" fill="#D5DCE4" stroke="${INK}" stroke-width="7"/>`).join('');
  s += burst(700, 690, t, fl + .08, YEL, 340, 18);
  const sg = seg(t, w(7), w(10) + .2), y = 1140;
  s += G(700, y, pop(t, w(0), .3), `<rect x="-280" y="-115" width="560" height="230" rx="20" fill="#fff" stroke="${INK}" stroke-width="8"/>${T(-170, -34, 'SPA', 76, BLUE)}<line x1="-60" y1="-52" x2="240" y2="-52" stroke="#C9C1B4" stroke-width="12" stroke-linecap="round"/><line x1="-60" y1="-18" x2="190" y2="-18" stroke="#C9C1B4" stroke-width="12" stroke-linecap="round"/><line x1="-230" y1="84" x2="230" y2="84" stroke="${INK}" stroke-width="6"/>
    <path d="M-200,66 q40,-90 76,-8 q26,44 60,-30 q40,-50 62,14 q24,40 66,-22 q40,-40 110,8" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f((1 - sg) * 100) / 100}" stroke="${BLUE}" stroke-width="13" fill="none" stroke-linecap="round"/>`, 0);
  if (sg > 0) { const px = lerp(500, 874, sg), py = 1190 + Math.sin(sg * 26) * 26; s += `<g transform="translate(${f(px)},${f(py)}) rotate(34)"><path d="M0,0 L-14,-34 L-14,-170 L14,-170 L14,-34 Z" fill="${YEL}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M0,0 L-7,-17 L7,-17 Z" fill="${INK}"/></g>`; }
  s += woman({ x: 195, y: 1290 + (neu ? hop(t, 10, 26) : 0), expr: neu ? 'grin' : 'confident', look: [.9, neu ? -.3 : .1], sway: Math.sin(t * 8) * 9,
    ...(neu ? cheer(t, 12) : { front: [140, -50 + Math.sin(t * 11) * 22, -1], back: [-80, 40, 1] }), tilt: Math.sin(t * 8) * 3 }).svg;
  return s;
}
function s8(t, w) {                         // ajakan: komen "bahagian 3"
  const com = w(7);
  let s = rays(t * 4) + wau(870, 470 + Math.sin(t * 2.2) * 20, .6, Math.sin(t * 2) * 12);
  const out = easeIn(seg(t, com - .2, com));
  if (out < 1) {
    s += `<g transform="translate(${f(out * 600)},0)">` + man({ x: 860, y: 1290 + hop(t, 8, 14), s: .95, expr: 'smile', look: [-.7, 0], tie: RED, front: [70, 60 + Math.sin(t * 9) * 16, -1], back: [-100, -70, 1], tilt: Math.sin(t * 7) * 3 }).svg +
      G(560, 1310, pop(t, w(4), .28), bigSack(0, 0, .72, ['YURAN', 'GUAMAN'], RED, '#C9473A', 1, 84)) + '</g>' + burst(560, 1200, t, w(4), YEL, 170);
  }
  const full = 'bahagian 3', n = Math.floor(full.length * seg(t, w(8) - .1, w(9) + .2)), done = w(9) + .3, sent = pop(t, done, .3);
  s += confetti(t, done, 60, 650, 900) + G(650, 1000, .92 * pop(t, com - .05, .3) * (1 + .03 * Math.sin(t * 9) * (sent > 0)), `<path d="M-320,-96 H310 q40,0 40,40 V56 q0,40 -40,40 H60 L20,154 L-16,96 H-320 q-40,0 -40,-40 V-56 q0,-40 40,-40 Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
    <circle cx="-284" cy="0" r="50" fill="${HIJAB}" stroke="${INK}" stroke-width="7"/><circle cx="-284" cy="4" r="31" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <text x="-216" y="25" font-size="76" font-weight="700" fill="${INK}" font-family="${FONT}">${full.slice(0, n)}${sent <= 0 && Math.sin(t * 14) > 0 ? '|' : ''}</text>
    <g transform="translate(284,0) scale(${f((1 + .3 * punch(t, done, 1, 6)) * 100) / 100})"><circle r="50" fill="${n === full.length ? RED : '#C9C1B4'}" stroke="${INK}" stroke-width="7"/><path d="M-20,-22 L26,0 L-20,22 L-9,0 Z" fill="#fff"/></g>`);
  s += G(650, 1215 + Math.abs(Math.sin(t * 7)) * 30, sent, `<path d="M-46,-76 H46 V6 H94 L0,94 L-94,6 H-46 Z" fill="${RED}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`);
  s += woman({ x: 195, y: 1290 + hop(t, 10, t > com ? 36 : 20), expr: 'grin', look: [.6, 0], sway: Math.sin(t * 9) * 10,
    ...(sent > 0 ? { front: [130, 40 + Math.sin(t * 14) * 26, -1], back: [-96, -150 + Math.sin(t * 13) * 20, 1] } : { front: [130, -100 + Math.sin(t * 11) * 20, -1], back: [-90, 30, 1] }), tilt: Math.sin(t * 9) * 4 }).svg;
  return s + burst(650, 1000, t, com, '#fff', 330, 18);
}

/* ---------- kad atas: [indeks perkataan, html] ---------- */
const two = (a, b, col) => `<div style="font-size:60px">${a}</div><div style="font-size:98px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [
  [[-1, () => two('RUMAH PERTAMA?', 'DUTI SETEM', RED)], [7, () => two('RUMAH PERTAMA?', 'JIMAT BELASAN RIBU!*', GREEN).replace('98px', '80px')]],
  [[-1, () => two('DUTI SETEM ITU', 'CUKAI!', RED)], [4, () => two('DUTI SETEM KENA', '2 KALI!', RED)]],
  [[-1, () => two('CONTOH RUMAH', 'RM750,000', BLUE)], [7, (t, w) => two('CUKAI TUKAR NAMA', t < w(10) ? 'RM ? ? ?' : count(t, w(10), .7, 16500), RED)]],
  [[-1, () => two('RUMAH PERTAMA', 'BAYAR BERAPA?', BLUE)], [5, () => two('RUMAH PERTAMA', 'RM3,750 JE!*', GREEN)]],
  [[-1, () => two('SIAPA LAYAK?', 'SYARAT DIA', BLUE)]],
  [[-1, () => two('⚠️ RAMAI TAK TAHU', 'HATI-HATI!', RED)], [9, () => two('DIKIRA DAH ADA RUMAH', 'TAK LAYAK!*', RED)]],
  [[-1, () => two('BILA KENA', 'SIGN SPA?', BLUE)], [5, () => two('SIGN SPA MULAI', '1 JAN 2027*', GREEN)]],
  [[-1, () => two('LEPAS NI', 'YURAN GUAMAN', BLUE)], [7, () => two('KOMEN SEKARANG', 'BAHAGIAN 3', RED)]],
];
const CAPS = [
  [[0, '<b>WEH!</b>'], [1, 'Beli <b>rumah pertama?</b>'], [4, '<b>Duti setem</b>'], [6, 'boleh <b>JIMAT</b>'], [8, 'sampai <b>belasan</b>'], [10, '<b>ribu ringgit!</b>']],
  [[0, 'Duti setem ni'], [3, '<b>CUKAI!</b>'], [4, 'Kena masa'], [6, '<b>tukar nama</b> rumah'], [9, 'dan masa'], [11, '<b>sign loan!</b>']],
  [[0, 'Contoh, rumah'], [2, '<b>RM750 ribu</b>'], [7, 'Cukai <b>tukar nama?</b>'], [10, '<b>RM16,500!</b>']],
  [[0, 'Tapi kalau'], [2, '<b>rumah pertama</b>'], [4, 'bayar'], [5, '<b>RM3,750 je!</b>'], [12, '<b>JIMAT</b>'], [13, '<b>RM12 ribu lebih!</b>']],
  [[0, '<b>Syarat dia?</b>'], [2, 'Warganegara'], [3, '<b>MALAYSIA</b>'], [4, 'dan <b>belum ada</b>'], [7, '<b>rumah kediaman</b>']],
  [[0, 'Tapi <b>HATI-HATI!</b>'], [2, 'Dapat rumah'], [4, '<b>pusaka</b>'], [5, 'atau <b>hadiah</b> pun'], [8, 'dikira'], [9, '<b>dah ada rumah</b> tau!']],
  [[0, '<b>SPA</b> pula'], [2, 'kena <b>sign</b> mulai'], [5, '<b>1 JANUARI</b>'], [7, '<b>2027!</b>']],
  [[0, 'Nak tahu cara'], [3, '<b>JIMAT</b>'], [4, '<b>yuran guaman</b> pula?'], [7, 'Komen <b>"bahagian 3"</b>']],
];
const EX = '*Contoh LHDN: pindah milik rumah RM750k, rumah pertama.<br>Tak termasuk duti setem loan.';
const LAW = '*Menurut LHDN. Semak panduan rasmi sebelum beli.';
const DISC = ['*Jumlah jimat ikut harga rumah dan syarat LHDN.', LAW, EX, EX, LAW, LAW, '*Had RM750k: SPA 1 Jan 2027 hingga 31 Dis 2030.<br>Semak warta LHDN.', LAW];
const HITS = [[4, 7], [3, 7, 11], [2, 10], [5, 12], [2, 5], [1, 4, 6, 9], [5], [4, 7]];   // hentakan kamera
const FN = [s1, s2, s3, s4, s5, s6, s7, s8];
const WORDS = [12, 13, 15, 17, 9, 13, 12, 10];
FIT.forEach((x, i) => { if (x.words.length !== WORDS[i]) throw new Error(`Babak ${i + 1}: ${x.words.length} perkataan, jangka ${WORDS[i]}. Semak vo_fit.py.`); });

const $ = id => document.getElementById(id);
const cache = {};
function setHTML(id, html) { if (cache[id] !== html) { $(id).innerHTML = html; cache[id] = html; } }
$('stage').style.background = '#FFE9A8';
setHTML('tag', 'BAHAGIAN 2 · JIMAT DUTI SETEM');
{ // jalur songket
  let s = `<rect width="1080" height="46" fill="#8E2B3A"/><path d="M0,5 H1080 M0,41 H1080" stroke="#F2C14E" stroke-width="4"/>`;
  for (let x = 20; x < 1080; x += 40) s += `<path d="M${x},10 l13,13 l-13,13 l-13,-13 Z" fill="#F2C14E"/><path d="M${x},18 l5,5 l-5,5 l-5,-5 Z" fill="#8E2B3A"/><circle cx="${x + 20}" cy="23" r="3.5" fill="#F2C14E"/>`;
  setHTML('songket', s);
}

window.renderAt = function (T0) {
  const gt = clamp(T0, 0, TOTAL - 1e-4);
  let i = 0; while (i < FN.length - 1 && gt >= STARTS[i + 1]) i++;
  const t = gt - STARTS[i], w = k => k < 0 ? 0 : FIT[i].words[k][0];
  const hit = HITS[i].reduce((m, k) => Math.max(m, punch(t, w(k) + .05, 1, 7)), 0), cut = i ? 1 - easeOut(clamp(t / .28)) : 0;
  const z = 1.045 + .05 * (t / DUR[i]) + .075 * hit + .16 * cut, dx = Math.sin(t * 75) * 13 * hit, dy = Math.cos(t * 63) * 11 * hit;
  $('stage').innerHTML = `<g transform="translate(${f(540 + dx)},${f(1000 + dy)}) scale(${z.toFixed(4)}) rotate(${f(cut * (i % 2 ? 5 : -5))}) translate(-540,-1000)">${FN[i](t, w)}</g>` + speed(t, Math.max(hit * .8, cut));
  let hd = HEAD[i][0], h0 = i ? .02 : -1;
  for (const x of HEAD[i]) if (x[0] >= 0 && t >= w(x[0]) - .02) { hd = x; h0 = w(x[0]) - .02; }
  setHTML('header', hd[1](t, w));
  $('header').style.transform = `translateX(-50%) scale(${(pop(t, h0, .28) * (1 + .06 * hit)).toFixed(3)}) rotate(${(Math.sin(t * 5) * .8).toFixed(2)}deg)`;
  let cap = '', c0 = 0;
  for (const [k, txt] of CAPS[i]) if (t >= w(k) - .04) { cap = txt; c0 = w(k) - .04; }
  setHTML('caption', cap);
  $('caption').style.transform = `scale(${(cap ? .7 + .3 * backOut(clamp((t - c0) / .16)) : 1).toFixed(3)}) rotate(${(Math.sin(c0 * 9) * 1.6).toFixed(2)}deg)`;
  setHTML('disc', DISC[i]);
};
window.TOTAL = TOTAL;
if (!window.__CAPTURE__) {
  const t0 = performance.now();
  const loop = () => { renderAt(((performance.now() - t0) / 1000) % TOTAL); requestAnimationFrame(loop); };
  document.fonts.ready.then(loop);
}
