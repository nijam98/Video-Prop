"""Build one HyperFrames project per video from edl.py.

usage: python build.py <out_dir> <assets_dir>
assets_dir must hold A.mp4, B.mp4 (60 fps, 1080x1920), A.m4a, B.m4a, whoosh.wav
"""
import json, os, sys, html, subprocess
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from edl import VIDEOS

W, H = 1080, 1920
GAP = 0.08          # breath between blocks (pauses are cut to this)
VO_GAP = 0.14       # between phrases inside a voice-over block
LEAD = 0.10         # first voice starts 0.1 s in (frame 0 already shows the hook)
CTA_HOLD = 1.5      # end card hold after the last word
ROT = 2.4           # seconds per tagline in the title lockup
TAGS = ["DESIGN YANG CANTIK", "PROMOSI MENARIK", "4 BILIK \u00b7 3 BILIK AIR", "TERES 2 TINGKAT", "MAMPU MILIK"]

def esc(s): return html.escape(s, quote=True)

def plan(v):
    t = 0.0
    shots, audios, blocks = [], [], []
    for bi, b in enumerate(v["blocks"]):
        start = t
        if b["kind"] == "native":
            d = b["b"] - b["a"]
            audios.append(dict(src=b["src"], at=start, ms=b["a"], dur=d))
            dur = d + GAP
            shots.append(dict(src=b["src"], at=start, ms=b["a"], dur=dur, rate=1.0, native=True))
        else:
            a_t = start + (LEAD if bi == 0 else 0.0)
            for k, (s, a, e) in enumerate(b["audio"]):
                if k: a_t += VO_GAP
                audios.append(dict(src=s, at=a_t, ms=a, dur=e - a))
                a_t += e - a
            dur = a_t - start + (CTA_HOLD if b.get("cta") else GAP)
            left, ct = dur, start
            for k, (s, a, mx, r) in enumerate(b["video"]):
                cap = (mx - a) / r
                last = k == len(b["video"]) - 1
                d = left if last else min(cap, left)
                if last and d > cap + 1e-3:
                    raise SystemExit(f"{v['slug']} block {bi}: needs {d:.2f}s, shot {s}{a}-{mx}@{r} gives {cap:.2f}s")
                shots.append(dict(src=s, at=ct, ms=a, dur=d, rate=r, native=False))
                ct += d; left -= d
                if left <= 1e-6: break
        blocks.append(dict(start=start, end=start + dur, **b))
        t = start + dur
    return shots, audios, blocks, round(t, 3)

def bake_name(s):
    return f'{s["src"]}_{s["ms"]:.3f}_{s["rate"]}.mp4'

def bake(s, assets, dst):
    """Slow-motion shots are pre-rendered to their own clip at 30 fps with evenly
    spaced frames (motion-interpolated unless the rate is exactly 0.5 of the 60 fps
    source). The renderer then plays them at 1x: seeking a 60 fps file at a
    fractional rate made it show frames in pairs, which read as lag."""
    if os.path.exists(dst):
        return
    r = s["rate"]
    vf = f"setpts=(PTS-STARTPTS)/{r}," + ("fps=30" if abs(r - 0.5) < 1e-6 else
          "minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f'{s["ms"]:.3f}', "-t", f'{s["dur"] * r + 0.25:.3f}',
                    "-i", os.path.join(assets, s["src"] + ".mp4"), "-vf", vf, "-an",
                    "-c:v", "libx264", "-preset", "fast", "-crf", "14", "-g", "15", "-pix_fmt", "yuv420p",
                    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", dst + ".tmp.mp4"],
                   check=True)
    os.replace(dst + ".tmp.mp4", dst)

def used_ranges(shots):
    return [(s["src"], s["ms"], s["ms"] + s["dur"] * s["rate"]) for s in shots]

