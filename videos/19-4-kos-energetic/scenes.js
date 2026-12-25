const FY=1335;
// money flying along an arc
function fly(t0,d,x0,y0,x1,y1,h,f){const p=pr(t0,d);if(p<=0||p>=1)return;at(lerp(x0,x1,p),lerp(y0,y1,p)-h*4*p*(1-p),1.5,p*7,f)}
// ================= S1
const X1=[1.44,1.62];
function s1(){SHAKES=[[1.44,20],[1.62,26],[2.68,18],[2.96,18],[3.3,18],[3.62,22],[4.72,26]];
 cam([[0,1.75,235,700],[.34,1,540,900,.22],[1.0,1.5,690,930],[2.42,1,540,900],[4.0,1.12,600,960],[4.68,2.05,232,745,.2]],()=>{outdoors();
  house(720,GY+4,2.15,'#e07a5f',{});
  const tagS=1+.06*bp();
  at(720,840,tagS*(T<.3?1:1+.12*Math.exp(-(T-.34)*6)*Math.sin((T-.34)*25)),-.03,()=>{R(-205,-68,410,136,24,YEL,7);tx('RM500,000',0,5,72)});
  X1.forEach((t,i)=>{const p=eo(pr(t-.07,.1));if(p>0){const a=i?[[890,765],[550,925]]:[[550,765],[890,925]];const e=[lerp(a[0][0],a[1][0],p),lerp(a[0][1],a[1][1],p)];L([a[0],e],42);L([a[0],e],29,RED)}});
  X1.forEach(t=>burst(720,845,t,330,'#fff'));
  girl(225,FY,1.95,{keys:[[0,'cheer','happy'],[.34,'point','happy',[1,0]],[1.0,'stop','shock',[1,0]],[1.8,'hips','flat',[1,0]],[2.44,'pointUp','shock',[1,.5]],[3.6,'shrug','shock',[1,1]],[4.68,'shock','shock']],jumps:[[0.02,110,.36],[2.45,90]]});
  [2.68,2.96,3.3,3.62].forEach((t,i)=>{if(T<t-.18)return;const p=pr(t-.18,.18),x=455+i*165,y=1395+(i%2?-30:20);const sq=T>t?.22*Math.exp(-(T-t)*8)*Math.cos((T-t)*22):0;
   burst(x,y-40,t,170);at(x,y-(1-ei(p))*1100,1.62*(1+sq),0,()=>bag(i+1,0,0,1),1.62*(1-sq))});
  if(T>4.72)['?','!','?'].forEach((q,i)=>pop(4.74+i*.07,[52,415,440][i],[640,610,760][i],(i-1)*.25,()=>tx(q,0,0,120,i==1?RED:YEL,{sw:20})));
 });speed(4.7,.7,540,900)}
// ================= S2
function s2(){SHAKES=[[5.64,18],[8.42,24],[9.24,26],[10.5,24],[11.74,16]];
 cam([[5.4,1.06,540,900],[6.3,1.35,770,830],[7.3,1,540,900],[8.3,1.3,680,880],[9.8,1,540,900],[11.55,1.15,520,810]],()=>{room('#e9dcc3','#d8c8a8','#cb9766','#b07c4c');
  R(80,560,230,280,12,'#bfe6ff',7);L([[195,560],[195,840]],6);L([[80,700],[310,700]],6);
  R(640,560,370,270,4,'#a56f42',7);for(let i=0;i<7;i++){const h=78+30*rnd(i+3),hh=h+10*bp()*(i%2);R(662+i*47,686-hh,40,hh,2,[RED,BLU,'#3b8e7b',YEL,PUR,'#ee8a34','#4b8ed6'][i],5);R(662+i*47,818-h*.9,40,h*.9,2,[YEL,'#4b8ed6',RED,PUR,'#3b8e7b',BLU,RED][i],5)}L([[640,690],[1010,690]],6);
  man(800,1340,1.95,{kind:'law',keys:[[5.4,'idle','smile',[-1,0]],[6.3,'hips','happy'],[7.34,'cheer','happy',[-1,0]],[8.3,'tell','smile',[-1,0]],[9.8,'hips','smile',[-1,0]],[10.5,'shock','shock'],[11.7,'shrug','happy']],jumps:[[6.6,50],[7.72,60]],talk:0});
  R(480,1150,560,52,14,'#b37a49',7);R(520,1202,34,230,4,'#b37a49',6);R(966,1202,34,230,4,'#b37a49',6);
  for(let i=0;i<7;i++)fly(7.34+i*.11,.42,330,960,790,860,150+rnd(i)*120,()=>cash(0,0,1,0));
  const D=(t,x,r,l,c)=>{burst(x,1020,t,250,'#fff');slam(t,x,1020,r,()=>{g.scale(1.75,1.75);doc(l,c)})};
  D(8.42,585,-.08,'SPA',BLU);D(9.24,775,.07,'LOAN',RED);
  girl(230,FY,1.95,{keys:[[5.4,'pointUp','happy',[0,-1]],[6.3,'point','smile',[1,0]],[7.34,'give','shock',[1,0]],[8.42,'shock','shock',[1,.5]],[9.8,'point','happy',[1,0]],[10.5,'pointUp','happy',[1,-1]],[11.6,'cheer','happy']],jumps:[[5.66,70],[8.42,50,.3],[9.24,50,.3],[11.72,120]]});
  burst(560,555,10.5,330,'#7fe0a8');slam(10.5,560,560,-.05,()=>sticker([['RUMAH BARU?',-52,46],['Developer mungkin',2,42],['tanggung!',52,46]],GRN,'#e3f8ea',470,190));
 });confetti(11.74,300,1100,40,1300,1.0)}
