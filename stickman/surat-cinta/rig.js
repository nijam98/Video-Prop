// Lukisan asas: garisan tangan, watak stickman (IK) dan prop.
const cv=document.getElementById('c'),g=cv.getContext('2d');
const INK='#F5ECD9',GOLD='#FFCB4D',MUTE='#66719F',DEEP='#141B3C',NAVY='#1F4480';
let T=0,BOIL=0;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lp=(a,b,k)=>a+(b-a)*k;
const ez=k=>{k=cl(k);return k*k*(3-2*k)};
const seg=(t,a,b)=>ez((t-a)/(b-a));
const back=k=>{k=cl(k);const c=1.7;return 1+(c+1)*(k-1)**3+c*(k-1)**2};
const h=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const noise=(x,s)=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lp(h(i+s*57),h(i+1+s*57),u)*2-1};
function mix(a,b,k){ // campur dua pose
  const o={...a};for(const q in b){const u=a[q],v=b[q];
    if(typeof v==='number')o[q]=lp(typeof u==='number'?u:0,v,k);
    else if(Array.isArray(v)&&Array.isArray(u))o[q]=v.map((n,i)=>lp(u[i],n,k));
    else o[q]=k>.5?v:u}return o}
let SID=0;
function wob(pts,amp=1.7){ // garisan bergetar halus macam lukisan tangan
  const s=++SID+BOIL*13,out=[];let d=0;
  for(let i=0;i<pts.length-1;i++){const[a,b]=pts[i],[c,e]=pts[i+1],L=Math.hypot(c-a,e-b),n=Math.max(1,Math.round(L/16));
    for(let j=0;j<n;j++){const k=j/n;out.push([lp(a,c,k)+noise(d/45,s)*amp,lp(b,e,k)+noise(d/45,s+500)*amp]);d+=L/n}}
  out.push(pts[pts.length-1]);return out}
