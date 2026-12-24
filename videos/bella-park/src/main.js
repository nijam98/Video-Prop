// Pengarah: semua shot, lakonan, kamera, sari kata. window.renderFrame(n) -> JPEG.
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ecah, bf, kawan, npc, FACE0 } from './characters.js';
import { buildCafe, buildStudio, buildFx, makeProduct, rnd, TABLE } from './set.js';

const W = 1080, H = 1920, D = window.DATA, FPS = D.timeline.fps;
const V = (x, y, z) => new T.Vector3(x, y, z);
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a, b, x) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const eo = (a, b, x) => 1 - Math.pow(1 - cl((x - a) / (b - a)), 3);
const back = (a, b, x) => { const u = cl((x - a) / (b - a)) - 1; return 1 + 2.7 * u * u * u + 1.7 * u * u; };
const mix = (a, b, u) => a + (b - a) * u;
const PI = Math.PI;

let R, S, cam, C = {}, cafe, studio, fx, npcs = [], hand, out, g, tex = {}, debris, sun, fill, small;

export async function init() {
  await Promise.all(['80px "Lilita One"', '700 60px "Playfair Display"', 'italic 600 60px "Playfair Display"', '600 40px Fredoka'].map((f) => document.fonts.load(f)));
  const load = (u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { const t = new T.Texture(i); t.colorSpace = T.NoColorSpace; t.anisotropy = 8; t.needsUpdate = true; ok(t); }; i.onerror = no; i.src = u; });
  tex.bottle = await load(D.bottle); tex.set = await load(D.set);
  R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.setSize(W, H);
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.02;
  const env = new T.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture;
  S = new T.Scene(); S.environment = env; S.environmentIntensity = 0.32; S.background = new T.Color(0x3b2438); S.fog = new T.Fog(0xffc9a8, 24, 70);
  sun = new T.DirectionalLight(0xfff0dc, 2.35); sun.position.set(-6, 13, 11); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, far: 50 }); S.add(sun);
  fill = new T.HemisphereLight(0xffeef2, 0xa8604a, 0.8); S.add(fill);
  const rim = new T.DirectionalLight(0xff8fb8, 1.5); rim.position.set(7, 8, -9); S.add(rim);
  const pk = new T.PointLight(0xff5a96, 60, 16); pk.position.set(0, 9, -8); S.add(pk);
  cafe = buildCafe(S);
  C.e = ecah(); C.b = bf(); C.k = kawan(); for (const k in C) S.add(C[k].root);
  cafe.seats.forEach(([x, z, s], i) => { const n = npc(i); n.home = [x, z, s]; S.add(n.root); npcs.push(n); });
  hand = makeProduct(tex.bottle, 'bottle'); S.add(hand);
  fx = buildFx(S); studio = buildStudio(tex); studio.s.environment = env; studio.s.environmentIntensity = 0.8;
  studio.head = new T.Group(); { const h = C.b.head.clone(true); h.position.set(0, -0.8, 0); studio.head.add(h); studio.head.scale.setScalar(0.19); studio.s.add(studio.head); studio.head.visible = false; }
  debris = new T.Group(); S.add(debris);
  cam = new T.PerspectiveCamera(35, W / H, 0.05, 200);
  out = document.createElement('canvas'); out.width = W; out.height = H; g = out.getContext('2d'); small = document.createElement('canvas'); small.width = 270; small.height = 480;
}

// ---- alat lakonan ----
const L = Object.fromEntries(D.timeline.lines.map((l) => [l.id, { ...l, env: D.env[l.id], dur: D.env[l.id].length / FPS }]));
const mouth = (who, t) => { let m = 0; for (const k in L) { const l = L[k]; if (l.who !== who) continue; const i = (t - l.start) * FPS; if (i >= 0 && i < l.env.length) m = Math.max(m, l.env[Math.floor(i)]); } return m; };
const arm = (a, x, z, e, ez = 0) => { a.sh.rotation.set(x, 0, z); a.el.rotation.set(e, 0, ez); };
const face = (c, o) => Object.assign(c.f, o);
function standBase(t) {
  for (const k of ['e', 'b', 'k']) { const c = C[k]; c.reset(); const p = { e: 0, b: 1.3, k: 2.6 }[k]; c.torso.rotation.z = Math.sin(t * 2 + p) * 0.012; c.torso.position.y = Math.sin(t * 3.4 + p) * 0.02; c.head.rotation.z = Math.sin(t * 1.5 + p) * 0.03; if (c.hairBack) c.hairBack.rotation.set(0.05 + Math.sin(t * 2.4) * 0.03, 0, 0); const b = (t + p) % 2.7; if (b < 0.12) c.f.eye = 0.05; }
  C.e.root.position.set(-1.45, 0, 0); C.e.root.rotation.y = 0.75; C.b.root.position.set(1.6, 0, 0.3); C.b.root.rotation.y = -0.75; C.k.root.position.set(20, 0, 0); C.k.root.visible = false;
  npcs.forEach((n, i) => { n.reset(); const [x, z, s] = n.home; n.root.position.set(x, 0, z); n.root.rotation.y = (s * PI) / 2 - s * 0.35; n.hips.position.y = 1.72; for (const l of [n.LL, n.RL]) { l.hp.rotation.x = -PI / 2; l.kn.rotation.x = PI / 2; } arm(n.L, -0.9, -0.05, -0.7); arm(n.R, -0.9, 0.05, -0.7); n.head.rotation.x = Math.sin(t * 2 + i) * 0.05; if ((t + i * 0.7) % 2.9 < 0.12) n.f.eye = 0.05; });
  hand.visible = false; debris.visible = false; fx.hide();
}
const speak = (t, jaw = 1) => { for (const [k, who] of [['e', 'ecah'], ['b', 'bf'], ['k', 'kawan']]) { const m = mouth(who, t); if (m > 0.05) { C[k].f.open = Math.max(C[k].f.open * 0.4, m * jaw); C[k].head.rotation.x += -m * 0.09; C[k].head.position.y += m * 0.02; } } };
const lookAtChar = (c, target, amt = 1) => { const p = c.root.position; const a = Math.atan2(target.x - p.x, target.z - p.z) - c.root.rotation.y; c.head.rotation.y = cl(Math.atan2(Math.sin(a), Math.cos(a)), -1, 1) * amt; };
const headPos = (c) => { c.root.updateMatrixWorld(true); return c.head.localToWorld(V(0, 0.82, 0)); };
const handPos = (a) => a.hand.localToWorld(V(0, -0.05, 0.2));
// kamera: sasaran, sudut keliling, tinggi, lebar kelihatan (unit), fov, anjakan menegak (pecahan tinggi skrin)
function shot(tg, yaw, pitch, w, fov = 34, oy = 0, shake = 0, t = 0, roll = 0) {
  cam.fov = fov; cam.updateProjectionMatrix(); const half = Math.tan((fov * PI) / 360), d = w / 2 / (half * (W / H)); const ht = (w * H) / W;
  const sw = 0.008 * w; const lk = V(tg.x + Math.sin(t * 1.1) * sw, tg.y - oy * ht + Math.sin(t * 1.7 + 1) * sw, tg.z);
  if (shake) { const n = Math.floor(t * FPS); lk.x += (rnd(n, 1) - 0.5) * shake; lk.y += (rnd(n, 2) - 0.5) * shake; }
  cam.position.set(lk.x + Math.sin(yaw) * Math.cos(pitch) * d, lk.y + Math.sin(pitch) * d, lk.z + Math.cos(yaw) * Math.cos(pitch) * d); cam.position.y = Math.max(0.25, cam.position.y); cam.up.set(Math.sin(roll), Math.cos(roll), 0); cam.lookAt(lk);
}
function holdBottle(a, tall, yaw, tilt = 0, up = 0.35, fwd = 0.5) {
  const p = handPos(a); hand.visible = true; hand.scale.setScalar(tall); hand.position.set(p.x + Math.sin(yaw) * fwd, p.y + tall * up, p.z + Math.cos(yaw) * fwd); hand.rotation.set(0, yaw, tilt, 'YXZ');
}
function kneel(c) { c.hips.position.y = 1.12; c.LL.hp.rotation.x = -PI / 2; c.LL.kn.rotation.x = PI / 2; c.RL.hp.rotation.x = 0.05; c.RL.kn.rotation.x = 1.5; }
const stare = (pt, ex) => npcs.forEach((n, i) => { lookAtChar(n, pt, 1); face(n, { eye: 1.2, pupil: 0.7, open: 0.25, wide: 0.5, smile: -0.2, ...ex }); });

