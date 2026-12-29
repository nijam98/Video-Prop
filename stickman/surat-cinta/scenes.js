// Babak, kapsyen dan masa. Semua masa ikut timing.json (suara).
let TM;const GY=1210;
const CUT=[0,5.45,12.26,20.33,27.63,34.42,43.29,48.71,57];
function sky(a,b,st=1){const q=g.createLinearGradient(0,0,0,1920);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(-200,-200,1480,2320);
  if(st)for(let i=0;i<70;i++){g.globalAlpha=st*(.25+.55*Math.abs(Math.sin(T*(.5+h(i))+i)));g.fillStyle=INK;g.beginPath();g.arc(h(i+3)*1080,h(i+90)*900,1.5+h(i+7)*2.4,0,7);g.fill()}g.globalAlpha=1}
function floor(c='#0C1129',y=GY){g.fillStyle=c;g.fillRect(-200,y,1480,900);ln([[-60,y],[300,y+2],[700,y-2],[1140,y]],MUTE,6)}
function cam(z,x,y,f){g.save();g.translate(540,900);g.scale(z,z);g.translate(-x,-y);f();g.restore()}
function shelf(x,y,w=250){ln([[x-w/2,y],[x+w/2,y]],'#C08A4E',15);ln([[x-w/2+34,y+8],[x-w/2+34,y+46]],'#C08A4E',9);ln([[x+w/2-34,y+8],[x+w/2-34,y+46]],'#C08A4E',9)}
function web(x,y,a){g.globalAlpha=a;for(let i=0;i<4;i++)ln([[x,y],[x-130*Math.cos(i*.5),y+130*Math.sin(i*.5)]],'#AEB6D6',2.2,.6);for(const r of[45,80,115])ln([0,1,2,3].map(i=>[x-r*Math.cos(i*.5),y+r*Math.sin(i*.5)]),'#AEB6D6',2.2,.6);g.globalAlpha=1}
function windowRain(x,y){poly([[x-150,y-190],[x+150,y-190],[x+150,y+190],[x-150,y+190]],'#0A1030',INK,9);g.save();g.beginPath();g.rect(x-144,y-184,288,368);g.clip();glow(x+60,y-90,170,.8,'200,215,255');ell(x+60,y-90,42,42,'#E8ECFA',null);
  g.strokeStyle='#8FB0DE';g.lineWidth=3;for(let i=0;i<46;i++){const k=(T*(1.1+h(i)*.5)+h(i+40))%1,X=x-160+h(i+9)*340-k*40,Y=y-210+k*430;g.globalAlpha=.55;g.beginPath();g.moveTo(X,Y);g.lineTo(X-5,Y+30);g.stroke()}g.globalAlpha=1;g.restore();
  ln([[x,y-190],[x,y+190]],INK,7);ln([[x-150,y],[x+150,y]],INK,7);ln([[x-172,y+196],[x+172,y+196]],INK,11)}
function tree(x,y,s,k){at(x,y,s,0,()=>{ln([[0,0],[-6,-120],[4,-230]],'#8A6A4A',18);ln([[2,-150],[60,-240]],'#8A6A4A',10);ln([[0,-170],[-62,-250]],'#8A6A4A',10);ln([[4,-225],[14,-310]],'#8A6A4A',9);
  for(let i=0;i<34;i++){if(h(i+2)<k)continue;const a=h(i)*6.28,r=40+h(i+50)*95;g.fillStyle=h(i+5)>.5?'#D8874A':'#C06A3C';g.beginPath();g.ellipse(Math.cos(a)*r,-285+Math.sin(a)*r*.7,15,9,a,0,7);g.fill()}})}
