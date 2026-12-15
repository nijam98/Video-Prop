# Edit decision list for the 5 videos.
# Source keys: A=IMG_1086 (outside/front), B=IMG_1087 (porch->interior), C=IMG_1088 (interior->porch view)
# A shot: vis=(src,in,out) visual range; vo=line key or None; sync=True means vis range == vo range.
# hold = extra seconds after the VO inside the shot; dur = fixed duration for VO-less shots.

SRC = {"A": "IMG_1086", "B": "IMG_1087", "C": "IMG_1088"}

# VO lines: key -> (src, in, out, [(src_time, caption_text), ...])
LINES = {
 # ---- hooks
 "price":   ("B", 39.75, 43.15, [(39.75, "Untuk harga ni,"), (40.55, "bulanan lebih kurang"), (41.30, "dalam RM1,100 sahaja")]),
 "bawahmv": ("A", 11.35, 13.50, [(11.35, "Harga bawah"), (13.00, "market value")]),
 "fullloan":("C", 37.40, 39.45, [(37.40, "Boleh buat full loan,"), (38.40, "tak ada masalah")]),
 "mampu":   ("B", 27.05, 29.85, [(27.05, "Nak cari rumah mampu beli,"), (28.55, "dekat dengan semua kemudahan?")]),
 "murah":   ("B", 37.12, 37.92, [(37.12, "Paling murah.")]),
 # ---- body
 "porch":   ("B", 0.00, 1.30, [(0.00, "Yang ni kawasan porch")]),
 "tamu":    ("B", 5.10, 6.55, [(5.10, "Okey, yang ni ruang tamu")]),
 "bilik1":  ("B", 10.30, 11.95, [(10.30, "Ni bilik yang pertama")]),
 "bilik2":  ("B", 12.85, 14.25, [(12.85, "Bilik yang kedua")]),
 "bilik3":  ("B", 14.50, 17.20, [(14.50, "Dan ni bilik yang ketiga")]),
 "loc1a":   ("A", 0.88, 3.04, [(0.88, "Belakang ni Ujana Peremba,")]),
 "loc1b":   ("A", 3.04, 7.26, [(3.04, "sebelah kanan, kita nak ke Market Billion,")]),
 "loc1c":   ("A", 7.80, 8.98, [(7.80, "depan ni Taman Samudera")]),
 "loc2a":   ("B", 29.80, 33.34, [(29.80, "Taman Samudera,"), (30.66, "dekat dengan Ujana Peremba belakang ni")]),
 "loc2b":   ("B", 33.34, 35.18, [(33.34, "And then Market Billion pun dekat")]),
 "tandas2": ("B", 20.20, 22.35, [(20.20, "Tandas sebelah sini satu,"), (21.35, "belah sana satu")]),
 "satu1":   ("B", 22.65, 24.10, [(22.65, "Satu tambah satu tandas")]),
 "strat":   ("B", 35.25, 37.00, [(35.25, "Kawasan yang sangat best,"), (36.40, "sangat strategik")]),
 "teres":   ("C", 0.45, 7.16, [(0.45, "Yang mana nak cari rumah teres low cost,"), (3.92, "dekat dengan Ujana Peremba belakang ni")]),
 "tiga":    ("C", 16.10, 19.30, [(16.10, "Taman Samudera,"), (17.00, "tiga bilik,"), (17.80, "satu tambah satu tandas")]),
 "berbaloi":("C", 31.05, 33.15, [(31.05, "Memang sangat-sangat"), (32.00, "berbaloi dengan harga")]),
 "kanan":   ("C", 9.25, 12.20, [(9.25, "Belah kanan, ke sana ni,"), (10.75, "Market Billion")]),
 "kemudahan":("C", 12.60, 15.75, [(12.60, "Kawasan yang sangat best,"), (13.75, "sangat strategik,"), (14.35, "dekat dengan semua kemudahan")]),
 "makan":   ("B", 17.50, 19.80, [(17.50, "Dan ni ruang makan,"), (18.75, "ruang dapur belakang")]),
 "facing":  ("C", 29.10, 30.45, [(29.10, "Ha, ni facing rumah")]),
 # ---- CTA
 "cta1":    ("B", 43.60, 45.60, [(43.60, "Berminat? Isi borang"), (44.80, "dekat bawah ni")]),
 "cta2":    ("C", 39.60, 40.85, [(39.60, "Isi sahaja borang kat bawah ni")]),
 "cta3":    ("C", 35.45, 37.30, [(35.45, "Sangat berbaloi dengan harga."), (36.45, "Berminat?")]),
 "cta4":    ("B", 45.62, 47.45, [(45.62, "Ataupun boleh klik WhatsApp")]),
}