// ---- terburai jadi blok ----
const T_BREAK = 35.35; let pieces = null;
function buildDebris() {
  standBase(T_BREAK); ashamed(T_BREAK, 1); S.updateMatrixWorld(true); const c = C.b; pieces = [];
  const add = (src, whole) => { const o = new T.Group(); const m = src.matrixWorld.clone(); const items = whole ? [src.clone(true)] : src.children.filter((x) => x.isMesh).map((x) => x.clone()); if (whole) { items[0].position.set(0, 0, 0); items[0].rotation.set(0, 0, 0); } items.forEach((x) => o.add(x)); const p = V(), q = new T.Quaternion(), s = V(); m.decompose(p, q, s); const bb = new T.Box3().setFromObject(o), ctr = bb.getCenter(V()); items.forEach((x) => x.position.sub(ctr)); p.add(ctr.clone().applyQuaternion(q)); o.position.copy(p); o.quaternion.copy(q); debris.add(o); const e = new T.Euler().setFromQuaternion(q, 'YXZ'); pieces.push({ o, p, e, head: src === c.head, r: Math.min(...bb.getSize(V()).toArray()) / 2 }); };
  add(c.head, true); add(c.torso); for (const a of [c.L, c.R]) { add(a.sh); add(a.el); add(a.hand); } for (const l of [c.LL, c.RL]) { add(l.hp); add(l.kn); add(l.ft, true); }
}
function breakApart(t) {
  const tau = t - T_BREAK; if (!pieces) buildDebris(); C.b.root.visible = tau < 0; debris.visible = tau >= 0; if (tau < 0) return;
  pieces.forEach((q, i) => {
    let x = q.p.x, y = q.p.y, z = q.p.z, vx = (rnd(i, 1) - 0.5) * 4.2, vy = 1.5 + rnd(i, 2) * 4.5, vz = 0.4 + (rnd(i, 3) - 0.3) * 2.8, rx = q.e.x, ry = q.e.y, rz = q.e.z, wx = (rnd(i, 4) - 0.5) * 9, wz = (rnd(i, 5) - 0.5) * 9; const fl = q.head ? 0.78 : Math.max(0.2, q.r);
    if (q.head) { vx = -0.7; vy = 6.5; vz = 1.9; wx = 0; wz = 7; }
    const dt = 1 / 120; for (let s = 0; s < tau - 1e-6; s += dt) { vy -= 24 * dt; x += vx * dt; y += vy * dt; z += vz * dt; rx += wx * dt; rz += wz * dt; if (y < fl) { y = fl; vy = Math.abs(vy) > 1 ? -vy * 0.42 : 0; vx *= 0.6; vz *= 0.6; wx *= 0.45; wz *= 0.45; } if (y <= fl + 0.01) { const sn = (a) => Math.round(a / (PI / 2)) * (PI / 2); const k = Math.min(1, dt * 14); rx += (sn(rx) - rx) * k; rz += ((q.head ? Math.round(rz / (2 * PI)) * 2 * PI + 0.16 : sn(rz)) - rz) * k; } }
    q.o.position.set(x, y, z); q.o.rotation.set(rx, q.head ? mix(q.e.y, -0.1, cl(tau * 2)) : ry, rz, 'YXZ'); q.last = [x, y, z];
  });
}
function ashamed(t, amt) { const b = C.b; b.root.position.set(1.4, 0, 0.6); b.root.rotation.y = -0.15; b.torso.rotation.x = 0.16 * amt; b.head.rotation.x = 0.12; b.root.scale.setScalar(1 - 0.06 * amt); arm(b.L, -0.75, 0.3, -1.5, 0.45); arm(b.R, -0.75, -0.3, -1.5, -0.45); b.LL.hp.rotation.z = 0.06; b.RL.hp.rotation.z = -0.06; face(b, { eye: 0.85, py: -0.35, px: Math.sin(t * 5) > 0 ? 0.5 : -0.5, brow: -1, browY: 0.2, smile: -0.7, wide: 0.6, blush: 1, sweat: sm(33.6, 34.4, t) }); }

