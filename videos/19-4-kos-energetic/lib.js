const W=1080,H=1920,INK='#2a2320',RED='#e25a48',YEL='#ffc83d',GRN='#1f9d57',BLU='#35588f',PUR='#9b6cc4';
const cv=document.getElementById('c');let g=cv.getContext('2d');
const BEAT=60/112;let T=0;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,p)=>a+(b-a)*p;
const pr=(t0,d)=>cl((T-t0)/d);
const eo=p=>1-Math.pow(1-p,3),ei=p=>p*p*p,eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const eb=(p,s=2)=>p<=0?0:p>=1?1:1+(s+1)*Math.pow(p-1,3)+s*Math.pow(p-1,2);
const el=p=>p<=0?0:p>=1?1:Math.pow(2,-9*p)*Math.sin((p*8-.75)*2*Math.PI/3)+1;
const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const beat=()=>T/BEAT, bp=()=>{const f=beat()%1;return Math.exp(-f*5)}; // pulse right on the beat
const hop=()=>Math.abs(Math.sin(Math.PI*beat())), sway=()=>Math.sin(Math.PI*beat());
function at(x,y,s,r,f,sy){g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(s,sy??s);f();g.restore()}
function P(f,fill,lw=3,st=INK){g.beginPath();f(g);if(fill){g.fillStyle=fill;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=st;g.lineJoin='round';g.lineCap='round';g.stroke()}}
const R=(x,y,w,h,r,fill,lw,st)=>P(c=>c.roundRect(x,y,w,h,r),fill,lw,st);
const C=(x,y,r,fill,lw,st)=>P(c=>c.arc(x,y,r,0,7),fill,lw,st);
const E=(x,y,a,b,fill,lw=0,rot=0)=>P(c=>c.ellipse(x,y,a,b,rot,0,7),fill,lw);
const L=(pts,lw,st=INK)=>P(c=>pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)),null,lw,st);
const PG=(pts,fill,lw,st)=>P(c=>{pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()},fill,lw,st);
function tx(s,x,y,sz,fill=INK,o={}){g.font=`${o.w||700} ${sz}px F`;g.textAlign=o.a||'center';g.textBaseline='middle';g.lineJoin='round';
  if(o.sw){g.lineWidth=o.sw;g.strokeStyle=o.st||INK;g.strokeText(s,x,y)}g.fillStyle=fill;g.fillText(s,x,y)}
const tw=(s,sz,w=700)=>{g.font=`${w} ${sz}px F`;return g.measureText(s).width};
// slam: big -> 1 (impact at t0). pop: 0 -> 1 elastic
const slamS=t0=>{const p=pr(t0-.13,.13);return p<1?lerp(3,.88,ei(p)):lerp(.88,1,el(pr(t0,.45)))};
function slam(t0,x,y,r,f){if(T<t0-.13)return;g.save();g.globalAlpha*=pr(t0-.13,.08);at(x,y,slamS(t0),r+(1-pr(t0-.13,.13))*.35,f);g.restore()}
function pop(t0,x,y,r,f,t1=1e9,d=.5){if(T<t0||T>t1+.15)return;const s=el(pr(t0,d))*(1-ei(pr(t1,.15)));if(s>.01)at(x,y,s,r,f)}
// ---------- effects
function burst(x,y,t0,r=260,col=YEL,n=14){const p=pr(t0,.42);if(p<=0||p>=1)return;g.save();g.globalAlpha=1-ei(p);
  for(let i=0;i<n;i++){const a=i/n*6.283+.2,r0=r*(.5+.55*eo(p)),r1=r*(.8+.45*eo(p));L([[x+Math.cos(a)*r0,y+Math.sin(a)*r0],[x+Math.cos(a)*r1,y+Math.sin(a)*r1]],16*(1-p)+3);L([[x+Math.cos(a)*r0,y+Math.sin(a)*r0],[x+Math.cos(a)*r1,y+Math.sin(a)*r1]],10*(1-p)+1,col)}g.restore()}
