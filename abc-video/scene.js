import * as THREE from 'three';
import { TTFLoader } from 'three/addons/loaders/TTFLoader.js';
import { Font } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { OBJ, kid, yellowBag, extrudeStar, B, C, S, G, T, at, mat } from './models.js';
const W = 1080, H = 1920, D = 10, P = Math.PI;
const TL = await (await fetch('timeline.json')).json();
const font = new Font(await new Promise((r, j) => new TTFLoader().load('node_modules/@fontsource/fredoka/files/fredoka-latin-700-normal.woff', r, null, j)));
await document.fonts.load('700 50px F');
const $ = id => document.getElementById(id), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
const smooth = x => (x = clamp(x), x * x * (3 - 2 * x)), back = x => (x = clamp(x), 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2);
const rnd = s => { const x = Math.sin(s * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

const R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.setSize(W, H); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(R.domElement);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, W / H, .1, 200);
const hemi = new THREE.HemisphereLight('#ffffff', '#b9a8d8', 2.1), sun = new THREE.DirectionalLight('#fff6e0', 2.3);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 50 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
scene.add(hemi, sun, sun.target);

const WORLD = [ // atas langit, bawah langit, permukaan, lapisan, hiasan
  { sky: ['#4db8ff', '#d9f5ff'], top: '#7ed957', side: '#b07b4f', deco: 'tree' },
  { sky: ['#23c4e8', '#fff1c9'], top: '#ffe08a', side: '#e0a860', deco: 'palm' },
  { sky: ['#ff8fc7', '#fff0d6'], top: '#ffb3dc', side: '#a86bd1', deco: 'candy' },
  { sky: ['#2c2470', '#9a6be8'], top: '#8f8bff', side: '#4f4699', deco: 'crystal' },
];
const COL = ['#ff3d5a', '#ff8a00', '#ffc400', '#22b14c', '#1e88e5', '#8e3fd1', '#f0409c'];
const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { a: { value: new THREE.Color() }, b: { value: new THREE.Color() } },
  vertexShader: 'varying float y;void main(){y=uv.y;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: 'varying float y;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(.1,1.,y)),1.);\n#include <colorspace_fragment>\n}' }));
sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);

