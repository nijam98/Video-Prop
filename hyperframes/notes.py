"""Regenerate the edit-plan part of TRANSKRIP-DAN-PELAN-EDIT.md from edl.py."""
import sys, re
sys.path.insert(0, '.')
from build import plan
from edl import VIDEOS
doc = sys.argv[1]
s = open(doc).read()
head = s[:s.index("## Pelan suntingan")]
head = re.sub(r"Tempat yang disebut:.*?\n", "Tempat yang disebut: **Kulim, Penang, Yarra Park**. Setiap video ada hook berbeza (lihat jadual di bawah); hanya V1 guna hook Kulim, Penang.\n", head, flags=re.S)
L = ["## Pelan suntingan setiap video\n",
     "Setiap video bermula dengan bahagian depan rumah (ruang tamu dari pintu depan, A 0:00 hingga 0:07), dipotong kepada 5 keping berbeza, slow-motion (sumber 60 fps). Tiada satu frame pun digunakan dalam dua video (disemak oleh skrip). Jeda kekok, perkataan pengisi dan ayat berulang telah dibuang.\n",
     "| Video | Hook suara (saat pertama) | Hook di skrin |\n|---|---|---|"]
HOOKS = {1: "Yang bekerja di Kulim, Penang, nak cari teres dua tingkat yang mampu milik?",
         2: "Yang paling cantik ni, sliding ada dekat belakang.",
         3: "Berdekatan dengan semua kemudahan, Yarra Park adalah pilihan untuk anda.",
         4: "Yang ni unit A2. Unit pun tak banyak dah.",
         5: "6 lot bumi sahaja yang ada. Jadi semua boleh beli. Tak ada masalah."}
for n, v in VIDEOS.items():
    L.append(f"| V{n} {v['title']} | \"{HOOKS[n]}\" | {v['hook']['kicker']} / **{v['hook']['big']}** / {v['hook']['sub']} |")
L.append("")
for n, v in VIDEOS.items():
    shots, auds, blocks, total = plan(v)
    L.append(f"### V{n}: {v['title']} ({total:.1f} s)\n")
    L.append("| Masa | Visual (sumber) | Audio | Overlay |\n|---|---|---|---|")
    for b in blocks:
        vis = [x for x in shots if b['start'] - 1e-6 <= x['at'] < b['end'] - 1e-6]
        vs = ", ".join(f"{x['src']} {x['ms']:.1f}s" + (f" @{x['rate']}x" if x['rate'] < 1 else "") for x in vis)
        au = (f"suara asal {b['src']} {b['a']:.1f}-{b['b']:.1f}s" if b['kind'] == 'native'
              else "VO: " + " + ".join(f"{a} {i:.1f}-{e:.1f}s" for a, i, e in b['audio']))
        ov = []
        if b is blocks[0]: ov.append("Kad hook")
        if b.get('kp'): ov.append(" · ".join(b['kp']))
        if b.get('place'): ov.append("Lokasi: Kulim ↔ Penang")
        if b.get('cta'): ov.append("CTA borang biru / link di bio")
        if b.get('sweep'): ov.append("light sweep + whoosh")
        L.append(f"| {b['start']:.1f}s | {vs} | {au} | {'; '.join(ov)} |")
    L.append("")
tail = s[s.index("## Reka bentuk"):]
tail = re.sub(r"- \*\*Warna\*\*:.*?\n", "- **Warna**: klip asal ialah iPhone HDR (HLG). Ditukar ke SDR dengan grading neutral (tone-map hable, white balance disejukkan sedikit, kecerahan sederhana) supaya dinding putih kekal putih dan tidak terlalu terang.\n", tail)
open(doc, "w").write(head + "\n".join(L) + "\n" + tail)
print("ok")
