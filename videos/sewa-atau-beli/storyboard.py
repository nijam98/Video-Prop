"""Bina storyboard.json + timeline.json daripada masa sebenar suara ElevenLabs.
Guna: python3 storyboard.py lines.json voice.json OUTDIR
Pentas menegak 720x1280 (dirender 1.5x = 1080x1920)."""
import json, re, sys, pathlib
lines = json.load(open(sys.argv[1])); al = json.load(open(sys.argv[2]))["alignment"]
out = pathlib.Path(sys.argv[3])
text = "\n\n".join(lines); S = al["character_start_times_seconds"]; E = al["character_end_times_seconds"]
assert "".join(al["characters"]) == text
TOTAL, LEAD, GAP = 60.0, 0.15, 0.85
G = 820  # garis lantai

segs, pos, t = [], 0, LEAD
for l in lines:
    i = text.index(l, pos); pos = i + len(l)
    a, b = S[i], E[pos - 1]
    words = [dict(w=m.group(), s=S[i + m.start()] - a + t, e=E[i + m.end() - 1] - a + t) for m in re.finditer(r"\S+", l)]
    segs.append(dict(src=a, srcEnd=b, at=t, end=t + b - a, words=words)); t += b - a + GAP
starts = [0.0] + [s["at"] - GAP / 2 for s in segs[1:]] + [TOTAL]

def W(n, word, k=0):
    """Masa mutlak perkataan ke-k yang bermula dengan `word` dalam baris n."""
    return [w["s"] for w in segs[n]["words"] if w["w"].lower().startswith(word)][k]

scenes, sfx, acc = [], [], 0.0
def scene(a, b, actors, props, fx=()):
    r = lambda x: round(max(0, x - a), 2)
    for o in actors + props:
        for f in ("appear", "disappear"):
            if f in o: o[f] = r(o[f])
        for k in o.get("keys", []): k["at"] = r(k["at"])
    scenes.append(dict(duration=round(b - a, 3), actors=actors, props=props))
    sfx.extend([n, round(x, 3)] for n, x in fx)
def T(s, y=235, size=54, **k): return dict(type="text", x=360, y=y, text=s, size=size, **k)
def ic(name, x, y=None, size=120, **k):
    d = dict(type="icon", name=name, x=x, size=size, **k)
    if y is not None: d["y"] = y
    return d
def tx(s, x, y, size=36, **k): return dict(type="text", x=x, y=y, text=s, size=size, **k)
def rm(x, y, r=36, **k): return dict(type="circle", x=x, y=y, r=r, label="RM", color="accent", **k)

# 1 Hook
a, b = starts[0], starts[1]
scene(a, b, [dict(x=360, scale=1.3, pose="shrug", expression="thinking", keys=[
        dict(at=W(0, "menyewa"), pose="point", face="left", expression="neutral"),
        dict(at=W(0, "beli"), pose="point", face="right", expression="happy"),
        dict(at=W(0, "sendiri") + .35, pose="shrug", expression="thinking")])],
    [T("SEWA atau BELI?", size=72, enter="none", color="accent"),
     ic("house", 120, size=230, color="accent2", enter="none"), ic("house", 600, size=230, enter="none"),
     tx("Sewa", 120, 620, 44, color="accent2", appear=W(0, "menyewa"), enter="pop"),
     tx("Beli", 600, 620, 44, color="accent", appear=W(0, "beli"), enter="pop"),
     ic("question", 360, 375, 120, color="ink", float=8, enter="none")],
    [("pop", W(0, "menyewa")), ("pop", W(0, "beli"))])
