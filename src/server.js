// AI Video Generator: a small web server with no dependencies.
// It sends prompts to Meta (Muse Video 2) or Replicate, polls the result and saves each finished
// video locally, because Replicate's links expire after about an hour and Meta's after 30 days.
// With APP_PIN set, only someone who knows the PIN can use it (one phone, one owner).

const http = require('node:http');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { getModel, providerOf, publicModels } = require('./models');
const replicate = require('./replicate');
const meta = require('./meta');
const { ProviderError } = require('./errors');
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
const META_POLL_MS = 10000; // Meta asks for 10 to 20 seconds between checks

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
If the person wrote words for someone to say, keep those words exactly as written, in their original language, inside double quotes, and say who speaks them.
If the idea is already a good English prompt, return it unchanged.
Reply with the prompt only: no quotes, no labels, no explanations.`;

// "Nampak Real": added after the person's own prompt, which stays as they wrote it (Meta's guide
// warns that heavy rewriting makes results worse). It says nothing about the camera move, so it
// never argues with a prompt that asks for a drone or a tripod.
const REAL_STYLE =
  'The video looks like genuine unedited footage from an everyday camera: available natural light, true-to-life colours, ' +
  'real skin and material texture with small imperfections, and natural movement at real-life speed.';
const REAL_SOUND = ' Natural sound recorded on location.';

const withRealStyle = (prompt, hasSound) =>
  `${prompt}${/[.!?"”]$/.test(prompt) ? '' : '.'} ${REAL_STYLE}${hasSound ? REAL_SOUND : ''}`;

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

// Errors carry a message key so they can be shown in the user's dialect.
class HttpError extends Error {
  constructor(status, key, vars) {
    super(key);
    this.status = status;
    this.key = key;
    this.vars = vars;
  }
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

const KEYS = {
  replicate: { header: 'x-replicate-token', env: 'REPLICATE_API_TOKEN', missing: 'e_noToken' },
  meta: { header: 'x-meta-key', env: 'META_API_KEY', missing: 'e_noMetaKey' },
};

const serverKey = (provider) => (process.env[KEYS[provider].env] || '').trim();
// The key from the phone's settings wins; otherwise the server's .env key is used.
const findKey = (req, provider) => (req.headers[KEYS[provider].header] || '').trim() || serverKey(provider);

function tokenFor(req, provider) {
  const token = findKey(req, provider);
  if (!token) throw new HttpError(401, KEYS[provider].missing);
  return token;
}

// ---------- PIN lock ----------

const PIN = () => (process.env.APP_PIN || '').trim();
let sessionKey = null;
const attempts = new Map(); // ip -> { count, lockedUntil }

function initAuth() {
  if (!PIN()) return;
  let secret;
  try {
    secret = fs.readFileSync(SECRET_FILE, 'utf8').trim();
  } catch {
    secret = crypto.randomBytes(32).toString('hex');
    fs.writeFileSync(SECRET_FILE, secret, { mode: 0o600 });
  }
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

const toDataUrl = (file) => `data:${file.mime};base64,${file.buffer.toString('base64')}`;

function textOutput(output) {
  if (Array.isArray(output)) return output.join('');
  return typeof output === 'string' ? output : '';
}

// Run a text model and return its reply: Muse Ember with a Meta key, Claude Haiku on Replicate otherwise.
// `image` is a parsed picture (see parseDataUrl).
async function runText(provider, token, { system, prompt, image }, errorKey) {
  let text;
  let failure;
  try {
    if (provider === 'meta') {
      text = await meta.runText(token, { system, prompt, image: image && toDataUrl(image) });
    } else {
      const input = { max_tokens: 1024, prompt, system_prompt: system, ...(image && { image: await uploadImage(token, image) }) };
      let prediction = await replicate.createPrediction(token, TRANSLATE_MODEL, input, 60);
      const deadline = Date.now() + 90000;
      while (!TERMINAL.has(prediction.status) && Date.now() < deadline) {
        await new Promise((r) => setTimeout(r, 1000));
        prediction = await replicate.getPrediction(token, prediction.id);
      }
      if (prediction.status === 'succeeded') text = textOutput(prediction.output);
      failure = prediction.error || prediction.status;
    }
  } catch (err) {
    if (err instanceof ProviderError || err.name === 'TimeoutError') throw new HttpError(502, errorKey, { msg: err.message });
    throw err;
  }
  text = (text || '').trim();
  if (!text) throw new HttpError(502, errorKey, { msg: failure || 'empty' });
  return text;
}

// Turn a prompt written in Malay or a dialect into an English video prompt.
async function translatePrompt(provider, token, text) {
  const english = await runText(provider, token, { prompt: text, system: TRANSLATE_SYSTEM }, 'e_translateFailed');
  // Drop quotes wrapped around the whole reply, but keep the ones around spoken lines.
  return english.replace(/^(["'“])([^"“”]*)["'”]$/s, '$2').trim().slice(0, MAX_PROMPT);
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
Look at the photo and propose distinct ideas for animating it: vary the camera movement and what the subjects do.
Prefer one small, everyday action per idea (a glance, a breath, steam rising, cloth moving in the wind), because small natural motion looks most real.
Every idea must keep what is actually in the photo (same people, objects and place) and be physically possible in a few seconds.
Write each idea in simple, natural Bahasa Melayu, 12 to 30 words, as a direct description of the video.
Reply with a JSON array of strings only.`;

async function suggestPrompts(req, body) {
  // Use the chosen model's provider, or the other one if only that key is set.
  const model = getModel(body.model);
  const preferred = model ? providerOf(model) : 'replicate';
  const provider = [preferred, ...Object.keys(KEYS)].find((p) => findKey(req, p)) || preferred;
  const token = tokenFor(req, provider);
  if (!body.image) throw new HttpError(400, 'needImage');
  const count = Math.min(Math.max(parseInt(body.count, 10) || 4, 1), MAX_PROMPTS);
  const image = parseDataUrl(body.image);
  const hint = String(body.hint || '').trim().slice(0, 500);
  const reply = await runText(
    provider,
    token,
    {
      prompt: `Give ${count} ideas.${hint ? ` The person also said: "${hint}"` : ''}`,
      system: SUGGEST_SYSTEM,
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

// The history keeps the settings, never the pictures themselves.
function describeInput(input, image) {
  const { reference_images: pictures, ...rest } = input;
  const out = Object.fromEntries(Object.entries(rest).map(([k, v]) => [k, v === image ? '(gambar)' : v]));
  if (pictures) out.reference_images = `(${pictures.length} gambar)`;
  return out;
}

// One request can make many videos: several prompts, each in several variations,
// all from the same start image and reference pictures.
async function startJobs(req, body) {
  const model = getModel(body.model);
  if (!model) throw new HttpError(400, 'e_badModel');
  const provider = providerOf(model);
  const token = tokenFor(req, provider);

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
  const maxReferences = model.maxReferences || 0;
  const givenReferences = maxReferences && Array.isArray(body.references) ? body.references : [];
  if (givenReferences.length > maxReferences) throw new HttpError(400, 'e_tooManyRefs', { n: maxReferences });
  const references = givenReferences.map((r) => toDataUrl(parseDataUrl(r)));

  // Meta takes pictures inside the request; Replicate wants them uploaded first.
  const sendImage = (file) => (provider === 'meta' ? toDataUrl(file) : uploadImage(token, file));
  const [image, sent] = await Promise.all([
    imageFile ? sendImage(imageFile) : undefined,
    Promise.all(prompts.map((p) => (body.translate ? translatePrompt(provider, token, p) : p))),
  ]);
  const realStyle = body.realStyle === true;
  const hasSound = Boolean(model.sound || (model.audio && body.audio !== false));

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
        prompt: realStyle ? withRealStyle(prompt, hasSound) : prompt,
        negativePrompt: String(body.negativePrompt || '').trim(),
        aspectRatio: body.aspectRatio,
        duration: Number(body.duration),
        resolution: body.resolution,
        audio: body.audio,
        // With a fixed seed, each variation gets the next number so they still differ.
        seed: seed === undefined ? undefined : seed + variant,
        image,
        references,
        referenceLabel: String(body.referenceLabel || '').trim().slice(0, 200),
      });
      const create = provider === 'meta' ? meta.createVideo : replicate.createPrediction;
      const prediction = await create(token, model.id, input);
      return {
        id: crypto.randomUUID(),
        predictionId: prediction.id,
        batchId,
        provider,
        model: model.id,
        modelLabel: model.label,
        prompt,
        originalPrompt: prompt !== original ? original : undefined,
        input: describeInput(input, image),
        hasImage: Boolean(image),
        references: references.length || undefined,
        realStyle: realStyle || undefined,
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

// `url` is Replicate's public link; Meta's videos are fetched by id with the key instead.
async function downloadVideo(job, token, url) {
  const res = url ? await fetch(url) : await meta.videoContent(token, job.predictionId);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const urlExt = url ? path.extname(new URL(url).pathname).toLowerCase() : '.mp4';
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

const metaChecked = new Map(); // job id -> when Meta was last asked

// Ask the provider for the job's latest state and save the video once it is ready.
async function refreshJob(req, job) {
  if (TERMINAL.has(job.status) && (job.video || job.status !== 'succeeded')) return job;

  const isMeta = job.provider === 'meta';
  const token = tokenFor(req, isMeta ? 'meta' : 'replicate');
  if (isMeta) {
    if (Date.now() - (metaChecked.get(job.id) || 0) < META_POLL_MS) return job;
    metaChecked.set(job.id, Date.now());
  }
  const prediction = await (isMeta ? meta.getVideo : replicate.getPrediction)(token, job.predictionId);
  job.status = prediction.status;
  if (isMeta && prediction.status === 'failed') metaChecked.delete(job.id);

  if (prediction.status === 'failed' || prediction.status === 'canceled') {
    const blocked = prediction.errorCode === 'content_policy_violation';
    job.errorCode = prediction.status === 'canceled' ? 'e_canceled' : blocked ? 'e_blocked' : 'e_failed';
    job.errorDetail = prediction.error ? String(prediction.error) : null;
    job.completedAt = prediction.completed_at || new Date().toISOString();
    await saveHistory();
  } else if (prediction.status === 'succeeded') {
    const url = isMeta ? undefined : outputUrl(prediction.output);
    if (!isMeta && !url) {
      job.status = 'failed';
      job.errorCode = 'e_noVideo';
    } else {
      job.remoteUrl = url;
      if (!downloads.has(job.id)) {
        downloads.set(job.id, downloadVideo(job, token, url).finally(() => downloads.delete(job.id)));
      }
      try {
        job.video = await downloads.get(job.id);
        job.errorCode = null;
        job.errorDetail = null;
        metaChecked.delete(job.id);
      } catch (err) {
        // Replicate's link still plays for a while; Meta's copy is fetched again on the next check.
        job.errorCode = isMeta ? 'e_downloadRetry' : 'e_downloadFailed';
        job.errorDetail = err.message;
      }
    }
    job.completedAt = prediction.completed_at || new Date().toISOString();
    await saveHistory();
  }
  return job;
}

// ---------- routes ----------

async function handleApi(req, res, pathname) {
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
      serverKeys: { meta: Boolean(serverKey('meta')), replicate: Boolean(serverKey('replicate')) },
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
      return sendJson(res, 200, { job: await refreshJob(req, job) });
    }
    if (req.method === 'POST' && m[2]) {
      if (!TERMINAL.has(job.status)) {
        if (job.provider === 'meta') throw new HttpError(409, 'e_noCancel'); // their API has no cancel
        await replicate.cancelPrediction(tokenFor(req, 'replicate'), job.predictionId);
        job.status = 'canceled';
        job.errorCode = 'e_canceled';
        job.completedAt = new Date().toISOString();
        await saveHistory();
      }
      return sendJson(res, 200, { job });
    }
    if (req.method === 'DELETE' && !m[2]) {
      history = history.filter((j) => j.id !== job.id);
      if (job.video) {
        await fsp.rm(path.join(VIDEO_DIR, path.basename(job.video)), { force: true });
      }
      await saveHistory();
      return sendJson(res, 200, { ok: true });
    }
  }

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
  if (err instanceof ProviderError) {
    const hint = err.status === 401 ? ` ${t(lang, 'e_token401')}` : err.status === 402 ? ` ${t(lang, 'e_token402', { p: err.provider })}` : '';
    // Never pass the provider's 401 through: the app uses 401 to mean "enter your PIN".
    const status = err.status >= 400 && err.status < 500 && err.status !== 401 ? err.status : 502;
    const message = err.code === 'content_policy_violation' ? `${t(lang, 'e_blocked')} ${err.message}` : err.message;
    return sendJson(res, status, { error: `${err.provider}: ${message}${hint}` });
  }
  if (err instanceof HttpError) {
    return sendJson(res, err.status, { error: t(lang, err.key, err.vars), code: err.key });
  }
  console.error(err);
  return sendJson(res, 500, { error: err.message || 'Error' });
}

function createServer() {
  loadHistory();
  initAuth();
  return http.createServer(async (req, res) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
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
      return serveFile(req, res, PUBLIC_DIR, pathname === '/' ? 'index.html' : pathname);
    } catch (err) {
      if (!res.headersSent) errorResponse(req, res, err);
    }
  });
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
    if (!serverKey('meta') && !serverKey('replicate')) {
      console.log('Tiada META_API_KEY atau REPLICATE_API_TOKEN dalam .env. Masukkan salah satu di Tetapan dalam aplikasi.');
    }
  });
}

module.exports = { createServer };