function trace(p){g.beginPath();g.moveTo(...p[0]);for(let i=1;i<p.length-1;i++)g.quadraticCurveTo(...p[i],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);g.lineTo(...p[p.length-1])}
function ln(pts,c=INK,w=11,amp){g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';trace(wob(pts,amp));g.stroke()}
function poly(pts,fill,c=INK,w=8,amp){trace(wob([...pts,pts[0]],amp));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(c){g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.stroke()}}
const arc=(x,y,rx,ry,a,b,n=14)=>Array.from({length:n+1},(_,i)=>{const q=lp(a,b,i/n);return[x+Math.cos(q)*rx,y+Math.sin(q)*ry]});
const ell=(x,y,rx,ry,f,c,w)=>poly(arc(x,y,rx,ry,0,Math.PI*1.94,24),f,c,w,1.2);
const bez=(a,b,c,n=12)=>Array.from({length:n+1},(_,i)=>{const k=i/n,m=1-k;return[0,1].map(z=>m*m*a[z]+2*m*k*b[z]+k*k*c[z])});
function at(x,y,s,r,f,sx=1){g.save();g.translate(x,y);g.rotate(r||0);g.scale(s*sx,s);f();g.restore()}
function glow(x,y,r,a=1,c='255,203,77'){g.save();g.globalCompositeOperation='lighter';const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${.55*a})`);q.addColorStop(.4,`rgba(${c},${.18*a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
function txt(s,x,y,z,c=INK,f='Hand',al='center'){g.font=`${z}px ${f}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y)}
function ik(a,b,l1,l2,dir){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;const m=(l1+l2)*.999;
  if(d>m){b=[a[0]+dx/d*m,a[1]+dy/d*m];dx=b[0]-a[0];dy=b[1]-a[1];d=m}
  const q=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1))*dir,r=Math.atan2(dy,dx)+q;return[[a[0]+Math.cos(r)*l1,a[1]+Math.sin(r)*l1],b]}
const limb=(a,m,b)=>[a,...bez([lp(a[0],m[0],.8),lp(a[1],m[1],.8)],m,[lp(m[0],b[0],.2),lp(m[1],b[1],.2)],5),b];

// ---- pose asas (x ke depan, y negatif = atas, asal di lantai)
const STAND={hip:[0,-210],lean:0,head:0,hl:[-48,-222],hr:[52,-222],fl:[-34,0],fr:[36,0],brow:.3,mouth:0,eye:1,look:[0,0],tear:0};
const SIT={hip:[0,-34],lean:.1,head:.12,hl:[70,-70],hr:[92,-74],sit:1,brow:.4,mouth:0,eye:1,look:[.4,.6],tear:0};
const HUG={hip:[-62,-22],lean:.3,head:.42,hl:[92,-92],hr:[104,-70],fl:[82,0],fr:[106,0],brow:1,mouth:-1,eye:0,look:[0,0],tear:1};
function fig(x,y,p,o={}){
  const s=o.s||1,face=o.face||1,col=o.col||INK,W=o.w||12;const R={};
  at(x,y,s,0,()=>{
    const br=Math.sin(T*1.9+x)*2.2,lean=p.lean+(o.sob||0)*Math.sin(T*17)*.012;
    const H=p.hip,ax=Math.sin(lean),ay=Math.cos(lean),S=[H[0]+ax*(184+br),H[1]-ay*(184+br)-(o.sob||0)*Math.abs(Math.sin(T*8.5))*5];
    const ha=lean*.6+p.head,N=[S[0]+Math.sin(ha)*76,S[1]-Math.cos(ha)*76];
    // kaki
    if(p.sit){ln(limb(H,[-84,-52],[34,-10]),col,W);ln(limb(H,[104,-56],[-14,-8]),col,W)}
    else if(!o.robe){for(const f of[p.fl,p.fr]){const[k,e]=ik(H,f,108,108,-1);ln(limb(H,k,e),col,W);ln([e,[e[0]+24,e[1]]],col,W)}}
    const A=(hd)=>{const[k,e]=ik(S,hd,94,94,o.elbow||1);ln(limb([S[0],S[1]+6],k,e),col,W);return e};
    R.hl=A(p.hl);
    if(o.robe){poly([[S[0]-26,S[1]+4],[S[0]+26,S[1]+4],[H[0]+78,-14],[H[0]-78,-14]],o.robe,col,9);ln([[-26,-8],[-26,0]],col,W);ln([[26,-8],[30,0]],col,W)}
    else ln([H,[lp(H[0],S[0],.5)-ay*lean*16,lp(H[1],S[1],.5)],S],col,W);
    ln([S,[S[0]+Math.sin(ha)*18,S[1]-Math.cos(ha)*18]],col,W);
    // kepala
    at(N[0],N[1],1,ha,()=>{
      if(o.tudung)poly([[0,-72],[44,-60],[70,-18],[72,34],[92,96],[30,112],[-40,110],[-88,90],[-70,30],[-70,-20],[-44,-60]],o.tudung,col,8);
      ell(0,0,58,58,o.skin||'#202A57',col,10);
      if(o.kop){poly([[-55,-22],[-51,-54],[-30,-73],[0,-78],[30,-73],[51,-54],[55,-22],[0,-31]],'#FBF6EA',col,7);ln(bez([-52,-38],[0,-50],[52,-38]),'#C9BFA6',3.5)}
      if(o.beard)at(0,0,1,0,()=>{const b=cl(o.beard),B=(y,d)=>y+d*b;poly([[-52,20],[-40,B(44,18)],[-12,B(56,38)],[18,B(56,36)],[42,B(42,18)],[54,18],[34,B(50,-10)],[6,B(56,-8)],[-26,B(50,-10)]],'#E9E6E0',null)});
      const lx=p.look[0]*13+8,ly=p.look[1]*11,blink=(T*.31+x*.001)%1<.035?0:1,E=p.eye*blink;
      for(const q of[-21,21]){const X=q+lx,Y=-4+ly;
        if(E>.35){g.fillStyle=col;g.beginPath();g.ellipse(X,Y,6.5,9*E,0,0,7);g.fill();if(p.tear>.1){g.fillStyle='#9FD0FF';g.beginPath();g.ellipse(X,Y+8,7,3.5,0,0,7);g.fill()}}
        else ln(bez([X-12,Y],[X,Y+(p.mouth>.1?-12:11)],[X+12,Y]),col,5,.5);
        const n=q<0?12:-12;ln([[X-n,Y-22+p.brow*5],[X+n,Y-22-p.brow*8]],col,5,.5)}
      const my=27+ly*.7,m=p.mouth;ln(bez([lx-16,my-m*5],[lx,my+m*15],[lx+16,my-m*5]),col,5.5,.5);
      if(p.tear>.05)for(const q of[-21,21])for(let i=0;i<2;i++){const k=(T*.62+i*.5+(q>0?.23:0))%1;g.globalAlpha=p.tear*Math.sin(k*Math.PI);g.fillStyle='#A9D6FF';
        g.beginPath();const X=q+lx+(q<0?-3:3),Y=8+ly+k*46;g.moveTo(X,Y-10);g.quadraticCurveTo(X+8,Y+3,X,Y+7);g.quadraticCurveTo(X-8,Y+3,X,Y-10);g.fill()}
      g.globalAlpha=1});
    if(o.held)o.held(R,p,S,N);
    R.hr=A(p.hr);R.S=S;R.N=N;
    if(o.front)o.front(R,p,S,N);
  },face);
  R.w=q=>[x+q[0]*s*face,y+q[1]*s];return R}

// ---- prop
function envelope(x,y,s=1,r=0,o={}){if(o.glow!==0)glow(x,y,210*s,(o.glow??1)*(.9+.1*Math.sin(T*3)));
  at(x,y,s,r,()=>{g.globalAlpha=o.a??1;poly([[-66,-44],[66,-44],[66,44],[-66,44]],o.dim?'#A99B78':'#FFF3D0',o.dim?'#6F6650':'#B98A2C',5);
    ln([[-64,42],[-14,0]],'#C9A24A',3.5);ln([[64,42],[14,0]],'#C9A24A',3.5);ln([[-64,-42],[0,14],[64,-42]],'#B98A2C',5);
    heart(0,8,.42,'#D9483B')})}
function heart(x,y,s,c,a=1){at(x,y,s,0,()=>{g.globalAlpha*=a;g.fillStyle=c;g.beginPath();g.moveTo(0,34);g.bezierCurveTo(-60,-6,-34,-46,0,-18);g.bezierCurveTo(34,-46,60,-6,0,34);g.fill()})}
function quran(x,y,s,r=0,gl=1){if(gl)glow(x,y,230*s,gl);at(x,y,s,r,()=>{poly([[-58,-78],[58,-78],[58,78],[-58,78]],'#1D6B58',INK,6);poly([[-44,-64],[44,-64],[44,64],[-44,64]],null,GOLD,3.5);
  poly([[-20,-20],[20,-20],[20,20],[-20,20]],GOLD,null);at(0,0,1,Math.PI/4,()=>poly([[-20,-20],[20,-20],[20,20],[-20,20]],GOLD,null));ell(0,0,9,9,'#1D6B58')})}
function rehal(x,y,s,gl){glow(x,y-120*s,330*s,gl);at(x,y,s,0,()=>{ln([[-70,0],[52,-92]],'#C08A4E',13);ln([[70,0],[-52,-92]],'#C08A4E',13);
  poly([[0,-96],[-40,-116],[-104,-122],[-104,-168],[-42,-164],[0,-142]],'#FFF6DF',INK,5);poly([[0,-96],[40,-116],[104,-122],[104,-168],[42,-164],[0,-142]],'#FFF6DF',INK,5);
  for(let i=0;i<3;i++){ln([[-92,-134-i*10],[-46,-129-i*10],[-12,-116-i*9]],'#B9A777',2.5);ln([[92,-134-i*10],[46,-129-i*10],[12,-116-i*9]],'#B9A777',2.5)}})}
function mat(x,y,w){poly([[x-w,y+4],[x+w,y+4],[x+w+34,y+44],[x-w-34,y+44]],'#7A3442',INK,5);poly([[x-w+22,y+12],[x+w-22,y+12],[x+w+2,y+35],[x-w-2,y+35]],null,GOLD,3);
  for(let i=0;i<9;i++){ln([[x-w-34,y+6+i*4.4],[x-w-50,y+8+i*4.4]],'#D9C9A8',2);ln([[x+w+34,y+6+i*4.4],[x+w+50,y+8+i*4.4]],'#D9C9A8',2)}}
function cover(x,y,s,r=0,o={}){ // kulit buku, lukisan semula
  if(o.glow)glow(x,y,520*s,o.glow);
  at(x,y,s,r,()=>{poly([[-150,-206],[166,-206],[166,218],[-150,218]],'#E9E0CB',null);poly([[-164,-216],[152,-216],[152,210],[-164,210]],NAVY,'#0C2142',5,.8);
    g.fillStyle='#17366A';g.fillRect(-162,-214,20,422);
    const c='#F0C766';ln(arc(4,-172,40,20,2.2,4.1),c,2.5,.4);ln(arc(4,-172,40,20,-.95,.95),c,2.5,.4);
    txt('Surat',-120,-112,84,c,'Marc','left');txt('Cinta',-120,-36,84,c,'Marc','left');txt('dari',-118,24,30,c,'Marc','left');txt('Tuhan',-56,22,56,c,'Marc','left');
    txt('Sinopsis Tadabbur 30 Juz Al-Quran',4,62,15.5,'#E8EEF9','Nun');
    g.save();g.beginPath();g.rect(-140,70,290,138);g.clip();ln([[-140,150],[-92,120],[-66,132],[-14,88],[20,122],[52,104],[96,140],[152,128]],'#E8EEF9',3,.5);
    for(let i=0;i<7;i++)ln(Array.from({length:13},(_,k)=>[-142+k*25,146+i*6+Math.sin(k*.75+i*.45)*(12-i)]),i%2?'#8FB0DE':'#E8EEF9',1.8,.4);g.restore();
    g.fillStyle=NAVY;g.fillRect(-100,180,210,24);txt('ADNIN ROSLAN',4,193,18,c,'Nun')})}
function openbook(x,y,s,r=0,gl=1){glow(x,y-10,420*s,gl);at(x,y,s,r,()=>{poly([[0,40],[-60,26],[-128,24],[-128,-34],[-60,-34],[0,-16],[60,-34],[128,-34],[128,24],[60,26]],NAVY,INK,6);
  poly([[0,26],[-56,12],[-116,10],[-116,-44],[-56,-44],[0,-26]],'#FFF6DF','#B9A777',3);poly([[0,26],[56,12],[116,10],[116,-44],[56,-44],[0,-26]],'#FFF6DF','#B9A777',3);
  for(let i=0;i<4;i++){ln([[-104,-32+i*10],[-56,-31+i*10],[-14,-16+i*10]],'#8C7B52',3,.5);ln([[104,-32+i*10],[56,-31+i*10],[14,-16+i*10]],'#8C7B52',3,.5)}})}
function bag(x,y,s,r=0){glow(x,y,260*s,.8);at(x,y,s,r,()=>{ln(arc(0,-62,36,48,Math.PI,Math.PI*2),'#8A5A00',12);poly([[-78,-62],[78,-62],[90,82],[-90,82]],'#FFC21F','#8A5A00',8);ln(bez([-32,-4],[0,40],[32,-4]),'#8A5A00',9);ell(-32,-22,6,6,'#8A5A00',null);ell(32,-22,6,6,'#8A5A00',null)})}
function grave(x,y,s){at(x,y,s,0,()=>poly([[-34,0],[-40,-70],[-52,-104],[-30,-128],[-14,-156],[0,-178],[14,-156],[30,-128],[52,-104],[40,-70],[34,0]],'#8F97B5',INK,7))}