# 2 Komitmen 30 tahun
a, b = starts[1], starts[2]; d = W(1, "komitmen")
scene(a, b, [dict(x=165, scale=1.3, pose="wave", expression="happy", label="Gen Z", keys=[
        dict(at=d + .3, pose="surprised", expression="surprised"),
        dict(at=W(1, "fuh"), pose="sad", expression="sad", say="Beratnya!")])],
    [T("Tak nak terikat", disappear=d - .1), T("Komitmen 30 tahun", appear=d + .3, enter="pop", color="accent"),
     dict(type="box", x=480, y=-150, w=230, h=230, label="30 TAHUN", fill="accent", color="ink", appear=d, enter="none",
          keys=[dict(at=d, y=G - 115, dur=.45)]),
     dict(type="line", x=203, y=G - 8, x2=363, y2=G - 40, bend=30, dashed=True, color="muted", appear=d + .8)]
    + [rm(378 + i * 70, 520, 32, appear=W(1, "tiap") + i * .22, enter="pop") for i in range(4)],
    [("thud", d + .33)] + [("pop", W(1, "tiap") + i * .22) for i in range(4)])
# 3 Sewa, senang pindah
a, b = starts[2], starts[3]; p = W(2, "boleh")
scene(a, b, [dict(id="z", x=235, scale=1.2, pose="carry", expression="neutral", keys=[
        dict(at=p, x=390, pose="carry", walk_as="carry", expression="happy"),
        dict(at=W(2, "senang"), pose="cheer", expression="happy", say="Senang!")])],
    [T("Sewa = bebas pindah"),
     ic("house", 105, size=220, color="muted"), ic("house", 605, size=200, color="accent2", appear=p - .3),
     dict(type="arrow", x=150, y=480, x2=560, y2=480, bend=-70, dashed=True, color="accent2", appear=p, disappear=W(2, "senang") - .3),
     dict(type="box", x=0, w=84, h=62, label="Beg", held_by="z", color="ink", fill="accent2", disappear=W(2, "senang") - .02),
     dict(type="box", x=482, w=84, h=62, label="Beg", color="ink", fill="accent2", appear=W(2, "senang"), enter="none")],
    [("whoosh", p), ("ding", W(2, "senang"))])
# 4 Tak salah pun
a, b = starts[3], starts[4]; n = W(3, "tak")
scene(a, b, [dict(x=360, scale=1.4, pose="think", expression="thinking", keys=[
        dict(at=n, pose="confident", expression="happy"),
        dict(at=W(3, "kita"), pose="cheer", expression="happy")])],
    [T("Salah ke?", disappear=n - .1), T("Tak salah pun!", appear=n, enter="pop", color="accent"),
     ic("question", 570, 420, 170, color="accent2", disappear=n - .1),
     ic("check", 580, 440, 190, appear=n),
     ic("heart", 130, 480, 110, color="accent2", appear=W(3, "kita"), float=10),
     ic("heart", 120, 650, 70, color="accent2", appear=W(3, "bahagia"), float=8),
     ic("sun", 600, 660, 130, appear=W(3, "bahagia"))],
    [("ding", n), ("pop", W(3, "kita")), ("pop", W(3, "bahagia"))])
# 5a Masa berlalu, 5b dah tua
a, m, b = starts[4], W(4, "tua") - .12, starts[5]; k = W(4, "bila")
scene(a, m, [dict(x=130, scale=1.3, pose="think", expression="thinking", keys=[
        dict(at=k, x=450, dur=round(m - k - .02, 2), pose="stand", expression="neutral")])],
    [T("Tapi cuba fikir..."), ic("clock", 330, 370, 150, color="accent"),
     tx("Muda", 130, 860, 32, color="accent2")], [("whoosh", k)])
scene(m, b, [dict(x=450, scale=1.24, pose="sad", expression="sad", keys=[
        dict(at=W(4, "masih"), pose="sad", expression="sad", say="Sewa lagi?")])],
    [T("Bila dah tua nanti?", color="accent"),
     dict(type="line", x=510, y=650, x2=522, y2=G, color="accent", enter="none"),
     dict(type="path", d="M10 40 Q30 0 60 30 L60 34", x=503, y=655, size=50, color="accent", enter="none"),
     ic("house", 160, size=250, color="muted"), tx("SEWA", 160, 595, 40, color="muted"),
     tx("Muda", 130, 860, 32, color="muted", enter="none"), tx("Tua", 450, 860, 32, color="accent", enter="pop")],
    [("pop", W(4, "masih"))])