function star(rO,rI,n,fill,lw=6){PG([...Array(n*2)].map((_,i)=>{const a=i/n*Math.PI,r=i%2?rI:rO;return[Math.cos(a)*r,Math.sin(a)*r]}),fill,lw)}
function confetti(t0,x,y,n=70,sp=1500,dur=2.2,cols=[RED,YEL,GRN,'#4b8ed6',PUR,'#fff']){const t=T-t0;if(t<0||t>dur)return;
  for(let i=0;i<n;i++){const sd=i%2?1:-1;x=sd<0?-30:1110;const a=-Math.PI/2-sd*(.15+.85*rnd(i+t0)),v=sp*(.5+1.1*rnd(i*3+1)),k=1.9,q=(1-Math.exp(-k*t))/k;
    const px=x+Math.cos(a)*v*q,py=y+Math.sin(a)*v*q+520*t*t*.55;g.save();g.globalAlpha=cl((dur-t)*2.5);g.translate(px,py);g.rotate(t*(4+8*rnd(i))+i);g.scale(1,Math.cos(t*(7+6*rnd(i+9))));R(-13,-8,26,16,3,cols[i%cols.length],3);g.restore()}}
function speed(t0,d,cx=540,cy=900,col='#fff'){const p=pr(t0,d);if(p<=0||p>=1)return;const f=Math.floor(T*15);g.save();g.globalAlpha=.85*Math.min(1,(1-p)*3);
  for(let i=0;i<44;i++){const a=(i+rnd(i+f*7))/44*6.283,r0=560+260*rnd(i*5+f),w=.012+.02*rnd(i+f);PG([[cx+Math.cos(a)*r0,cy+Math.sin(a)*r0*1.35],[cx+Math.cos(a-w)*1700,cy+Math.sin(a-w)*1700],[cx+Math.cos(a+w)*1700,cy+Math.sin(a+w)*1700]],col,0)}g.restore()}
// ---------- characters (unit space, feet at 0,0)
function face(mood,mouth,skin,cx,cy){ // happy smile shock sad flat
  const bl=(T%2.3)<.1;
  for(const s of[-1,1]){const x=cx+s*19,y=cy-4;E(cx+s*33.5,cy+14,10.5,6.5,'#f8b4c4');
    if(mood=='happy')P(c=>c.arc(x,y+4,10,Math.PI*1.12,Math.PI*1.88),null,3.6);
    else if(bl&&mood!='shock')L([[x-10,y],[x+10,y]],3.4);
    else{const r=mood=='shock'?14:12;C(x,y,r,'#fff',2.6);const lx=cl(LOOK[0],-1,1)*4,ly=cl(LOOK[1],-1,1)*4;C(x+lx,y+ly,mood=='shock'?5:6.6,INK,0);C(x+lx+2,y+ly-2,2,'#fff',0);
      if(mood=='sad'||mood=='flat'){g.save();g.beginPath();g.arc(x,y,r+1.6,0,7);g.clip();g.fillStyle='#fff';g.fillRect(x-16,y-16,32,mood=='sad'?13:11);g.restore();L([[x-12,y-3-(mood=='sad'?s*2:0)],[x+12,y-3+(mood=='sad'?s*2:0)]],3)}}
    if(mood=='shock')P(c=>c.arc(x,y-14,11,Math.PI*1.2,Math.PI*1.8),null,3);
    if(mood=='sad')L([[x-9,y-20-s*-3],[x+9,y-20+s*3]],3);
    if(mood=='smile')P(c=>c.arc(x,y-12,11,Math.PI*1.25,Math.PI*1.75),null,2.6)}
  const my=cy+23,o=mouth;
  if(mood=='sad'||mood=='flat'){if(o>.12)E(cx,my+4,8+4*o,3+9*o,'#7a1f1f',3);else P(c=>c.arc(cx,my+10,10,Math.PI*1.2,Math.PI*1.8),null,3)}
  else if(mood=='shock')E(cx,my+4,6.5+3*o,7+9*o,'#7a1f1f',3);
  else if(mood=='happy'||o>.1){const w=13+3*(mood=='happy'),h=(mood=='happy'?9:3)+15*o;g.save();P(c=>{c.moveTo(cx-w,my-2);c.lineTo(cx+w,my-2);c.bezierCurveTo(cx+w,my+h*1.25,cx-w,my+h*1.25,cx-w,my-2);c.closePath()},'#7a1f1f',3);g.clip();E(cx,my+h+1,9,6,'#f0828c');g.restore();P(c=>{c.moveTo(cx-w,my-2);c.lineTo(cx+w,my-2);c.bezierCurveTo(cx+w,my+h*1.25,cx-w,my+h*1.25,cx-w,my-2);c.closePath()},null,3)}
  else P(c=>c.arc(cx,my-7,11,.25*Math.PI,.75*Math.PI),null,3)}