// ---- SENARAI SHOT ----
const SH = [];
const add = (a, b, fn, o = {}) => SH.push({ a, b, fn, ...o });
const proposal = (t) => { const b = C.b; kneel(b); b.torso.rotation.x = 0.3; arm(b.L, -1.0, 0.1, -0.35); arm(b.R, -0.75, -0.1, -0.35); lookAtChar(b, C.e.root.position, 0.8); b.head.rotation.x = -0.45; face(b, { eye: 1.1, smile: 0.3 }); };

add(0, 0.98, (t) => { // 1A ECU terkejut
  proposal(t); const e = C.e; face(e, { eye: 1.28, pupil: mix(0.6, 1.05, sm(0, 0.5, t)), hearts: t > 0.42 ? 1 : 0, open: 0.75, wide: 0.85, smile: 0.5, blush: 0.9, browY: 1, brow: -0.4 }); e.head.rotation.z = Math.sin(t * 34) * 0.03;
  arm(e.L, -2.1, 0.35, -1.75, 0.2); arm(e.R, -2.1, -0.35, -1.75, -0.2); fx.hearts(V(-1.4, 4.2, 1), t + 3, 3.4); speak(t); shot(headPos(e), 0.62, -0.04, mix(3.5, 2.75, eo(0, 0.35, t)) - t * 0.12, 36, 0.06, 0.09 * (1 - sm(0, 0.4, t)), t, 0.05);
});
add(0.98, 2.85, (t) => { // 1B lompat gembira
  proposal(t); const e = C.e, j = Math.abs(Math.sin((t - 0.98) * 7.2)) * 0.55; e.root.position.y = j; arm(e.L, -2.9, -0.35 + Math.sin(t * 18) * 0.12, -0.2); arm(e.R, -2.9, 0.35 - Math.sin(t * 18) * 0.12, -0.2); e.hairBack.rotation.x = 0.5 - j * 0.6; lookAtChar(e, C.b.root.position, 0.4);
  face(e, { closed: t < 1.9 ? 1 : 0, eye: 1.15, open: 0.6, smile: 1, blush: 0.9, browY: 0.8, wide: 1.1 }); fx.confetti(V(-0.4, 4, 0), t - 0.98); fx.hearts(V(-1.4, 4.4, 0.6), t, 4); speak(t); shot(V(0.1, 3.1, 0), mix(-0.16, 0.12, sm(0.98, 2.85, t)), -0.03, mix(6.5, 6.1, sm(0.98, 2.85, t)), 34, -0.05, 0, t);
});
add(2.85, 4.15, (t) => { // 1C BF keliru
  proposal(t); const b = C.b; b.root.rotation.y = -0.45; b.head.rotation.y = -0.1; b.head.rotation.x = -0.32; b.head.rotation.z = 0.14 * sm(2.9, 3.2, t); face(b, { eye: 1.25, pupil: 0.62, browAsym: 1, browY: 0.5, smile: -0.25, wide: 0.7 }); C.e.root.visible = false; speak(t); shot(headPos(b), -0.35, 0.02, mix(3.0, 2.8, eo(2.85, 3.05, t)), 34, 0.05, 0.12 * (1 - sm(2.85, 3.05, t)), t);
});
add(4.15, 5.4, (t) => { // 1D insert tali kasut
  proposal(t); const b = C.b; b.root.rotation.y = -0.35; b.torso.rotation.x = 0.62; const k = Math.sin(t * 13) * 0.1; arm(b.L, -0.62, 0.16 + k, -0.3); arm(b.R, -0.66, -0.55 - k, -0.3); b.head.rotation.x = 0.1; b.root.updateMatrixWorld(true); const f = b.LL.ft.localToWorld(V(0, 0.2, 0.4)); fx.stink(V(f.x, f.y, f.z), t, 0.16, 0.45); C.e.root.visible = false; shot(V(f.x + 0.1, f.y + 0.3, f.z), -0.95, 0.2, mix(3.3, 2.7, sm(4.15, 5.4, t)), 34, -0.02, 0, t);
});
add(5.4, 6.02, (t) => { // 2A satu kafe senyap
  proposal(t); const e = C.e; arm(e.L, -2.9, -0.35, -0.2); arm(e.R, -2.9, 0.35, -0.2); face(e, { eye: 1.2, pupil: 0.45, smile: 0.7, open: 0.25, wide: 0.8 }); e.root.rotation.y = 0.35; stare(e.root.position); shot(V(0, 4.0, -1), 0, 0.02, mix(9.6, 9.0, sm(5.4, 6.02, t)), 44, 0.0, 0, t);
});
add(6.02, 8.1, (t) => { // 2B malu
  const e = C.e; e.root.rotation.y = 0.2; const d = sm(6.02, 6.7, t); arm(e.L, mix(-2.9, -0.15, d), -0.12, -0.2); arm(e.R, mix(-2.9, -2.35, d), mix(0.35, -0.1, d), mix(-0.2, -1.9, d), Math.sin(t * 9) * 0.12); stare(e.root.position, { closed: 0 }); C.b.root.visible = false;
  face(e, { eye: 0.95, px: Math.sin(t * 3.2) > 0 ? 0.8 : -0.8, pupil: 0.72, smile: 0.75, wide: 0.95, teeth: 1, blush: 1, sweat: sm(6.3, 7.4, t), brow: -0.7 }); e.head.rotation.y = Math.sin(t * 3.2) * 0.14; speak(t, 0.8); shot(headPos(e), 0.1, 0.02, mix(4.5, 4.0, sm(6.02, 8.1, t)), 34, 0.11, 0, t);
});
add(8.1, 10.32, (t) => { // 2C hidu
  const b = C.b, e = C.e, l = sm(8.2, 8.7, t); b.root.position.set(1.35, 0, 0.1); b.torso.rotation.x = 0.22 * l; b.head.position.z = 0.1 * l; b.head.rotation.x = 0.05 + Math.max(0, Math.sin(t * 16)) * 0.07 * (t < 8.9 || t > 9.9 ? 1 : 0); arm(b.L, -1.5, 0.35, -1.7, 0.3); face(b, { eye: 0.7, px: -0.5, browAsym: 0.8, brow: 0.3, smile: -0.5, wide: 0.55 }); lookAtChar(b, e.root.position, 0.5);
  face(e, { eye: 1.15, pupil: 0.8, px: 0.7, smile: 0.2, wide: 0.6, browY: 0.5 }); lookAtChar(e, b.root.position, 0.4); speak(t, 0.7); shot(V(0, 4.55, 0), mix(-0.2, 0.05, sm(8.1, 10.3, t)), 0.02, mix(5.5, 5.0, sm(8.1, 10.3, t)), 34, 0.09, 0, t);
});
add(10.32, 11.98, (t) => { // 2D panik + hidu ketiak
  const e = C.e, s = sm(11.35, 11.6, t); e.root.rotation.y = 0.12; C.b.root.visible = false; arm(e.R, mix(-0.3, -2.7, s), mix(0.1, 0.65, s), mix(-0.6, -0.5, s)); arm(e.L, mix(-1.6, -0.2, s), 0.1, mix(-1.9, -0.3, s)); e.head.rotation.y = 0.6 * s; e.head.rotation.z = -0.28 * s; e.head.rotation.x = 0.2 * s;
  face(e, { eye: mix(1.35, 0.8, s), pupil: 0.5, px: s * 0.8, py: s * 0.5, browY: 0.9, brow: -0.9, smile: -0.7, wide: 0.75, sweat: 1, green: s * 0.7 }); speak(t); const z = eo(10.32, 10.55, t); shot(headPos(e), 0.08, 0.0, mix(4.6, 2.75, z) + s * 1.0, 34, 0.05, 0.08 * (t < 11.3 ? 1 : 0), t, 0.07 * (1 - s));
});
add(11.98, 14.5, (t) => { // 3A Mira masuk (tracking)
  const k = C.k, u = eo(11.98, 13.0, t); k.root.visible = true; k.root.position.set(mix(8, 2.7, u), 0, 1.2); k.root.rotation.y = mix(-1.2, -0.25, sm(12.6, 13.1, t)); const w = (1 - sm(12.7, 13.05, t)); const st = Math.sin(t * 15) * 0.7 * w; k.LL.hp.rotation.x = st; k.RL.hp.rotation.x = -st; k.LL.kn.rotation.x = Math.max(0, -st); k.RL.kn.rotation.x = Math.max(0, st); k.root.position.y = Math.abs(Math.sin(t * 15)) * 0.12 * w;
  arm(k.L, -1.95, 0.55, -1.85, 0.25); arm(k.R, -1.1 + Math.sin(t * 9) * 0.35 * mouth('kawan', t), 0.6, -0.8); face(k, { eye: 0.72, brow: 0.7, browAsym: 0.9, smile: -0.6, wide: 0.8, green: 0.22, py: 0.1 }); C.b.root.visible = C.e.root.visible = false; speak(t, 0.9); shot(headPos(k).add(V(0, -0.15, 0)), mix(-0.6, -0.12, sm(12, 14, t)), 0.02, mix(4.9, 3.9, sm(12, 14.3, t)), 34, 0.08, 0, t);
});
add(14.5, 16.16, (t) => { // 3B marah dramatik
  const e = C.e; C.b.root.visible = false; e.root.rotation.y = 0.35; arm(e.R, -1.45, -0.55, -1.75, -0.5); arm(e.L, -0.2, -0.5, -1.1); e.hairBack.rotation.set(0.55 + Math.sin(t * 9) * 0.12, 0, 0.2); face(e, { eye: 1.0, brow: 1, browY: -0.35, smile: -0.8, wide: 0.95, anger: sm(14.6, 14.9, t), tear: sm(15.3, 16, t) * 0.75, pupil: 0.85 }); speak(t); shot(headPos(e), mix(0.65, 0.3, sm(14.5, 16.1, t)), -0.2, mix(3.5, 2.85, sm(14.5, 16.1, t)), 40, 0.05, 0.03, t, -0.06);
}, { dark: 0.55 });
add(16.16, 17.72, (t) => { // 3C BF selamba
  const b = C.b, s = sm(17.05, 17.35, t); C.e.root.visible = false; b.root.rotation.y = -0.1; arm(b.L, -1.0, -0.3, -1.5); arm(b.R, mix(-1.0, -1.35, s), mix(0.3, 0.75, s), mix(-1.5, -0.25, s)); face(b, { eye: 0.95, pupil: 0.75, px: 0.7 * s, py: 0.5 * s, brow: -0.6, browY: 0.4, smile: -0.35, wide: 0.6, sweat: 0.9 }); b.head.rotation.y = 0.28 * s; speak(t, 0.8); shot(headPos(b), -0.05, 0.01, mix(3.9, 3.6, sm(16.1, 17.7, t)), 34, 0.09, 0, t);
});
add(17.72, 19.42, (t) => { // 3D lalat pengsan
  for (const k in C) C[k].root.visible = false; const c = V(TABLE.x, TABLE.y, TABLE.z + 0.75); const u = cl((t - 17.72) / 0.95), land = t > 18.67; const f = fx.fly; fx.setFly(t > 18.35, t);
  if (!land) { const fall = sm(0.55, 1, u); f.position.set(c.x + Math.sin(t * 13) * 0.35 * (1 - fall), c.y + 1.75 - 1.6 * fall * fall + Math.sin(t * 21) * 0.12 * (1 - fall), c.z + Math.cos(t * 11) * 0.15); f.rotation.set(fall * 2.4, Math.sin(t * 6) * 0.5, fall * 0.6); }
  else { const q = t - 18.67, b = Math.abs(Math.sin(q * 11)) * Math.exp(-q * 7) * 0.3; f.position.set(c.x, c.y + 0.17 + b, c.z); f.rotation.set(-1.25, 0, PI + 0.0); f.rotation.set(-0.95, 0, 0.12 + Math.sin(q * 26) * 0.12 * Math.exp(-q * 2.4)); fx.stars(V(c.x, c.y + 0.65, c.z), t, 1.0, 0.5, 0.35, 0.2); }
  f.scale.setScalar(1.55); npcs.forEach((n, i) => face(n, { eye: 1.2, pupil: 0.6 })); shot(V(c.x, c.y + mix(0.95, 0.5, sm(18.2, 18.7, t)), c.z), 0.1, 0.24, mix(2.9, 2.0, sm(18.2, 18.7, t)), 34, 0, land ? 0.07 * Math.exp(-(t - 18.67) * 9) : 0, t);
});
add(19.42, 20.86, (t) => { // 4A Mira berbisik
  const k = C.k; k.root.visible = true; C.b.root.visible = C.e.root.visible = false; k.root.position.set(1.2, 0, 0.8); k.root.rotation.y = -0.15; arm(k.R, -1.75, -0.7, -1.6, -0.45); arm(k.L, mix(-0.5, -0.95, sm(20, 20.8, t)), -0.35, -0.9); face(k, { eye: 0.78, px: Math.sin(t * 4) * 0.5, browAsym: 1, smile: 0.95, wide: 0.75, brow: 0.35 }); k.torso.rotation.x = 0.1; speak(t, 0.65); shot(headPos(k), mix(0.25, 0.02, sm(19.4, 20.8, t)), -0.02, mix(3.6, 2.9, sm(19.4, 20.8, t)), 34, 0.06, 0, t);
}, { dark: 0.4 });
// 4B produk — babak studio
const prod = (t) => { studio.update(t); studio.pod.forEach((p) => (p.visible = true)); studio.bottle.visible = studio.set.visible = studio.head.visible = false; };
const sweep = (p, v, gain = 1) => { const u = p.userData.front.material.uniforms; u.sweep.value = v; u.gain.value = gain; };
add(20.86, 22.55, (t) => { prod(t); const p = studio.bottle; p.visible = true; p.position.set(0, 0, 0); p.scale.setScalar(1); const u = sm(20.86, 22.5, t); p.rotation.y = mix(-0.3, 0.12, u); sweep(p, mix(-0.1, 1.3, sm(20.95, 22.3, t)), mix(0.55, 1, sm(20.86, 21.3, t))); shot(V(mix(0.09, 0, u), mix(-0.2, 0.2, u), 0), mix(-0.05, 0.03, u), mix(0.02, 0.05, u), mix(0.4, 0.6, u), 30, 0, 0, 0); }, { studio: 1 });
add(22.55, 25.45, (t) => { prod(t); const p = studio.set; p.visible = true; const u = (t - 22.55) / 2.9; p.scale.setScalar(1.08 * mix(0.92, 1, back(22.55, 22.95, t))); p.position.set(0, 0.04 + 0.0, 0); p.rotation.y = mix(0.3, -0.2, sm(22.55, 25.45, t)); sweep(p, mix(-0.3, 1.5, sm(23.2, 24.8, t))); shot(V(0, 0.02, 0), mix(-0.1, 0.1, u), 0.07, mix(1.42, 1.24, sm(22.5, 25.4, t)), 30, 0.055, 0, 0); }, { studio: 1, title: 1 });
add(25.45, 27.86, (t) => { // 4C sembur slow-mo
  const e = C.e; C.b.root.visible = false; e.root.rotation.y = 0.15; arm(e.R, -1.62, 0.5, -1.5, 0.12); arm(e.L, -2.5, -0.55, -0.6); const w = Math.sin(t * 2.6); e.hairBack.rotation.set(0.5 + w * 0.14, 0, 0.16 + w * 0.1); e.head.rotation.z = -0.1 + w * 0.05; e.head.rotation.x = -0.08; face(e, { closed: t < 26.5 ? 1 : 0, eye: 1.1, pupil: 1.12, smile: 1, open: 0.12, blush: 0.9, browY: 0.5 }); speak(t); e.root.updateMatrixWorld(true); holdBottle(e.R, 1.75, 0.1, 0.12, 0.3, 0.55); sweep(hand, mix(-0.3, 1.4, sm(26, 27.4, t)));
  const o = hand.position.clone().add(V(-0.12, 0.72, 0.15)); fx.mist(o, V(-1.5, 0.35, 0.1), (t - 25.5) * 0.85); fx.stars(V(-1.3, 4.5, 0.4), t, 4.2, 4.6, 0.9, 1.0); shot(V(-1.15, 4.35, 0.2), mix(-0.12, 0.14, sm(25.4, 27.8, t)), 0.0, mix(4.9, 4.5, sm(25.4, 27.8, t)), 34, 0.07, 0, t);
}, { glow: 0.12 });
add(27.86, 30.3, (t) => { // 5A masih bau
  const b = C.b; C.e.root.visible = false; b.root.rotation.y = -0.1; b.head.rotation.y = Math.sin((t - 27.9) * 3.1) * 0.38; b.head.rotation.x = Math.max(0, Math.sin(t * 17)) * 0.08 * (t < 28.5 ? 1 : 0.2); arm(b.L, -0.2, -0.1, -0.4); arm(b.R, -2.2, -0.35, -2.0, -0.1 + Math.sin(t * 12) * 0.08); face(b, { eye: 0.9, px: Math.sin((t - 27.9) * 3.1) * 0.8, browAsym: 1, browY: 0.3, smile: -0.5, wide: 0.6, pupil: 0.8 }); npcs.forEach((n, i) => { arm(n.L, -1.9, 0.5, -1.7); face(n, { eye: 0.6, brow: -0.8, smile: -1, wide: 0.6, green: 0.9 }); }); speak(t, 0.8); shot(headPos(b), 0.05, 0.01, mix(4.2, 3.5, sm(27.8, 30.2, t)), 34, 0.09, 0, t);
});
const T_TU = 31.95;
add(30.3, T_TU, (t) => { // 5B Mira bisik, mata melirik ke bawah
  const k = C.k, e = C.e; C.b.root.visible = false; k.root.visible = true; k.root.position.set(1.0, 0, 0.5); k.root.rotation.y = -0.45; e.root.position.set(-1.35, 0, 0.2); e.root.rotation.y = 0.4; arm(k.L, -2.0, -0.35, -1.7, 0.5); arm(k.R, -0.2, 0.1, -0.5); k.torso.rotation.z = 0.1; const d = sm(31.0, 31.5, t); face(k, { eye: 0.95, pupil: 0.8, px: mix(-0.8, 0.9, d), py: mix(0, 0.9, d), smile: 0.1, wide: 0.6, browY: 0.5 }); face(e, { eye: 1.25, pupil: 0.65, px: mix(0.9, 0.9, d), py: d * 0.9, smile: -0.2, wide: 0.5, browY: 0.8 }); speak(t, 0.55); shot(V(-0.15, 4.75, 0.3), 0.0, 0.0, mix(5.0, 4.2, sm(30.3, 31.9, t)), 34, 0.07, 0, t);
}, { dark: 0.6 });
add(T_TU, 33.6, (t) => { // 5C kasut!
  const b = C.b, u = eo(T_TU, T_TU + 0.4, t); b.root.position.set(0.4, 0, 0.6); b.root.rotation.y = 0; b.LL.ft.rotation.x = b.RL.ft.rotation.x = 0; C.e.root.visible = false; b.LL.hp.rotation.z = -0.1; b.RL.hp.rotation.z = 0.1; face(b, { eye: 1.3, pupil: 0.5, py: 0.9, open: 0.4, smile: -0.8, wide: 0.6 }); fx.stink(V(0.4, 0.45, 1.0), t, 1, 1.05); fx.setFly(false, t); fx.fly.position.set(0.4 + Math.sin(t * 5) * 1.2, 1.5 + Math.sin(t * 9) * 0.3, 1.9 + Math.cos(t * 5) * 0.4); fx.fly.rotation.set(0, Math.sin(t * 5), 0); fx.fly.scale.setScalar(1.2); shot(V(0.4, mix(4.6, 0.55, u), 1), mix(0, 0.12, u), mix(0, 0.2, u), mix(4, 3.3, u) - 0.25 * sm(32.4, 33.6, t), 36, 0, 0.16 * Math.exp(-Math.max(0, t - T_TU - 0.3) * 4), t);
}, { green: 0.35 });
add(33.6, 35.3, (t) => { // 5D malu
  ashamed(t, sm(33.6, 34.8, t)); C.e.root.visible = false; npcs.forEach((n) => { arm(n.L, -1.9, 0.5, -1.7); face(n, { closed: 2, smile: -1, wide: 0.7, green: 1 }); }); fx.stink(V(1.4, 0.4, 1.0), t, 0.8, 1.3); speak(t, 0.45); shot(headPos(C.b), 0.03, 0.12, mix(3.9, 3.3, sm(33.6, 35.2, t)), 34, 0.1, 0, t);
});
add(35.3, 36.3, (t) => { // 5E terburai
  ashamed(t, 1); const e = C.e, k = C.k; e.root.position.set(-1.9, 0, -0.2); k.root.visible = true; k.root.position.set(-3.1, 0, -2.2); k.root.rotation.y = 0.8; for (const c of [e, k]) { face(c, { eye: 1.35, pupil: 0.55, open: 0.6, wide: 0.7, smile: -0.2, browY: 1 }); arm(c.L, -2.4, 0.2, -1.5); arm(c.R, -2.4, -0.2, -1.5); } breakApart(t); face(C.b, { eye: 1.2, pupil: 0.5, open: 0.3, smile: -0.6, wide: 0.6 });
  npcs.forEach((n, i) => { const f = sm(35.35 + i * 0.07, 35.75 + i * 0.07, t); n.torso.rotation.x = 1.2 * f; n.head.rotation.x = 0.3 * f; face(n, { closed: 2, green: 1, smile: -1 }); arm(n.L, -0.9 + f, -0.3, 0); arm(n.R, -0.9 + f, 0.3, 0); }); shot(V(-0.2, 2.9, 0), 0.06, 0.05, mix(7.6, 7.2, sm(35.3, 36.3, t)), 38, 0.02, 0.22 * Math.exp(-Math.max(0, t - T_BREAK) * 6), t);
});
add(36.3, 38.35, (t) => { // 5F gelak
  const e = C.e, k = C.k; breakApart(Math.max(t, 37)); const h = pieces[0].last; const l = Math.sin(t * 21); e.root.position.set(-1.2, 0, -0.7); e.root.rotation.y = 0.35; k.root.visible = true; k.root.position.set(1.55, 0, -1.3); k.root.rotation.y = -0.35; for (const c of [e, k]) { c.torso.rotation.x = 0.1 + l * 0.04; c.head.rotation.x = -0.12 + l * 0.06; face(c, { closed: 2, open: 0.55 + l * 0.12, smile: 1, wide: 1.1, blush: 0.6, tear: 0.12 }); }
  arm(e.L, -0.9, 0.55, -1.7, 0.4); arm(e.R, -1.65, 0.05, -0.15); arm(k.L, -0.8, 0.5, -1.6, 0.4); arm(k.R, -0.8, -0.5, -1.6, -0.4); face(C.b, { eye: 0.9, px: -0.5, py: -0.7, brow: -1, smile: -0.8, wide: 0.7, tear: 0.8 }); speak(t); shot(V(0.05, 3.1, 0), mix(-0.05, 0.08, sm(36.3, 38.3, t)), 0.1, mix(6.6, 6.1, sm(36.3, 38.3, t)), 38, 0.0, 0, t);
});
add(38.35, 41.12, (t) => { // 6A CTA Ecah
  const e = C.e, k = C.k, u = back(39.6, 40.05, t), bob = Math.abs(Math.sin(t * 7.3)) * 0.1; C.b.root.visible = false; e.root.position.set(-0.75, bob, 0.6); e.root.rotation.y = 0.1; k.root.visible = true; k.root.position.set(2.1, Math.abs(Math.sin(t * 7.3 + 1)) * 0.2, -2.4); k.root.rotation.y = -0.2; arm(k.L, -2.8, -0.3 + Math.sin(t * 14) * 0.2, -0.2); arm(k.R, -2.8, 0.3 + Math.sin(t * 14) * 0.2, -0.2); face(k, { closed: 1, open: 0.4, smile: 1 });
  arm(e.L, mix(-1.7, -0.5, u), -0.1 - 0.5 * u, mix(-0.6, -1.7, u)); arm(e.R, mix(-1.0, -1.55, u), 0.16, mix(-1.6, -0.35, u)); face(e, { eye: 1.05, pupil: 1.05, browAsym: 0.7, browY: 0.4, smile: 1, wide: 1.05, blush: 0.6, brow: 0.2 }); e.head.rotation.z = Math.sin(t * 7.3) * 0.06; speak(t); e.root.updateMatrixWorld(true); holdBottle(e.R, mix(1.5, 2.15, u), 0.05, -0.1, 0.32, 0.5); sweep(hand, mix(-0.3, 1.4, sm(40, 40.9, t))); if (u > 0.3) fx.stars(V(hand.position.x, hand.position.y, hand.position.z + 0.3), t, 2.4, 2.8, 0.6, 0.3); shot(V(-0.2, 4.0, 0.7), 0.05, -0.03, mix(4.9, 4.6, sm(38.3, 41, t)), 40, 0.04, 0, t);
}, { glow: 0.05 });
add(41.12, 45.01, (t) => { prod(t); const p = studio.bottle; p.visible = true; p.scale.setScalar(1); p.position.set(0, 0, 0); p.rotation.y = Math.sin((t - 41.12) * 1.1 - 0.5) * 0.16; sweep(p, mix(-0.4, 1.6, ((t - 41.3) % 1.9) / 1.3)); const z = eo(41.12, 41.55, t); shot(V(0, 0.0, 0), 0, 0.03, mix(1.3, 0.79, z) - 0.02 * sm(41.5, 45, t), 30, -0.02, 0, 0); const q = back(43.8, 44.1, t), H0 = studio.head; H0.visible = t > 43.8; if (H0.visible) { H0.position.set(mix(0.75, 0.345, q), 0.02, -0.3); H0.rotation.set(0, -0.35, 0.35 + Math.sin(t * 9) * 0.06); face(C.b, { ...FACE0, eye: 1.15, pupil: 0.7, px: Math.sin(t * 9) * 0.7, brow: -0.8, browY: 0.5, smile: -0.4, wide: 0.6, open: mouth('bf', t) * 0.8 }); C.b.paint(); } }, { studio: 1, cta: 1 });

