"""Bundle shared/lib.js + <ep>/scenes.js + timeline + fonts (+ audio for the player) into self-contained HTML.
  python3 shared/build.py <ep>            -> out/player.html  (plays in a browser, with audio)
  python3 shared/build.py <ep> --render   -> out/render.html  (no audio, used by render.js)"""
import base64, json, os, subprocess, sys

SHARED = os.path.dirname(os.path.abspath(__file__))
args = [a for a in sys.argv[1:] if not a.startswith("--")]
HERE = os.path.abspath(args[0]) if args else os.getcwd()  # episode dir
OUT = os.path.join(HERE, "out")

def b64(path):
    return base64.b64encode(open(path, "rb").read()).decode()

def main():
    render = "--render" in sys.argv
    os.makedirs(OUT, exist_ok=True)
    tl = open(os.path.join(HERE, "timeline.json")).read()
    js = open(os.path.join(SHARED, "lib.js")).read() + "\n" + open(os.path.join(HERE, "scenes.js")).read()
    fonts = (f"@font-face{{font-family:'Fredoka';src:url(data:font/ttf;base64,{b64(os.path.join(SHARED,'fonts','Fredoka.ttf'))});font-weight:300 700}}"
             f"@font-face{{font-family:'PatrickHand';src:url(data:font/ttf;base64,{b64(os.path.join(SHARED,'fonts','PatrickHand.ttf'))})}}")
    audio_tag, controls = "", ""
    if not render:
        mp3 = os.path.join(HERE, "audio", "mix.mp3")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", os.path.join(HERE, "audio", "mix.wav"), "-b:a", "128k", mp3], check=True)
        audio_tag = f'<audio id="au" src="data:audio/mpeg;base64,{b64(mp3)}" preload="auto"></audio>'
        controls = """<div id="bar"><button id="pp">▶ Main</button><input id="sk" type="range" min="0" max="1000" value="0"><span id="tm">0.0s</span></div>"""
    player_js = "" if render else """
const au=document.getElementById('au'),pp=document.getElementById('pp'),sk=document.getElementById('sk'),tm=document.getElementById('tm');
pp.onclick=()=>{if(au.paused){au.play();pp.textContent='❚❚ Jeda'}else{au.pause();pp.textContent='▶ Main'}};
sk.oninput=()=>{au.currentTime=sk.value/1000*TOTAL;};
au.onended=()=>{pp.textContent='▶ Main'};
function loop(){const t=Math.min(au.currentTime,TOTAL-0.001);renderAt(t);tm.textContent=t.toFixed(1)+'s / '+TOTAL.toFixed(1)+'s';if(!au.paused)sk.value=t/TOTAL*1000;requestAnimationFrame(loop);}
document.fonts.ready.then(()=>{renderAt(0);loop();});
"""
    html = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><title>{json.loads(tl)["title"]}</title>
<style>{fonts}
html,body{{margin:0;background:#222;font-family:Fredoka,sans-serif}}
#wrap{{display:flex;flex-direction:column;align-items:center;gap:10px;padding:{'0' if render else '12px'}}}
svg{{display:block;{'width:1080px;height:1920px' if render else 'height:calc(100vh - 80px);max-width:100vw;aspect-ratio:9/16;background:#fff;border-radius:8px'}}}
#bar{{display:flex;gap:10px;align-items:center;color:#eee}} #bar input{{width:50vw}} button{{font:600 16px Fredoka;padding:6px 14px}}
</style></head><body><div id="wrap">
<svg id="stage" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"></svg>{controls}</div>{audio_tag}
<script>window.TIMELINE={tl};</script><script>{js}</script><script>{player_js}</script></body></html>"""
    name = "render.html" if render else "player.html"
    open(os.path.join(OUT, name), "w").write(html)
    print("wrote", os.path.join(OUT, name))

if __name__ == "__main__":
    main()
