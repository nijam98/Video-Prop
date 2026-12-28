// node render.mjs            -> out/abc-beg-kuning.mp4
// node render.mjs stills DIR t1 t2 ...  -> gambar semakan
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn, execFileSync } from 'node:child_process';
const { chromium } = createRequire(import.meta.url)('playwright');
const dir = import.meta.dirname, TL = JSON.parse(fs.readFileSync(`${dir}/timeline.json`)), FPS = TL.fps, N = Math.round(TL.total * FPS), WORKERS = +(process.env.WORKERS || 4);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/, '/index.html')); if (!f.startsWith(dir + '/') || !fs.existsSync(f)) return r.writeHead(404).end(); r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise(r => srv.listen(0, '127.0.0.1', r));
async function open() { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.error('RALAT', e.message)); p.on('console', m => m.type() === 'error' && console.error(m.text())); await p.goto(`http://127.0.0.1:${srv.address().port}/`); await p.waitForFunction('window.ready', null, { timeout: 60000 }); return [b, p]; }
const shot = async (p, t) => { await p.evaluate(t => window.seek(t), t); return p.screenshot({ type: 'jpeg', quality: 94 }); };
const [mode, out, ...ts] = process.argv.slice(2);
if (mode === 'stills') { fs.mkdirSync(out, { recursive: true }); let i = 0; await Promise.all([...Array(Math.min(WORKERS, ts.length))].map(async () => { const [b, p] = await open(); while (i < ts.length) { const k = i++; fs.writeFileSync(`${out}/${String(k).padStart(3, '0')}.jpg`, await shot(p, +ts[k])); } await b.close(); })); }
else {
  fs.mkdirSync(`${dir}/out`, { recursive: true }); let done = 0; const t0 = Date.now();
  const parts = await Promise.all([...Array(WORKERS)].map(async (_, w) => { const a = Math.floor(N * w / WORKERS), z = Math.floor(N * (w + 1) / WORKERS), f = `${dir}/out/part${w}.mp4`, [b, p] = await open();
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', FPS, '-i', '-', '-c:v', 'libx264', '-threads', '1', '-preset', 'medium', '-crf', '22', '-pix_fmt', 'yuv420p', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', f], { stdio: ['pipe', 'inherit', 'inherit'] }), end = new Promise((r, j) => ff.on('close', c => c ? j(new Error('ffmpeg ' + c)) : r()));
    for (let i = a; i < z; i++) { if (!ff.stdin.write(await shot(p, i / FPS))) await new Promise(r => ff.stdin.once('drain', r)); if (++done % 200 === 0) console.log(done, '/', N, Math.round((Date.now() - t0) / 1000) + 's'); }
    ff.stdin.end(); await end; await b.close(); return f; }));
  fs.writeFileSync(`${dir}/out/list.txt`, parts.map(f => `file '${f}'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', `${dir}/out/list.txt`, '-i', `${dir}/audio/mix.wav`, '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '44100', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', `${dir}/out/abc-beg-kuning.mp4`]);
  [...parts, `${dir}/out/list.txt`].forEach(f => fs.unlinkSync(f)); console.log('siap', Math.round((Date.now() - t0) / 1000) + 's');
}
srv.close();
