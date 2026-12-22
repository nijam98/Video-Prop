const W = 1080, H = 1920, FPS = 30, DUR = 46;
const cv = document.getElementById("c"), g = cv.getContext("2d");
const INK = "#10243E", WHITE = "#ffffff", GOLD = "#FFC233", RED = "#E8472F", GREEN = "#2E9E6B";
const DISP = "Bricolage", BODY = "Jakarta";

// ---------- alat ----------
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, d) => cl((t - a) / d);
const lerp = (a, b, k) => a + (b - a) * k;
const out = k => 1 - Math.pow(1 - k, 4);
const inn = k => k * k * k;
const io = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const spring = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 - Math.exp(-6.5 * k) * Math.cos(9 * k) * (1 - k);
const bounce = k => { const n = 7.5625, d = 2.75;
  if (k < 1 / d) return n * k * k;
  if (k < 2 / d) return n * (k -= 1.5 / d) * k + .75;
  if (k < 2.5 / d) return n * (k -= 2.25 / d) * k + .9375;
  return n * (k -= 2.625 / d) * k + .984375; };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => { a = hex(a); b = hex(b); return "#" + a.map((v, i) => Math.round(lerp(v, b[i], k)).toString(16).padStart(2, "0")).join(""); };
const keys = (t, ks) => { if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) {
    const [a, x] = ks[i - 1], [b, y] = ks[i], k = io((t - a) / (b - a));
    return typeof x === "string" ? mix(x, y, k) : lerp(x, y, k); }
  return ks[ks.length - 1][1]; };
const rnd = i => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const rm = n => "RM" + Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, ",");
const at = (x, y, f, s = 1, r = 0, sy = s) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, sy); f(); g.restore(); };
const box = (x, y, w, h, c, r = 0) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const poly = (p, c) => { g.fillStyle = c; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
const disc = (x, y, r, c, ry = r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, ry, 0, 0, 7); g.fill(); };
const font = (s, w, f) => { g.font = `${w} ${s}px ${f}`; g.letterSpacing = f === DISP ? `${-s * .025}px` : "0px"; };
const txt = (s, x, y, size, c, { w = 700, f = BODY, a = "left" } = {}) => { font(size, w, f); g.textAlign = a; g.fillStyle = c; g.fillText(s, x, y); };

// Tajuk: setiap perkataan naik dari sebalik topeng, kemudian keluar ke atas
function kata(lines, x, y, size, c, t, t0, t1, o = {}) {
  const { w = 800, f = DISP, lh = 1.02, st = .07, a = "left" } = o;
  if (t < t0 || t > t1 + .4) return;
  font(size, w, f); const mw = Math.max(...lines.map(l => g.measureText(l).width)); if (mw > 925) { size *= 925 / mw; font(size, w, f); }
  g.textAlign = "left"; let n = 0;
  lines.forEach((ln, li) => {
    const yy = y + li * size * lh;
    let xx = a === "center" ? x - g.measureText(ln).width / 2 : x;
    g.save(); g.beginPath(); g.rect(0, yy - size * .95, W, size * 1.25); g.clip();
    ln.split(" ").forEach(wd => {
      const k = o.instant ? 1 : out(seg(t, t0 + n * st, .55)), e = inn(seg(t, t1 + li * .05, .3));
      g.fillStyle = c; g.fillText(wd, xx, yy + (1 - k) * size * 1.25 - e * size * 1.3);
      xx += g.measureText(wd + " ").width; n++;
    });
    g.restore();
  });
}

