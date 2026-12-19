"""Generate one HyperFrames project per video from edl.json + the overlay specs below."""
import json, os, shutil, sys, html

ROOT = "/tmp/claude-0/s/703554415033/scratchpad"
EDL = json.load(open(f"{ROOT}/work/edl.json"))
SFX_DIR = f"{ROOT}/hf/node_modules/hyperframes/dist/skills/media-use/audio/assets/sfx"
OUT = sys.argv[1] if len(sys.argv) > 1 else f"{ROOT}/projects"
W, H, FPS = 1080, 1920, 30

# onset (s into file) and default gain per effect
SFX = {
    "pop": (0.11, 0.55), "whoosh": (0.16, 0.40), "whoosh-short": (0.16, 0.32),
    "whoosh-cinematic": (2.50, 0.30), "sparkle": (0.02, 0.22), "impact-bass-1": (0.045, 0.22),
    "click-soft": (0.045, 0.75), "ping": (0.32, 0.55), "chime": (0.41, 0.45),
}


def fr(x):
    return round(x * FPS) / FPS


def f3(x):
    return f"{x:.3f}"


def span(st, du):
    a = round(st * FPS)
    b = round((st + du) * FPS)
    s0 = round(a / FPS, 3)
    return f"{s0:.3f}", f"{round(b / FPS, 3) - s0:.3f}"


# ---------------------------------------------------------------- icons
ICON = {
    "key": '<svg viewBox="0 0 24 24"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3 20 3m-3 3 2.5 2.5M14.5 8.5 17 11"/></svg>',
    "pin": '<svg viewBox="0 0 24 24"><path d="M12 22s7-6.6 7-12.5A7 7 0 0 0 5 9.5C5 15.4 12 22 12 22z"/><circle cx="12" cy="9.5" r="2.6"/></svg>',
    "bed": '<svg viewBox="0 0 24 24"><path d="M3 18V7m0 7h18v4M21 14v-2.5A3.5 3.5 0 0 0 17.5 8H11v6"/><circle cx="7" cy="11" r="2"/></svg>',
    "bath": '<svg viewBox="0 0 24 24"><path d="M3 12h18v2a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6v-2zM6 12V5.5A2.5 2.5 0 0 1 10.5 4M7 20l-1 2m11-2 1 2"/></svg>',
    "check": '<svg viewBox="0 0 24 24"><path d="M4 12.5 9.5 18 20 6.5"/></svg>',
    "home": '<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5M5.5 9v11h13V9M10 20v-6h4v6"/></svg>',
    "stairs": '<svg viewBox="0 0 24 24"><path d="M3 20h5v-5h5v-5h5V5h3"/></svg>',
    "door": '<svg viewBox="0 0 24 24"><path d="M6 21V3h12v18M3 21h18"/><circle cx="14.5" cy="12" r="1"/></svg>',
    "spark": '<svg viewBox="0 0 24 24"><path d="M12 2v6m0 8v6M2 12h6m8 0h6M5 5l3.5 3.5m7 7L19 19M19 5l-3.5 3.5m-7 7L5 19"/></svg>',
    "sun": '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    "arrow": '<svg viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
    "up": '<svg viewBox="0 0 24 24"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>',
    "tile": '<svg viewBox="0 0 24 24"><path d="M3 3h18v18H3zM3 12h18M12 3v18"/></svg>',
    "sofa": '<svg viewBox="0 0 24 24"><path d="M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2zM5 18v2m14-2v2"/></svg>',
    "pot": '<svg viewBox="0 0 24 24"><path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6zM2 10h20M9 6c0-1.5 1-2 1-3m4 3c0-1.5 1-2 1-3"/></svg>',
    "doc": '<svg viewBox="0 0 24 24"><path d="M6 2h9l4 4v16H6zM14 2v5h5M9 13l2 2 4-4"/></svg>',
}

BASE_CSS = """
  #root { position:absolute; inset:0; font-family: 'Inter', sans-serif; color:#fff; }
  .glass { background: rgba(14,16,20,.66); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
           border: 1.5px solid rgba(255,255,255,.16); box-shadow: 0 18px 50px rgba(0,0,0,.35); }
  .ic svg { width:100%; height:100%; fill:none; stroke:currentColor; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
  .gold { color:#E9C27A; } .teal { color:#4FD1C1; }
  .serif { font-family:'Playfair Display', serif; font-style:italic; font-weight:700; letter-spacing:-.01em; }
"""


def scene(cid, css, body, js):
    return f"""<template>
<style>{BASE_CSS}{css}</style>
<div id="root" data-composition-id="{cid}" data-width="{W}" data-height="{H}">
{body}
</div>
<script>
(function(){{
const tl = gsap.timeline({{ paused: true }});
const q = (s) => document.querySelector('[data-composition-id="{cid}"] ' + s);
const qa = (s) => document.querySelectorAll('[data-composition-id="{cid}"] ' + s);
{js}
window.__timelines["{cid}"] = tl;
}})();
</script>
</template>
"""


