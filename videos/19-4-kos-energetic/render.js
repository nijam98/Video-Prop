const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const mode=process.argv[2],b=await chromium.launch({args:['--allow-file-access-from-files']});
const mk=async()=>{const p=await b.newPage();p.on('pageerror',e=>{console.log('ERR',e.message,(e.stack||'').split('\n')[1])});await p.goto('file://'+__dirname+'/index.html');await p.evaluate(()=>Promise.all([500,600,700].map(w=>document.fonts.load(w+' 50px F','aA±😭')).concat(document.fonts.load('50px "Noto Color Emoji"'))));await p.evaluate(()=>LOGO.decode());await p.evaluate(()=>render(27));await p.waitForTimeout(200);return p};
const grab=async(p,t,f,q)=>{const d=await p.evaluate(([t,q])=>{render(t);return cv.toDataURL('image/jpeg',q)},[t,q]);fs.writeFileSync(f,Buffer.from(d.slice(23),'base64'))};
if(mode=='s'){const p=await mk();let i=0;fs.rmSync(__dirname+'/st',{recursive:true,force:true});fs.mkdirSync(__dirname+'/st');for(const t of process.argv[3].split(','))await grab(p,+t,`${__dirname}/st/${String(i++).padStart(3,'0')}.jpg`,.8)}
else{const N=1699,K=4;fs.mkdirSync(__dirname+'/fr',{recursive:true});await Promise.all([...Array(K)].map(async(_,k)=>{const p=await mk();for(let i=k;i<N;i+=K)await grab(p,i/30,`${__dirname}/fr/${String(i).padStart(5,'0')}.jpg`,.96)}))}
await b.close()})();