// ---- GRAFIK 2D ----
const COL = { ecah: '#ff7fb0', bf: '#6cc4ff', kawan: '#c9a2ff' };
const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
function txt(s, x, y, font, fill, stroke, lw) { g.font = font; g.lineJoin = 'round'; if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.strokeText(s, x, y); } g.fillStyle = fill; g.fillText(s, x, y); }
function subtitle(t, yy, F) {
  for (const k in L) {
    const l = L[k]; const next = Math.min(...Object.values(L).map((q) => q.start).filter((x) => x > l.start)); if (t < l.start || t >= Math.min(next, l.start + l.dur + (next < 99 ? 0.12 : 0.5))) continue;
    const ws = l.text.split(' '), tot = ws.reduce((a, w) => a + w.length + 1.6, 0); let acc = 0; const T0 = ws.map((w) => { const s = acc / tot; acc += w.length + 1.6; return s; }); const u = (t - l.start) / l.dur; let act = 0; (D.words?.[k]?.map((s) => s / l.dur) ?? T0).forEach((s, i) => { if (u >= s) act = i; });
    const max = F < 70 ? 900 : 860, lh = F * 1.18; g.font = `${F}px "Lilita One"`; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; const sp = F * 0.32; const ms = ws.map((w, i) => [w, g.measureText(w).width, i]); const wd = (r) => r.reduce((q, m) => q + m[1] + sp, -sp);
    let rows = [ms]; for (let n = 1; Math.max(...rows.map(wd)) > max && n < 3; n++) { let best = 1e9; const c = ms.length; for (let i = 1; i < c; i++) for (let j = n === 1 ? c : i + 1; j <= (n === 1 ? c : c - 1); j++) { const p = [ms.slice(0, i), ms.slice(i, j), ms.slice(j)].filter((r) => r.length); const m = Math.max(...p.map(wd)); if (m < best) { best = m; rows = p; } } }
    const pop = back(l.start - 0.03, l.start + 0.16, t); g.save(); g.translate(540, yy); g.scale(0.8 + 0.2 * pop, 0.8 + 0.2 * pop);
    rows.forEach((r, j) => { const tw = r.reduce((a, q) => a + q[1] + sp, -sp); let x = -tw / 2; const y = j * lh; for (const [w, m, i] of r) { const on = i === act; g.save(); g.translate(x + m / 2, y - F / 3); if (on) g.scale(1.07, 1.07); g.textAlign = 'center'; txt(w, 0, F / 3, `${F}px "Lilita One"`, on ? '#ffe14a' : '#fff', '#1d0a18', F * 0.26); g.restore(); x += m + sp; } });
    if (F > 70) { const nm = { ecah: 'ECAH', bf: 'BOYFRIEND', kawan: 'MIRA' }[l.who]; g.font = '34px "Lilita One"'; g.textAlign = 'center'; const nw = g.measureText(nm).width + 44; g.fillStyle = COL[l.who]; rr(-nw / 2, -136, nw, 50, 25); g.fill(); txt(nm, 0, -99, '34px "Lilita One"', '#24101f'); } g.restore();
  }
}
function label(s, x, y, size, a, rot, col = '#ffe14a') { if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(a, a); g.textAlign = 'center'; g.textBaseline = 'middle'; txt(s, 0, 0, `${size}px "Lilita One"`, col, '#1d0a18', size * 0.24); g.restore(); }
function overlay(t, s) {
  const grad = (stops, r0 = 420, r1 = 1180) => { const q = g.createRadialGradient(540, 860, r0, 540, 900, r1); stops.forEach(([o, c]) => q.addColorStop(o, c)); g.fillStyle = q; g.fillRect(0, 0, W, H); };
  if (s.dark) grad([[0, 'rgba(20,5,25,0)'], [1, `rgba(20,5,25,${s.dark + 0.3})`]], 330);
  else if (!s.studio) grad([[0, 'rgba(40,10,30,0)'], [1, 'rgba(40,10,30,.38)']], 620);
  if (s.green) grad([[0, 'rgba(90,160,30,0)'], [1, `rgba(70,140,20,${s.green + 0.2})`]], 330);
  if (t < 2.85) { const a = back(0.02, 0.22, t); g.save(); g.translate(540, 300); g.scale(a, a); g.rotate(-0.025); g.textAlign = 'center'; g.fillStyle = '#fff'; rr(-430, -92, 860, 176, 34); g.fill(); g.fillStyle = '#ff3f7a'; rr(-430, 0, 860, 84, 34); g.fill(); g.fillRect(-430, 0, 860, 40); txt('BILA DIA MELUTUT...', 0, -24, '66px "Lilita One"', '#24101f'); txt('AKU TERUS JAWAB "YA!"', 0, 64, '62px "Lilita One"', '#fff'); g.restore(); }
  if (t >= 2.85 && t < 4.15) label('EH?!', 800, 380, 170, back(2.88, 3.08, t), 0.16);
  if (t >= 4.3 && t < 5.4) label('IKAT TALI KASUT JE', 540, 330, 92, back(4.3, 4.5, t), -0.04);
  if (t >= 5.4 && t < 6.02) label('*senyap*', 540, 1290, 110, back(5.42, 5.6, t), -0.04, '#fff');
  if (t >= 18.67 && t < 19.42) label('TUNG!', 770, 560, 150, back(18.67, 18.82, t), 0.14);
  if (t >= T_TU + 0.3 && t < 33.6) label('KASUT DIA!!!', 540, 380, 160, back(T_TU + 0.3, T_TU + 0.5, t), -0.05, '#c8ff4d');
  if (t >= T_BREAK && t < 36.3) label('MALU TAHAP TERBURAI', 540, 330, 88, back(35.4, 35.6, t), -0.03);
  if (s.title) {
    const a = sm(22.6, 23.0, t); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; const gd = g.createLinearGradient(0, 210, 0, 330); gd.addColorStop(0, '#fff3dc'); gd.addColorStop(0.5, '#f1c27d'); gd.addColorStop(1, '#fff0d2'); g.shadowColor = 'rgba(50,5,25,.7)'; g.shadowBlur = 26; g.letterSpacing = '6px'; txt('BELLA PARK', 543, 318, '700 122px "Playfair Display"', gd); g.letterSpacing = '24px'; txt('PERFUME', 552, 384, '600 44px Fredoka', '#ffe9ef'); g.letterSpacing = '0px'; g.shadowBlur = 0; g.globalAlpha = 1;
  }
  if (s.cta) {
    const a = back(41.35, 41.6, t); g.save(); g.translate(540, 236); g.scale(a, a); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; const gd = g.createLinearGradient(0, -70, 0, 40); gd.addColorStop(0, '#fff3dc'); gd.addColorStop(0.5, '#f1c27d'); gd.addColorStop(1, '#fff0d2'); g.shadowColor = 'rgba(50,5,25,.75)'; g.shadowBlur = 24; g.letterSpacing = '5px'; txt('BELLA PARK', 3, 20, '700 112px "Playfair Display"', gd); g.restore();
    const b = back(42.0, 42.25, t); if (b > 0) { g.save(); g.translate(262, 1130); g.rotate(-0.12); g.scale(b, b); g.shadowColor = 'rgba(40,0,20,.5)'; g.shadowBlur = 24; g.fillStyle = '#ffe14a'; rr(-172, -104, 344, 208, 40); g.fill(); g.shadowBlur = 0; g.textAlign = 'center'; txt('14.8K+', 0, 4, '104px "Lilita One"', '#d81e5b'); txt('TERJUAL', 0, 48, '44px "Lilita One"', '#24101f'); txt('dalam 30 hari', 0, 84, '600 32px Fredoka', '#24101f'); g.restore(); }
    const c = back(42.4, 42.65, t); if (c > 0) { const p = 1 + Math.sin(t * 9) * 0.025; g.save(); g.translate(540, 1392); g.scale(c * p, c * p); g.shadowColor = 'rgba(40,0,20,.55)'; g.shadowBlur = 26; g.fillStyle = '#ff2f63'; rr(-330, -66, 660, 132, 66); g.fill(); g.shadowBlur = 0; g.strokeStyle = '#fff'; g.lineWidth = 7; g.stroke(); g.textAlign = 'center'; txt('GRAB SEKARANG!', 0, 28, '80px "Lilita One"', '#fff'); g.restore(); }
  }
  subtitle(t, s.cta ? 1540 : s.title ? 1470 : s.studio ? 1560 : 1345, s.cta ? 60 : 78);
  for (const [c, d] of [[2.85, 0.1], [18.67, 0.08], [20.86, 0.22], [T_TU + 0.28, 0.1], [T_BREAK, 0.12], [41.12, 0.2]]) if (t >= c && t < c + d) { g.fillStyle = `rgba(255,255,255,${0.8 * (1 - (t - c) / d)})`; g.fillRect(0, 0, W, H); }
}

window.renderFrame = (n, asB64 = true) => {
  const t = n / FPS, s = SH.find((q) => t >= q.a - 1e-6 && t < q.b - 1e-6) ?? SH.at(-1);
  if (!s.studio) { standBase(t); }
  s.fn(t); if (!s.studio) for (const c of [C.e, C.b, C.k, ...npcs]) if (c.root.visible || c === C.b) c.paint();
  R.toneMappingExposure = s.studio ? 0.95 : 0.98; R.render(s.studio ? studio.s : S, cam);
  g.globalAlpha = 1; g.drawImage(R.domElement, 0, 0);
  const q = small.getContext('2d'); q.filter = 'blur(9px) brightness(.85)'; q.drawImage(R.domElement, 0, 0, 270, 480); q.filter = 'none'; g.globalCompositeOperation = 'screen'; g.globalAlpha = s.studio ? 0.05 : 0.09 + (s.glow ?? 0) * 0.5; g.drawImage(small, 0, 0, W, H); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  overlay(t, s); return out.toDataURL('image/jpeg', 0.94);
};
window.SHOTS = SH.map(({ a, b }) => [a, b]);
window.ready = init();