# ---------------------------------------------------------------- hook
def hook_scene(cid, h, dur):
    """Top-of-frame hook: kicker pill, 2-line headline (visible on frame 0), accent underline, optional sub line."""
    def word(w):
        if w.startswith("*") and w.endswith("*"):
            return (f'<span class="w serif acc">{w[1:-1]}<svg class="ul" viewBox="0 0 300 20" preserveAspectRatio="none">'
                    f'<path pathLength="100" d="M4 13 C 80 4, 200 4, 296 11"/></svg></span> ')
        return f'<span class="w">{w}</span> '
    lines = "".join('<div class="hl-line">' + "".join(word(w) for w in line.split("|")) + "</div>" for line in h["lines"])
    sub = f'<div class="sub glass"><span class="ic gold">{ICON[h.get("sub_icon","spark")]}</span><span>{h["sub"]}</span></div>' if h.get("sub") else ""
    css = """
  .scrim { position:absolute; left:0; top:0; width:1080px; height:900px;
           background: linear-gradient(180deg, rgba(0,0,0,.62) 0%, rgba(0,0,0,.38) 45%, rgba(0,0,0,0) 100%); }
  .wrap { position:absolute; left:120px; top:318px; width:768px; }
  .kick { display:inline-flex; align-items:center; gap:12px; padding:10px 22px 10px 16px; border-radius:999px;
          font: 700 28px 'Inter'; letter-spacing:.14em; text-transform:uppercase; }
  .kick .dot { width:12px; height:12px; border-radius:50%; background:#E9C27A; box-shadow:0 0 18px #E9C27A; }
  .hl { margin-top:26px; font: 900 84px/0.98 'Inter'; letter-spacing:-.035em; text-transform:uppercase;
        text-shadow: 0 6px 30px rgba(0,0,0,.45); }
  .hl-line { white-space:nowrap; }
  .hl .w { display:inline-block; }
  .hl .serif { text-transform:none; font-size:96px; color:#E9C27A; text-shadow: 0 2px 4px rgba(0,0,0,.55), 0 6px 30px rgba(0,0,0,.6); }
  .acc { position:relative; }
  .ul { position:absolute; left:0; bottom:-6px; width:100%; height:20px; overflow:visible; }
  .ul path { fill:none; stroke:#E9C27A; stroke-width:7; stroke-linecap:round; stroke-dasharray:100 120; stroke-dashoffset:110; }
  .sub { margin-top:30px; display:inline-flex; align-items:center; gap:14px; padding:14px 26px 14px 18px; border-radius:18px;
         font: 700 34px 'Inter'; }
  .sub .ic { width:34px; height:34px; display:inline-block; }
"""
    body = f"""<div class="scrim"></div>
<div class="wrap" data-layout-allow-overflow>
  <div class="kick glass"><span class="dot"></span><span>{h['kicker']}</span></div>
  <div class="hl">{lines}</div>
  {sub}
</div>"""
    sub_at = h.get("sub_at", 1.0)
    out = dur - 0.32
    js = f"""
const words = qa('.hl .w');
// frame 0 already carries the headline (thumbnail); it settles in tracking then holds still
tl.fromTo(q('.hl'), {{ scale: 1.045, transformOrigin: '0% 50%' }}, {{ scale: 1, duration: 0.7, ease: 'expo.out' }}, 0);
tl.fromTo(q('.kick'), {{ opacity: 0, x: -26 }}, {{ opacity: 1, x: 0, duration: 0.5, ease: 'expo.out' }}, 0.08);
if (q('.ul path')) tl.to(q('.ul path'), {{ strokeDashoffset: 0, duration: 0.55, ease: 'power2.inOut', autoRound: false }}, 0.35);
{"tl.fromTo(q('.sub'), { opacity: 0, y: 18, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.6)' }, " + f3(sub_at) + ");" if sub else ""}
// exit: blur-out word by word, scrim fades
tl.to(words, {{ opacity: 0, filter: 'blur(8px)', duration: 0.2, stagger: 0.03, ease: 'power2.in' }}, {f3(out)});
tl.to([q('.kick'){", q('.sub')" if sub else ""}], {{ opacity: 0, duration: 0.2, ease: 'power2.in' }}, {f3(out)});
tl.to(q('.scrim'), {{ opacity: 0, duration: 0.3, ease: 'power1.in' }}, {f3(out)});
"""
    return scene(cid, css, body, js)


# ---------------------------------------------------------------- chips (key points)
def chips_scene(cid, chips):
    """Small glass chips in the lower safe band. chip: dict(t, out, icon, text, y, tone)."""
    css = """
  .chip { position:absolute; left:120px; display:flex; align-items:center; gap:16px; padding:14px 28px 14px 14px;
          border-radius:999px; font: 700 34px/1.1 'Inter'; letter-spacing:-.01em; opacity:0; white-space:nowrap; }
  .chip .ib { width:52px; height:52px; border-radius:50%; display:grid; place-items:center; background:#E9C27A; color:#111; flex:none; }
  .chip.teal .ib { background:#4FD1C1; }
  .chip .ib .ic { width:28px; height:28px; display:block; }
  .chip.sm { font-size:30px; }
  .chip b { color:#E9C27A; font-weight:900; }
  .chip.teal b { color:#4FD1C1; }
  .chip .sheen { position:absolute; inset:0; border-radius:999px; overflow:hidden; pointer-events:none; }
  .chip .sheen i { position:absolute; top:-20%; left:-30%; width:22%; height:140%; transform:skewX(-20deg);
                   background:linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.35), rgba(255,255,255,0)); }
"""
    body = "\n".join(
        f'<div class="chip glass {c.get("tone","")}" id="{cid}-c{i}" style="top:{c["y"]}px">'
        f'<span class="ib"><span class="ic">{ICON[c["icon"]]}</span></span><span>{c["text"]}</span>'
        f'<span class="sheen"><i></i></span></div>'
        for i, c in enumerate(chips))
    js = ""
    for i, c in enumerate(chips):
        s = f"#{cid}-c{i}"
        js += f"""
tl.fromTo(q('{s}'), {{ opacity: 0, clipPath: 'inset(0 100% 0 0 round 999px)', x: -10 }},
  {{ opacity: 1, clipPath: 'inset(0 0% 0 0 round 999px)', x: 0, duration: 0.5, ease: 'expo.out' }}, {f3(c['t'])});
tl.fromTo(q('{s} .ib'), {{ scale: 0.4, rotation: -30 }}, {{ scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(2)' }}, {f3(c['t'] + 0.05)});
tl.fromTo(q('{s} .sheen i'), {{ x: 0 }}, {{ x: 1400, duration: 0.9, ease: 'power2.inOut' }}, {f3(c['t'] + 0.25)});
tl.to(q('{s}'), {{ opacity: 0, filter: 'blur(6px)', y: 8, duration: 0.25, ease: 'power2.in' }}, {f3(c['out'] - 0.27)});
"""
    return scene(cid, css, body, js)


