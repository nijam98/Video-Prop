// node render.js            -> rumah-pertama.mp4
// node render.js 0 5 12.5   -> gambar uji pada saat tertentu (still-*.jpg dalam $STILLS atau folder semasa)
const { chromium } = require("playwright"), fs = require("fs"), os = require("os"), path = require("path"), { execFileSync } = require("child_process");
(async () => {
  const b = await chromium.launch(), stills = process.argv.slice(2).map(Number);
  const open = async () => { const p = await b.newPage(); p.on("pageerror", e => { console.error(e); process.exit(1); });
    await p.goto("file://" + path.join(__dirname, "index.html") + "#render"); await p.evaluate(() => ready); return p; };
  const shot = async (p, t, f) => fs.writeFileSync(f, Buffer.from((await p.evaluate(t => { render(t); return cv.toDataURL("image/jpeg", .96); }, t)).split(",")[1], "base64"));
  if (stills.length) { const p = await open(); for (const t of stills) await shot(p, t, path.join(process.env.STILLS || ".", `still-${String(t).padStart(5, "0")}.jpg`)); return b.close(); }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "rumah-")), p0 = await open(), { FPS, N } = await p0.evaluate(() => ({ FPS, N: FPS * DUR }));
  let next = 0; await Promise.all(Array.from({ length: os.cpus().length }, async () => { const p = await open(); while (next < N) { const i = next++; await shot(p, i / FPS, path.join(dir, String(i).padStart(5, "0") + ".jpg")); } }));
  await b.close(); execFileSync("python3", [path.join(__dirname, "audio.py"), path.join(dir, "a.wav")], { stdio: "inherit" });
  execFileSync("ffmpeg", ["-y", "-v", "error", "-framerate", FPS, "-i", path.join(dir, "%05d.jpg"), "-i", path.join(dir, "a.wav"), "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-crf", "18", "-preset", "slow", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-shortest", path.join(__dirname, "rumah-pertama.mp4")], { stdio: "inherit" });
  fs.rmSync(dir, { recursive: true });
})();
