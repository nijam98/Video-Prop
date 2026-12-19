const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (const n of process.argv.slice(3)) {
    await p.goto('file://' + process.argv[2] + '/html/' + n + '.html');
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(400);
    await p.screenshot({ path: process.argv[2] + '/out/' + n + '_poster.png' });
  }
  await b.close();
})();