let LOOK=[0,0];
function arm(sx,sy,hx,hy,side,col,foreCol,thick){const a=60,b=62;let dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy);const m=a+b-2;if(d>m){dx*=m/d;dy*=m/d;hx=sx+dx;hy=sy+dy;d=m}d=Math.max(d,12);
  const A=Math.acos(cl((a*a+d*d-b*b)/(2*a*d),-1,1)),base=Math.atan2(dy,dx),c1=[sx+Math.cos(base+A)*a,sy+Math.sin(base+A)*a],c2=[sx+Math.cos(base-A)*a,sy+Math.sin(base-A)*a];
  const e=(side*c1[0]>side*c2[0])?c1:c2;
  if(thick){L([[sx,sy],e,[hx,hy]],21);L([[sx,sy],e,[hx,hy]],15,foreCol)}else{L([e,[hx,hy]],5)}
  C(hx,hy,9.5,'#fff',3);if(!thick){L([[sx,sy],e],19);L([[sx,sy],e],13,col)}return[hx,hy]}
const POSE={idle:[-50,-105,50,-105],point:[-50,-105,118,-262],pointUp:[-50,-105,88,-335],cheer:[-92,-338,92,-338],shock:[-54,-292,54,-292],shrug:[-122,-240,122,-240],give:[-46,-110,122,-215],hips:[-42,-150,42,-150],stop:[-40,-140,100,-290],tell:[-88,-212,96,-250],down:[-60,-100,70,-95],pointL:[-118,-262,50,-105]};
function track(keys){let i=0;while(i<keys.length-1&&T>=keys[i+1][0])i++;const k=keys[i],q=keys[Math.max(0,i-1)],p=i?eb(pr(k[0],.24),1.6):1;const a=POSE[q[1]],b=POSE[k[1]];return{h:a.map((v,j)=>lerp(v,b[j],p)),mood:k[2],name:k[1],since:T-k[0],look:k[3]||[0,0]}}
function jumpY(js){let y=0,sq=0;for(const [t,h=90,d=.42]of js||[]){const p=(T-t)/d;if(p>0&&p<1){y=-h*4*p*(1-p);sq=-.05}else if(p>=1&&p<1.35)sq=.13*Math.sin((p-1)/.35*Math.PI);else if(p>-.2&&p<=0)sq=.1*(p+.2)/.2}return[y,sq]}
function body(x,y,k,o,f){const[jy,sq]=jumpY(o.jumps),b=hop()*(o.groove??1),s=sq+.028*bp()*(o.groove??1);
  E(x,y+4,72*k*(1+jy/900),10*k,'rgba(40,30,20,.22)');
  at(x+(o.dx||0),y+jy*(k/2),k,(o.tilt||0)+sway()*.035*(o.groove??1),()=>{g.scale(1+s*.7,1-s);f(b)})}
function wig(h,name,b){const s=sway();if(name=='cheer')return[h[0]-14*s,h[1]+16*b,h[2]-14*s,h[3]+16*b];if(name=='idle'||name=='down')return[h[0]+9*s,h[1]-9*b,h[2]+9*s,h[3]-9*b];return[h[0]+4*s,h[1]-5*b,h[2]+3*s,h[3]-7*b]}
function girl(x,y,k,o){const p=track(o.keys);LOOK=p.look;const t=p.mood=='sad'?.03:0;let hand;
  const mouth=o.mute?0:ENV[Math.min(ENV.length-1,Math.floor(T*30))];
  body(x,y,k,{...o,tilt:(o.tilt||0)+t},b=>{const h=wig(p.h,p.name,b);
    for(const s of[-1,1]){L([[s*16,-22],[s*16,-6]],5);E(s*17,-1,18,8,'#f6cfae',3)}
    P(c=>{c.moveTo(-43,-146);c.lineTo(43,-146);c.lineTo(65+5*sway(),-22);c.quadraticCurveTo(0,-14,-65+5*sway(),-22);c.closePath()},'#3b8e7b',3);
    L([[-16,-140],[-22,-26]],2.4,'#2c7263');L([[16,-140],[24,-26]],2.4,'#2c7263');
    R(-43,-190,86,45,3,'#fff',3);
    P(c=>{c.moveTo(-69,-318);c.bezierCurveTo(-74,-262,-70,-215,-54,-196);c.quadraticCurveTo(0,-170,54,-196);c.bezierCurveTo(70,-215,74,-262,69,-318);c.closePath()},'#e6cba2',3);
    P(c=>{c.moveTo(-40,-222);c.quadraticCurveTo(0,-206,22,-183)},null,2.6,'#cda97a');
    g.save();g.translate(0,-300);g.rotate(sway()*.05+(p.mood=='sad'?.07:0));g.translate(0,300);
    C(0,-319,69,'#e6cba2',3);P(c=>c.arc(0,-312,60,Math.PI*1.2,Math.PI*1.8),null,2.4,'#cda97a');C(0,-311,50,'#fff',3);
    face(p.mood,mouth,'#fff',0,-311);
    if(o.cry&&T>o.cry)for(const s of[-1,1])for(let i=0;i<3;i++){const q=((T-o.cry)*2.2+i/3)%1;E(s*(24+q*22),-300+q*70,5*(1-q*.4),8*(1-q*.4),'#6fc0f5',2)}
    g.restore();
    arm(-33,-219,h[0],h[1],-1,'#fff');hand=arm(33,-219,h[2],h[3],1,'#fff');if(o.hold)at(hand[0],hand[1],1,0,o.hold)})}