# ---------------------------------------------------------------- CTA end card
def cta_scene(cid, c, dur):
    css = """
  .card { position:absolute; left:150px; top:800px; width:600px; padding:30px 34px 30px; border-radius:30px; text-align:left; }
  .eyebrow { font: 700 28px 'Inter'; letter-spacing:.16em; text-transform:uppercase; color:rgba(255,255,255,.72); }
  .big { margin-top:10px; font: 900 64px/1.0 'Inter'; letter-spacing:-.035em; }
  .big .serif { color:#E9C27A; font-size:70px; }
  .btn { margin-top:24px; display:inline-flex; align-items:center; gap:14px; padding:16px 28px; border-radius:999px;
         background:#E9C27A; color:#121212; font: 900 32px 'Inter'; letter-spacing:.02em; position:relative; overflow:hidden; }
  .btn .ic { width:30px; height:30px; display:block; }
  .btn i { position:absolute; top:-30%; left:-40%; width:30%; height:160%; transform:skewX(-20deg);
           background:linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.75), rgba(255,255,255,0)); }
  .loc { margin-top:18px; display:flex; align-items:center; gap:10px; font: 700 28px 'Inter'; color:rgba(255,255,255,.85); }
  .loc .ic { width:28px; height:28px; display:block; color:#E9C27A; }
"""
    body = f"""<div class="card glass">
  <div class="eyebrow">{c['eyebrow']}</div>
  <div class="big">{c['big']}</div>
  <div class="btn"><span>{c['btn']}</span><span class="ic">{ICON['arrow']}</span><i data-layout-ignore></i></div>
  <div class="loc"><span class="ic">{ICON['pin']}</span><span>Taman Ulu Melaka Indah, Langkawi</span></div>
</div>"""
    js = f"""
tl.fromTo(q('.card'), {{ opacity: 0, y: 60, scale: .94 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'expo.out' }}, 0);
tl.fromTo([q('.eyebrow'), q('.big'), q('.btn'), q('.loc')], {{ opacity: 0, y: 16 }}, {{ opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: 'power3.out' }}, 0.1);
tl.fromTo(q('.btn i'), {{ x: 0 }}, {{ x: 700, duration: 0.9, ease: 'power2.inOut' }}, 0.7);
tl.fromTo(q('.btn .ic'), {{ x: 0 }}, {{ x: 8, duration: 0.25, ease: 'power2.out' }}, 0.9);
tl.to(q('.btn .ic'), {{ x: 0, duration: 0.35, ease: 'power2.inOut' }}, 1.15);
"""
    return scene(cid, css, body, js)


# ---------------------------------------------------------------- signatures
def sig_dualkey(cid, t):
    """V1: line-drawn 2-storey terrace elevation; two doors; floors fill BAWAH (teal) then ATAS (gold)."""
    css = """
  .card { position:absolute; left:120px; top:318px; width:470px; padding:26px 28px 24px; border-radius:28px; }
  .ttl { display:flex; align-items:baseline; gap:14px; font: 900 54px/1 'Inter'; letter-spacing:-.03em; }
  .ttl .serif { font-size:40px; color:#E9C27A; }
  svg.house { display:block; margin-top:16px; width:414px; height:330px; overflow:visible; }
  .ln { fill:none; stroke:#fff; stroke-width:4; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:100 120; stroke-dashoffset:110; }
  .fl { opacity:0; }
  .lab { font: 800 28px 'Inter'; letter-spacing:.06em; fill:#111; }
  .tag { opacity:0; }
  .legend { margin-top:14px; display:flex; gap:12px; font: 700 28px 'Inter'; }
  .legend span { display:inline-flex; align-items:center; gap:8px; padding:8px 14px; border-radius:12px; background:rgba(255,255,255,.08); opacity:0; }
  .legend i { width:16px; height:16px; border-radius:4px; display:inline-block; }
"""
    body = """<div class="card glass">
  <div class="ttl"><span>DUAL KEY</span><span class="serif">2 pintu</span></div>
  <svg class="house" viewBox="0 0 414 330">
    <rect class="fl" id="dk-up" x="34" y="72" width="346" height="118" rx="4" fill="#E9C27A" fill-opacity=".38"/>
    <rect class="fl" id="dk-dn" x="34" y="190" width="346" height="118" rx="4" fill="#4FD1C1" fill-opacity=".38"/>
    <path class="ln" pathLength="100" d="M20 78 L207 12 L394 78"/>
    <path class="ln" pathLength="100" d="M34 72 V308 H380 V72"/>
    <path class="ln" pathLength="100" d="M34 190 H380"/>
    <path class="ln" pathLength="100" d="M70 110 h80 v44 h-80z M264 110 h80 v44 h-80z"/>
    <g id="dk-d1" class="tag"><rect x="92" y="222" width="62" height="86" rx="4" fill="#4FD1C1"/><circle cx="143" cy="266" r="4" fill="#111"/></g>
    <g id="dk-d2" class="tag"><rect x="260" y="222" width="62" height="86" rx="4" fill="#E9C27A"/><circle cx="311" cy="266" r="4" fill="#111"/></g>
    <g id="dk-t1" class="tag"><rect x="48" y="192" width="150" height="38" rx="19" fill="#4FD1C1"/><text class="lab" x="123" y="221" text-anchor="middle">BAWAH</text></g>
    <g id="dk-t2" class="tag"><rect x="216" y="192" width="150" height="38" rx="19" fill="#E9C27A"/><text class="lab" x="291" y="221" text-anchor="middle">ATAS</text></g>
    <path id="dk-arr" class="ln" pathLength="100" d="M291 222 C 300 170, 300 150, 300 120" style="stroke:#E9C27A"/>
  </svg>
  <div class="legend"><span id="dk-l1"><i style="background:#4FD1C1"></i>Unit bawah</span><span id="dk-l2"><i style="background:#E9C27A"></i>Unit atas</span></div>
</div>"""
    a, d, b, u, e = t["in"], t["doors"], t["bawah"], t["atas"], t["out"]
    js = f"""
tl.fromTo(q('.card'), {{ opacity: 0, y: 40, scale: .92, rotationX: 18, transformPerspective: 900 }},
  {{ opacity: 1, y: 0, scale: 1, rotationX: 0, duration: 0.6, ease: 'expo.out' }}, {f3(a)});
tl.to(qa('.ln:not(#dk-arr)'), {{ strokeDashoffset: 0, duration: 0.8, stagger: 0.12, ease: 'power2.inOut', autoRound: false }}, {f3(a + 0.2)});
tl.fromTo([q('#dk-d1'), q('#dk-d2')], {{ opacity: 0, scale: 0.4, transformOrigin: '50% 100%' }}, {{ opacity: 1, scale: 1, duration: 0.45, stagger: 0.18, ease: 'back.out(2)' }}, {f3(d)});
tl.fromTo(q('#dk-dn'), {{ opacity: 0, scaleY: 0, transformOrigin: '50% 100%' }}, {{ opacity: 1, scaleY: 1, duration: 0.5, ease: 'power3.out' }}, {f3(b)});
tl.fromTo(q('#dk-t1'), {{ opacity: 0, y: 10 }}, {{ opacity: 1, y: 0, duration: 0.35, ease: 'back.out(2)' }}, {f3(b + 0.1)});
tl.fromTo(q('#dk-l1'), {{ opacity: 0, x: -10 }}, {{ opacity: 1, x: 0, duration: 0.35, ease: 'power3.out' }}, {f3(b + 0.15)});
tl.fromTo(q('#dk-up'), {{ opacity: 0, scaleY: 0, transformOrigin: '50% 100%' }}, {{ opacity: 1, scaleY: 1, duration: 0.5, ease: 'power3.out' }}, {f3(u)});
tl.to(q('#dk-arr'), {{ strokeDashoffset: 0, duration: 0.45, ease: 'power2.out', autoRound: false }}, {f3(u)});
tl.fromTo(q('#dk-t2'), {{ opacity: 0, y: 10 }}, {{ opacity: 1, y: 0, duration: 0.35, ease: 'back.out(2)' }}, {f3(u + 0.1)});
tl.fromTo(q('#dk-l2'), {{ opacity: 0, x: -10 }}, {{ opacity: 1, x: 0, duration: 0.35, ease: 'power3.out' }}, {f3(u + 0.15)});
tl.to(q('.card'), {{ opacity: 0, x: -40, filter: 'blur(8px)', duration: 0.3, ease: 'power3.in' }}, {f3(e - 0.32)});
"""
    return scene(cid, css, body, js)