function petals(n,c,x0,x1,y0,y1){for(let i=0;i<n;i++){const k=(T*(.13+h(i)*.08)+h(i+20))%1,X=lp(x0,x1,h(i+31))+Math.sin(T*1.3+i)*36,Y=lp(y0,y1,k);g.globalAlpha=Math.sin(k*Math.PI);g.fillStyle=c;g.beginPath();g.ellipse(X,Y,11,6,T+i,0,7);g.fill()}g.globalAlpha=1}
function motes(n,x,y,w,ht,a=1){for(let i=0;i<n;i++){const k=(T*(.12+h(i)*.12)+h(i+60))%1;g.globalAlpha=a*Math.sin(k*Math.PI)*.9;g.fillStyle=GOLD;g.beginPath();g.arc(x+(h(i+8)-.5)*w+Math.sin(T+i)*20,y-k*ht,2+h(i+4)*4,0,7);g.fill()}g.globalAlpha=1}
const KOP={kop:1};
const HOLD=mix(STAND,{hl:[92,-330],hr:[98,-318]},1),KISS=mix(STAND,{hl:[54,-420],hr:[70,-410],head:.22,eye:0,mouth:.5,brow:.2},1),EMB=mix(STAND,{hl:[34,-330],hr:[24,-350],head:.3,eye:0,mouth:.6,brow:.2},1);

