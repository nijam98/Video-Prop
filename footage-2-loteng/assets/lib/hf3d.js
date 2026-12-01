/* HF3D — small deterministic Three.js props for the property overlays.
   Every prop returns render(t) where t is seconds since the card started.
   No clocks, no randomness: each frame is a pure function of t. */
(function () {
  const GOLD = 0xf4b942;

  function renderer(canvas) {
    const w = +canvas.dataset.w, h = +canvas.dataset.h;
    const r = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
    r.setPixelRatio(2);
    r.setSize(w, h, false);
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.0;
    r.setClearColor(0x000000, 0);
    return { r, w, h };
  }

  function lights(scene) {
    scene.add(new THREE.HemisphereLight(0xe6eeff, 0x2c2620, 1.1));
    const key = new THREE.DirectionalLight(0xffe0b0, 2.4); // warm key
    key.position.set(3.5, 5, 4.5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x9cc2ff, 1.4); // cool rim
    rim.position.set(-4, 3, -3.5);
    scene.add(rim);
  }

  function softShadow(radius, strength) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    const grd = g.createRadialGradient(64, 64, 4, 64, 64, 64);
    grd.addColorStop(0, `rgba(0,0,0,${strength})`);
    grd.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(radius * 2, radius * 2),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
    );
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.002;
    return m;
  }

  // Hip roof as flat-shaded triangles.
  function hipRoof(w, d, h, over) {
    const x = w / 2 + over, z = d / 2 + over;
    const rx = Math.max(0.02, x - z * 0.9);
    const A = [-x, 0, z], B = [x, 0, z], C = [x, 0, -z], D = [-x, 0, -z];
    const R1 = [-rx, h, 0], R2 = [rx, h, 0];
    const tris = [A, B, R2, A, R2, R1, C, D, R1, C, R1, R2, B, C, R2, D, A, R1, A, D, C, A, C, B];
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(tris.flat(), 3));
    g.computeVertexNormals();
    return g;
  }

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const expoOut = (v) => (v >= 1 ? 1 : 1 - Math.pow(2, -10 * v));

  /* A semi-detached single-storey house: two mirrored units, white walls,
     slate hip roofs, dark carport frame — echoing the real house in the clip. */
  function house(canvas) {
    const { r, w, h } = renderer(canvas);
    const scene = new THREE.Scene();
    lights(scene);
    const cam = new THREE.PerspectiveCamera(28, w / h, 0.1, 100);
    cam.position.set(4.6, 2.9, 5.6);
    cam.lookAt(0, 0.62, 0);

    const wall = new THREE.MeshStandardMaterial({ color: 0xf4f3ef, roughness: 0.75 });
    const roofM = new THREE.MeshStandardMaterial({ color: 0x4a5262, roughness: 0.55, flatShading: true });
    const dark = new THREE.MeshStandardMaterial({ color: 0x3a404b, roughness: 0.6 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x27303b, roughness: 0.25, metalness: 0.3 });
    const gold = new THREE.MeshStandardMaterial({ color: GOLD, roughness: 0.45, metalness: 0.5 });

    const grp = new THREE.Group();
    scene.add(grp);
    grp.add(softShadow(2.3, 0.38));

    [-1, 1].forEach((side) => {
      const u = new THREE.Group();
      u.position.x = side * 0.62;
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.95, 1.7), wall);
      body.position.y = 0.475;
      u.add(body);
      const roof = new THREE.Mesh(hipRoof(1.24, 1.7, 0.5, 0.1), roofM);
      roof.position.y = 0.95;
      u.add(roof);
      // carport frame
      const beam = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.09, 0.07), dark);
      beam.position.set(0, 0.9, 1.33);
      u.add(beam);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.9, 0.08), dark);
      post.position.set(side * 0.58, 0.45, 1.33);
      u.add(post);
      const slab = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.04, 0.5), dark);
      slab.position.set(0, 0.93, 1.1);
      u.add(slab);
      // windows + door on the front face
      [-0.32, 0.18].forEach((wx) => {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.32), glass);
        win.position.set(side * wx, 0.55, 0.851);
        u.add(win);
      });
      const door = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.56), dark);
      door.position.set(side * -0.05, 0.28, 0.851);
      u.add(door);
      grp.add(u);
    });
    // thin gold party-wall line: marks the "semi-D" split
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.96, 1.72), gold);
    line.position.y = 0.48;
    grp.add(line);

    return function render(t) {
      const intro = expoOut(clamp01(t / 0.9));
      grp.scale.setScalar(0.55 + 0.45 * intro);
      grp.position.y = -0.35 * (1 - intro);
      grp.rotation.y = -0.95 + 0.62 * intro + 0.11 * t; // dive in, then a slow turn
      r.render(scene, cam);
    };
  }

  /* A location pin that drops onto a ring, settles with a damped bounce. */
  function pin(canvas) {
    const { r, w, h } = renderer(canvas);
    const scene = new THREE.Scene();
    lights(scene);
    const cam = new THREE.PerspectiveCamera(30, w / h, 0.1, 100);
    cam.position.set(0, 2.2, 5.2);
    cam.lookAt(0, 0.85, 0);

    const gold = new THREE.MeshStandardMaterial({ color: GOLD, roughness: 0.42, metalness: 0.55 });
    const white = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
    const p = new THREE.Group();
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 40, 28), gold);
    head.position.y = 1.3;
    p.add(head);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.95, 40), gold);
    tip.rotation.x = Math.PI;
    tip.position.y = 0.62;
    p.add(tip);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), white);
    dot.position.set(0, 1.32, 0.36);
    p.add(dot);
    scene.add(p);

    const ringM = new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0.8, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.34, 0.42, 48), ringM);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.01;
    scene.add(ring);
    const sh = softShadow(0.8, 0.45);
    scene.add(sh);

    const LAND = 0.42;
    return function render(t) {
      let y;
      if (t < LAND) {
        const k = t / LAND;
        y = 2.4 * (1 - k * k);
      } else {
        const s = t - LAND;
        y = 0.32 * Math.exp(-7 * s) * Math.abs(Math.sin(8.5 * s));
      }
      p.position.y = y;
      p.rotation.y = 0.9 * t - 0.4;
      const s = Math.max(0, t - LAND);
      const rs = 1 + 1.6 * clamp01(s / 1.1);
      ring.scale.set(rs, rs, rs);
      ringM.opacity = t < LAND ? 0 : 0.85 * (1 - clamp01(s / 1.1));
      const shs = 0.55 + 0.45 * clamp01(1 - y / 2.4);
      sh.scale.set(shs, shs, shs);
      r.render(scene, cam);
    };
  }

  window.HF3D = { house, pin };
})();