# ---------------------------------------------------------------- overlay scene
def overlay(v, blocks, total):
    els, js = [], []
    hk = v["hook"]
    h_end = blocks[0]["end"]
    # top scrim helps the white type over bright ceilings
    els.append(f'<div id="ov-scrim" class="clip" data-start="0" data-duration="{total}" data-track-index="0"></div>')
    # HOOK CARD (on screen at frame 0: it is the thumbnail)
    els.append(f'''<div id="ov-hook" class="clip" data-start="0" data-duration="{h_end:.3f}" data-track-index="1">
  <div class="card hook" id="ov-hook-card">
    <div class="kicker" id="ov-hook-k">{esc(hk["kicker"])}</div>
    <div class="big" id="ov-hook-big">{esc(hk["big"])}</div>
    <div class="rule" id="ov-hook-rule"></div>
    <div class="sub" id="ov-hook-sub">{esc(hk["sub"])}</div>
  </div></div>''')
    js.append(f'''tl.fromTo("#ov-hook-rule",{{scaleX:0}},{{scaleX:1,duration:0.6,ease:"expo.out"}},0.15);
tl.fromTo("#ov-hook-big",{{backgroundPosition:"120% 0"}},{{backgroundPosition:"-20% 0",duration:1.1,ease:"power2.inOut"}},0.35);
tl.to("#ov-hook-card",{{opacity:0,scale:0.96,filter:"blur(8px)",duration:0.22,ease:"power3.in"}},{h_end-0.24:.3f});''')
    # TITLE LOCKUP (replaces the old burned-in title: AYRA @ YARRA PARK / TYPE A2 /
    # DESIGN YANG CANTIK / PROMOSI MENARIK) - stays from the end of the hook to the end
    bd = total - h_end
    t0 = h_end
    name = "AYRA @ YARRA PARK"
    chars = "".join(
        f'<span class="ch{" at" if c == "@" else ""}">{"&nbsp;" if c == " " else esc(c)}</span>' for c in name)
    els.append(f'''<div id="ov-ttl" class="clip" data-start="{t0:.3f}" data-duration="{bd:.3f}" data-track-index="1">
  <div class="ttl" id="ov-ttl-w">
    <div class="tbg" id="ov-ttl-bg"></div>
    <div class="trow1"><i class="tl" id="ov-ttl-l1"></i><div class="tname" id="ov-ttl-n">{chars}<i class="shine" id="ov-ttl-sh"></i></div><i class="tl tr" id="ov-ttl-l2"></i></div>
    <div class="trow2" id="ov-ttl-r2">
      <div class="tbadge" id="ov-ttl-b">TYPE A2</div>
      <svg class="spark" id="ov-ttl-sp" viewBox="0 0 24 24"><path d="M12 1.5l2.6 7.9 7.9 2.6-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z" fill="#E9C57E"/></svg>
      <div class="rot" id="ov-ttl-rot">{"".join(f'<div class="ri" id="ov-ri{k}">{esc(s)}</div>' for k, s in enumerate(TAGS))}</div>
    </div>
    <div class="tprog"><b id="ov-ttl-pb"></b></div>
  </div></div>''')
    js.append(f'''tl.fromTo("#ov-ttl-bg",{{scaleX:0.18,opacity:0}},{{scaleX:1,opacity:1,duration:0.6,ease:"expo.out"}},{t0:.3f});
tl.fromTo("#ov-ttl-n .ch",{{yPercent:110,opacity:0}},{{yPercent:0,opacity:1,duration:0.5,stagger:0.025,ease:"expo.out"}},{t0+0.08:.3f});
tl.fromTo("#ov-ttl-l1",{{scaleX:0}},{{scaleX:1,duration:0.6,ease:"expo.out"}},{t0+0.25:.3f});
tl.fromTo("#ov-ttl-l2",{{scaleX:0}},{{scaleX:1,duration:0.6,ease:"expo.out"}},{t0+0.25:.3f});
tl.fromTo("#ov-ttl-b",{{scale:0.5,opacity:0}},{{scale:1,opacity:1,duration:0.5,ease:"back.out(2.2)"}},{t0+0.45:.3f});
tl.fromTo("#ov-ttl-sp",{{scale:0,rotation:-90}},{{scale:1,rotation:0,duration:0.5,ease:"back.out(2)"}},{t0+0.55:.3f});''')
    # rotating tagline + progress bar, one item every ROT seconds until the end
    t, k = t0 + 0.6, 0
    while t < total - 0.3:
        d = min(ROT, total - t)
        last = t + ROT >= total - 0.3
        if last: d = total - t
        ri = f"#ov-ri{k % len(TAGS)}"
        ir = "" if k < len(TAGS) else ",immediateRender:false"   # later repeats keep the first baseline
        js.append(f'tl.fromTo("{ri}",{{yPercent:105,opacity:0,filter:"blur(6px)"}},{{yPercent:0,opacity:1,filter:"blur(0px)",duration:0.45,ease:"expo.out"{ir}}},{t:.3f});')
        irp = "" if k == 0 else ",immediateRender:false"
        js.append(f'tl.fromTo("#ov-ttl-pb",{{scaleX:0}},{{scaleX:1,duration:{d:.3f},ease:"none"{irp}}},{t:.3f});')
        if k:
            js.append(f'tl.fromTo("#ov-ttl-sp",{{rotation:0}},{{rotation:180,duration:0.5,ease:"expo.out",immediateRender:false}},{t:.3f});')
        if not last:
            js.append(f'tl.to("{ri}",{{yPercent:-105,opacity:0,filter:"blur(6px)",duration:0.3,ease:"power3.in"}},{t + d - 0.3:.3f});')
        if k % 2 == 1:   # gold shine across the name on every other change
            js.append(f'tl.fromTo("#ov-ttl-sh",{{x:-160}},{{x:620,duration:0.9,ease:"power2.inOut"{"" if k == 1 else ",immediateRender:false"}}},{t:.3f});')
        t += d; k += 1
    # KEY POINTS (lower-left of the safe zone)
    kps = [(i, b) for i, b in enumerate(blocks) if b.get("kp")]
    for n, (i, b) in enumerate(kps):
        s = b["start"] + 0.12
        nxt = None
        for j in range(i + 1, len(blocks)):
            if blocks[j].get("kp") or blocks[j]["kind"] == "vo":
                nxt = blocks[j]["start"]; break
        e = nxt if nxt else b["end"]
        e = max(e, s + 1.6)
        d = e - s
        label, main = b["kp"]
        words = "".join(f'<span class="w">{esc(w)}</span> ' for w in main.split())
        kid = f"ov-kp{n}"
        els.append(f'''<div id="{kid}" class="clip kpwrap" data-start="{s:.3f}" data-duration="{d:.3f}" data-track-index="2">
  <div class="card kp" id="{kid}-c"><div class="bar" id="{kid}-bar"></div>
    <div class="kl" id="{kid}-l">{esc(label)}</div><div class="km" id="{kid}-m">{words}</div></div></div>''')
        js.append(f'''tl.fromTo("#{kid}-c",{{opacity:0,x:-26}},{{opacity:1,x:0,duration:0.42,ease:"expo.out"}},{s:.3f});
tl.fromTo("#{kid}-bar",{{scaleY:0}},{{scaleY:1,duration:0.45,ease:"expo.out"}},{s+0.05:.3f});
tl.fromTo("#{kid}-l",{{opacity:0,x:-12}},{{opacity:1,x:0,duration:0.45,ease:"expo.out"}},{s+0.08:.3f});
tl.fromTo("#{kid} .w",{{opacity:0,filter:"blur(6px)"}},{{opacity:1,filter:"blur(0px)",duration:0.14,stagger:0.07,ease:"power2.out"}},{s+0.16:.3f});
tl.to("#{kid}-c",{{opacity:0,x:-14,filter:"blur(6px)",duration:0.2,ease:"power3.in"}},{e-0.22:.3f});''')
    # PLACE / STAT / CTA cards (voice-over blocks)
    for i, b in enumerate(blocks):
        s, e = b["start"] + 0.1, b["end"]
        if b.get("place"):
            lab, main = b["place"]
            pid = f"ov-pl{i}"
            els.append(f'''<div id="{pid}" class="clip" data-start="{s:.3f}" data-duration="{e-s:.3f}" data-track-index="2">
  <div class="card place" id="{pid}-c"><div class="pin" id="{pid}-pin"><svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.6" fill="currentColor"/></svg></div>
    <div><div class="kl">{esc(lab)}</div><div class="pm" id="{pid}-m">{esc(main)}</div>
    <div class="route" id="{pid}-r"><span>KULIM</span><b></b><span>PENANG</span></div></div></div></div>''')
            js.append(f'''tl.fromTo("#{pid}-c",{{opacity:0,y:30,filter:"blur(10px)"}},{{opacity:1,y:0,filter:"blur(0px)",duration:0.5,ease:"expo.out"}},{s:.3f});
tl.fromTo("#{pid}-pin",{{scale:0.4,opacity:0}},{{scale:1,opacity:1,duration:0.5,ease:"back.out(1.6)"}},{s+0.12:.3f});
tl.fromTo("#{pid}-r b",{{scaleX:0}},{{scaleX:1,duration:0.8,ease:"power2.inOut"}},{s+0.35:.3f});
tl.fromTo("#{pid}-r span",{{opacity:0}},{{opacity:1,duration:0.3,stagger:0.5}},{s+0.3:.3f});
tl.to("#{pid}-c",{{opacity:0,y:12,filter:"blur(6px)",duration:0.22,ease:"power3.in"}},{e-0.24:.3f});''')
        if b.get("stat"):
            num, lab, sub = b["stat"]
            sid = f"ov-st{i}"
            els.append(f'''<div id="{sid}" class="clip" data-start="{s:.3f}" data-duration="{e-s:.3f}" data-track-index="2">
  <div class="card stat" id="{sid}-c"><div class="num" id="{sid}-n">0</div>
    <div><div class="sl">{esc(lab)}</div><div class="ss">{esc(sub)}</div></div></div></div>''')
            js.append(f'''tl.fromTo("#{sid}-c",{{opacity:0,scale:0.92,filter:"blur(10px)"}},{{opacity:1,scale:1,filter:"blur(0px)",duration:0.5,ease:"expo.out"}},{s:.3f});
(function(){{const o={{v:0}};const el=document.querySelector("#{sid}-n");tl.fromTo(o,{{v:0}},{{v:{num},duration:0.9,ease:"power3.out",onUpdate:()=>{{el.textContent=Math.round(o.v);}}}},{s+0.1:.3f});}})();
tl.to("#{sid}-c",{{opacity:0,scale:0.97,filter:"blur(6px)",duration:0.22,ease:"power3.in"}},{e-0.24:.3f});''')
        if b.get("cta"):
            cid = f"ov-cta"
            first_word = b["start"] + 0.0
            # second phrase start = when the CTA line begins
            p1 = b["audio"][0][2] - b["audio"][0][1]
            c2 = b["start"] + p1 + VO_GAP
            els.append(f'''<div id="{cid}" class="clip" data-start="{s:.3f}" data-duration="{e-s:.3f}" data-track-index="2">
  <div class="cta" id="{cid}-wrap">
    <div class="badge" id="{cid}-badge"><i></i>UNIT TERHAD</div>
    <div class="card ctacard" id="{cid}-c">
      <div class="q" id="{cid}-q">Berminat?</div>
      <div class="btn" id="{cid}-btn"><svg viewBox="0 0 24 24"><path d="M7 3h7l5 5v13H7z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 12h6M10 16h6" stroke="currentColor" stroke-width="2"/></svg>ISI BORANG BIRU</div>
      <div class="or" id="{cid}-or">atau tekan <b>link di bio</b> <span class="arr" id="{cid}-arr">&#8599;</span></div>
    </div></div></div>''')
            js.append(f'''tl.fromTo("#{cid}-badge",{{opacity:0,y:16}},{{opacity:1,y:0,duration:0.4,ease:"expo.out"}},{s:.3f});
tl.fromTo("#{cid}-badge i",{{scale:0.4}},{{scale:1,duration:0.5,ease:"back.out(2)"}},{s+0.1:.3f});
tl.fromTo("#{cid}-c",{{opacity:0,y:40,filter:"blur(12px)"}},{{opacity:1,y:0,filter:"blur(0px)",duration:0.55,ease:"expo.out"}},{c2-0.1:.3f});
tl.fromTo("#{cid}-q",{{opacity:0}},{{opacity:1,duration:0.3}},{c2:.3f});
tl.fromTo("#{cid}-btn",{{scale:0.86,opacity:0}},{{scale:1,opacity:1,duration:0.55,ease:"back.out(1.5)"}},{c2+0.45:.3f});
tl.fromTo("#{cid}-btn",{{boxShadow:"0 0 0 0 rgba(47,107,255,0.65)"}},{{boxShadow:"0 0 0 22px rgba(47,107,255,0)",duration:0.9,ease:"power2.out"}},{c2+0.9:.3f});
tl.fromTo("#{cid}-or",{{opacity:0,y:10}},{{opacity:1,y:0,duration:0.4,ease:"expo.out"}},{c2+1.5:.3f});
tl.fromTo("#{cid}-arr",{{x:-6,y:6}},{{x:0,y:0,duration:0.5,ease:"back.out(2)"}},{c2+1.7:.3f});''')
        if b.get("sweep"):
            wid = f"ov-sw{i}"
            st = max(0, b["start"] - 0.16)
            els.append(f'<div id="{wid}" class="clip sweep" data-start="{st:.3f}" data-duration="0.5" data-track-index="3"><div class="sw" id="{wid}-s"></div></div>')
            js.append(f'tl.fromTo("#{wid}-s",{{x:-1400}},{{x:1400,duration:0.42,ease:"power2.inOut"}},{st:.3f});')
    return "\n".join(els), "\n".join(js)

