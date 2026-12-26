// node cover.js -> out/COVER-tiktok-sjkp.png dan .jpg (1080x1920)
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => { console.error(e); process.exitCode = 1; });
  await p.goto('file://' + path.join(__dirname, 'cover.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
  const f = path.join(__dirname, 'out/COVER-tiktok-sjkp');
  await p.screenshot({ path: f + '.png' }); await p.screenshot({ path: f + '.jpg', type: 'jpeg', quality: 95 });
  await b.close();
})();
