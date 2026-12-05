// 3D stick man composited over real photo backgrounds.
// Exposes window.ready (Promise) and window.renderFrame(frame) -> JPEG data URL.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const W = 720, H = 1280, FPS = 24;
const out = document.getElementById('out');
const ctx = out.getContext('2d');

// ---------- three.js setup ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H);
renderer.setClearColor(0x000000, 0);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const pmrem = new THREE.PMREMGenerator(renderer);
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const camera = new THREE.PerspectiveCamera(35, W / H, 0.05, 50);

// ---------- helpers ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = k => k * k * (3 - 2 * k);
const easeOut = k => 1 - Math.pow(1 - k, 3);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const noise = (t, s = 1) => Math.sin(t * 13.1 * s) * 0.5 + Math.sin(t * 7.7 * s + 1.3) * 0.3 + Math.sin(t * 23.3 * s + 2.1) * 0.2;

function mixPose(a, b, k) {
  const r = {};
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const key of keys) {
    const va = a[key] || [0, 0, 0], vb = b[key] || [0, 0, 0];
    r[key] = [lerp(va[0], vb[0], k), lerp(va[1], vb[1], k), lerp(va[2], vb[2], k)];
  }
  return r;
}

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

// ---------- materials ----------
const M = {
  body: new THREE.MeshPhysicalMaterial({ color: 0xf6f6f3, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.18, envMap: envTex, envMapIntensity: 0.9 }),
  black: new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.25, envMap: envTex, envMapIntensity: 0.6 }),
  eye: new THREE.MeshBasicMaterial({ color: 0x0b0b0b }),
  mouthIn: new THREE.MeshStandardMaterial({ color: 0x3a0d10, roughness: 0.6 }),
  navy: new THREE.MeshStandardMaterial({ color: 0x1d2b55, roughness: 0.8, envMap: envTex, envMapIntensity: 0.4 }),
  pink: new THREE.MeshStandardMaterial({ color: 0xf0a6bf, roughness: 0.85, envMap: envTex, envMapIntensity: 0.4, side: THREE.DoubleSide }),
  beige: new THREE.MeshStandardMaterial({ color: 0xe2cfa8, roughness: 0.85, envMap: envTex, envMapIntensity: 0.4, side: THREE.DoubleSide }),
  paper: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }),
  metal: new THREE.MeshStandardMaterial({ color: 0xcfd2d6, metalness: 1, roughness: 0.25, envMap: envTex }),
};

// ---------- stick man ----------
const HEAD_R = 0.2;
function capsule(r, len, mat) {
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 6, 16), mat);
  m.position.y = -len / 2; m.castShadow = true;
  return m;
}
function onHead(obj, x, y, out = 0.004) {
  const z = Math.sqrt(Math.max(0, HEAD_R * HEAD_R - x * x - y * y));
  const n = new THREE.Vector3(x, y, z).normalize();
  obj.position.copy(n.clone().multiplyScalar(HEAD_R + out));
  obj.lookAt(n.clone().multiplyScalar(2));
  return obj;
}

function makeHand(side) {
  const hand = new THREE.Group();
  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.042, 20, 16), M.body); palm.castShadow = true;
  hand.add(palm);
  const fingers = {};
  const mk = (name, rotZ, rotX = 0, len = 0.07) => {
    const g = new THREE.Group(); g.rotation.set(rotX, 0, rotZ);
    g.add(capsule(0.014, len, M.body)); g.children[0].position.y -= 0.02;
    hand.add(g); fingers[name] = g; return g;
  };
  mk('index', 0.12 * side, 0, 0.075);
  mk('middle', -0.12 * side, 0, 0.075);
  mk('thumb', 0.9 * side, -0.4, 0.045);
  return { hand, fingers, setMode(mode) {
    // mode: fist | point | vee | open
    fingers.index.visible = mode !== 'fist';
    fingers.middle.visible = mode === 'vee' || mode === 'open';
    fingers.thumb.visible = mode === 'open' || mode === 'point';
    fingers.index.rotation.z = (mode === 'vee' ? 0.28 : mode === 'open' ? 0.18 : 0) * side;
    fingers.middle.rotation.z = (mode === 'vee' ? -0.28 : -0.18) * side;
  } };
}

