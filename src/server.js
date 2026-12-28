// AI Video Generator: a small web server with no dependencies.
// It sends prompts to Replicate, polls the result and saves each finished video locally,
// because Replicate's output links expire after about an hour.
// With APP_PIN set, only someone who knows the PIN can use it (one phone, one owner).

const http = require('node:http');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { getModel, publicModels } = require('./models');
const replicate = require('./replicate');
const { HttpError, SocialError } = require('./errors');
const { createSocial, publicUrl } = require('./social');
const { LANGS, DEFAULT_LANG, t } = require('../public/i18n');

const ROOT = path.join(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');

loadDotEnv(path.join(ROOT, '.env'));

const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(ROOT, 'data'));
const VIDEO_DIR = path.join(DATA_DIR, 'videos');
const HISTORY_FILE = path.join(DATA_DIR, 'history.json');
const SECRET_FILE = path.join(DATA_DIR, 'secret.key');
const MAX_BODY = 20 * 1024 * 1024; // room for a ~15 MB image as base64
const MAX_PROMPT = 4000;
const MAX_PROMPTS = 6; // different prompts in one go
const MAX_COUNT = 4; // variations of each prompt
const MAX_TOTAL = 12; // videos in one go
const TERMINAL = new Set(['succeeded', 'failed', 'canceled']);
const TRANSLATE_MODEL = process.env.TRANSLATE_MODEL || 'anthropic/claude-4.5-haiku';
const SESSION_DAYS = 90;
const MAX_PIN_ATTEMPTS = 5;
const LOCK_MINUTES = 15;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
};

const TRANSLATE_SYSTEM = `You translate a person's idea for a short AI-generated video into one clear English prompt for a text-to-video model.
The idea may be written in standard Malay, a Malay dialect (northern: Kedah, Penang, Perlis; southern: Johor, Melaka; east coast: Kelantan, Terengganu), English, or a mix.
Keep every subject, action, place, mood and style the person asked for. Keep Malaysian places, food and culture specific. Do not invent a different story.
You may add brief visual wording (camera movement, lighting) only where the idea is vague.
If the idea is already a good English prompt, return it unchanged.
Reply with the prompt only: no quotes, no labels, no explanations.`;

// ---------- small helpers ----------

function loadDotEnv(file) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!m || line.trim().startsWith('#')) continue;
    const value = m[2].replace(/^(['"])(.*)\1$/, '$2');
    if (process.env[m[1]] === undefined) process.env[m[1]] = value;
  }
}

function sendJson(res, status, body, headers = {}) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers });
  res.end(JSON.stringify(body));
}

function langOf(req) {
  const lang = String(req.headers['x-lang'] || '');
  return LANGS[lang] ? lang : DEFAULT_LANG;
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) {
        reject(new HttpError(413, 'e_tooLarge'));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => {
      try {
        resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {});
      } catch {
        reject(new HttpError(400, 'e_badJson'));
      }
    });
    req.on('error', reject);
  });
}

const serverToken = () => (process.env.REPLICATE_API_TOKEN || '').trim();

// The token from the phone's settings wins; otherwise the server's .env token is used.
function tokenFor(req) {
  const fromHeader = (req.headers['x-replicate-token'] || '').trim();
  const token = fromHeader || serverToken();
  if (!token) throw new HttpError(401, 'e_noToken');
  return token;
}

// ---------- PIN lock ----------

const PIN = () => (process.env.APP_PIN || '').trim();
let sessionKey = null;
const attempts = new Map(); // ip -> { count, lockedUntil }

// A random key kept in DATA_DIR. It signs PIN sessions and the video links given to platforms.
function loadSecret() {
  let secret;
  try {
    secret = fs.readFileSync(SECRET_FILE, 'utf8').trim();
  } catch {
    secret = crypto.randomBytes(32).toString('hex');
    fs.writeFileSync(SECRET_FILE, secret, { mode: 0o600 });
  }
  return secret;
}

function initAuth(secret) {
  if (!PIN()) return;
  // Changing the PIN signs everyone out, because the key depends on it.
  sessionKey = crypto.createHmac('sha256', secret).update('session:' + PIN()).digest();
}