// ================= S3
function s3(){SHAKES=[[12.6,18],[13.62,34],[17.95,34],[19.86,22]];
 cam([[12.4,1.06,540,900],[13.12,1.3,700,800],[14.2,1,540,900],[14.8,1.75,235,760],[16.05,1,540,900],[17.75,1.12,600,860],[19.75,1,540,900]],()=>{room('#dbe4f1','#c5d2e4','#b7a691','#9d8b74');
  R(560,515,330,92,16,BLU,7);tx('KAUNTER LHDN',725,563,40,'#fff');
  R(470,1085,520,300,10,'#90a5c9',7);R(440,1050,580,58,12,'#b3c1d6',7);
  R(570,800,300,255,8,'#fff',7);tx('PERJANJIAN',720,850,44);L([[610,895],[830,895]],5,'#c9bfb2');L([[610,922],[830,922]],5,'#c9bfb2');
  if(T>13.62)at(720,985,1.05,-.12,()=>{C(0,0,56,null,6,RED);C(0,0,46,null,3,RED);tx('SETEM',0,2,30,RED)});
  const up=T<13.62?ei(pr(13.45,.17)):1-eo(pr(13.9,.3)),y=lerp(690,935,up),gone=ei(pr(15.9,.3));
  if(gone<1)at(720+gone*700,y+(T<13.45?Math.sin(T*9)*8:0),1.5,gone,()=>{C(0,-72,24,'#a5683c',4.5);R(-11,-56,22,40,2,'#a5683c',4.5);P(c=>{c.moveTo(-26,-18);c.lineTo(26,-18);c.lineTo(48,4);c.lineTo(-48,4);c.closePath()},'#8b5630',4.5);R(-50,4,100,18,4,'#6d4224',4.5)});
  burst(720,985,13.62,340,RED);
  for(let i=0;i<6;i++)fly(14.4+i*.13,.5,300,980,720,1040,240,()=>cash(0,0,1,0));
  confetti(19.84,540,1250,80,1700,1.4);burst(710,830,17.95,440,'#7fe0a8',18);
  girl(230,FY,1.95,{keys:[[12.4,'pointUp','smile',[0,-1]],[13.12,'point','shock',[1,0]],[14.2,'give','sad',[1,0]],[14.8,'down','sad',[1,.5]],[16.05,'tell','smile'],[17.8,'point','happy',[1,-.4]],[19.8,'cheer','happy']],jumps:[[12.6,60],[13.62,70,.32],[16.42,60],[17.95,90],[19.82,130],[20.3,100]]});
  slam(17.95,705,830,-.05,()=>{const e=eb(pr(19.8,.2));sticker([['RUMAH PERTAMA',-118-30*e,50,INK],['SAMPAI',-62-30*e,36,INK],['RM750K',22-30*e,118]],GRN,'#e3f8ea',480,340+70*e);if(e>0)at(0,125,e*(1+.04*bp()),0,()=>{R(-205,-36,410,72,18,GRN,0);tx('ADA PENGECUALIAN*',0,2,40,'#fff')})});
 });speed(17.95,.45,700,830,'#fff')}