def sig_price(cid, t):
    """V2: slot-machine price roll 'BAWAH RM500K' + FREEHOLD stamp, then 'sewa atas + bawah' two-key split."""
    digits = ["5", "0", "0"]
    reel = lambda target: f"<span>{target}</span>" + "".join(f"<span data-layout-ignore>{n}</span>" for n in ["9", "7", "3", "8", "1", "6", "2", "4"]) + f"<span>{target}</span>"
    css = """
  .price { position:absolute; left:120px; top:590px; display:flex; align-items:center; gap:10px; padding:18px 30px; border-radius:26px; }
  .price .lbl { font: 800 34px 'Inter'; letter-spacing:.06em; color:rgba(255,255,255,.8); margin-right:8px; }
  .price .rm { font: 900 76px/1 'Inter'; letter-spacing:-.03em; color:#E9C27A; }
  .num { display:flex; align-items:center; gap:0; }
  .slot { height:80px; width:46px; overflow:hidden; position:relative; }
  .slot .reel { position:absolute; left:0; top:0; display:flex; flex-direction:column; }
  .slot .reel span { height:80px; font: 900 76px/80px 'Inter'; color:#E9C27A; text-align:center; width:46px; letter-spacing:-.03em; }
  .stamp { position:absolute; left:600px; top:500px; padding:10px 20px; border:5px solid #4FD1C1; border-radius:14px;
           color:#4FD1C1; font: 900 36px 'Inter'; letter-spacing:.12em; transform:rotate(-8deg); background:rgba(10,12,16,.55); opacity:0; }
  .sewa { position:absolute; left:120px; top:820px; width:640px; padding:26px 28px; border-radius:28px; opacity:0; }
  .sewa .hd { font: 900 46px/1 'Inter'; letter-spacing:-.03em; }
  .sewa .hd .serif { color:#E9C27A; font-size:50px; }
  .row { margin-top:16px; display:flex; align-items:center; gap:16px; padding:14px 18px; border-radius:18px; background:rgba(255,255,255,.07); font: 800 34px 'Inter'; opacity:0; }
  .row .ib { width:54px; height:54px; border-radius:14px; display:grid; place-items:center; color:#111; }
  .row .ic { width:30px; height:30px; display:block; }
  .row small { margin-left:auto; font: 700 28px 'Inter'; color:rgba(255,255,255,.7); letter-spacing:.08em; }
"""
    body = f"""<div class="price glass" data-layout-allow-overflow><span class="lbl">BAWAH</span><span class="rm">RM</span>
  <span class="num">{''.join(f'<span class="slot"><span class="reel" id="pr-r{i}">{reel(d)}</span></span>' for i, d in enumerate(digits))}<span class="rm">K</span></span></div>
<div class="stamp">FREEHOLD</div>
<div class="sewa glass">
  <div class="hd">1 rumah, <span class="serif">2 unit sewa</span></div>
  <div class="row" id="pr-up"><span class="ib" style="background:#E9C27A"><span class="ic">{ICON['key']}</span></span>Unit Atas<small>PINTU SENDIRI</small></div>
  <div class="row" id="pr-dn"><span class="ib" style="background:#4FD1C1"><span class="ic">{ICON['key']}</span></span>Unit Bawah<small>PINTU SENDIRI</small></div>
</div>"""
    js = f"""
tl.fromTo(q('.price'), {{ opacity: {1 if t['price'] == 0 else 0}, y: {0 if t['price'] == 0 else 30} }}, {{ opacity: 1, y: 0, duration: 0.45, ease: 'expo.out' }}, {f3(t['price'])});
[0,1,2].forEach((i) => {{
  tl.fromTo(q('#pr-r' + i), {{ y: 0 }}, {{ y: -720, duration: 0.75 + i * 0.18, ease: 'power3.out' }}, {f3(t['price'] + 0.12)});
}});
tl.fromTo(q('.stamp'), {{ opacity: 0, scale: 2.2, rotation: -20 }}, {{ opacity: 1, scale: 1, rotation: -8, duration: 0.35, ease: 'power4.in' }}, {f3(t['free'])});
tl.to([q('.price'), q('.stamp')], {{ opacity: 0, y: -20, filter: 'blur(6px)', duration: 0.28, ease: 'power2.in' }}, {f3(t['price_out'] - 0.3)});
tl.fromTo(q('.sewa'), {{ opacity: 0, y: 40, scale: .95 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'expo.out' }}, {f3(t['sewa'])});
tl.fromTo(q('#pr-up'), {{ opacity: 0, x: -30 }}, {{ opacity: 1, x: 0, duration: 0.45, ease: 'expo.out' }}, {f3(t['atas'])});
tl.fromTo(q('#pr-dn'), {{ opacity: 0, x: -30 }}, {{ opacity: 1, x: 0, duration: 0.45, ease: 'expo.out' }}, {f3(t['bawah'])});
tl.to(q('.sewa'), {{ opacity: 0, x: -40, filter: 'blur(8px)', duration: 0.3, ease: 'power3.in' }}, {f3(t['sewa_out'] - 0.32)});
"""
    return scene(cid, css, body, js)


