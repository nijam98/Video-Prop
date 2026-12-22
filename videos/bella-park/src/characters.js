// Watak blok (gaya Roblox) + muka 2D yang dilukis setiap frame.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const geoCache = new Map();
export function rbox(w, h, d, r = 0.08) {
  const k = [w, h, d, r].join();
  if (!geoCache.has(k)) geoCache.set(k, new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01)));
  return geoCache.get(k);
}
export const plastic = (color, o = {}) =>
  new T.MeshPhysicalMaterial({ color, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35, envMapIntensity: 0.55, ...o });
export function box(parent, w, h, d, mat, x = 0, y = 0, z = 0, r = 0.08) {
  const m = new T.Mesh(rbox(w, h, d, r), typeof mat === 'number' ? plastic(mat) : mat);
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = true;
  parent.add(m); return m;
}
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  t.userData = { g, c }; return t;
}
function decal(parent, w, h, draw, x, y, z, res = 256) {
  const t = canvasTex(Math.round(w * res), Math.round(h * res), draw);
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.position.set(x, y, z); m.receiveShadow = true; parent.add(m); return m;
}

// ---------- MUKA ----------
export const FACE0 = {
  eye: 1, px: 0, py: 0, pupil: 1, browY: 0, brow: 0, browAsym: 0, open: 0, wide: 1, smile: 0.4,
  blush: 0, sweat: 0, tear: 0, hearts: 0, closed: 0, anger: 0, teeth: 0, green: 0,
};
export function drawFace(g, f, look) {
  const S = 512; g.clearRect(0, 0, S, S); g.lineCap = g.lineJoin = 'round';
  const ink = '#2a1714';
  if (f.green > 0) { g.fillStyle = `rgba(110,190,70,${0.45 * f.green})`; g.beginPath(); g.ellipse(256, 300, 235, 190, 0, 0, 7); g.fill(); }
  if (f.blush > 0) {
    for (const s of [-1, 1]) {
      const gr = g.createRadialGradient(256 + s * 172, 318, 4, 256 + s * 172, 318, 62);
      gr.addColorStop(0, `rgba(255,70,95,${0.62 * f.blush})`); gr.addColorStop(1, 'rgba(255,70,95,0)');
      g.fillStyle = gr; g.fillRect(256 + s * 172 - 70, 250, 140, 140);
    }
  }
  for (const s of [-1, 1]) {
    const x = 256 + s * 104, y = 212, rx = 56, ry = 70 * Math.max(0.04, f.eye);
    const shut = f.closed > 0.5 || f.eye < 0.14;
    if (f.hearts > 0.5) {
      g.save(); g.translate(x, y); g.scale(1.25, 1.25); g.fillStyle = '#ff2f63'; g.beginPath(); g.moveTo(0, 48);
      g.bezierCurveTo(-78, -8, -46, -62, 0, -24); g.bezierCurveTo(46, -62, 78, -8, 0, 48); g.fill();
      g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(-22, -20, 9, 13, 0.6, 0, 7); g.fill(); g.restore();
    } else if (shut) {
      g.strokeStyle = ink; g.lineWidth = 15; g.beginPath();
      if (f.closed > 1.5) { g.moveTo(x + s * 42, y - 28); g.lineTo(x - s * 32, y + 4); g.lineTo(x + s * 42, y + 34); }
      else if (f.closed > 0.5) g.arc(x, y + 32, 50, Math.PI * 1.13, Math.PI * 1.87);
      else g.arc(x, y - 22, 50, Math.PI * 0.16, Math.PI * 0.84);
      g.stroke();
    } else {
      g.save(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fillStyle = '#fff'; g.fill(); g.clip();
      const ix = x + f.px * 24, iy = y + f.py * 28, r = 39 * f.pupil;
      const gr = g.createRadialGradient(ix, iy + r * 0.4, r * 0.1, ix, iy, r);
      gr.addColorStop(0, look.iris2); gr.addColorStop(1, look.iris);
      g.fillStyle = gr; g.beginPath(); g.ellipse(ix, iy, r, r * 1.18, 0, 0, 7); g.fill();
      g.fillStyle = '#140a08'; g.beginPath(); g.ellipse(ix, iy, r * 0.5, r * 0.62, 0, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.ellipse(ix - r * 0.32, iy - r * 0.45, r * 0.3, r * 0.34, 0, 0, 7); g.fill();
      g.beginPath(); g.arc(ix + r * 0.35, iy + r * 0.45, r * 0.14, 0, 7); g.fill();
      g.fillStyle = 'rgba(60,20,30,.18)'; g.fillRect(x - rx, y - ry, rx * 2, ry * 0.34);
      g.restore();
      g.strokeStyle = ink; g.lineWidth = look.lash ? 14 : 10; g.beginPath(); g.ellipse(x, y, rx, ry, 0, Math.PI * 1.06, Math.PI * 1.94); g.stroke();
      g.lineWidth = 4; g.globalAlpha = 0.5; g.beginPath(); g.ellipse(x, y, rx, ry, 0, Math.PI * 0.2, Math.PI * 0.8); g.stroke(); g.globalAlpha = 1;
      if (look.lash) {
        g.lineWidth = 10;
        for (const [a, l] of [[0.1, 26], [0.26, 24], [0.42, 18]]) {
          const ex = x + s * Math.cos(a) * rx, ey = y - Math.sin(a + 0.25) * ry;
          g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex + s * l, ey - l * 0.75); g.stroke();
        }
      }
    }
    // kening: brow>0 marah, <0 sedih
    const by = 112 - f.browY * 34 - (s > 0 ? f.browAsym * 26 : 0) - (f.eye > 1 ? (f.eye - 1) * 50 : 0);
    g.strokeStyle = look.browC; g.lineWidth = look.browW; g.beginPath();
    g.moveTo(x - s * 48, by + f.brow * 30); g.quadraticCurveTo(x, by - 16, x + s * 52, by - f.brow * 24 + 8); g.stroke();
  }
  // mulut
  const mx = 256, my = 388, w = 62 * f.wide, o = f.open;
  if (o < 0.09) {
    g.strokeStyle = look.lip ? '#c23a55' : ink; g.lineWidth = look.lip ? 15 : 12; g.beginPath();
    g.moveTo(mx - w, my - f.smile * 20); g.quadraticCurveTo(mx, my + f.smile * 40, mx + w, my - f.smile * 20); g.stroke();
  } else {
    const h = 14 + o * 74, sm = f.smile;
    g.beginPath(); g.moveTo(mx - w, my - sm * 24);
    g.bezierCurveTo(mx - w * 0.7, my - 22 - (sm < 0 ? h * 0.55 : 6), mx + w * 0.7, my - 22 - (sm < 0 ? h * 0.55 : 6), mx + w, my - sm * 24);
    g.bezierCurveTo(mx + w * 1.05, my + h * 0.95, mx - w * 1.05, my + h * 0.95, mx - w, my - sm * 24); g.closePath();
    g.fillStyle = '#5e1020'; g.fill(); g.save(); g.clip();
    g.fillStyle = '#ff7f92'; g.beginPath(); g.ellipse(mx, my + h * 0.72, w * 0.72, h * 0.34, 0, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.fillRect(mx - w, my - h * 0.75 - 20, w * 2, h * 0.5 + 24 + f.teeth * 10); g.restore();
    g.strokeStyle = look.lip ? '#c23a55' : ink; g.lineWidth = look.lip ? 13 : 9; g.stroke();
  }
  if (f.sweat > 0) {
    g.fillStyle = `rgba(120,205,255,${f.sweat})`; g.strokeStyle = `rgba(255,255,255,${f.sweat})`; g.lineWidth = 5;
    const y = 130 + f.sweat * 34; g.beginPath(); g.moveTo(446, y - 46); g.quadraticCurveTo(486, y + 22, 446, y + 26); g.quadraticCurveTo(406, y + 22, 446, y - 46); g.fill(); g.stroke();
  }
  if (f.tear > 0) {
    g.fillStyle = `rgba(110,200,255,${0.85 * f.tear})`;
    for (const s of [-1, 1]) { g.beginPath(); g.roundRect(256 + s * 120 - 17, 262, 34, 170 * f.tear, 17); g.fill(); }
  }
  if (f.anger > 0) {
    g.strokeStyle = `rgba(230,30,40,${f.anger})`; g.lineWidth = 13; g.save(); g.translate(440, 74);
    for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 2); g.beginPath(); g.moveTo(12, 34); g.quadraticCurveTo(12, 12, 34, 12); g.stroke(); }
    g.restore();
  }
}

