const { chromium } = require('playwright');
const fs = require('fs'); const { spawn } = require('child_process');
const [A, sbPath, audio, out, fpsArg, onlyT] = process.argv.slice(2);
const fps = +fpsArg || 30;
const sb = JSON.parse(fs.readFileSync(sbPath)); const lib = JSON.parse(fs.readFileSync(A + '/library.json'));
const st = lib.styles[sb.style];
const html = `<!DOCTYPE html><html><head><style>
html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:${st.bg};font-family:${st.font};color:${st.ink}}
#h{position:absolute;top:170px;width:100%;text-align:center;font-size:84px;font-weight:900;line-height:1.05;letter-spacing:1px}
#h span{color:${st.accent}}
#stage{position:absolute;top:520px;left:0;width:1080px;height:608px}
#cap{position:absolute;top:1230px;left:70px;right:70px;text-align:center;font-size:60px;font-weight:800;line-height:1.25}
#ft{position:absolute;bottom:120px;width:100%;text-align:center;font-size:34px;opacity:.6}
</style></head><body>
<div id="h">CARA JADI JUTAWAN<br><span>DALAM 1 HARI</span></div>
<svg id="stage" viewBox="0 0 1280 720"><g id="bg"></g><g id="fg"></g></svg>
<div id="cap"></div><div id="ft">*Video lawak semata-mata 😂</div>
<script>${fs.readFileSync(A + '/runtime.js', 'utf8')}</script></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html);
  await p.evaluate(([sb, lib]) => { window.SB = sb; window.LIB = lib; document.getElementById('bg').innerHTML = StickRT.background(lib, sb.style); }, [sb, lib]);
  const total = sb.scenes.reduce((s, x) => s + x.duration, 0);
  const draw = T => p.evaluate(T => { const loc = StickRT.locate(SB, Math.min(T, StickRT.total(SB) - 0.001));
    document.getElementById('fg').innerHTML = StickRT.frame(SB, LIB, SB.style, loc.index, loc.t, { T });
    document.getElementById('cap').textContent = SB.scenes[loc.index].caption || ''; }, T);
  if (onlyT) { for (const t of onlyT.split(',')) { await draw(+t); await p.screenshot({ path: out.replace('.png', `-${t}.png`) }); } await b.close(); return; }
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-i', audio,
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '20', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.round(total * fps);
  for (let i = 0; i < n; i++) { await draw(i / fps); const buf = await p.screenshot({ type: 'jpeg', quality: 92 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('frames', n);
})();
