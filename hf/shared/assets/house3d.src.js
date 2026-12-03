// Stylised 3D model of the two-storey bungalow, drawn as a pure function of time.
// Used three ways: "build" (intro sting), "end" (end card), "badge" (floor locator).
(function () {
const THREE = window.THREE;

const GOLD = 0xd4b26a;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x) => 1 - Math.pow(1 - clamp(x), 3); // cubic out
const easeIO = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const span = (t, a, b) => clamp((t - a) / (b - a));

function box(w, h, d, mat) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(0, h / 2, 0); // pivot at the base so scale.y grows it from the ground
  const m = new THREE.Mesh(g, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function edges(mesh, mat) {
  const l = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 20), mat);
  mesh.add(l);
  return l;
}

function createHouse(canvas, opts = {}) {
  const mode = opts.mode || "build";
  const W = canvas.width, H = canvas.height;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H, false);
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = mode !== "badge";
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = mode === "badge" ? 1.15 : 1.0;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(mode === "badge" ? 30 : 34, W / H, 0.1, 400);

  // ---------- materials
  const white = new THREE.MeshStandardMaterial({ color: 0xf7f6f3, roughness: 0.55, metalness: 0 });
  const charcoal = new THREE.MeshStandardMaterial({ color: 0x2b2d31, roughness: 0.55, metalness: 0.1 });
  const black = new THREE.MeshStandardMaterial({ color: 0x111214, roughness: 0.4, metalness: 0.4 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x141a24, roughness: 0.12, metalness: 0.7, emissive: 0xffb45e, emissiveIntensity: 0 });
  const paver = new THREE.MeshStandardMaterial({ color: 0x8e8a84, roughness: 0.9 });
  const lawn = new THREE.MeshStandardMaterial({ color: 0x2f4a2c, roughness: 1 });
  const groundM = new THREE.MeshStandardMaterial({ color: mode === "badge" ? 0x1b1c20 : 0x15161a, roughness: 0.95 });
  const leaf = new THREE.MeshStandardMaterial({ color: 0x3c5b34, roughness: 0.9, flatShading: true });
  const trunk = new THREE.MeshStandardMaterial({ color: 0x4a3a2c, roughness: 1 });
  const goldLine = new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0 });
  const hiFill = new THREE.MeshBasicMaterial({ color: 0xe8b84f, transparent: true, opacity: 0, depthWrite: false, depthTest: false });

  // ---------- lights
  scene.add(new THREE.HemisphereLight(0xdfe6ff, 0x1a1c24, mode === "badge" ? 1.2 : 0.75));
  const key = new THREE.DirectionalLight(0xffe0bd, mode === "badge" ? 1.5 : 1.9);
  key.position.set(-18, 26, 22);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 90 });
  key.shadow.bias = -0.0006;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x8fb4ff, 0.7);
  rim.position.set(20, 12, -24);
  scene.add(rim);

  // ---------- ground
  const ground = new THREE.Mesh(new THREE.CircleGeometry(mode === "badge" ? 13 : 46, 96), groundM);
  if (mode !== "badge") {
    const c = document.createElement("canvas"); c.width = c.height = 256;
    const g2 = c.getContext("2d"); const gr = g2.createRadialGradient(128, 128, 20, 128, 128, 128);
    gr.addColorStop(0, "#fff"); gr.addColorStop(0.55, "#bbb"); gr.addColorStop(1, "#000");
    g2.fillStyle = gr; g2.fillRect(0, 0, 256, 256);
    groundM.alphaMap = new THREE.CanvasTexture(c); groundM.transparent = true; groundM.depthWrite = false;
  }
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
  const drive = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), paver);
  drive.rotation.x = -Math.PI / 2; drive.position.set(-3.2, 0.01, 9.2); drive.receiveShadow = true;
  scene.add(drive);
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(7, 9), lawn);
  grass.rotation.x = -Math.PI / 2; grass.position.set(5.2, 0.012, 9.2); grass.receiveShadow = true;
  scene.add(grass);

  // ---------- house
  const house = new THREE.Group();
  scene.add(house);

  // ground floor
  const gf = box(15, 3.4, 10, white); gf.position.set(0, 0, 0); house.add(gf);
  const gfE = edges(gf, goldLine);
  // porch canopy (cantilever slab) + two slim posts
  const canopy = box(8.6, 0.38, 6.2, white); canopy.position.set(-3.2, 3.2, 7.6); house.add(canopy);
  edges(canopy, goldLine);
  const posts = [];
  for (const x of [-7.1, 0.7]) { const p = box(0.28, 3.2, 0.28, black); p.position.set(x, 0, 10.3); house.add(p); posts.push(p); }
  // first floor
  const ff = box(12, 3.2, 9, white); ff.position.set(1.2, 3.4, -0.4); house.add(ff);
  const ffE = edges(ff, goldLine);
  // balcony slab + railing (master bedroom faces front)
  const balc = box(5.6, 0.22, 1.6, white); balc.position.set(3.6, 3.4, 4.85); house.add(balc);
  const rail = new THREE.Group();
  for (let i = 0; i <= 22; i++) { const r = box(0.05, 1.05, 0.05, black); r.position.set(0.85 + i * 0.25, 3.62, 5.6); rail.add(r); }
  const topBar = box(5.6, 0.07, 0.08, black); topBar.position.set(3.6, 4.67, 5.6); rail.add(topBar);
  house.add(rail);
  // mono-pitch roof with a deep overhang
  const roofG = new THREE.Group(); roofG.position.set(1.2, 6.6, -0.4); house.add(roofG);
  const roof = box(14.2, 0.45, 11.2, charcoal); roof.rotation.x = -0.16; roof.position.set(0, 0.55, 0); roofG.add(roof);
  edges(roof, goldLine);
  const fascia = box(12.2, 0.9, 9.2, charcoal); roofG.add(fascia);

  // windows: glass panes with black frames; ground floor (index 0) and first floor (index 1)
  const panes = [];
  function win(x, y, z, w, h, floor, rotY = 0) {
    const g = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, h + 0.16, 0.1), black);
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glass.clone());
    pane.position.z = 0.06;
    g.add(frame, pane);
    g.position.set(x, y, z); g.rotation.y = rotY;
    house.add(g);
    panes.push({ pane, floor });
  }
  win(4.2, 1.55, 5.03, 4.4, 2.4, 0);       // living full-height glazing
  win(-1.4, 1.75, 5.03, 0.6, 2.0, 0);      // slim vertical slot
  win(6.6, 1.6, 5.03, 0.9, 2.3, 0);
  win(3.6, 5.0, 4.13, 4.6, 2.2, 1);        // master bedroom sliding doors
  win(-2.4, 5.0, 4.13, 1.0, 2.2, 1);
  win(-0.9, 5.0, 4.13, 1.0, 2.2, 1);
  win(7.23, 5.0, 1.0, 2.2, 2.0, 1, Math.PI / 2);
  win(7.53, 1.7, 1.5, 2.6, 2.0, 0, Math.PI / 2);

  // gate & fence
  const fence = new THREE.Group();
  for (let i = 0; i < 34; i++) { const b = box(0.06, 1.6, 0.06, black); b.position.set(-7.6 + i * 0.22, 0, 13.6); fence.add(b); }
  const fbar = box(7.5, 0.08, 0.08, black); fbar.position.set(-3.9, 1.55, 13.6); fence.add(fbar);
  scene.add(fence);

  // trees (deterministic placement)
  const trees = [];
  for (const [x, z, s] of [[9.5, 10.5, 1.0], [-10.5, 6.5, 1.2], [10.8, -4.5, 1.3], [-11, -5, 1.1]]) {
    const t = new THREE.Group();
    const tr = box(0.25, 1.6 * s, 0.25, trunk); t.add(tr);
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25 * s, 0), leaf);
    crown.position.y = 2.2 * s; crown.castShadow = true; t.add(crown);
    t.position.set(x, 0, z); scene.add(t); trees.push(t);
  }

  // floor highlight volumes for the badge
  const hiGF = new THREE.Mesh(new THREE.BoxGeometry(15.2, 3.45, 10.2), hiFill.clone()); hiGF.position.set(0, 1.72, 0);
  const hiFF = new THREE.Mesh(new THREE.BoxGeometry(12.2, 3.25, 9.2), hiFill.clone()); hiFF.position.set(1.2, 5.02, -0.4);
  const hiMB = new THREE.Mesh(new THREE.BoxGeometry(6.0, 3.25, 4.6), hiFill.clone()); hiMB.position.set(3.6, 5.02, 1.9);
  const hiLines = [hiGF, hiFF, hiMB].map((m) => {
    const l = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0 }));
    m.add(l); scene.add(m); return l;
  });
  const hiMeshes = [hiGF, hiFF, hiMB];

  if (mode === "badge") { fence.visible = false; trees.forEach((t) => (t.visible = false)); }

  const target = new THREE.Vector3(0.6, 3.6, 1.5);

  function render(t) {
    const built = mode === "build" ? 0 : 99;
    const tb = t + built;
    // assembly: ground floor rises, canopy slides, upper floor + roof drop in, glazing lights up
    gf.scale.y = 0.001 + 0.999 * ease(span(tb, 0.0, 0.7));
    canopy.scale.x = 0.001 + 0.999 * ease(span(tb, 0.45, 1.05));
    posts.forEach((p) => (p.scale.y = 0.001 + 0.999 * ease(span(tb, 0.5, 1.0))));
    const dropF = 1 - ease(span(tb, 0.65, 1.35));
    ff.position.y = 3.4 + 6 * dropF; ff.visible = tb > 0.62;
    balc.position.y = 3.4 + 6 * dropF; rail.position.y = 6 * dropF; balc.visible = rail.visible = tb > 0.62;
    const dropR = 1 - ease(span(tb, 1.0, 1.7));
    roofG.position.y = 6.6 + 7 * dropR; roofG.visible = tb > 0.98;
    fence.scale.y = 0.001 + 0.999 * ease(span(tb, 1.2, 1.7));
    trees.forEach((tr, i) => tr.scale.setScalar(0.001 + 0.999 * ease(span(tb, 1.1 + i * 0.1, 1.7 + i * 0.1))));
    const lit = mode === "badge" ? 0.5 : easeIO(span(tb, 1.5, 2.3));
    panes.forEach(({ pane }, i) => (pane.material.emissiveIntensity = lit * (1.7 + 0.5 * ((i * 37) % 7) / 7)));
    goldLine.opacity = mode === "badge" ? 0.35 : 0.9 * easeIO(span(tb, 0.2, 1.4)) * (1 - 0.55 * easeIO(span(tb, 2.4, 3.4)));

    // floor highlight (badge only)
    const hl = opts.floor ?? -1;
    hiMeshes.forEach((m, i) => {
      const on = i === hl ? easeIO(span(t, 0.35, 0.9)) * (0.75 + 0.25 * Math.sin(t * 4.2)) : 0;
      m.material.opacity = 0.42 * on; m.renderOrder = 10; hiLines[i].renderOrder = 11; hiLines[i].material.depthTest = false;
      hiLines[i].material.opacity = on;
    });

    // camera
    let ang, rad, h;
    let ly;
    if (mode === "build") { const k = easeIO(span(t, 0, 4.2)); ang = -1.0 + 0.45 * k; rad = 66 - 8 * k; h = 7 + 6 * k; ly = 16.5 - 1.2 * k; }
    else if (mode === "end") { const k = easeIO(span(t, 0, 4)); ang = -0.5 + 0.25 * span(t, 0, 4); rad = 62 - 4 * k; h = 12; ly = 12.5; }
    else { ang = -0.75 + 0.5 * easeIO(span(t, 0, 3.4)); rad = 40; h = 18; ly = 3.0; }
    camera.position.set(target.x + Math.sin(ang) * rad, h, target.z + Math.cos(ang) * rad);
    camera.lookAt(target.x, ly, target.z);
    renderer.render(scene, camera);
  }

  function ready() {
    renderer.compile(scene, camera);
    render(0);
    render(0.5);
    const gl = renderer.getContext();
    const px = new Uint8Array(4);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  }
  return { render, ready };
}
window.createHouse = createHouse;
})();