function makeStickMan(opts = {}) {
  const root = new THREE.Group();
  const J = {};
  const add = (name, parent, x, y, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); J[name] = g; return g; };

  const hips = add('hips', root, 0, 0.92);
  const spine = add('spine', hips, 0, 0);
  spine.add(Object.assign(capsule(0.05, 0.4, M.body), {}));
  spine.children[0].position.y = 0.2;
  const neck = add('neck', spine, 0, 0.44);
  neck.add(capsule(0.035, 0.06, M.body)); neck.children[0].position.y = 0.04;
  const head = add('head', neck, 0, 0.27);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(HEAD_R, 48, 36), M.body); skull.castShadow = true;
  head.add(skull);

  // face
  const face = new THREE.Group(); head.add(face);
  const eyeGeo = new THREE.SphereGeometry(1, 24, 16);
  const eyes = [-1, 1].map(s => {
    const e = new THREE.Mesh(eyeGeo, M.eye);
    onHead(e, 0.062 * s, 0.03, -0.004); e.scale.set(0.022, 0.034, 0.012);
    const shine = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    onHead(shine, 0.062 * s + 0.008, 0.045, 0.006);
    face.add(e, shine); e.userData.shine = shine; return e;
  });
  // eyebrows
  const brows = [-1, 1].map(s => {
    const holder = new THREE.Group(); onHead(holder, 0.062 * s, 0.1, 0.0);
    const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.009, 0.05, 4, 8), M.eye); b.rotation.z = Math.PI / 2;
    const pivot = new THREE.Group(); pivot.add(b); holder.add(pivot);
    face.add(holder); return { holder, pivot, s };
  });
  // mouths
  const mouths = {};
  const mouthHolder = new THREE.Group(); onHead(mouthHolder, 0, -0.075, 0.0); face.add(mouthHolder);
  const arcGeo = (r, arc) => new THREE.TorusGeometry(r, 0.008, 8, 32, arc);
  mouths.smile = new THREE.Mesh(arcGeo(0.055, Math.PI * 0.7), M.black); mouths.smile.rotation.z = -Math.PI / 2 - Math.PI * 0.35; mouths.smile.position.y = 0.035;
  mouths.frown = new THREE.Mesh(arcGeo(0.05, Math.PI * 0.6), M.black); mouths.frown.rotation.z = Math.PI / 2 - Math.PI * 0.3; mouths.frown.position.y = -0.045;
  mouths.big = new THREE.Mesh(new THREE.CircleGeometry(0.055, 32, Math.PI, Math.PI), M.mouthIn); mouths.big.position.y = 0.015;
  const bigRim = new THREE.Mesh(arcGeo(0.055, Math.PI), M.black); bigRim.rotation.z = Math.PI; mouths.big.add(bigRim);
  const bigTop = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.11, 4, 8), M.black); bigTop.rotation.z = Math.PI / 2; mouths.big.add(bigTop);
  mouths.o = new THREE.Mesh(new THREE.CircleGeometry(0.03, 32), M.mouthIn); mouths.o.scale.set(0.8, 1.15, 1);
  mouths.o.add(new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.007, 8, 32), M.black));
  mouths.smirk = new THREE.Mesh(arcGeo(0.045, Math.PI * 0.5), M.black); mouths.smirk.rotation.z = -Math.PI / 2 - Math.PI * 0.18; mouths.smirk.position.set(0.012, 0.03, 0);
  mouths.sad = new THREE.Mesh(arcGeo(0.04, Math.PI * 0.7), M.black); mouths.sad.rotation.z = Math.PI / 2 - Math.PI * 0.35; mouths.sad.position.y = -0.04;
  Object.values(mouths).forEach(m => mouthHolder.add(m));

  function setFace(expr, k = 0) {
    // expr: happy | angry | surprised | shocked | confident | sad | big
    for (const m of Object.values(mouths)) m.visible = false;
    const map = { happy: 'smile', angry: 'frown', surprised: 'o', shocked: 'o', confident: 'smirk', sad: 'sad', big: 'big' };
    mouths[map[expr] || 'smile'].visible = true;
    let eyeH = 0.034, eyeW = 0.022, browY = 0, browRot = 0, browRaiseR = 0;
    if (expr === 'angry') { eyeH = 0.026; browY = -0.012; browRot = 0.45; }
    if (expr === 'surprised') { eyeH = 0.042; eyeW = 0.025; browY = 0.022; browRot = -0.15; }
    if (expr === 'shocked') { eyeH = 0.046; eyeW = 0.027; browY = 0.028; browRot = -0.3; mouths.o.scale.set(1.0, 1.5, 1); } else mouths.o.scale.set(0.8, 1.15, 1);
    if (expr === 'confident') { eyeH = 0.028; browRaiseR = 0.02; browRot = 0.1; }
    if (expr === 'sad') { browRot = -0.45; browY = 0.006; }
    if (expr === 'big' || expr === 'happy') { eyeH = 0.032; browY = 0.01; }
    const blink = k; // 0..1
    eyes.forEach(e => { e.scale.set(eyeW, Math.max(0.004, eyeH * (1 - blink)), 0.012); e.userData.shine.visible = blink < 0.5; });
    brows.forEach(({ pivot, s }) => {
      pivot.position.y = browY + (s > 0 ? browRaiseR : 0);
      pivot.rotation.z = browRot * s; // inner end down when angry
    });
  }

  // arms
  const mkArm = (side) => {
    const sh = add(side > 0 ? 'lSh' : 'rSh', spine, 0.07 * side, 0.4);
    sh.add(capsule(0.035, 0.29, M.body));
    const el = add(side > 0 ? 'lEl' : 'rEl', sh, 0, -0.31);
    el.add(new THREE.Mesh(new THREE.SphereGeometry(0.037, 16, 12), M.body));
    el.add(capsule(0.032, 0.26, M.body));
    const wr = add(side > 0 ? 'lWr' : 'rWr', el, 0, -0.3);
    const h = makeHand(side); h.hand.position.y = -0.02; wr.add(h.hand);
    return h;
  };
  const lHand = mkArm(1), rHand = mkArm(-1);
  // legs
  const mkLeg = (side) => {
    const hp = add(side > 0 ? 'lHip' : 'rHip', hips, 0.07 * side, 0.02);
    hp.add(capsule(0.04, 0.4, M.body));
    const kn = add(side > 0 ? 'lKn' : 'rKn', hp, 0, -0.44);
    kn.add(new THREE.Mesh(new THREE.SphereGeometry(0.042, 16, 12), M.body));
    kn.add(capsule(0.036, 0.38, M.body));
    const ft = add(side > 0 ? 'lFt' : 'rFt', kn, 0, -0.44);
    const foot = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.08, 6, 12), M.body);
    foot.rotation.x = Math.PI / 2; foot.position.set(0, 0.02, 0.04); foot.castShadow = true; ft.add(foot);
  };
  mkLeg(1); mkLeg(-1);

  // clothing
  if (opts.polo) {
    const shirt = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.11, 0.48, 24), M.navy);
    shirt.position.y = 0.21; shirt.castShadow = true; spine.add(shirt);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 8, 24), M.navy); collar.rotation.x = Math.PI / 2; collar.position.y = 0.45; spine.add(collar);
    ['lSh', 'rSh'].forEach(k => { const sl = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.13, 16), M.navy); sl.position.y = -0.05; sl.castShadow = true; J[k].add(sl); });
  }
  if (opts.hijab) {
    const w = 1.7;
    const back = new THREE.Mesh(new THREE.SphereGeometry(HEAD_R * 1.08, 40, 30, Math.PI / 2 + w / 2, Math.PI * 2 - w, 0, Math.PI * 0.85), M.pink);
    const top = new THREE.Mesh(new THREE.SphereGeometry(HEAD_R * 1.08, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.2), M.pink);
    back.castShadow = top.castShadow = true; head.add(back, top);
    const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.3, 0.32, 32, 1, true), M.pink);
    drape.position.y = 0.38; drape.castShadow = true; spine.add(drape);
    const chin = new THREE.Mesh(new THREE.SphereGeometry(0.17, 32, 16, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), M.pink);
    chin.position.y = 0.04; head.add(chin);
  }
  if (opts.kurung) {
    const dress = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.3, 1.18, 32, 1, true), M.beige);
    dress.position.y = 0.66; dress.castShadow = true; root.add(dress);
    const bodice = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.36, 24), M.beige); bodice.position.y = 0.22; spine.add(bodice);
    ['lSh', 'rSh'].forEach(k => { const sl = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, 0.5, 16), M.beige); sl.position.y = -0.27; sl.castShadow = true; J[k].add(sl); });
  }

  function setPose(p) {
    for (const [k, v] of Object.entries(p)) {
      if (k === 'root') continue;
      if (J[k]) J[k].rotation.set(v[0], v[1], v[2]);
    }
    if (p.hipsY) J.hips.position.y = 0.92 + p.hipsY[0];
  }
  setFace('happy');
  return { root, J, setPose, setFace, lHand, rHand, head, skull };
}

