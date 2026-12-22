"""Taman Pinang Ceria: 4 HyperFrames films in the Taman Seri Pagi Fasa 2 style.
python3 build.py base [n ...]  cuts base.mp4 for each film, then writes v1..v4 (without "base": pages only)."""
import json,os,subprocess,sys,shutil,html
from concurrent.futures import ThreadPoolExecutor
E=os.environ.get
SRC=E("SRC","../src/source.mp4"); VOICE=E("VOICE","../src/voice.wav"); SFXD=E("SFXD","node_modules/hyperframes/dist/skills/media-use/audio/assets/sfx")+"/"
FPS=30; SP=1.15  # playback speed, pitch preserved
LIFT=0.45; SAT=1.12  # brighten the picture only: midtones up, black and white points fixed (LIFT=0, SAT=1 keeps it as shot)
def grade(): x="(val-16)/219"; return f"lutyuv=y='16+219*clip({x}+{LIFT}*{x}*(1-{x}),0,1)':u='128+(val-128)*{SAT}':v='128+(val-128)*{SAT}'"
# name: (in, out, [(src_time, caption)]) in seconds of the original take
C=dict(
taman=(0.56,4.36,[(.56,"Depan saya ni"),(1.14,"Taman Pinang Ceria"),(2.4,"Bukit Pinang"),(3.05,"Teres setingkat")]),
siap1=(4.95,6.87,[(4.95,"Anggaran siap"),(5.65,"lebih kurang dalam")]),
siap2=(7.19,7.90,[(7.19,"awal tahun depan")]),
siap3=(9.51,12.30,[(9.51,"Kira-kira nanti"),(10.2,"lebih kurang dalam"),(10.95,"Raya baru dapat kunci")]),
open=(12.72,13.29,[(12.72,"Open facing")]),
jiran1=(14.47,16.93,[(14.47,"Yang penting rumah ni"),(15.2,"tak menghadap dengan")]),
jiran2=(17.39,18.18,[(17.39,"jiran pun")]),
jalan=(18.71,21.14,[(18.71,"Open facing"),(19.25,"jalan utama"),(19.85,"Kita nak ke Kepala Batas")]),
banjir=(21.77,23.10,[(21.77,"Rumah ni"),(22.15,"bebas banjir")]),
spec=(25.67,29.32,[(25.67,"Rumah ni berkeluasan"),(26.7,"1,400 sqft"),(27.65,"3 bilik"),(28.5,"2 tandas")]),
porch=(30.30,32.62,[(30.3,"Ni car porch"),(31.25,"Siap semua dah dapat")]),
gate1=(33.87,34.72,[(33.87,"Autogate")]),
gate2=(35.19,37.02,[(35.19,"And then ada dengan"),(36.0,"point untuk lampu")]),
tembok=(37.84,40.62,[(37.84,"Ada tembok"),(38.5,"lebih kurang dalam"),(39.3,"4 kaki kat sini")]),
tamu=(43.41,46.06,[(43.41,"Sini ruang tamu"),(44.5,"terus ke ruang dapur")]),
master=(48.81,49.76,[(48.81,"Master bedroom yang luas")]),
tandas1=(50.74,53.43,[(50.74,"And then tandas"),(51.75,"fully tiled"),(52.5,"sampai kat atas")]),
bilik2=(57.34,60.62,[(57.34,"Bilik kedua"),(58.2,"paling special"),(58.95,"sebab dia luas"),(59.75,"dan tinggi")]),
cahaya1=(66.24,67.46,[(66.24,"Ada siap dengan")]),
cahaya2=(68.29,69.33,[(68.29,"ruang pencahayaan")]),
tandas2=(70.42,72.10,[(70.42,"Tandas yang kedua"),(71.2,"fully tiled")]),
bilik3=(74.10,75.66,[(74.1,"Ni bilik yang ketiga")]),
tanah1=(79.19,80.86,[(79.19,"Tanah belakang")]),
tanah2=(81.62,82.23,[(81.62,"lebih kurang")]),
tanah3=(82.38,84.00,[(82.38,"dalam 3 kaki saja lagi")]),
padang1=(87.55,88.63,[(87.55,"Yang ni pun unit teres")]),
padang2=(89.20,90.79,[(89.2,"tapi menghadap"),(89.85,"padang permainan")]),
pilih1=(91.07,94.28,[(91.07,"Ada 2 pilihan"),(91.95,"Nak menghadap"),(92.45,"taman permainan"),(93.75,"pun boleh")]),
pilih2=(94.89,96.35,[(94.89,"Nak menghadap"),(95.3,"jalan utama"),(95.85,"pun boleh")]),
minat=(98.22,99.37,[(98.22,"OK, yang mana berminat")]),
loan=(99.47,102.32,[(99.47,"Loan LPPSA pun boleh"),(100.62,"Loan bank pun boleh"),(101.6,"SJKP")]),
niaga=(102.32,104.88,[(102.32,"Yang berniaga"),(102.95,"perlukan SSM"),(103.75,"statement 6 bulan"),(104.4,"pun boleh")]),
)
# clip: name | (name, picture in-point) | (name, "roll") keep the previous shot running | (name, [(in, src seconds), (in, rest)])
V={
1:dict(acc="#FFD02E",tail=1.0,clips=["banjir","taman","siap1","siap2","siap3","gate1","gate2","tembok",("tamu",42.9),"master","tandas1",("minat",23.9),("loan","roll")],
  whip=["siap1","gate1","tamu","minat"]),
2:dict(acc="#FF6A3D",tail=1.0,clips=[("open",9.70),("jiran1","roll"),"jiran2","jalan","spec","padang1","padang2","pilih1",("pilih2",16.0),("tanah1",80.95),("tanah2","roll"),("tanah3","roll"),"taman",("minat",4.45),("loan","roll")],
  whip=["jalan","spec","padang1","tanah1","taman"]),
3:dict(acc="#B9F24B",tail=1.0,clips=["spec","taman",("porch",38.95),("tamu",42.9),("master",47.95),"tandas1",("bilik2",[(57.34,1.35),(62.3,0)]),"cahaya1",("cahaya2","roll"),("tandas2",71.95),("bilik3",74.65),("minat",101.65),("loan","roll")],
  whip=["porch","tamu","bilik2","tandas2","minat"]),
4:dict(acc="#5CCBFF",tail=1.4,clips=[("loan",0.45),("niaga","roll"),("taman",23.55),"gate1","gate2","tandas1",("bilik2",[(58.0,1.2),(62.6,0)]),"cahaya1",("cahaya2","roll"),"pilih1",("pilih2",16.0),"banjir",("minat",9.2)],
  whip=["taman","tandas1","pilih1","banjir"]),
}
def fl(x): return int(x*1000+1e-6)/1000  # round down, so a graphic never outlives its shot by a frame
def plan(n):
  t=0;out=[];last=len(V[n]["clips"])-1
  for i,c in enumerate(V[n]["clips"]):
    nm,vi=c if isinstance(c,tuple) else (c,None); a,b,cap=C[nm]
    d=round((b-a)/SP*FPS)/FPS; full=round((d+(V[n]["tail"] if i==last else 0))*FPS)
    if vi=="roll": p=out[-1]["pics"][-1]; pics=[(p[0]+p[1]/FPS*SP,full)]
    elif isinstance(vi,list): k=round(vi[0][1]/SP*FPS); pics=[(vi[0][0],k),(vi[1][0],full-k)]
    else: pics=[(a if vi is None else vi,full)]
    out.append(dict(n=nm,a=a,d=d,full=full/FPS,t=fl(t),e=fl(t+full/FPS),ce=fl(t+d),cap=cap,pics=pics)); t+=full/FPS
  return out,round(t,4)