// ================= S4
function bank(x,y,k){at(x,y,k,0,()=>{PG([[-80,-25],[0,-75],[80,-25]],'#fff',4);R(-80,-25,160,14,1,'#fff',4);for(const i of[-56,-19,19,56])R(i-8,-11,16,50,1,'#e4e9f2',3);R(-88,39,176,16,1,'#fff',4);tx('BANK',0,-42,22,BLU)})}
function s4(){SHAKES=[[21.0,18],[23.44,18],[24.68,24],[26.64,38]];
 cam([[20.8,1.06,540,900],[21.75,1.3,690,900],[22.98,1.65,860,1110],[24.1,1,540,900],[25.3,1.1,540,880],[26.0,1.4,480,870,.4],[26.58,1.06,530,870,.12]],()=>{outdoors();
  house(700,GY+4,2,'#4b8ed6');
  at(945,GY+30,1,Math.sin((T-23.4)*22)*.16*Math.exp(-Math.abs(T-23.4)*3.5)*(T>23.4),()=>{L([[0,0],[0,-170]],14);R(-115,-300,230,110,10,'#fff',7);tx('SUBSALE',0,-243,50,RED)});
  pop(24.16,235,580,-.03,()=>bank(0,0,1.35),25.95);
  const a=eo(pr(24.35,.25));if(a>0&&T<26){g.save();g.setLineDash([360*a,999]);P(c=>{c.moveTo(385,560);c.quadraticCurveTo(570,560,625,660)},null,11);g.restore();if(a>.95)L([[587,642],[629,670],[645,620]],11)}
  burst(300,560,26.64,400,YEL,18);
  if(T>24.5){const p=pr(24.5,.18);at(0,-(1-ei(p))*1200,1,0,()=>man(665,FY+5,1.7,{kind:'valuer',keys:[[24.4,'point','smile',[1,0]],[25.3,'point','smile',[-1,0]],[26.0,'give','happy',[-1,0]],[26.6,'cheer','happy']],jumps:[[26.62,110],[27.05,90]],
    hold:T<26?()=>{L([[0,0],[24,-28]],10);C(42,-50,28,'rgba(205,235,255,.75)',5)}:()=>cash(0,-20,1.1,-.2)}))}
  burst(665,1330,24.68,320,'#fff');
  for(let i=0;i<6;i++)fly(26.5+i*.1,.45,300,950,640,850,170,()=>cash(0,0,.9,0));
  girl(230,FY,1.7,{cry:26.7,keys:[[20.8,'pointUp','smile',[0,-1]],[21.75,'point','smile',[1,0]],[24.1,'tell','smile',[1,-1]],[25.3,'shrug','flat',[1,0]],[26.6,'shock','sad']],jumps:[[21.0,70],[23.42,50],[25.4,50]]});
  slam(26.64,300,560,-.08,()=>{g.scale(1+.05*bp(),1+.05*bp());R(-215,-92,430,184,34,RED,9);tx('KITA!',-62,6,112,'#fff');g.font='118px "Noto Color Emoji"';g.fillText('😭',136,8)});
 });speed(26.62,.6,540,860)}
// ================= S5
function s5(){SHAKES=[[27.5,18],[29.56,14],[30.7,14],[33.06,28],[37.1,34],[38.66,30]];const PX=715;
 cam([[27.3,1.06,540,900],[28.0,1.38,715,880],[29.3,1.12,600,900],[31.7,1.38,715,890],[33.0,1.12,600,900],[33.7,1,540,900],[34.9,1.18,640,900],[36.5,1.3,700,875],[37.6,1.3,715,890],[38.6,1.04,540,900]],()=>{room('#f6dfe6','#e8c6d1','#c99a8a','#ae7f70');
  R(PX-265,600,530,590,24,'#fff',8);
  const m=T<31.6?0:T<33.65?1:T<37.55?2:1;
  if(m<2)tx('PREMIUM IKUT UMUR',PX,655,42);
  if(m==0){ // umbrella protects the house from the rain
   house(PX+60,1150,.95,'#e07a5f');const o=eb(pr(28.02,.28));
   g.save();g.beginPath();g.rect(PX-255,690,510,470);g.clip();if(T>27.8)for(let i=0;i<46;i++){const x=PX-250+rnd(i)*500,q=(T*1.9+rnd(i+50))%1,y=690+q*470;if(Math.abs(x-PX)<205&&y>870-70*Math.cos((x-PX)/205*1.5))continue;L([[x,y],[x-5,y+24]],5,'#6fb6ea')}g.restore();
   if(o>0)at(PX,870,o*1.02,sway()*.04,()=>{P(c=>{c.moveTo(0,0);c.lineTo(0,205);c.arc(-22,205,22,0,Math.PI)},null,13);P(c=>{c.moveTo(-205,0);c.bezierCurveTo(-170,-195,170,-195,205,0);for(let i=2;i>-3;i--)c.quadraticCurveTo(i*82,-34,i*82-41,0);c.closePath()},PUR,7);L([[0,-146],[0,-168]],9)});
   pop(29.56,PX-155,975,-.05,()=>{R(-78,-34,156,68,14,PUR,6);tx('MRTT',0,3,46,'#fff')});pop(30.7,PX-155,1065,.04,()=>{R(-78,-34,156,68,14,PUR,6);tx('MLTT',0,3,46,'#fff')});}
  if(m==1){const cap=T>37;const B=[[25,31.85,95,'#8fc7a8'],[35,32.25,190,'#8fc7a8'],[45,33.02,360,'#f0a354']];
   B.forEach(([a,t,h,c],i)=>{const x=PX-165+i*165,p=cap?eb(pr(37.62+i*.05,.25),1.5):eb(pr(t-.02,.3),2.5),hh=h*p*(1+(i==2?.03:.015)*bp());if(p>0)R(x-58,1110-hh,116,hh,4,c,7);if(cap&&i==2&&p>.9){const q=1110-hh;R(x-58,q,116,Math.max(0,865-q),4,RED,7)}tx(a+' thn',x,1148,38)});
   L([[PX-240,1110],[PX+240,1110]],8);
   if(!cap)burst(PX+165,760,33.06,220,RED);
   if(cap){const p=eo(pr(37.9,.25));if(p>0){g.save();g.setLineDash([20,14]);L([[PX-240,865],[PX-240+480*p,865]],7);g.restore();pop(38.0,PX-150,825,0,()=>tx('HAD BANK',0,0,40,BLU))}
    burst(PX,960,38.66,380,RED,18);slam(38.66,PX-15,960,-.07,()=>sticker([['LEBIHAN?',-36,60],['BAYAR SENDIRI!',34,56]],RED,'#ffeae6',460,190))}}
  if(m==2){const drop=[36.62,36.8];const chip=(t,i,l,c,w)=>{if(T<t-.13)return;const q=ei(pr(drop[i],.22)),x=lerp(PX+(i?128:-128),PX+(i?50:-50),q),y=lerp(745,1010,q)-Math.abs(sway())*14*(1-q);if(q<1){g.save();g.globalAlpha*=pr(t-.13,.08);at(x,y,slamS(t),i?.06:-.06,()=>{R(-w/2,-42,w,84,16,c,7);tx(l,0,3,35,'#fff')});g.restore()}};
   const o=T>36.8?.14*Math.exp(-(T-37.02)*7)*Math.sin(Math.max(0,T-37.02)*30):0;
   PG([[PX-180,960],[PX+180,960],[PX+196,1000],[PX-196,1000]],'#1f3a66',7);
   chip(34.3,0,'MRTT / MLTT',PUR,244);chip(35.02,1,'KOS PENILAI',"#ee8a34",232);
   at(PX,1155,1+o,0,()=>{PG([[-205,-160],[205,-160],[180,0],[-180,0]],BLU,8);tx('LOAN RUMAH',0,-76,56,'#fff')},1-o);
   burst(PX,790,37.1,380,'#7fe0a8',18);slam(37.1,PX,785,-.05,()=>sticker([['MASUK LOAN ✓',-34,62],['kebanyakan bank*',36,46]],GRN,'#e3f8ea',480,180));}
  girl(225,FY,1.95,{keys:[[27.3,'pointUp','smile',[0,-1]],[28.0,'point','smile',[1,0]],[29.5,'tell','happy',[1,0]],[30.65,'point','happy',[1,0]],[31.7,'shrug','shock',[1,0]],[33.0,'shock','flat',[1,-1]],[33.7,'pointUp','happy',[1,0]],[35.0,'point','happy',[1,0]],[36.6,'cheer','happy',[1,0]],[37.6,'point','flat',[1,0]],[38.6,'hips','sad']],jumps:[[27.46,70],[33.05,60,.32],[33.75,70],[36.75,130],[38.66,50,.3]]});
 });confetti(37.1,700,1000,36,1200,.5)}
