// End-to-end test against a fake Replicate API (no real token or network needed).
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const VIDEO_BYTES = Buffer.from('fake-mp4-bytes');
const received = { predictions: [], files: 0, auth: [], translations: [], suggestions: [] };
let pollCount = 0;

const fake = http.createServer((req, res) => {
  received.auth.push(req.headers.authorization);
  const base = `http://127.0.0.1:${fake.address().port}`;
  const json = (status, body) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };
  let body = '';
  req.on('data', (c) => (body += c));
  req.on('end', () => {
    if (req.method === 'POST' && req.url === '/v1/files') {
      received.files += 1;
      assert.match(body, /name="content"/);
      return json(201, { id: 'f1', urls: { get: `${base}/v1/files/f1` } });
    }
    const m = req.url.match(/^\/v1\/models\/([^/]+\/[^/]+)\/predictions$/);
    if (req.method === 'POST' && m && m[1] === 'anthropic/claude-4.5-haiku') {
      const { input } = JSON.parse(body);
      if (input.image) {
        received.suggestions.push(input);
        return json(201, { id: 's1', status: 'succeeded', output: ['Sure:\n["Kamera zoom perlahan', ' ke arah kucing", "Kucing menguap dan meregang", "Hujan mula turun di luar tingkap"]'] });
      }
      received.translations.push({ input, prefer: req.headers.prefer });
      const english = input.prompt === 'Dron terbe atah bendang' ? ['"Drone flying ', 'over a rice field"'] : [`EN: ${input.prompt}`];
      return json(201, { id: 't1', status: 'succeeded', output: english });
    }
    if (req.method === 'POST' && m) {
      const { input } = JSON.parse(body);
      if (m[1] === 'bytedance/seedance-1-lite' && input.prompt === 'fail me') {
        return json(422, { detail: 'invalid input' });
      }
      received.predictions.push({ model: m[1], input });
      return json(201, { id: `p${received.predictions.length}`, status: 'starting' });
    }
    if (req.method === 'GET' && req.url === '/v1/predictions/p1') {
      pollCount += 1;
      if (pollCount < 2) return json(200, { id: 'p1', status: 'processing', logs: 'step 1' });
      return json(200, { id: 'p1', status: 'succeeded', output: `${base}/out/video.mp4`, completed_at: new Date().toISOString() });
    }
    if (req.method === 'POST' && req.url === '/v1/predictions/p2/cancel') return json(200, { id: 'p2', status: 'canceled' });
    if (req.method === 'GET' && req.url === '/out/video.mp4') {
      res.writeHead(200, { 'Content-Type': 'video/mp4' });
      return res.end(VIDEO_BYTES);
    }
    json(404, { detail: 'not found' });
  });
});

let app;
let base;
let dataDir;