const S=[
function(t){ // 1. surat turun dari langit
  sky('#080D24','#1B2553');cam(lp(1.02,1.1,t/5.4),540,890,()=>{floor();
    const k=ez(t/3.2),ex=lp(700,552,k)+Math.sin(t*2.1)*70*(1-k),ey=lp(560,GY-330,k),r=Math.sin(t*2.1+1)*.3*(1-k);
    const p=mix(mix(STAND,{look:[.7,-1],head:-.25,brow:.5},1),mix(HOLD,{look:[.5,.7],head:.18,brow:.8,mouth:.25,tear:.35},1),seg(t,1.4,3.1));
    ell(470,GY+12,120,12,'#080C1E',null);motes(22,ex,ey+60,300,420);
    fig(450,GY,p,KOP);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.10+.05*Math.sin(t*2);g.fillStyle=GOLD;g.beginPath();g.moveTo(ex-20,-100);g.lineTo(ex+20,-100);g.lineTo(ex+190,GY);g.lineTo(ex-190,GY);g.fill();g.restore();
    envelope(ex,ey,1.05,r)});
},
function(t){ // 2. cium, simpan atas rak, dilupakan
  sky('#10173A','#1C2450',0);const u=t+5.45,z=seg(u,9.1,11.6);
  cam(lp(1.06,1.5,z),lp(540,740,z),lp(880,830,z),()=>{floor();shelf(800,770);
    const w=seg(u,7.6,8.25),bk=seg(u,9.0,9.7),x=lp(410,650,w)-bk*110,lift=seg(u,8.1,8.75),off=u>8.85;
    let p=mix(HOLD,KISS,seg(u,5.6,6.0));p=mix(p,EMB,seg(u,6.75,7.2));p=mix(p,mix(STAND,{hl:[92,-520],hr:[112,-508],look:[.8,-1],head:-.2,brow:0,mouth:.2},1),lift);
    if(w>0&&w<1){const q=t*11;p.fl=[Math.sin(q)*62,-Math.max(0,Math.cos(q))*26];p.fr=[-Math.sin(q)*62,-Math.max(0,-Math.cos(q))*26]}
    if(bk>0&&bk<1){const q=t*10;p.fl=[Math.sin(q)*36,-Math.max(0,Math.cos(q))*18];p.fr=[-Math.sin(q)*36,-Math.max(0,-Math.cos(q))*18]}
    p=mix(p,mix(STAND,{look:[-.5,.8],head:.1,brow:.9,mouth:-.5},1),seg(u,8.95,9.6));
    const R=fig(x,GY,p,KOP);
    if(!off){const m=R.w([(R.hl[0]+R.hr[0])/2+10,(R.hl[1]+R.hr[1])/2]);const tt=seg(u,8.55,8.85);envelope(lp(m[0]+16,800,tt),lp(m[1]-14,718,tt),.9,Math.sin(u*2)*.04,{glow:.8});
      if(u<7.4)for(let i=0;i<3;i++){const k=(u-5.9-i*.4)/1.3;if(k>0&&k<1)heart(R.w(R.N)[0]+70+i*22,R.w(R.N)[1]-60-k*120,.5,'#E8604F',Math.sin(k*Math.PI))}}
    else{const d=seg(u,9.6,11.2);envelope(800,718,.9,0,{glow:.8*(1-d*.85),dim:d>.6});web(925,600,d);
      for(let i=0;i<18;i++){g.globalAlpha=d*.5*Math.abs(Math.sin(T*.7+i));g.fillStyle='#C9CEE6';g.beginPath();g.arc(700+h(i)*220,620+h(i+9)*140+Math.sin(T*.5+i)*12,2.4,0,7);g.fill()}g.globalAlpha=1}
  });
},
function(t){ // 3. setiap tahun khatam
  const u=t+12.26;sky('#0D1433','#232B5C',0);
  cam(lp(1.04,1.14,t/8),540,900,()=>{floor();mat(490,GY-4,300);
    const sway=Math.sin(u*2.3)*.05*(1-seg(u,16.4,17.2));let p=mix(SIT,{lean:.14+sway,look:[.6,.8]},1);
    p=mix(p,mix(SIT,{lean:.2,head:.4,look:[.3,1],mouth:-.9,brow:1,hl:[40,-150],hr:[66,-60]},1),seg(u,16.5,17.4));
    p=mix(p,mix(SIT,{lean:.06,head:.02,look:[.8,.1],mouth:-.7,brow:1,tear:.6},1),seg(u,18.2,18.9));
    fig(400,GY+14,p,KOP);rehal(660,GY+18,1.1,lp(.9,.45,seg(u,16.4,17.4)));
    for(let i=0;i<5;i++){const k=(u-16.6-i*.5)/2.4;if(k>0&&k<1){g.globalAlpha=Math.sin(k*Math.PI);txt('?',600+i*40+Math.sin(k*5+i)*24,GY-190-k*250,90,i%2?'#9FB0E0':INK,'Hand');g.globalAlpha=1}}
  });
  const a=seg(u,14.3,14.8);g.globalAlpha=a;txt('KHATAM',540,330,80,INK,'Hand');g.globalAlpha=1;
  for(let i=0;i<10;i++){const k=seg(u,14.6+i*.16,14.75+i*.16);if(k<=0)continue;const gx=Math.floor(i/5)*230+345,j=i%5;
    if(j<4)ln([[gx+j*36,400],[gx+j*36+3,400+100*k]],GOLD,10);else ln([[gx-24,485],[lp(gx-24,gx+134,k),lp(485,415,k)]],GOLD,10)}
},
function(t){ // 4. menangis sendirian, cahaya di belakang
  const u=t+20.33;sky('#070A1C','#151C42',0);const w=seg(u,22.5,25);
  cam(lp(1.05,1.2,t/7.3),lp(540,560,w),900,()=>{windowRain(310,620);floor('#090D20');shelf(800,720);
    if(w>0){g.save();g.globalCompositeOperation='lighter';const q=g.createLinearGradient(800,640,520,GY);q.addColorStop(0,`rgba(255,203,77,${.42*w})`);q.addColorStop(1,'rgba(255,203,77,0.02)');g.fillStyle=q;g.beginPath();g.moveTo(770,640);g.lineTo(830,680);g.lineTo(760,GY+30);g.lineTo(230,GY+30);g.fill();g.restore()}
    quran(800,634,.95,0,.12+w*1.1);if(w>0)motes(24,640,1180,420,480,w);
    ell(480,GY+10,170,12,'#05081A',null);
    fig(500,GY+4,mix(HUG,{head:.5,tear:1},1),{...KOP,face:-1,sob:1});
  });
},
function(t){ // 5. umur makin habis
  const u=t+27.63,k=cl((u-28)/4.2);
  if(u<32.72){sky(k<.5?'#2A2350':'#1A1A40','#5A3550',.15+k*.5);const sy=lp(520,1190,k);glow(790,sy,420,.9,'255,150,90');ell(790,sy,78,78,'#FFB36B',null);
    cam(1.05,540,890,()=>{for(let i=0;i<3;i++)poly([[-200,GY],[i*380-150,GY-150-60*h(i)],[i*380+60,GY-60],[i*380+260,GY-190],[1300,GY]],'#2A2548',null);floor('#120F2A');
      for(let i=0;i<4;i++)tree(((i*420-u*150)%1680+1680)%1680-260,GY+4,1.05,k*1.15);
      petals(18,'#D8874A',0,1080,820,GY);
      const age=cl((u-28.4)/2.6),q=u*lp(6.2,3.2,age*.5),st=lp(64,34,age);
      let p=mix(STAND,{lean:lp(.06,.42,age),head:lp(0,-.05,age),brow:lp(.3,1,age),mouth:lp(0,-.6,age),look:[.4,.4],hip:[0,lp(-208,-190,age)]},1);
      p.fl=[Math.sin(q)*st,-Math.max(0,Math.cos(q))*20];p.fr=[-Math.sin(q)*st,-Math.max(0,-Math.cos(q))*20];
      p.hl=[lp(-50,30,age)-Math.sin(q)*30*(1-age),lp(-225,-215,age)];p.hr=mix({a:[50+Math.sin(q)*40,-228]},{a:[150,-205+Math.sin(q)*6]},age).a;
      fig(500,GY,p,{...KOP,beard:cl((u-28.3)/2),held:R=>{},front:R=>{if(age>.45){g.globalAlpha=cl((age-.45)*5);ln([R.hr,[R.hr[0]+16,0]],'#C08A4E',10);g.globalAlpha=1}}})});
  }else{sky('#0A0E26','#232A55',.8);const v=seg(u,32.72,33.4);cam(lp(1.0,1.12,(u-32.7)/1.7),540,900,()=>{floor('#0C1129');tree(835,GY+4,1.35,.55);petals(20,'#FFF3E0',300,1000,760,GY+20);
      g.fillStyle='#1A2146';g.beginPath();g.ellipse(430,GY+6,250,46,0,Math.PI,0);g.fill();ln(arc(430,GY+6,250,46,Math.PI,Math.PI*2),MUTE,7);
      grave(250,GY-10,1.25);grave(610,GY-10,1.05);envelope(430,GY-76,.95,-.12,{glow:.9*v})})}
},
function(t){ // 6. buku
  const u=t+34.42;sky('#0F1A44','#27407E',.5);const e=back((u-34.6)/.9),f=Math.sin(u*1.4)*9;
  g.save();g.translate(660,730);g.globalCompositeOperation='lighter';g.rotate(u*.07);for(let i=0;i<14;i++){g.rotate(Math.PI/7);g.globalAlpha=.075;g.fillStyle=GOLD;g.beginPath();g.moveTo(0,0);g.lineTo(1100,-85);g.lineTo(1100,85);g.fill()}g.restore();
  floor('#101A40');motes(26,660,1160,900,760);
  let p=mix(STAND,{look:[1,-.6],head:-.16,brow:.4,mouth:.1},1);p=mix(p,mix(STAND,{hl:[100,-450],hr:[142,-420],look:[1,-.5],head:-.12,mouth:.9,brow:.1,tear:.35},1),seg(u,35.2,36));
  fig(225,GY,p,{...KOP,s:.86});cover(660,lp(-420,735,e)+f,lp(1.18,1.32,ez((u-35)/8)),-.035+Math.sin(u*.9)*.015,{glow:.9});
  const chip=(s,x,y,a,b,z=46)=>{const k=back((u-a)/.4)*(1-seg(u,b,b+.2));if(k<=0)return;at(x,y,k,-.02,()=>{g.font=`${z}px Nun`;const w=g.measureText(s).width/2+34;g.fillStyle=GOLD;g.beginPath();g.roundRect(-w,-46,2*w,92,24);g.fill();txt(s,0,3,z,'#1B2347','Nun')})};
  const n=Math.round(lp(1,30,seg(u,37.7,39.5)));chip(`JUZUK ${n}${n==30?' ✓':''}`,560,280,37.4,39.75,58);chip('TULISAN BESAR',560,280,39.86,41.35,54);chip('MUDAH FAHAM',560,280,41.5,99,54);
},
function(t){ // 7. akhirnya faham
  const u=t+43.29,w=seg(u,46.4,48);sky(w>.0?'#141C48':'#141C48','#3A3A72',.6*(1-w));glow(540,GY,900,.25+.55*w,'255,170,90');
  cam(lp(1.12,1.34,t/5.4),lp(540,520,t/5.4),lp(960,985,t/5.4),()=>{floor('#121A3E');motes(30,600,GY-190,420,560);mat(500,GY-4,300);
    let p=mix(SIT,{hl:[84,-122],hr:[134,-122],lean:.12,head:.24,look:[.6,.9],brow:.7,mouth:0,tear:.7},1);p=mix(p,{eye:0,mouth:.8,brow:.8,tear:1,head:.12,look:[.2,.2]},seg(u,46.5,47.2));
    fig(440,GY+14,p,{...KOP,s:1.08,held:R=>openbook(118,-138,.72,-.05,lp(.7,1.15,w))});
    for(let i=0;i<9;i++){const k=(u-44+h(i)*2)/3.2%1;if(k>0&&u>44)heart(585+Math.sin(k*4+i)*(40+i*14),GY-210-k*430,.16+h(i)*.22,GOLD,Math.sin(k*Math.PI)*.85)}});
},
function(t){ // 8. ajakan
  const u=t+48.71;sky('#1A2354','#6A4B72',.35);glow(620,980,800,.55,'255,170,90');const y=1130;floor('#141A3C',y);
  const gv=seg(u,50.3,51.4),hg=seg(u,52.3,53.2);
  const mak=mix(mix(STAND,{look:[.4,0],mouth:.3,hl:[34,-300],hr:[44,-290]},1),{hl:[70,-300],hr:[84,-292],mouth:1,eye:hg>.5?0:1,tear:.7*hg,head:.12*hg,brow:.5},gv);
  const ayah=mix(mix(STAND,{look:[.7,0],mouth:.3,lean:.1,hr:[70,-215],hl:[-30,-222]},1),{mouth:1,hl:[86,-330],eye:hg>.5?0:1,tear:.5*hg},gv);
  fig(735,y,ayah,{...KOP,face:-1,s:.92,beard:1});
  fig(575,y,mak,{face:-1,s:.84,robe:'#8C4A5E',tudung:'#D8A0A6'});
  const ax=lp(230,345,gv);let a=mix(mix(STAND,{hl:[70,-330],hr:[92,-318],mouth:.4,look:[.3,.4]},1),{hl:[108,-320],hr:[126,-312],mouth:.9,look:[.8,0]},gv);a=mix(a,{hl:[150,-352],hr:[166,-330],lean:.16,head:.2,eye:0,mouth:1,tear:.8,brow:.6},hg);
  const R=fig(ax,y,a,{...KOP,s:.94});const m=R.w(R.hr);cover(lp(m[0]+12,m[0]+4,hg),lp(m[1]-30,m[1]+44,hg),.3,.05,{glow:.55});
  if(hg>0)for(let i=0;i<8;i++){const k=(u-52.6+h(i)*2)/2.6%1;if(k>0)heart(470+(h(i+3)-.5)*330,640-k*230,.25+h(i)*.3,'#E8604F',Math.sin(k*Math.PI))}
  const b=back((u-48.95)/.45);if(b>0){const pu=1+.05*Math.sin(u*6);bag(190,1310,1.12*b*pu,Math.sin(u*3)*.05);const q=Math.abs(Math.sin(u*4))*24;g.globalAlpha=cl(b);
    ln([[190,1432+q],[190,1535+q]],GOLD,20,.8);ln([[146,1494+q],[190,1542+q],[234,1494+q]],GOLD,20,.8);g.globalAlpha=1}
  const z=back((u-54.75)/.4);if(z>0)at(640,1400,z*(1+.025*Math.sin(u*6)),0,()=>{g.lineJoin='round';for(const[q,Y,c]of[['Tekan',-42,'#FFFFFF'],['BAG KUNING',42,GOLD]]){g.font='78px Nun';g.textAlign='center';g.textBaseline='middle';g.lineWidth=18;g.strokeStyle='#070B1E';g.strokeText(q,0,Y);g.fillStyle=c;g.fillText(q,0,Y)}});
  const f=seg(u,49.2,49.7);g.globalAlpha=f;txt('Surat Cinta dari Tuhan',540,300,84,GOLD,'Marc');txt('Adnin Roslan',540,378,44,INK,'Marc');g.globalAlpha=1;
}];

