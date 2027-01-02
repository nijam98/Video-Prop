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

const V = process.argv[2];
async function open(browser, scale) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: scale });
  page.on('pageerror', e => { console.error('RALAT:', e.message); process.exitCode = 1; });
  await page.addInitScript(() => { window.__CAPTURE__ = true; });
  await page.goto('file://' + path.join(__dirname, 'index.html') + '?v=' + V);
  await page.evaluate(() => Promise.all([document.fonts.load('700 40px Fredoka'), document.fonts.ready, ...[...document.images].map(i => i.decode())]));
  return page;
}

(async () => {
  const [mode, out, ...rest] = process.argv.slice(3);
  const browser = await chromium.launch();
  if (mode === 'cover') {                       // node render.js <v> cover <keluar.png>
    const p = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
    p.on('pageerror', e => { console.error('RALAT:', e.message); process.exitCode = 1; });
    await p.addInitScript(() => { window.__CAPTURE__ = true; });
    await p.goto('file://' + path.join(__dirname, 'index.html') + '?v=' + V + '&cover=1');
    await p.evaluate(async () => { await document.fonts.load('700 40px Fredoka'); document.body.innerHTML = `<svg style="display:block;width:1080px;height:1920px" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">${COVER()}</svg>`; await Promise.all([...document.querySelectorAll('image')].map(i => { const m = new Image(); m.src = i.getAttribute('href'); return m.decode(); })); });
    await p.waitForTimeout(150); await p.screenshot({ path: out }); return browser.close();
  }
  if (mode === 'semak') {                       // helaian semakan: node render.js <v> semak <folder>
    const page = await open(browser, 0.3); fs.mkdirSync(out, { recursive: true });
    const T = await page.evaluate(() => SEMAK);
    for (const [k, t] of T.entries()) { await page.evaluate(x => renderAt(x), t); await page.screenshot({ path: path.join(out, `f${String(k).padStart(3, '0')}.png`) }); }
    return browser.close();
  }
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
  const list = path.join(tmp, 'list.txt');
  fs.writeFileSync(list, files.map(x => `file '${x}'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-i', audio, '-c:v', 'copy',
    '-af', 'loudnorm=I=-14:TP=-2:LRA=9,aresample=176400,alimiter=limit=0.74:level=false:attack=2:release=60,aresample=44100', '-ar', '44100', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], { stdio: 'inherit' });
  fs.rmSync(tmp, { recursive: true });
  console.log('siap', out, n, 'bingkai');
})();
