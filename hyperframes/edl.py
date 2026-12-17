"""Edit decision lists for the 5 Ayra @ Yarra Park videos.

Sources (1080x1920, 60 fps):
  A = take A (whole house, burned-in title removed by inpainting)
  B = take B (upstairs re-take + second take of hook / CTA)

Block kinds
  native: footage plays with its own narration, in sync.
  vo:     voice-over phrases (from either take) over B-roll shots.
          video shots are (src, in, max_out, playback_rate); they are filled
          in order until the block is covered.
Times are source seconds. Pauses and repeated / self-corrected lines are
already cut out by the chosen in/out points.
"""

# Reusable voice lines (src, in, out)
HOOK_A = [("A", 65.18, 71.04)]   # "Yang bekerja di Kulim, Penang nak cari teres dua tingkat yang mampu milik?"
HOOK_B = [("B", 40.12, 45.97)]
KULIM_B = ("B", 40.12, 42.75)    # "Yang bekerja di Kulim, Penang"
YARRA_A_SHORT = ("A", 73.88, 75.95)  # "Yarra Park adalah pilihan untuk anda"
NEAR_A = [("A", 72.10, 75.95)]   # "Berdekatan dengan semua kemudahan, Yarra Park adalah pilihan untuk anda"
NEAR_B = [("B", 47.04, 50.90)]
UNIT_A = ("A", 76.45, 77.70)     # "Unit pun tak banyak dah"
UNIT_B = ("B", 51.38, 52.68)
CTA_A = ("A", 78.77, 82.25)      # "Berminat? Isi saja borang biru ataupun boleh tekan link di bio"
CTA_B = ("B", 53.71, 57.12)
BUMI_A = [("A", 4.00, 7.50)]     # "6 lot bumi sahaja yang ada. Jadi semua boleh beli. Tak ada masalah"
SLIDING_A = [("A", 22.10, 25.00)]  # "Yang paling cantik ni, sliding ada dekat belakang"
UNIT_A2 = ("A", 1.58, 2.50)      # "Yang ni unit A2"

# Front-of-house opening slices (one per video, never shared)
FRONT = {1: ("A", 0.00, 1.50), 2: ("A", 1.50, 3.00), 3: ("A", 3.00, 4.55),
         4: ("A", 4.55, 6.00), 5: ("A", 6.00, 7.45)}

def front(n, rate):
    s, a, b = FRONT[n]
    return (s, a, b, rate)

