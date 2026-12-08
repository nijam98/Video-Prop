# Generate one voice clip per scene with ElevenLabs, plus character timings.
# Usage: python3 tools/tts.py narration.json   (needs ELEVENLABS_API_KEY)
import base64, json, os, sys, urllib.request
voice = "TX3LPaxmHKxFdv7VOQHJ"  # Liam (premade; library voices need a paid plan)
lines = json.load(open(sys.argv[1]))
os.makedirs("audio", exist_ok=True)
for i, text in enumerate(lines, 1):
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{voice}/with-timestamps?output_format=mp3_44100_128",
        data=json.dumps({"text": text, "model_id": "eleven_multilingual_v2",
                         "voice_settings": {"stability": 0.3, "similarity_boost": 0.8, "style": 0.75, "use_speaker_boost": True}}).encode(),
        headers={"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"})
    d = json.load(urllib.request.urlopen(req))
    open(f"audio/s{i}.mp3", "wb").write(base64.b64decode(d["audio_base64"]))
    json.dump(d["alignment"], open(f"audio/s{i}.json", "w"))
    print("ok", i)