// ---- kapsyen ikut perkataan
let CH;function split(ws,n,len){ // pecah kepada n bahagian paling seimbang
  let best=null,bs=1e9;const L=ws.map(len),go=(i,k,acc,mx)=>{if(mx>=bs)return;if(k===1){const m=Math.max(mx,L.slice(i).reduce((a,b)=>a+b+1,0));if(m<bs){bs=m;best=[...acc,ws.slice(i)]}return}
    let c=0;for(let j=i+1;j<=ws.length-k+1;j++){c+=L[j-1]+1;go(j,k-1,[...acc,ws.slice(i,j)],Math.max(mx,c))}};go(0,n,[],0);return best}
function chunks(){CH=[];let c=[];const out=()=>{if(!c.length)return;const n=c.map(x=>x.w).join(' ').length;CH.push(...split(c,Math.min(c.length,Math.ceil(n/27)),x=>x.w.length));c=[]};
  TM.words.forEach(w=>{if(c.length&&c[0].l!==w.l)out();c.push(w);if(/[.,…?]$/.test(w.w))out()});out()}
const HOT=/^(al-quran|kuning|bag|allah|dia)\b/i;
function caption(t){const i=CH.findIndex((c,j)=>t>=c[0].s-.06&&t<(CH[j+1]?CH[j+1][0].s-.06:c[c.length-1].e+.65));if(i<0)return;const c=CH[i],last=c[0].s>=48.71;if(CUT.some(q=>q>c[0].s+.3&&q<=t))return;
  if(t>c[c.length-1].e+.65)return;const X=last?640:530,mw=last?640:800,z=last?62:70;g.font=`${z}px Nun`;const sp=z*.27;const it=c.map(q=>{const s=q.w.replace(/[,…]+$/,'').replace(/\.$/,'');return{s,q,L:g.measureText(s).width}});
  const tot=it.reduce((a,b)=>a+b.L+sp,0),rows=split(it,Math.min(it.length,Math.ceil(tot/mw)),x=>x.L);
  const k=.92+.08*back((t-c[0].s+.06)/.2);at(X,1400,k,0,()=>rows.forEach((r,ri)=>{let x=-(r.reduce((a,b)=>a+b.L,0)+sp*(r.length-1))/2;const y=(ri-(rows.length-1)/2)*z*1.2;
    r.forEach(o=>{g.textAlign='left';g.textBaseline='middle';g.font=`${z}px Nun`;g.lineJoin='round';g.lineWidth=16;g.strokeStyle='#070B1E';g.strokeText(o.s,x,y);const on=t>=o.q.s-.04;g.fillStyle=on&&t<o.q.e+.12||HOT.test(o.s)&&on?GOLD:'#FFFFFF';g.globalAlpha=on?1:.55;g.fillText(o.s,x,y);g.globalAlpha=1;x+=o.L+sp})}))}
