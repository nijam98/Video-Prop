// Cover TikTok: rumah di atas tanah, 4 kos tertanam di bawah.
// Grid profil TikTok potong ke 3:4, jadi semua isi penting duduk dalam y 240..1680.
const LOGO=new Image();LOGO.src='logo.png';
const SOIL=1240;
function big(s,x,y,sz,col,rot,sw=.2){at(x,y,1,rot,()=>{for(let d=26;d>0;d-=2)tx(s,0,d,sz,INK,{sw:sz*sw});tx(s,0,0,sz,col,{sw:sz*sw})})}
function cover(){T=BEAT*2.999; // antara dua beat: watak diam
 // langit + sinar
 g.fillStyle='#e8503d';g.fillRect(0,0,W,H);
 for(let i=0;i<18;i++){const a=i/18*6.283+.06;PG([[600,980],[600+Math.cos(a)*2400,980+Math.sin(a)*2400],[600+Math.cos(a+.175)*2400,980+Math.sin(a+.175)*2400]],'#ee6a57',0)}
 // tanah: rumput, lapisan, batu
 g.fillStyle='#7a4a2e';g.fillRect(0,SOIL,W,H-SOIL);
 P(c=>{c.moveTo(-20,1660);c.quadraticCurveTo(270,1610,540,1665);c.quadraticCurveTo(810,1715,1100,1650);c.lineTo(1100,1940);c.lineTo(-20,1940);c.closePath()},'#5f3822',0);
 for(let i=0;i<34;i++){const x=rnd(i)*1080,y=1325+rnd(i+70)*580;E(x,y,7+11*rnd(i+9),5+6*rnd(i+5),i%2?'#93603d':'#4e2d1b',0,rnd(i)*2)}
 P(c=>{c.moveTo(-20,SOIL);c.lineTo(1100,SOIL);c.lineTo(1100,SOIL+34);for(let x=1100;x>-20;x-=70)c.quadraticCurveTo(x-35,SOIL+72,x-70,SOIL+34);c.closePath()},'#6cc35a',8);
 // rumah + harga
 house(750,SOIL,1.22,'#4b8ed6');
 at(750,1132,.93,-.04,()=>{R(-215,-62,430,124,24,'#fff',9);tx('RM500,000',0,5,78,INK)});
 girl(245,SOIL+2,1.07,{groove:0,keys:[[0,'shock','shock',[.6,1]]]});
 // beg kos dalam lubang
 P(c=>c.roundRect(50,1326,980,226,105),'#43261a',8);
 for(let i=0;i<4;i++)at(180+i*240,1530+(i%2?-5:3),1.75,(i%2?1:-1)*.05,()=>{bag(i+1,0,0,1)});
 // tajuk
 at(322,324,.95,-.03,()=>{R(-262,-62,524,124,30,'#fff',11);tx('BELI RUMAH?',0,5,76,RED)});
 E(593,494,26,26,INK);big('4 KOS',500,492,240,'#fff',-.03,.21);
 big('TERSEMBUNYI!',540,688,137,YEL,-.03,.21);
 // jalur bawah
 at(540,1598,.94,-.02,()=>{R(-410,-68,820,136,34,YEL,12);tx('RAMAI TERLUPA!',0,6,98,INK)});
 g.save();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=9;g.shadowOffsetY=6;g.drawImage(LOGO,852,262,186,186);g.restore()}