def sig_floorlist(cid, t):
    """V3: ground-floor tracker — rooms tick off as the tour reaches them."""
    css = """
  .panel { position:absolute; left:120px; top:%dpx; width:500px; padding:22px 22px 14px; border-radius:26px; }
  .hd { display:flex; align-items:center; gap:14px; font: 900 34px 'Inter'; letter-spacing:.02em; }
  .hd .fl { width:56px; height:56px; border-radius:14px; background:#E9C27A; color:#111; display:grid; place-items:center; font: 900 32px 'Inter'; }
  .hd small { display:block; font: 700 28px 'Inter'; letter-spacing:.1em; color:rgba(255,255,255,.65); }
  .rows { margin-top:12px; position:relative; }
  .r { display:flex; align-items:center; gap:14px; height:58px; padding:0 14px; border-radius:14px; font: 700 31px 'Inter'; color:rgba(255,255,255,.55); position:relative; }
  .r .ck { width:34px; height:34px; border-radius:50%; border:2.5px solid rgba(255,255,255,.35); display:grid; place-items:center; flex:none; position:relative; }
  .r .ck .ic { width:22px; height:22px; display:block; color:#111; opacity:0; }
  .r .ck i { position:absolute; inset:-2px; border-radius:50%; background:#4FD1C1; transform:scale(0); }
  .r .note { margin-left:auto; font: 800 28px 'Inter'; letter-spacing:.1em; padding:6px 10px; border-radius:8px; background:#E9C27A; color:#111; opacity:0; }
  .hi { position:absolute; left:0; top:0; width:100%; height:58px; border-radius:14px; background:rgba(233,194,122,.18); border:1.5px solid rgba(233,194,122,.6); opacity:0; }
"""
    rows = t["rows"]
    css = css.replace("%dpx", f'{t.get("top", 740)}px')
    body = f"""<div class="panel glass" data-layout-allow-overflow>
  <div class="hd"><span class="fl">{t.get("letter","G")}</span><span>{t.get("title","TINGKAT BAWAH")}<small>{t.get("sub", str(len(rows)) + " RUANG • TOUR")}</small></span></div>
  <div class="rows"><div class="hi"></div>
  {''.join(f'<div class="r" id="fl-r{i}"><span class="ck"><i></i><span class="ic">{ICON["check"]}</span></span><span>{r["name"]}</span>' + (f'<span class="note" id="fl-n{i}">{r["note"]}</span>' if r.get("note") else "") + '</div>' for i, r in enumerate(rows))}
  </div>
</div>"""
    js = f"""
tl.fromTo(q('.panel'), {{ opacity: 0, x: -60 }}, {{ opacity: 1, x: 0, duration: 0.55, ease: 'expo.out' }}, {f3(t['in'])});
tl.fromTo(qa('.r'), {{ opacity: 0, x: -16 }}, {{ opacity: 1, x: 0, duration: 0.35, stagger: 0.05, ease: 'power3.out' }}, {f3(t['in'] + 0.15)});
"""
    for i, r in enumerate(rows):
        js += f"""
tl.fromTo(q('.hi'), {{ opacity: {0 if i == 0 else 1}, y: {max(0, i - 1) * 58} }}, {{ opacity: 1, y: {i * 58}, duration: 0.4, ease: 'power3.inOut', immediateRender: false }}, {f3(r['t'] - 0.05)});
tl.to(q('#fl-r{i}'), {{ color: '#ffffff', duration: 0.2 }}, {f3(r['t'])});
tl.fromTo(q('#fl-r{i} .ck i'), {{ scale: 0 }}, {{ scale: 1, duration: 0.3, ease: 'back.out(2.2)' }}, {f3(r['t'] + 0.15)});
tl.fromTo(q('#fl-r{i} .ck .ic'), {{ opacity: 0, scale: .5 }}, {{ opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(2)' }}, {f3(r['t'] + 0.22)});
"""
        if r.get("note"):
            js += f"tl.fromTo(q('#fl-n{i}'), {{ opacity: 0, scale: .6 }}, {{ opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }}, {f3(r['note_t'])});\n"
    js += f"tl.to(q('.panel'), {{ opacity: 0, x: -50, filter: 'blur(8px)', duration: 0.3, ease: 'power3.in' }}, {f3(t['out'] - 0.32)});\n"
    return scene(cid, css, body, js)