let GR;function grain(){GR=document.createElement('canvas');GR.width=GR.height=512;const q=GR.getContext('2d'),d=q.createImageData(512,512);for(let i=0;i<d.data.length;i+=4){const v=h(i*.37)*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=13}q.putImageData(d,0,0)}
function draw(t){T=t;BOIL=Math.floor(t*7);SID=0;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,1080,1920);
  let i=0;while(i<7&&t>=CUT[i+1])i++;S[i](t-CUT[i]);
  const v=g.createRadialGradient(540,900,560,540,960,1250);v.addColorStop(0,'rgba(4,6,18,0)');v.addColorStop(1,'rgba(4,6,18,.72)');g.fillStyle=v;g.fillRect(0,0,1080,1920);
  const o=0;for(let x=-o;x<1080;x+=512)for(let y=-o;y<1920;y+=512)g.drawImage(GR,x,y);
  let f=0;if(i>0)f=1-cl((t-CUT[i])/.28);if(i<7)f=Math.max(f,1-cl((CUT[i+1]-t)/.2));if(t>32.52&&t<33.1)f=Math.max(f,1-cl(Math.abs(t-32.72)/(t<32.72?.2:.38)));
  if(f>0){g.fillStyle=`rgba(5,7,20,${f})`;g.fillRect(0,0,1080,1920)}
  if(t<3.3){g.globalAlpha=1-seg(t,2.95,3.3);g.lineJoin='round';for(const[s,y,c]of[['SURAT YANG TAK',290,'#FFFFFF'],['PERNAH KAU FAHAM',385,GOLD]]){g.font='82px Nun';g.textAlign='center';g.textBaseline='middle';g.lineWidth=20;g.strokeStyle='#070B1E';g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)}g.globalAlpha=1}
  caption(t)}
window.ready=(async()=>{TM=window.TIMING||await(await fetch('timing.json')).json();chunks();grain();await Promise.all(['90px Nun','90px Marc','90px Hand'].map(f=>document.fonts.load(f)));draw(0)})();
