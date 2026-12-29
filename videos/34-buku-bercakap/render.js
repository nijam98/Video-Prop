// node render.js stills <folder> t1 t2 ...        -> PNG pada saat tertentu
// node render.js video <keluar.mp4> <audio.wav> [skala] [video lama] [bingkai mula]   skala 0.6667 = 720x1280, 1 = 1080x1920, 2 = 4K
// Dengan video lama: bingkai 0..mula-1 disalin terus. 'mula' mesti bingkai kunci dalam video lama.
// Bingkai dibahagi kepada beberapa bahagian yang dirender serentak, kemudian dicantum.
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');
const FPS = 30;

async function open(browser, scale) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: scale });
  page.on('pageerror', e => { console.error('RALAT:', e.message); process.exitCode = 1; });
  await page.addInitScript(() => { window.__CAPTURE__ = true; });
  await page.goto('file://' + path.join(__dirname, 'index.html'));
  await page.evaluate(() => Promise.all([document.fonts.load('700 40px Fredoka'), document.fonts.ready, ...[...document.images].map(i => i.decode())]));
  return page;
}

(async () => {
  const [mode, out, ...rest] = process.argv.slice(2);
  const browser = await chromium.launch();
  if (mode === 'stills') {
    const page = await open(browser, 0.5);
    fs.mkdirSync(out, { recursive: true });
    for (const [k, t] of rest.entries()) {
      await page.evaluate(x => renderAt(x), parseFloat(t));
      await page.screenshot({ path: path.join(out, `f${String(k).padStart(3, '0')}.png`) });
    }
    return browser.close();
  }
  const audio = rest[0], scale = parseFloat(rest[1] || '1'), lama = rest[2], mula = lama ? parseInt(rest[3]) : 0;
  const parts = Math.max(1, Math.min(8, os.cpus().length));
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kos-'));
  const probe = await open(browser, scale);
  const n = Math.round(await probe.evaluate(() => TOTAL) * FPS);
  await probe.close();
  const files = await Promise.all(Array.from({ length: parts }, async (_, k) => {
    const a = mula + Math.floor((n - mula) * k / parts), b = mula + Math.floor((n - mula) * (k + 1) / parts), file = path.join(tmp, `p${k}.mp4`);
    const b2 = k ? await chromium.launch() : browser, page = await open(b2, scale);
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264',
      '-preset', scale < 1 ? 'veryfast' : 'medium', '-crf', scale < 1 ? '21' : '17', '-threads', '1', '-pix_fmt', 'yuv420p', file], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = a; i < b; i++) {
      await page.evaluate(x => renderAt(x), i / FPS);
      const buf = await page.screenshot({ type: 'jpeg', quality: 93 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    }
    ff.stdin.end();
    await new Promise(r => ff.on('close', r));
    if (k) await b2.close();
    return file;
  }));
  await browser.close();
  if (lama) { const p = path.join(tmp, 'lama.mp4'); execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', lama, '-an', '-c:v', 'copy', '-frames:v', String(mula), p]); files.unshift(p); }
  // naikkan kelantangan secara rata ke -14 LUFS (bukan loudnorm dinamik) supaya babak sedih kekal lebih perlahan
  const ukur = require('child_process').spawnSync('ffmpeg', ['-hide_banner', '-i', audio, '-af', 'ebur128', '-f', 'null', '-']).stderr.toString();
  const naik = (-14 - parseFloat(ukur.split('Integrated loudness')[1].match(/I:\s*(-?[\d.]+)/)[1])).toFixed(2);
  const list = path.join(tmp, 'list.txt');
  fs.writeFileSync(list, files.map(x => `file '${x}'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-i', audio, '-c:v', 'copy',
    '-af', `volume=${naik}dB,aresample=176400,alimiter=limit=0.74:level=false:attack=2:release=60,aresample=44100`, '-ar', '44100', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], { stdio: 'inherit' });
  fs.rmSync(tmp, { recursive: true });
  console.log('siap', out, n, 'bingkai');
})();