def sig_upstairs(cid, t):
    """V4: floor badge + 3 BILIK / 2 TANDAS counters, then viewfinder brackets on the master bedroom."""
    css = """
  .badge { position:absolute; left:120px; top:318px; display:flex; align-items:center; gap:16px; padding:12px 22px 12px 12px; border-radius:20px; }
  .badge .fl { width:64px; height:64px; border-radius:14px; background:#E9C27A; color:#111; position:relative; overflow:hidden; }
  .badge .fl span { position:absolute; left:0; width:64px; height:64px; display:grid; place-items:center; font: 900 34px 'Inter'; }
  .badge b { font: 900 34px 'Inter'; letter-spacing:.02em; display:block; }
  .badge small { font: 700 28px 'Inter'; letter-spacing:.1em; color:rgba(255,255,255,.65); }
  .stats { position:absolute; left:120px; top:440px; display:flex; gap:16px; }
  .st { padding:16px 22px; border-radius:22px; min-width:220px; opacity:0; }
  .st .n { font: 900 84px/0.9 'Inter'; color:#E9C27A; letter-spacing:-.04em; }
  .st .l { margin-top:6px; display:flex; align-items:center; gap:10px; font: 800 28px 'Inter'; letter-spacing:.08em; }
  .st .ic { width:30px; height:30px; display:block; }
  .vf { position:absolute; left:150px; top:520px; width:600px; height:620px; opacity:0; }
  .vf i { position:absolute; width:70px; height:70px; border-color:#E9C27A; border-style:solid; border-width:0; }
  .vf i:nth-child(1) { left:0; top:0; border-left-width:7px; border-top-width:7px; border-top-left-radius:18px; }
  .vf i:nth-child(2) { right:0; top:0; border-right-width:7px; border-top-width:7px; border-top-right-radius:18px; }
  .vf i:nth-child(3) { left:0; bottom:0; border-left-width:7px; border-bottom-width:7px; border-bottom-left-radius:18px; }
  .vf i:nth-child(4) { right:0; bottom:0; border-right-width:7px; border-bottom-width:7px; border-bottom-right-radius:18px; }
  .vf .lab { position:absolute; left:50%; top:-28px; transform:translateX(-50%); padding:10px 22px; border-radius:999px; background:#E9C27A; color:#111; font: 900 32px 'Inter'; letter-spacing:.08em; white-space:nowrap; }
"""
    body = f"""<div class="badge glass" data-layout-allow-overflow><span class="fl"><span id="up-g">G</span><span id="up-1">1</span></span>
  <span><b>TINGKAT ATAS</b><small>UNIT DUAL KEY</small></span></div>
<div class="stats">
  <div class="st glass" id="up-s1"><div class="n" id="up-n1">0</div><div class="l"><span class="ic">{ICON['bed']}</span>BILIK</div></div>
  <div class="st glass" id="up-s2"><div class="n" id="up-n2">0</div><div class="l"><span class="ic">{ICON['bath']}</span>TANDAS</div></div>
</div>
<div class="vf" data-layout-allow-overflow><i></i><i></i><i></i><i></i><span class="lab">MASTER BEDROOM</span></div>"""
    js = f"""
tl.fromTo(q('.badge'), {{ opacity: 0, y: -20 }}, {{ opacity: 1, y: 0, duration: 0.5, ease: 'expo.out' }}, {f3(t['in'])});
tl.fromTo(q('#up-g'), {{ y: 0 }}, {{ y: -64, duration: 0.5, ease: 'power3.inOut' }}, {f3(t['in'] + 0.3)});
tl.fromTo(q('#up-1'), {{ y: 64 }}, {{ y: 0, duration: 0.5, ease: 'power3.inOut' }}, {f3(t['in'] + 0.3)});
const n1 = {{ v: 0 }}, n2 = {{ v: 0 }};
tl.fromTo(q('#up-s1'), {{ opacity: 0, y: 30, scale: .9 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }}, {f3(t['n1'] - 0.2)});
tl.fromTo(n1, {{ v: 0 }}, {{ v: 3, duration: 0.45, ease: 'power2.out', onUpdate: () => {{ q('#up-n1').textContent = Math.round(n1.v); }} }}, {f3(t['n1'] - 0.2)});
tl.fromTo(q('#up-s2'), {{ opacity: 0, y: 30, scale: .9 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }}, {f3(t['n2'] - 0.2)});
tl.fromTo(n2, {{ v: 0 }}, {{ v: 2, duration: 0.45, ease: 'power2.out', onUpdate: () => {{ q('#up-n2').textContent = Math.round(n2.v); }} }}, {f3(t['n2'] - 0.2)});
tl.to(qa('.st'), {{ opacity: 0, y: -16, filter: 'blur(6px)', duration: 0.25, stagger: 0.05, ease: 'power2.in' }}, {f3(t['stats_out'] - 0.3)});
tl.fromTo(q('.vf'), {{ opacity: 0, scale: 1.25 }}, {{ opacity: 1, scale: 1, duration: 0.5, ease: 'expo.out' }}, {f3(t['vf'])});
tl.fromTo(q('.vf .lab'), {{ opacity: 0, y: 14 }}, {{ opacity: 1, y: 0, duration: 0.35, ease: 'back.out(2)' }}, {f3(t['vf'] + 0.2)});
tl.to(q('.vf'), {{ opacity: 0, scale: 1.08, duration: 0.25, ease: 'power2.in' }}, {f3(t['vf_out'] - 0.27)});
tl.to(q('.badge'), {{ opacity: 0, y: -16, duration: 0.25, ease: 'power2.in' }}, {f3(t['out'] - 0.27)});
"""
    q_ = q = None  # noqa
    return scene(cid, css, body, js)