// ---------- latar ----------
const GY = 1470;
const night = t => keys(t, [[34, 0], [37.5, 1]]);
function sky(t) {
  const top = keys(t, [[4, "#8DB4F0"], [8, "#6EC6F0"], [27, "#5BBDEB"], [34, "#6EC6F0"], [37.5, "#1B2A5E"]]);
  const bot = keys(t, [[4, "#FFD3B5"], [6, "#FFEBD6"], [8, "#D4F1FB"], [34, "#D4F1FB"], [36, "#FFC08A"], [37.8, "#E9826B"]]);
  const gr = g.createLinearGradient(0, 0, 0, GY); gr.addColorStop(0, top); gr.addColorStop(1, bot);
  g.fillStyle = gr; g.fillRect(-200, -200, W + 400, GY + 300);
  const n = night(t);
  if (n > 0) for (let i = 0; i < 60; i++) {
    g.globalAlpha = n * (.35 + .5 * Math.abs(Math.sin(t * 1.3 + i))) * (1 - i / 80);
    disc(rnd(i) * W, 40 + rnd(i + 99) * 780, 2 + rnd(i + 50) * 3, WHITE); }
  g.globalAlpha = 1;
  // matahari bergerak merentas langit sepanjang video
  const sx = lerp(860, 950, seg(t, 4, 32)), sy = lerp(1050, 125, io(seg(t, 4, 4.5))) + io(seg(t, 33, 4)) * 1300;
  g.globalAlpha = .25; disc(sx, sy, 125, "#FFF3C4"); g.globalAlpha = 1; disc(sx, sy, 82, "#FFE27A");
  if (n > 0) { g.globalAlpha = n; const my = 190 + (1 - n) * 200; disc(910, my + 30, 54, "#FFF6DA"); g.globalAlpha = 1; }
  const cc = mix("#FFFFFF", "#5B5A8C", n);
  [[100, 905, 1, 9], [760, 800, .75, 14], [480, 960, .6, 6]].forEach(([x, y, s, v]) => {
    const xx = ((x + t * v) % 1400) - 150; g.globalAlpha = .8;
    at(xx, y, () => { box(-110, -30, 230, 60, cc, 30); disc(-20, -34, 52, cc); disc(48, -26, 38, cc); }, s); g.globalAlpha = 1; });
}
function palm(x, y, s, t, n) {
  at(x, y, () => {
    g.strokeStyle = mix("#8A6547", "#3A3355", n); g.lineWidth = 20; g.lineCap = "round";
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(12, -170, 45, -330); g.stroke();
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI * (.02 + i * .16) + Math.sin(t * 1.4 + i) * .04, L = 160;
      const ex = 45 + Math.cos(a) * L, ey = -330 + Math.sin(a) * L * .7 + 55;
      g.fillStyle = mix(i % 2 ? "#238058" : "#2E9E6B", "#1D3A5A", n);
      g.beginPath(); g.moveTo(45, -330);
      g.quadraticCurveTo(45 + Math.cos(a) * 85, -330 + Math.sin(a) * 130 - 28, ex, ey);
      g.quadraticCurveTo(45 + Math.cos(a) * 70, -330 + Math.sin(a) * 95 + 14, 45, -330); g.fill(); }
  }, s);
}
function land(t) {
  const n = night(t);
  g.fillStyle = mix("#A7DCC0", "#5C5687", n); g.beginPath(); g.moveTo(-200, GY);
  for (let x = -200; x <= W + 200; x += 20) g.lineTo(x, 1300 - Math.sin(x / 210) * 55 - Math.sin(x / 95 + 1) * 18); g.lineTo(W + 200, GY); g.fill();
  g.fillStyle = mix("#74C69B", "#3F4478", n); g.beginPath(); g.moveTo(-200, GY);
  for (let x = -200; x <= W + 200; x += 20) g.lineTo(x, 1385 - Math.sin(x / 150 + 2) * 32); g.lineTo(W + 200, GY + 10); g.fill();
  palm(60, GY, .95, t, n); palm(1010, GY - 6, .8, t + 2, n);
  box(-200, GY - 4, W + 400, 900, mix("#4DB37E", "#26436B", n));
  // laluan ke pintu dengan lima batu, satu untuk setiap langkah
  poly([[620, GY], [730, GY], [840, 1960], [330, 1960]], mix("#7ACB9C", "#33557D", n));
  for (let i = 0; i < 26; i++) { const x = rnd(i + 7) * W, y = GY + 40 + rnd(i + 31) * 380; if (x > 380 && x < 830) continue;
    g.strokeStyle = mix("#2E9E6B", "#1B3358", n); g.lineWidth = 5; g.lineCap = "round"; const sw = Math.sin(t * 2 + i) * 4;
    g.beginPath(); g.moveTo(x - 9, y); g.lineTo(x - 14 + sw, y - 20); g.moveTo(x, y); g.lineTo(x + sw, y - 28); g.moveTo(x + 9, y); g.lineTo(x + 14 + sw, y - 18); g.stroke(); }
  [13.2, 19.2, 25.2, 33, 38].forEach((d, i) => {
    const k = 4 - i, y = 1518 + k * 72 + k * k * 4, x = lerp(676, 600, k / 4), s = .62 + k * .13;
    const on = seg(t, d, .5), show = spring(seg(t, 5.6 + i * .12, .6)); if (!show) return;
    at(x, y, () => { disc(0, 7, 72, mix("#3A9468", "#1B3358", n), 28); disc(0, 0, 72, mix(mix("#D6EFE0", "#8FA0C4", n), GOLD, on), 28);
      txt(String(i + 1), 0, 14, 42, INK, { w: 800, f: DISP, a: "center" }); }, s * show * (1 + Math.sin(on * Math.PI) * .25)); });
}