const REST = { lSh: [0, 0, 0.18], rSh: [0, 0, -0.18], lEl: [-0.2, 0, 0], rEl: [-0.2, 0, 0], lHip: [0, 0, 0.04], rHip: [0, 0, -0.04], lKn: [0.05, 0, 0], rKn: [0.05, 0, 0] };

// ---------- props ----------
function makePaper() {
  const tex = canvasTex(256, 362, (c, w, h) => {
    c.fillStyle = '#fff'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1b2a6b'; c.fillRect(20, 20, 70, 18);
    c.fillStyle = '#888'; for (let i = 0; i < 14; i++) c.fillRect(20, 60 + i * 16, 150 + (i * 37) % 70, 5);
    c.strokeStyle = '#d11'; c.lineWidth = 8; c.strokeRect(120, 270, 120, 50);
    c.fillStyle = '#d11'; c.font = 'bold 34px Anton, sans-serif'; c.fillText('REJECT', 128, 310);
  });
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.002, 0.297), [M.paper, M.paper, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), M.paper, M.paper, M.paper]);
  m.castShadow = true; return m;
}
function makePhone() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.15, 0.009), new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: 0.3, metalness: 0.4, envMap: envTex }));
  body.castShadow = true; g.add(body);
  const tex = canvasTex(150, 300, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7a0008'); gr.addColorStop(1, '#ff1d2a');
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(75, 70); c.lineTo(125, 160); c.lineTo(25, 160); c.closePath(); c.fill();
    c.fillStyle = '#d10010'; c.font = 'bold 70px Anton, sans-serif'; c.textAlign = 'center'; c.fillText('!', 75, 152);
    c.fillStyle = '#fff'; c.font = '22px Anton, sans-serif'; c.fillText('CCRIS', 75, 210); c.fillText('TERTUNGGAK', 75, 240);
  });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.068, 0.14), new THREE.MeshBasicMaterial({ map: tex }));
  screen.position.z = 0.0052; g.add(screen);
  return g;
}
function makeCard(color1, color2, label) {
  const tex = canvasTex(256, 162, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, color1); gr.addColorStop(1, color2);
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = '#e8c766'; c.fillRect(24, 55, 40, 30);
    c.fillStyle = 'rgba(255,255,255,0.9)'; c.font = '20px monospace'; c.fillText('**** **** **** 4821', 24, 120);
    c.font = 'bold 20px Anton, sans-serif'; c.fillText(label, 24, 35);
  });
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35, metalness: 0.2, envMap: envTex });
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.0856, 0.054, 0.0015), [M.paper, M.paper, M.paper, M.paper, mat, mat]);
  m.castShadow = true; return m;
}
function makeKey() {
  const g = new THREE.Group();
  const fob = new THREE.Mesh(new THREE.CapsuleGeometry(0.016, 0.03, 6, 12), new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.4, envMap: envTex }));
  fob.scale.z = 0.5; fob.castShadow = true; g.add(fob);
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.05, 0.002), M.metal); blade.position.y = -0.045; blade.castShadow = true; g.add(blade);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.0025, 8, 20), M.metal); ring.position.y = 0.035; g.add(ring);
  return g;
}
const noteTex = [
  canvasTex(300, 140, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#1e5aa8'); g.addColorStop(0.5, '#4f8fd6'); g.addColorStop(1, '#1b4f96'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 4; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#fff'; c.font = '56px Anton, sans-serif'; c.fillText('50', 20, 70); c.fillText('50', 210, 125); c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.arc(150, 70, 38, 0, 7); c.fill(); }),
  canvasTex(300, 140, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#8e1a3a'); g.addColorStop(0.5, '#cf4a6b'); g.addColorStop(1, '#7d1532'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 4; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#fff'; c.font = '56px Anton, sans-serif'; c.fillText('100', 20, 70); c.fillText('100', 180, 125); c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.arc(150, 70, 38, 0, 7); c.fill(); }),
];
function makeNote(i) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.07, 6, 1), new THREE.MeshStandardMaterial({ map: noteTex[i % 2], roughness: 0.8, side: THREE.DoubleSide }));
  m.castShadow = true; return m;
}
const woodTex = canvasTex(1024, 512, (c, w, h) => {
  c.fillStyle = '#7a4a26'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    const y = Math.random() * h, a = 0.04 + Math.random() * 0.1;
    c.strokeStyle = Math.random() < 0.5 ? `rgba(40,20,8,${a})` : `rgba(200,140,90,${a})`;
    c.lineWidth = 1 + Math.random() * 3; c.beginPath(); c.moveTo(0, y);
    for (let x = 0; x <= w; x += 32) c.lineTo(x, y + Math.sin(x * 0.01 + i) * 6 + Math.sin(x * 0.037 + i * 2) * 2);
    c.stroke();
  }
});
function makeDesk() {
  const top = new THREE.MeshPhysicalMaterial({ map: woodTex, roughness: 0.45, clearcoat: 0.5, clearcoatRoughness: 0.3, envMap: envTex });
  const side = new THREE.MeshStandardMaterial({ map: woodTex, color: 0x9a8a80, roughness: 0.6 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.8, 0.8), [side, side, top, side, side, side]);
  m.position.set(0, 0.4, 0.15); m.receiveShadow = true; return m;
}
const blobTex = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
function contactShadow(rx, rz) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(rx, rz), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.002; return m;
}

