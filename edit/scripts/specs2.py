# 45-second overlay / sound specs. Times: numbers, '@beat+x', '@beat$-x' (beat end) or '@v_line+x' (voice line start).

def ticks(names, nm="click-soft", gain=0.5, off=0.25):
    return [(f"@{n}+{off}", nm, gain) for n in names]


SPECS = {
 "v1_rare": dict(
  title="Dual Key Paling Rare — Langkawi",
  hook=dict(kicker="Langkawi • Teres 2 tingkat", lines=["RUMAH|NI", "PALING|*rare*"], end="@front$",
            sub="Tak pernah ada lagi", sub_at="@v_takpernah", sub_icon="spark"),
  sigs=[("dualkey", {"in": "@dualkey", "doors": "@dualkey+0.45", "bawah": "@v_pintu_ba+0.7",
                     "atas": "@v_pintu_ba+1.35", "out": "@dualkey$"}),
        ("invest", {"in": "@v_sesuai_invest-0.15", "word": "@v_sesuai_invest+1.75", "pills_t": "@v_sesuai_invest+0.9"})],
  chips=[dict(t="@close+0.1", out="@v_sesuai_invest", icon="key", text="Konsep <b>dual key</b>, sangat rare", y=1110, tone="teal")],
  cta=dict(t="@v_sesuai_invest+0.7", eyebrow="Berminat?", big="Dual key <span class='serif'>Langkawi</span>", btn="LINK DI BIO"),
  zoom_cuts=["rtamu_b", "rtamu_a"],
  label_style="pill", label_sfx=("click-soft", 0.5, 0.12),
  sfx=[(0.0, "impact-bass-1"), ("@v_takpernah", "sparkle"), ("@dualkey", "whoosh-short"), ("@dualkey+0.45", "pop"),
       ("@v_pintu_ba+0.7", "click-soft"), ("@v_pintu_ba+1.35", "click-soft"), ("@rtamu_b-0.2", "whoosh"),
       ("@rtamu_a-0.2", "whoosh"), ("@close+0.1", "pop", 0.4), ("@v_sesuai_invest-0.15", "whoosh-short"), ("@v_sesuai_invest", "sparkle"), ("@v_sesuai_invest+1.75", "chime", 0.35), ("@v_sesuai_invest+0.85", "whoosh-cinematic", 0.22)],
 ),
 "v2_500k": dict(
  title="Bawah RM500K? Dual Key Langkawi",
  hook=dict(kicker="Langkawi • Investment", lines=["RUMAH|*Langkawi*"], end="@hook+2.75"),
  sigs=[("price", dict(price=0.0, free="@hook+2.05", price_out="@hook$", sewa="@sewa", atas="@sewa+1.0",
                       bawah="@sewa+1.35", sewa_out="@sewa$")),
        ("invest", {"in": "@v_cantik_invest+1.35", "word": "@v_cantik_invest+3.3", "out": "@balkoni$"})],
  chips=[
   dict(t="@v_taman+0.1", out="@hook$", icon="pin", text="<b>Tmn. Ulu Melaka Indah</b> • Langkawi", y=1110, tone="sm"),
  ],
  cta=dict(t="@cta+0.15", eyebrow="Berminat?", big="Tekan link <span class='serif'>di bawah</span>", btn="ATAU LINK DI BIO"),
  zoom_cuts=["rtamu_b", "rtamu_a"], pushes=[(0.0, "@hook$-0.2", 1.0, 1.08)],
  label_style="counter", label_sfx=("click-soft", 0.45, 0.12),
  sfx=[(0.0, "impact-bass-1"), (0.15, "ping", 0.4), ("@hook+2.05", "pop"), ("@v_taman+0.1", "pop", 0.4),
       ("@rtamu_b-0.2", "whoosh"), ("@sewa", "whoosh"), ("@sewa+1.0", "click-soft"), ("@sewa+1.35", "click-soft"),
       ("@rtamu_a-0.2", "whoosh"), ("@v_cantik_invest+1.35", "whoosh-short"), ("@v_cantik_invest+1.5", "sparkle"), ("@v_cantik_invest+3.3", "chime", 0.35), ("@cta+0.3", "whoosh-cinematic")],
 ),
 "v3_bawah": dict(
  title="Full Tour Teres Dual Key — Langkawi",
  hook=dict(kicker="Teres 2 tingkat • Langkawi", lines=["5 BILIK", "3|*tandas*"], end="@hook$"),
  sigs=[
   ("floorlist", {"in": "@rtamu_b", "out": "@naik+0.2", "rows": [
      dict(name="Ruang tamu", t="@rtamu_b+0.15"), dict(name="Ruang makan", t="@rmakan+0.1"),
      dict(name="Bilik 1", t="@bilik1+0.1"), dict(name="Bilik 2", t="@bilik2+0.1"),
      dict(name="Tandas", t="@tandas_b+0.1", note="FULLY TILED", note_t="@v_fullytile"),
      dict(name="Dapur & laundry", t="@dapur+0.1")]}),
   ("floorlist", {"in": "@atas+0.2", "out": "@cta+0.3", "letter": "1", "title": "TINGKAT ATAS", "sub": "3 BILIK • 2 TANDAS",
      "rows": [
      dict(name="Master bedroom", t="@master+0.1"), dict(name="Tandas", t="@tandas1+0.1", note="SENDIRI", note_t="@tandas1+0.9"),
      dict(name="Ruang tamu", t="@rtamu_a+0.1"), dict(name="Bilik 2", t="@bilik2a+0.1"),
      dict(name="Bilik 3", t="@bilik3+0.1"), dict(name="Balkoni", t="@balkoni+0.1", note="END LOT", note_t="@balkoni+1.0")]}),
   ("invest", {"in": "@cta+0.05", "word": "@v_sesuai_invest+1.75"}),
  ],
  chips=[dict(t="@naik+0.3", out="@naik$", icon="door", text="Pintu <b>connecting</b> ke atas", y=1110)],
  cta=dict(t="@v_bye", eyebrow="Jumpa lagi!", big="Teres <span class='serif'>dual key</span>", btn="LINK DI BIO"),
  zoom_cuts=["rtamu_b", "atas"],
  sfx=[(0.0, "impact-bass-1"), ("@rtamu_b-0.2", "whoosh"), ("@v_fullytile", "pop", 0.4), ("@naik+0.3", "pop", 0.4),
       ("@atas-0.2", "whoosh"), ("@cta+0.05", "whoosh-short"), ("@cta+0.2", "sparkle"), ("@v_sesuai_invest+1.75", "chime", 0.35), ("@v_bye+0.15", "whoosh-cinematic", 0.22)]
      + ticks(["rtamu_b", "rmakan", "bilik1", "bilik2", "tandas_b", "dapur",
               "master", "tandas1", "rtamu_a", "bilik2a", "bilik3", "balkoni"]),
 ),
 "v4_atas": dict(
  title="Rumah Atas Ada Ruang Tamu Sendiri",
  hook=dict(kicker="Dual key • Tingkat atas", lines=["ATAS|PUN|ADA", "RUANG|TAMU", "*sendiri*"], end="@hook$"),
  sigs=[("upstairs", {"in": "@naik+0.1", "n1": "@atas+2.1", "n2": "@atas+2.9", "stats_out": "@atas$",
                      "vf": "@master+0.1", "vf_out": "@master$", "out": "@bilik3$"}),
        ("invest", {"in": "@v_sesuai_invest-0.15", "word": "@v_sesuai_invest+1.75", "pills_t": "@v_sesuai_invest+0.9"})],
  chips=[dict(t="@pintu+0.2", out="@pintu$", icon="door", text="Pintu <b>sendiri</b> untuk unit atas", y=1110),
         dict(t="@close+0.1", out="@v_sesuai_invest", icon="home", text="Rumah 2 tingkat, <b>dual key</b>", y=1110, tone="teal")],
  cta=dict(t="@v_sesuai_invest+0.7", eyebrow="Berminat?", big="Unit atas <span class='serif'>+ bawah</span>", btn="LINK DI BIO"),
  zoom_cuts=["atas", "rtamu_b"], pushes=[(0.0, "@hook$", 1.0, 1.06)],
  label_style="serif", label_sfx=("whoosh-short", 0.2, 0.08),
  sfx=[(0.0, "impact-bass-1"), ("@pintu+0.2", "pop", 0.4), ("@naik+0.4", "click-soft"), ("@atas-0.2", "whoosh"),
       ("@atas+1.9", "pop", 0.45), ("@atas+2.7", "pop", 0.45), ("@master+0.1", "click-soft"),
       ("@rtamu_b-0.2", "whoosh"), ("@close+0.1", "pop", 0.4), ("@v_sesuai_invest-0.15", "whoosh-short"), ("@v_sesuai_invest", "sparkle"), ("@v_sesuai_invest+1.75", "chime", 0.35), ("@v_sesuai_invest+0.85", "whoosh-cinematic", 0.22)],
 ),
 "v5_fakta": dict(
  title="Fakta Pantas — Teres & Semi-D Langkawi",
  hook=dict(kicker="Langkawi • Siap + CCC", lines=["NAK CARI", "*mana?*"], end="@hook$-0.1"),
  sigs=[("facts", {"in": "@hook+0.95", "out": "@fakta$", "items": [
          dict(text="Teres 2 tingkat", em="AVAILABLE", t="@v_avail"), dict(text="Semi-D 2 tingkat", em="AVAILABLE", t="@v_avail+1.7"),
          dict(text="CCC dah dapat", t="@v_ccc"), dict(text="Freehold", t="@v_free_bumi"), dict(text="Bumi Lot", t="@v_free_bumi+0.55")]}),
        ("invest", {"in": "@cta+0.05", "word": "@v_invest+1.1", "pills": ["Freehold", "Bumi Lot", "CCC siap"]})],
  chips=[],
  cta=dict(t="@v_bye", eyebrow="Jumpa lagi!", big="Langkawi <span class='serif'>freehold</span>", btn="LINK DI BIO"),
  zoom_cuts=["rtamu_b", "atas"],
  label_style="index", label_sfx=("pop", 0.3, 0.12),
  sfx=[(0.0, "impact-bass-1"), ("@hook+0.95", "whoosh-short"), ("@v_avail+0.1", "pop", 0.4), ("@v_avail+1.8", "pop", 0.4),
       ("@v_ccc+0.1", "click-soft"), ("@v_free_bumi+0.1", "click-soft"), ("@v_free_bumi+0.65", "click-soft"),
       ("@rtamu_b-0.2", "whoosh"), ("@atas-0.2", "whoosh"), ("@cta+0.05", "whoosh-short"), ("@cta+0.2", "sparkle"), ("@v_invest+1.1", "chime", 0.35), ("@v_bye+0.15", "whoosh-cinematic", 0.22)],
 ),
}