// ---------- BADAN ----------
export function makeChar(o) {
  const root = new T.Group(), hips = new T.Group(); root.add(hips); hips.position.y = 2.05;
  const skin = plastic(o.skin, { roughness: 0.5 }), shirt = plastic(o.shirt), pants = plastic(o.pants), shoe = plastic(o.shoe);
  const torso = new T.Group(); hips.add(torso);
  box(torso, 1.9, 1.95, 1.0, shirt, 0, 1, 0, 0.14);
  if (o.torsoDecal) decal(torso, 1.86, 1.9, o.torsoDecal, 0, 1, 0.512);
  const neck = new T.Group(); neck.position.y = 1.98; torso.add(neck);
  const head = new T.Group(); neck.add(head);
  box(neck, 0.6, 0.3, 0.55, skin, 0, 0.02, 0, 0.1);
  box(head, 1.62, 1.5, 1.45, skin, 0, 0.84, 0, 0.36);
  const faceTex = canvasTex(512, 512, () => {});
  const face = new T.Mesh(new T.PlaneGeometry(1.42, 1.42), new T.MeshStandardMaterial({ map: faceTex, transparent: true, roughness: 0.55, polygonOffset: true, polygonOffsetFactor: -3 }));
  face.position.set(0, 0.82, 0.732); head.add(face);
  const arm = (s) => {
    const sh = new T.Group(); sh.position.set(s * 1.4, 1.72, 0); torso.add(sh);
    box(sh, 0.82, 1.05, 0.86, o.sleeve ?? shirt, 0, -0.3, 0, 0.16);
    const el = new T.Group(); el.position.y = -0.82; sh.add(el);
    box(el, 0.76, 0.95, 0.8, o.longSleeve ? shirt : skin, 0, -0.32, 0, 0.16);
    const hand = new T.Group(); hand.position.y = -0.92; el.add(hand);
    box(hand, 0.72, 0.44, 0.76, skin, 0, 0, 0, 0.18);
    return { sh, el, hand };
  };
  const leg = (s) => {
    const hp = new T.Group(); hp.position.set(s * 0.48, 0.05, 0); hips.add(hp);
    box(hp, 0.9, 1.1, 0.94, pants, 0, -0.45, 0, 0.14);
    const kn = new T.Group(); kn.position.y = -0.98; hp.add(kn);
    box(kn, 0.86, 0.9, 0.9, o.shin ?? pants, 0, -0.36, 0, 0.14);
    const ft = new T.Group(); ft.position.set(0, -0.88, 0); kn.add(ft);
    box(ft, 0.92, 0.36, 1.3, shoe, 0, 0, 0.16, 0.14);
    box(ft, 0.96, 0.13, 1.36, o.sole ?? 0xffffff, 0, -0.13, 0.16, 0.06);
    if (o.laces) for (let i = 0; i < 3; i++) box(ft, 0.5, 0.05, 0.08, 0xffffff, 0, 0.19 + i * 0.012, 0.52 - i * 0.17, 0.02);
    return { hp, kn, ft };
  };
  const c = { root, hips, torso, neck, head, face, faceTex, L: arm(-1), R: arm(1), LL: leg(-1), RL: leg(1), f: { ...FACE0 }, look: { iris: '#4a2412', iris2: '#a8652f', lash: false, lip: false, browC: '#2a1712', browW: 17, ...o.look } };
  o.hair?.(c, { box, plastic });
  c.paint = () => { drawFace(faceTex.userData.g, c.f, c.look); faceTex.needsUpdate = true; };
  // kedudukan asal untuk babak "terburai"
  c.pieces = [];
  root.traverse((m) => { if (m.isMesh) m.userData.p0 = m.position.clone(), m.userData.r0 = m.rotation.clone(); });
  c.reset = () => {
    for (const p of [hips, torso, neck, head, c.L.sh, c.L.el, c.L.hand, c.R.sh, c.R.el, c.R.hand, c.LL.hp, c.LL.kn, c.LL.ft, c.RL.hp, c.RL.kn, c.RL.ft]) p.rotation.set(0, 0, 0);
    hips.position.set(0, 2.05, 0); root.rotation.set(0, 0, 0); root.scale.setScalar(1); root.visible = true;
    head.position.set(0, 0, 0); torso.position.set(0, 0, 0);
    c.L.sh.rotation.z = -0.06; c.R.sh.rotation.z = 0.06; c.L.el.rotation.x = c.R.el.rotation.x = -0.12;
    Object.assign(c.f, FACE0);
  };
  return c;
}

