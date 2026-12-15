"""Generate HyperFrames compositions (v1..v5.html) from data/v*.json + creative copy below."""
import json, html, re, os, shutil, wave
SFXLEN = {}
SFX_ON = False    # sound effects removed at client request
SFX_GAIN = 0.42   # keep effects subtle under the voice

PROJ = "/home/user/Video-Prop/hyperframes-rumah"
W, H = 1080, 1920
# TikTok + IG Reels combined safe zone
SAFE = dict(top=250, bottom=1440, left=72, right=930)

ICONS = {
 "home":  '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.8V20h13V9.8"/><path d="M10 20v-5.5h4V20"/>',
 "bed":   '<path d="M3 18V7"/><path d="M3 14h18v4"/><path d="M21 14v-2.5a3 3 0 0 0-3-3h-7v5.5"/><circle cx="7" cy="11" r="1.8"/>',
 "bath":  '<path d="M4 12h16v2.5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V12z"/><path d="M6 12V6.5A2.5 2.5 0 0 1 8.5 4c1.2 0 2 .7 2.3 1.6"/><path d="M7 19.5 6 21M17 19.5l1 1.5"/>',
 "pin":   '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
 "star":  '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
 "wallet":'<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1.2"/>',
 "tag":   '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.5 1.5 0 0 1 0 2.1l-6.6 6.6a1.5 1.5 0 0 1-2.1 0z"/><circle cx="8" cy="8" r="1.5"/>',
 "dish":  '<path d="M3 15h18"/><path d="M4.5 15a7.5 7.5 0 0 1 15 0"/><path d="M12 7.5V6"/><path d="M5 18h14"/>',
 "check": '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 "chat":  '<path d="M4 19.5 5.3 16A8 8 0 1 1 8 18.7z"/><path d="M9.3 9.6c.3 2.3 2.1 4.1 4.6 4.8l1.1-1.1 1.6.8-.5 1.6c-3.6.2-7.3-3.4-7.1-7l1.6-.5.8 1.6z"/>',
}

def _sfxlen():
    d = "/home/user/Video-Prop/hyperframes-rumah/assets/sfx"
    for f in os.listdir(d):
        w = wave.open(f"{d}/{f}"); SFXLEN[f[:-4]] = w.getnframes() / w.getframerate() - 0.005
_sfxlen()

def icon(name, size=40):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
            f'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">{ICONS[name]}</svg>')

KICKER = "DIJUAL · TAMAN SAMUDERA"
CREATIVE = {
 1: {"hook": ["BULANAN", "RM1,100", "JE?"], "gold": 1, "sub": "Rumah teres 3 bilik · Taman Samudera",
     "cards": [(1, "loc", 3, None), (6, "bed", "3 Bilik Tidur", "Bilik 1 · 2 · 3"), (8, "bath", "1 + 1 Tandas", "Depan & belakang")],
     "end": {"title": "BERMINAT?", "price": "± RM1,100", "per": "/ bulan",
             "facts": ["3 Bilik", "1+1 Tandas", "Full Loan"], "cta": "ISI BORANG DI BAWAH", "ci": "check"}},
 2: {"hook": ["HARGA", "BAWAH", "MARKET VALUE"], "gold": 2, "sub": "Teres setingkat · Taman Samudera",
     "cards": [(1, "loc", 2, None), (3, "bath", "1 + 1 Tandas", "Dua bilik air"), (5, "star", "Lokasi Strategik", "Kawasan yang sangat best")],
     "end": {"title": "HARGA BAWAH MV", "price": "± RM1,100", "per": "/ bulan",
             "facts": ["3 Bilik", "1+1 Tandas", "Dekat Billion"], "cta": "ISI BORANG DI BAWAH", "ci": "check"}},
 3: {"hook": ["BOLEH", "FULL LOAN", "TAK ADA MASALAH"], "gold": 1, "sub": "Teres low cost · Taman Samudera",
     "cards": [(1, "loc", 1, None), (2, "bed", "3 Bilik · 1+1 Tandas", "Teres low cost"),
               (3, "tag", "Berbaloi Dengan Harga", "Sangat-sangat berbaloi")],
     "end": {"title": "BOLEH FULL LOAN", "price": "± RM1,100", "per": "/ bulan",
             "facts": ["3 Bilik", "1+1 Tandas", "Low Cost"], "cta": "ISI BORANG DI BAWAH", "ci": "check"}},
 4: {"hook": ["CARI RUMAH", "MAMPU BELI?"], "gold": 1, "sub": "Dekat dengan semua kemudahan",
     "cards": [(1, "loc", 1, None), (2, "star", "Lokasi Strategik", "Dekat semua kemudahan")],
     "end": {"title": "LOKASI STRATEGIK", "price": "± RM1,100", "per": "/ bulan",
             "facts": ["3 Bilik", "1+1 Tandas", "Dekat Billion"], "cta": "KLIK WHATSAPP", "ci": "chat"}},
 5: {"hook": ["RUMAH TERES", "PALING MURAH?"], "gold": 1, "sub": "Teres setingkat · Taman Samudera",
     "cards": [(1, "dish", "Ruang Makan & Dapur", "Bahagian belakang"), (2, "loc", 3, None)],
     "end": {"title": "PALING MURAH", "price": "± RM1,100", "per": "/ bulan",
             "facts": ["3 Bilik", "1+1 Tandas", "Full Loan"], "cta": "ISI BORANG / WHATSAPP", "ci": "chat"}},
}
HL = ["Ujana\u00a0Peremba", "Market\u00a0Billion", "Taman\u00a0Samudera", "RM1,100", "full loan", "market value", "bawah", "Billion", "tiga bilik", "satu tambah satu tandas",
      "berbaloi", "murah", "strategik", "WhatsApp", "borang", "mampu beli", "low cost", "semua kemudahan", "Taman Samudera"]