CSS = r"""
#root{position:absolute;inset:0;font-family:"Inter",sans-serif;color:#fff}
.card{position:absolute;background:rgba(14,16,20,.62);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  border:1px solid rgba(255,255,255,.14);border-radius:26px;box-shadow:0 18px 50px rgba(0,0,0,.28)}
#ov-scrim{position:absolute;left:0;top:0;width:1080px;height:640px;
  background:linear-gradient(180deg,rgba(0,0,0,.30),rgba(0,0,0,.12) 55%,rgba(0,0,0,0));pointer-events:none}
/* hook: frame 0 thumbnail, sits over the ceiling where the old burned-in text was */
.hook{left:150px;top:300px;width:720px;padding:30px 36px 32px;text-align:center}
.hook .kicker{font:700 27px/1.1 "Montserrat";letter-spacing:.2em;color:rgba(255,255,255,.86)}
.hook .big{font:900 74px/1.02 "Montserrat";letter-spacing:-.01em;margin-top:14px;
  background:linear-gradient(100deg,#E9C57E 0%,#F8E6BC 42%,#fff 50%,#F8E6BC 58%,#E9C57E 100%);background-size:250% 100%;
  -webkit-background-clip:text;background-clip:text;color:transparent}
.hook .rule{width:120px;height:4px;border-radius:4px;background:#E9C57E;margin:18px auto 16px;transform-origin:50% 50%}
.hook .sub{font:600 31px/1.25 "Inter";color:#fff}
/* title lockup (replaces the old burned-in title) */
.ttl{position:absolute;left:190px;top:300px;width:700px;height:150px}
.tbg{position:absolute;inset:0;border-radius:28px;background:rgba(14,16,20,.58);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);
  border:1px solid rgba(233,197,126,.35);box-shadow:0 18px 50px rgba(0,0,0,.25)}
.trow1{position:absolute;left:0;right:0;top:24px;display:flex;align-items:center;justify-content:center;gap:18px}
.tl{display:block;width:44px;height:3px;border-radius:3px;background:#E9C57E;transform-origin:100% 50%}
.tl.tr{transform-origin:0 50%}
.tname{position:relative;font:800 44px/1.05 "Montserrat";letter-spacing:.06em;white-space:nowrap;overflow:hidden;padding:2px 0;color:#fff}
.tname .ch{display:inline-block}
.tname .shine{position:absolute;top:-10px;bottom:-10px;left:0;width:90px;transform:translateX(-160px) skewX(-18deg);mix-blend-mode:overlay;
  background:linear-gradient(90deg,rgba(255,236,190,0),rgba(255,236,190,.95) 50%,rgba(255,236,190,0))}
.tname .ch.at{color:#E9C57E}
.trow2{position:absolute;left:0;right:0;top:84px;height:40px;display:flex;align-items:center;justify-content:center;gap:14px}
.tbadge{font:900 22px/1 "Inter";letter-spacing:.12em;color:#14161a;background:#E9C57E;padding:9px 13px;border-radius:9px;white-space:nowrap}
.spark{width:24px;height:24px;flex:0 0 24px}
.rot{position:relative;width:360px;height:40px;overflow:hidden}
.ri{position:absolute;left:0;top:0;height:40px;line-height:40px;font:700 27px/40px "Inter";letter-spacing:.1em;color:#fff;white-space:nowrap;opacity:0}
.tprog{position:absolute;left:28px;right:28px;bottom:0;height:3px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden}
.tprog b{display:block;height:100%;background:#E9C57E;transform-origin:0 50%;transform:scaleX(0)}
/* key point */
.kp{left:120px;bottom:700px;max-width:640px;padding:22px 30px 24px 44px;border-radius:22px}
.kp .bar{position:absolute;left:20px;top:22px;bottom:22px;width:5px;border-radius:4px;background:#E9C57E;transform-origin:50% 0}
.kl{font:800 25px/1 "Inter";letter-spacing:.2em;color:#E9C57E}
.km{font:800 44px/1.12 "Montserrat";margin-top:10px;letter-spacing:-.005em}
.km .w{display:inline-block}
/* place */
.place{left:120px;bottom:700px;width:640px;padding:24px 28px;display:flex;gap:22px;align-items:center}
.pin{width:74px;height:74px;flex:0 0 74px;border-radius:50%;background:#E9C57E;color:#14161a;display:flex;align-items:center;justify-content:center}
.pin svg{width:40px;height:40px}
.pm{font:800 40px/1.1 "Montserrat";margin-top:8px}
.route{margin-top:14px;display:flex;align-items:center;gap:12px;font:800 24px/1 "Inter";letter-spacing:.16em}
.route b{display:block;width:150px;height:3px;background:repeating-linear-gradient(90deg,#E9C57E 0 12px,transparent 12px 20px);transform-origin:0 50%}
/* stat */
.stat{left:120px;bottom:700px;width:640px;padding:22px 30px;display:flex;gap:26px;align-items:center}
.num{font:900 132px/0.9 "Montserrat";color:#E9C57E;min-width:96px;text-align:center}
.sl{font:900 40px/1.05 "Montserrat"}
.ss{font:600 28px/1.2 "Inter";margin-top:8px;color:rgba(255,255,255,.9)}
/* CTA */
.cta{position:absolute;left:120px;width:660px;bottom:690px}
.badge{display:inline-flex;align-items:center;gap:12px;background:#C8102E;color:#fff;font:800 26px/1 "Inter";letter-spacing:.18em;
  padding:13px 20px;border-radius:999px;margin-bottom:16px}
.badge i{width:11px;height:11px;border-radius:50%;background:#fff;display:inline-block}
.ctacard{position:relative;padding:30px 32px 30px}
.q{font:900 54px/1 "Montserrat"}
.btn{margin-top:22px;display:flex;align-items:center;justify-content:center;gap:14px;background:#2F6BFF;color:#fff;
  font:900 38px/1 "Montserrat";letter-spacing:.03em;padding:24px 20px;border-radius:18px}
.btn svg{width:40px;height:40px}
.or{margin-top:20px;font:600 30px/1.2 "Inter";color:rgba(255,255,255,.92);text-align:center}
.or b{color:#E9C57E}
.arr{display:inline-block;font-weight:800;color:#E9C57E}
/* light sweep on section seams */
.sweep{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.sw{position:absolute;top:-200px;left:0;width:520px;height:2400px;transform:rotate(14deg);
  background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.32) 45%,rgba(255,255,255,.5) 50%,rgba(255,255,255,.32) 55%,rgba(255,255,255,0))}
"""