const strand = (p, mat, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = box(p, w, h, d, mat, x, y, z, Math.min(w, h, d) * 0.3); m.rotation.set(rx, ry, rz); return m; };

export function ecah() {
  const hairM = plastic(0x5a2c18, { roughness: 0.55, clearcoat: 0.2 });
  return makeChar({
    skin: 0xf2c09a, shirt: 0xfff3e6, pants: 0x6f9bd1, shoe: 0xffffff, sole: 0xffb3c6, longSleeve: true,
    look: { iris: '#5b2a10', iris2: '#c07a35', lash: true, lip: true, browC: '#4a2415', browW: 13 },
    torsoDecal: (g, w, h) => {
      g.fillStyle = '#ff9dbb'; g.beginPath(); g.moveTo(w * 0.27, 0); g.lineTo(w * 0.73, 0); g.lineTo(w * 0.62, h); g.lineTo(w * 0.38, h); g.fill();
      g.fillStyle = '#fff'; g.save(); g.translate(w / 2, h * 0.42); g.scale(1.1, 1.1); g.beginPath(); g.moveTo(0, 34); g.bezierCurveTo(-56, -8, -32, -46, 0, -18); g.bezierCurveTo(32, -46, 56, -8, 0, 34); g.fill(); g.restore();
      g.strokeStyle = '#e9cdb4'; g.lineWidth = 9; g.beginPath(); g.moveTo(w * 0.27, 0); g.lineTo(w * 0.38, h); g.moveTo(w * 0.73, 0); g.lineTo(w * 0.62, h); g.stroke();
      g.fillStyle = '#d9a441'; for (const y of [0.55, 0.72, 0.89]) { g.beginPath(); g.arc(w * 0.31, h * y, 11, 0, 7); g.fill(); }
      g.fillStyle = 'rgba(220,180,150,.5)'; g.fillRect(0, h * 0.95, w, h * 0.05);
    },
    hair: (c) => {
      const H = c.head; box(H, 1.84, 0.85, 1.6, hairM, 0, 1.42, -0.1, 0.4); box(H, 1.84, 1.6, 0.75, hairM, 0, 0.85, -0.55, 0.34);
      const back = new T.Group(); back.position.set(0, 0.7, -0.62); H.add(back); c.hairBack = back;
      for (let i = -2; i <= 2; i++) strand(back, hairM, 0.44, 2.3 - Math.abs(i) * 0.16, 0.44, i * 0.38, -0.95, -0.02 - (i % 2) * 0.05, 0.06, 0, i * 0.035);
      for (const s of [-1, 1]) { strand(H, hairM, 0.3, 1.75, 0.5, s * 0.87, 0.55, 0.42, 0, 0, s * 0.05); strand(H, hairM, 0.26, 1.35, 0.34, s * 0.83, 0.72, 0.66, 0, 0, s * 0.03); }
      strand(H, hairM, 1.2, 0.5, 0.26, -0.4, 1.5, 0.7, 0, 0, 0.36); strand(H, hairM, 1.05, 0.5, 0.24, 0.46, 1.52, 0.69, 0, 0, -0.36); strand(H, hairM, 0.34, 0.62, 0.2, -0.62, 1.22, 0.74, 0, 0, -0.35); strand(H, hairM, 0.28, 0.5, 0.2, 0.64, 1.26, 0.74, 0, 0, 0.35);
      const bow = plastic(0xff5f93); for (const s of [-1, 1]) strand(H, bow, 0.36, 0.3, 0.16, 0.72 + s * 0.17, 1.72, 0.56, 0, 0, s * 0.45 - 0.35); box(H, 0.16, 0.18, 0.2, bow, 0.72, 1.71, 0.6, 0.06);
    },
  });
}

