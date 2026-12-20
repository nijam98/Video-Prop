// Render out/video-<mode>.html frame by frame and mux with the audio.
//   node render.js preview   -> out/preview.mp4 (720x1280)
//   node render.js final     -> out/final.mp4   (1080x1920)
//   node render.js stills    -> out/stills/*.png (key moments, for checking)
const { chromium } = require("playwright");
const { spawn, execFileSync } = require("child_process");
const path = require("path");
const fs = require("fs");

const remixOnly = process.argv[2] === "mix";
const mode = remixOnly ? (process.argv[3] || "preview") : (process.argv[2] || "preview");
const OUT = path.join(__dirname, "out");
const FPS = 30;

(async () => {
  if (remixOnly) return mix();
  const pageMode = mode === "stills" ? "preview" : mode;
  const scale = mode === "final" ? 1 : 2 / 3;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: scale });
  await page.goto("file://" + path.join(OUT, `video-${pageMode}.html`));
  await page.evaluate(() => document.fonts.ready);
  const total = await page.evaluate(() => window.TOTAL);
  const frame = await page.$("#frame");

  if (mode === "stills") {
    const times = (process.argv[3] || "1,3,6,9,12,16,20,24,28,31,34,37,40,42").split(",").map(Number);
    fs.mkdirSync(path.join(OUT, "stills"), { recursive: true });
    for (const t of times) {
      await page.evaluate((t) => window.setTime(t), t);
      await frame.screenshot({ path: path.join(OUT, "stills", `t${String(t).padStart(4, "0")}.png`) });
    }
    await browser.close();
    return;
  }

  const silent = path.join(OUT, `${mode}-silent.mp4`);
  const ff = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-preset", mode === "final" ? "slow" : "veryfast", "-crf", mode === "final" ? "17" : "22",
    "-pix_fmt", "yuv420p", silent], { stdio: ["pipe", "inherit", "inherit"] });
  const n = Math.round(total * FPS);
  for (let i = 0; i < n; i++) {
    await page.evaluate((t) => window.setTime(t), i / FPS);
    const buf = await frame.screenshot({ type: "jpeg", quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    if (i % 150 === 0) console.log(`frame ${i}/${n}`);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on("close", r));
  await browser.close();

  mix();
})();

function mix() {
  const silent = path.join(OUT, `${mode}-silent.mp4`);
  // Mix: voice on top, music ducked under the voice, sfx.
  const out = path.join(OUT, `${mode}.mp4`);
  execFileSync("ffmpeg", ["-y", "-v", "error", "-i", silent,
    "-i", path.join(OUT, `voice-${mode}.wav`), "-i", path.join(OUT, "music.wav"), "-i", path.join(OUT, "sfx.wav"),
    "-filter_complex",
    "[1:a]asplit=2[v][vk];" +
    "[2:a]volume=0.5[m];[m][vk]sidechaincompress=threshold=0.04:ratio=6:attack=20:release=300[md];" +
    "[3:a]volume=0.45[s];" +
    "[v][md][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=44100,aformat=channel_layouts=stereo[a]",
    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out], { stdio: "inherit" });
  console.log("wrote", out);
}
