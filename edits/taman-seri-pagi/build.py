import json,os,subprocess,sys,shutil,html
from concurrent.futures import ThreadPoolExecutor
SFXD="/root/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/dist/skills/media-use/audio/assets/sfx/"
# name: (in, out, [(src_time, caption)])
C=dict(
A=(0.50,3.17,[(0.5,"Depan saya ni"),(1.15,"Taman Seri Pagi"),(2.24,"Fasa 2")]),
B=(3.86,5.80,[(3.86,"Rumah 4 bilik"),(4.87,"2 tandas")]),
C=(5.97,7.62,[(5.97,"Kita ada dekat"),(6.55,"rumah show house ni")]),
D=(7.88,9.52,[(7.88,"Corner lot pun"),(8.4,"masih available lagi")]),
E=(9.64,11.15,[(9.64,"Banglo"),(10.16,"masih available lagi")]),
F=(11.36,14.25,[(11.36,"Dapat dengan satu"),(12.3,"point autogate"),(13.15,"Siap semua dah")]),
G=(14.81,15.52,[(14.81,"Jom kita masuk")]),
H=(15.88,17.45,[(15.88,"Sini ruang tamu"),(16.82,"Nampak tak?")]),
I=(17.98,19.43,[(17.98,"Konsep yang Muji")]),
J=(19.86,22.15,[(19.86,"Colour viral"),(20.9,"Lawa, cantik ni")]),
L=(24.14,25.67,[(24.14,"Kita ada"),(24.62,"master bedroom")]),
M1=(26.25,29.44,[(26.25,"Master bedroom pun"),(27.36,"muatkan katil queen"),(28.8,"pun ok")]),
M=(26.25,31.68,[(26.25,"Master bedroom pun"),(27.36,"muatkan katil queen"),(28.8,"pun ok"),(29.45,"Nak boh katil king"),(30.35,"pun ok"),(30.74,"Siap dengan ni")]),
N=(31.97,33.23,[(31.97,"Ruang wardrobe tepi")]),
P=(35.64,37.40,[(35.64,"Ni tandas untuk"),(36.38,"master bedroom")]),
R=(42.26,45.85,[(42.26,"Sangat-sangat cantik"),(43.28,"dan tinggi"),(43.92,"Ada dengan"),(44.4,"ruang pencahayaan")]),
S=(46.26,47.69,[(46.26,"Sini ruang makan"),(46.92,"ruang dapur")]),
U=(48.0,50.93,[(48.0,"Ada sliding door"),(49.2,"Setiap rumah akan dapat"),(50.26,"sliding door tepi")]),
W=(54.74,57.0,[(54.74,"Ni bilik"),(55.4,"yang keempat")]),
X=(57.34,59.30,[(57.34,"Ni bilik"),(58.0,"yang ketiga")]),
Y=(60.17,61.77,[(60.17,"Dan ni tandas"),(60.78,"yang kedua")]),
Z=(64.40,67.55,[(64.4,"Ada ruang teres"),(65.36,"dekat belakang"),(66.42,"Ruang laundry")]),
AC=(67.68,69.12,[(67.68,"Dia bagi siap"),(68.48,"belakang ni")]),
AE=(75.94,78.14,[(75.94,"Ruang laundry"),(76.64,"belakang ni"),(77.34,"ada siap dah")]),
AH=(81.46,84.20,[(81.46,"Tanah belakang"),(82.2,"lebih kurang dalam"),(82.7,"10 kaki sahaja lagi")]),
AI=(84.78,88.92,[(84.78,"Jadi yang mana berminat"),(86.1,"mencari semi-D"),(87.38,"4 bilik"),(88.0,"dekat dengan")]),
AI2=(89.42,90.54,[(89.42,"Pekan Simpang Kuala")]),
AJ=(91.30,93.54,[(91.3,"Lencong Barat"),(92.08,"nak pergi ke tol"),(92.84,"Alor Setar")]),
AK=(94.16,97.67,[(94.16,"Selatan"),(94.5,"Nak pergi ke Alor Setar Mall"),(95.42,"sangat-sangat dekat"),(96.42,"sangat-sangat berbaloi")]),
AL=(98.35,104.07,[(98.35,"Jalan nak masuk pun"),(99.25,"daripada Taman Dahlia Lama"),(100.85,"tak jauh mana"),(101.47,"lebih kurang 200 meter"),(102.6,"kita sampai ke taman ni")]),
AM=(104.57,105.81,[(104.57,"Unit tak banyak dah")]),
AN=(106.15,108.44,[(106.15,"Berminat?"),(106.62,"Isi borang"),(107.6,"dekat bawah ni")]),
AO=(108.50,111.95,[(108.5,"Ataupun macam biasa"),(109.95,"tekan link di bio"),(110.95,"terus WhatsApp saya")]),
)
# clip list: name or (name, video_in override)
V={
1:dict(acc="#FFD02E",clips=["B","A","F","G",("L",24.72),"M1",("P",35.1),("X",57.92),"W",("Y",61.0),"AM","AN","AO"],whip=["F","L","X","AM"]),
2:dict(acc="#FF6A3D",clips=["D","E","F",("AM",0.9),("S"),"U",("Z",73.95),("AC",77.1),("AE",78.53),"AH",("AN",86.6),"AO"],whip=["S","Z","AH","AN"]),
3:dict(acc="#B9F24B",clips=["F","G","H","I","J",("L",24.72),"M","N",("P",35.1),"S","AO"],whip=["H","L","S","AO"]),
4:dict(acc="#5CCBFF",clips=[("AI",0.2),("AI2",4.6),"AJ","AK","AL",("B",18.2),"R","AN","AO"],whip=["AJ","B","AN"]),
}
FPS=30
SP=1.15  # playback speed, pitch preserved
def plan(n):
  t=0;out=[]
  for c in V[n]["clips"]:
    nm,vi=(c if isinstance(c,tuple) else (c,None)); a,b,cap=C[nm]
    d=round((b-a)/SP*FPS)/FPS
    out.append(dict(n=nm,a=a,v=a if vi is None else vi,d=d,t=round(t,4),cap=cap)); t+=d
  return out,round(t,4)