export function bf() {
  const hairM = plastic(0x1d1512, { roughness: 0.35, clearcoat: 0.6 });
  return makeChar({
    skin: 0xd79a6b, shirt: 0x3f7fc4, pants: 0x3a3f52, shoe: 0xd9483b, sole: 0xe9e0c8, laces: true,
    look: { iris: '#2b170d', iris2: '#7a4a25', browC: '#1a100c', browW: 23 },
    torsoDecal: (g, w, h) => {
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(w * 0.33, 0); g.lineTo(w * 0.67, 0); g.lineTo(w * 0.5, h * 0.3); g.fill();
      g.fillStyle = '#2f68a8'; g.beginPath(); g.moveTo(w * 0.24, 0); g.lineTo(w * 0.36, 0); g.lineTo(w * 0.5, h * 0.3); g.lineTo(w * 0.36, h * 0.24); g.fill();
      g.beginPath(); g.moveTo(w * 0.76, 0); g.lineTo(w * 0.64, 0); g.lineTo(w * 0.5, h * 0.3); g.lineTo(w * 0.64, h * 0.24); g.fill();
      g.strokeStyle = '#2f68a8'; g.lineWidth = 6; g.beginPath(); g.moveTo(w / 2, h * 0.3); g.lineTo(w / 2, h); g.stroke();
      g.fillStyle = '#fff'; for (const y of [0.42, 0.58, 0.74, 0.9]) { g.beginPath(); g.arc(w * 0.5, h * y, 9, 0, 7); g.fill(); }
      g.fillStyle = '#2f68a8'; g.fillRect(w * 0.64, h * 0.38, w * 0.2, h * 0.2); g.fillStyle = '#fff'; g.fillRect(w * 0.64, h * 0.38, w * 0.2, 6);
    },
    hair: (c) => {
      const H = c.head; box(H, 1.76, 0.6, 1.58, hairM, 0, 1.5, -0.06, 0.26); box(H, 1.74, 1.05, 0.5, hairM, 0, 1.1, -0.6, 0.22);
      for (const s of [-1, 1]) box(H, 0.16, 0.6, 0.9, hairM, s * 0.82, 1.12, -0.1, 0.07);
      [-0.58, -0.2, 0.18, 0.54].forEach((x, i) => strand(H, hairM, 0.44, 0.56, 0.5, x, 1.74 + i * 0.05, 0.55, -0.45, 0.1, -0.28)); [-0.4, 0.02, 0.42].forEach((x, i) => strand(H, hairM, 0.5, 0.44, 0.7, x, 1.82 + i * 0.03, -0.02, -0.2, 0, -0.2));
      const dirt = plastic(0x6b5232, { roughness: 0.9, clearcoat: 0 });
      for (const l of [c.LL, c.RL]) { box(l.ft, 0.3, 0.12, 0.34, dirt, 0.33, 0.06, 0.5, 0.05); box(l.ft, 0.22, 0.14, 0.2, dirt, -0.38, 0.03, 0.2, 0.05); box(l.ft, 0.3, 0.1, 0.12, dirt, -0.1, 0.02, 0.78, 0.04); }
    },
  });
}

