// node render.js frames <dir> t1 t2 ...   |   node render.js video <out.mp4> <voice.wav> <music.mp3>
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs'),path=require('path'),http=require('http'),os=require('os');
const FPS=30,DUR=57,[,,mode,out,...rest]=process.argv;
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const f=path.join(__dirname,path.normalize(decodeURIComponent(q.url.split('?')[0])));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)})});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const url=`http://127.0.0.1:${srv.address().port}/scene.html`;
  const open=async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error('PAGE',e.message);process.exitCode=1});await p.goto(url);await p.evaluate(()=>window.ready);return[b,p]};
  const shot=async(p,t)=>Buffer.from((await p.evaluate(t=>{draw(t);return cv.toDataURL('image/jpeg',.95)},t)).slice(23),'base64');
  if(mode==='frames'){fs.mkdirSync(out,{recursive:true});const[b,p]=await open();for(const t of rest)fs.writeFileSync(`${out}/${(+t).toFixed(2).padStart(5,'0')}.jpg`,await shot(p,+t));await b.close()}
  else{const N=4,F=FPS*DUR,tmp=fs.mkdtempSync(path.join(os.tmpdir(),'stick-'));
    await Promise.all(Array.from({length:N},async(_,n)=>{const[b,p]=await open(),a=Math.floor(F*n/N),z=Math.floor(F*(n+1)/N);
      const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-threads','1','-pix_fmt','yuv420p',`${tmp}/${n}.mp4`],{stdio:['pipe','inherit','inherit']});
      for(let i=a;i<z;i++)if(!ff.stdin.write(await shot(p,i/FPS)))await new Promise(r=>ff.stdin.once('drain',r));
      ff.stdin.end();await new Promise((r,j)=>ff.on('close',c=>c?j(Error('ffmpeg '+c)):r()));await b.close()}));
    fs.writeFileSync(`${tmp}/l.txt`,Array.from({length:N},(_,n)=>`file '${n}.mp4'`).join('\n'));
    execFileSync('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',`${tmp}/l.txt`,'-i',rest[0],'-i',rest[1],'-filter_complex',
      `[1:a]highpass=f=75,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=160:makeup=2,aresample=44100,pan=stereo|c0=c0|c1=c0,apad,atrim=0:${DUR},asplit[v][k];[2:a]atrim=0:${DUR},volume=0.42,afade=t=in:d=0.6,afade=t=out:st=${DUR-2.2}:d=2.2[m];[m][k]sidechaincompress=threshold=0.05:ratio=3:attack=60:release=500[d];[v][d]amix=2:normalize=0,loudnorm=I=-14:TP=-2:LRA=11,aresample=44100[a]`,
      '-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-t',DUR,'-movflags','+faststart',out],{stdio:'inherit'});fs.rmSync(tmp,{recursive:true})}
  srv.close()})().catch(e=>{console.error(e);process.exit(1)});