// ---------- rumah ----------
const HX = 390, HW = 570, SY = 1420, WT = 1000;
const L = { slab: [9.5, 10, 10.5], brick: 15, plaster: 18.4, roof: [21.5, 22.5, 23.5], win: [30, 30.5, 31, 31.5, 32], door: 32.5, open: 38 };
function house(t) {
  const n = night(t);
  if (t > 5 && t < 23.6) { // pelan rumah bergaris putus
    g.save(); g.globalAlpha = .9 * (1 - seg(t, 23, .5)); g.strokeStyle = WHITE; g.lineWidth = 7; g.setLineDash([26, 18]); g.lineCap = "round";
    const P = [[HX, GY], [HX, WT], [350, WT], [455, 850], [895, 850], [1000, WT], [960, WT], [960, GY]];
    let tot = 0; const len = P.slice(1).map((p, i) => { const d = Math.hypot(p[0] - P[i][0], p[1] - P[i][1]); tot += d; return d; });
    let left = tot * io(seg(t, 5, 1.6)); g.beginPath(); g.moveTo(...P[0]);
    len.forEach((d, i) => { if (left <= 0) return; const k = Math.min(1, left / d); g.lineTo(lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)); left -= d; });
    g.stroke(); g.restore(); }
  // 1. tapak: tiga blok, satu pertiga untuk ansuran
  L.slab.forEach((d, i) => { const k = seg(t, d, .55); if (!k) return;
    const y = lerp(-700, 0, bounce(k)), done = seg(t, 13, .6), c = mix(i ? "#8FA3B8" : GOLD, "#8795A8", done);
    box(360 + i * 210, SY + y, 210, 52, mix(c, "#4A5080", n), 4);
    if (done < 1 && i < 2) { g.globalAlpha = 1 - done; g.fillStyle = INK; g.fillRect(360 + i * 210 + 207, SY + y, 3, 52); g.globalAlpha = 1; } });
  // 2. dinding: sepuluh baris bata, satu baris = 10%
  if (t > L.brick) {
    const pl = io(seg(t, L.plaster, .9)), px = HX + HW * pl;
    if (pl < 1) for (let r = 0; r < 10; r++) for (let c = 0; c < 8; c++) {
      const d = r === 0 ? L.brick + c * .05 : L.brick + 1 + (r - 1) * .13 + c * .02, k = seg(t, d, .3); if (!k) continue;
      const o = r % 2 ? -HW / 16 : 0, bw = HW / 8, x0 = Math.max(HX, HX + c * bw + o), x1 = c === 7 && r % 2 ? HX + HW : HX + (c + 1) * bw + o;
      const y = SY - (r + 1) * 42 - (1 - out(k)) * 90;
      g.globalAlpha = k; box(x0 + 2, y + 2, x1 - x0 - 4, 38, r === 0 ? GOLD : rnd(r * 9 + c) > .5 ? "#D9775F" : "#CC6A54", 4); g.globalAlpha = 1; }
    if (pl > 0) { g.save(); g.beginPath(); g.rect(HX, WT, HW * pl, 430); g.clip();
      box(HX, WT, HW, 420, mix("#FFFFFF", "#B9B3DA", n)); box(HX, 1205, HW, 14, mix("#DCE6EE", "#8F8ABB", n)); box(HX, WT, HW, 16, mix("#DCE6EE", "#8F8ABB", n));
      box(HX, 1395, HW, 25, mix("#C9D6E0", "#7F7BAE", n)); g.restore();
      if (pl < 1) { box(px - 14, WT - 14, 26, 448, "#F2B705", 13); box(px - 5, WT - 60, 8, 50, INK); } } }
  // 3. bumbung: tiga lapis, satu untuk setiap dokumen
  L.roof.forEach((d, i) => { const k = seg(t, d, .55); if (!k) return;
    const y0 = WT - i * 50 + lerp(-650, 0, bounce(k)), a = i * 35, b = (i + 1) * 35;
    poly([[350 + a, y0], [1000 - a, y0], [1000 - b, y0 - 50], [350 + b, y0 - 50]], mix(["#C93A25", "#DB4730", "#E8573F"][i], "#5A2D5C", n * .65));
    g.strokeStyle = "rgba(16,36,62,.16)"; g.lineWidth = 4; for (let x = 400 + b; x < 960 - a; x += 46) { g.beginPath(); g.moveTo(x, y0 - 3); g.lineTo(x + (675 - x) * .06, y0 - 47); g.stroke(); } });
  // 4. tingkap dan pintu
  const lit = i => seg(t, 37.9 + i * .22, .3);
  [[430, 1055], [615, 1055], [800, 1055], [430, 1250], [800, 1250]].forEach(([x, y], i) => {
    const k = spring(seg(t, L.win[i], .6)); if (!k) return;
    at(x + 60, y + 58, () => { const l = lit(i);
      if (l) { g.globalAlpha = l * .22; const q = g.createRadialGradient(0, 0, 50, 0, 0, 150); q.addColorStop(0, "#FFD873"); q.addColorStop(1, "rgba(255,216,115,0)"); g.globalAlpha = l * .5; disc(0, 0, 150, q); g.globalAlpha = 1; }
      box(-68, -66, 136, 132, mix("#17456B", "#1D2750", n), 6); const gl = mix(mix("#A9E1F5", "#43508C", n), "#FFD873", l);
      box(-59, -57, 118, 114, gl); if (l < 1) { g.globalAlpha = .5 * (1 - l); poly([[-59, 20], [10, -57], [40, -57], [-59, 52]], WHITE); g.globalAlpha = 1; }
      if (l) { g.globalAlpha = l; poly([[-59, -57], [-22, -57], [-59, 57]], "#F4A24C"); poly([[59, -57], [22, -57], [59, 57]], "#F4A24C"); g.globalAlpha = 1; }
      box(-4, -57, 8, 114, mix("#17456B", "#1D2750", n)); box(-76, 62, 152, 14, mix("#DCE6EE", "#8F8ABB", n), 3); }, k); });
  const dk = spring(seg(t, L.door, .6));
  if (dk) at(675, SY, () => { const op = io(seg(t, L.open, .8));
    box(-70, -196, 140, 196, mix("#17456B", "#1D2750", n), 4); box(-58, -186, 116, 186, mix("#0E2A44", "#FFD873", op));
    if (op) { const q = g.createLinearGradient(0, 0, 0, 260); q.addColorStop(0, "rgba(255,233,168,.6)"); q.addColorStop(1, "rgba(255,233,168,0)"); g.globalAlpha = op; poly([[-58, 0], [58, 0], [150, 260], [-150, 260]], q); g.globalAlpha = 1; }
    const w = 116 * (1 - op * .78); poly([[-58, -186], [-58 + w, -186 + op * 14], [-58 + w, op * 12], [-58, 0]], mix("#1F8A70", "#176456", n));
    if (op < .5) { box(-40, -166, w - 36, 60, mix("#2BA587", "#1E7A68", n), 4); box(-40, -92, w - 36, 72, mix("#2BA587", "#1E7A68", n), 4); disc(40, -96, 9, GOLD); }
    box(-104, -224, 208, 26, mix("#C93A25", "#5A2D5C", n * .65), 4); }, 1, 0, dk);
  // pasu bunga
  [[570, 0], [785, 1]].forEach(([x, i]) => { const k = spring(seg(t, 33.2 + i * .2, .6)); if (k) at(x, GY, () => {
    disc(0, -70, 34, mix(GREEN, "#1D4A5A", n)); disc(-20, -54, 22, mix("#238058", "#173D50", n)); disc(20, -52, 22, mix("#238058", "#173D50", n));
    [[-12, -84], [14, -72], [-2, -58]].forEach(([a, b]) => disc(a, b, 7, "#FF8FA8")); poly([[-26, -42], [26, -42], [18, 0], [-18, 0]], mix("#E8944A", "#7C4A6B", n)); }, k); });
}