// ================= S6
function s6(){SHAKES=[[40.44,10],[40.8,10],[41.5,10],[41.75,10],[42.1,30],[44.14,26],[45.08,16],[47.92,18]];const jimat=T>44.1;
 cam([[39.8,1,540,900],[43.1,1.4,300,850],[43.95,1,540,900],[47.0,1.12,600,960],[48.05,1,540,900]],()=>{sun(540,800);confetti(44.14,540,1200,60,1700,1.5);confetti(45.08,250,1200,50,1700,1.4);confetti(48.05,540,1200,60,1700,1.8);confetti(50.25,540,1250,80,1800,2.2);
  house(790,GY+4,1.35,'#e07a5f');
  if(T<45)[40.44,40.8,41.5,41.75].forEach((t,i)=>{if(T<t-.18)return;const p=pr(t-.18,.18),x=470+i*160,y=1395+(i%2?-30:20);const gs=jimat?1:0,s=1.55*lerp(1,.8,eo(pr(44.1,.3)))*(1+(gs?.35*Math.exp(-(T-44.14)*7)*Math.cos((T-44.14)*24):.2*Math.exp(-Math.max(0,T-t)*8)*Math.cos((T-t)*22)*(T>t)));bag(i+1,x,y-(1-ei(p))*1100,s*(1-ei(pr(44.88,.12))),jimat?GRN:RED);burst(x,y-60,44.14+i*.04,170,'#7fe0a8')});
  if(T>45.04&&T<46.5)for(let i=0;i<9;i++){const t=(T-45.04)*1.5-i*.05;if(t>0)at(330+i*85+Math.sin(T*5+i)*20,1350-t*900,1.0,Math.sin(T*6+i)*.4,()=>bag(i,0,0,1,GRN))}
  girl(230,FY+5,lerp(1.62,1.85,eo(pr(43.95,.25))),{keys:[[39.8,'tell','smile'],[40.4,'pointUp','shock',[1,-1]],[42.05,'shock','shock',[1,-1]],[43.05,'stop','smile'],[43.9,'tell','happy',[1,0]],[44.14,'cheer','happy'],[46.35,'pointUp','happy'],[47.05,'point','happy',[1,0]],[48.05,'tell','happy'],[49.5,'cheer','happy']],jumps:[[40.0,60],[42.1,70,.32],[44.14,130],[45.08,130],[45.52,110],[46.45,70],[48.05,90],[50.25,120],[50.9,100],[51.45,100]]});
  if(T>46.4){const s='bahagian 2',n=Math.floor(cl((T-47.02)/.72)*s.length),sent=T>47.92;
   pop(46.44,700,985,0,()=>{g.scale(1+.03*bp()+.12*Math.exp(-Math.max(0,T-47.92)*9)*sent,1+.03*bp());R(-320,-84,640,168,34,'#fff',8);PG([[-34,80],[34,80],[0,132]],'#fff',8);R(-40,60,80,22,0,'#fff',0);C(-248,0,40,'#e6cba2',5);C(-248,4,28,'#fff',4);tx(s.slice(0,n)+((T*3%1<.55&&!sent)?'|':''),-188,4,66,INK,{a:'left'});C(246,0,52,sent?RED:'#b9b4ac',6);PG([[228,-24],[274,0],[228,24],[238,0]],'#fff',0)});
   if(sent){burst(946,985,47.92,170,YEL);
    for(let i=0;i<12;i++){const t0=48.0+i*.34,p=(T-t0)/1.8;if(p>0&&p<1){g.save();g.globalAlpha=cl((1-p)*3)*cl(p*8);at(480+rnd(i)*420+Math.sin(p*7+i)*24,880-p*480,.72+.25*rnd(i+4),Math.sin(p*5+i)*.1,()=>{R(-150,-42,300,84,42,[RED,GRN,BLU,PUR][i%4],7);tx('bahagian 2',0,3,46,'#fff')});g.restore()}}
    at(700,1235+Math.abs(sway())*36,1.0,0,()=>PG([[-32,-95],[32,-95],[32,-25],[78,-25],[0,60],[-78,-25],[-32,-25]],RED,8))}}
 });}