export function kawan() {
  const tud = plastic(0x8f6bd1, { roughness: 0.62, clearcoat: 0.1 }), tud2 = plastic(0x7a57bd, { roughness: 0.62, clearcoat: 0.1 });
  return makeChar({
    skin: 0xe9b088, shirt: 0xffc94d, pants: 0x2d2b3d, shoe: 0x2d2b3d, sole: 0xffffff, longSleeve: true,
    look: { iris: '#23301a', iris2: '#6f9440', lash: true, lip: true, browC: '#33211a', browW: 15 },
    hair: (c) => {
      const H = c.head; box(H, 1.86, 1.0, 1.68, tud, 0, 1.36, -0.08, 0.44); box(H, 1.86, 1.75, 0.9, tud, 0, 0.8, -0.42, 0.36);
      for (const s of [-1, 1]) strand(H, tud, 0.34, 1.55, 0.95, s * 0.8, 0.72, 0.28);
      strand(H, tud2, 1.5, 0.22, 0.26, 0, 1.5, 0.68); strand(H, tud, 1.5, 0.42, 0.66, 0, 0.1, 0.44);
      const N = c.neck; box(N, 2.02, 0.95, 1.24, tud, 0, -0.32, 0.02, 0.3); const v = box(N, 1.2, 1.2, 0.2, tud2, 0.1, -0.5, 0.6, 0.09); v.rotation.z = 0.78; v.scale.set(0.8, 0.8, 1);
      const pin = box(N, 0.2, 0.2, 0.12, plastic(0xffd86b, { metalness: 0.8, roughness: 0.2 }), 0.42, -0.02, 0.72, 0.05); pin.rotation.z = 0.78;
      const bag = plastic(0xe0447a); const b = new T.Group(); b.position.set(-1.55, 0.05, 0.35); c.torso.add(b); box(b, 0.45, 0.8, 1.0, bag, -0.35, -0.2, 0, 0.14); c.bag = b;
    },
  });
}