// label pengajaran pada struktur rumah
function labels(t) {
  const pill = (s, x, y, bg, c, k, size = 50) => { if (k <= 0) return; font(size, 800, DISP); const w = g.measureText(s).width + 56;
    at(x, y, () => { box(-w / 2, -size * .78, w, size * 1.56, bg, size * .78); txt(s, 0, size * .34, size, c, { w: 800, f: DISP, a: "center" }); }, k); };
  const e1 = 1 - inn(seg(t, 13.3, .35));
  if (t > 9.9 && e1 > 0) { const a = spring(seg(t, 10.1, .6)), b = spring(seg(t, 11.1, .6));
    at(465, 1375, () => { txt("1/3", 0, -56, 150, INK, { w: 800, f: DISP, a: "center" }); txt("ansuran", 0, 0, 46, INK, { w: 800, a: "center" }); }, a * e1);
    at(780, 1375, () => { txt("2/3", 0, -56, 150, INK, { w: 800, f: DISP, a: "center" }); txt("belanja & simpanan", 0, 0, 42, INK, { w: 800, a: "center" }); }, b * e1); }
  const e2 = 1 - inn(seg(t, 18.2, .25));
  if (t > 15) { pill("10% deposit", 675, 1398, INK, GOLD, spring(seg(t, 15.4, .6)) * e2, 46); pill("90% pinjaman bank", 675, 1195, WHITE, INK, spring(seg(t, 17.1, .6)) * e2, 52); }
}