// ================= S7: standard CTA (phone, number in bio, follow)
const TAP=51.97,FOL=53.66;
function s7(){SHAKES=[[TAP,24],[FOL,26]];const tap=T>TAP,on=T>FOL;
 cam([[50.3,1,540,900],[51.5,1.05,540,890],[52.9,1.03,540,890],[54.1,1,540,900]],()=>{outdoors();
  confetti(TAP,540,1200,50,1700,1.5);confetti(FOL,540,1200,80,1800,2.2);confetti(54.85,540,1200,70,1800,1.8);
  burst(540,983,TAP,560,YEL,20);burst(540,835,FOL,560,YEL,20);
  const y0=918+(1-eb(pr(50.5,.34),1.3))*1200;
  at(540,y0,.86*(1+.012*bp()),sway()*.012,()=>{R(-268,-456,564,944,64,'rgba(0,0,0,.16)',0);R(-282,-470,564,940,64,INK,0);R(-256,-444,512,888,44,'#fff',0);R(-66,-430,132,30,15,INK,0);
   C(0,-300,82,'#1b2a4a',10,YEL);at(0,-262,.42,0,()=>house(0,0,1,'#e07a5f'));R(-120,-196,240,26,13,'#d9d2c5',0);
   const pf=1+.2*Math.exp(-Math.max(0,T-FOL)*8)*on+(T>52.93&&!on?.05*Math.sin(T*14):0);
   at(0,-96,pf,0,()=>{R(-205,-54,410,108,54,on?GRN:RED,9);tx(on?'✓ FOLLOWING':'+ FOLLOW',0,4,on?52:64,'#fff')});
   tx('BIO',-228,-14,38,'#8a8178',{a:'left'});
   const pn=1+.2*Math.exp(-Math.max(0,T-TAP)*8)*tap+(T>50.98&&!tap?.05*Math.sin(T*14):0);
   at(0,76,pn,0,()=>{R(-232,-58,464,116,26,tap?'#2eb872':YEL,9);C(-172,0,38,'#fff',6);at(-172,0,1,0,()=>P(c=>{c.moveTo(-17,-15);c.quadraticCurveTo(-21,-23,-12,-26);c.lineTo(-4,-13);c.lineTo(-10,-6);c.quadraticCurveTo(-5,4,3,7);c.lineTo(10,1);c.lineTo(23,9);c.quadraticCurveTo(20,19,11,17);c.quadraticCurveTo(-12,11,-17,-15);c.closePath()},GRN,2.5));tx('NOMBOR SAYA',44,4,48,tap?'#fff':INK)});
   for(let i=0;i<6;i++){const x=-158+(i%3)*158,y=226+Math.floor(i/3)*124;R(x-74,y-56,148,112,14,['#bfe6ff','#ffe4a0','#cfebc0','#f7c9d2','#d9ccf2','#ffd3b0'][i],5);house(x,y+46,.28,['#e07a5f','#4c8fd6','#7cc56b'][i%3])}});
  const up=1-eb(pr(50.55,.35),1.2);
  man(140-up*400,FY+25,1.4,{voice:0,hair:1,keys:[[50.3,'cheer','happy',[1,0]],[50.98,'point','happy',[1,-.4]],[TAP,'cheer','happy'],[52.93,'point','happy',[1,-.4]],[FOL,'cheer','happy']],jumps:[[50.8,70],[TAP,110],[FOL,130],[54.2,100],[54.85,120],[55.4,100],[55.95,100]]});
  girl(938+up*400,FY+25,1.4,{keys:[[50.3,'cheer','happy',[-1,0]],[50.98,'pointL','happy',[-1,-.4]],[TAP,'cheer','happy'],[52.93,'pointL','happy',[-1,-.4]],[FOL,'cheer','happy']],jumps:[[50.9,70],[TAP+.08,110],[FOL+.08,130],[54.3,100],[54.95,120],[55.5,100],[56.05,100]]});
  // tapping hand: in from the right -> number -> follow -> out
  const a=eo(pr(51.45,TAP-51.45)),b=eio(pr(52.95,FOL-52.95)),o=pr(FOL+.3,.25);let hx=lerp(1150,600,a),hy=lerp(1300,992,a);hx=lerp(hx,600,b);hy=lerp(hy,850,b);
  if(a>0&&o<1){const pressed=Math.max(Math.exp(-Math.abs(T-TAP)*14),Math.exp(-Math.abs(T-FOL)*14));g.save();g.globalAlpha=1-o;at(hx,hy,2*(1-.14*pressed),-.3,()=>P(c=>{c.moveTo(-9,4);c.quadraticCurveTo(0,-8,9,4);c.lineTo(9,38);c.lineTo(38,44);c.quadraticCurveTo(48,48,46,60);c.lineTo(40,92);c.lineTo(-10,92);c.lineTo(-34,62);c.quadraticCurveTo(-34,48,-20,54);c.lineTo(-9,62);c.closePath()},'#fff',4.5));g.restore()}
 });speed(TAP,.4,540,983);speed(FOL,.5,540,835)}