PRICE = "RM225K"
MV = "RM250K"
LOCROWS = [("Taman", "Taman Samudera"), ("Belakang", "Ujana Peremba"), ("Dekat", "Market Billion")]

def hl(text):
    out = html.escape(text)
    for nm in ("Ujana Peremba", "Market Billion", "Taman Samudera"):
        out = re.sub(re.escape(nm), nm.replace(" ", "\u00a0"), out, flags=re.I)
    for k in sorted(HL, key=len, reverse=True):
        out = re.sub(rf"(?<![\w>])({re.escape(k)})(?![\w<])", r'<span class="hl">\1</span>', out, flags=re.I)
    return out

CSS = r"""
@font-face{font-family:"Inter Display";src:url("assets/fonts/InterDisplay-Medium.otf") format("opentype");font-weight:500}
@font-face{font-family:"Inter Display";src:url("assets/fonts/InterDisplay-SemiBold.otf") format("opentype");font-weight:600}
@font-face{font-family:"Inter Display";src:url("assets/fonts/InterDisplay-Bold.otf") format("opentype");font-weight:700}
@font-face{font-family:"Inter Display";src:url("assets/fonts/InterDisplay-ExtraBold.otf") format("opentype");font-weight:800}
@font-face{font-family:"Inter Display";src:url("assets/fonts/InterDisplay-Black.otf") format("opentype");font-weight:900}
:root{--gold1:#F7D58A;--gold2:#D6A343;--ink:#fff;--glass:rgba(12,15,22,.64);--line:rgba(255,255,255,.18)}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#000}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:"Inter Display",sans-serif;color:var(--ink)}
.vid{position:absolute;inset:0;width:1080px;height:1920px;object-fit:cover;transform-origin:50% 45%}
.grade{position:absolute;inset:0;pointer-events:none;
 background:radial-gradient(120% 75% at 50% 45%,rgba(0,0,0,0) 55%,rgba(0,0,0,.42) 100%),
 linear-gradient(180deg,rgba(0,0,0,.42) 0%,rgba(0,0,0,0) 22%,rgba(0,0,0,0) 58%,rgba(0,0,0,.55) 82%,rgba(0,0,0,.62) 100%)}
.leak{position:absolute;left:-60%;top:-10%;width:70%;height:120%;opacity:0;pointer-events:none;mix-blend-mode:screen;
 background:linear-gradient(100deg,rgba(255,255,255,0) 0%,rgba(255,236,200,.55) 45%,rgba(255,255,255,.85) 50%,rgba(255,236,200,.5) 55%,rgba(255,255,255,0) 100%);filter:blur(18px)}
.flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
/* hook */
.kicker{position:absolute;left:128px;top:300px;padding:14px 22px;border-radius:999px;background:var(--glass);border:1px solid var(--line);
 backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);font:700 28px/1 "Inter Display",sans-serif;letter-spacing:.14em;opacity:0;display:flex;gap:12px;align-items:center}
.kicker i{width:9px;height:9px;border-radius:50%;background:var(--gold1);box-shadow:0 0 14px var(--gold1)}
.hookscrim{position:absolute;inset:0;opacity:0;pointer-events:none;background:linear-gradient(180deg,rgba(6,8,12,.72) 0%,rgba(6,8,12,.55) 38%,rgba(6,8,12,.25) 62%,rgba(6,8,12,0) 80%)}
.hookwrap{position:absolute;left:132px;top:540px;width:748px;perspective:1600px;perspective-origin:30% 40%}
.hline{display:block;transform-style:preserve-3d;transform-origin:50% 100%;opacity:0;
 font:900 128px/0.98 "Inter Display",sans-serif;letter-spacing:-.035em;text-transform:uppercase;
 text-shadow:0 1px 0 #d9d9d9,0 2px 0 #c4c4c4,0 3px 0 #adadad,0 4px 0 #969696,0 5px 0 #7f7f7f,0 6px 0 #6a6a6a,0 7px 0 #555,0 9px 2px rgba(0,0,0,.35),0 18px 26px rgba(0,0,0,.45),0 40px 60px rgba(0,0,0,.35)}
.hline.small{font-size:92px}
.hline.xsmall{font-size:70px}
.hline.gold{color:var(--gold1);
 text-shadow:0 1px 0 #e8bd62,0 2px 0 #d8a84a,0 3px 0 #c6953a,0 4px 0 #b3832e,0 5px 0 #9f7124,0 6px 0 #8a601c,0 7px 0 #745015,0 9px 2px rgba(0,0,0,.35),0 18px 26px rgba(0,0,0,.45),0 40px 60px rgba(0,0,0,.35)}
.hline .shine{position:relative;display:inline-block}
.hsub{margin-top:30px;display:inline-flex;align-items:center;gap:14px;padding:16px 24px;border-radius:18px;background:var(--glass);border:1px solid var(--line);
 backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);font:600 32px/1.1 "Inter Display",sans-serif;opacity:0}
.hsub b{color:var(--gold1);font-weight:900}
.hsub svg{color:var(--gold1);flex:none}
.hsub s,.end s{text-decoration:line-through;text-decoration-color:var(--gold1);text-decoration-thickness:3px;color:rgba(255,255,255,.8)}
.rule{height:3px;width:0;margin:22px 0 0;background:linear-gradient(90deg,var(--gold1),rgba(247,213,138,0))}
/* 3D wireframe house */
.h3d{position:absolute;left:690px;top:300px;width:200px;height:200px;perspective:900px;opacity:0}
.h3d .rot{position:absolute;left:50%;top:60%;transform-style:preserve-3d}
.h3d .f{position:absolute;border:2px solid var(--gold1);background:rgba(247,213,138,.07);box-shadow:0 0 18px rgba(247,213,138,.25) inset}
.h3d .fr,.h3d .bk{width:150px;height:96px;left:-75px;top:-48px}
.h3d .fr{transform:translateZ(55px)} .h3d .bk{transform:rotateY(180deg) translateZ(55px)}
.h3d .lf,.h3d .rt{width:110px;height:96px;left:-55px;top:-48px}
.h3d .lf{transform:rotateY(-90deg) translateZ(75px)} .h3d .rt{transform:rotateY(90deg) translateZ(75px)}
.h3d .bt{width:150px;height:110px;left:-75px;top:-55px;transform:rotateX(90deg) translateZ(48px);background:rgba(247,213,138,.12)}
.h3d .rf1,.h3d .rf2{width:150px;height:80px;left:-75px;top:-40px;background:rgba(247,213,138,.16)}
.h3d .rf1{transform:translateY(-73px) translateZ(26px) rotateX(46deg)} .h3d .rf2{transform:translateY(-73px) translateZ(-26px) rotateX(-46deg)}
.h3d .gb{width:110px;height:56px;left:-55px;top:-28px;clip-path:polygon(50% 0,100% 100%,0 100%);border:none;background:rgba(247,213,138,.22)}
.h3d .gb1{transform:rotateY(90deg) translateZ(75px) translateY(-76px)} .h3d .gb2{transform:rotateY(-90deg) translateZ(75px) translateY(-76px)}
.h3d .door{position:absolute;left:62px;top:44px;width:26px;height:50px;border:2px solid var(--gold1);border-bottom:none}
.h3d .win{position:absolute;top:30px;width:30px;height:26px;border:2px solid var(--gold1)}
.h3d .glow{position:absolute;left:10px;top:150px;width:180px;height:30px;border-radius:50%;background:radial-gradient(closest-side,rgba(247,213,138,.45),rgba(247,213,138,0))}
/* room chip */
.chip{position:absolute;left:128px;top:300px;display:flex;align-items:center;gap:0;opacity:0;transform-origin:0 50%;
 border-radius:16px;background:var(--glass);border:1px solid var(--line);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);overflow:hidden}
.chip .n{padding:15px 18px;font:900 30px/1 "Inter Display",sans-serif;font-variant-numeric:tabular-nums;color:#111;background:linear-gradient(135deg,var(--gold1),var(--gold2))}
.chip .t{padding:16px 22px;font:700 30px/1 "Inter Display",sans-serif;letter-spacing:.14em;text-transform:uppercase}
/* key point card */
.cardwrap{position:absolute;left:128px;top:620px;width:640px;perspective:1400px}
.card{display:flex;align-items:center;gap:24px;padding:26px 30px;border-radius:26px;opacity:0;transform-origin:0 50%;
 background:linear-gradient(135deg,rgba(20,24,34,.72),rgba(12,15,22,.48));border:1px solid rgba(255,255,255,.2);
 backdrop-filter:blur(18px) saturate(1.2);-webkit-backdrop-filter:blur(18px) saturate(1.2);
 box-shadow:0 30px 60px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.18)}
.card .ic{flex:none;width:86px;height:86px;border-radius:22px;display:grid;place-items:center;color:#14110a;
 background:linear-gradient(145deg,var(--gold1),var(--gold2));box-shadow:0 10px 24px rgba(214,163,67,.35),inset 0 1px 0 rgba(255,255,255,.6)}
.card .tt{font:800 44px/1.05 "Inter Display",sans-serif;letter-spacing:-.01em}
.card .st{margin-top:8px;font:600 30px/1.1 "Inter Display",sans-serif;color:rgba(255,255,255,.78)}
.card.loc{display:block;padding:24px 28px 18px}
.card.loc .lhead{display:flex;align-items:center;gap:16px;margin-bottom:12px}
.card.loc .ic{width:64px;height:64px;border-radius:18px}
.card.loc .lt{font:800 28px/1 "Inter Display",sans-serif;letter-spacing:.24em;color:var(--gold1)}
.lrow{display:flex;align-items:baseline;gap:16px;padding:12px 0;border-top:1px solid rgba(255,255,255,.12)}
.lrow .lk{width:150px;flex:none;font:600 28px/1.1 "Inter Display",sans-serif;color:rgba(255,255,255,.7)}
.lrow b{font:800 40px/1.1 "Inter Display",sans-serif;letter-spacing:-.01em}
.end .eloc{margin-top:14px;display:flex;align-items:flex-start;gap:10px;font:700 28px/1.25 "Inter Display",sans-serif;color:rgba(255,255,255,.9)}
.end .eloc svg{flex:none;color:var(--gold1);margin-top:2px}
/* captions */
.cap{position:absolute;left:128px;width:644px;bottom:684px;text-align:center;opacity:0;
 font:800 52px/1.38 "Inter Display",sans-serif;letter-spacing:-.01em;
 text-shadow:0 3px 0 rgba(0,0,0,.35),0 8px 26px rgba(0,0,0,.65)}
.cap .ln{display:inline;padding:6px 18px;border-radius:14px;background:rgba(8,10,14,.62);
 -webkit-box-decoration-break:clone;box-decoration-break:clone;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.cap .hl{color:var(--gold1)}
/* end card */
.endwrap{position:absolute;left:128px;top:330px;width:644px;perspective:1800px}
.end{opacity:0;padding:40px 38px 36px;border-radius:36px;transform-origin:50% 0;
 background:linear-gradient(160deg,rgba(22,26,36,.82),rgba(10,12,18,.66));border:1px solid rgba(255,255,255,.2);
 backdrop-filter:blur(22px) saturate(1.25);-webkit-backdrop-filter:blur(22px) saturate(1.25);
 box-shadow:0 50px 90px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.2)}
.end .et{font:900 62px/1 "Inter Display",sans-serif;letter-spacing:-.02em}
.end .ep{margin-top:22px;display:flex;align-items:baseline;gap:14px}
.end .ep b{font:900 88px/1 "Inter Display",sans-serif;letter-spacing:-.03em;color:var(--gold1);text-shadow:0 4px 0 #8a601c,0 14px 30px rgba(0,0,0,.4)}
.end .ep{align-items:center;gap:20px}
.end .mv{display:flex;flex-direction:column;gap:6px;font:600 28px/1 "Inter Display",sans-serif;color:rgba(255,255,255,.72)}
.end .mv s{font:800 40px/1 "Inter Display",sans-serif}
.end .emo{margin-top:16px;font:600 30px/1.1 "Inter Display",sans-serif;color:rgba(255,255,255,.85)}
.end .emo b{color:var(--gold1);font-weight:800}
.end .facts{margin-top:20px;display:flex;gap:10px;flex-wrap:wrap}
.end .fact{display:flex;align-items:center;gap:8px;padding:12px 14px;border-radius:14px;white-space:nowrap;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);font:700 28px/1 "Inter Display",sans-serif;opacity:0}
.end .fact svg{color:var(--gold1)}
.end .btn{margin-top:34px;display:flex;align-items:center;justify-content:center;gap:16px;padding:26px 0;border-radius:20px;
 background:linear-gradient(135deg,var(--gold1),var(--gold2));color:#15110a;font:900 36px/1 "Inter Display",sans-serif;letter-spacing:.06em;
 box-shadow:0 18px 40px rgba(214,163,67,.4),inset 0 1px 0 rgba(255,255,255,.6);opacity:0}
.eshade{position:absolute;inset:0;opacity:0;pointer-events:none;background:rgba(6,8,12,.42);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px)}
.arrow{position:absolute;left:413px;top:1010px;width:74px;height:74px;opacity:0;color:var(--gold1)}
"""

