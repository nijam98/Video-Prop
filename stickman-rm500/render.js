// Usage:
//   node render.js stills <outdir> t1 t2 ...      -> PNG frames at given seconds
//   node render.js video <out.mp4> [fps]           -> silent MP4 (1080x1920)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

(async () => {
  const [mode, out, ...rest] = process.argv.slice(2);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.addInitScript(() => { window.__CAPTURE__ = true; });
  await page.goto('file://' + path.join(__dirname, 'scene.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all([document.fonts.load('700 40px Fredoka'), document.fonts.load('40px "Noto Color Emoji"')]));
  const frame = await page.$('#frame');

  if (mode === 'stills') {
    fs.mkdirSync(out, { recursive: true });
    for (const t of rest) {
      await page.evaluate(tt => renderAt(tt), parseFloat(t));
      await frame.screenshot({ path: path.join(out, `t${String(t).padStart(5, '0')}.png`) });
    }
  } else if (mode === 'video') {
    const fps = parseInt(rest[0] || '30', 10);
    const total = await page.evaluate(() => window.TOTAL);
    const n = Math.round(total * fps);
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < n; i++) {
      await page.evaluate(tt => renderAt(tt), i / fps);
      const buf = await frame.screenshot({ type: 'jpeg', quality: 95 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 60 === 0) process.stdout.write(`frame ${i}/${n}\n`);
    }
    ff.stdin.end();
    await new Promise(r => ff.on('close', r));
  }
  await browser.close();
})();