ENDCARD = 1.7  # seconds of end card after last VO (last shot slows down to cover it)

VIDEOS = {
 1: {"title": "Bulanan RM1,100", "shots": [
     {"vis": ("A", 0.00, 3.00), "vo": "price", "lead": 0.10, "hold": 0.25, "tag": "hook"},
     {"vis": ("B", 40.00, 42.40), "vo": "loc1a", "label": "Ujana Peremba"},
     {"vis": ("C", 37.45, 39.55), "vo": "loc1b", "label": "Market Billion"},
     {"vis": ("A", 15.00, 16.05), "vo": "loc1c", "label": "Taman Samudera", "crop": 1.12},
     {"vo": "porch", "sync": True, "label": "Porch"},
     {"vo": "tamu", "sync": True, "label": "Ruang Tamu"},
     {"vo": "bilik1", "sync": True, "label": "Bilik 1"},
     {"vo": "bilik2", "sync": True, "label": "Bilik 2"},
     {"vo": "bilik3", "sync": True, "label": "Bilik 3"},
     {"vo": "cta1", "sync": True, "tail": ("B", 45.60), "tag": "cta"},
 ]},
 2: {"title": "Bawah Market Value", "shots": [
     {"vis": ("A", 8.60, 11.00), "vo": "bawahmv", "lead": 0.10, "hold": 0.30, "tag": "hook"},
     {"vis": ("C", 19.80, 23.00), "vo": "loc2a", "label": "Lokasi"},
     {"vis": ("C", 33.30, 35.15), "vo": "loc2b", "label": "Market Billion"},
     {"vo": "tandas2", "sync": True, "label": "Tandas"},
     {"vo": "satu1", "sync": True, "label": "Dapur"},
     {"vis": ("C", 13.00, 14.80), "vo": "strat", "label": "Ruang Tamu"},
     {"vo": "cta2", "sync": True, "tail": ("C", 41.20), "tag": "cta"},
 ]},
 3: {"title": "Boleh Full Loan", "shots": [
     {"vis": ("A", 5.30, 8.40), "vo": "fullloan", "lead": 0.10, "hold": 0.30, "tag": "hook"},
     {"vo": "teres", "sync": True, "label": "Ruang Tamu"},
     {"vo": "tiga", "sync": True, "label": "3 Bilik"},
     {"vis": ("C", 23.00, 25.60), "vo": "berbaloi", "label": "Porch"},
     {"vo": "cta3", "sync": True, "tail": ("C", 37.38), "tag": "cta"},
 ]},
 4: {"title": "Lokasi Strategik", "shots": [
     {"vis": ("A", 11.20, 15.00), "vo": "mampu", "lead": 0.10, "hold": 0.30, "tag": "hook", "crop": 1.22},
     {"vis": ("A", 16.10, 19.50), "vo": "kanan", "label": "Market Billion"},
     {"vis": ("B", 28.00, 31.20), "vo": "kemudahan", "label": "Dapur"},
     {"vo": "cta4", "sync": True, "tail": ("B", 47.60), "tag": "cta"},
 ]},
 5: {"title": "Paling Murah", "shots": [
     {"vis": ("A", 19.60, 22.30), "vo": "murah", "lead": 0.25, "hold": 1.40, "tag": "hook"},
     {"vo": "makan", "sync": True, "label": "Ruang Makan"},
     {"vis": ("B", 24.40, 26.80), "vo": None, "dur": 2.20, "label": "Dapur"},
     {"vis": ("C", 27.00, 29.05), "vo": None, "dur": 1.90, "label": "Porch"},
     {"vo": "facing", "sync": True, "tail": ("C", 31.00), "tag": "cta"},
 ]},
}