def base(n):
  cl,T=plan(n); f=[];k=len(cl)
  inp=[]
  for i,c in enumerate(cl):
    inp+=["-ss",f"{c['v']:.3f}","-t",f"{c['d']*SP+.2:.3f}","-i","../mezz60.mov","-ss",f"{c['a']:.3f}","-t",f"{c['d']*SP+.1:.3f}","-i","../mezz60.mov"]
    f.append(f"[{2*i}:v]setpts=(PTS-STARTPTS)/{SP},fps=30,trim=end_frame={round(c['d']*FPS)},setpts=PTS-STARTPTS[v{i}];[{2*i+1}:a]atempo={SP},atrim=0:{c['d']:.4f},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={c['d']-.02:.4f}:d=0.02[a{i}]")
  f.append("".join(f"[v{i}][a{i}]" for i in range(k))+f"concat=n={k}:v=1:a=1[v][a0x];[a0x]highpass=f=80,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=120,loudnorm=I=-15:TP=-2:LRA=7,aresample=48000[a]")
  os.makedirs(f"v{n}/assets",exist_ok=True)
  subprocess.run(["ffmpeg","-v","error","-y",*inp,"-filter_complex",";".join(f),"-map","[v]","-map","[a]","-t",str(T),"-c:v","libx264","-preset","veryfast","-crf","15","-g","15","-pix_fmt","yuv420p","-color_primaries","bt709","-color_trc","bt709","-colorspace","bt709","-color_range","tv","-c:a","aac","-b:a","256k",f"v{n}/assets/base.mp4"],check=True)

IC=dict(
bed='<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="10.5" r="1.8"/>',
bath='<path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/>',
check='<path d="M4 12.5l5.5 5.5L20 6.5"/>',
pin='<path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
down='<path d="M12 4v15M5 12.5l7 7 7-7"/>')
def ic(k): return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">{IC[k]}</svg>'

