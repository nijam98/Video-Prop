// node cover.js <keluar.png>
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => { console.error(e.message); process.exitCode = 1; });
  await p.goto('file://' + path.join(__dirname, 'cover.html'));
  await p.evaluate(() => Promise.all([document.fonts.load('700 40px Fredoka'), document.fonts.ready]));
  await p.waitForTimeout(300);
  await p.screenshot({ path: process.argv[2] }); await b.close();
})();
