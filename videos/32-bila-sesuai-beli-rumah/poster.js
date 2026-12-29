// node cover.js <cover.html> <keluar.png>
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => { console.error(e.message); process.exitCode = 1; });
  await p.goto('file://' + path.resolve(process.argv[2]));
  await p.evaluate(async () => { await document.fonts.load('700 40px Fredoka'); document.getElementById('c').innerHTML = lukis(); await Promise.all([...document.querySelectorAll('image')].map(i => { const m = new Image(); m.src = i.getAttribute('href'); return m.decode(); })); });
  await p.waitForTimeout(150);
  await p.screenshot({ path: process.argv[3] }); await b.close();
})();
