// node cover.js  ->  out/COVER-4-kos.png (1080x1920)
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']}),p=await b.newPage();
p.on('pageerror',e=>{console.error(e);process.exitCode=1});
await p.goto('file://'+__dirname+'/cover.html');await p.evaluate(()=>document.fonts.load('700 50px F'));await p.evaluate(()=>LOGO.decode());
const d=await p.evaluate(()=>{cover();return cv.toDataURL('image/png')});fs.mkdirSync(__dirname+'/out',{recursive:true});
fs.writeFileSync(__dirname+'/out/COVER-4-kos.png',Buffer.from(d.split(',')[1],'base64'));await b.close()})();