def base(n):
  cl,T=plan(n); inp=[];f=[];vs=[];as_=[]
  for c in cl:
    for v,k in c["pics"]:
      j=len(inp)//6; inp+=["-ss",f"{v:.3f}","-t",f"{k/FPS*SP+.2:.3f}","-i",SRC]
      f.append(f"[{j}:v]setpts=(PTS-STARTPTS)/{SP},fps={FPS},trim=end_frame={k},setpts=PTS-STARTPTS[v{j}]"); vs.append(f"[v{j}]")
  for c in cl:
    j=len(inp)//6; inp+=["-ss",f"{c['a']:.3f}","-t",f"{c['d']*SP+.1:.3f}","-i",VOICE]
    f.append(f"[{j}:a]atempo={SP},atrim=0:{c['d']:.4f},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={c['d']-.02:.4f}:d=0.02,apad=whole_dur={c['full']:.4f}[a{j}]"); as_.append(f"[a{j}]")
  f.append("".join(vs)+f"concat=n={len(vs)}:v=1:a=0,{grade()}[v]"); f.append("".join(as_)+f"concat=n={len(as_)}:v=0:a=1,highpass=f=80,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=120,loudnorm=I=-15:TP=-2:LRA=7,aresample=48000[a]")
  os.makedirs(f"v{n}/assets",exist_ok=True)
  subprocess.run(["ffmpeg","-v","error","-y",*inp,"-filter_complex",";".join(f),"-map","[v]","-map","[a]","-t",str(T),"-c:v","libx264","-preset","veryfast","-crf","15","-g","15","-pix_fmt","yuv420p","-color_primaries","bt709","-color_trc","bt709","-colorspace","bt709","-color_range","tv","-c:a","aac","-b:a","256k",f"v{n}/assets/base.mp4"],check=True)