// ---------- scene construction ----------
function baseScene({ key = 0xffffff, keyI = 2.2, keyPos = [2, 4, 3], hemi = [0xffffff, 0x666655, 0.8], envI = 1, groundY = 0, shadowOpacity = 0.38 }) {
  const scene = new THREE.Scene();
  scene.environment = envTex; scene.environmentIntensity = envI;
  const h = new THREE.HemisphereLight(hemi[0], hemi[1], hemi[2]); scene.add(h);
  const d = new THREE.DirectionalLight(key, keyI); d.position.set(...keyPos); d.castShadow = true;
  d.shadow.mapSize.set(1024, 1024); d.shadow.camera.left = -2; d.shadow.camera.right = 2; d.shadow.camera.top = 2.5; d.shadow.camera.bottom = -1.5;
  d.shadow.radius = 6; d.shadow.bias = -0.0005; scene.add(d); scene.add(d.target);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity: shadowOpacity }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = groundY; ground.receiveShadow = true; scene.add(ground);
  return { scene, key: d, ground };
}

const images = {};
function loadImg(src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); }

// Each scene: dur, bg, grade (canvas filter), kb (ken burns), text, build() -> { scene, update(t) }
const SCENES = [
  { // 1 HOOK
    dur: 4, bg: 'bg/scene1.jpg', grade: 'brightness(0.9) contrast(1.08) saturate(1.05)', blur: 3,
    kb: { z0: 1.0, z1: 1.08, fx: 0.5, fy: 0.35 }, text: '❌ GAJI RM8K KENA REJECT', textColor: '#ff3b3b',
    build() {
      const { scene } = baseScene({ keyPos: [-1.5, 3.5, 2.5], keyI: 2.4, groundY: 0.801, shadowOpacity: 0.45 });
      scene.add(makeDesk());
      const man = makeStickMan(); scene.add(man.root);
      const paper = makePaper(); scene.add(paper);
      let land = null;
      return { scene, shakeAt: 1.0, update(t) {
        const up = ease(seg(t, 0.1, 0.8)), down = easeOut(seg(t, 0.82, 1.0));
        const raise = { ...REST, spine: [-0.1, 0, 0], rSh: [-2.75, 0, -0.12], rEl: [-0.4, 0, 0], lSh: [0, 0, 0.55], lEl: [-1.9, 0.6, 0] };
        const slam = { ...REST, spine: [0.42, 0, 0], head: [-0.2, 0, 0], rSh: [-1.15, 0, -0.1], rEl: [-0.2, 0, 0], lSh: [0, 0, 0.55], lEl: [-1.9, 0.6, 0] };
        const after = { ...slam, spine: [0.3, 0, 0], head: [-0.3, 0, 0] };
        let p = mixPose(REST, raise, up);
        if (t > 0.82) p = mixPose(raise, slam, down);
        if (t > 1.2) p = mixPose(slam, after, ease(seg(t, 1.2, 1.8)));
        p.spine[0] += Math.sin(t * 5) * 0.015;
        p.head = p.head || [0, 0, 0]; p.head[2] = t > 1.5 ? Math.sin(t * 2) * 0.05 : 0;
        man.setPose(p); man.setFace('angry', t > 3.2 && t < 3.3 ? 1 : 0); man.rHand.setMode('open');
        man.root.position.set(0, 0, -0.5); man.root.updateMatrixWorld(true);
        const wp = new THREE.Vector3(); man.J.rWr.getWorldPosition(wp);
        if (t < 0.97) {
          const q = new THREE.Quaternion(); man.J.rWr.getWorldQuaternion(q);
          paper.position.copy(wp); paper.quaternion.copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)));
          paper.translateZ(0.13); paper.position.y = Math.max(paper.position.y, 0.803);
          land = paper.position.clone();
        } else {
          const b = Math.max(0, Math.sin((t - 0.97) * 30) * 0.02 * Math.exp(-(t - 0.97) * 8));
          paper.position.set(land.x, 0.803 + b, land.z + 0.05); paper.rotation.set(0, 0.2, 0);
        }
        camera.position.set(0.2, 1.8, 2.5); camera.lookAt(0, 1.34, 0); camera.fov = 38;
      } };
    },
  },
  { // 2
    dur: 4, bg: 'bg/scene2.jpg', grade: 'brightness(1.0) contrast(1.05) saturate(1.0)', blur: 2.8,
    kb: { z0: 1.06, z1: 1.0, fx: 0.5, fy: 0.55 }, text: '✅ RM3.5K LULUS?!', textColor: '#3dff7a',
    build() {
      const { scene } = baseScene({ keyPos: [1.5, 3.5, 3], keyI: 2.0, hemi: [0xfff6e8, 0x6b6050, 1.0] });
      const man = makeStickMan(); scene.add(man.root); scene.add(contactShadow(0.7, 0.45));
      return { scene, update(t) {
        const pop = easeOut(seg(t, 0, 0.35));
        const vee = { ...REST, spine: [0.04, 0, 0], rSh: [-1.25, 0, -0.75], rEl: [-1.25, 0, 0], lSh: [-0.3, 0, 0.35], lEl: [-2.3, 0.4, 0], head: [-0.05, 0, 0.1], hipsY: [0, 0, 0] };
        const p = mixPose({ ...REST, hipsY: [-0.06, 0, 0] }, vee, pop);
        const hop = t < 0.45 ? Math.sin(seg(t, 0, 0.45) * Math.PI) * 0.06 : 0;
        p.head[2] += Math.sin(t * 3) * 0.06; p.rSh[0] += Math.sin(t * 6) * 0.03;
        man.setPose(p); man.root.position.set(0, hop, 0);
        man.setFace('surprised', t > 2.6 && t < 2.7 ? 1 : 0);
        man.rHand.setMode('vee'); man.lHand.setMode('open');
        camera.position.set(0, 1.35, 3.1 - t * 0.08); camera.lookAt(0, 1.3, 0); camera.fov = 36;
      } };
    },
  },
  { // 3 WANT
    dur: 5, bg: 'bg/scene3.jpg', grade: 'brightness(1.02) contrast(1.06) saturate(1.2) sepia(0.28)', blur: 1.6, golden: true,
    kb: { z0: 1.0, z1: 1.14, fx: 0.42, fy: 0.45 }, text: '🏠 PENAT BAYAR SEWA?', textColor: '#ffd23f',
    build() {
      const { scene } = baseScene({ key: 0xffb066, keyI: 3.0, keyPos: [-3, 1.6, 2.5], hemi: [0xffe0b0, 0x4a3a2a, 0.9], shadowOpacity: 0.42 });
      const man = makeStickMan({ polo: true }); const wife = makeStickMan({ hijab: true, kurung: true });
      wife.root.scale.setScalar(0.93);
      scene.add(man.root, wife.root);
      const cs1 = contactShadow(0.6, 0.4), cs2 = contactShadow(0.6, 0.4); scene.add(cs1, cs2);
      return { scene, update(t) {
        const turn = ease(seg(t, 2.3, 3.2));
        man.root.position.set(-0.24, 0, 0); man.root.rotation.y = lerp(Math.PI + 0.3, Math.PI / 2 - 0.35, turn);
        wife.root.position.set(0.24, 0, 0.05); wife.root.rotation.y = lerp(Math.PI - 0.3, Math.PI * 1.5 + 0.35, turn);
        cs1.position.set(-0.24, 0.002, 0); cs2.position.set(0.24, 0.002, 0.05);
        const look = ease(seg(t, 2.3, 3.2));
        const mp = { ...REST, rSh: [lerp(-0.15, -0.9, look), 0, lerp(-0.42, -0.1, look)], rEl: [lerp(-0.3, -0.4, look), 0, 0], head: [lerp(-0.15, 0.05, look), 0, 0], spine: [Math.sin(t * 2) * 0.01, 0, 0] };
        const wp = { ...REST, lSh: [lerp(-0.15, -0.9, look), 0, lerp(0.42, 0.1, look)], lEl: [lerp(-0.3, -0.4, look), 0, 0], head: [lerp(-0.15, 0.05, look), 0, lerp(0, 0.12, look)], rSh: [0, 0, -0.12], spine: [Math.sin(t * 2 + 1) * 0.01, 0, 0] };
        man.setPose(mp); wife.setPose(wp);
        man.setFace(look > 0.5 ? 'big' : 'happy'); wife.setFace(look > 0.5 ? 'big' : 'happy', t > 1.5 && t < 1.6 ? 1 : 0);
        man.rHand.setMode('fist'); wife.lHand.setMode('fist');
        const z = lerp(4.6, 3.6, ease(t / 5));
        camera.position.set(0.0, 1.3, z); camera.lookAt(0, 1.32, 0); camera.fov = 38;
      } };
    },
  },
  { // 4 TAPI 1 (hands close-up)
    dur: 4, bg: 'bg/scene4.jpg', grade: 'brightness(0.75) contrast(1.2) saturate(0.95)', blur: 2.2, vignette: 0.75,
    kb: { z0: 1.12, z1: 1.04, fx: 0.5, fy: 0.6 }, text: '1️⃣ DSR TINGGI', textColor: '#ff9f1c',
    build() {
      const { scene } = baseScene({ key: 0xffc58a, keyI: 3.4, keyPos: [0.8, 3.0, 0.6], hemi: [0x8a7a6a, 0x201510, 0.4], envI: 0.6, groundY: 0.78, shadowOpacity: 0.6 });
      const mkForearm = (side) => {
        const g = new THREE.Group();
        const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.5, 6, 16), M.body); arm.castShadow = true;
        arm.rotation.x = Math.PI / 2; arm.position.z = 0.29; g.add(arm);
        const h = makeHand(side); h.hand.rotation.x = -Math.PI / 2; g.add(h.hand);
        scene.add(g); return { g, h };
      };
      const L = mkForearm(1), R = mkForearm(-1);
      L.h.setMode('fist'); R.h.setMode('fist');
      const key = makeKey(); const c1 = makeCard('#1b1b1b', '#5a5a5a', 'PLATINUM'), c2 = makeCard('#c9a227', '#7a5b0c', 'GOLD'), c3 = makeCard('#1746a2', '#4fa3ff', 'VISA');
      [key, c1, c2, c3].forEach(o => o.scale.setScalar(1.5));
      scene.add(key, c1, c2, c3);
      return { scene, update(t) {
        const lp = new THREE.Vector3(-0.13, 0.98 + Math.sin(t * 2.1) * 0.012, 0.0);
        const rp = new THREE.Vector3(0.13, 1.0 + Math.sin(t * 1.7 + 1) * 0.012, 0.02);
        L.g.position.copy(lp); L.g.lookAt(-0.32, 0.86, 0.7);
        R.g.position.copy(rp); R.g.lookAt(0.32, 0.86, 0.7);
        key.position.copy(lp).add(new THREE.Vector3(0, -0.1, 0)); key.rotation.set(0, 0.3, Math.sin(t * 3.2) * 0.35);
        [c1, c2, c3].forEach((c, i) => { c.position.copy(rp).add(new THREE.Vector3(-0.02 + i * 0.03, 0.05 + i * 0.012, -0.01 + i * 0.003)); c.rotation.set(-0.25, 0, 0.45 - i * 0.35); });
        camera.position.set(Math.sin(t * 0.6) * 0.03, 1.3, 0.85); camera.lookAt(0, 0.96, 0); camera.fov = 40;
      } };
    },
  },
  { // 5 TAPI 2
    dur: 4, bg: 'bg/scene5.jpg', grade: 'brightness(0.62) contrast(1.15) saturate(0.85) hue-rotate(-8deg)', blur: 2.8, vignette: 0.6, redPulse: true,
    kb: { z0: 1.0, z1: 1.12, fx: 0.45, fy: 0.5 }, text: '2️⃣ REKOD KREDIT MERAH', textColor: '#ff3b3b',
    build() {
      const { scene } = baseScene({ key: 0x9fb4ff, keyI: 1.0, keyPos: [-2, 3, 2], hemi: [0x6c7aa0, 0x151020, 0.5], envI: 0.5 });
      const man = makeStickMan(); scene.add(man.root); scene.add(contactShadow(0.7, 0.45));
      const phone = makePhone(); scene.add(phone);
      const red = new THREE.PointLight(0xff2030, 1.6, 1.4, 1.5); scene.add(red);
      return { scene, update(t) {
        const shock = easeOut(seg(t, 0.9, 1.15));
        const base = { ...REST, rSh: [-0.75, 0, -0.1], rEl: [-1.35, 0, 0], head: [0.38, 0, 0], spine: [0.05, 0, 0] };
        const shocked = { ...base, lSh: [-0.2, 0, 2.5], lEl: [-1.7, 0, 0], head: [-0.08, 0, 0], spine: [-0.08, 0, 0] };
        const p = mixPose(base, shocked, shock);
        if (t > 1.1) { p.head[2] += noise(t, 2.5) * 0.04; p.head[0] += noise(t + 3, 2.5) * 0.02; }
        man.setPose(p); man.setFace(t > 0.95 ? 'shocked' : 'surprised'); man.rHand.setMode('fist'); man.lHand.setMode('open');
        man.root.updateMatrixWorld(true);
        const rw = new THREE.Vector3(); man.J.rWr.getWorldPosition(rw);
        const hp = new THREE.Vector3(); man.head.getWorldPosition(hp);
        phone.position.copy(rw).add(new THREE.Vector3(0.02, 0.06, 0.02)); phone.lookAt(hp);
        red.position.copy(phone.position).lerp(hp, 0.4); red.intensity = 1.5 + Math.sin(t * 18) * 0.4;
        const z = lerp(2.5, 2.0, ease(t / 4));
        camera.position.set(0.1, 1.5, z); camera.lookAt(0, 1.38, 0); camera.fov = 36;
      } };
    },
  },
  { // 6 TAPI 3
    dur: 4, bg: 'bg/scene6.jpg', grade: 'brightness(0.95) contrast(1.05) saturate(0.75)', blur: 1.8,
    kb: { z0: 1.0, z1: 1.06, fx: 0.55, fy: 0.5 }, text: '3️⃣ BOOKING HANGUS 💸', textColor: '#ff9f1c',
    build() {
      const { scene } = baseScene({ key: 0xdde6ff, keyI: 1.6, keyPos: [1, 4, 2], hemi: [0xe8eef8, 0x55504a, 1.1], shadowOpacity: 0.3 });
      const man = makeStickMan(); scene.add(man.root);
      const cs = contactShadow(0.7, 0.45); scene.add(cs);
      const notes = [];
      let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 30; i++) {
        const n = makeNote(i); n.scale.setScalar(1.4); scene.add(n);
        notes.push({ m: n, x0: -0.2 + rnd() * 0.5, y0: 1.0 + rnd() * 0.5, z0: -0.2 + rnd() * 0.8, vx: 0.25 + rnd() * 0.3, vy: 0.08 + rnd() * 0.2, delay: rnd() * 2.2, r: [rnd() * 6, rnd() * 6, rnd() * 6], rv: [1 + rnd() * 2, 0.5 + rnd() * 2, 1 + rnd() * 2] });
      }
      return { scene, update(t) {
        const x = lerp(-1.0, -0.2, easeOut(seg(t, 0, 2.6)));
        const runK = 1 - seg(t, 2.4, 3.0);
        const ph = t * 9;
        const p = { ...REST, spine: [0.25 * runK + 0.1, 0, 0], head: [-0.25, -0.6, 0],
          rSh: [-2.0, 0, -0.1], rEl: [-0.1, 0, 0],
          lSh: [Math.sin(ph) * 0.8 * runK, 0, 0.2], lEl: [-1.2 * runK - 0.2, 0, 0],
          lHip: [Math.sin(ph) * 0.7 * runK, 0, 0.04], rHip: [-Math.sin(ph) * 0.7 * runK, 0, -0.04],
          lKn: [Math.max(0, -Math.cos(ph)) * 1.2 * runK + 0.05, 0, 0], rKn: [Math.max(0, Math.cos(ph)) * 1.2 * runK + 0.05, 0, 0] };
        if (t > 2.8) { const k = ease(seg(t, 2.8, 3.4)); p.rSh = [lerp(-2.0, -0.3, k), 0, -0.15]; p.head = [lerp(-0.25, 0.35, k), lerp(-0.6, -0.3, k), 0]; p.spine = [lerp(0.1, 0.18, k), 0, 0]; }
        man.setPose(p); man.setFace('sad'); man.rHand.setMode('open');
        const bob = Math.abs(Math.sin(ph)) * 0.04 * runK;
        man.root.position.set(x, bob, 0); man.root.rotation.y = Math.PI / 2 - 0.45;
        cs.position.set(x, 0.002, 0);
        for (const n of notes) {
          const tt = Math.max(0, t - n.delay) * 0.45;
          n.m.visible = t > n.delay;
          n.m.position.set(n.x0 + tt * n.vx * 3.2, n.y0 + tt * n.vy * 3 + Math.sin(tt * 6 + n.r[0]) * 0.05, n.z0 + Math.sin(tt * 3 + n.r[1]) * 0.1);
          n.m.rotation.set(n.r[0] + tt * n.rv[0] * 3, n.r[1] + tt * n.rv[1] * 3, n.r[2] + tt * n.rv[2] * 3);
        }
        camera.position.set(0.1, 1.3, 3.3); camera.lookAt(0.1, 1.3, 0); camera.fov = 38;
      } };
    },
  },
  { // 7 SO
    dur: 5, bg: 'bg/scene7.jpg', grade: 'brightness(1.12) contrast(1.02) saturate(1.1)', blur: 2.8,
    kb: { z0: 1.0, z1: 1.08, fx: 0.5, fy: 0.5 }, text: '🔑 LULUS DULU, BARU SURVEY', textColor: '#3dff7a',
    build() {
      const { scene } = baseScene({ key: 0xfff4e0, keyI: 2.4, keyPos: [-1.5, 3, 3], hemi: [0xffffff, 0x7a6a55, 1.2] });
      const man = makeStickMan(); scene.add(man.root); scene.add(contactShadow(0.7, 0.45));
      return { scene, update(t) {
        const k = easeOut(seg(t, 0.1, 0.7));
        const point = { ...REST, spine: [0.3, 0, 0], head: [-0.3, 0, 0.08], rSh: [-1.95, -0.1, -0.05], rEl: [-0.05, 0, 0], lSh: [0, 0, 0.55], lEl: [-1.9, 0.6, 0] };
        const p = mixPose(REST, point, k);
        const jab = t > 0.7 ? Math.max(0, Math.sin((t - 0.7) * 4.5)) * 0.06 : 0;
        p.rSh[0] -= jab; p.spine[0] += Math.sin(t * 2.4) * 0.02; p.head[2] += Math.sin(t * 1.8) * 0.04;
        man.setPose(p); man.setFace('confident', t > 3.6 && t < 3.7 ? 1 : 0); man.rHand.setMode('point'); man.lHand.setMode('fist');
        camera.position.set(0.05, 1.45, lerp(2.7, 2.4, ease(t / 5))); camera.lookAt(0, 1.32, 0); camera.fov = 38;
      } };
    },
  },
  { // 8 CTA
    dur: 5, bg: 'bg/scene8.jpg', grade: 'brightness(1.05) contrast(1.04) saturate(1.12)', blur: 2.0,
    kb: { z0: 1.04, z1: 1.0, fx: 0.42, fy: 0.5 }, text: '💬 KOMEN "RUMAH"', textColor: '#ffd23f', cta: true,
    build() {
      const { scene } = baseScene({ key: 0xfff8ec, keyI: 2.6, keyPos: [2.5, 4, 2], hemi: [0xdfefff, 0x5a6a4a, 1.1] });
      const man = makeStickMan(); scene.add(man.root); scene.add(contactShadow(0.7, 0.45));
      return { scene, update(t) {
        const k = easeOut(seg(t, 0.1, 0.6));
        const beat = Math.abs(Math.sin(t * Math.PI * 1.6));
        const down = { ...REST, spine: [0.1, 0, 0], head: [0.05 + beat * 0.1, 0, 0], lSh: [-0.75 - beat * 0.12, 0, 0.32], lEl: [-0.15, 0, 0], rSh: [-0.75 - beat * 0.12, 0, -0.32], rEl: [-0.15, 0, 0] };
        const p = mixPose(REST, down, k);
        man.setPose(p); man.root.position.y = beat * 0.02 * k;
        man.setFace('big', t > 3.0 && t < 3.1 ? 1 : 0); man.lHand.setMode('point'); man.rHand.setMode('point');
        camera.position.set(0, 1.3, 3.3); camera.lookAt(0, 1.22, 0); camera.fov = 38;
      } };
    },
  },
];