def sig_facts(cid, t):
    """V5: fact sheet — each item ticks with its spoken line."""
    css = """
  .sheet { position:absolute; left:120px; top:660px; width:640px; padding:26px 26px 18px; border-radius:28px; }
  .hd { display:flex; align-items:center; justify-content:space-between; font: 900 36px 'Inter'; letter-spacing:.02em; }
  .hd small { font: 800 28px 'Inter'; letter-spacing:.1em; color:#111; background:#4FD1C1; padding:8px 12px; border-radius:10px; }
  .it { margin-top:12px; display:flex; align-items:center; gap:16px; padding:12px 16px; border-radius:16px; background:rgba(255,255,255,.06); font: 800 33px 'Inter'; opacity:0; }
  .it .ib { width:48px; height:48px; border-radius:50%; background:#4FD1C1; color:#111; display:grid; place-items:center; flex:none; }
  .it .ic { width:28px; height:28px; display:block; }
  .it em { font-style:normal; margin-left:auto; font: 800 28px 'Inter'; letter-spacing:.1em; color:#E9C27A; }
  .bar { height:5px; border-radius:3px; background:#E9C27A; margin-top:16px; transform-origin:0 50%; }
"""
    items = t["items"]
    body = f"""<div class="sheet glass">
  <div class="hd"><span>FAKTA PANTAS</span><small>LANGKAWI</small></div>
  {''.join(f'<div class="it" id="fx-i{i}"><span class="ib"><span class="ic">{ICON["check"]}</span></span><span>{it["text"]}</span>' + (f'<em>{it["em"]}</em>' if it.get("em") else "") + '</div>' for i, it in enumerate(items))}
  <div class="bar"></div>
</div>"""
    js = f"""
tl.fromTo(q('.sheet'), {{ opacity: 0, y: 50, scale: .94 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'expo.out' }}, {f3(t['in'])});
tl.fromTo(q('.bar'), {{ scaleX: 0 }}, {{ scaleX: 0, duration: 0.01 }}, {f3(t['in'])});
"""
    n = len(items)
    for i, it in enumerate(items):
        js += f"""
tl.fromTo(q('#fx-i{i}'), {{ opacity: 0, x: -24 }}, {{ opacity: 1, x: 0, duration: 0.4, ease: 'expo.out' }}, {f3(it['t'])});
tl.fromTo(q('#fx-i{i} .ib'), {{ scale: 0, rotation: -40 }}, {{ scale: 1, rotation: 0, duration: 0.4, ease: 'back.out(2.4)' }}, {f3(it['t'] + 0.1)});
tl.to(q('.bar'), {{ scaleX: {(i + 1) / n:.3f}, duration: 0.4, ease: 'power3.out' }}, {f3(it['t'] + 0.1)});
"""
    js += f"tl.to(q('.sheet'), {{ opacity: 0, y: -30, filter: 'blur(8px)', duration: 0.3, ease: 'power3.in' }}, {f3(t['out'] - 0.32)});\n"
    return scene(cid, css, body, js)


def sig_teaser(cid, t):
    """V3 ending: next-floor teaser."""
    css = """
  .tz { position:absolute; left:120px; top:400px; width:660px; padding:28px 30px; border-radius:28px; }
  .tz .k { display:flex; align-items:center; gap:12px; font: 800 28px 'Inter'; letter-spacing:.16em; color:#E9C27A; }
  .tz .k .ic { width:30px; height:30px; display:block; }
  .tz .t { margin-top:10px; font: 900 64px/1 'Inter'; letter-spacing:-.035em; }
  .tz .t .serif { color:#E9C27A; font-size:68px; }
  .tz .s { margin-top:14px; font: 700 32px 'Inter'; color:rgba(255,255,255,.82); }
"""
    body = f"""<div class="tz glass"><div class="k"><span class="ic">{ICON['up']}</span>SETERUSNYA</div>
<div class="t">Tingkat atas: <span class="serif">unit sendiri</span></div>
<div class="s">3 bilik • 2 tandas • ruang tamu sendiri</div></div>"""
    js = f"""
tl.fromTo(q('.tz'), {{ opacity: 0, y: 70, clipPath: 'inset(100% 0 0 0 round 28px)' }}, {{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0 round 28px)', duration: 0.6, ease: 'expo.out' }}, {f3(t['in'])});
tl.fromTo([q('.tz .k'), q('.tz .t'), q('.tz .s')], {{ opacity: 0, y: 14 }}, {{ opacity: 1, y: 0, duration: 0.4, stagger: 0.09, ease: 'power3.out' }}, {f3(t['in'] + 0.15)});
"""
    return scene(cid, css, body, js)


SIG = {"dualkey": sig_dualkey, "price": sig_price, "floorlist": sig_floorlist, "upstairs": sig_upstairs,
       "facts": sig_facts, "teaser": sig_teaser}