function man(x,y,k,o){if(o.voice)o.talk=ENV[Math.min(ENV.length-1,Math.floor(T*30))];const p=track(o.keys);LOOK=p.look;body(x,y,k,o,b=>{const h=wig(p.h,p.name,b),v=o.kind=='valuer'||o.hair,helm=v&&!o.hair,c1=v?'#ee8a34':'#2f3f5c';
    for(const s of[-1,1]){R(s*19-12,-115,24,108,3,v?'#4a4650':'#26334b',3);E(s*21,-3,19,8,INK,2)}
    P(c=>{c.moveTo(-38,-222);c.quadraticCurveTo(0,-236,38,-222);c.lineTo(40,-110);c.lineTo(-40,-110);c.closePath()},c1,3);
    if(!v){PG([[-14,-229],[14,-229],[0,-196]],'#fff',2.4);PG([[-6,-222],[6,-222],[9,-180],[0,-168],[-9,-180]],RED,2.4)}
    g.save();g.translate(0,-250);g.rotate(sway()*-.06);g.translate(0,250);
    C(0,-296,57,'#fff',3);
    if(helm){P(c=>{c.arc(0,-318,56,Math.PI,0);c.closePath()},YEL,3);L([[-13,-318],[-10,-372]],2.6);L([[13,-318],[10,-372]],2.6);R(-71,-326,142,12,6,YEL,3)}
    else P(c=>{c.moveTo(-57,-300);c.bezierCurveTo(-72,-378,72,-378,57,-300);c.bezierCurveTo(44,-332,-44,-332,-57,-300)},INK,3);
    face(p.mood,o.talk||0,'#fff',0,-290);g.restore();
    arm(-34,-212,h[0],h[1],-1,c1,c1,1);const q=arm(34,-212,h[2],h[3],1,c1,c1,1);if(o.hold)at(q[0],q[1],1,0,o.hold)})}
// ---------- props
function house(x,y,k,col,o={}){at(x,y,k*(1+.012*bp()),0,()=>{R(-141,-197,282,197,2,'#fdf4df',4);
  for(const s of[-1,1]){R(s*91-34,-152,68,72,6,'#bfe6ff',3.4);L([[s*91,-152],[s*91,-80]],3);L([[s*91-34,-116],[s*91+34,-116]],3)}
  R(-31,-119,62,119,4,'#b37a49',3.4);C(18,-59,5,YEL,2);PG([[-173,-196],[0,-329],[173,-196]],col,4);C(0,-245,23,'#bfe6ff',4)},k*(1+.05*bp()))}