// ---------- 2D compositing ----------
function drawBG(img, sc, t, shake) {
  const k = ease(t / sc.dur);
  const z = lerp(sc.kb.z0, sc.kb.z1, k);
  const s = Math.max(W / img.width, H / img.height) * z;
  const dw = img.width * s, dh = img.height * s;
  let x = W / 2 - dw * sc.kb.fx, y = H / 2 - dh * sc.kb.fy;
  x = clamp(x, W - dw, 0) + shake[0]; y = clamp(y, H - dh, 0) + shake[1];
  ctx.save();
  ctx.filter = `${sc.grade} blur(${sc.blur}px)`;
  ctx.drawImage(img, x - 6, y - 6, dw + 12, dh + 12);
  ctx.restore();
}

function drawText(sc, t) {
  const pop = t < 0.3 ? easeOut(t / 0.3) * 1.12 : t < 0.42 ? lerp(1.12, 1, (t - 0.3) / 0.12) : 1;
  if (pop <= 0) return;
  ctx.save();
  ctx.translate(W / 2, 250); ctx.scale(pop, pop); ctx.rotate(-0.025);
  ctx.font = '74px Anton, "Noto Color Emoji", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  // wrap
  const words = sc.text.split(' '); const lines = []; let cur = '';
  for (const w of words) { const test = cur ? cur + ' ' + w : w; if (ctx.measureText(test).width > 620 && cur) { lines.push(cur); cur = w; } else cur = test; }
  lines.push(cur);
  const lh = 86, y0 = -((lines.length - 1) * lh) / 2;
  lines.forEach((ln, i) => {
    const y = y0 + i * lh;
    const wdt = ctx.measureText(ln).width;
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    roundRect(-wdt / 2 - 22, y - 44, wdt + 44, 88, 14); ctx.fill();
    ctx.lineJoin = 'round'; ctx.lineWidth = 10; ctx.strokeStyle = '#000'; ctx.strokeText(ln, 0, y + 3);
    ctx.fillStyle = i === 0 ? sc.textColor : '#ffffff'; ctx.fillText(ln, 0, y + 3);
  });
  ctx.restore();
}
function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