function letter3d(txt, size, color) {
  const geo = new TextGeometry(txt, { font, size, depth: size * .26, curveSegments: 10, bevelEnabled: true, bevelSize: size * .035, bevelThickness: size * .05, bevelSegments: 4 });
  geo.computeBoundingBox(); const b = geo.boundingBox; geo.translate(-(b.min.x + b.max.x) / 2, 0, 0);
  const m = new THREE.Mesh(geo, mat(color)); m.castShadow = true; m.userData.w = b.max.x - b.min.x; return m;
}
function pair(l, color) { // huruf besar + kecil di atas garis yang sama
  const a = letter3d(l, 2.7, color), b = letter3d(l.toLowerCase(), 2.7, color), gap = .45, tot = a.userData.w + b.userData.w + gap;
  a.position.x = -tot / 2 + a.userData.w / 2; b.position.x = tot / 2 - b.userData.w / 2; const g = G(a, b); g.scale.setScalar(Math.min(1, 5.7 / tot)); return G(g);
}
const deco = {
  tree: s => G(B(.35, .9, .35, '#8a5a3c', 0, .45, 0), B(1.2, .9, 1.2, '#3fae49', 0, 1.2, 0), B(.8, .6, .8, '#5cc95f', 0, 1.85, 0)),
  palm: s => G(B(.28, .8, .28, '#b07b4f', 0, .4, 0), B(.26, .8, .26, '#b07b4f', .1, 1.1, 0, 0, 0, -.15), [0, 1, 2, 3, 4].map(i => { const l = B(.95, .12, .35, '#2fae66', .45, 0, 0, 0, 0, -.35); return at(G(l), .15, 1.6, 0, 0, i * P * .4, 0); })),
  candy: s => G(C(.08, .08, 1.3, '#ffffff', 0, .65, 0), C(.55, .55, .22, s % 2 ? '#ff5fa2' : '#5fd0ff', 0, 1.6, 0, P / 2), T(.3, .07, '#ffffff', 0, 1.6, .1)),
  crystal: s => G(C(0, .35, 1.4, '#7ef0ff', 0, .7, 0, 0, 0, .1, 5), C(0, .24, .9, '#ff9df5', .4, .45, .1, 0, 0, -.25, 5)),
};
const stages = TL.slots.filter(s => s.kind !== 'cta').map((s, i, all) => {
  const li = all.slice(0, i).filter(q => q.kind === 'letter').length;
  const w = s.kind === 'end' ? 0 : li < 7 ? 0 : li < 13 ? 1 : li < 20 ? 2 : 3, ww = WORLD[w];
  const x = i * D, y = Math.sin(i * 1.7) * .9, g = at(new THREE.Group(), x, y, 0);
  g.add(B(7.2, .7, 5.4, ww.top, 0, -.35, 0), B(6.7, 1.5, 4.9, ww.side, 0, -1.3, 0), B(4.6, 1.2, 3.4, ww.side, .2, -2.5, 0), B(2.4, 1, 2, ww.side, -.2, -3.5, 0));
  [-1, 1].forEach((d, k) => { const o = deco[ww.deco](i + k); at(o, d * 3.0, 0, -1.75 + k * .2); o.scale.setScalar(.8 + rnd(i + k) * .25); g.add(o); });
  const st = B(1.7, .5, 1.9, COL[i % 7], D / 2, .1 + (Math.sin((i + 1) * 1.7) - Math.sin(i * 1.7)) * .45, 0); if (i < all.length - 1) g.add(st);
  const out = { ...s, i, x, y, w, g, color: COL[li % 7] };
  if (s.kind === 'letter') { out.big = pair(s.letter, out.color); out.by = 'GJPQY'.includes(s.letter) ? 4.2 : 3.75; at(out.big, 0, out.by, -1.7); out.obj = G(OBJ[s.letter]()); at(out.obj, 0, 0, .1); g.add(out.big, out.obj); }
  if (s.kind === 'intro') { out.abc = ['A', 'B', 'C'].map((l, k) => { const m = letter3d(l, 2.3, COL[[0, 4, 3][k]]); at(m, (k - 1) * 2.35, 3.6, -1.6); g.add(m); return m; }); }
  if (s.kind === 'mid') { out.star = extrudeStar(1.5, '#ffc400', 0, 4.9, -1); g.add(out.star); }
  if (s.kind === 'end') { ['#ff3d5a', '#ff8a00', '#ffd400', '#22b14c', '#1e88e5', '#8e3fd1'].forEach((c, k) => g.add(T(3.3 - k * .27, .14, c, 0, 2.6, -2.3, 0, 0, 0, P), B(.26, 2.7, .26, c, 3.3 - k * .27, 1.3, -2.3), B(.26, 2.7, .26, c, -3.3 + k * .27, 1.3, -2.3)));
    out.bag = yellowBag(); g.add(out.bag); out.pop = ['A', 'B', 'C'].map((l, k) => { const m = letter3d(l, 1.15, COL[[0, 4, 3][k]]); g.add(m); return m; }); }
  scene.add(g); return out;
});
stages.push({ ...TL.slots.at(-1), i: stages.length, x: stages.at(-1).x, y: stages.at(-1).y, w: 0, cta: true });