// ---------- pasangan ----------
function orang(x, y, t, o) {
  const { walk = 0, tudung, wave = 0, hop = 0, face = 1 } = o, ph = t * 9, n = night(t) * .25, m = c => mix(c, "#1D2750", n);
  at(x, y - hop, () => {
    g.globalAlpha = .18; disc(0, 4 + hop, 48, INK, 10); g.globalAlpha = 1; g.lineCap = "round"; g.lineJoin = "round";
    const bob = walk ? Math.abs(Math.sin(ph)) * 6 : Math.sin(t * 2.4 + x) * 2;
    [0, Math.PI].forEach(p => { const s = Math.sin(ph + p) * 24 * walk + (p ? 13 : -13) * (1 - walk); g.strokeStyle = m(tudung ? "#5A3E85" : "#23395B"); g.lineWidth = 21; g.beginPath(); g.moveTo(p ? 9 : -9, -80); g.lineTo(s, -10); g.stroke(); box(s - 13, -13, 32, 14, m("#ffffff"), 7); });
    const top = m(tudung ? "#8A63C9" : "#FFB020"), skin = m(tudung ? "#E8B48C" : "#C98F66"); g.translate(0, -bob);
    const arm = (sx, ang, c) => { g.save(); g.translate(sx, -150); g.rotate(ang); g.strokeStyle = c; g.lineWidth = 18; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 46); g.stroke(); disc(0, 60, 10, skin); g.restore(); };
    arm(-28, .25 + Math.sin(ph) * .5 * walk, top);
    if (tudung) poly([[-32, -160], [32, -160], [44, -52], [-44, -52]], top); else box(-34, -168, 68, 106, top, 18);
    arm(28, lerp(-.25 - Math.sin(ph) * .5 * walk, -2.6 + Math.sin(t * 10) * .25, wave), top);
    if (tudung) { disc(0, -198, 40, m("#F26D85"), 42); poly([[-38, -188], [38, -188], [26, -136], [-26, -136]], m("#F26D85")); disc(5 * face, -198, 27, skin, 30); }
    else { box(-10, -182, 20, 22, skin); disc(0, -204, 33, skin, 36); g.fillStyle = m("#1E1A2B"); g.beginPath(); g.ellipse(0, -214, 36, 31, 0, Math.PI, 0); g.quadraticCurveTo(20, -224, 4, -219); g.quadraticCurveTo(-18, -216, -36, -205); g.fill(); }
    const fx = 6 * face, blink = (t + x * .01) % 3.1 < .1 ? .15 : 1; [-10, 10].forEach(e => disc(fx + e, -200, 3.6, INK, 4.6 * blink));
    g.strokeStyle = INK; g.lineWidth = 3.4; g.beginPath(); g.arc(fx, -190, 9, .25, Math.PI - .25); g.stroke();
  }, .92);
}
function people(t) {
  const land = [10, 10.5, 11, 15, 21.9, 22.9, 23.9, 29, 38.2].reduce((a, d) => a + Math.sin(Math.PI * seg(t, d, .4)) * 26, 0);
  const enter = out(seg(t, 5, 1.6)), go = io(seg(t, 38.6, 1.9));
  const walk = (t < 6.3 ? 1 : 0) || (go > 0 && go < 1 ? 1 : 0), wv = Math.max(seg(t, 6.8, .3) * (1 - seg(t, 8, .3)), seg(t, 41, .4));
  const gx = go * 10;
  orang(lerp(-260, 130, enter) + go * 432, GY + 28 + gx, t, { walk, wave: 0, hop: land });
  orang(lerp(-130, 252, enter) + go * 530, GY + 34 + gx, t + .3, { walk, tudung: 1, wave: wv, hop: land * .8 });
}