function drawOverlays(sc, t) {
  if (sc.golden) {
    const g = ctx.createRadialGradient(80, 160, 10, 80, 160, 900);
    g.addColorStop(0, 'rgba(255,190,90,0.55)'); g.addColorStop(0.35, 'rgba(255,150,60,0.18)'); g.addColorStop(1, 'rgba(255,120,40,0)');
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  }
  if (sc.redPulse && t > 0.4) {
    ctx.save(); ctx.fillStyle = `rgba(255,0,20,${0.08 + 0.06 * Math.sin(t * 9)})`; ctx.globalCompositeOperation = 'overlay'; ctx.fillRect(0, 0, W, H); ctx.restore();
  }
  const v = sc.vignette ?? 0.4;
  const g2 = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75);
  g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, `rgba(0,0,0,${v})`);
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
  if (sc.cta) { // arrow pointing down to comments
    const b = Math.sin(t * 6) * 12;
    ctx.save(); ctx.translate(W / 2, 1120 + b); ctx.fillStyle = '#ffd23f'; ctx.strokeStyle = '#000'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-40, -30); ctx.lineTo(40, -30); ctx.lineTo(40, 10); ctx.lineTo(70, 10); ctx.lineTo(0, 70); ctx.lineTo(-70, 10); ctx.lineTo(-40, 10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  }
}

