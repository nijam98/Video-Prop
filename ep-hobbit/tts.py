# Generate Malay VO per scene with word timings (edge-tts WordBoundary).
import asyncio, json, os, subprocess, edge_tts
VOICE = 'ms-MY-OsmanNeural'
RATE, PITCH = '+20%', '+6Hz'  # faster, brighter delivery
# punchier, less flat: trim tail silence, compress, add presence, normalise loudness
POST = ('areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,'
        'acompressor=threshold=-20dB:ratio=3.5:attack=4:release=60:makeup=2,'
        'equalizer=f=180:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1.2:g=4,loudnorm=I=-14:TP=-1.5:LRA=7')
SCRIPT = [
  # (spoken text, caption text with *highlight* words)
  ("Gaji lapan ribu ringgit! Mohon rumah... REJECT!", "Gaji *RM8,000!* Mohon rumah... *REJECT!*"),
  ("Tapi jiran kau, gaji tiga ribu lima ratus je... LULUS rumah tiga ratus ribu!", "Tapi jiran kau, gaji *RM3,500* je... *LULUS* rumah *RM300K!*"),
  ("Kau pun nak rumah bukit sendiri kan? Dah penat bayar sewa rumah orang!", "Kau pun nak *rumah bukit* sendiri kan? Dah penat bayar *sewa* rumah orang!"),
  ("Tapi hati-hati! Dalam perjalanan ada tiga perangkap! Satu, hutang kereta dan kad kredit, buat D S R kau tinggi!", "Tapi *hati-hati!* Dalam perjalanan ada *tiga perangkap!* Satu, *hutang kereta* dan *kad kredit,* buat *DSR* kau tinggi!"),
  ("Dua, bayaran tertunggak, rosakkan rekod kredit!", "Dua, bayaran *tertunggak,* rosakkan *rekod kredit!*"),
  ("Tiga, bayar booking dulu, loan reject, duit hangus!", "Tiga, bayar *booking* dulu, loan *reject,* duit *hangus!*"),
  ("Jadi buat terbalik! Semak kelayakan dulu, baru cari rumah!", "Jadi buat *terbalik!* *Semak kelayakan* dulu, baru *cari rumah!*"),
  ("Komen RUMAH sekarang, aku semak kelayakan kau, free!", "Komen *RUMAH* sekarang, aku semak *kelayakan* kau, *free!*"),
]
async def one(i, text):
    c = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH, boundary='WordBoundary', proxy=os.environ.get('HTTPS_PROXY'))
    audio = bytearray(); words = []
    async for ch in c.stream():
        if ch['type'] == 'audio': audio += ch['data']
        elif ch['type'] == 'WordBoundary':
            words.append({'t': ch['offset'] / 1e7, 'd': ch['duration'] / 1e7, 'w': ch['text']})
    open(f'vo/raw{i+1}.mp3', 'wb').write(audio)
    return words
async def main():
    out = []
    for i, (spoken, cap) in enumerate(SCRIPT):
        words = await one(i, spoken)
        subprocess.run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-i', f'vo/raw{i+1}.mp3', '-af', POST, '-ar', '44100', '-ac', '1', '-b:a', '192k', f'vo/proc{i+1}.mp3'], check=True)
        dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'vo/proc{i+1}.mp3']))
        out.append({'spoken': spoken, 'caption': cap, 'words': words, 'audio': dur})
        print(i + 1, f'{dur:.2f}s', len(words), 'words')
    json.dump(out, open('vo/timing.json', 'w'), indent=1, ensure_ascii=False)
asyncio.run(main())