def build(n, out_root, assets=None):
    v = VIDEOS[n]
    shots, audios, blocks, total = plan(v)
    d = os.path.join(out_root, v["slug"])
    os.makedirs(os.path.join(d, "compositions"), exist_ok=True)
    os.makedirs(os.path.join(d, "assets"), exist_ok=True)
    vids, auds, root_js = [], [], []
    slow = [s for s in shots if s["rate"] < 1]
    if assets:
        with ThreadPoolExecutor(4) as ex:
            list(ex.map(lambda s: bake(s, assets, os.path.join(d, "assets", bake_name(s))), slow))
    for i, s in enumerate(shots):
        z = i + 1
        if s["rate"] < 1:
            src, ms, rate = bake_name(s), 0.0, 1.0
        else:
            src, ms, rate = s["src"] + ".mp4", s["ms"], 1.0
        vids.append(f'''    <div class="vw" id="vw{i}" style="z-index:{z}"><video id="v{i}" class="clip" src="assets/{src}" muted playsinline
      data-start="{s["at"]:.3f}" data-duration="{s["dur"]:.3f}" data-media-start="{ms:.3f}" data-playback-rate="{rate}" data-track-index="0"></video></div>''')
        if s["rate"] < 1:   # slow-motion: gentle camera push
            root_js.append(f'tl.fromTo("#vw{i}",{{scale:1.0}},{{scale:1.06,duration:{s["dur"]:.3f},ease:"none"}},{s["at"]:.3f});')
        else:               # cut lands slightly large and settles
            root_js.append(f'tl.fromTo("#vw{i}",{{scale:1.07}},{{scale:1.0,duration:0.55,ease:"expo.out"}},{s["at"]:.3f});')
    for i, a in enumerate(audios):
        auds.append(f'''    <audio id="a{i}" class="clip" src="assets/{a["src"]}.m4a" data-start="{a["at"]:.3f}" data-duration="{a["dur"]:.3f}"
      data-media-start="{a["ms"]:.3f}" data-volume="1" data-fade-in="0.03" data-fade-out="0.05" data-track-index="2"></audio>''')
    sfx = [b["start"] - 0.16 for b in blocks if b.get("sweep")]
    for i, t in enumerate(sfx):
        auds.append(f'''    <audio id="sfx{i}" class="clip" src="assets/whoosh.wav" data-start="{max(0,t):.3f}" data-duration="0.6" data-volume="0.4" data-track-index="3"></audio>''')
    els, ojs = overlay(v, blocks, total)
    index = f'''<!doctype html>
<html lang="ms">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width={W}, height={H}" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      *{{margin:0;padding:0;box-sizing:border-box}}
      html,body{{margin:0;width:{W}px;height:{H}px;overflow:hidden;background:#000}}
      .vw{{position:absolute;left:0;top:0;width:{W}px;height:{H}px;overflow:hidden}}
      .vw video{{position:absolute;left:0;top:0;width:{W}px;height:{H}px;object-fit:cover}}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{total}" data-width="{W}" data-height="{H}">
{chr(10).join(vids)}
{chr(10).join(auds)}
    <div id="ov" data-composition-id="ov" data-composition-src="compositions/ov.html" data-start="0" data-duration="{total}"
      data-track-index="1" data-track-kind="graphics" data-width="{W}" data-height="{H}" style="z-index:100"></div>
    </div>
    <script>
      const tl = gsap.timeline({{ paused: true }});
      {chr(10).join("      " + l for l in root_js)}
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
'''
    ov = f'''<template>
  <style>{CSS}</style>
  <div id="root" data-composition-id="ov" data-width="{W}" data-height="{H}">
{els}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
{ojs}
    window.__timelines["ov"] = tl;
  </script>
</template>
'''
    open(os.path.join(d, "index.html"), "w").write(index)
    open(os.path.join(d, "compositions", "ov.html"), "w").write(ov)
    json.dump(dict(total=total, shots=shots, audios=audios), open(os.path.join(d, "plan.json"), "w"), indent=1)
    return d, total, shots

if __name__ == "__main__":
    out = sys.argv[1]
    allr = []
    for n in VIDEOS:
        d, total, shots = build(n, out, sys.argv[2] if len(sys.argv) > 2 else None)
        print(f"V{n} {VIDEOS[n]['slug']}: {total:.2f}s, {len(shots)} shots")
        allr += [(n,) + r for r in used_ranges(shots)]
    # no footage may appear in two videos (or twice in one)
    bad = 0
    for i in range(len(allr)):
        for j in range(i + 1, len(allr)):
            a, b = allr[i], allr[j]
            if a[1] == b[1] and min(a[3], b[3]) - max(a[2], b[2]) > 0.02:
                print("OVERLAP", a, b); bad += 1
    print("overlaps:", bad)