// awan / bintang terapung di belakang
const clouds = [...Array(110)].map((_, i) => { const x = i * 3.1 - 14, near = stages.find(s => Math.abs(s.x - x) < D / 2 + .1), w = near ? near.w : 0, c = w === 3 ? (i % 3 ? '#fff3b0' : '#ff9df5') : '#ffffff', q = rnd(i);
  const g = w === 3 ? (i % 4 ? extrudeStar(.35 + q * .4, c, 0, 0, 0) : G(S(.8 + q * .5, i % 8 ? '#ffb35c' : '#6fe0d0', 0, 0, 0), T(1.4 + q * .6, .1, '#ffe9b8', 0, 0, 0, 1.2, .3))) : G(B(2.2 + q, .9, 1, c, 0, 0, 0), B(1.2, .9, .9, c, .3, .55, 0), B(1, .7, .9, c, -.8, .35, 0));
  g.traverse(m => m.castShadow = m.receiveShadow = false); at(g, x, w === 3 && i % 4 === 0 ? -5.5 + rnd(i + 50) * 4 : -7 + rnd(i + 50) * 19, -10 - rnd(i + 90) * 7); g.userData = { x, y: g.position.y }; scene.add(g); return g; });

const adi = kid({ skin: '#f2b98a', shirt: '#ff5a3c', pants: '#2f5fb8', shoes: '#ffffff', accent: '#ffcf1a', cap: '#1e9e6a', hair: '#3a2418' });
const mia = kid({ skin: '#ffcfa3', shirt: '#22c3c9', pants: '#8e4fd6', shoes: '#ff6fa8', accent: '#ffffff', hair: '#5a3220', bag: 1, skirt: 1 });
const kids = [[adi, 'adi', -1], [mia, 'mia', 1]]; kids.forEach(([k]) => { k.g.scale.setScalar(.82); scene.add(k.g); });
const conf = [...Array(90)].map((_, i) => { const m = B(.2, .2, .06, COL[i % 7], 0, 0, 0); m.castShadow = false; scene.add(m); return m; });
$('bar').innerHTML = '<i></i>'.repeat(26); const segs = [...$('bar').children];
const letters = stages.filter(s => s.kind === 'letter');

