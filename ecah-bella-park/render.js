// node render.js page.html out.mp4|out.png [audio.wav] [scale] [times]
//  - times given: write PNG stills at those seconds (comma list)
//  - else: render the whole ad (window.DUR) at 30 fps through ffmpeg; scale 1 = 1080x1920, 2 = 2160x3840 (4K)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const [page, out, audio, scaleArg, times] = process.argv.slice(2);
const scale = +scaleArg || 1, FPS = 30;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: scale });
  await p.goto('file://' + path.resolve(page) + '?record');
  await p.evaluate(() => document.fonts.ready);
  const DUR = await p.evaluate(() => window.DUR);
  if (process.argv.includes('--sfx')) { console.log(JSON.stringify(await p.evaluate(() => getSfx()))); await b.close(); return; }
  if (times) {
    for (const t of times.split(',')) { await p.evaluate(t => renderAt(t), +t); await p.screenshot({ path: out.replace('.png', `-${t}.png`) }); }
    await b.close(); return;
  }
  const args = ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-'];
  if (audio && audio !== '-') args.push('-i', audio);
  args.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', scale > 1 ? 'slow' : 'medium', '-crf', scale > 1 ? '16' : '19', '-r', String(FPS));
  if (audio && audio !== '-') args.push('-c:a', 'aac', '-b:a', '192k', '-shortest');
  args.push('-t', String(DUR), '-movflags', '+faststart', out);
  const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
  const N = Math.ceil(FPS * DUR);
  for (let i = 0; i < N; i++) {
    await p.evaluate(t => renderAt(t), i / FPS);
    const buf = await p.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 150 === 0) process.stderr.write(`frame ${i}/${N}\n`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('done', out);
})();