IC=dict(
bed='<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="10.5" r="1.8"/>',
bath='<path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/>',
check='<path d="M4 12.5l5.5 5.5L20 6.5"/>',
pin='<path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>')
def ic(k): return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">{IC[k]}</svg>'

def comp(n):
  cl,T=plan(n); at={c["n"]:c for c in cl}; H=[];J=[];S=[]; acc=V[n]["acc"]; ids=[0]
  def src(nm,s): c=at[nm]; return round(c["t"]+max(0,s-c["a"])/SP,3)   # source time -> film time
  def beg(nm): return at[nm]["t"]
  def end(nm): return at[nm]["e"]
  def clip(cls,s,e,inner,style=""):
    ids[0]+=1;i=f"g{ids[0]}"; H.append(f'<div id="{i}" class="clip {cls}" data-start="{s:.3f}" data-duration="{e-s:.3f}" data-track-index="2" style="{style}">{inner}</div>'); return i
  def sfx(name,t,vol):
    t=max(0,t); L={"whoosh":.57,"pop":.7,"click":.36,"impact-bass-1":2.0,"impact-bass-2":2.4,"ping":1.3,"sparkle":1.7,"notification":2.2}[name]; k=len(S)
    S.append(f'<audio id="s{k}" src="assets/sfx/{name}.mp3" data-start="{t:.3f}" data-duration="{min(L,T-t-.02):.3f}" data-volume="{vol}" data-fade-out="0.08" data-track-index="{10+k}"></audio>')
  def inn(sel,t,v="y:40,opacity:0",d=.28,ease="back.out(1.8)"): J.append(f'tl.from("{sel}",{{{v},duration:{d},ease:"{ease}"}},{t:.3f});')
  def out(sel,e): J.append(f'tl.to("{sel}",{{y:-24,opacity:0,duration:.14,ease:"power2.in"}},{e-.15:.3f});')
  def pulse(sel,t,s=1.05): J.append(f'tl.fromTo("{sel}",{{scale:1}},{{scale:{s},duration:.12,yoyo:true,repeat:1,immediateRender:false}},{t:.3f});')
  # --- camera: a snap on every cut, slow push inside, whip on section changes
  shots=[]
  for c in cl:
    t=c["t"]
    for q,(v,k) in enumerate(c["pics"]): shots.append((c["n"] if q==0 else "",t,k/FPS)); t=fl(t+k/FPS+.0005)
  for i,(nm,t,d) in enumerate(shots):
    z=1.0 if i%2==0 else 1.07
    if i==0: J.append(f'tl.fromTo("#cam",{{scale:1.12}},{{scale:1.0,duration:.4,ease:"power3.out"}},0);J2(0.4,{max(.05,d-.4):.3f},1.0,1.045);'); continue
    if nm in V[n]["whip"]:
      J.append(f'tl.fromTo("#cam",{{scale:1.32,xPercent:7}},{{scale:{z},xPercent:0,duration:.34,ease:"power3.out",immediateRender:false}},{t:.3f});'); sfx("whoosh",t-.16,.5)
    else: J.append(f'tl.fromTo("#cam",{{scale:{z+.09:.2f},xPercent:0}},{{scale:{z},duration:.34,ease:"power3.out",immediateRender:false}},{t:.3f});')
    J.append(f'J2({t+.34:.3f},{max(.05,d-.34):.3f},{z},{z+.045:.3f});')
  # --- captions
  for c in cl:
    for k,(s,txt) in enumerate(c["cap"]):
      st=c["t"]+max(0,s-c["a"])/SP; en=c["t"]+(c["cap"][k+1][0]-c["a"])/SP if k+1<len(c["cap"]) else c["ce"]
      ws=txt.split(); i=clip("cap",st,en,f'<p style="font-size:{46 if len(txt)>21 else 50}px">'+" ".join(f"<b>{html.escape(w)}</b>" for w in ws)+"</p>")
      J.append(f'tl.from("#{i} p",{{scale:.86,y:14,duration:.14,ease:"power3.out"}},{st:.3f});')
      tot=sum(len(w)+1 for w in ws); x=0; span=min(en-st,len(txt)*.065)
      for q,w in enumerate(ws):
        a=st+span*x/tot; x+=len(w)+1; b=st+span*x/tot
        J.append(f'tl.set("#{i} b:nth-child({q+1})",{{color:"{acc}"}},{a:.3f});'+(f'tl.set("#{i} b:nth-child({q+1})",{{color:"#fff"}},{b:.3f});' if q<len(ws)-1 else ""))
  # --- graphics
  def hook(lines,e,sub=None):
    i=clip("hook",0,e,"".join(f'<div class="ln {k}"><span>{x}</span></div>' for k,x in lines)+(f'<div class="sub">{ic("pin")}<span>{sub}</span></div>' if sub else ""))
    J.append(f'tl.from("#{i} .ln:not(.late)",{{scale:1.1,rotation:-1.5,duration:.3,ease:"power4.out"}},0);'); out(f"#{i} .ln,#{i} .sub",e); sfx("impact-bass-1",0,.55); return i
  def line_in(i,k,t,fx="impact-bass-2",vol=.45): inn(f"#{i} .{k}",t,"x:-160,opacity:0",.22,"power4.out"); sfx(fx,t,vol)
  def sub_in(i,t): inn(f"#{i} .sub",t,d=.25); sfx("pop",t,.45)
  def label(t,e,txt,fx="pop",vol=.5): i=clip("label",t,e,f"<span>{txt}</span>"); inn(f"#{i} span",t,"xPercent:-108",.26,"power4.out"); sfx(fx,t,vol); return i
  def note(t,e,txt,icon="check"): i=clip("note",t,e,f'<div>{ic(icon)}<span>{txt}</span></div>'); inn(f"#{i} div",t); sfx("click",t,.6)
  def slam(t,e,a,b=None): i=clip("slam",t,e,f'<div><span>{a}</span>'+(f'<br><span>{b}</span>' if b else "")+'</div>'); inn(f"#{i} div",t,"scale:1.5,rotation:-5,opacity:0",.22,"power4.out"); sfx("impact-bass-2",t+.03,.55)
  def stack(s,e,plate,rows):   # accent plate, then a tick per spoken item
    i=clip("stack",s,e,f'<div class="plate">{plate}</div>'+"".join(f'<div class="chk r{q}">{ic("check")}<span>{x}</span></div>' for q,(x,_) in enumerate(rows)))
    inn(f"#{i} .plate",s+.04,"x:-160,opacity:0",.24,"power4.out"); sfx("pop",s+.04,.5)
    for q,(_,t) in enumerate(rows): inn(f"#{i} .r{q}",t); sfx("click" if q<len(rows)-1 else "ping",t,.6 if q<len(rows)-1 else .35)
  def ruler(s,e,num,cap,t):
    k=clip("ruler",s,e,f'<div class="num"><em>±{num}</em> KAKI</div><div class="bar">'+"".join("<i></i>" for _ in range(num*3+1))+f'</div><div class="cap2">{cap}</div>')
    J.append(f'tl.from("#{k} .bar",{{scaleX:0,duration:.8,ease:"power2.inOut"}},{s+.05:.3f});'); inn(f"#{k} .num",t,"scale:1.4,opacity:0",.22,"power4.out"); sfx("impact-bass-2",t,.45)
    for q in range(5): sfx("click",s+.15+q*.14,.35)
  def gate():
    s=beg("gate1"); e=end("gate2"); k=clip("hook",s,e,'<div class="ln a g1"><span>POINT AUTOGATE</span></div>',"--h:112px")
    inn(f"#{k} .g1",s+.06,"xPercent:-120",.26,"power4.out"); pulse(f"#{k} .g1",s+.42); sfx("pop",s+.06,.5); sfx("impact-bass-2",s+.4,.45)
    t=src("gate2",36.0); note(t,e,"Point lampu pun ada")
  def lokasi(e=None):
    label(beg("taman")+.08,e or end("taman"),"TAMAN PINANG CERIA"); note(src("taman",2.4),e or end("taman"),"Bukit Pinang, Kedah","pin")
  def tally(s,e,steps):
    i=clip("tally",s,e,'<div class="row">'+"".join(f'<i class="k{q}">{ic("bed")}</i>' for q in range(3))+'<u></u>'+"".join(f'<i class="k{3+q}">{ic("bath")}</i>' for q in range(2))+'</div>')
    inn(f"#{i} .row",s+.1); out(f"#{i} .row",e)
    for ks,t in steps:
      for q in ks: J.append(f'tl.to("#{i} .k{q}",{{backgroundColor:"{acc}",color:"#14171A",duration:.08}},{t:.3f});'); pulse(f"#{i} .k{q}",t,1.22)
      sfx("click",t,.6)
  def cta(t,e,txt,low=False,fx="notification",vol=.4):
    k=clip("cta"+(" low" if low else ""),t,e,f'<div><span>{txt}</span></div>'); inn(f"#{k} div",t,"scale:.6,opacity:0",.26); sfx(fx,t,vol); return k
  def link(t,low=False):
    k=cta(t,T,"TEKAN LINK DI BIO",low); r=max(1,int((T-t-.7)/.22)); r-=(r+1)%2
    J.append(f'tl.fromTo("#{k} div",{{scale:1}},{{scale:1.06,duration:.22,yoyo:true,repeat:{r},ease:"sine.inOut",immediateRender:false}},{t+.5:.3f});')
  def closing():
    cta(beg("minat")+.05,end("minat"),"BERMINAT?",fx="impact-bass-2",vol=.45)
    stack(beg("loan"),T,"LOAN BOLEH",[("LPPSA",src("loan",99.75)),("Loan bank",src("loan",100.75)),("SJKP",src("loan",101.65))]); link(src("loan",101.95),True)

  if n==1:
    i=hook([("a","BEBAS BANJIR"),("b late","TERES SETINGKAT")],end("taman"),"Taman Pinang Ceria, Bukit Pinang")
    pulse(f"#{i} .a",src("banjir",22.15),1.07); sfx("impact-bass-2",src("banjir",22.15),.45); sub_in(i,src("taman",1.14)); line_in(i,"b",src("taman",3.05))
    s=beg("siap1"); k=clip("dist",s,end("siap3"),'<div class="from">Anggaran siap</div><div class="num sm">AWAL TAHUN<br>DEPAN</div><div class="from key">Raya baru dapat kunci</div>')
    inn(f"#{k} .from:not(.key)",s+.08); sfx("pop",s+.08,.45); t=beg("siap2"); inn(f"#{k} .num",t,"scale:1.3,opacity:0",.2,"power4.out"); sfx("impact-bass-2",t,.5)
    t=src("siap3",10.95); inn(f"#{k} .key",t); sfx("sparkle",t,.35)
    gate(); ruler(beg("tembok"),end("tembok"),4,"Tembok porch",src("tembok",39.2))
    label(beg("tamu")+.08,end("tamu"),"RUANG TAMU"); note(src("tamu",44.5),end("tamu"),"Terus ke ruang dapur")
    label(beg("master")+.05,end("master"),"MASTER BEDROOM"); label(src("tandas1",51.1),end("tandas1"),"TANDAS FULLY TILED"); note(src("tandas1",52.5),end("tandas1"),"Sampai ke atas")
    closing()
  if n==2:
    i=hook([("a","TAK HADAP"),("w","RUMAH JIRAN")],end("jiran2")); pulse(f"#{i} .a",src("jiran1",15.4),1.06); sfx("click",src("jiran1",15.4),.6); pulse(f"#{i} .w",beg("jiran2"),1.08); sfx("impact-bass-2",beg("jiran2"),.55)
    s,e=beg("jalan"),end("jalan"); k=clip("route",s,e,'<div class="line"><i></i></div>'+"".join(f'<div class="st s{q}"><b></b><span>{x}</span></div>' for q,x in enumerate(["Depan rumah","Jalan utama","Kepala Batas"])))
    ts=[s+.08,src("jalan",19.3),src("jalan",20.35)]
    J.append(f'tl.from("#{k} .line",{{opacity:0,duration:.12}},{s:.3f});tl.fromTo("#{k} .line i",{{scaleY:0}},{{scaleY:.5,duration:.35,ease:"power2.inOut"}},{ts[1]-.3:.3f});tl.to("#{k} .line i",{{scaleY:1,duration:.4,ease:"power2.inOut"}},{ts[2]-.35:.3f});')
    for q,t in enumerate(ts): inn(f"#{k} .s{q}",t,"x:-60,opacity:0",.24); sfx("ping" if q==2 else "pop",t,.45)
    label(src("spec",26.6),end("spec"),"1,400 SQFT","impact-bass-2",.45); tally(src("spec",27.2),end("spec"),[((0,1,2),src("spec",27.7)),((3,4),src("spec",28.5))])
    label(src("padang2",89.3),end("padang2"),"PADANG PERMAINAN","sparkle",.4)
    stack(beg("pilih1"),end("pilih2"),"2 PILIHAN",[("Hadap taman permainan",src("pilih1",92.3)),("Hadap jalan utama",src("pilih2",95.2))])
    ruler(beg("tanah1"),end("tanah3"),3,"Tanah belakang",beg("tanah3"))
    lokasi(); closing()
  if n==3:
    i=hook([("a","1,400 SQFT"),("b late","3 BILIK 2 TANDAS")],end("taman"),"Taman Pinang Ceria, Bukit Pinang")
    pulse(f"#{i} .a",src("spec",26.7),1.07); sfx("impact-bass-2",src("spec",26.7),.5); line_in(i,"b",src("spec",27.65)); pulse(f"#{i} .b",src("spec",28.5)); sfx("pop",src("spec",28.5),.5); sub_in(i,src("taman",1.14))
    label(beg("porch")+.05,end("porch"),"CAR PORCH"); note(src("porch",31.25),end("porch"),"Siap semua dah dapat")
    label(beg("tamu")+.05,end("tamu"),"RUANG TAMU + DAPUR")
    m,t1,b2,t2,b3=beg("master")+.15,src("tandas1",51.1),beg("bilik2")+.15,beg("tandas2")+.15,beg("bilik3")+.15
    tally(beg("master"),end("bilik3"),[((0,),m),((3,),t1),((1,),b2),((4,),t2),((2,),b3)])
    label(m,end("master"),"MASTER BEDROOM"); label(t1,end("tandas1"),"TANDAS FULLY TILED"); label(b2,src("bilik2",58.95),"BILIK KEDUA"); label(src("bilik2",58.95),end("bilik2"),"LUAS + TINGGI","impact-bass-2",.4)
    label(beg("cahaya1")+.1,end("cahaya2"),"PENCAHAYAAN","sparkle",.4); label(t2,end("tandas2"),"TANDAS KEDUA"); label(b3,end("bilik3"),"BILIK KETIGA"); closing()
  if n==4:
    e=end("loan"); i=hook([("a","LPPSA BOLEH"),("b","BANK BOLEH"),("c","SJKP BOLEH")],e)
    for k,s in (("a",99.75),("b",100.75),("c",101.65)): t=max(.3,src("loan",s)); pulse(f"#{i} .{k}",t,1.08); sfx("impact-bass-2" if k=="c" else "pop",t,.5)
    stack(beg("niaga"),end("niaga"),"BERNIAGA?",[("SSM",src("niaga",103.2)),("Statement 6 bulan",src("niaga",103.8))])
    lokasi(); gate()
    label(src("tandas1",51.1),end("tandas1"),"TANDAS FULLY TILED"); note(src("tandas1",52.5),end("tandas1"),"Sampai ke atas")
    label(beg("bilik2")+.1,end("bilik2"),"BILIK KEDUA"); note(src("bilik2",58.95),end("bilik2"),"Luas dan tinggi")
    label(beg("cahaya1")+.1,end("cahaya2"),"PENCAHAYAAN","sparkle",.4)
    stack(beg("pilih1"),end("pilih2"),"2 PILIHAN",[("Hadap taman permainan",src("pilih1",92.3)),("Hadap jalan utama",src("pilih2",95.2))])
    slam(src("banjir",22.1),end("banjir"),"BEBAS","BANJIR")
    t=at["minat"]["ce"]; cta(beg("minat")+.05,t,"BERMINAT?",fx="impact-bass-2",vol=.45); link(t)
  css=open("style.css").read().replace("ACC",acc)+{1:".ln span{font-size:var(--h,140px)}.ln.b span{font-size:108px}",2:".ln span{font-size:176px}.ln.w span{font-size:150px}",3:".ln span{font-size:168px}.ln.b span{font-size:108px}",4:".ln span{font-size:var(--h,150px)}"}[n]
  doc=f'''<!doctype html><html lang="ms"><head><meta charset="utf-8"><title>Taman Pinang Ceria {n}</title><style>{css}</style><script src="assets/gsap.min.js"></script></head><body>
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
  open(f"v{n}/index.html","w").write(doc); json.dump(dict(id=f"v{n}",name=f"Taman Pinang Ceria {n}"),open(f"v{n}/meta.json","w"))
  json.dump([(c["n"],c["t"],c["d"]) for c in cl],open(f"v{n}/plan.json","w")); print(n,round(T,2),[(c["n"],round(c["t"],2)) for c in cl])
if __name__=="__main__":
  if "base" in sys.argv:
    with ThreadPoolExecutor(2) as p: list(p.map(base,[int(x) for x in sys.argv[2:]] or V))
  for n in V: comp(n)
