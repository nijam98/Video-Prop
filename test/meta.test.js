// Muse Video 2 through a fake Meta Model API. The fake refuses what the real one refuses.
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const VIDEO_BYTES = Buffer.from('muse-mp4-bytes');
const FIELDS = new Set(['model', 'prompt', 'reference_images', 'duration', 'ratio', 'resolution']);
const received = { videos: [], chats: [], auth: [], gets: 0 };
const videos = new Map(); // id -> { status, error }
let contentStatus = 200;

const fake = http.createServer((req, res) => {
  received.auth.push(req.headers.authorization);
  const json = (status, body) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };
  const fail = (status, message, code = null) => json(status, { error: { message, type: 'invalid_request_error', param: null, code } });
  let body = '';
  req.on('data', (c) => (body += c));
  req.on('end', () => {
    if (req.method === 'POST' && req.url === '/v1/chat/completions') {
      const chat = JSON.parse(body);
      received.chats.push(chat);
      const user = chat.messages[1].content;
      const content = Array.isArray(user) ? '["Wap naik perlahan", "Tangan angkat cawan"]' : `EN: ${user}`;
      return json(200, { choices: [{ message: { role: 'assistant', content } }] });
    }
    if (req.method === 'POST' && req.url === '/v1/videos') {
      const input = JSON.parse(body);
      const unknown = Object.keys(input).find((k) => !FIELDS.has(k));
      if (unknown) return fail(400, `Unknown field ${unknown}`);
      const images = (input.reference_images || []).length;
      for (const [, n] of input.prompt.matchAll(/@Image(\d+)/g)) if (Number(n) > images) return fail(400, `@Image${n} has no media`);
      if (input.prompt.includes('famous')) return fail(400, 'Reference refused', 'content_policy_violation');
      if (input.prompt.includes('no money')) return fail(402, 'Billing account issue');
      received.videos.push(input);
      const id = `video_${received.videos.length}`;
      videos.set(id, { status: 'queued' });
      return json(200, { id, object: 'video', status: 'queued', progress: 0, created_at: 1797465600 });
    }
    const m = req.url.match(/^\/v1\/videos\/(video_\d+)(\/content)?$/);
    if (req.method === 'GET' && m && m[2]) {
      if (contentStatus !== 200) return fail(contentStatus, 'try later');
      res.writeHead(200, { 'Content-Type': 'video/mp4' });
      return res.end(VIDEO_BYTES);
    }
    if (req.method === 'GET' && m) {
      received.gets += 1;
      return json(200, { id: m[1], ...videos.get(m[1]) });
    }
    res.writeHead(404).end();
  });
});

let app;
let base;
let dataDir;
let clock = 0; // moved forward to pass the 10 second wait between checks
const realNow = Date.now;