function show(id, k, extra = '') { const e = $(id); e.style.display = k > .01 ? '' : 'none'; e.style.transform = `translate(-50%,0) scale(${k}) ${extra}`; }
window.seek = t => {
  const n = stages.findLastIndex(s => s.t <= t + 1e-6), s = stages[n], prev = stages[Math.max(0, n - 1)], u = t - s.t, beat = t / TL.beat, bob = Math.abs(Math.sin(beat * P));
  const move = s.cta || n === 0 ? 1 : clamp(u / .5), left = s.dur - u;
  // kamera
  const ck = s.cta || n === 0 ? 1 : smooth(u / .62), cx = lerp(prev.x, s.x, ck), cy = lerp(prev.y, s.y, ck), z = 22.2 - (n === 0 ? 1.2 * (1 - smooth(u / 7)) : 0) - (s.cta ? .5 * smooth(u) : 0);
  cam.position.set(cx + .3 + Math.sin(t * .5) * .35, cy + 5.2, z); cam.lookAt(cx + .3, cy + 1.75, 0);
  sun.position.set(cx - 6, cy + 15, 11); sun.target.position.set(cx, cy, 0);
  const wa = WORLD[prev.w].sky, wb = WORLD[s.w].sky; sky.material.uniforms.a.value.set(wa[0]).lerp(new THREE.Color(wb[0]), ck); sky.material.uniforms.b.value.set(wa[1]).lerp(new THREE.Color(wb[1]), ck);
  clouds.forEach((c, i) => { c.visible = Math.abs(c.userData.x - cx) < 16; c.position.y = c.userData.y + Math.sin(t * .8 + i) * .25; c.position.x = c.userData.x + Math.sin(t * .2 + i) * .5; });
  // pentas
  stages.forEach((q, i) => { if (q.cta) return; const on = Math.abs(q.x - cx) < 13; q.g.visible = on; if (!on) return;
    const v = t - q.t, hit = v - .48; q.g.position.y = q.y - (hit > 0 && i ? .28 * Math.exp(-hit * 7) * Math.cos(hit * 16) : 0);
    if (q.kind === 'letter') {
      const a = back((v - .1) / .42), o = back((v - .3) / .45), w = v - q.wordAt, hop = w > 0 ? Math.abs(Math.sin(w * P / .3)) * .55 * Math.exp(-w * 2.6) : 0;
      q.big.visible = a > .01; q.big.scale.setScalar(Math.max(.001, a) * (1 + .12 * Math.exp(-Math.max(0, v - .22) * 5) * (v > .22))); q.big.rotation.set(0, Math.sin(v * 1.8) * .16, 0); q.big.position.y = q.by + Math.sin(v * 3) * .08;
      q.obj.visible = o > .01; q.obj.scale.set(o * .86 * (1 - hop * .1), o * .86 * (1 + hop * .18), o * .86); q.obj.scale.clampScalar(.001, 3); q.obj.position.y = hop; q.obj.rotation.y = (1 - smooth((v - .3) / .5)) * -2.5 + Math.sin(v * 2) * .22;
    }
    if (q.abc) q.abc.forEach((m, k) => { m.position.y = 3.6 + Math.max(0, Math.sin((beat - k * .33) * P)) * .45; m.rotation.y = Math.sin(t * 2 + k) * .2; });
    if (q.star) { const a = Math.max(.001, back((v - .4) / .5)); q.star.scale.setScalar(a); q.star.rotation.y = Math.sin(v * 2.5) * .5; }
    if (q.bag) { const c = t - stages.at(-1).t, f = clamp((c - .1) / .4); q.bag.visible = c > .1; const land = c - .5, sq = land > 0 ? .22 * Math.exp(-land * 6) * Math.cos(land * 18) : 0; q.bag.position.set(0, (1 - f * f) * 9, .2); q.bag.scale.set(1 + sq, 1 - sq + bob * .03, 1 + sq); q.bag.rotation.y = Math.sin(c * 1.8) * .18;
      q.pop.forEach((m, k) => { const p = clamp((c - .8 - k * .15) / .5); m.visible = p > 0; m.scale.setScalar(Math.max(.001, back(p))); at(m, (k - 1) * 1.45 * p, lerp(2.2, 3.75 + (k === 1 ? .4 : 0), back(p)) + Math.sin(t * 3 + k) * .12, -.1, 0, Math.sin(t * 2 + k) * .3, (1 - k) * .14); }); }
  });
  // watak
  const f = Math.min(Math.round(t * TL.fps), TL.mouth.adi.length - 1);
  kids.forEach(([k, id, d], j) => {
    const sp = 2.3, m = clamp((s.cta || n === 0 ? 1 : (u - j * .05) / .46)), air = m > 0 && m < 1, e = m, l = air || s.cta || !n ? 0 : Math.exp(-(u - .5 - j * .05) * 9) * .2 * (u > .4), talk = TL.mouth[id][f];
    const party = s.kind === 'mid' || s.kind === 'end' || (s.cta && u > s.tapAt), hop = party && m === 1 ? Math.abs(Math.sin((beat + j * .5) * P)) * .6 : 0;
    k.g.position.set(lerp(prev.x, s.x, e) + d * sp, lerp(prev.y, s.y, e) + 4 * 2.5 * m * (1 - m) + hop, 1.35); k.g.scale.set(.82 * (1 + l * .6), .82 * (1 - l + (air ? .06 : bob * .025)), .82);
    k.g.rotation.set(0, air ? P * 2 * smooth(m) * (n % 3 === 2) : -d * .22, air ? -.12 : 0);
    k.legs.forEach((q, i) => q.rotation.x = air ? (i ? -.9 : .8) : 0);
    const speaking = TL.cues.some(c => c.who === id && t > c.t - .05 && t < c.t + c.dur + .05);
    k.arms.forEach((q, i) => { const side = i ? 1 : -1, inner = side === -d; let rz = side * .12, rx = Math.sin(beat * P + i * P) * .3;
      if (air || party) { rz = side * (2.6 + Math.sin(t * 14 + i) * .15); rx = 0; } else if (speaking && inner && s.kind === 'letter') { rz = side * (1.75 + Math.sin(t * 9) * .15); rx = -.3; } else if (speaking && !inner) { rz = side * (2.5 + Math.sin(t * 11) * .35); rx = 0; }
      if (s.cta && u > s.tapAt && !inner) { rz = side * .7; rx = -.7 + Math.sin(t * 12) * .15; } q.rotation.set(rx, 0, rz); });
    k.head.rotation.set(-talk * .1 + (air ? -.12 : 0), s.kind === 'letter' && !speaking && !air ? -d * .3 : 0, Math.sin(beat * P) * .06 * d); k.torso.rotation.z = 0;
    const bl = (t + 1 + j * 1.3) % 2.9 < .12 ? .12 : 1; k.eyes.forEach(q => q.scale.y = bl); const op = talk > .12; k.open.visible = !!(op || air || party); k.smile.visible = !k.open.visible; k.open.scale.y = op ? .45 + talk * .8 : .9;
  });
  // konfeti
  const big = s.kind !== 'letter' && s.kind !== 'intro', v = u - (s.kind === 'letter' ? s.wordAt : .5);
  conf.forEach((m, i) => { const a = v - (big ? rnd(i) * .5 : 0), life = big ? 3 : 1.1; m.visible = s.kind !== 'intro' && a > 0 && a < life && (big || i < 26); if (!m.visible) return; const an = rnd(i + n * 7) * P * 2, sp = (big ? 3 : 2.6) * (.5 + rnd(i + 31));
    m.position.set(s.x + Math.cos(an) * sp * Math.min(a, 1.6) * 1.3, s.y + (big ? 3.4 : 1.6) + (4.5 * rnd(i + 9) + 2) * a - 4.6 * a * a * (big ? .75 : 1), big ? .4 + Math.sin(an) * sp * a * .6 : -1.1 + Math.sin(an) * .3); m.rotation.set(a * 6 + i, a * 5, i); m.scale.setScalar(1 - smooth((a - life + .4) / .4)); });
  // teks
  const L = s.kind === 'letter', out = L ? 1 - smooth((.1 - left) / .1) : 1, k = L ? back((u - s.wordAt) / .28) * out : 0;
  if (L && $('word').dataset.w !== s.word) { $('word').innerHTML = `<span style="color:${s.color}">${s.word[0]}</span>${s.word.slice(1)}`; $('word').dataset.w = s.word; }
  show('word', k);
  const tt = { intro: '<span style="color:#ff3d5a">Jom</span> Belajar <span style="color:#1e88e5">ABC!</span>', mid: 'Dah separuh!', end: 'Habis A sampai Z!' }[s.kind];
  if (tt && $('title').dataset.k !== s.kind) { $('title').innerHTML = tt; $('title').dataset.k = s.kind; $('title').style.fontSize = s.kind === 'mid' ? '118px' : '98px'; }
  show('title', tt ? (n ? back((u - .5) / .35) : 1 + bob * .03) * (1 - smooth((.15 - left) / .15)) : 0);
  if (s.cta) $('head').innerHTML = 'Mak, ayah!<br>Jom belajar ABC'; show('head', s.cta ? back((u - .15) / .4) : 0);
  $('tap').textContent = 'Tekan beg kuning'; const tp = s.cta ? back((u - s.tapAt) / .35) : 0; show('tap', tp * (1 + bob * .04)); $('arrow').style.display = tp > .01 ? '' : 'none'; $('arrow').style.transform = `translateY(${bob * 26}px) scale(${tp})`;
  $('bar').style.display = s.cta || !n ? 'none' : ''; segs.forEach((e, i) => { const q = letters[i]; e.style.background = t >= q.t + .3 ? q.color : '#ffffff88'; e.style.transform = `scaleY(${q === s ? 1.45 : 1})`; });
  R.render(scene, cam);
};
window.ready = true;
