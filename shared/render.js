// Render frames with Playwright and encode with ffmpeg.
//   node shared/render.js <ep> --scale 0.5 --fps 24 --out out/preview.mp4    (preview)
//   node shared/render.js <ep> --scale 1 --fps 30 --out out/final.mp4        (final 1080x1920)
//   node shared/render.js <ep> --stills 1,9,20 --out out/stills              (PNG stills at given seconds)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const args = process.argv.slice(2);
const EP = path.resolve(args.find((a, i) => !a.startsWith('--') && (i === 0 || !args[i - 1].startsWith('--'))) || '.');
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const scale = parseFloat(opt('scale', '1'));
const fps = parseInt(opt('fps', '30'));
const out = path.resolve(EP, opt('out', 'out/final.mp4'));
const stills = opt('stills', null);
const crf = opt('crf', scale < 1 ? '26' : '18');
const tiktok = args.includes('--tiktok');  // loudness-normalise to -14 LUFS, H.264 high profile

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: scale });
  await page.goto('file://' + path.resolve(EP, 'out/render.html'));
  await page.evaluate(() => document.fonts.ready);
  const total = await page.evaluate(() => window.TOTAL);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  if (stills) {
    fs.mkdirSync(out, { recursive: true });
    for (const s of stills.split(',')) {
      await page.evaluate(t => window.renderAt(t), parseFloat(s));
      await page.screenshot({ path: path.join(out, `still_${s}.png`) });
    }
    console.log('stills written', errors);
    await browser.close();
    return;
  }
  const W = Math.round(1080 * scale), H = Math.round(1920 * scale);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
    '-i', path.resolve(EP, 'audio/mix.wav'),
    '-vf', `scale=${W - (W % 2)}:${H - (H % 2)}`, '-c:v', 'libx264', '-preset', scale < 1 ? 'veryfast' : 'medium', '-crf', crf,
    '-pix_fmt', 'yuv420p', ...(tiktok ? ['-profile:v', 'high', '-level', '4.1', '-r', String(fps), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '44100'] : []), '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.ceil(total * fps);
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    await page.evaluate(t => window.renderAt(t), i / fps);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % (fps * 5) === 0) process.stdout.write(`frame ${i}/${n} (${((Date.now() - t0) / 1000).toFixed(0)}s)\n`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  if (errors.length) console.log('page errors:', errors.slice(0, 5));
  console.log('wrote', out);
})();
