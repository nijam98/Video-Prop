// node src/render.mjs still 0.3,1.5 out/      -> gambar pegun
// node src/render.mjs video out.mp4 [workers] [dari] [hingga] -> video penuh, atau julat frame tanpa audio
import { createRequire } from 'node:module'; import { existsSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'; import { spawn } from 'node:child_process'; import path from 'node:path'; import { once } from 'node:events';
const root = path.resolve(import.meta.dirname, '..'); const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }
const { build } = await import(require.resolve('esbuild', { paths: [root] }));
const uri = (f, m) => `data:${m};base64,${readFileSync(f).toString('base64')}`; const nm = path.join(root, 'node_modules/@fontsource');
const timeline = JSON.parse(readFileSync(path.join(root, 'timeline.json'))); const env = JSON.parse(readFileSync(path.join(root, 'audio/env.json')));
const wf = path.join(root, 'audio/words.json'); const words = existsSync(wf) ? JSON.parse(readFileSync(wf)) : {};
const js = (await build({ entryPoints: [path.join(root, 'src/main.js')], bundle: true, write: false, format: 'iife', nodePaths: [path.join(root, 'node_modules')] })).outputFiles[0].text;
const ff = (n, w, st, f) => `@font-face{font-family:"${n}";font-weight:${w};font-style:${st};src:url(${uri(path.join(nm, f), 'font/woff2')})}`;
const css = [ff('Lilita One', 400, 'normal', 'lilita-one/files/lilita-one-latin-400-normal.woff2'), ff('Playfair Display', 700, 'normal', 'playfair-display/files/playfair-display-latin-700-normal.woff2'), ff('Playfair Display', 600, 'italic', 'playfair-display/files/playfair-display-latin-600-italic.woff2'), ff('Fredoka', 600, 'normal', 'fredoka/files/fredoka-latin-600-normal.woff2')].join('');
const data = { timeline, env, words, bottle: uri(path.join(root, 'assets/bottle.png'), 'image/png'), set: uri(path.join(root, 'assets/set.png'), 'image/png') };
async function page() {
  const b = await pw.chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await b.newPage(); p.setDefaultTimeout(0);
  p.on('pageerror', (e) => { console.error('PAGE', e.message); process.exitCode = 1; }); p.on('console', (m) => { if (m.type() === 'error') console.error(m.text().slice(0, 400)); });
  await p.setContent(`<style>${css}</style><body></body>`); await p.evaluate((d) => { window.DATA = d; }, data); await p.addScriptTag({ content: js }); await p.evaluate(() => window.ready); return { b, p };
}
const [mode, a1, a2, F0 = 0, F1] = process.argv.slice(2); const N = Math.round(timeline.duration * timeline.fps); const jpg = (s) => Buffer.from(s.split(',')[1], 'base64');
if (mode === 'still') { mkdirSync(a2, { recursive: true }); const { b, p } = await page(); for (const t of a1.split(',')) writeFileSync(path.join(a2, `s_${Number(t).toFixed(2).padStart(5, '0')}.jpg`), jpg(await p.evaluate((n) => window.renderFrame(n), Math.round(t * timeline.fps)))); await b.close(); } else {
  const K = Number(a2 ?? 4), tmp = a1 + '.parts'; mkdirSync(tmp, { recursive: true }); const parts = []; const t0 = Date.now(); let done = 0;
  await Promise.all(Array.from({ length: K }, async (_, k) => {
    const A = Number(F0), Z = Number(F1 ?? N), from = A + Math.floor(((Z - A) * k) / K), to = A + Math.floor(((Z - A) * (k + 1)) / K), f = path.resolve(tmp, `p${k}.mp4`); parts[k] = f; const { b, p } = await page();
    const e = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(timeline.fps), '-i', '-', '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-threads', '1', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', f], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let n = from; n < to; n++) { if (!e.stdin.write(jpg(await p.evaluate((i) => window.renderFrame(i), n)))) await once(e.stdin, 'drain'); if (++done % 150 === 0) console.log(`${done}/${N} ${((Date.now() - t0) / 1000) | 0}s`); }
    e.stdin.end(); await once(e, 'close'); await b.close();
  }));
  writeFileSync(path.join(tmp, 'l.txt'), parts.map((f) => `file '${f}'`).join('\n'));
  const x = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'l.txt'), '-i', path.join(root, 'audio/mix.wav'), ...(Number(F0) ? ['-map', '0:v'] : []), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', a1], { stdio: 'inherit' }); const [code] = await once(x, 'close'); if (code) process.exit(code); rmSync(tmp, { recursive: true }); console.log('siap', a1);
}