test.before(async () => {
  await new Promise((r) => fake.listen(0, '127.0.0.1', r));
  dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'video-prop-'));
  process.env.REPLICATE_API_BASE = `http://127.0.0.1:${fake.address().port}/v1`;
  process.env.REPLICATE_API_TOKEN = 'server-token';
  process.env.META_API_KEY = '';
  process.env.DATA_DIR = dataDir;
  const { createServer } = require('../src/server');
  app = createServer();
  await new Promise((r) => app.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${app.address().port}`;
});

test.after(() => {
  app.close();
  fake.close();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

const post = (url, body, headers = {}) =>
  fetch(base + url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });

test('serves the page and config', async () => {
  const page = await fetch(base + '/');
  assert.equal(page.status, 200);
  assert.match(await page.text(), /<title>Video Prop<\/title>/);
  const config = await (await fetch(base + '/api/config')).json();
  assert.deepEqual(config.serverKeys, { meta: false, replicate: true });
  assert.ok(config.models.length >= 5);
  assert.equal(config.models[0].build, undefined);
});

test('generates a video, uploads the start image and saves the result locally', async () => {
  const png = 'data:image/png;base64,' + Buffer.from('png').toString('base64');
  const res = await post('/api/jobs', {
    model: 'google/veo-3.1-fast',
    prompt: 'a cat surfing',
    aspectRatio: '9:16',
    duration: '6',
    resolution: '1080p',
    negativePrompt: 'blurry',
    seed: '42',
    audio: false,
    image: png,
  });
  assert.equal(res.status, 201);
  const { job } = await res.json();
  assert.equal(received.files, 1);
  assert.deepEqual(received.predictions[0], {
    model: 'google/veo-3.1-fast',
    input: {
      prompt: 'a cat surfing',
      aspect_ratio: '9:16',
      duration: 6,
      resolution: '1080p',
      generate_audio: false,
      negative_prompt: 'blurry',
      image: `${process.env.REPLICATE_API_BASE}/files/f1`,
      seed: 42,
    },
  });
  assert.equal(job.input.image, '(gambar)');

  let polled = await (await fetch(`${base}/api/jobs/${job.id}`)).json();
  assert.equal(polled.job.status, 'processing');
  polled = await (await fetch(`${base}/api/jobs/${job.id}`)).json();
  assert.equal(polled.job.status, 'succeeded');
  assert.equal(polled.job.video, `/videos/${job.id}.mp4`);

  const video = await fetch(base + polled.job.video);
  assert.equal(video.headers.get('content-type'), 'video/mp4');
  assert.deepEqual(Buffer.from(await video.arrayBuffer()), VIDEO_BYTES);
  const partial = await fetch(base + polled.job.video, { headers: { Range: 'bytes=0-3' } });
  assert.equal(partial.status, 206);
  assert.equal(await partial.text(), 'fake');

  const history = JSON.parse(fs.readFileSync(path.join(dataDir, 'history.json'), 'utf8'));
  assert.equal(history[0].status, 'succeeded');
});

test('maps generic fields to each model and drops unsupported values', async () => {
  await post('/api/jobs', { model: 'wan-video/wan-2.5-t2v-fast', prompt: 'x', aspectRatio: '9:16', resolution: '1080p', duration: '7' });
  await post('/api/jobs', { model: 'minimax/hailuo-02', prompt: 'y', resolution: '1080p', duration: '10' });
  await post('/api/jobs', { model: 'kwaivgi/kling-v2.5-turbo-pro', prompt: 'z', aspectRatio: '1:1', duration: '10', seed: '5' });
  const [wan, hailuo, kling] = received.predictions.slice(-3);
  assert.deepEqual(wan.input, { prompt: 'x', size: '1080*1920', duration: 5 });
  assert.deepEqual(hailuo.input, { prompt: 'y', duration: 6, resolution: '1080p', prompt_optimizer: true });
  assert.deepEqual(kling.input, { prompt: 'z', aspect_ratio: '1:1', duration: 10 });
});

test('cancels a running job and deletes it', async () => {
  const before = received.predictions.length;
  received.predictions.length = 1; // so the next prediction id is p2
  const { job } = await (await post('/api/jobs', { model: 'bytedance/seedance-1-lite', prompt: 'cancel me' })).json();
  assert.equal(job.predictionId, 'p2');
  const canceled = await (await post(`/api/jobs/${job.id}/cancel`, {})).json();
  assert.equal(canceled.job.status, 'canceled');
  assert.equal(canceled.job.errorCode, 'e_canceled');
  const del = await fetch(`${base}/api/jobs/${job.id}`, { method: 'DELETE' });
  assert.equal(del.status, 200);
  const { jobs } = await (await fetch(base + '/api/jobs')).json();
  assert.ok(!jobs.some((j) => j.id === job.id));
  assert.ok(before >= 1);
});

test('reports validation and Replicate errors clearly', async () => {
  let res = await post('/api/jobs', { model: 'nope/nope', prompt: 'x' });
  assert.equal(res.status, 400);
  res = await post('/api/jobs', { model: 'bytedance/seedance-1-lite', prompt: '   ' });
  assert.equal(res.status, 400);
  res = await post('/api/jobs', { model: 'bytedance/seedance-1-lite', prompt: 'x', seed: '1.5' });
  assert.equal(res.status, 400);
  res = await post('/api/jobs', { model: 'bytedance/seedance-1-lite', prompt: 'fail me' });
  assert.equal(res.status, 422);
  assert.match((await res.json()).error, /invalid input/);
});

test('error messages follow the chosen dialect', async () => {
  const cases = { ms: 'Model tidak dikenali.', utara: 'Model ni tak kenai.', selatan: 'Model ni tak kenal.', timur: 'Model ni tok kenal.' };
  for (const [lang, expected] of Object.entries(cases)) {
    const res = await post('/api/jobs', { model: 'nope/nope', prompt: 'x' }, { 'X-Lang': lang });
    assert.equal((await res.json()).error, expected);
  }
});

test('translates a dialect prompt to English before generating', async () => {
  const res = await post('/api/jobs', { model: 'bytedance/seedance-1-lite', prompt: 'Dron terbe atah bendang', translate: true });
  assert.equal(res.status, 201);
  const { job } = await res.json();
  assert.equal(received.translations.at(-1).input.prompt, 'Dron terbe atah bendang');
  assert.equal(received.translations.at(-1).prefer, 'wait=60');
  assert.equal(received.predictions.at(-1).input.prompt, 'Drone flying over a rice field');
  assert.equal(job.prompt, 'Drone flying over a rice field');
  assert.equal(job.originalPrompt, 'Dron terbe atah bendang');
});

test('one picture makes many videos: several prompts, several variations each', async () => {
  const png = 'data:image/png;base64,' + Buffer.from('one-picture').toString('base64');
  const filesBefore = received.files;
  const predsBefore = received.predictions.length;
  const res = await post('/api/jobs', {
    model: 'bytedance/seedance-1-lite',
    prompts: ['zoom in', '  ', 'kucing menguap'],
    count: 2,
    seed: '10',
    translate: true,
    image: png,
  });
  assert.equal(res.status, 201);
  const body = await res.json();
  assert.equal(body.jobs.length, 4);
  assert.equal(body.failed, 0);
  assert.equal(received.files, filesBefore + 1, 'picture uploaded once');
  const sent = received.predictions.slice(predsBefore);
  assert.deepEqual(sent.map((p) => [p.input.prompt, p.input.seed]).sort(), [
    ['EN: kucing menguap', 10], ['EN: kucing menguap', 11], ['EN: zoom in', 10], ['EN: zoom in', 11],
  ]);
  assert.ok(sent.every((p) => p.input.image === `${process.env.REPLICATE_API_BASE}/files/f1`));
  const batchIds = new Set(body.jobs.map((j) => j.batchId));
  assert.equal(batchIds.size, 1);
  assert.ok([...batchIds][0]);

  // The same picture again is not uploaded a second time.
  await post('/api/jobs', { model: 'bytedance/seedance-1-lite', prompts: ['again'], image: png });
  assert.equal(received.files, filesBefore + 1);

  const { jobs } = await (await fetch(base + '/api/jobs')).json();
  assert.deepEqual(jobs.slice(1, 5).map((j) => j.originalPrompt), ['zoom in', 'zoom in', 'kucing menguap', 'kucing menguap']);
});

test('refuses more than 12 videos in one go', async () => {
  const before = received.predictions.length;
  let res = await post('/api/jobs', { model: 'bytedance/seedance-1-lite', prompts: ['a', 'b', 'c', 'd'], count: 4 }, { 'X-Lang': 'utara' });
  assert.equal(res.status, 400);
  assert.equal((await res.json()).error, 'Paling banyak 12 video sekali buat.');
  res = await post('/api/jobs', { model: 'bytedance/seedance-1-lite', prompts: ['a'], count: 5 });
  assert.equal(res.status, 400);
  res = await post('/api/jobs', { model: 'bytedance/seedance-1-lite', prompts: ['1', '2', '3', '4', '5', '6', '7'] });
  assert.equal(res.status, 400);
  assert.equal(received.predictions.length, before);
});

test('suggests different video ideas from one picture', async () => {
  const png = 'data:image/png;base64,' + Buffer.from('cat-photo').toString('base64');
  const res = await post('/api/suggest', { image: png, count: 3 });
  assert.equal(res.status, 200);
  const { prompts } = await res.json();
  assert.deepEqual(prompts, ['Kamera zoom perlahan ke arah kucing', 'Kucing menguap dan meregang', 'Hujan mula turun di luar tingkap']);
  const sent = received.suggestions.at(-1);
  assert.match(sent.prompt, /Give 3 ideas/);
  assert.equal(sent.image, `${process.env.REPLICATE_API_BASE}/files/f1`);
  const noImage = await post('/api/suggest', {}, { 'X-Lang': 'timur' });
  assert.equal(noImage.status, 400);
  assert.equal((await noImage.json()).error, 'Pileh gambar dulu.');
});

test('a token from the browser overrides the server token', async () => {
  await post('/api/jobs', { model: 'bytedance/seedance-1-lite', prompt: 'with header' }, { 'X-Replicate-Token': 'browser-token' });
  assert.equal(received.auth.at(-1), 'Bearer browser-token');
});

test('blocks path traversal outside public and video folders', async () => {
  for (const url of ['/../package.json', '/videos/../history.json', '/%2e%2e/src/server.js']) {
    const res = await fetch(base + url);
    assert.notEqual(res.status, 200, url);
  }
});
