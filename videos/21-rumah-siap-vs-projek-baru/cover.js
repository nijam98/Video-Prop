// node cover.js  -> out/COVER-subsale-vs-projek-baru.png (1080x1920)
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => { console.error('RALAT:', e.message); process.exitCode = 1; });
  await p.goto('file://' + path.join(__dirname, 'cover.html'));
  await p.evaluate(() => Promise.all([document.fonts.load('700 40px Fredoka'), document.fonts.ready, ...[...document.images].map(i => i.decode())]));
  await p.screenshot({ path: path.join(__dirname, 'out/COVER-subsale-vs-projek-baru.png') });
  await b.close();
})();
