// Voice tab against a fake ElevenLabs API (no real key, network or credits needed).
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { LANGS } = require('../public/i18n');

const MP3 = Buffer.from('fake-mp3-bytes');
const sent = [];
let subscriptionStatus = 200;

const fake = http.createServer((req, res) => {
  const json = (status, body) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };
  let body = '';
  req.on('data', (c) => (body += c));
  req.on('end', () => {
    if (req.url === '/v1/voices') {
      return json(200, {
        voices: [
          { voice_id: 'sarah1', name: 'Sarah', category: 'premade', labels: { language: 'en' }, preview_url: 'https://x/s.mp3' },
          { voice_id: 'ashraf1', name: 'Ashraf', category: 'professional', labels: { language: 'ms' } },
          { voice_id: 'mine1', name: 'Suara Saya', category: 'cloned', labels: { language: 'ms' } },
        ],
      });
    }
    if (req.url === '/v1/user/subscription') {
      if (subscriptionStatus !== 200) return json(subscriptionStatus, { detail: { status: 'missing_permissions' } });
      return json(200, { tier: 'free', character_count: 9000, character_limit: 10000 });
    }
    sent.push({ url: req.url, key: req.headers['xi-api-key'], body: JSON.parse(body) });
    if (req.url.includes('/broke1')) return json(401, { detail: { status: 'quota_exceeded', message: '5 credits remaining' } });
    if (req.url.includes('/ashraf1')) return json(402, { detail: { code: 'paid_plan_required', message: 'upgrade' } });
    res.writeHead(200, { 'Content-Type': 'audio/mpeg' });
    res.end(MP3);
  });
});

let app;
let base;
let dataDir;

test.before(async () => {
  await new Promise((r) => fake.listen(0, '127.0.0.1', r));
  dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'video-prop-voice-'));
  process.env.ELEVENLABS_API_BASE = `http://127.0.0.1:${fake.address().port}`;
  process.env.ELEVENLABS_API_KEY = 'eleven-key';
  process.env.DATA_DIR = dataDir;
  delete process.env.APP_PIN;
  app = require('../src/server').createServer();
  await new Promise((r) => app.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${app.address().port}`;
});

test.after(() => {
  app.close();
  fake.close();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

const post = (body, headers = {}) =>
  fetch(`${base}/api/speech`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });

test('lists Malay voices first and locks library voices on the free plan', async () => {
  const { voices, creditsLeft } = await (await fetch(`${base}/api/voices`)).json();
  assert.deepEqual(voices.map((v) => [v.name, v.malay, v.locked]), [
    ['Suara Saya', true, false], ['Sarah', false, false], ['Ashraf', true, true],
  ]);
  assert.equal(creditsLeft, 1000);
});

test('voices still load when the key may not read the plan', async () => {
  subscriptionStatus = 401;
  const res = await fetch(`${base}/api/voices`);
  subscriptionStatus = 200;
  const { voices, creditsLeft } = await res.json();
  assert.equal(voices.length, 3);
  assert.equal(creditsLeft, null);
});

test('makes a Malay clip with eleven_v4, saves, plays and deletes it', async () => {
  const res = await post({ text: ' [excited] Hang nak pi mana? ', voiceId: 'sarah1', voiceName: 'Sarah', stability: 0.3 });
  assert.equal(res.status, 201);
  const { clip } = await res.json();
  assert.deepEqual(sent.at(-1), {
    url: '/v1/text-to-speech/sarah1?output_format=mp3_44100_128',
    key: 'eleven-key',
    body: {
      text: '[excited] Hang nak pi mana?',
      model_id: 'eleven_v4',
      language_code: 'ms',
      voice_settings: { stability: 0.3, similarity_boost: 0.75 },
    },
  });
  const audio = await fetch(base + clip.audio);
  assert.equal(audio.headers.get('content-type'), 'audio/mpeg');
  assert.deepEqual(Buffer.from(await audio.arrayBuffer()), MP3);

  assert.equal((await (await fetch(`${base}/api/speech`)).json()).clips.length, 1);
  assert.equal((await fetch(`${base}/api/speech/${clip.id}`, { method: 'DELETE' })).status, 200);
  assert.equal((await fetch(base + clip.audio)).status, 404);
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dataDir, 'speech.json'), 'utf8')), []);
});

test('bad input is refused before any credits are used', async () => {
  const before = sent.length;
  for (const body of [{ text: ' ', voiceId: 'sarah1' }, { text: 'a'.repeat(5001), voiceId: 'sarah1' }, { text: 'x', voiceId: '../models' }, { text: 'x', voiceId: 'sarah1', stability: 9 }]) {
    assert.equal((await post(body)).status, 400);
  }
  assert.equal(sent.length, before);
});

test('ElevenLabs errors are explained and never look like a PIN problem', async () => {
  let res = await post({ text: 'x', voiceId: 'broke1' }, { 'X-Lang': 'utara' });
  assert.equal(res.status, 502);
  assert.equal((await res.json()).error, 'Kredit ElevenLabs tak cukup. 5 credits remaining');
  res = await post({ text: 'x', voiceId: 'ashraf1' });
  assert.equal(res.status, 502);
  assert.equal((await res.json()).code, 'e_voicePaid');
});

test('says so when the server has no key', async () => {
  process.env.ELEVENLABS_API_KEY = '';
  const res = await fetch(`${base}/api/voices`);
  process.env.ELEVENLABS_API_KEY = 'eleven-key';
  assert.equal(res.status, 503);
  assert.equal((await res.json()).code, 'e_voiceNoKey');
});

test('voice clips are locked behind the PIN', async () => {
  const { clip } = await (await post({ text: 'rahsia', voiceId: 'sarah1' })).json();
  process.env.APP_PIN = '1234';
  const statuses = await Promise.all([clip.audio, '/api/speech', '/api/voices'].map(async (u) => (await fetch(base + u)).status));
  delete process.env.APP_PIN;
  assert.deepEqual(statuses, [401, 401, 401]);
});

test('every dialect has every text key', () => {
  const keys = Object.keys(LANGS.ms).sort();
  for (const [code, dict] of Object.entries(LANGS)) assert.deepEqual(Object.keys(dict).sort(), keys, code);
});