# ---------------------------------------------------------------- root
def build(name, spec):
    e = EDL[name]
    D = fr(e["duration"] + spec.get("tail", 0.0))
    P = f"{OUT}/{name}"
    if os.path.exists(P):
        shutil.rmtree(P)
    os.makedirs(f"{P}/assets/sfx")
    os.makedirs(f"{P}/compositions")
    for f in ["v1p.mp4", "v2p.mp4", "slow_a.mp4", "slow_b.mp4", "v1_voice.wav", "v2_voice.wav"]:
        os.link(f"{ROOT}/assets/{f}", f"{P}/assets/{f}")
    for s in SFX:
        shutil.copy(f"{SFX_DIR}/{s}.mp3", f"{P}/assets/sfx/{s}.mp3")
    json.dump({"$schema": "https://hyperframes.heygen.com/schema/hyperframes.json",
               "paths": {"blocks": "compositions", "components": "compositions/components", "assets": "assets"},
               "media": {"autoProxy": False}, "authoringSkill": "hyperframes"}, open(f"{P}/hyperframes.json", "w"), indent=2)
    json.dump({"id": name, "name": spec["title"]}, open(f"{P}/meta.json", "w"), indent=2)

    segs = e["segments"]
    vids, auds, sfx_tags, hosts = [], [], [], []
    for i, s in enumerate(segs):
        st, du = s["start"], s["dur"]
        if i == len(segs) - 1:
            du = fr(D - st)  # last shot holds to the end (end card sits on it)
        src = f"assets/{s['vfile']}.mp4" if s["vfile"] else f"assets/{s['vsrc']}p.mp4"
        vs, vd = span(st, du)
        vids.append(f'<video id="shot{i}" class="clip shot" src="{src}" data-start="{vs}" data-duration="{vd}" '
                    f'data-media-start="{f3(s["vin"])}" data-track-index="0" muted playsinline></video>')
        if s["asrc"]:
            as_, ad = span(st, s["dur"])
            auds.append(f'<audio id="vo{i}" class="clip" src="assets/{s["asrc"]}_voice.wav" data-start="{as_}" '
                        f'data-duration="{ad}" data-media-start="{f3(s["ain"])}" data-volume="1" '
                        f'data-fade-in="0.03" data-fade-out="0.05" data-track-index="1"></audio>')
    # sfx: lanes 2/3 alternate when two overlap
    lane_end = {2: -1, 3: -1, 4: -1}
    for k, (t, nm, *vol) in enumerate(sorted(spec["sfx"], key=lambda x: x[0])):
        onset, gain = SFX[nm]
        if vol:
            gain = vol[0]
        start = t + 1 / FPS - onset
        mstart = 0.0
        if start < 0:
            mstart, start = -start, 0.0
        import subprocess
        dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"{SFX_DIR}/{nm}.mp3"]).decode()) - mstart
        dur = min(dur, D - start)
        lane = next(l for l in (2, 3, 4) if lane_end[l] <= start)
        lane_end[lane] = start + dur
        sfx_tags.append(f'<audio id="fx{k}" class="clip" src="assets/sfx/{nm}.mp3" data-start="{f3(start)}" data-duration="{f3(dur)}" '
                        f'data-media-start="{f3(mstart)}" data-volume="{gain}" data-track-index="{lane}"></audio>')

    # overlay scenes
    files = {}
    hk = spec["hook"]
    files["hook"] = (hook_scene("hook", hk, hk["end"]), 0, hk["end"], 5)
    if spec["chips"]:
        files["points"] = (chips_scene("points", spec["chips"]), 0, D, 6)
    for j, (kind, t) in enumerate(spec["sigs"]):
        cid = f"sig{j}"
        files[cid] = (SIG[kind](cid, t), 0, D, 7 + j)
    c = spec["cta"]
    files["cta"] = (cta_scene("cta", c, D - c["t"]), c["t"], fr(D - c["t"]), 9)
    for cid, (src, st, du, lane) in files.items():
        open(f"{P}/compositions/{cid}.html", "w").write(src)
        hosts.append(f'<div id="{cid}" data-composition-id="{cid}" data-composition-src="compositions/{cid}.html" '
                     f'data-start="{f3(st)}" data-duration="{f3(du)}" data-track-index="{lane}" data-track-kind="graphics" '
                     f'data-width="{W}" data-height="{H}" style="z-index:{10 + lane}"></div>')

    # camera: per-shot punch-ins (jump cuts inside one take alternate 1.00 / 1.09), zoom-through on the cut into the house
    cam_js = ""
    scale = 1.0
    for i, s in enumerate(segs):
        st = s["start"]
        if i in spec.get("zoom_cuts", []):
            cam_js += f"tl.to('#cam', {{ scale: 1.22, duration: 0.2, ease: 'power3.in' }}, {f3(max(0, st - 0.2))});\n"
            cam_js += f"tl.fromTo('#cam', {{ scale: 1.22 }}, {{ scale: 1.0, duration: 0.42, ease: 'expo.out', immediateRender: false }}, {f3(st)});\n"
            cam_js += f"tl.fromTo('#flash', {{ opacity: 0 }}, {{ opacity: 0.55, duration: 0.12, ease: 'power2.in' }}, {f3(max(0, st - 0.12))});\n"
            cam_js += f"tl.to('#flash', {{ opacity: 0, duration: 0.3, ease: 'power2.out' }}, {f3(st)});\n"
            scale = 1.0
            continue
        if i == 0:
            cam_js += f"tl.set('#cam', {{ scale: 1.0 }}, 0);\n"
            continue
        if i in spec.get("hold", []):
            continue
        prev = segs[i - 1]
        same_take = (prev["vfile"] or prev["vsrc"]) == (s["vfile"] or s["vsrc"]) and abs(prev["vin"] + prev["dur"] - s["vin"]) < 0.6
        scale = (1.09 if scale == 1.0 else 1.0) if same_take else 1.0
        cam_js += f"tl.set('#cam', {{ scale: {scale} }}, {f3(st)});\n"
    for (a, b, s0, s1) in spec.get("pushes", []):
        cam_js += f"tl.fromTo('#cam', {{ scale: {s0} }}, {{ scale: {s1}, duration: {f3(b - a)}, ease: 'none', immediateRender: false }}, {f3(a)});\n"

    idx = f"""<!doctype html>
<html lang="ms">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width={W}, height={H}" />
<title>{html.escape(spec['title'])}</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>
  * {{ margin:0; padding:0; box-sizing:border-box; }}
  html, body {{ width:{W}px; height:{H}px; overflow:hidden; background:#000; }}
  #bg {{ position:absolute; inset:0; background:#000; }}
  #cam {{ position:absolute; left:0; top:0; width:{W}px; height:{H}px; overflow:hidden; transform-origin:50% 45%; }}
  .shot {{ position:absolute; left:0; top:0; width:{W}px; height:{H}px; object-fit:cover; }}
  #grade {{ position:absolute; inset:0; pointer-events:none;
           background: radial-gradient(120% 80% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,.28) 100%); z-index:5; }}
  #lowfade {{ position:absolute; left:0; bottom:0; width:{W}px; height:760px; pointer-events:none; z-index:5;
             background: linear-gradient(0deg, rgba(0,0,0,.45) 0%, rgba(0,0,0,.18) 45%, rgba(0,0,0,0) 100%); }}
  #flash {{ position:absolute; inset:0; background:#FFF6E6; opacity:0; z-index:30; pointer-events:none; }}
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{f3(D)}" data-width="{W}" data-height="{H}">
  <div id="bg"></div>
  <div id="cam">
    {chr(10).join('    ' + v for v in vids).strip()}
  </div>
  <div id="grade" data-layout-ignore></div>
  <div id="lowfade" data-layout-ignore></div>
  {chr(10).join('  ' + a for a in auds).strip()}
  {chr(10).join('  ' + a for a in sfx_tags).strip()}
  {chr(10).join('  ' + h for h in hosts).strip()}
  <div id="flash" data-layout-ignore></div>
</div>
<script>
  const tl = gsap.timeline({{ paused: true }});
{cam_js}
  window.__timelines["main"] = tl;
</script>
</body>
</html>
"""
    open(f"{P}/index.html", "w").write(idx)
    print(name, "->", P, f"{D:.2f}s")


if __name__ == "__main__":
    from specs import SPECS
    only = sys.argv[2:] if len(sys.argv) > 2 else list(SPECS)
    for n in only:
        build(n, SPECS[n])
