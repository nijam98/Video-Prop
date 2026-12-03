(function () {
  function boot() {
    const cfg = window.__house3dCfg;
    if (!cfg || window.__house3dBooted) return;
    window.__house3dBooted = true;
    let inst = [];
    try {
      inst = cfg.map((c) => ({ ...c, h: window.createHouse(document.getElementById(c.id), { mode: c.mode, floor: c.floor }) }));
      for (const i of inst) i.h.ready();
    } catch (err) { console.error("house3d setup failed", err); }
    window.__house3dDraw = (t) => {
      for (const i of inst) {
        const lt = t - i.start;
        if (lt >= -0.05 && lt < i.dur + 0.05) i.h.render(Math.max(0, lt));
      }
    };
    window.__house3dDraw(window.__house3dLastT || 0);
    if (window.__house3dResolve) window.__house3dResolve();
  }
  window.__house3dBoot = boot;
  boot();
})();