const sign = (value) => crypto.createHmac('sha256', sessionKey).update(value).digest('hex');

function safeEqual(a, b) {
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function cookies(req) {
  const out = {};
  for (const part of (req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

function isAuthed(req) {
  if (!PIN()) return true;
  const [exp, sig] = String(cookies(req).vp_session || '').split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, sign(exp));
}

function sessionCookie(req, value, maxAgeSeconds) {
  const secure = req.headers['x-forwarded-proto'] === 'https' || req.socket.encrypted ? '; Secure' : '';
  return `vp_session=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAgeSeconds}${secure}`;
}

function clientIp(req) {
  return req.socket.remoteAddress || 'unknown';
}

async function login(req, res) {
  const ip = clientIp(req);
  const entry = attempts.get(ip) || { count: 0, lockedUntil: 0 };
  if (entry.lockedUntil > Date.now()) {
    throw new HttpError(429, 'e_tooMany', { n: Math.ceil((entry.lockedUntil - Date.now()) / 60000) });
  }
  const { pin } = await readJson(req);
  if (!PIN() || !safeEqual(String(pin || '').trim(), PIN())) {
    entry.count += 1;
    if (entry.count >= MAX_PIN_ATTEMPTS) {
      entry.count = 0;
      entry.lockedUntil = Date.now() + LOCK_MINUTES * 60000;
    }
    attempts.set(ip, entry);
    throw new HttpError(401, 'e_wrongPin');
  }
  attempts.delete(ip);
  const exp = String(Date.now() + SESSION_DAYS * 86400000);
  sendJson(res, 200, { ok: true }, { 'Set-Cookie': sessionCookie(req, `${exp}.${sign(exp)}`, SESSION_DAYS * 86400) });
}

// ---------- history (a JSON file) ----------

let history = [];
let saveChain = Promise.resolve();

function loadHistory() {
  fs.mkdirSync(VIDEO_DIR, { recursive: true });
  try {
    history = JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf8'));
    if (!Array.isArray(history)) history = [];
  } catch {
    history = [];
  }
}

function saveHistory() {
  const snapshot = JSON.stringify(history, null, 2);
  saveChain = saveChain
    .then(async () => {
      const tmp = HISTORY_FILE + '.tmp';
      await fsp.writeFile(tmp, snapshot);
      await fsp.rename(tmp, HISTORY_FILE);
    })
    .catch((err) => console.error('Gagal simpan sejarah:', err));
  return saveChain;
}

const findJob = (id) => history.find((j) => j.id === id);

// ---------- generation ----------

function parseDataUrl(dataUrl) {
  const m = /^data:(image\/(png|jpe?g|webp|gif));base64,(.+)$/s.exec(dataUrl || '');
  if (!m) throw new HttpError(400, 'errImageType');
  const ext = m[2] === 'jpeg' ? 'jpg' : m[2];
  return { mime: m[1], ext, buffer: Buffer.from(m[3], 'base64') };
}

function textOutput(output) {
  if (Array.isArray(output)) return output.join('');
  return typeof output === 'string' ? output : '';
}

// Run the text model (Claude Haiku on Replicate) and return its reply as text.
async function runText(token, input, errorKey) {
  let prediction;
  try {
    prediction = await replicate.createPrediction(token, TRANSLATE_MODEL, { max_tokens: 1024, ...input }, 60);
    const deadline = Date.now() + 90000;
    while (!TERMINAL.has(prediction.status) && Date.now() < deadline) {
      await new Promise((r) => setTimeout(r, 1000));
      prediction = await replicate.getPrediction(token, prediction.id);
    }
  } catch (err) {
    if (err instanceof replicate.ReplicateError) throw new HttpError(502, errorKey, { msg: err.message });
    throw err;
  }
  const text = textOutput(prediction.output).trim();
  if (prediction.status !== 'succeeded' || !text) {
    throw new HttpError(502, errorKey, { msg: prediction.error || prediction.status });
  }
  return text;
}

// Turn a prompt written in Malay or a dialect into an English video prompt.
async function translatePrompt(token, text) {
  const english = await runText(token, { prompt: text, system_prompt: TRANSLATE_SYSTEM }, 'e_translateFailed');
  return english.replace(/^["'“”]+|["'“”]+$/g, '').trim().slice(0, MAX_PROMPT);
}

// Uploads are cached by content, so one picture used for many videos is sent to Replicate once.
const uploadCache = new Map(); // sha256(token + image) -> url
async function uploadImage(token, file) {
  const key = crypto.createHash('sha256').update(token).update(file.buffer).digest('hex');
  if (!uploadCache.has(key)) {
    const url = await replicate.uploadFile(token, file.buffer, file.mime, `start.${file.ext}`);
    uploadCache.set(key, url);
    if (uploadCache.size > 50) uploadCache.delete(uploadCache.keys().next().value);
  }
  return uploadCache.get(key);
}

const SUGGEST_SYSTEM = `You help someone turn ONE photo into several different short AI videos (5 to 10 seconds each).
Look at the photo and propose distinct ideas for animating it: vary the camera movement, what the subjects do, and the mood, weather or lighting.
Every idea must keep what is actually in the photo (same people, objects and place) and be physically possible in a few seconds.
Write each idea in simple, natural Bahasa Melayu, 12 to 30 words, as a direct description of the video.
Reply with a JSON array of strings only.`;

async function suggestPrompts(req, body) {
  const token = tokenFor(req);
  if (!body.image) throw new HttpError(400, 'needImage');
  const count = Math.min(Math.max(parseInt(body.count, 10) || 4, 1), MAX_PROMPTS);
  const image = await uploadImage(token, parseDataUrl(body.image));
  const hint = String(body.hint || '').trim().slice(0, 500);
  const reply = await runText(
    token,
    {
      prompt: `Give ${count} ideas.${hint ? ` The person also said: "${hint}"` : ''}`,
      system_prompt: SUGGEST_SYSTEM,
      image,
    },
    'e_suggestFailed',
  );
  const match = reply.match(/\[[\s\S]*\]/);
  let ideas;
  try {
    ideas = JSON.parse(match ? match[0] : reply);
  } catch {
    ideas = reply.split(/\n+/).map((l) => l.replace(/^\s*(\d+[.)]|[-*•])\s*/, ''));
  }
  ideas = (Array.isArray(ideas) ? ideas : [])
    .map((i) => String(i).trim())
    .filter(Boolean)
    .slice(0, count);
  if (!ideas.length) throw new HttpError(502, 'e_suggestFailed', { msg: 'empty' });
  return ideas;
}

// Write a caption in the person's own dialect.
async function writeCaption(req, body) {
  const about = String(body.about || '').trim().slice(0, 2000);
  if (!about) throw new HttpError(400, 'e_captionAbout');
  const style = {
    ms: 'standard Bahasa Melayu, casual and friendly',
    utara: 'northern Malay dialect (Kedah, Penang, Perlis), using words like hang, pi, mai, lagu tu',
    selatan: 'southern Malay (Johor, Melaka), casual',
    timur: 'east coast Malay dialect (Kelantan, Terengganu), using words like demo, molek, guano',
  }[langOf(req)];
  const system = `You write one social media caption for a short video, for TikTok, Threads and Facebook.
Write in ${style}. Start with a hook. At most 300 characters, then 3 to 5 relevant hashtags on a new line.
Never invent facts such as prices, discounts, dates, places or results that are not in the description.
Reply with the caption only: no quotes, no labels, no explanations.`;
  const text = await runText(tokenFor(req), { prompt: `What the post is about:\n${about}`, system_prompt: system }, 'e_captionFailed');
  return text.replace(/^["“]+|["”]+$/g, '').trim();
}

// One request can make many videos: several prompts, each in several variations,
// all from the same start image.
async function startJobs(req, body) {
  const token = tokenFor(req);
  const model = getModel(body.model);
  if (!model) throw new HttpError(400, 'e_badModel');

  const prompts = (Array.isArray(body.prompts) ? body.prompts : [body.prompt])
    .map((p) => String(p ?? '').trim())
    .filter(Boolean);
  if (!prompts.length) throw new HttpError(400, 'errNoPrompt');
  if (prompts.length > MAX_PROMPTS) throw new HttpError(400, 'e_tooManyVideos', { n: MAX_TOTAL });
  if (prompts.some((p) => p.length > MAX_PROMPT)) throw new HttpError(400, 'e_promptTooLong', { n: MAX_PROMPT });

  const count = body.count == null ? 1 : Number(body.count);
  if (!Number.isInteger(count) || count < 1 || count > MAX_COUNT || prompts.length * count > MAX_TOTAL) {
    throw new HttpError(400, 'e_tooManyVideos', { n: MAX_TOTAL });
  }

  const seed = body.seed === '' || body.seed == null ? undefined : Number(body.seed);
  if (seed !== undefined && !Number.isInteger(seed)) throw new HttpError(400, 'e_badSeed');

  const imageFile = body.image && model.startImage ? parseDataUrl(body.image) : null;
  const [image, sent] = await Promise.all([
    imageFile ? uploadImage(token, imageFile) : undefined,
    Promise.all(prompts.map((p) => (body.translate ? translatePrompt(token, p) : p))),
  ]);

  const batchId = prompts.length * count > 1 ? crypto.randomUUID() : undefined;
  const tasks = [];
  prompts.forEach((original, pi) => {
    for (let v = 0; v < count; v++) {
      tasks.push({ original, prompt: sent[pi], variant: v });
    }
  });

  const results = await Promise.allSettled(
    tasks.map(async ({ original, prompt, variant }) => {
      const input = model.build({
        prompt,
        negativePrompt: String(body.negativePrompt || '').trim(),
        aspectRatio: body.aspectRatio,
        duration: Number(body.duration),
        resolution: body.resolution,
        audio: body.audio,
        // With a fixed seed, each variation gets the next number so they still differ.
        seed: seed === undefined ? undefined : seed + variant,
        image,
      });
      const prediction = await replicate.createPrediction(token, model.id, input);
      return {
        id: crypto.randomUUID(),
        predictionId: prediction.id,
        batchId,
        model: model.id,
        modelLabel: model.label,
        prompt,
        originalPrompt: prompt !== original ? original : undefined,
        input: Object.fromEntries(Object.entries(input).map(([k, v]) => [k, v === image ? '(gambar)' : v])),
        hasImage: Boolean(image),
        status: prediction.status || 'starting',
        createdAt: new Date().toISOString(),
        completedAt: null,
        video: null,
        errorCode: null,
        errorDetail: null,
      };
    }),
  );

  const jobs = results.filter((r) => r.status === 'fulfilled').map((r) => r.value);
  const failures = results.filter((r) => r.status === 'rejected').map((r) => r.reason);
  if (!jobs.length) throw failures[0];
  history.unshift(...jobs); // first prompt ends up on top, same as on the phone
  await saveHistory();
  return { jobs, failed: failures.length, failMessage: failures[0] ? failures[0].message : undefined };
}

const downloads = new Map();

async function downloadVideo(job, url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const urlExt = path.extname(new URL(url).pathname).toLowerCase();
  const ext = ['.mp4', '.webm', '.mov'].includes(urlExt) ? urlExt : '.mp4';
  const file = `${job.id}${ext}`;
  const tmp = path.join(VIDEO_DIR, file + '.part');
  await fsp.writeFile(tmp, Buffer.from(await res.arrayBuffer()));
  await fsp.rename(tmp, path.join(VIDEO_DIR, file));
  return `/videos/${file}`;
}

function outputUrl(output) {
  if (typeof output === 'string') return output;
  if (Array.isArray(output)) return output.find((o) => typeof o === 'string');
  if (output && typeof output === 'object') return output.video || output.url;
  return undefined;
}

const isSettled = (job) => TERMINAL.has(job.status) && (job.video || job.status !== 'succeeded');

// Ask Replicate for the job's latest state and save the video once it is ready.
async function refreshJob(token, job) {
  const prediction = await replicate.getPrediction(token, job.predictionId);
  job.status = prediction.status;

  if (prediction.status === 'failed' || prediction.status === 'canceled') {
    job.errorCode = prediction.status === 'canceled' ? 'e_canceled' : 'e_failed';
    job.errorDetail = prediction.error ? String(prediction.error) : null;
    job.completedAt = prediction.completed_at || new Date().toISOString();
    await saveHistory();
  } else if (prediction.status === 'succeeded') {
    const url = outputUrl(prediction.output);
    if (!url) {
      job.status = 'failed';
      job.errorCode = 'e_noVideo';
    } else {
      job.remoteUrl = url;
      if (!downloads.has(job.id)) {
        downloads.set(job.id, downloadVideo(job, url).finally(() => downloads.delete(job.id)));
      }
      try {
        job.video = await downloads.get(job.id);
        job.errorCode = null;
        job.errorDetail = null;
      } catch (err) {
        // Keep the remote link so the video can still be watched for now.
        job.errorCode = 'e_downloadFailed';
        job.errorDetail = err.message;
      }
    }
    job.completedAt = prediction.completed_at || new Date().toISOString();
    await saveHistory();
  }
  return job;
}

// ---------- routes ----------

let social;

// Accounts and auto posts. Returns true when the request was handled.
async function handleSocial(req, res, pathname) {
  const route = `${req.method} ${pathname}`;
  if (route === 'GET /api/social') return sendJson(res, 200, social.overview()), true;
  if (route === 'GET /api/social/tiktok/creator') return sendJson(res, 200, { creator: await social.tiktokCreator() }), true;
  if (route === 'POST /api/social/facebook/page') {
    await social.choosePage((await readJson(req)).id);
    return sendJson(res, 200, social.overview()), true;
  }
  if (route === 'POST /api/uploads') return sendJson(res, 201, await social.saveUpload(req)), true;
  if (route === 'POST /api/caption') return sendJson(res, 200, { caption: await writeCaption(req, await readJson(req)) }), true;
  if (route === 'GET /api/posts') return sendJson(res, 200, { posts: social.list() }), true;
  if (route === 'POST /api/posts') {
    const post = await social.create(await readJson(req));
    sendJson(res, 201, { post });
    social.tick(); // do not make a "post now" wait for the next round
    return true;
  }

  let m = /^\/api\/social\/(\w+)(\/connect)?$/.exec(pathname);
  if (m && req.method === 'POST' && m[2]) return sendJson(res, 200, { url: social.connectUrl(m[1], langOf(req)) }), true;
  if (m && req.method === 'DELETE' && !m[2]) {
    await social.disconnect(m[1]);
    return sendJson(res, 200, social.overview()), true;
  }

  m = /^\/api\/posts\/([0-9a-f-]{36})(\/retry)?$/.exec(pathname);
  if (m && req.method === 'POST' && m[2]) {
    sendJson(res, 200, { post: await social.retry(m[1]) });
    social.tick();
    return true;
  }
  if (m && req.method === 'DELETE' && !m[2]) {
    await social.remove(m[1]);
    return sendJson(res, 200, { ok: true }), true;
  }
  return false;
}

const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Where TikTok, Threads and Facebook send the person after they allow access.
async function oauthCallback(res, name, query) {
  const result = await social.finishConnect(name, query);
  const title = t(result.lang, result.ok ? 'connectOk' : 'connectFail');
  const text = result.ok ? result.name : [t(result.lang, result.key), result.detail].filter(Boolean).join(' ');
  res.writeHead(result.ok ? 200 : 400, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' });
  res.end(`<!DOCTYPE html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Video Prop</title><link rel="stylesheet" href="/style.css"></head><body><section class="screen"><div class="card center-card">
<h1>${result.ok ? '✅' : '⚠️'} ${escapeHtml(title)}</h1><p>${escapeHtml(text || '')}</p>
<p><a href="/">${escapeHtml(t(result.lang, 'connectBack'))}</a></p></div></section></body></html>`);
}

// Another website open in the same browser must not be able to post through this app.
function sameOrigin(req) {
  const { origin } = req.headers;
  if (!origin || req.method === 'GET' || req.method === 'HEAD') return true;
  const own = publicUrl();
  return origin === `http://${req.headers.host}` || origin === `https://${req.headers.host}` || (own !== null && origin === new URL(own).origin);
}

async function handleApi(req, res, pathname) {
  if (!sameOrigin(req)) throw new HttpError(403, 'e_badJson');
  if (req.method === 'GET' && pathname === '/api/session') {
    return sendJson(res, 200, { authRequired: Boolean(PIN()), authed: isAuthed(req) });
  }
  if (req.method === 'POST' && pathname === '/api/login') return login(req, res);
  if (req.method === 'POST' && pathname === '/api/logout') {
    return sendJson(res, 200, { ok: true }, { 'Set-Cookie': sessionCookie(req, '', 0) });
  }

  if (!isAuthed(req)) throw new HttpError(401, 'e_unauthorized');

  if (req.method === 'GET' && pathname === '/api/config') {
    return sendJson(res, 200, {
      models: publicModels(),
      serverHasToken: Boolean(serverToken()),
    });
  }

  if (req.method === 'GET' && pathname === '/api/jobs') {
    return sendJson(res, 200, { jobs: history });
  }

  if (req.method === 'POST' && pathname === '/api/jobs') {
    const body = await readJson(req);
    const { jobs, failed, failMessage } = await startJobs(req, body);
    return sendJson(res, 201, { jobs, job: jobs[0], failed, failMessage });
  }

  if (req.method === 'POST' && pathname === '/api/suggest') {
    const body = await readJson(req);
    return sendJson(res, 200, { prompts: await suggestPrompts(req, body) });
  }

  const m = pathname.match(/^\/api\/jobs\/([0-9a-f-]{36})(\/cancel)?$/);
  if (m) {
    const job = findJob(m[1]);
    if (!job) throw new HttpError(404, 'e_jobNotFound');

    if (req.method === 'GET' && !m[2]) {
      return sendJson(res, 200, { job: isSettled(job) ? job : await refreshJob(tokenFor(req), job) });
    }
    if (req.method === 'POST' && m[2]) {
      if (!TERMINAL.has(job.status)) {
        await replicate.cancelPrediction(tokenFor(req), job.predictionId);
        job.status = 'canceled';
        job.errorCode = 'e_canceled';
        job.completedAt = new Date().toISOString();
        await saveHistory();
      }
      return sendJson(res, 200, { job });
    }
    if (req.method === 'DELETE' && !m[2]) {
      if (social.usesJob(job.id)) throw new HttpError(409, 'e_jobInPost');
      history = history.filter((j) => j.id !== job.id);
      if (job.video) {
        await fsp.rm(path.join(VIDEO_DIR, path.basename(job.video)), { force: true });
      }
      await saveHistory();
      return sendJson(res, 200, { ok: true });
    }
  }

  if (await handleSocial(req, res, pathname)) return;
  throw new HttpError(404, 'e_notFound');
}

function serveFile(req, res, baseDir, relPath) {
  const filePath = path.resolve(baseDir, '.' + path.posix.normalize('/' + relPath));
  if (!filePath.startsWith(baseDir + path.sep)) {
    res.writeHead(403).end();
    return;
  }
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' }).end('404');
      return;
    }
    const type = MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
    const cache = baseDir === VIDEO_DIR ? 'private, max-age=31536000, immutable' : 'no-cache';
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    // Range support lets the phone seek inside videos (Safari needs it to play at all).
    if (range && (range[1] || range[2])) {
      let start = range[1] ? Number(range[1]) : stat.size - Number(range[2]);
      let end = range[1] && range[2] ? Number(range[2]) : stat.size - 1;
      start = Math.max(0, start);
      end = Math.min(end, stat.size - 1);
      if (start > end) {
        res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` }).end();
        return;
      }
      res.writeHead(206, {
        'Content-Type': type,
        'Content-Length': end - start + 1,
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
        'Cache-Control': cache,
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': stat.size, 'Accept-Ranges': 'bytes', 'Cache-Control': cache });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(filePath).pipe(res);
  });
}

function errorResponse(req, res, err) {
  const lang = langOf(req);
  if (err instanceof replicate.ReplicateError) {
    const hint = err.status === 401 ? ` ${t(lang, 'e_token401')}` : err.status === 402 ? ` ${t(lang, 'e_token402')}` : '';
    // Never pass Replicate's 401 through: the app uses 401 to mean "enter your PIN".
    const status = err.status >= 400 && err.status < 500 && err.status !== 401 ? err.status : 502;
    return sendJson(res, status, { error: `Replicate: ${err.message}${hint}` });
  }
  if (err instanceof SocialError) {
    return sendJson(res, 502, { error: [t(lang, err.key), err.detail].filter(Boolean).join(' '), code: err.key });
  }
  if (err instanceof HttpError) {
    return sendJson(res, err.status, { error: t(lang, err.key, err.vars), code: err.key });
  }
  console.error(err);
  return sendJson(res, 500, { error: err.message || 'Error' });
}

function createServer() {
  loadHistory();
  const secret = loadSecret();
  initAuth(secret);
  social = createSocial({
    dataDir: DATA_DIR,
    videoDir: VIDEO_DIR,
    findJob,
    // The worker has no phone to borrow a token from. Without a server token, the phone's own
    // polling brings the video in and the post goes out after that.
    refreshJob: (job) => (serverToken() && !isSettled(job) ? refreshJob(serverToken(), job) : job),
    mediaKey: crypto.createHmac('sha256', secret).update('media').digest(),
  });
  const server = http.createServer(async (req, res) => {
    let pathname;
    let query;
    try {
      const url = new URL(req.url, 'http://localhost');
      pathname = decodeURIComponent(url.pathname);
      query = url.searchParams;
    } catch {
      res.writeHead(400).end();
      return;
    }
    try {
      if (pathname.startsWith('/api/')) return await handleApi(req, res, pathname);
      if (req.method !== 'GET' && req.method !== 'HEAD') return sendJson(res, 405, { error: 'Method not allowed' });
      if (pathname.startsWith('/videos/')) {
        if (!isAuthed(req)) return res.writeHead(401).end();
        return serveFile(req, res, VIDEO_DIR, pathname.slice('/videos/'.length));
      }
      if (pathname.startsWith('/media/')) {
        const file = social.mediaFile(pathname);
        return file ? serveFile(req, res, VIDEO_DIR, file) : res.writeHead(404).end();
      }
      const callback = /^\/oauth\/(\w+)\/callback$/.exec(pathname);
      if (callback) return await oauthCallback(res, callback[1], query);
      return serveFile(req, res, PUBLIC_DIR, pathname === '/' ? 'index.html' : pathname);
    } catch (err) {
      if (!res.headersSent) errorResponse(req, res, err);
    }
  });
  server.requestTimeout = 30 * 60000; // a big video over mobile data takes a while
  server.on('close', social.stop);
  server.social = social; // for the tests
  return server;
}

function isLoopback(host) {
  return ['127.0.0.1', 'localhost', '::1'].includes(host);
}

function localAddresses() {
  return Object.values(require('node:os').networkInterfaces())
    .flat()
    .filter((a) => a && a.family === 'IPv4' && !a.internal)
    .map((a) => a.address);
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  const host = process.env.HOST || '127.0.0.1';
  if (!isLoopback(host) && !PIN()) {
    console.error('APP_PIN mesti diisi dalam .env bila HOST bukan 127.0.0.1, supaya orang lain tak boleh guna aplikasi ini.');
    process.exit(1);
  }
  createServer().listen(port, host, () => {
    console.log(`Video Prop berjalan di http://localhost:${port}`);
    if (host === '0.0.0.0') {
      for (const ip of localAddresses()) console.log(`Buka di phone (Wi-Fi yang sama): http://${ip}:${port}`);
    }
    if (PIN()) console.log('Kunci PIN: aktif');
    if (!process.env.REPLICATE_API_TOKEN) {
      console.log('Tiada REPLICATE_API_TOKEN dalam .env. Masukkan token di Tetapan dalam aplikasi.');
    }
  });
}

module.exports = { createServer };