// ---------- babak ----------
const BULAN = ["JAN", "FEB", "MAC", "APR", "MEI", "JUN", "JUL", "OGO", "SEP", "OKT", "NOV", "DIS"];
function hook(t) { // resit sewa yang tak habis-habis
  if (t > 4.7) return; const e = inn(seg(t, 3.9, .75));
  g.save(); g.translate(0, -e * (H + 160)); box(0, 0, W, H + 120, "#1E2B63");
  const cnt = cl(3.2 + t * 4.2, 0, 12), head = 330 + cnt * 108;
  const RX = 150, RW = 780, top = 560 - Math.max(0, head - 830);
  g.save(); g.beginPath(); g.rect(0, 560, W, H); g.clip();
  const y0 = top, h = 150 + cnt * 108; g.translate(0, 0);
  box(RX + 14, y0 + 14, RW, h, "rgba(0,0,0,.25)"); box(RX, y0 - 40, RW, h + 40, "#FFFDF5");
  for (let i = 0; i < 20; i++) poly([[RX + i * 39, y0 + h - 1], [RX + 39 + i * 39, y0 + h - 1], [RX + 19.5 + i * 39, y0 + h + 22]], "#FFFDF5");
  txt("RESIT SEWA", W / 2, y0 + 92, 56, INK, { w: 800, a: "center" });
  for (let i = 0; i < Math.ceil(cnt); i++) { g.globalAlpha = cl((cnt - i) * 2); const y = y0 + 190 + i * 108;
    txt(BULAN[i], RX + 60, y, 54, INK, { w: 700 }); txt(rm(TEKS.sewaSebulan), RX + RW - 60, y, 54, RED, { w: 800, a: "right" });
    g.strokeStyle = "#C9CEDB"; g.lineWidth = 4; g.setLineDash([4, 12]); g.beginPath(); g.moveTo(RX + 200, y - 10); g.lineTo(RX + RW - 270, y - 10); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
  g.restore(); box(90, 536, W - 180, 44, "#0F1840", 22);
  // jumlah setahun
  const k = spring(seg(t, .15, .6)) || 0; at(W / 2, 1500, () => { box(-400, -120, 800, 220, RED, 28);
    txt("Setahun", 0, -48, 46, WHITE, { a: "center" }); txt(rm(Math.floor(cnt) * TEKS.sewaSebulan), 0, 66, 124, WHITE, { w: 800, f: DISP, a: "center" }); }, lerp(.96, 1, k) + (cnt < 12 ? Math.sin(cnt * Math.PI * 2) * .012 : 0), -.03);
  kata(TEKS.hook, 80, 300, 132, WHITE, t, -1, 1.85, { instant: 1 }); kata(TEKS.hookBalas, 80, 300, 118, GOLD, t, 2.15, 9);
  g.restore();
}
const X = 80;
function langkah(i, lines, t, a, b, sub, size = 128) {
  const k = out(seg(t, a, .4)), e = seg(t, b, .25), c = mix(INK, WHITE, seg(night(t), .3, .15));
  if (k > 0 && e < 1) { g.globalAlpha = k * (1 - e); box(X, 196, 262, 68, INK, 34); txt(`Langkah ${i}`, X + 131, 244, 42, GOLD, { w: 800, a: "center" }); g.globalAlpha = 1; }
  kata(lines, X - 4, 385, size, c, t, a + .1, b);
  if (sub) kata(sub, X, 385 + lines.length * size * 1.02 - 32, 50, c, t, a + .7, b, { w: 700, f: BODY, lh: 1.3, st: .04 });
}
function teks(t) {
  kata(TEKS.tajuk, X - 4, 340, 124, INK, t, 4.7, 7.6); kata([TEKS.tajukSub], X, 545, 54, INK, t, 5.6, 7.6, { f: BODY, w: 700, st: .05 });
  langkah(1, TEKS.l1, t, 8, 13.6, TEKS.l1sub); langkah(2, TEKS.l2, t, 14, 19.6, TEKS.l2sub);
  langkah(3, TEKS.l3, t, 20, 25.6);
  TEKS.l3senarai.forEach((s, i) => { const k = out(seg(t, 20.7 + i * .15, .5)), e = inn(seg(t, 25.6, .3)), y = 615 + i * 82, on = seg(t, L.roof[i], .35); if (!k || e >= 1) return;
    g.globalAlpha = k * (1 - e); g.save(); g.translate((1 - k) * -60, 0); box(X, y - 44, 58, 58, mix("#FFFFFF", GREEN, on), 14);
    if (on) { g.strokeStyle = WHITE; g.lineWidth = 9; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(X + 14, y - 14); g.lineTo(X + 14 + 11 * cl(on * 2), y - 14 + 11 * cl(on * 2)); if (on > .5) g.lineTo(X + 25 + 20 * (on * 2 - 1), y - 3 - 24 * (on * 2 - 1)); g.stroke(); }
    txt(s, X + 84, y, 52, INK, { w: 700 }); g.restore(); g.globalAlpha = 1; });
  // langkah 4: cop menghentam, RM11,250 jadi RM0
  langkah(4, TEKS.l4, t, 26, 33.5);
  if (t > 26.7 && t < 34) { const e = inn(seg(t, 33.5, .3)), hit = 29, z = spring(seg(t, hit, .7)), k = out(seg(t, 26.7, .5));
    g.save(); g.globalAlpha = k * (1 - e);
    if (t < hit) { const v = TEKS.l4jumlah * io(seg(t, 26.8, 1)); txt(rm(v), X - 4, 580, 190, RED, { w: 800, f: DISP }); }
    else { at(X - 4, 590, () => txt("RM0", 0, 0, 216, "#0B7A4B", { w: 800, f: DISP }), lerp(.7, 1, z)); }
    g.restore();
    const s = seg(t, hit - .28, .28); if (s > 0) { g.save(); g.globalAlpha = s * (1 - e); at(806, 512, () => { g.strokeStyle = RED; g.lineWidth = 11; g.beginPath(); g.roundRect(-205, -58, 410, 116, 18); g.stroke(); txt("DIKECUALIKAN", 0, 18, 50, RED, { w: 800, a: "center" }); }, lerp(3.2, 1, inn(s)), -.13); g.restore(); }
    kata(TEKS.l4sub, X, 665, 50, INK, t, 29.4, 31.1, { f: BODY, w: 700, lh: 1.25, st: .04 }); kata(TEKS.l4sub2, X, 665, 47, INK, t, 31.4, 33.5, { f: BODY, w: 700, lh: 1.3, st: .03 });
    g.globalAlpha = seg(t, 27.6, .4) * (1 - e); TEKS.l4nota.forEach((s, i) => txt(s, X, 784 + i * 38, 30, INK)); g.globalAlpha = 1; }
  // langkah 5
  langkah(5, TEKS.l5, t, 34, 39.6, null, 112);
  spa(t);
  kata(TEKS.tamat, X - 4, 330, 126, WHITE, t, 40.1, 99); kata(TEKS.cta, X, 545, 50, "#FFE3A0", t, 41.2, 99, { f: BODY, w: 700, lh: 1.32, st: .05 });
  if (TEKS.hubungi) { const k = spring(seg(t, 42.4, .6)); font(50, 800, DISP); const w = g.measureText(TEKS.hubungi).width + 80; if (k) at(X + w / 2, 735, () => { box(-w / 2, -48, w, 96, GOLD, 48); txt(TEKS.hubungi, 0, 17, 50, INK, { w: 800, f: DISP, a: "center" }); }, k); }
}
function kunci(x, y, s, r) { at(x, y, () => { g.strokeStyle = GOLD; g.lineWidth = 20; g.lineCap = "round"; g.beginPath(); g.arc(0, 0, 38, 0, 7); g.stroke(); g.beginPath(); g.moveTo(40, 0); g.lineTo(150, 0); g.moveTo(112, 0); g.lineTo(112, 34); g.moveTo(144, 0); g.lineTo(144, 40); g.stroke(); }, s, r); }
function spa(t) {
  if (t < 34.6 || t > 38.4) return; const k = out(seg(t, 34.6, .6)), e = inn(seg(t, 36.6, .45));
  if (e < 1) at(300 - e * 700, 800 + (1 - k) * 200, () => { g.globalAlpha = k; box(-206, -142, 430, 300, "rgba(16,36,62,.22)", 12); box(-215, -152, 430, 300, "#FFFDF5", 12);
    txt("PERJANJIAN JUAL BELI", 0, -92, 32, INK, { w: 800, a: "center" }); [0, 1, 2].forEach(i => box(-170, -58 + i * 34, [340, 340, 220][i], 12, "#CDD5E0", 6)); box(-170, 100, 230, 5, INK);
    const s = io(seg(t, 35.2, 1)), sig = u => [-160 + u * 205, 78 - Math.sin(u * 19) * 27 * (1 - u * .55) - u * 6]; g.strokeStyle = "#2450C8"; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); for (let u = 0; u <= s; u += .01) { const p = sig(u); u ? g.lineTo(...p) : g.moveTo(...p); } if (s > 0) g.stroke();
    if (s < 1) { const [x, y] = sig(s); at(x, y, () => { poly([[0, 0], [14, -26], [28, -14]], INK); g.strokeStyle = RED; g.lineWidth = 22; g.beginPath(); g.moveTo(28, -28); g.lineTo(96, -104); g.stroke(); }); } g.globalAlpha = 1; }, 1, -.04);
  if (t > 36.2) { const p = spring(seg(t, 36.2, .5)), m = io(seg(t, 36.9, .85)), turn = seg(t, 37.75, .25); // kunci terbang ke pintu
    const x = lerp(760, 610, m), y = lerp(800, 1325, m) - Math.sin(m * Math.PI) * 130; g.globalAlpha = 1 - seg(t, 38.1, .25); g.globalAlpha *= 1; kunci(x, y, p * lerp(1.5, .62, m), m * Math.PI * 2 - turn * .9); g.globalAlpha = 1; }
}
function kembang(t) { // percikan apabila pintu dibuka
  if (t < 38) return; for (let i = 0; i < 46; i++) { const a = -Math.PI * rnd(i), v = 380 + rnd(i + 5) * 760, d = t - 38 - rnd(i + 9) * .15; if (d < 0 || d > 3) continue;
    const x = 675 + Math.cos(a) * v * (1 - Math.exp(-1.7 * d)), y = 1230 + Math.sin(a) * v * (1 - Math.exp(-1.7 * d)) + 210 * d * d;
    g.globalAlpha = 1 - seg(d, 2.2, .8); at(x, y, () => box(-9, -14, 18, 28, [GOLD, "#FF8FA8", "#7EE0C0", WHITE][i % 4], 4), 1, d * 5 + i, Math.cos(d * 7 + i)); } g.globalAlpha = 1; }

function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = "#1E2B63"; g.fillRect(0, 0, W, H);
  if (t > 3.8) {
    const z = keys(t, [[4, 1.12], [6, 1], [36.6, 1], [38.2, 1.1], [41, 1.06], [46, 1.1]]);
    const sh = [...L.slab.map(d => d + .2), ...L.roof.map(d => d + .2), 29].reduce((a, d) => a + (t >= d && t < d + .3 ? Math.sin((t - d) * 70) * 9 * (1 - (t - d) / .3) : 0), 0);
    g.save(); g.translate(675, 1500 + sh); g.scale(z, z); g.translate(-675, -1500);
    sky(t); land(t); house(t); labels(t); people(t); kembang(t); g.restore(); teks(t);
  }
  hook(t);
}
window.ready = Promise.all([document.fonts.load("800 40px Bricolage"), document.fonts.load("700 40px Jakarta")]).then(() => 1);
