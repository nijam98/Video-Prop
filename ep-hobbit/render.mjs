// Usage: node render.mjs [stills <frame,frame,...>] | [video]
// Serves this folder over HTTP, drives index.html in headless Chromium, writes JPEG frames.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.woff': 'font/woff', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const p = path.join(dir, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(dir) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
}).listen(0);
const port = server.address().port;

const mode = process.argv[2] || 'video';
const FMT = process.env.FMT || 'jpeg'; // FMT=png for the final master
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('console', m => { if (m.type() === 'error') console.error('[page]', m.text()); });
page.on('pageerror', e => console.error('[pageerror]', e.message));
await page.goto(`http://localhost:${port}/index.html`);
await page.waitForFunction(() => window.ready !== undefined);
await page.evaluate(() => window.ready);
const total = await page.evaluate(() => window.TOTAL_FRAMES);

const outDir = path.join(dir, mode === 'video' ? 'frames' : 'stills');
fs.mkdirSync(outDir, { recursive: true });
const frames = mode === 'stills' ? process.argv[3].split(',').map(Number) : [...Array(total).keys()];
const t0 = Date.now();
for (const f of frames) {
  const url = await page.evaluate(([f, fmt]) => window.renderFrame(f, 0.95, fmt), [f, FMT]);
  fs.writeFileSync(path.join(outDir, `${String(f).padStart(4, '0')}.${FMT === 'png' ? 'png' : 'jpg'}`), Buffer.from(url.split(',')[1], 'base64'));
  if (f % 48 === 0) console.log(`frame ${f}/${total} ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}
console.log('done', frames.length, 'frames in', ((Date.now() - t0) / 1000).toFixed(1), 's');
await browser.close(); server.close();
