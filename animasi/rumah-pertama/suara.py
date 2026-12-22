"""Jana suara latar dengan ElevenLabs (perlu ELEVENLABS_API_KEY). Hasil disimpan dalam suara/, jadi kredit hanya diguna bila skrip ini dijalankan.
python3 suara.py --semak   -> kira huruf sahaja, tiada kredit digunakan"""
import base64, json, os, sys, urllib.request, urllib.error
SUARA = "EXAVITQu4vr4xnSDxMaL"   # Sarah (suara standard, boleh guna akaun percuma)
# Suara Melayu, perlu pelan berbayar: "4tIOhnhjaEJdOZjaiV4G"  Zain - Smooth Malay Commercial Ads
MODEL = "eleven_flash_v2_5"      # separuh kredit; tukar ke eleven_v3 untuk lebih ekspresif
AYAT = [  # (saat mula dalam video, ayat)
    (0.25, "Penat sewa?"),
    (4.7, "Jom beli rumah pertama!"),
    (8.3, "Kira bajet."),
    (14.3, "Kumpul deposit."),
    (20.3, "Siapkan dokumen."),
    (26.5, "Duti setem?"),
    (29.4, "Boleh dikecualikan."),
    (34.4, "Tandatangan, ambil kunci."),
    (40.3, "Selamat datang ke rumah sendiri!"),
]
teks = " ".join(a for _, a in AYAT); print(len(teks), "huruf")
if "--semak" in sys.argv: sys.exit()
req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{SUARA}/with-timestamps?output_format=mp3_44100_128",
    json.dumps({"text": teks, "model_id": MODEL, "language_code": "ms", "voice_settings": {"stability": .45, "similarity_boost": .8, "style": .2, "speed": .95}}).encode(),
    {"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"})
try: r = urllib.request.urlopen(req, timeout=90)
except urllib.error.HTTPError as e: sys.exit(f"{e.code}: {e.read().decode()}")
print("kredit:", r.headers.get("character-cost")); d = json.load(r); al = d["alignment"]
di = os.path.join(os.path.dirname(os.path.abspath(__file__)), "suara")
open(f"{di}/penuh.mp3", "wb").write(base64.b64decode(d["audio_base64"]))
out, i = [], 0
for t, a in AYAT:
    out.append({"mula": t, "ayat": a, "dari": al["character_start_times_seconds"][i], "hingga": al["character_end_times_seconds"][i + len(a) - 1]}); i += len(a) + 1
json.dump(out, open(f"{di}/masa.json", "w"), indent=1, ensure_ascii=False)
for o in out: print(o)