VIDEOS = {
 1: dict(
  slug="v1-ruang-bawah", title="Ruang Bawah",
  hook=dict(kicker="UNTUK YANG KERJA DI", big="KULIM & PENANG", sub="Teres 2 tingkat mampu milik"),
  blocks=[
   dict(kind="vo", audio=HOOK_A, video=[front(1, 0.5), ("A", 7.45, 9.50, 0.6)], sweep=False),
   dict(kind="native", src="A", a=9.52, b=11.58, kp=("TINGKAT BAWAH", "Bilik ke-4, sangat luas")),
   dict(kind="native", src="A", a=11.92, b=13.24, kp=("TINGKAT BAWAH", "Ada stor tambahan")),
   dict(kind="native", src="A", a=13.78, b=15.50, kp=("OPEN CONCEPT", "Ruang makan")),
   dict(kind="native", src="A", a=15.80, b=17.72, kp=("TINGKAT BAWAH", "Ruang dapur")),
   dict(kind="vo", audio=NEAR_B, video=[("A", 64.00, 68.30, 0.75)], sweep=True,
        place=("BERDEKATAN SEMUA KEMUDAHAN", "Ayra @ Yarra Park")),
   dict(kind="vo", audio=[UNIT_B, CTA_B], video=[("A", 76.70, 81.40, 0.7)], cta=True),
  ]),
 2: dict(
  slug="v2-laman-belakang", title="Laman Belakang",
  hook=dict(kicker="PALING CANTIK RUMAH NI", big="SLIDING KE LAMAN", sub="Teres 2 tingkat di Ayra @ Yarra Park"),
  blocks=[
   dict(kind="vo", audio=SLIDING_A, video=[front(2, 0.48)], sweep=False),
   dict(kind="native", src="A", a=19.18, b=20.95, kp=("TINGKAT BAWAH", "Bilik air bawah"), sweep=True),
   dict(kind="vo", audio=NEAR_B, video=[("A", 22.10, 25.00, 0.73)], kp=("HIGHLIGHT", "Sliding door ke laman")),
   dict(kind="native", src="A", a=25.62, b=28.26, kp=("LAMAN BELAKANG", "Tanah lebih \u00b111 kaki")),
   dict(kind="vo", audio=[UNIT_A, CTA_A], video=[("A", 28.35, 29.95, 0.45), ("B", 38.40, 43.20, 0.75)], cta=True, sweep=True),
  ]),
 3: dict(
  slug="v3-master-bedroom", title="Tingkat Atas & Master",
  hook=dict(kicker="DEKAT SEMUA KEMUDAHAN", big="AYRA @ YARRA PARK", sub="Tangga estetik, master bedroom luas"),
  blocks=[
   dict(kind="vo", audio=NEAR_A, video=[front(3, 0.40), ("A", 13.33, 13.78, 0.38)], sweep=False),
   dict(kind="native", src="B", a=0.30, b=4.25, kp=("TANGGA", "Reka bentuk estetik"), sweep=True),
   dict(kind="native", src="B", a=5.10, b=8.15, kp=("TINGKAT ATAS", "Ruang keluarga")),
   dict(kind="native", src="B", a=9.40, b=11.16),
   dict(kind="native", src="B", a=12.18, b=13.72, kp=("MASTER BEDROOM", "Sangat luas")),
   dict(kind="native", src="B", a=14.12, b=16.10, kp=("BILIK AIR MASTER", "Fully tiled hingga siling")),
   dict(kind="native", src="B", a=16.96, b=19.28),
   dict(kind="vo", audio=[UNIT_A, CTA_B], video=[("B", 51.40, 55.20, 0.6)], cta=True, sweep=True),
  ]),
 4: dict(
  slug="v4-bilik-anak", title="Bilik Anak & Bilik Ketiga",
  hook=dict(kicker="TYPE A2 \u00b7 TERES 2 TINGKAT", big="UNIT TINGGAL SEDIKIT", sub="4 bilik, sesuai untuk anak-anak"),
  blocks=[
   dict(kind="vo", audio=[UNIT_A2, UNIT_A], video=[front(4, 0.58)], sweep=False),
   dict(kind="native", src="A", a=47.46, b=48.86, kp=("BILIK KEDUA", "Cantik & luas"), sweep=True),
   dict(kind="native", src="A", a=49.10, b=50.52),
   dict(kind="native", src="A", a=51.20, b=51.76),
   dict(kind="native", src="A", a=52.08, b=53.64, kp=("BILIK KEDUA", "Sesuai untuk anak-anak")),
   dict(kind="native", src="A", a=55.08, b=55.68, kp=("TINGKAT ATAS", "Bilik air ke-3")),
   dict(kind="native", src="A", a=58.62, b=59.78),
   dict(kind="native", src="A", a=60.80, b=61.85, kp=("TINGKAT ATAS", "Bilik ketiga")),
   dict(kind="vo", audio=NEAR_A, video=[("A", 61.94, 64.00, 0.6), ("A", 68.35, 69.00, 0.75)], sweep=True,
        place=("BERDEKATAN SEMUA KEMUDAHAN", "Ayra @ Yarra Park")),
   dict(kind="vo", audio=[CTA_B], video=[("A", 69.00, 74.50, 0.75)], cta=True),
  ]),
 5: dict(
  slug="v5-6-lot-bumi", title="6 Lot Bumi",
  hook=dict(kicker="AYRA @ YARRA PARK", big="HANYA 6 LOT BUMI", sub="Semua boleh beli, tak ada masalah"),
  blocks=[
   dict(kind="vo", audio=BUMI_A, video=[front(5, 0.39)], sweep=False),
   dict(kind="native", src="A", a=30.38, b=33.14, kp=("TINGKAT ATAS", "Ruang keluarga"), sweep=True),
   dict(kind="native", src="A", a=34.62, b=36.18),
   dict(kind="native", src="A", a=37.25, b=38.75, kp=("MASTER BEDROOM", "Sangat luas")),
   dict(kind="native", src="A", a=39.18, b=41.14, kp=("BILIK AIR MASTER", "Fully tiled hingga siling")),
   dict(kind="native", src="A", a=42.02, b=44.32),
   dict(kind="vo", audio=NEAR_B, video=[("B", 19.37, 22.40, 0.76)], sweep=True,
        place=("BERDEKATAN SEMUA KEMUDAHAN", "Ayra @ Yarra Park")),
   dict(kind="vo", audio=[UNIT_A, CTA_A], video=[("B", 22.40, 27.50, 0.75)], cta=True),
  ]),
}