// ---------- frame driver ----------
const built = [];
let total = 0; const starts = [];
for (const s of SCENES) { starts.push(total); total += s.dur; }

window.TOTAL_FRAMES = Math.round(total * FPS);
window.ready = (async () => {
  await document.fonts.load('74px Anton');
  await document.fonts.load('74px "Noto Color Emoji"', '✅');
  for (const s of SCENES) images[s.bg] = await loadImg(s.bg);
  // rebuild textures that used Anton before font load
  for (const s of SCENES) built.push(s.build());
  return true;
})();

window.renderFrame = (frame, quality = 0.9) => {
  const time = frame / FPS;
  let i = 0; while (i < SCENES.length - 1 && time >= starts[i + 1]) i++;
  const sc = SCENES[i], b = built[i], t = time - starts[i];
  b.update(t);
  camera.aspect = W / H;
  // camera shake (scene 1 impact)
  let shake = [0, 0];
  if (b.shakeAt !== undefined && t > b.shakeAt) {
    const a = Math.exp(-(t - b.shakeAt) * 5) * 18;
    shake = [noise(t, 4) * a, noise(t + 5, 4) * a];
    camera.position.x += shake[0] * 0.0012; camera.position.y -= shake[1] * 0.0012;
  }
  camera.updateProjectionMatrix();
  renderer.render(b.scene, camera);
  ctx.clearRect(0, 0, W, H);
  drawBG(images[sc.bg], sc, t, shake);
  ctx.drawImage(renderer.domElement, shake[0] * 0.3, shake[1] * 0.3);
  drawOverlays(sc, t);
  if (b.shakeAt !== undefined && t > b.shakeAt && t < b.shakeAt + 0.1) { ctx.fillStyle = `rgba(255,255,255,${0.5 * (1 - (t - b.shakeAt) / 0.1)})`; ctx.fillRect(0, 0, W, H); }
  drawText(sc, t);
  return out.toDataURL('image/jpeg', quality);
};