test.before(async () => {
  await new Promise((r) => fake.listen(0, '127.0.0.1', r));
  dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'video-prop-meta-'));
  process.env.META_API_BASE = `http://127.0.0.1:${fake.address().port}/v1`;
  process.env.META_API_KEY = 'LLM_server';
  process.env.REPLICATE_API_BASE = 'http://127.0.0.1:9/v1';
  process.env.REPLICATE_API_TOKEN = '';
  process.env.APP_PIN = '';
  process.env.DATA_DIR = dataDir;
  Date.now = () => realNow() + clock;
  const { createServer } = require('../src/server');
  app = createServer();
  await new Promise((r) => app.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${app.address().port}`;
});

test.after(() => {
  Date.now = realNow;
  app.close();
  fake.close();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

const post = (url, body, headers = {}) =>
  fetch(base + url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
const get = async (id) => {
  clock += 11000;
  return (await (await fetch(`${base}/api/jobs/${id}`)).json()).job;
};
const picture = (name) => 'data:image/jpeg;base64,' + Buffer.from(name).toString('base64');

test('Muse is offered first, with its price', async () => {
  const { models, serverKeys } = await (await fetch(base + '/api/config')).json();
  assert.deepEqual(serverKeys, { meta: true, replicate: false });
  assert.equal(models[0].id, 'muse-video-2.0');
  assert.equal(models[0].pricePerSecond, 0.08);
  for (const m of models) {
    assert.ok(m.durations.includes(m.defaults.duration), m.id);
    if (m.resolutions.length) assert.ok(m.resolutions.includes(m.defaults.resolution), m.id);
    assert.match(m.priceUrl, /^https:/);
  }
});

test('makes a Muse video and saves it, asking Meta at most every 10 seconds', async () => {
  const res = await post('/api/jobs', { model: 'muse-video-2.0', prompt: 'a cat naps', aspectRatio: '9:16', duration: '6', negativePrompt: 'blur', seed: '4' });
  assert.equal(res.status, 201);
  const { job } = await res.json();
  assert.equal(job.status, 'starting');
  assert.equal(received.auth.at(-1), 'Bearer LLM_server');
  assert.deepEqual(received.videos.at(-1), { model: 'muse-video-2.0', prompt: 'a cat naps', ratio: '9:16', duration: 6, resolution: '720p' });

  videos.set(job.predictionId, { status: 'in_progress' });
  assert.equal((await get(job.id)).status, 'processing');
  const before = received.gets;
  await fetch(`${base}/api/jobs/${job.id}`);
  assert.equal(received.gets, before, 'second check straight away is not sent');

  // Saving fails once, then works on the next check.
  videos.set(job.predictionId, { status: 'completed', completed_at: 1797465655 });
  contentStatus = 503;
  let saved = await get(job.id);
  assert.equal(saved.video, null);
  assert.equal(saved.errorCode, 'e_downloadRetry');
  contentStatus = 200;
  saved = await get(job.id);
  assert.equal(saved.video, `/videos/${job.id}.mp4`);
  assert.equal(saved.errorCode, null);
  assert.equal(saved.completedAt, '2026-12-17T00:00:55.000Z');
  assert.deepEqual(Buffer.from(await (await fetch(base + saved.video)).arrayBuffer()), VIDEO_BYTES);
});

test('sends the start image and references in order, and keeps pictures out of the history', async () => {
  const res = await post('/api/jobs', {
    model: 'muse-video-2.0',
    prompt: 'dia minum kopi',
    translate: true,
    realStyle: true,
    image: picture('start'),
    references: [picture('front'), picture('side')],
    referenceLabel: 'wanita bertudung merah',
  });
  assert.equal(res.status, 201);
  const { job } = await res.json();
  const sent = received.videos.at(-1);
  assert.deepEqual(sent.reference_images, [picture('start'), picture('front'), picture('side')].map((image_url) => ({ image_url })));
  const [first, refs, scene] = sent.prompt.split('\n');
  assert.equal(first, 'Open directly on @Image1 as the first frame.');
  assert.match(refs, /^References: @Image2 and @Image3 show wanita bertudung merah\./);
  assert.match(scene, /^EN: dia minum kopi\. The video looks like genuine unedited footage/);
  assert.match(scene, /recorded on location\.$/);
  assert.equal(received.chats.at(-1).model, 'muse-ember-1.1');
  // The card shows the person's idea, without the added style text.
  assert.equal(job.originalPrompt, 'dia minum kopi');
  assert.equal(job.prompt, 'EN: dia minum kopi');
  assert.equal(job.references, 2);
  assert.doesNotMatch(fs.readFileSync(path.join(dataDir, 'history.json'), 'utf8'), /base64/);
});

test('references work without a start image, and there is a limit', async () => {
  await post('/api/jobs', { model: 'muse-video-2.0', prompt: 'x', references: [picture('only')] });
  assert.match(received.videos.at(-1).prompt, /^References: @Image1 shows the main subject\./);
  const res = await post('/api/jobs', { model: 'muse-video-2.0', prompt: 'x', references: Array(6).fill(picture('a')) }, { 'X-Lang': 'utara' });
  assert.equal(res.status, 400);
  assert.equal((await res.json()).error, 'Paling banyak 5 gambaq rujukan.');
});

test('explains blocked videos, billing problems and missing keys', async () => {
  const { job } = await (await post('/api/jobs', { model: 'muse-video-2.0', prompt: 'x' })).json();
  videos.set(job.predictionId, { status: 'failed', error: { code: 'content_policy_violation', message: 'Blocked', retryable: false } });
  const failed = await get(job.id);
  assert.equal(failed.status, 'failed');
  assert.equal(failed.errorCode, 'e_blocked');

  let res = await post('/api/jobs', { model: 'muse-video-2.0', prompt: 'famous person' });
  assert.equal(res.status, 400);
  assert.match((await res.json()).error, /^Meta: Disekat oleh semakan keselamatan/);
  res = await post('/api/jobs', { model: 'muse-video-2.0', prompt: 'no money' });
  assert.match((await res.json()).error, /kredit Meta tidak mencukupi/);
  res = await post('/api/jobs', { model: 'google/veo-3.1', prompt: 'x' });
  assert.equal(res.status, 401);
  assert.match((await res.json()).error, /Replicate/);
});

test('a running Muse video cannot be cancelled, and says so', async () => {
  const { job } = await (await post('/api/jobs', { model: 'muse-video-2.0', prompt: 'x' })).json();
  const res = await post(`/api/jobs/${job.id}/cancel`, {});
  assert.equal(res.status, 409);
  assert.match((await res.json()).error, /tidak boleh dibatalkan/);
  assert.equal((await get(job.id)).status, 'starting');
});

test('suggests ideas with the Meta key, even for a Replicate model', async () => {
  for (const model of ['muse-video-2.0', 'google/veo-3.1']) {
    const res = await post('/api/suggest', { model, image: picture('cup'), count: 2 }, { 'X-Meta-Key': 'LLM_phone' });
    assert.deepEqual((await res.json()).prompts, ['Wap naik perlahan', 'Tangan angkat cawan']);
    assert.equal(received.auth.at(-1), 'Bearer LLM_phone');
    assert.deepEqual(received.chats.at(-1).messages[1].content[1], { type: 'image_url', image_url: { url: picture('cup') } });
  }
});