// ================= overlays
const CUT=[5.53,12.53,20.93,27.45,39.85,50.5];const SC=[s1,s2,s3,s4,s5,s6,s7];
function count(t0,d,to){const p=eo(pr(t0,d));return'± RM'+Math.round(to*p).toLocaleString('en-US')}
function feeHead(n,l,t0,to,txt){const w=Math.max(tw(l,60)+100,380)+80;pop(t0,540,330,0,()=>{const k=1+.02*bp();g.scale(k,k);card(w,220,()=>{const lw=tw(l,60)+90;C(-lw/2+36,-46,38,RED,5);tx(n,-lw/2+36,-43,46,'#fff');tx(l,-lw/2+90,-43,60,INK,{a:'left'});const run=to&&T<t0+1.35;at(0,46,1+(to?.25*Math.exp(-Math.max(0,T-t0-1.35)*8)*(T>t0+1.35):0),0,()=>tx(txt||count(t0+.15,1.2,to),0,0,txt?66:88,RED))})})}
function header(){
 if(T<5.53){const k=1+.02*bp()+.1*Math.exp(-Math.max(0,T-2.66)*6)*(T>2.66);at(540,330,k,0,()=>card(960,226,()=>{at(0,-44,1,Math.sin(T*9)*.015,()=>tx('4 KOS',0,0,118,RED));tx('TERSEMBUNYI BELI RUMAH',0,55,68)}));}
 else if(T<12.53)feeHead(1,'LEGAL FEES',5.66,11875);
 else if(T<20.93)feeHead(2,'STAMP DUTY',12.62,11250);
 else if(T<27.45)feeHead(3,'VALUATION FEE',21.02,1500);
 else if(T<39.85)feeHead(4,'MRTT / MLTT',27.52,0,'ikut umur & loan');
 else if(T<43.95){pop(39.98,540,425,0,()=>card(850,420,()=>{const rows=[['Legal fees','RM11,875',40.44],['Stamp duty','RM11,250*',40.8],['Valuation','RM1,500',41.5,1],['MRTT / MLTT','ikut umur',41.75,1]];
   rows.forEach(([a,b,t,m],i)=>{const p=eb(pr(t-.1,.22),1.4);if(p<=0)return;const y=-160+i*61;g.save();g.globalAlpha=cl(p);tx(a,-385-(1-p)*200,y,46,INK,{a:'left'});if(m){const x=-385+tw(a,46)+18;R(x,y-23,196,44,22,GRN,0);tx('MASUK LOAN',x+98,y+1,28,'#fff')}tx(b,385+(1-p)*200,y,46,RED,{a:'right'});g.restore()});
   if(T>42){L([[-385,78],[385,78]],6);tx('JUMLAH',-385,122,58,INK,{a:'left'});g.save();g.translate(385,122);const s=1+.45*Math.exp(-(T-42.1)*8)*(T>42.1);g.scale(s,s);tx('± RM'+(Math.round(24600*eo(pr(42,.35))/100)*100).toLocaleString('en-US')+'++',0,0,58,RED,{a:'right'});g.restore();tx('belum termasuk deposit & MRTT/MLTT',0,176,31,'#7b7168')}}),43.75,.4)}
 else if(T<48.0)pop(44.12,540,340,0,()=>{const k=1+.025*bp();g.scale(k,k);card(700,230,()=>{tx('RUMAH PERTAMA?',0,-52,60);tx('BOLEH JIMAT!',0,38,98,GRN)})});
 else if(T<50.5)pop(48.02,540,340,0,()=>{const k=1+.035*bp();g.scale(k,k);card(860,230,()=>{tx('BAHAGIAN 2',0,-42,112,RED);tx('Cara jimat beli rumah pertama',0,58,52)})});
 else{const h=T<51.55?[50.56,'NAK TAHU','MAKLUMAT?',BLU]:T<52.93?[51.55,'KLIK NOMBOR','DI BIO!',GRN]:[52.93,'JANGAN LUPA','FOLLOW TAU!',RED];pop(h[0],540,318,0,()=>{const k=1+.03*bp();g.scale(k,k);card(Math.max(tw(h[2],98),tw(h[1],56))+90,210,()=>{tx(h[1],0,-50,56);tx(h[2],0,38,98,h[3])})})}
 // brand pill + 4-step progress
 R(36,84,300,58,29,INK,0);tx('TIPS BELI RUMAH',186,115,32,YEL);
 const n=T<5.53?0:T<12.53?1:T<20.93?2:T<27.45?3:4;if(T<50.5)for(let i=1;i<=4;i++){const x=520+(i-1)*76;if(i<4)L([[x+27,113],[x+49,113]],7,i<n?RED:INK);const c=i==n&&T<39.85;C(x,113,25*(c?1.1+.12*bp():1),i<=n?RED:'#fff',5);tx(i,x,115,30,i<=n?'#fff':INK)}}