def _ln(src, dst):
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    if os.path.exists(dst): os.remove(dst)
    os.link(src, dst)

def link_assets(vid, D):
    root = f"{PROJ}/video{vid}/assets"
    if os.path.isdir(root): shutil.rmtree(root)
    for sh in D["shots"]:
        for c in sh["clips"]:
            _ln(f"{PROJ}/{c['file']}", f"{PROJ}/video{vid}/{c['file']}")
    _ln(f"{PROJ}/assets/audio/v{vid}_vo.wav", f"{root}/audio/v{vid}_vo.wav")
    for sub in (("sfx", "fonts") if SFX_ON else ("fonts",)):
        for f in os.listdir(f"{PROJ}/assets/{sub}"):
            _ln(f"{PROJ}/assets/{sub}/{f}", f"{root}/{sub}/{f}")

def build(vid):
    D = json.load(open(f"{PROJ}/data/v{vid}.json"))
    C = CREATIVE[vid]
    T = D["duration"]; shots = D["shots"]
    els, tl, aud = [], [], []
    A = lambda s: tl.append(s)

    def sfx(name, t, vol, dur=2.0):
        if not SFX_ON: return
        if t < 0: t = 0
        d = min(SFXLEN[name], T - t)
        vol = round(vol * SFX_GAIN, 3)
        aud.append(f'<audio id="sfx{len(aud)}" class="sfx" src="assets/sfx/{name}.wav" data-start="{t:.3f}" data-duration="{d:.3f}" data-volume="{vol}"></audio>')

    # ---- footage
    for si, sh in enumerate(shots):
        for ci, c in enumerate(sh["clips"]):
            vidid = f"c{si}{ci}"
            els.append(f'<video id="{vidid}" class="clip vid" src="{c["file"]}" data-start="{c["start"]:.3f}" '
                       f'data-duration="{c["dur"]:.3f}" muted playsinline></video>')
            st, du = c["start"], c["dur"]
            if si == 0 and ci == 0:   # hook: slow pull-out reveal
                A(f'tl.fromTo("#{vidid}",{{scale:1.16}},{{scale:1.0,duration:{du:.3f},ease:"power2.out"}},{st:.3f});')
            elif ci == 0:             # punch-in on the cut, then slow push
                A(f'tl.fromTo("#{vidid}",{{scale:1.1}},{{scale:1.0,duration:0.45,ease:"expo.out"}},{st:.3f});')
                A(f'tl.to("#{vidid}",{{scale:1.045,duration:{max(0.1, du - 0.45):.3f},ease:"none"}},{st + 0.45:.3f});')
            else:                     # end-card tail: slow drift + soft blur back
                A(f'tl.fromTo("#{vidid}",{{scale:1.0,filter:"blur(0px) brightness(1)"}},{{scale:1.06,filter:"blur(6px) brightness(0.8)",duration:{du:.3f},ease:"power1.out"}},{st:.3f});')
    els.append('<div class="grade"></div>')

    # ---- transitions (light sweep + whoosh) on every cut
    for si, sh in enumerate(shots[1:], 1):
        b = sh["start"]
        els.append(f'<div id="lk{si}" class="leak" data-layout-allow-overflow></div>')
        A(f'tl.fromTo("#lk{si}",{{x:0}},{{x:1500,duration:0.44,ease:"power2.inOut"}},{b - 0.2:.3f});')
        A(f'tl.fromTo("#lk{si}",{{opacity:0}},{{opacity:1,duration:0.14,ease:"power1.out"}},{b - 0.2:.3f});')
        A(f'tl.to("#lk{si}",{{opacity:0,duration:0.12,ease:"power1.in"}},{b + 0.1:.3f});')
        sfx("whoosh", b - 0.3, 0.32, 0.7)

    # ---- hook
    h0 = shots[0]; hend = h0["start"] + h0["dur"]
    els.append('<div id="hscrim" class="hookscrim"></div>')
    A('tl.fromTo("#hscrim",{opacity:0},{opacity:1,duration:0.35,ease:"power1.out"},0.0);')
    A(f'tl.to("#hscrim",{{opacity:0,duration:0.35,ease:"power1.in"}},{hend - 0.35:.3f});')
    els.append(f'<div id="kick" class="kicker"><i></i>{html.escape(KICKER)}</div>')
    A('tl.fromTo("#kick",{opacity:0,y:-24,filter:"blur(8px)"},{opacity:1,y:0,filter:"blur(0px)",duration:0.5,ease:"power3.out"},0.05);')
    A(f'tl.to("#kick",{{opacity:0,y:-16,duration:0.3,ease:"power2.in"}},{hend - 0.3:.3f});')
    lines = []
    for i, ln in enumerate(C["hook"]):
        cls = "hline" + (" gold" if i == C["gold"] else "") + (" xsmall" if len(ln) > 10 else " small" if len(ln) > 8 else "")
        lines.append(f'<span id="hl{i}" class="{cls}">{html.escape(ln)}</span>')
    els.append(f'<div class="hookwrap"><div id="hk">{"".join(lines)}<div id="rule" class="rule"></div>'
               f'<div id="hsub" class="hsub">{icon("tag", 34)}<span>Harga <b>{PRICE}</b> · Market value <s>{MV}</s></span></div></div></div>')
    t0 = 0.18
    for i in range(len(C["hook"])):
        A(f'tl.fromTo("#hl{i}",{{opacity:0,rotationX:-88,z:-260,y:40,filter:"blur(10px)"}},'
          f'{{opacity:1,rotationX:0,z:0,y:0,filter:"blur(0px)",duration:0.7,ease:"expo.out"}},{t0 + i * 0.16:.3f});')
    sfx("impact", t0 + 0.02, 0.55)
    gi = C["gold"]
    A(f'tl.fromTo("#hl{gi}",{{scale:1,transformOrigin:"0% 100%"}},{{scale:1.05,duration:0.18,yoyo:true,repeat:1,ease:"power2.out"}},{t0 + gi * 0.16 + 0.55:.3f});')
    sfx("ding", t0 + gi * 0.16 + 0.5, 0.3)
    A(f'tl.to("#rule",{{width:420,duration:0.6,ease:"power3.out"}},{t0 + 0.6:.3f});')
    A(f'tl.fromTo("#hsub",{{opacity:0,y:24}},{{opacity:1,y:0,duration:0.5,ease:"power3.out"}},{t0 + 0.75:.3f});')
    A(f'tl.to("#hk",{{opacity:0,y:-60,rotationX:25,filter:"blur(12px)",duration:0.35,ease:"power2.in"}},{hend - 0.32:.3f});')
    # 3D house glyph
    els.append('<div id="h3d" class="h3d"><div class="glow"></div><div id="hrot" class="rot">'
               '<div class="f fr"><div class="door"></div><div class="win" style="left:14px"></div><div class="win" style="right:14px"></div></div>'
               '<div class="f bk"></div><div class="f lf"></div><div class="f rt"></div><div class="f bt"></div>'
               '<div class="f rf1"></div><div class="f rf2"></div><div class="f gb gb1"></div><div class="f gb gb2"></div></div></div>')
    A('tl.fromTo("#h3d",{opacity:0,scale:0.6,y:30},{opacity:1,scale:1,y:0,duration:0.7,ease:"expo.out"},0.3);')
    A(f'tl.fromTo("#hrot",{{rotationX:-22,rotationY:-70}},{{rotationX:-14,rotationY:40,duration:{hend:.3f},ease:"power1.inOut"}},0);')
    A(f'tl.to("#h3d",{{opacity:0,scale:0.8,duration:0.3,ease:"power2.in"}},{hend - 0.3:.3f});')

    # ---- room chips
    n = 0
    for si, sh in enumerate(shots):
        if not sh.get("label") or sh.get("tag") in ("hook", "cta"): continue
        n += 1
        s, e = sh["start"], sh["start"] + sh["dur"]
        els.append(f'<div id="ch{si}" class="chip"><span class="n">{n:02d}</span><span class="t">{html.escape(sh["label"])}</span></div>')
        A(f'tl.fromTo("#ch{si}",{{opacity:0,rotationY:-70,x:-30,transformPerspective:900}},{{opacity:1,rotationY:0,x:0,duration:0.5,ease:"expo.out"}},{s + 0.12:.3f});')
        A(f'tl.to("#ch{si}",{{opacity:0,x:-20,duration:0.2,ease:"power2.in"}},{e - 0.18:.3f});')
        sfx("swish", s + 0.08, 0.22, 0.4)

    # ---- key point cards
    endin = shots[-1]["start"] + 0.15
    cards = C["cards"]
    for k, (si, ic, title, sub) in enumerate(cards):
        s = shots[si]["start"] + 0.45
        nxt = shots[cards[k + 1][0]]["start"] + 0.45 if k + 1 < len(cards) else endin
        if ic == "loc":   # location card: Taman Samudera / Ujana Peremba / Market Billion
            last = shots[title]
            e = min(last["start"] + last["dur"] - 0.1, nxt - 0.15, endin - 0.1)
            e = max(e, s + 2.4)
            rows = "".join(f'<div class="lrow"><span class="lk">{html.escape(a)}</span><b>{html.escape(b)}</b></div>' for a, b in LOCROWS)
            els.append(f'<div class="cardwrap"><div id="cd{k}" class="card loc"><div class="lhead"><div class="ic">{icon("pin", 40)}</div>'
                       f'<div class="lt">LOKASI</div></div>{rows}</div></div>')
            for r in range(len(LOCROWS)):
                A(f'tl.fromTo("#cd{k} .lrow:nth-of-type({r + 2})",{{opacity:0,x:-24}},{{opacity:1,x:0,duration:0.4,ease:"power3.out"}},{s + 0.35 + r * 0.18:.3f});')
        else:
            e = min(s + 2.6, nxt - 0.15, endin - 0.1)
            els.append(f'<div class="cardwrap"><div id="cd{k}" class="card"><div class="ic">{icon(ic, 46)}</div>'
                       f'<div><div class="tt">{html.escape(title)}</div><div class="st">{html.escape(sub)}</div></div></div></div>')
        A(f'tl.fromTo("#cd{k}",{{opacity:0,rotationY:-95,x:-40,z:-120}},{{opacity:1,rotationY:0,x:0,z:0,duration:0.75,ease:"expo.out"}},{s:.3f});')
        A(f'tl.fromTo("#cd{k} .ic",{{rotationY:-180,scale:0.6}},{{rotationY:0,scale:1,duration:0.8,ease:"back.out(1.6)"}},{s + 0.1:.3f});')
        A(f'tl.to("#cd{k}",{{opacity:0,rotationY:60,x:30,duration:0.32,ease:"power2.in"}},{e - 0.32:.3f});')
        sfx("tick", s + 0.05, 0.4, 0.6)

    # ---- captions (skip hook shot: headline carries it)
    caps = [dict(c) for c in D["captions"] if c["t0"] >= hend - 0.05]
    merged = []
    for c in caps:   # merge chunks too short to read (0.5s + 0.3s/word)
        need = 0.5 + 0.3 * len(c["text"].split())
        shot_of = lambda t: max(i for i, sh in enumerate(shots) if sh["start"] <= t + 1e-6)
        if merged and shot_of(c["t0"]) == shot_of(merged[-1]["t0"]) and (c["t1"] - c["t0"] < need or merged[-1]["t1"] - merged[-1]["t0"] < 0.5 + 0.3 * len(merged[-1]["text"].split())) \
           and len(merged[-1]["text"]) + len(c["text"]) <= 44 and c["t0"] - merged[-1]["t1"] < 0.25:
            merged[-1]["text"] += " " + c["text"]; merged[-1]["t1"] = c["t1"]
        else:
            merged.append(c)
    for k, c in enumerate(merged):
        if k == len(merged) - 1: c["t1"] = T - 0.05   # CTA line stays up through the end card
        elif merged[k + 1]["t0"] - c["t1"] < 0.4: c["t1"] = merged[k + 1]["t0"]
        els.append(f'<div id="cp{k}" class="cap"><span class="ln">{hl(c["text"])}</span></div>')
        A(f'tl.fromTo("#cp{k}",{{opacity:0,y:26,scale:0.96,filter:"blur(6px)"}},{{opacity:1,y:0,scale:1,filter:"blur(0px)",duration:0.22,ease:"power3.out"}},{c["t0"]:.3f});')
        A(f'tl.to("#cp{k}",{{opacity:0,y:-10,duration:0.12,ease:"power1.in"}},{c["t1"] - 0.06:.3f});')

    # ---- end card
    E = C["end"]
    facts = "".join(f'<div class="fact">{icon("check", 30)}{html.escape(f)}</div>' for f in E["facts"])
    els.append(f'<div class="endwrap"><div id="end" class="end"><div class="et">{html.escape(E["title"])}</div>'
               f'<div class="ep"><b>{PRICE}</b><div class="mv"><span>Market value</span><s>{MV}</s></div></div>'
               f'<div class="emo">Bulanan lebih kurang <b>RM1,100</b></div>'
               f'<div class="eloc">{icon("pin", 30)}<span>Taman Samudera · dekat Ujana Peremba &amp; Market Billion</span></div>'
               f'<div class="facts">{facts}</div>'
               f'<div id="btn" class="btn">{icon(E["ci"], 44)}{html.escape(E["cta"])}</div></div></div>')
    els.append(f'<div id="arw" class="arrow"><svg viewBox="0 0 24 24" width="74" height="74" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15"/><path d="m5.5 12.5 6.5 6.5 6.5-6.5"/></svg></div>')
    els.insert(els.index('<div class="grade"></div>') + 1, '<div id="eshade" class="eshade"></div>')
    A(f'tl.fromTo("#eshade",{{opacity:0}},{{opacity:1,duration:0.6,ease:"power2.out"}},{endin - 0.1:.3f});')
    A(f'tl.fromTo("#end",{{opacity:0,rotationX:-80,y:60,z:-200}},{{opacity:1,rotationX:0,y:0,z:0,duration:0.85,ease:"expo.out"}},{endin:.3f});')
    for i in range(len(E["facts"])):
        A(f'tl.fromTo("#end .fact:nth-child({i + 1})",{{opacity:0,y:18}},{{opacity:1,y:0,duration:0.35,ease:"power3.out"}},{endin + 0.45 + i * 0.1:.3f});')
    A(f'tl.fromTo("#btn",{{opacity:0,scale:0.9}},{{opacity:1,scale:1,duration:0.45,ease:"back.out(2)"}},{endin + 0.8:.3f});')
    A(f'tl.to("#btn",{{scale:1.04,duration:0.4,yoyo:true,repeat:{max(1, int((T - endin - 1.3) / 0.4) - 1)},ease:"sine.inOut"}},{endin + 1.3:.3f});')
    # arrow pointing down at the form / button area (stays above bottom UI)
    A(f'tl.fromTo("#arw",{{opacity:0,y:-20}},{{opacity:1,y:0,duration:0.35,ease:"power2.out"}},{endin + 1.0:.3f});')
    A(f'tl.to("#arw",{{y:22,duration:0.38,yoyo:true,repeat:{max(1, int((T - endin - 1.35) / 0.38) - 1)},ease:"sine.inOut"}},{endin + 1.35:.3f});')
    sfx("riser", endin - 0.9, 0.3, 1.2)
    sfx("snap", endin + 0.05, 0.35, 0.3)
    sfx("shimmer", endin + 0.25, 0.32, 2.4)
    # captions of the CTA sit below the card; move them under the arrow region
    # ---- VO
    aud.insert(0, f'<audio id="vo" src="assets/audio/v{vid}_vo.wav" data-start="0" data-duration="{T:.3f}" data-volume="1"></audio>')

    doc = f"""<!doctype html>
<html lang="ms" data-resolution="portrait">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>Video {vid} - {html.escape(D["title"])}</title>
<script src="gsap.min.js"></script>
<style>{CSS}</style>
</head>
<body>
<div id="root" data-composition-id="v{vid}" data-start="0" data-duration="{T:.3f}" data-width="1080" data-height="1920" data-fps="30">
{chr(10).join(els)}
{chr(10).join(aud)}
</div>
<script>
const tl = gsap.timeline({{ paused: true }});
{chr(10).join(tl)}
window.__timelines = window.__timelines || {{}};
window.__timelines["v{vid}"] = tl;
tl.seek(0);
</script>
</body>
</html>
"""
    os.makedirs(f"{PROJ}/video{vid}", exist_ok=True)
    shutil.copy(f"{PROJ}/assets/vendor/gsap.min.js", f"{PROJ}/video{vid}/gsap.min.js")
    link_assets(vid, D)
    for fn in ("hyperframes.json",):
        shutil.copy(f"{PROJ}/{fn}", f"{PROJ}/video{vid}/{fn}")
    json.dump({"id": f"video{vid}", "name": f"Video {vid} - {D['title']}", "createdAt": "2026-12-15T16:50:00.000Z"},
              open(f"{PROJ}/video{vid}/meta.json", "w"), indent=2)
    open(f"{PROJ}/video{vid}/index.html", "w").write(doc)
    return T

if __name__ == "__main__":
    for v in range(1, 6):
        print(v, build(v))
