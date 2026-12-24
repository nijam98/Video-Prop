// node render.js frames T1,T2 out.png-prefix | node render.js video N out.mp4   (N proses serentak)
// SKILL_ASSETS = folder assets skill stick-animation; FONT = woff2; B = folder storyboard/timeline
const fs=require('fs'),path=require('path'),{spawn}=require('child_process'),{chromium}=require('playwright');
const A=process.env.SKILL_ASSETS,B=process.env.B,FPS=30;
const sb=JSON.parse(fs.readFileSync(path.join(B,'storyboard.json'))),tl=JSON.parse(fs.readFileSync(path.join(B,'timeline.json')));
const lib=JSON.parse(fs.readFileSync(path.join(A,'library.json')));
lib.stage={width:720,height:1280,ground:820};
Object.assign(lib.styles[sb.style],sb.style_overrides,{font:"'Baloo 2'",weight:700,charW:.54});
const faces=[700,800].map(w=>`@font-face{font-family:'Baloo 2';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(process.env.FONT.replace('WGT',w)).toString('base64')})}`).join('');
const html=`<style>${faces}body{margin:0;background:#0c2348}svg{display:block}</style><svg id=s viewBox="0 0 720 1280" width=1080 height=1920><g id=bg></g><g transform="translate(0 55)"><g id=fg></g><g id=cap></g></g></svg><p style="position:absolute;opacity:0;font:700 9px 'Baloo 2'">a<b style="font-weight:800">b</b></p>`;
async function page(br){const p=await br.newPage({viewport:{width:1080,height:1920}});await p.setContent(html);await p.addScriptTag({content:fs.readFileSync(path.join(A,'runtime.js'),'utf8')});
 await p.evaluate(async d=>{await document.fonts.ready;window.D=d;const $=i=>document.getElementById(i);$('bg').innerHTML=StickRT.background(d.lib,d.sb.style);
  const e=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  window.go=T=>{const l=StickRT.locate(d.sb,T);$('fg').innerHTML=StickRT.frame(d.sb,d.lib,d.sb.style,l.index,l.t,{T});
   const c=d.tl.caps.find(c=>T>=c.s-.04&&T<c.e-.04);let h='';
   if(c){const k=1+.08*Math.max(0,1-(T-c.s)/.12);h=`<text transform="translate(345 935) scale(${k})" text-anchor=middle dominant-baseline=central font-family="'Baloo 2'" font-weight=800 font-size=52 stroke="#06142c" stroke-width=12 stroke-linejoin=round paint-order=stroke>`+c.words.map((w,i)=>{const n=c.words[i+1];const on=T>=w.s-.04&&(!n||T<n.s-.04);return `<tspan fill="${on?'#f4c430':'#ffffff'}">${e(w.w)}</tspan>`}).join(' ')+'</text>'}
   $('cap').innerHTML=h;}},{sb,tl,lib});return p}
(async()=>{const [m,a,out]=process.argv.slice(2);
 if(m==='frames'){const br=await chromium.launch(),p=await page(br);for(const t of a.split(',')){await p.evaluate(t=>go(t),+t);await p.screenshot({path:`${out}${(+t).toFixed(1).padStart(4,'0')}.png`})}await br.close();return}
 const N=+a,F=Math.round(tl.total*FPS),t0=Date.now();
 await Promise.all([...Array(N).keys()].map(async n=>{const br=await chromium.launch(),p=await page(br);
  const s=Math.floor(F*n/N),e=Math.floor(F*(n+1)/N);
  const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate',FPS,'-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709:out_range=tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-threads','1',`${out}.${n}.mp4`],{stdio:['pipe','inherit','inherit']});
  for(let i=s;i<e;i++){await p.evaluate(t=>go(t),i/FPS);const b=await p.screenshot({type:'jpeg',quality:95});if(!ff.stdin.write(b))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();await new Promise((r,j)=>ff.on('close',c=>c?j(c):r()));await br.close()}));
 fs.writeFileSync(out+'.txt',[...Array(N).keys()].map(n=>`file '${path.resolve(out)}.${n}.mp4'`).join('\n'));console.log('frames',F,'saat',(Date.now()-t0)/1000)})().catch(e=>{console.error(e);process.exit(1)});
