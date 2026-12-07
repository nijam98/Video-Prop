// AI Video Generator: a small web server with no dependencies.
// It sends prompts to Replicate, polls the result and saves each finished video locally,
// because Replicate's output links expire after about an hour.

const http = require('node:http');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { getModel, publicModels } = require('./models');
const replicate = require('./replicate');

const ROOT = path.join(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');

loadDotEnv(path.join(ROOT, '.env'));

const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(ROOT, 'data'));
const VIDEO_DIR = path.join(DATA_DIR, 'videos');
const HISTORY_FILE = path.join(DATA_DIR, 'history.json');
const MAX_BODY = 20 * 1024 * 1024; // room for a ~15 MB image as base64
const MAX_PROMPT = 4000;
const TERMINAL = new Set(['succeeded', 'failed', 'canceled']);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
};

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

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) {
        reject(new HttpError(413, 'Permintaan terlalu besar (maksimum 20 MB).'));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => {
      try {
        resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {});
      } catch {
        reject(new HttpError(400, 'JSON tidak sah.'));
      }
    });
    req.on('error', reject);
  });
}

// The token from the browser's settings wins; otherwise the server's .env token is used.
function tokenFor(req) {
  const fromHeader = (req.headers['x-replicate-token'] || '').trim();
  const token = fromHeader || (process.env.REPLICATE_API_TOKEN || '').trim();
  if (!token) {
    throw new HttpError(401, 'Tiada API token Replicate. Masukkan token di Tetapan, atau letak REPLICATE_API_TOKEN dalam fail .env.');
  }
  return token;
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
  if (!m) throw new HttpError(400, 'Gambar mesti PNG, JPG, WEBP atau GIF.');
  const ext = m[2] === 'jpeg' ? 'jpg' : m[2];
  return { mime: m[1], ext, buffer: Buffer.from(m[3], 'base64') };
}

async function startJob(req, body) {
  const token = tokenFor(req);
  const model = getModel(body.model);
  if (!model) throw new HttpError(400, 'Model tidak dikenali.');

  const prompt = String(body.prompt || '').trim();
  if (!prompt) throw new HttpError(400, 'Sila tulis prompt dahulu.');
  if (prompt.length > MAX_PROMPT) throw new HttpError(400, `Prompt terlalu panjang (maksimum ${MAX_PROMPT} aksara).`);

  const seed = body.seed === '' || body.seed == null ? undefined : Number(body.seed);
  if (seed !== undefined && !Number.isInteger(seed)) throw new HttpError(400, 'Seed mesti nombor bulat.');

  let image;
  if (body.image && model.startImage) {
    const { mime, ext, buffer } = parseDataUrl(body.image);
    image = await replicate.uploadFile(token, buffer, mime, `start.${ext}`);
  }

  const input = model.build({
    prompt,
    negativePrompt: String(body.negativePrompt || '').trim(),
    aspectRatio: body.aspectRatio,
    duration: Number(body.duration),
    resolution: body.resolution,
    audio: body.audio,
    seed,
    image,
  });

  const prediction = await replicate.createPrediction(token, model.id, input);

  const job = {
    id: crypto.randomUUID(),
    predictionId: prediction.id,
    model: model.id,
    modelLabel: model.label,
    prompt,
    input: Object.fromEntries(Object.entries(input).map(([k, v]) => [k, v === image ? '(gambar dimuat naik)' : v])),
    hasImage: Boolean(image),
    status: prediction.status || 'starting',
    createdAt: new Date().toISOString(),
    completedAt: null,
    video: null,
    error: null,
  };
  history.unshift(job);
  await saveHistory();
  return job;
}

const downloads = new Map();

