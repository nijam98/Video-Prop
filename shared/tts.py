"""Generate one mp3 per script line with ElevenLabs. Cached by text+voice hash,
so editing one line only re-spends credits on that line.
Needs ELEVENLABS_API_KEY in the environment."""
import hashlib, json, os, sys, urllib.request

HERE = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.getcwd()  # episode dir
OUT = os.path.join(HERE, "audio", "lines")
MODEL = "eleven_multilingual_v2"

def main():
    key = os.environ.get("ELEVENLABS_API_KEY")
    if not key:
        sys.exit("ELEVENLABS_API_KEY not set")
    script = json.load(open(os.path.join(HERE, "script.json")))
    os.makedirs(OUT, exist_ok=True)
    manifest_path = os.path.join(OUT, "manifest.json")
    manifest = json.load(open(manifest_path)) if os.path.exists(manifest_path) else {}
    spent = 0
    for ln in script["lines"]:
        v = script["voices"][ln["who"]]
        h = hashlib.sha1(json.dumps([ln["text"], v, MODEL]).encode()).hexdigest()[:12]  # v includes optional "model"
        path = os.path.join(OUT, ln["id"] + ".mp3")
        if manifest.get(ln["id"]) == h and os.path.exists(path):
            continue
        model = v.get("model", MODEL)
        vs = {"stability": v["stability"], "similarity_boost": 0.8, "style": v["style"], "use_speaker_boost": True, "speed": v["speed"]}
        if model == "eleven_v3":  # v3 takes only stability 0 / 0.5 / 1
            vs = {"stability": v["stability"], "similarity_boost": 0.8}
        body = {"text": ln["text"], "model_id": model, "voice_settings": vs}
        if "lang" in v:
            body["language_code"] = v["lang"]
        req = urllib.request.Request(
            f"https://api.elevenlabs.io/v1/text-to-speech/{v['id']}?output_format=mp3_44100_128",
            data=json.dumps(body).encode(),
            headers={"xi-api-key": key, "Content-Type": "application/json"})
        with urllib.request.urlopen(req) as r:
            open(path, "wb").write(r.read())
        manifest[ln["id"]] = h
        spent += len(ln["text"])
        print("generated", ln["id"], ln["who"], len(ln["text"]), "chars")
    json.dump(manifest, open(manifest_path, "w"), indent=1)
    print("characters spent this run:", spent)

if __name__ == "__main__":
    main()