export function npc(i) {
  const P = [[0xf0bd96, 0x58b368, 0x3b3b4f, 0x2a1a14], [0xc98a5c, 0xf08a4b, 0x55433a, 0x111111], [0xf6cfae, 0x9b7be0, 0x5b6f8f, 0x6b3a1e], [0xe2a87c, 0xef5d6c, 0x2f3d57, 0x20140f], [0xb87a4e, 0x35a7a0, 0x4a4a4a, 0x181210], [0xf3c6a2, 0xf4d35e, 0x7a4f8f, 0x3a2216]][i % 6];
  return makeChar({
    skin: P[0], shirt: P[1], pants: P[2], shoe: 0x333333, look: { browW: 16, lash: i % 2 === 0, lip: i % 2 === 0 },
    hair: (c) => {
      const m = plastic(P[3], { roughness: 0.4 }), H = c.head;
      if (i % 2) { box(H, 1.76, 0.62, 1.58, m, 0, 1.5, -0.06, 0.26); box(H, 1.74, 0.95, 0.5, m, 0, 1.15, -0.6, 0.2); box(H, 1.5, 0.3, 0.3, m, 0.05, 1.5, 0.66, 0.13); }
      else { box(H, 1.82, 0.8, 1.6, m, 0, 1.42, -0.1, 0.38); box(H, 1.82, 1.9, 0.7, m, 0, 0.65, -0.52, 0.3); for (const s of [-1, 1]) box(H, 0.26, 1.4, 0.5, m, s * 0.84, 0.7, 0.35, 0.12); box(H, 1.5, 0.32, 0.3, m, 0, 1.46, 0.68, 0.14); }
    },
  });
}
