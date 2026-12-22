// Kafe, studio produk, produk sebenar (foto) dan partikel.
import * as T from 'three';
import { box, plastic, canvasTex, rbox } from './characters.js';

export const rnd = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7 + 7.3) * 43758.5453; return s - Math.floor(s); };

function neon(parent, text, w, h, color, x, y, z, size) {
  const t = canvasTex(1024, Math.round((1024 * h) / w), (g, W, H) => {
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${size}px "Lilita One"`;
    g.shadowColor = color; g.lineJoin = 'round';
    for (const b of [70, 40, 18]) { g.shadowBlur = b; g.fillStyle = color; g.fillText(text, W / 2, H / 2); }
    g.shadowBlur = 0; g.fillStyle = '#fff6fa'; g.fillText(text, W / 2, H / 2);
  });
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }));
  m.position.set(x, y, z); parent.add(m); return m;
}

export const TABLE = new T.Vector3(0, 2.55, -3.6);
export function buildCafe(scene) {
  const g = new T.Group(); scene.add(g);
  const floorT = canvasTex(1024, 1024, (c) => {
    const cols = ['#d99a68', '#d08f5c', '#e0a576', '#c98753'];
    for (let r = 0; r < 8; r++) for (let k = -1; k < 3; k++) {
      c.fillStyle = cols[Math.floor(rnd(r, k) * 4)]; c.fillRect(k * 512 + (r % 2) * 256, r * 128, 512, 128);
      c.strokeStyle = 'rgba(90,45,20,.55)'; c.lineWidth = 5; c.strokeRect(k * 512 + (r % 2) * 256, r * 128, 512, 128);
    }
    for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { c.fillStyle = 'rgba(255,235,210,.13)'; c.beginPath(); c.arc(i * 64 + 32, j * 64 + 32, 17, 0, 7); c.fill(); c.strokeStyle = 'rgba(90,45,20,.16)'; c.lineWidth = 3; c.stroke(); }
  });
  floorT.wrapS = floorT.wrapT = T.RepeatWrapping; floorT.repeat.set(5, 5);
  const floor = new T.Mesh(new T.PlaneGeometry(44, 44), new T.MeshStandardMaterial({ map: floorT, roughness: 0.5, envMapIntensity: 0.5 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; g.add(floor);

  const brick = canvasTex(1024, 1024, (c) => {
    c.fillStyle = '#e9b7a8'; c.fillRect(0, 0, 1024, 1024);
    for (let r = 0; r < 16; r++) for (let k = -1; k < 8; k++) { const l = 66 + rnd(r, k) * 9; c.fillStyle = `hsl(${8 + rnd(k, r) * 8},58%,${l}%)`; c.beginPath(); c.roundRect(k * 128 + (r % 2) * 64 + 4, r * 64 + 4, 120, 56, 9); c.fill(); }
  });
  brick.wrapS = brick.wrapT = T.RepeatWrapping; brick.repeat.set(3.2, 1.6);
  const wallM = new T.MeshStandardMaterial({ map: brick, roughness: 0.85, envMapIntensity: 0.4 });
  const back = new T.Mesh(new T.PlaneGeometry(36, 18), wallM); back.position.set(0, 9, -10); back.receiveShadow = true; g.add(back);
  for (const s of [-1, 1]) { const w = new T.Mesh(new T.PlaneGeometry(26, 18), wallM); w.position.set(s * 13, 9, 2); w.rotation.y = -s * Math.PI / 2; w.receiveShadow = true; g.add(w); }
  box(g, 27, 2.6, 0.35, 0x8a4f3d, 0, 1.3, -9.85, 0.08); box(g, 27, 0.28, 0.6, 0xf7e3cf, 0, 2.7, -9.75, 0.1);

  // tingkap dengan bandar senja
  const city = canvasTex(1024, 1024, (c) => {
    const gr = c.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, '#5b4b9e'); gr.addColorStop(0.45, '#f0799b'); gr.addColorStop(0.8, '#ffc27a'); gr.addColorStop(1, '#ffe2a8'); c.fillStyle = gr; c.fillRect(0, 0, 1024, 1024);
    c.fillStyle = 'rgba(255,240,200,.95)'; c.beginPath(); c.arc(700, 560, 80, 0, 7); c.fill();
    for (let L = 0; L < 2; L++) for (let i = 0; i < 13; i++) {
      const h = 220 + rnd(i, L + 3) * (L ? 300 : 480), x = i * 84 - 20 + L * 30; c.fillStyle = L ? '#4a2f66' : '#8a5590'; c.fillRect(x, 1024 - h, 74, h);
      c.fillStyle = L ? '#ffdf8a' : 'rgba(255,220,150,.5)'; for (let y = 0; y < h / 34 - 1; y++) for (let q = 0; q < 3; q++) if (rnd(i * 9 + y, q + L) > 0.45) c.fillRect(x + 11 + q * 20, 1024 - h + 16 + y * 34, 11, 16);
    }
  });
  for (const x of [-6.6, 6.6]) {
    const w = new T.Mesh(new T.PlaneGeometry(5.2, 6), new T.MeshBasicMaterial({ map: city })); w.position.set(x, 6.6, -9.9); g.add(w);
    const fr = 0xfff3e2; box(g, 5.8, 0.36, 0.4, fr, x, 9.7, -9.8); box(g, 5.8, 0.36, 0.6, fr, x, 3.5, -9.7); for (const s of [-1, 0, 1]) box(g, s ? 0.36 : 0.18, 6.4, 0.36, fr, x + s * 2.75, 6.6, -9.8); box(g, 5.3, 0.16, 0.3, fr, x, 6.6, -9.8);
  }
  box(g, 6.4, 3.1, 0.3, 0x3a1f33, 0, 9.2, -9.7, 0.2);
  neon(g, 'KAFE JIWANG', 6.6, 2.4, '#ff3f86', 0, 9.5, -9.45, 165);
  neon(g, 'untuk pasangan je', 5, 0.9, '#ffb03f', 0, 8.35, -9.42, 100);
  const menu = canvasTex(768, 768, (c) => {
    c.fillStyle = '#27382f'; c.fillRect(0, 0, 768, 768); c.fillStyle = '#ffe9b0'; c.textAlign = 'center'; c.font = '92px "Lilita One"'; c.fillText('MENU', 384, 120);
    c.fillStyle = '#fff'; c.font = '58px "Lilita One"'; ['Teh Tarik', 'Nasi Lemak', 'Maggi Goreng', 'Roti Bakar', 'Set Jiwang (2 org)'].forEach((s, i) => c.fillText(s, 384, 235 + i * 105));
  });
  box(g, 3.6, 3.6, 0.25, 0x7b4a2c, 0, 5.5, -9.75, 0.1); const mm = new T.Mesh(new T.PlaneGeometry(3.2, 3.2), new T.MeshStandardMaterial({ map: menu, roughness: 0.9 })); mm.position.set(0, 5.5, -9.6); g.add(mm);

  // lampu tali
  const bulbM = new T.MeshBasicMaterial({ color: 0xffe2a0, toneMapped: false });
  for (const [z, y0] of [[-7, 11.4], [-3, 11.9]]) for (let i = 0; i <= 24; i++) {
    const u = i / 24, x = -12 + u * 24, y = y0 - Math.abs(Math.sin(u * Math.PI * 4)) * 0.9; const b = new T.Mesh(new T.SphereGeometry(0.13, 12, 10), bulbM); b.position.set(x, y, z); g.add(b);
  }
  // meja, kerusi, hiasan
  const wood = plastic(0xb9713f), cream = plastic(0xfff1de), red = plastic(0xe4576f);
  const table = (x, z, col) => {
    const t = new T.Group(); t.position.set(x, 0, z); g.add(t);
    const cyl = (r, h, m, y, r2 = r) => { const c = new T.Mesh(new T.CylinderGeometry(r, r2, h, 40), m); c.position.y = y; c.castShadow = c.receiveShadow = true; t.add(c); return c; };
    cyl(1.45, 0.2, cream, 2.45); cyl(1.5, 0.07, col, 2.36); cyl(0.18, 2.2, wood, 1.2); cyl(0.8, 0.14, wood, 0.08, 0.9);
    const glass = (gx, gz) => { const a = new T.Mesh(new T.CylinderGeometry(0.17, 0.14, 0.42, 20), plastic(0xd98a4a, { roughness: 0.15 })); a.position.set(gx, 2.77, gz); a.castShadow = true; t.add(a); const f = new T.Mesh(new T.CylinderGeometry(0.175, 0.17, 0.12, 20), plastic(0xfff0d8)); f.position.set(gx, 3.0, gz); t.add(f); };
    glass(-0.85, 0.35); glass(0.85, 0.1);
    const v = new T.Mesh(new T.CylinderGeometry(0.13, 0.17, 0.42, 16), plastic(0xffffff)); v.position.set(0.1, 2.76, -0.7); t.add(v);
    for (let i = 0; i < 5; i++) { const p = new T.Mesh(new T.SphereGeometry(0.14, 12, 10), red); p.position.set(0.1 + Math.cos(i * 1.26) * 0.14, 3.12 + (i % 2) * 0.1, -0.7 + Math.sin(i * 1.26) * 0.14); t.add(p); }
    return t;
  };
  const stool = (x, z) => { const s = new T.Group(); s.position.set(x, 0, z); g.add(s); box(s, 1.5, 0.24, 1.4, red, 0, 1.45, 0, 0.1); for (const a of [-1, 1]) for (const b of [-1, 1]) box(s, 0.14, 1.4, 0.14, wood, a * 0.55, 0.7, b * 0.5, 0.05); };
  table(TABLE.x, TABLE.z, red);
  const seats = [];
  for (const [x, z] of [[-6.8, -5.2], [6.8, -5.2], [0, -7.2]]) { table(x, z, red); for (const s of [-1, 1]) { stool(x + s * 2.2, z); seats.push([x + s * 2.2, z, -s]); } }
  for (const [x, z] of [[-11, -8.4], [11, -8.4]]) { box(g, 1.5, 1.5, 1.5, 0xf7f0e6, x, 0.75, z, 0.18); for (let i = 0; i < 11; i++) { const l = box(g, 0.5, 2.4, 0.16, 0x4fae62, x + Math.cos(i) * 0.5, 2.6 + (i % 3) * 0.35, z + Math.sin(i) * 0.5, 0.07); l.rotation.set(Math.sin(i) * 0.5, i, -Math.cos(i) * 0.5); } }
  return { g, seats };
}

// ---------- PRODUK SEBENAR ----------
const VS = 'varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const FS = `uniform sampler2D map; uniform float sweep, gain, alpha, flip; varying vec2 vUv;
void main(){ vec4 c=texture2D(map,vUv); if(c.a*alpha<.01) discard; float b=vUv.x*.75+vUv.y*.45; float d=(b-sweep)*11.; float s=exp(-d*d);
 vec3 k=c.rgb*gain; k+=vec3(1.,.95,.92)*s*.2*c.a; float a=c.a*alpha; if(flip>.5) a*=smoothstep(.42,0.,vUv.y)*.55; gl_FragColor=vec4(k,a);} `;
export function photoMat(tex, flip = 0) {
  return new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, side: flip ? T.DoubleSide : T.FrontSide, uniforms: { map: { value: tex }, sweep: { value: -1 }, gain: { value: 1 }, alpha: { value: 1 }, flip: { value: flip } } });
}
export function makeProduct(tex, kind) {
  const g = new T.Group(), A = kind === 'set' ? 644 / 774 : 342 / 700, k = kind === 'set' ? 774 : 700;
  const front = new T.Mesh(new T.PlaneGeometry(A, 1), photoMat(tex)); front.renderOrder = 5; g.add(front);
  const X = (px) => (px - 34) / k - A / 2, Y = (py) => (778 - py) / k - 0.5, d = 0.17;
  const slab = (x1, y1, x2, y2, col, dep, r) => { const w = (x2 - x1) / k - 0.012, h = (y2 - y1) / k - 0.012; const m = new T.Mesh(rbox(w, h, dep, r), plastic(col, { roughness: 0.55, clearcoat: 0.2 })); m.position.set((X(x1) + X(x2)) / 2, (Y(y1) + Y(y2)) / 2, -dep / 2 - 0.004); m.castShadow = true; g.add(m); };
  slab(42, 293, 367, 770, 0xef9db0, d, 0.04);
  const cap = new T.Mesh(new T.CylinderGeometry(98 / k, 98 / k, 176 / k, 40), plastic(0xeca5c2)); cap.position.set(X(205.5), Y(186), -100 / k - 0.004); cap.castShadow = true; g.add(cap);
  if (kind === 'set') slab(330, 14, 670, 750, 0xf0b3c0, d * 1.1, 0.01);
  g.userData = { front, A, k }; return g;
}

export function buildStudio(tex) {
  const s = new T.Scene();
  const bg = canvasTex(1080, 1920, (c) => {
    const gr = c.createRadialGradient(540, 860, 60, 540, 900, 1250); gr.addColorStop(0, '#ffd3de'); gr.addColorStop(0.28, '#e98aa7'); gr.addColorStop(0.62, '#8d2d50'); gr.addColorStop(1, '#2c0818'); c.fillStyle = gr; c.fillRect(0, 0, 1080, 1920);
    for (let i = 0; i < 14; i++) { const x = i * 84; const g2 = c.createLinearGradient(x, 0, x + 84, 0); g2.addColorStop(0, 'rgba(255,220,230,0)'); g2.addColorStop(0.5, 'rgba(255,225,235,.13)'); g2.addColorStop(1, 'rgba(60,5,25,.12)'); c.fillStyle = g2; c.fillRect(x, 0, 84, 1920); }
  });
  s.background = bg;
  const key = new T.DirectionalLight(0xfff0e8, 3); key.position.set(-2, 4, 4); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -1.5, right: 1.5, top: 1.5, bottom: -1.5 }); key.shadow.radius = 6; key.shadow.bias = -0.001; s.add(key, new T.HemisphereLight(0xffd9e4, 0x5a1a35, 1.6));
  const gold = plastic(0xe9b95a, { metalness: 0.95, roughness: 0.18, envMapIntensity: 1.2 }), rose = plastic(0xe88fa8, { roughness: 0.45, clearcoat: 0.3, envMapIntensity: 0.3 });
  const cyl = (r, h, m, y) => { const c = new T.Mesh(new T.CylinderGeometry(r, r, h, 96), m); c.position.y = y; c.castShadow = c.receiveShadow = true; s.add(c); return c; };
  const pod = [cyl(0.78, 0.13, rose, -0.565), cyl(0.79, 0.022, gold, -0.53), cyl(1.05, 0.16, plastic(0xc46283, { roughness: 0.45, clearcoat: 0.3, envMapIntensity: 0.3 }), -0.71), cyl(1.06, 0.02, gold, -0.67)];
  const glow = canvasTex(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,225,190,.45)'); g.addColorStop(1, 'rgba(255,200,180,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
  const sparks = []; for (let i = 0; i < 70; i++) { const m = new T.Sprite(new T.SpriteMaterial({ map: glow, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false })); s.add(m); sparks.push(m); }
  const petalG = new T.SphereGeometry(1, 14, 10); petalG.scale(1, 0.12, 0.66); const petals = [];
  for (let i = 0; i < 26; i++) { const m = new T.Mesh(petalG, plastic([0xff9db8, 0xf77a9e, 0xffb9ca][i % 3], { roughness: 0.6, clearcoat: 0, envMapIntensity: 0.3 })); m.scale.setScalar(0.035 + rnd(i, 4) * 0.035); m.castShadow = true; s.add(m); petals.push(m); }
  const update = (t) => {
    sparks.forEach((m, i) => { const z = -1.6 + rnd(i, 1) * 2.4; m.position.set((rnd(i, 2) - 0.5) * 2.6, ((rnd(i, 3) + t * (0.03 + rnd(i, 5) * 0.05)) % 1) * 2.8 - 1.2, z); const tw = 0.5 + 0.5 * Math.sin(t * (2 + rnd(i, 6) * 4) + i); m.material.opacity = (z < -0.6 ? 0.35 : 0.8) * tw; m.scale.setScalar(z < -0.6 ? 0.16 + rnd(i, 7) * 0.2 : 0.022 + rnd(i, 7) * 0.03); });
    petals.forEach((m, i) => { const u = (rnd(i, 1) + t * (0.09 + rnd(i, 2) * 0.06)) % 1; m.position.set((rnd(i, 3) - 0.5) * 1.9 + Math.sin(t * 0.9 + i) * 0.12, 1.15 - u * 2.1, -0.8 + rnd(i, 6) * 1.1); if (Math.abs(m.position.x) < 0.36 && m.position.z > 0) m.position.z -= 0.95; m.rotation.set(t * (1 + rnd(i, 7)) + i, t * 0.8 + i * 2, Math.sin(t + i)); });
  };
  const mk = (kind) => { const p = makeProduct(tex[kind], kind); s.add(p); return p; };
  return { s, update, set: mk('set'), bottle: mk('bottle'), pod };
}

// ---------- PARTIKEL KAFE ----------
export function buildFx(scene) {
  const soft = canvasTex(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(0.5, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
  const star = canvasTex(128, 128, (c) => { c.translate(64, 64); c.fillStyle = '#fff'; c.shadowColor = '#ffd27a'; c.shadowBlur = 12; c.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 9 : 56, a = (i * Math.PI) / 4; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); });
  const heart = canvasTex(128, 128, (c) => { c.translate(64, 60); c.scale(1.05, 1.05); c.fillStyle = '#ff3d74'; c.beginPath(); c.moveTo(0, 48); c.bezierCurveTo(-78, -8, -46, -62, 0, -24); c.bezierCurveTo(46, -62, 78, -8, 0, 48); c.fill(); });
  const wave = canvasTex(128, 512, (c) => { c.lineCap = 'round'; for (const [col, w] of [['#2f6b1d', 40], ['#a6e34d', 22]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (let y = 30; y <= 482; y += 6) c.lineTo(64 + Math.sin(y / 38) * 30, y); c.stroke(); } });
  const pool = (n, map, o = {}) => Array.from({ length: n }, () => { const m = new T.Sprite(new T.SpriteMaterial({ map, transparent: true, depthWrite: false, ...o })); m.visible = false; scene.add(m); return m; });
  const P = { puff: pool(46, soft), mist: pool(60, soft), star: pool(26, star, { toneMapped: false }), heart: pool(16, heart, { toneMapped: false }), wave: pool(9, wave, { toneMapped: false }) };
  const conf = Array.from({ length: 90 }, (_, i) => { const m = new T.Mesh(rbox(0.16, 0.1, 0.03, 0.01), plastic([0xff4f7b, 0xffd23f, 0x4fc3f7, 0x7be07b, 0xffffff][i % 5])); m.visible = false; scene.add(m); return m; });
  const fly = new T.Group(); scene.add(fly);
  const ball = (r, col, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new T.Mesh(new T.SphereGeometry(r, 20, 16), plastic(col)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; fly.add(m); return m; };
  ball(0.17, 0x2d3140, 0, 0, 0, 1, 0.9, 1.25); ball(0.13, 0x2d3140, 0, 0.05, 0.24);
  const flyEye = (dead) => { const o = new T.Group(); fly.add(o); for (const s of [-1, 1]) { const t = canvasTex(64, 64, (c) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(32, 32, 30, 0, 7); c.fill(); if (dead) { c.strokeStyle = '#d22'; c.lineWidth = 10; c.beginPath(); c.moveTo(16, 16); c.lineTo(48, 48); c.moveTo(48, 16); c.lineTo(16, 48); c.stroke(); } else { c.fillStyle = '#d22'; c.beginPath(); c.arc(32, 36, 14, 0, 7); c.fill(); } }); const m = new T.Mesh(new T.PlaneGeometry(0.17, 0.17), new T.MeshBasicMaterial({ map: t, transparent: true })); m.position.set(s * 0.085, 0.1, 0.37); o.add(m); } return o; };
  const eyeA = flyEye(false), eyeX = flyEye(true);
  const wings = [-1, 1].map((s) => { const w = new T.Mesh(new T.SphereGeometry(0.2, 16, 10), new T.MeshPhysicalMaterial({ color: 0xdff3ff, transparent: true, opacity: 0.6, roughness: 0.1 })); w.scale.set(1, 0.08, 0.5); const p = new T.Group(); p.position.set(s * 0.08, 0.13, -0.05); w.position.x = s * 0.18; p.add(w); fly.add(p); return p; });
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const l = box(fly, 0.03, 0.16, 0.03, 0x1b1d26, s * 0.1, -0.18, -0.1 + i * 0.1, 0.01); l.rotation.z = s * 0.4; }
  const hide = () => { for (const k in P) P[k].forEach((m) => (m.visible = false)); conf.forEach((m) => (m.visible = false)); fly.visible = false; };
  return {
    hide, fly, setFly: (dead, t) => { fly.visible = true; eyeA.visible = !dead; eyeX.visible = dead; wings.forEach((w, i) => (w.rotation.z = (i ? 1 : -1) * (dead ? -0.2 : 0.3 + Math.sin(t * 95) * 0.6))); },
    stink(o, t, amt = 1, R = 1) {
      P.puff.forEach((m, i) => { if (i >= 46 * amt) return; const u = (rnd(i, 1) + t * (0.35 + rnd(i, 2) * 0.3)) % 1; m.visible = true; m.position.set(o.x + (rnd(i, 3) - 0.5) * 2.2 * R + Math.sin(t * 2 + i) * 0.15, o.y + u * 2.1 * R, o.z + (rnd(i, 4) - 0.5) * 1.3 * R); m.scale.setScalar((0.35 + u * 0.95) * R); m.material.color.setHSL(0.26 + rnd(i, 5) * 0.05, 0.75, 0.42); m.material.opacity = 0.42 * Math.sin(u * Math.PI); });
      P.wave.forEach((m, i) => { if (i >= 9 * amt) return; const u = (rnd(i, 7) + t * 0.55) % 1; m.visible = true; m.position.set(o.x + ((i % 5) - 2) * 0.55 * R, o.y + 0.4 + u * 1.5 * R, o.z + 0.55 * R); m.scale.set(0.3 * R, 1.05 * R, 1); m.material.opacity = Math.sin(u * Math.PI); });
    },
    mist(o, dir, tau) { P.mist.forEach((m, i) => { const b = rnd(i, 1) * 0.9, a = tau - b; if (a < 0 || a > 1.1) return; const s = 1 - Math.exp(-a * 3.2); m.visible = true; m.position.set(o.x + dir.x * s * (0.9 + rnd(i, 2)) + (rnd(i, 3) - 0.5) * s * 1.1, o.y + dir.y * s + (rnd(i, 4) - 0.35) * s * 1.1 + a * 0.12, o.z + dir.z * s + (rnd(i, 5) - 0.3) * s * 0.7); m.scale.setScalar(0.14 + s * 0.55); m.material.color.set(0xffdde8); m.material.opacity = 0.34 * (1 - a / 1.1); }); },
    stars(o, t, W, H, amt = 1, z = 0.8) { P.star.forEach((m, i) => { if (i >= 26 * amt) return; const c = t * (0.7 + rnd(i, 1) * 0.6) + rnd(i, 2) * 5, u = c % 1, k = Math.floor(c); m.visible = true; m.position.set(o.x + (rnd(i, k + 3) - 0.5) * W, o.y + (rnd(i, k + 4) - 0.5) * H + u * 0.3, o.z + z * (rnd(i, k + 5) * 1.6 - 0.6)); m.scale.setScalar(Math.sin(u * Math.PI) * (0.22 + rnd(i, 6) * 0.3)); m.material.rotation = u; m.material.opacity = 1; m.material.color.set(i % 3 ? 0xfff0c0 : 0xffb7cf); }); },
    hearts(o, t, W) { P.heart.forEach((m, i) => { const u = (rnd(i, 1) + t * 0.6) % 1; m.visible = true; m.position.set(o.x + (rnd(i, 2) - 0.5) * W + Math.sin(t * 3 + i) * 0.12, o.y + u * 2.6, o.z + (rnd(i, 3) - 0.7) * 1.2); m.scale.setScalar(0.42 * Math.sin(u * Math.PI)); m.material.opacity = 1; }); },
    confetti(o, tau) { conf.forEach((m, i) => { const vx = (rnd(i, 1) - 0.5) * 7, vy = 5 + rnd(i, 2) * 6, vz = (rnd(i, 3) - 0.5) * 5; m.visible = true; const y = o.y + vy * tau - 5.2 * tau * tau; m.position.set(o.x + vx * tau * 0.8, Math.max(0.05, y), o.z + vz * tau); m.rotation.set(tau * 7 + i, tau * 5 + i * 2, i); }); },
  };
}