const D0='*Anggaran: rumah RM500k, loan 90%, belum SST.';
function disc(){const l=T<12.53?[D0]:T<20.93?['*Penuh atau separa ikut harga rumah, tertakluk syarat LHDN.','Had RM750k: SPA mulai 1 Jan 2027, semak warta.']:T<27.45?[D0]:T<39.85?['*Ikut polisi, had dan kelulusan bank.','Carta ilustrasi sahaja.']:T<43.95?['*RM0 jika layak pengecualian rumah pertama.','Anggaran: rumah RM500k, loan 90%, belum SST.']:T<50.5?['*Jumlah jimat ikut syarat, kelayakan, bank dan projek.']:['Maklumat umum sahaja. Kelulusan loan ikut bank.'];
 l.forEach((s,i)=>tx(s,540,1765+i*38,29,'#4b4038',{w:600,sw:7,st:'rgba(255,250,238,.75)'}))}
// captions: words with start times; * = highlight
const CAP=[['-9 Nak|-9 beli|-9 *rumah?',.95],['1 *Jangan|1.18 tengok',1.42],['1.42 *harga|1.8 *je!',2.36],['2.44 Ada|2.64 *4|2.92 *kos|3.28 lagi',3.6],['3.6 yang|4.02 ramai|4.54 orang',4.7],['4.7 *TERLUPA!',5.45],
['5.64 Satu,',6.3],['6.34 *yuran|6.64 *guaman.',7.28],['7.34 Bayar|7.7 *peguam',8.02],['8.02 untuk|8.3 *SPA|8.92 &|9.2 *loan.',9.76],['9.82 Rumah|10.12 *developer,',10.46],['10.46 kadang-kadang',11.56],['11.56 dia|11.72 *tanggung!',12.46],
['12.58 Dua,',13.1],['13.18 *duti|13.48 *setem.',14.15],['14.22 Cukai|14.56 pada|14.8 *LHDN.',15.95],['16.06 Tapi|16.4 *rumah|16.7 *pertama',17.12],['17.12 sampai|17.78 *RM750|18.5 *ribu,',19.7],['19.78 dapat|19.98 *pengecualian!',20.85],
['20.98 Tiga,',21.7],['21.78 *yuran|22.06 *penilaian.',22.95],['23.02 Beli|23.24 *subsale,',24.05],['24.16 bank|24.3 lantik|24.6 *penilai.',25.26],['25.3 Tapi|25.64 yang|26.02 *bayar?',26.6],['26.62 *KITA!',27.38],
['27.44 Empat,',27.98],['28.02 *insurans|28.52 *loan.',29.05],['29.1 Macam|29.52 *MRTT',30.26],['30.26 dan|30.64 *MLTT.',31.7],['31.78 Makin|32 *berumur,',32.75],['32.78 makin|33.02 *mahal!',33.68],['33.72 Tapi|34.26 *insurans',34.82],['34.82 dan|34.96 *kos|35.18 *penilai,',35.86],['35.88 kebanyakannya',36.5],['36.52 *masuk|36.8 *dalam|37.08 *loan!',37.65],['37.7 Lebih|38.02 *had|38.18 *bank?',38.58],['38.62 Baru|38.96 *bayar|39.22 *sendiri.',39.8],
['39.94 Jadi|40.42 sebelum|40.78 *booking,',41.42],['41.48 kira|41.72 *semua|42.06 *kos',42.44],['42.44 ni|42.56 *dulu!',43.05],['43.1 Tapi|43.66 semua|43.86 ini',44.1],['44.1 *boleh|44.34 *jimat!',45],['45.04 untuk|45.32 *rumah|45.5 *pertama!',46.3],
['46.4 Komen|47.1 *"bahagian|47.46 *dua"',48.0],['48.06 saya|48.24 bagi|48.54 cara',48.74],['48.74 *penjimatan',49.44],['49.44 membeli|49.82 *rumah|50.02 *pertama!',50.52],
['50.56 Nak|50.72 tahu|50.98 *maklumat?',51.52],['51.55 Klik|51.8 *nombor',52.08],['52.08 *DI|52.24 *BIO!',52.88],['52.93 Jangan|53.2 lupa',53.4],['53.4 *FOLLOW|53.8 tau!',54.1],['54.14 untuk|54.42 *info',54.58],['54.62 *lebih|54.82 *lanjut!',99]]
 .map(([s,e])=>({e,w:s.split('|').map(x=>{const i=x.indexOf(' ');let w=x.slice(i+1),h=w[0]=='*';return{t:+x.slice(0,i),s:h?w.slice(1):w,h}})}));