# 6a Beli masa muda, 6b tempoh & bayaran
a, m, b = starts[5], W(5, "tempoh") - .15, starts[6]
scene(a, m, [dict(id="z", x=360, scale=1.4, pose="stand", expression="happy", keys=[
        dict(at=W(5, "rumah"), pose="hold_up", expression="happy")])],
    [T("Beli masa muda", color="accent"),
     ic("house", 0, size=170, held_by="z", appear=W(5, "rumah")),
     ic("star", 120, 480, 90, appear=W(5, "ada")), ic("star", 600, 480, 90, appear=W(5, "kelebihan"))],
    [("ding", W(5, "rumah")), ("pop", W(5, "ada")), ("pop", W(5, "kelebihan"))])
q = W(5, "bayaran")
scene(m, b, [dict(x=130, scale=1.15, pose="point_up", expression="happy", keys=[
        dict(at=q, pose="point", expression="happy")])],
    [tx("Tempoh pinjaman", 60, 232, 40, align="left"),
     dict(type="box", x=335, y=300, w=550, h=64, label="Beli muda", fill="accent", color="ink", appear=W(5, "lebih")),
     dict(type="box", x=195, y=378, w=270, h=64, label="Beli lewat", fill="muted", color="ink", appear=W(5, "panjang")),
     tx("Bayaran bulanan", 470, 468, 38, appear=q),
     dict(type="bar", x=390, h=130, w=110, label="Muda", color="accent", appear=q + .3),
     dict(type="bar", x=560, h=265, w=110, label="Lewat", color="muted", appear=q + .7),
     tx("RM", 390, 655, 34, appear=q + .8), tx("RM RM", 560, 520, 34, appear=q + 1.2)],
    [("pop", W(5, "lebih")), ("pop", W(5, "panjang")), ("whoosh", q + .3), ("whoosh", q + .7)])
# 7 Gaji, kesihatan, kadar bank
a, b = starts[6], starts[7]; h = W(6, "kesihatan"); r0 = W(6, "kadar")
scene(a, b, [dict(x=125, scale=1.25, pose="confident", expression="happy", keys=[
        dict(at=W(6, "peluang"), pose="explain", expression="happy"),
        dict(at=W(6, "lebih", 1), pose="cheer", expression="happy")])],
    [T("Masa muda, peluang cerah", size=48),
     rm(300, 365, 48, appear=W(6, "gaji"), enter="pop"), tx("Gaji", 368, 365, 42, align="left", appear=W(6, "gaji")),
     ic("check", 590, 360, 80, appear=W(6, "okey")),
     ic("heart", 300, 490, 110, color="accent2", appear=h), tx("Kesihatan", 368, 490, 42, align="left", appear=h),
     ic("check", 605, 485, 80, appear=W(6, "okey", 1)),
     dict(type="circle", x=400, y=690, r=88, label="%", color="accent", fill="accent", appear=r0,
          keys=[dict(at=W(6, "lebih"), scale=.68, dur=.8)]),
     dict(type="arrow", x=545, y=600, x2=545, y2=770, color="accent2", appear=W(6, "lebih")),
     tx("Kadar bank", 420, 575, 34, appear=r0)],
    [("pop", W(6, "gaji")), ("pop", h), ("whoosh", W(6, "lebih")), ("ding", W(6, "lebih", 1))])
