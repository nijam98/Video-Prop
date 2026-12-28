// PIN lock: only the owner can use the app.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

let app;
let base;
let dataDir;

test.before(async () => {
  dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'video-prop-pin-'));
  process.env.DATA_DIR = dataDir;
  process.env.APP_PIN = '4821';
  process.env.REPLICATE_API_TOKEN = 'server-token';
  process.env.META_API_KEY = '';
  process.env.REPLICATE_API_BASE = 'http://127.0.0.1:9/v1';
  fs.mkdirSync(path.join(dataDir, 'videos'), { recursive: true });
  fs.writeFileSync(path.join(dataDir, 'videos', 'a.mp4'), 'video');
  const { createServer } = require('../src/server');
  app = createServer();
  await new Promise((r) => app.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${app.address().port}`;
});

test.after(() => {
  app.close();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

const login = (pin, lang = 'ms') =>
  fetch(base + '/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Lang': lang }, body: JSON.stringify({ pin }) });

test('page loads but the API and videos need the PIN', async () => {
  assert.equal((await fetch(base + '/')).status, 200);
  assert.deepEqual(await (await fetch(base + '/api/session')).json(), { authRequired: true, authed: false });
  const res = await fetch(base + '/api/jobs', { headers: { 'X-Lang': 'utara' } });
  assert.equal(res.status, 401);
  assert.deepEqual(await res.json(), { error: 'Masuk guna PIN dulu.', code: 'e_unauthorized' });
  assert.equal((await fetch(base + '/videos/a.mp4')).status, 401);
});

test('the right PIN gives a session cookie that unlocks everything', async () => {
  const res = await login('4821');
  assert.equal(res.status, 200);
  const cookie = res.headers.get('set-cookie');
  assert.match(cookie, /HttpOnly/);
  assert.match(cookie, /SameSite=Strict/);
  const session = cookie.split(';')[0];
  assert.equal((await fetch(base + '/api/jobs', { headers: { cookie: session } })).status, 200);
  assert.equal((await fetch(base + '/videos/a.mp4', { headers: { cookie: session } })).status, 200);
  const forged = session.replace(/.$/, (c) => (c === '0' ? '1' : '0'));
  assert.equal((await fetch(base + '/api/jobs', { headers: { cookie: forged } })).status, 401);
});

test('wrong PINs are refused and lock out after five tries', async () => {
  for (let i = 0; i < 5; i++) {
    const res = await login('0000', 'timur');
    assert.equal(res.status, 401);
    assert.equal((await res.json()).error, 'PIN saloh.');
  }
  const locked = await login('4821', 'selatan');
  assert.equal(locked.status, 429);
  assert.match((await locked.json()).error, /Banyak sangat cube dah. Tunggu 15 minit./);
});