function bag(n,x,y,k,col=RED){at(x,y,k,sway()*.05*(n%2?1:-1),()=>{const d=col==RED?'#c4463a':'#187a43';PG([[-26,-102],[-13,-96],[0,-106],[13,-96],[26,-102],[18,-76],[-18,-76]],d,3.4);P(c=>{c.moveTo(-17,-78);c.bezierCurveTo(-48,-62,-58,-20,-50,-8);c.quadraticCurveTo(0,6,50,-8);c.bezierCurveTo(58,-20,48,-62,17,-78);c.closePath()},col,3.4);C(0,-38,24,'#fff',3.4);col==RED?tx(n,0,-36,34,RED):L([[-10,-38],[-3,-29],[11,-47]],6,GRN)})}
function cash(x,y,k,r){at(x,y,k,r,()=>{R(-38,-20,76,40,5,PUR,3.4);R(-32,-14,64,28,3,null,1.6,'#7b4ea6');tx('100',-14,1,17,'#fff');C(17,0,9,'#b48ddb',2.4)})}
function doc(lbl,col){R(-52,-70,104,140,6,'#fff',3.4);P(c=>c.roundRect(-56,-76,112,40,6),col,3.4);tx(lbl,0,-55,25,'#fff');for(let i=0;i<3;i++)L([[-36,-18+i*16],[36-(i==2?28:0),-18+i*16]],4,'#c9bfb2');P(c=>{c.moveTo(-30,46);c.bezierCurveTo(-20,24,-14,62,-2,42);c.bezierCurveTo(6,30,10,58,22,42)},null,3.6,BLU)}
function sticker(lines,col,bg,w,h){g.save();g.shadowColor='rgba(0,0,0,.25)';g.shadowOffsetY=10;R(-w/2,-h/2,w,h,22,bg,0);g.restore();R(-w/2,-h/2,w,h,22,bg,9,col);lines.forEach(l=>tx(l[0],0,l[1],l[2],l[3]||col))}
function card(w,h,f){g.save();g.shadowColor='rgba(0,0,0,.22)';g.shadowOffsetY=12;R(-w/2,-h/2,w,h,28,'#fff',0);g.restore();R(-w/2,-h/2,w,h,28,'#fff',7);f()}
function cloud(x,y,k){at(x,y,k,0,()=>P(c=>{c.moveTo(-50,28);c.arc(-40,6,22,2,4.6);c.arc(-10,-10,30,3.5,5.9);c.arc(32,-2,24,4.6,7.2);c.arc(46,18,11,5.4,7.8);c.closePath()},'#fff',2.6))}
const GY=1230;
function outdoors(){g.fillStyle='#bde6ff';g.fillRect(-900,-900,2900,2200);for(let i=0;i<12;i++){const a=i/12*6.283+T*.3;PG([[540,820],[540+Math.cos(a)*2400,820+Math.sin(a)*2400],[540+Math.cos(a+.24)*2400,820+Math.sin(a+.24)*2400]],'rgba(255,255,255,.28)',0)}const d=(T*70)%1500;cloud(1300-d,520,2);cloud(((1900-T*45)%1500+1500)%1500-200,640,1.6);
  P(c=>{c.moveTo(-900,GY);c.quadraticCurveTo(-300,820,200,1010);c.quadraticCurveTo(700,1180,1100,1000);c.quadraticCurveTo(1500,860,2000,GY);c.closePath()},'#9ad585',5);floor('#d9cdb8','#b9ab95')}
function floor(col,ln){g.fillStyle=col;g.fillRect(-900,GY,2900,1700);for(let i=-9;i<14;i++)L([[540+(i-2)*150,GY],[540+(i-2)*330,GY+1200]],3.5,ln);L([[-900,GY],[2000,GY]],6)}
function room(col,ln,fl,fn){g.fillStyle=col;g.fillRect(-900,-900,2900,2200);for(let y=-880;y<GY;y+=96)L([[-900,y],[2000,y]],4,ln);floor(fl,fn)}
function sun(cx=540,cy=760){g.fillStyle='#ffe38f';g.fillRect(-900,-900,2900,3000);for(let i=0;i<16;i++){const a=i/16*6.283+T*.35;PG([[cx,cy],[cx+Math.cos(a)*2600,cy+Math.sin(a)*2600],[cx+Math.cos(a+.2)*2600,cy+Math.sin(a+.2)*2600]],'#ffcf57',0)}g.fillStyle='#ecd6ab';g.fillRect(-900,GY,2900,1700);L([[-900,GY],[2000,GY]],6)}
// ---------- camera: keys [t, zoom, fx, fy, dur]; focus lands on (540,900)
let SHAKES=[];
function punch(){let t=-9;for(const h of HITS)if(h<=T)t=h;return .055*Math.exp(-(T-t)*7.5)}   // kick on every highlighted word
function cam(keys,f){let i=0;while(i<keys.length-1&&T>=keys[i+1][0])i++;const k=keys[i],q=keys[Math.max(0,i-1)],p=i?eb(pr(k[0],k[4]||.26),.9):1;
  const dr=1+.02*Math.min(2.5,T-k[0]),z=lerp(q[1]*(1+.02*Math.min(2.5,k[0]-q[0])),k[1]*dr,p)*(1+.016*bp()+punch()),x=lerp(q[2],k[2],p),y=lerp(q[3],k[3],p);let sx=0,sy=0;
  for(const[t,a=22]of SHAKES){const d=T-t;if(d>=0&&d<.4){const e=a*Math.exp(-d*9);sx+=Math.sin(d*95)*e;sy+=Math.cos(d*80)*e}}
  g.save();g.translate(540+sx,900+sy);g.scale(z,z);g.translate(-x,-y);f();g.restore()}
