const {chromium}=require('playwright');const fs=require('fs');
const pin='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>'.replace('5.500','5.5');
const loc=`<div class="loc">${pin}Taman Pinang Ceria, Bukit Pinang</div>`;
const top=(y,...l)=>`<div class="blk" style="top:${y}px">${l.map(([c,s,t])=>`<div class="h ${c}" style="font-size:${s}px">${t}</div>`).join('')}</div>`;
const bot=(y,x)=>`<div class="blk" style="top:${y}px">${x}${loc}</div>`;
const P={
1:['#FFD02E',top(290,['a',300,'BEBAS'],['k',300,'BANJIR'])+bot(1130,'<div class="q" style="font-size:56px">Hujan lebat pun, tidur lena</div>')],
2:['#FF6A3D',top(300,['a',250,'TAK HADAP'],['k',210,'RUMAH JIRAN'])+bot(1130,'<div class="h w" style="font-size:136px">OPEN FACING</div>')],
3:['#B9F24B',top(290,['a',250,'1,400 SQFT'],['k',210,'SETINGKAT JE'])+bot(1130,'<div class="h w" style="font-size:128px">3 BILIK 2 TANDAS</div>')],
4:['#5CCBFF',top(290,['a',230,'LPPSA BOLEH'],['k',240,'SJKP BOLEH'])+bot(1130,'<div class="h w" style="font-size:124px">BERNIAGA PUN BOLEH</div>')]};
(async()=>{const b=await chromium.launch();
await Promise.all(Object.entries(P).map(async([n,[acc,h]])=>{const p=await b.newPage({viewport:{width:1080,height:1920}});
fs.writeFileSync(`p${n}.html`,`<meta charset=utf-8><style>@font-face{font-family:A;src:url(archivo.woff2);font-weight:100 900;font-stretch:62% 125%}*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;background:url(p${n}.jpg) center/cover;font-family:A;position:relative;overflow:hidden}.blk{position:absolute;left:100px;width:800px;display:flex;flex-direction:column;align-items:flex-start}.h{font-weight:900;font-stretch:62%;line-height:.86;padding:22px 26px 30px;white-space:nowrap}.a{background:${acc};color:#14171A}.k{background:#14171A;color:#fff}.w{background:#fff;color:#14171A}.q{background:#14171A;color:#fff;font-weight:800;font-stretch:88%;font-size:52px;padding:18px 28px 21px;white-space:nowrap}.loc{margin-top:22px;background:#fff;color:#14171A;font-weight:700;font-size:38px;padding:13px 24px;border-radius:12px;display:flex;gap:12px;align-items:center;white-space:nowrap}svg{width:42px;height:42px}</style>${h}`);
await p.goto('file://'+__dirname+`/p${n}.html`);await p.evaluate(()=>document.fonts.ready);
await p.evaluate(()=>document.querySelectorAll('.h').forEach(e=>{const m=800;if(e.offsetWidth>m){const f=parseFloat(getComputedStyle(e).fontSize);e.style.fontSize=Math.floor(f*(m-52)/(e.offsetWidth-52))+'px'}}));
await p.screenshot({path:`poster${n}.png`})}));await b.close()})();
