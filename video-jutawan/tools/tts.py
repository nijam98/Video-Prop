import json, os, sys, urllib.request
voice = "TX3LPaxmHKxFdv7VOQHJ"
lines = json.load(open(sys.argv[1]))
for i, text in enumerate(lines, 1):
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_128",
        data=json.dumps({"text": text, "model_id": "eleven_multilingual_v2",
                         "voice_settings": {"stability": 0.35, "similarity_boost": 0.8, "style": 0.6, "use_speaker_boost": True}}).encode(),
        headers={"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"})
    open(f"audio/s{i}.mp3", "wb").write(urllib.request.urlopen(req).read())
    print("ok", i)