async function downloadVideo(job, url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Muat turun video gagal (HTTP ${res.status}).`);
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

// Ask Replicate for the job's latest state and save the video once it is ready.
async function refreshJob(req, job) {
  if (TERMINAL.has(job.status) && (job.video || job.status !== 'succeeded')) return job;

  const token = tokenFor(req);
  const prediction = await replicate.getPrediction(token, job.predictionId);
  job.status = prediction.status;
  job.logs = typeof prediction.logs === 'string' ? prediction.logs.slice(-2000) : undefined;

  if (prediction.status === 'failed' || prediction.status === 'canceled') {
    job.error = prediction.error ? String(prediction.error) : prediction.status === 'canceled' ? 'Dibatalkan.' : 'Gagal.';
    job.completedAt = prediction.completed_at || new Date().toISOString();
    await saveHistory();
  } else if (prediction.status === 'succeeded') {
    const url = outputUrl(prediction.output);
    if (!url) {
      job.status = 'failed';
      job.error = 'Model tidak memulangkan video.';
    } else {
      if (!downloads.has(job.id)) {
        downloads.set(
          job.id,
          downloadVideo(job, url).finally(() => downloads.delete(job.id)),
        );
      }
      try {
        job.video = await downloads.get(job.id);
        job.remoteUrl = url;
        job.error = null;
      } catch (err) {
        // Keep the remote link so the video can still be watched for now.
        job.remoteUrl = url;
        job.error = `${err.message} Pautan asal masih boleh digunakan buat sementara.`;
      }
    }
    job.completedAt = prediction.completed_at || new Date().toISOString();
    await saveHistory();
  }
  return job;
}

// ---------- routes ----------

async function handleApi(req, res, pathname) {
  if (req.method === 'GET' && pathname === '/api/config') {
    return sendJson(res, 200, {
      models: publicModels(),
      serverHasToken: Boolean((process.env.REPLICATE_API_TOKEN || '').trim()),
    });
  }

  if (req.method === 'GET' && pathname === '/api/jobs') {
    return sendJson(res, 200, { jobs: history });
  }

  if (req.method === 'POST' && pathname === '/api/jobs') {
    const body = await readJson(req);
    const job = await startJob(req, body);
    return sendJson(res, 201, { job });
  }

  const m = pathname.match(/^\/api\/jobs\/([0-9a-f-]{36})(\/cancel)?$/);
  if (m) {
    const job = findJob(m[1]);
    if (!job) throw new HttpError(404, 'Kerja tidak dijumpai.');

    if (req.method === 'GET' && !m[2]) {
      return sendJson(res, 200, { job: await refreshJob(req, job) });
    }
    if (req.method === 'POST' && m[2]) {
      if (!TERMINAL.has(job.status)) {
        await replicate.cancelPrediction(tokenFor(req), job.predictionId);
        job.status = 'canceled';
        job.error = 'Dibatalkan.';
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

  throw new HttpError(404, 'Tidak dijumpai.');
}

function serveFile(req, res, baseDir, relPath) {
  const filePath = path.resolve(baseDir, '.' + path.posix.normalize('/' + relPath));
  if (!filePath.startsWith(baseDir + path.sep)) {
    res.writeHead(403).end();
    return;
  }
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Tidak dijumpai');
      return;
    }
    const type = MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    // Range support lets the browser seek inside videos.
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
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': stat.size, 'Accept-Ranges': 'bytes' });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(filePath).pipe(res);
  });
}

function createServer() {
  loadHistory();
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
      if (req.method !== 'GET' && req.method !== 'HEAD') return sendJson(res, 405, { error: 'Kaedah tidak dibenarkan.' });
      if (pathname.startsWith('/videos/')) return serveFile(req, res, VIDEO_DIR, pathname.slice('/videos/'.length));
      return serveFile(req, res, PUBLIC_DIR, pathname === '/' ? 'index.html' : pathname);
    } catch (err) {
      const status = err.status && err.status >= 400 && err.status < 600 ? err.status : 500;
      if (status === 500) console.error(err);
      if (!res.headersSent) sendJson(res, status, { error: err.message || 'Ralat pelayan.' });
    }
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  const host = process.env.HOST || '127.0.0.1';
  createServer().listen(port, host, () => {
    console.log(`AI Video Generator berjalan di http://${host === '0.0.0.0' ? 'localhost' : host}:${port}`);
    if (!process.env.REPLICATE_API_TOKEN) {
      console.log('Tiada REPLICATE_API_TOKEN dalam .env — masukkan token di Tetapan dalam aplikasi.');
    }
  });
}

module.exports = { createServer };