# 8a Enjoy, 8b bijak
a, m, b = starts[7], W(7, "jadi") - .2, starts[8]; g = W(7, "tapi")
scene(a, m, [dict(x=360, scale=1.35, pose="dance", expression="happy", keys=[
        dict(at=W(7, "terpulang"), pose="shrug", expression="neutral"),
        dict(at=g, pose="think", expression="thinking")])],
    [T("Nak enjoy dulu?", disappear=g - .1), T("Tak muda selamanya", appear=g, enter="pop", color="accent"),
     ic("sun", 600, 400, 170, disappear=g - .1), ic("star", 120, 450, 90, color="accent2", disappear=g - .1, float=8),
     ic("clock", 580, 440, 190, appear=g), ic("clock", 130, 440, 120, color="accent2", appear=W(7, "kita")),
     ic("clock", 120, 620, 80, color="muted", appear=W(7, "selamanya"))],
    [("pop", g), ("pop", W(7, "kita")), ("pop", W(7, "selamanya"))])
scene(m, b, [dict(x=250, scale=1.35, pose="think", expression="thinking", keys=[
        dict(at=W(7, "keputusan"), pose="point_up", expression="happy")])],
    [T("Buat keputusan bijak", color="accent"), ic("bulb", 420, 420, 190, appear=W(7, "keputusan")),
     ic("house", 575, size=240, appear=W(7, "bijak") - .2)], [("ding", W(7, "keputusan"))])
# 9 CTA
a, b = starts[8], TOTAL; fo = W(8, "follow")
scene(a, b, [dict(x=360, scale=1.08, pose="wave", expression="happy", keys=[
        dict(at=W(8, "like"), pose="hold_up", expression="happy"),
        dict(at=fo, pose="cheer", expression="happy")])],
    [T("QHomes Realty", size=66, color="accent"),
     ic("heart", 130, 520, 120, color="accent2", appear=W(8, "like"), label="Like"),
     dict(type="path", d="M10 15 L90 15 L90 65 L45 65 L25 88 L28 65 L10 65 Z", x=560, y=520, size=110, color="ink", label="Komen", appear=W(8, "komen")),
     dict(type="path", d="M10 80 Q20 38 58 38 L58 15 L92 50 L58 85 L58 62 Q30 60 10 80 Z", x=130, y=710, size=110, color="accent", fill="accent", label="Share", appear=W(8, "share")),
     dict(type="box", x=360, y=398, w=250, h=84, label="+ FOLLOW", fill="accent", color="ink", appear=fo,
          keys=[dict(at=fo + .5 + i * .8, scale=(1.12 if i % 2 == 0 else 1), dur=.4) for i in range(6) if fo + .5 + i * .8 < b - .5]),
     T("@ermantaib", y=310, size=46, appear=fo)],
    [("pop", W(8, "like")), ("pop", W(8, "komen")), ("pop", W(8, "share")), ("ding", fo)])

# Kapsyen: potong ikut tanda baca atau maksimum 4 perkataan / 22 aksara
caps = []
for s in segs:
    cur = []
    for w in s["words"]:
        if cur and (len(cur) >= 4 or len(" ".join(x["w"] for x in cur + [w])) > 22 or cur[-1]["w"][-1] in ".?!,"):
            caps.append(cur); cur = []
        cur.append(w)
    caps.append(cur)
caps = [dict(s=c[0]["s"], e=c[-1]["e"], words=c) for c in caps]
for x, y in zip(caps, caps[1:]): x["e"] = y["s"] if y["s"] - x["e"] < .7 else x["e"] + .3
caps[-1]["e"] += 1
sb = dict(title="Sewa atau Beli Rumah?", style="whiteboard", style_overrides=dict(
    bg="#0c2348", ink="#fdf6e3", accent="#f4c430", accent2="#6fd3ff", muted="#8199c4", stroke=6, wobble=1.6), scenes=scenes)
for n, d in (("storyboard.json", sb), ("timeline.json", dict(total=TOTAL, segs=segs, sfx=sfx, caps=caps))):
    (out / n).write_text(json.dumps(d, ensure_ascii=False, indent=1))
print("jumlah", round(sum(s["duration"] for s in scenes), 2), "suara tamat", round(segs[-1]["end"], 2), "fx", len(sfx))