function caption(){const c=CAP.find(c=>T>=c.w[0].t-.06&&T<c.e);if(!c)return;const sp=42;let sz=132;const full=()=>c.w.reduce((a,w)=>a+tw(w.s,sz),0)+sp*(c.w.length-1);
 if(c.w.length==1)sz=Math.min(168,132*940/tw(c.w[0].s,132));let lines=[c.w];
 if(full()>940){if(c.w.length==1||full()<1040)sz*=940/full();else{let b=1,m=1e9;for(let i=1;i<c.w.length;i++){const f=a=>a.reduce((q,w)=>q+tw(w.s,sz)+sp,0),v=Math.max(f(c.w.slice(0,i)),f(c.w.slice(i)));if(v<m){m=v;b=i}}lines=[c.w.slice(0,b),c.w.slice(b)];if(m>940)sz*=940/m}}
 const lh=sz*1.08,y0=1580-(lines.length-1)*(lh/2+22);
 lines.forEach((ln,j)=>{const w=ln.reduce((a,w)=>a+tw(w.s,sz),0)+sp*(ln.length-1);let x=540-w/2;ln.forEach((q)=>{const ww=tw(q.s,sz),p=pr(q.t-.06,.2);if(p>0){const nx=c.w[c.w.indexOf(q)+1],act=T<(nx?nx.t:q.t+.45),s=lerp(.45,1,eb(p,3.2))*(act?1.03:1);
   at(x+ww/2,y0+j*lh+(1-eo(p))*46,s,(1-eo(p))*-.12,()=>{tx(q.s,0,9,sz,INK,{sw:sz*.24});tx(q.s,0,0,sz,q.h?YEL:'#fff',{sw:sz*.2})})}x+=ww+sp})})}
// number wipe between scenes: slanted colour bands sweep across
function wipe(t,n,cols){const d=.52,p=(T-(t-d*.5))/d;if(p<=0||p>=1)return;const sl=300;cols.forEach((c,i)=>{const a=eio(cl(p*1.5-i*.08)),b=eio(cl(p*1.5-.5+i*.08));const x0=-400+b*2000,x1=-400+a*2000;if(x1>x0)PG([[x0+sl,-20],[x1+sl,-20],[x1-sl*.2,1940],[x0-sl*.2,1940]],c,i==2?9:0)});
 const q=cl((p-.3)/.4);if(n&&q>0&&q<1)at(540+lerp(260,-260,q)*Math.pow(Math.abs(q-.5)*2,3)*1.5,900,1+.25*Math.sin(q*3.14),-.08,()=>{star(330,250,14,'#fff',14);tx(n,0,20,typeof n=='number'?400:150,RED,{sw:26,st:INK})})}
const HITS=CAP.flatMap(c=>c.w.filter(w=>w.h&&w.t>0).map(w=>w.t));const LOGO=new Image();LOGO.src='logo.png';
const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;const main=g;
function render(t){T=t;let i=CUT.filter(c=>T>=c).length;main.setTransform(1,0,0,1,0,0);main.globalAlpha=1;
 g=main;g.save();SC[i]();header();disc();caption();g.restore();
 wipe(5.53,1,[YEL,'#fff',RED]);wipe(12.53,2,[YEL,'#fff',BLU]);wipe(20.93,3,[YEL,'#fff','#4b8ed6']);wipe(27.45,4,[YEL,'#fff',PUR]);wipe(39.85,'KIRA!',[RED,'#fff',YEL]);wipe(50.5,'',[GRN,'#fff',YEL]);
 for(const h of[TAP,FOL,1.62,13.62,17.95,26.64,42.1,44.14]){const f=T-h;if(f>=0&&f<.12){g.fillStyle=`rgba(255,255,255,${.38*(1-f/.12)})`;g.fillRect(0,0,W,H)}}
 g.fillStyle=RED;g.fillRect(0,0,W*T/56.6,10);
 g.save();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=7;g.shadowOffsetY=5;g.drawImage(LOGO,890,14,168,168);g.restore()}