def comp(n):
  cl,T=plan(n); at={c["n"]:c for c in cl}; H=[];J=[];S=[]; acc=V[n]["acc"]; ids=[0]
  def src(nm,s): c=at[nm]; return round(c["t"]+(s-c["a"])/SP,3)      # source time -> film time
  def end(nm): return round(at[nm]["t"]+at[nm]["d"],3)
  def clip(cls,s,e,inner,style=""):
    ids[0]+=1;i=f"g{ids[0]}"; H.append(f'<div id="{i}" class="clip {cls}" data-start="{s:.3f}" data-duration="{e-s:.3f}" data-track-index="2" style="{style}">{inner}</div>'); return i
  def sfx(name,t,vol,dur=None,off=0):
    t=max(0,t); k=len(S); L={"whoosh":.57,"whoosh-short":.57,"pop":.7,"click":.36,"impact-bass-1":2.0,"impact-bass-2":2.4,"ping":1.3,"sparkle":1.7,"notification":2.2,"chime":2.4}[name]
    d=min(dur or L,T-t-.02)
    S.append(f'<audio id="s{k}" src="assets/sfx/{name}.mp3" data-start="{t:.3f}" data-duration="{d:.3f}" data-volume="{vol}" data-fade-out="0.08" data-track-index="{10+k}"></audio>')
  def inn(sel,t,v="y:40,opacity:0",d=.28,ease="back.out(1.8)"): J.append(f'tl.from("{sel}",{{{v},duration:{d},ease:"{ease}"}},{t:.3f});')
  def out(sel,e): J.append(f'tl.to("{sel}",{{y:-24,opacity:0,duration:.14,ease:"power2.in"}},{e-.15:.3f});')
  # --- camera: a snap on every cut, slow push inside, whip on section changes
  for i,c in enumerate(cl):
    t,d=c["t"],c["d"]; z=1.0 if i%2==0 else 1.07
    if i==0: J.append(f'tl.fromTo("#cam",{{scale:1.12}},{{scale:1.0,duration:.45,ease:"power3.out"}},0);J2(0.45,{d-.45:.3f},1.0,1.045);'); continue
    if c["n"] in V[n]["whip"]:
      J.append(f'tl.fromTo("#cam",{{scale:1.32,xPercent:7}},{{scale:{z},xPercent:0,duration:.34,ease:"power3.out",immediateRender:false}},{t:.3f});'); sfx("whoosh",t-.16,.5)
    else:
      J.append(f'tl.fromTo("#cam",{{scale:{z+.09:.2f},xPercent:0}},{{scale:{z},duration:.34,ease:"power3.out",immediateRender:false}},{t:.3f});')
    J.append(f'J2({t+.34:.3f},{max(.1,d-.34):.3f},{z},{z+.045:.3f});')
  # --- captions
  for c in cl:
    for k,(s,txt) in enumerate(c["cap"]):
      st=c["t"]+max(0,s-c["a"])/SP; en=c["t"]+((c["cap"][k+1][0]-c["a"])/SP if k+1<len(c["cap"]) else c["d"])
      ws=txt.split(); i=clip("cap",st,en,f'<p style="font-size:{dict([("daripada Taman Dahlia Lama",41),("Nak pergi ke Alor Setar Mall",42),("Jadi yang mana berminat",47),("Setiap rumah akan dapat",47)]).get(txt,50)}px">'+" ".join(f"<b>{html.escape(w)}</b>" for w in ws)+"</p>")
      J.append(f'tl.from("#{i} p",{{scale:.86,y:14,duration:.14,ease:"power3.out"}},{st:.3f});')
      tot=sum(len(w)+1 for w in ws); x=0; span=min(en-st,len(txt)*.065)
      for q,w in enumerate(ws):
        a=st+span*x/tot; x+=len(w)+1; b=en if q==len(ws)-1 else st+span*x/tot
        J.append(f'tl.set("#{i} b:nth-child({q+1})",{{color:"{acc}"}},{a:.3f});'+(f'tl.set("#{i} b:nth-child({q+1})",{{color:"#fff"}},{b:.3f});' if q<len(ws)-1 else ""))
  # --- hook + film specific graphics
  def hook(lines,e,sub=None):
    i=clip("hook",0,e,"".join(f'<div class="ln {k}"><span>{x}</span></div>' for k,x in lines)+(f'<div class="sub">{ic("pin")}<span>{sub}</span></div>' if sub else ""))
    J.append(f'tl.from("#{i} .ln:not(.c)",{{scale:1.1,rotation:-1.5,duration:.3,ease:"power4.out"}},0);'); out("#"+i+" .ln,#"+i+" .sub",e)
    sfx("impact-bass-1",0,.55); return i
  def gate():
    s=at["F"]["t"]; k=clip("hook",s,end("F"),'<div class="ln a g1"><span>POINT AUTOGATE</span></div>',"--h:112px")
    inn(f"#{k} .g1",s+.1,"xPercent:-120",.26,"power4.out"); J.append(f'tl.fromTo("#{k} .g1",{{scale:1}},{{scale:1.05,duration:.12,yoyo:true,repeat:1,immediateRender:false}},{src("F",12.3):.3f});'); sfx("pop",s+.1,.5); sfx("impact-bass-2",src("F",12.3),.45)
  if n==1:
    i=hook([("a","4 BILIK"),("b","2 TANDAS"),("c","POINT AUTOGATE")],end("A"),"Taman Seri Pagi Fasa 2")
    J.append(f'tl.from("#{i} .b",{{x:-160,opacity:0,duration:.22,ease:"power4.out"}},{src("B",4.87):.3f});tl.from("#{i} .sub",{{y:30,opacity:0,duration:.25,ease:"back.out(1.8)"}},{src("A",1.15):.3f});')
    sfx("impact-bass-2",src("B",4.87),.45); sfx("pop",src("A",1.15),.45)
    t=at["A"]["t"]+.1; J.append(f'tl.from("#{i} .c",{{x:-160,opacity:0,duration:.22,ease:"power4.out"}},{t:.3f});'); sfx("pop",t,.55)
    gate()
    s=at["L"]["t"]; e=at["AM"]["t"]
    i=clip("tally",s,e,'<div class="row">'+"".join(f'<i class="k{q}">{ic("bed")}</i>' for q in range(4))+'<u></u>'+"".join(f'<i class="k{4+q}">{ic("bath")}</i>' for q in range(2))+'</div>')
    inn(f"#{i} .row",s+.1); out(f"#{i} .row",e)
    for q,(nm,lab) in enumerate([("L","MASTER BEDROOM"),("X","BILIK KETIGA"),("W","BILIK KEEMPAT"),("P","TANDAS MASTER"),("Y","TANDAS KEDUA")]):
      q=[0,2,3,4,5][q]
      t=at[nm]["t"]+.3
      if q==2: J.append(f'tl.to("#{i} .k1",{{backgroundColor:"{acc}",color:"#14171A",duration:.08}},{t:.3f});')
      J.append(f'tl.to("#{i} .k{q}",{{backgroundColor:"{acc}",color:"#14171A",duration:.08}},{t:.3f});tl.fromTo("#{i} .k{q}",{{scale:1}},{{scale:1.22,duration:.1,yoyo:true,repeat:1,ease:"power2.out",immediateRender:false}},{t:.3f});')
      sfx("pop",t,.5)
      l=clip("label",t,end("M1") if nm=="L" else end(nm),f'<span>{lab}</span>'); inn(f"#{l} span",t,"xPercent:-108",.26,"power4.out")
    i=clip("slam",at["AM"]["t"],end("AM"),'<div><span>UNIT TAK</span><br><span>BANYAK DAH</span></div>'); inn(f"#{i} div",at["AM"]["t"],"scale:1.5,rotation:-5,opacity:0",.22,"power4.out"); sfx("impact-bass-2",at["AM"]["t"]+.05,.55)
  if n==2:
    i=hook([("a","CORNER LOT"),("w","MASIH ADA")],end("D"))
    e=end("E"); s=at["E"]["t"]; j=clip("hook",s,e,'<div class="ln a"><span>BANGLO PUN</span></div><div class="ln w"><span>MASIH ADA</span></div>')
    inn(f"#{j} .ln",s,"scale:1.3,rotation:2,opacity:0",.24,"power4.out"); sfx("impact-bass-2",s,.45)
    gate()
    s=at["AM"]["t"]; i=clip("slam",s,end("AM"),'<div><span>UNIT TAK</span><br><span>BANYAK DAH</span></div>'); inn(f"#{i} div",s,"scale:1.5,rotation:-5,opacity:0",.22,"power4.out"); sfx("impact-bass-1",s+.03,.6)
    for nm,a,e,l in [("S",46.5,end("S"),"MAKAN + DAPUR"),("U",48.1,end("U"),"SLIDING DOOR TEPI"),("Z",64.5,src("Z",66.4),"TERES BELAKANG"),("AE",76.0,end("AE"),"LAUNDRY SIAP")]:
      t=src(nm,a); k=clip("label",t,e,f"<span>{l}</span>"); inn(f"#{k} span",t,"xPercent:-108",.26,"power4.out"); sfx("pop",t,.5)
    t=src("U",49.2); k=clip("note",t,end("U"),f'<div>{ic("check")}<span>Setiap rumah dapat</span></div>'); inn(f"#{k} div",t); sfx("click",t,.6)
    t=src("AH",82.6); k=clip("ruler",at["AH"]["t"]+.15,end("AH"),'<div class="num"><em>±10</em> KAKI</div><div class="bar">'+"".join("<i></i>" for _ in range(11))+'</div><div class="cap2">Tanah belakang</div>')
    J.append(f'tl.from("#{k} .bar",{{scaleX:0,duration:.9,ease:"power2.inOut"}},{at["AH"]["t"]+.2:.3f});'); inn(f"#{k} .num",t,"scale:1.4,opacity:0",.22,"power4.out"); sfx("impact-bass-2",t,.4)
    for q in range(5): sfx("click",at["AH"]["t"]+.3+q*.15,.35)
  if n==3:
    i=hook([("a","POINT AUTOGATE"),("w","SIAP SEMUA DAH")],end("F"),"Taman Seri Pagi Fasa 2")
    J.append(f'tl.from("#{i} .w",{{scale:1.6,opacity:0,duration:.22,ease:"power4.out"}},{src("F",13.12):.3f});tl.from("#{i} .sub",{{y:30,opacity:0,duration:.25,ease:"back.out(1.8)"}},.45);'); sfx("impact-bass-2",src("F",13.12),.55); sfx("pop",.45,.4)
    for nm,a,e,l in [("H",16.1,end("H"),"RUANG TAMU"),("I",18.1,end("J"),"KONSEP MUJI"),("L",24.3,end("L"),"MASTER BEDROOM"),("N",32.0,end("N"),"RUANG WARDROBE"),("P",35.7,end("P"),"TANDAS DALAM BILIK"),("S",46.5,end("S"),"MAKAN + DAPUR")]:
      t=src(nm,a); k=clip("label",t,e,f"<span>{l}</span>"); inn(f"#{k} span",t,"xPercent:-108",.26,"power4.out"); sfx("sparkle" if nm=="I" else "pop",t,.4 if nm=="I" else .5)
    t1,t2=src("M",27.9),src("M",29.95); k=clip("fit",t1,end("M"),f'<div class="r1">{ic("check")}<span>Katil queen, muat</span></div><div class="r2">{ic("check")}<span>Katil king, muat</span></div>')
    inn(f"#{k} .r1",t1); inn(f"#{k} .r2",t2); sfx("click",t1,.6); sfx("ping",t2,.35)
  if n==4:
    i=hook([("a","SEMI-D 4 BILIK"),("w","ALOR SETAR")],end("AI2"),"Dekat Pekan Simpang Kuala")
    J.append(f'tl.from("#{i} .sub",{{y:30,opacity:0,duration:.25,ease:"back.out(1.8)"}},{src("AI",88.0):.3f});tl.fromTo("#{i} .a",{{scale:1}},{{scale:1.07,duration:.12,yoyo:true,repeat:1,immediateRender:false}},{src("AI",86.7):.3f});'); sfx("pop",src("AI",88.0),.5); sfx("click",src("AI",86.7),.6)
    s,e=at["AJ"]["t"],end("AK"); k=clip("route",s,e,'<div class="line"><i></i></div>'+"".join(f'<div class="st s{q}"><b></b><span>{x}</span></div>' for q,x in enumerate(["Lencong Barat","Tol Alor Setar Selatan","Alor Setar Mall"])))
    ts=[s+.12,src("AJ",92.5),src("AK",94.86)]
    J.append(f'tl.from("#{k} .line",{{opacity:0,duration:.15}},{s:.3f});tl.fromTo("#{k} .line i",{{scaleY:0}},{{scaleY:.5,duration:.5,ease:"power2.inOut"}},{ts[1]-.4:.3f});tl.to("#{k} .line i",{{scaleY:1,duration:.5,ease:"power2.inOut"}},{ts[2]-.4:.3f});')
    for q,t in enumerate(ts): inn(f"#{k} .s{q}",t,"x:-60,opacity:0",.26); sfx("ping" if q==2 else "pop",t,.45)
    t=src("AL",101.5); k=clip("dist",src("AL",99.3),end("AL"),'<div class="from">Dari Taman Dahlia Lama</div><div class="num"><em>±<span id="mt">200</span></em> METER</div>')
    inn(f"#{k} .from",src("AL",99.3)); inn(f"#{k} .num",t-.35,"scale:1.3,opacity:0",.2,"power4.out")
    J.append(f'const o={{v:0}};tl.to(o,{{v:200,duration:.6,ease:"power2.out",onUpdate(){{document.getElementById("mt").textContent=Math.round(o.v)}}}},{t-.35:.3f});'); sfx("impact-bass-2",t+.2,.5)
    sfx("pop",src("AL",99.3),.45)
    for nm,a,l in [("B",3.95,"4 BILIK · 2 TANDAS"),("R",42.3,"TINGGI + TERANG")]:
      t=src(nm,a); q=clip("label",t,end(nm),f"<span>{l}</span>"); inn(f"#{q} span",t,"xPercent:-108",.26,"power4.out"); sfx("pop",t,.5)
  # --- CTA
  if "AN" in at:
    t=at["AN"]["t"]+.4; k=clip("cta",t,end("AN"),f'<div>{ic("down")}<span>ISI BORANG</span></div>'); inn(f"#{k} div",t,"scale:.6,opacity:0",.26); sfx("pop",t,.5)
    J.append(f'tl.fromTo("#{k} svg",{{y:-6}},{{y:12,duration:.28,yoyo:true,repeat:3,ease:"sine.inOut"}},{t+.3:.3f});')
  t=src("AO",109.9); k=clip("cta",t,T,'<div><span>TEKAN LINK DI BIO</span></div>'); inn(f"#{k} div",t,"scale:.6,opacity:0",.26); sfx("notification",t,.4)
  J.append(f'tl.fromTo("#{k} div",{{scale:1}},{{scale:1.06,duration:.22,yoyo:true,repeat:3,ease:"sine.inOut",immediateRender:false}},{t+.5:.3f});')
  css=open("style.css").read().replace("ACC",acc)+{1:".ln span{font-size:var(--h,146px)}.ln.c span{font-size:108px}",2:".ln span{font-size:var(--h,158px)}",3:".ln span{font-size:110px}",4:".ln span{font-size:124px}"}[n]
  doc=f'''<!doctype html><html lang="ms"><head><meta charset="utf-8"><title>Taman Seri Pagi {n}</title><style>{css}</style><script src="assets/gsap.min.js"></script></head><body>
<div id="root" data-composition-id="v{n}" data-start="0" data-duration="{T:.3f}" data-width="1080" data-height="1920" data-fps="30">
<div id="cam" data-layout-allow-overflow><video id="base" src="assets/base.mp4" data-start="0" data-duration="{T:.3f}" data-track-index="0" data-has-audio="true" playsinline></video></div>
{chr(10).join(H)}
{chr(10).join(S)}
</div><script>
const tl=gsap.timeline({{paused:true}});
function J2(t,d,a,b){{tl.fromTo("#cam",{{scale:a,xPercent:0}},{{scale:b,duration:d,ease:"none",immediateRender:false}},t)}}
{chr(10).join(J)}
window.__timelines=window.__timelines||{{}};window.__timelines["v{n}"]=tl;
</script></body></html>'''
  d=f"v{n}/assets"; os.makedirs(d+"/sfx",exist_ok=True); os.makedirs(d+"/fonts",exist_ok=True)
  for x in {s.split("sfx/")[1].split('"')[0] for s in S}: shutil.copy(SFXD+x,d+"/sfx/")
  shutil.copy("node_modules/gsap/dist/gsap.min.js",d); shutil.copy("node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2",d+"/fonts/archivo.woff2")
  open(f"v{n}/index.html","w").write(doc); json.dump(dict(id=f"v{n}",name=f"Taman Seri Pagi {n}"),open(f"v{n}/meta.json","w"))
  print(n,round(T,2),[(c["n"],round(c["t"],2)) for c in cl])
if __name__=="__main__":
  if "base" in sys.argv:
    with ThreadPoolExecutor(2) as p: list(p.map(base,[int(x) for x in sys.argv[2:]] or V))
  for n in V: comp(n)
