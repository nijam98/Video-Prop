"""Edit decision data for the Taman Pinang Ceria (Bukit Pinang, Kedah) walkthrough (source: IMG walkthrough, 105 s).

Times are in SOURCE seconds. Word timings come from Whisper medium (checked against the
speech-energy envelope); spelling comes from Whisper large-v3 plus manual correction.
"""

ESTATE = "Taman Pinang Ceria"  # confirmed by the client
AREA = "Bukit Pinang, Kedah"
CCC_LABEL = "Q1 2027"          # speaker: "Anggaran CCC kuartal pertama tahun depan" (filmed Oct/Nov 2026)

# id: (src_in, src_out, [caption groups (src_start, src_end, text with *gold* words)])
SEGMENTS = {
    "B": (0.00, 2.55, [
        (0.05, 1.08, "Progres terkini"),
        (1.22, 2.50, "*Taman Pinang Ceria*"),
    ]),
    "A": (2.74, 8.15, [
        (2.80, 4.12, "Depan *jalan utama*"),
        (4.36, 5.68, "Nak pergi *Kepala Batas*"),
        (5.90, 7.32, "ke *Hospital Sultanah Bahiyah*"),
        (7.32, 8.10, "pun dekat"),
    ]),
    "C": (8.36, 10.42, [
        (8.44, 10.38, "Teres, *3 bilik 2 tandas*"),
    ]),
    "D": (10.48, 13.38, [
        (10.56, 11.58, "Progres sekarang"),
        (11.58, 13.36, "lebih kurang *70%*"),
    ]),
    "G": (13.90, 17.40, [
        (13.96, 15.42, "Anggaran *CCC*"),
        (15.42, 17.36, "*suku pertama* tahun depan"),
    ]),
    "E": (19.56, 23.04, [
        (19.60, 20.74, "Nampak siap"),
        (20.74, 22.98, "ada *autogate*, pagar yang solid"),
    ]),
    "F": (24.04, 26.32, [
        (24.10, 26.28, "Ini *ruang parking*"),
    ]),
    "I": (34.30, 37.92, [
        (34.38, 36.18, "Master bedroom *sangat luas*"),
        (36.40, 37.88, "Tinggi je dekat atas"),
    ]),
    "J1": (39.66, 42.34, [
        (39.72, 42.30, "Toilet yang *tinggi*"),
    ]),
    "J2": (42.92, 44.74, [
        (42.98, 44.68, "*Fully tiled* sampai atas"),
    ]),
    "K": (55.90, 60.10, [
        (55.96, 57.14, "Bilik kedua"),
        (57.14, 58.60, "*sangat luas*, sangat tinggi"),
        (58.70, 60.04, "Ada *ruang pencahayaan*"),
    ]),
    "M": (68.48, 70.70, [
        (68.54, 70.66, "*Bilik ketiga*"),
    ]),
    "Q": (81.36, 86.14, [
        (81.42, 83.14, "Ada unit menghadap *taman permainan*"),
        (83.14, 86.10, "Unit ini menghadap *jalan utama*"),
    ]),
    "R1": (86.94, 89.04, [
        (87.00, 89.00, "Yang mencari teres"),
    ]),
    "R2": (89.92, 93.90, [
        (89.96, 91.48, "yang dah *nak siap*"),
        (91.56, 93.84, "Dekat dengan *segala kemudahan*"),
    ]),
    "R3": (94.04, 97.00, [
        (94.10, 96.96, "*Taman Pinang Ceria*"),
    ]),
    "S": (97.36, 99.08, [
        (97.42, 99.04, "Loan *LPPSA*, loan *bank* boleh"),
    ]),
    "T": (99.08, 102.30, [
        (99.14, 100.52, "Yang berniaga perlukan *SSM*"),
        (100.52, 102.28, "& statement bank *6 bulan* sahaja"),
    ]),
    "U": (102.30, 104.20, [
        (102.52, 104.18, "Anda *layak memohon*"),
    ]),
    # silent tail (speech "bye bye" muted) under the end card
    "TAIL": (104.20, 105.20, []),
}
