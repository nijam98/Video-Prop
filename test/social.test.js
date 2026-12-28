// Auto post against fake TikTok, Threads and Facebook servers (no real accounts or network).
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const calls = []; // { route, fields, headers, bytes }
const overrides = new Map(); // route -> (attempt) => [status, body] | 'drop' | undefined
const attempts = new Map();
let jobReady = false;
let fakeBase;

const replies = {
  // TikTok
  'POST /v2/oauth/token/': (f) => ({ access_token: f.grant_type === 'refresh_token' ? 'tt-2' : 'tt-1', refresh_token: f.grant_type === 'refresh_token' ? 'tr-2' : 'tr-1', expires_in: 7200, open_id: 'open1', scope: 'video.publish' }),
  'POST /v2/post/publish/creator_info/query/': () => ({ data: { creator_nickname: 'Kedai Kita', creator_username: 'kedaikita', privacy_level_options: ['PUBLIC_TO_EVERYONE', 'SELF_ONLY'], comment_disabled: false, duet_disabled: true, max_video_post_duration_sec: 300 }, error: { code: 'ok' } }),
  'POST /v2/post/publish/video/init/': () => ({ data: { publish_id: 'pub1', upload_url: `${fakeBase}/tt-upload` }, error: { code: 'ok' } }),
  'POST /v2/post/publish/inbox/video/init/': () => ({ data: { publish_id: 'draft1', upload_url: `${fakeBase}/tt-upload` }, error: { code: 'ok' } }),
  'PUT /tt-upload': () => ({}),
  'POST /v2/post/publish/status/fetch/': (f) => (f.publish_id === 'draft1' ? { data: { status: 'SEND_TO_USER_INBOX' }, error: { code: 'ok' } } : '{"data":{"status":"PUBLISH_COMPLETE","publicaly_available_post_id":[7321234567890123456]},"error":{"code":"ok"}}'),
  // Threads
  'POST /oauth/access_token': () => ({ access_token: 'th-short', user_id: 1 }),
  'GET /access_token': () => ({ access_token: 'th-long', expires_in: 5183944 }),
  'GET /v1.0/me': () => ({ id: '17841400000000001', username: 'kedaikita' }),
  'POST /v1.0/17841400000000001/threads': () => ({ id: '18000000000000001' }),
  'GET /v1.0/18000000000000001': () => ({ status: 'FINISHED' }),
  'POST /v1.0/17841400000000001/threads_publish': () => ({ id: '18000000000000002' }),
  'GET /v1.0/18000000000000002': () => ({ permalink: 'https://www.threads.com/@kedaikita/post/abc' }),
  // Facebook
  'GET /v27.0/oauth/access_token': (f) => ({ access_token: f.grant_type ? 'fb-long' : 'fb-short' }),
  'GET /v27.0/me/accounts': () => ({ data: [{ id: '111', name: 'Kedai Kita', access_token: 'page-1' }, { id: '222', name: 'Kedai Dua', access_token: 'page-2' }] }),
  'POST /v27.0/111/feed': () => ({ id: '111_9' }),
  'POST /v27.0/222/feed': () => ({ id: '222_9' }),
  'POST /v27.0/111/videos': () => ({ id: '900' }),
  'POST /v27.0/111/video_reels': (f) => (f.upload_phase === 'start' ? { video_id: '901', upload_url: `${fakeBase}/rupload/901` } : { success: true }),
  'POST /rupload/901': () => ({ success: true }),
  'GET /v27.0/900': () => ({ status: { video_status: 'ready' } }),
  'GET /v27.0/901': () => ({ status: { video_status: 'ready', publishing_phase: { status: 'complete' } } }),
  // Replicate
  'POST /r/models/bytedance/seedance-1-lite/predictions': () => ({ id: 'px', status: 'starting' }),
  'GET /r/predictions/px': () => (jobReady ? { id: 'px', status: 'succeeded', output: `${fakeBase}/out.mp4` } : { id: 'px', status: 'processing' }),
  'POST /r/models/anthropic/claude-4.5-haiku/predictions': () => ({ id: 'c', status: 'succeeded', output: ['"Jom singgah!\n', '#kedai"'] }),
};

const fake = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  const route = `${req.method} ${url.pathname}`;
  const chunks = [];
  req.on('data', (c) => chunks.push(c));
  req.on('end', () => {
    const raw = Buffer.concat(chunks);
    const type = req.headers['content-type'] || '';
    const fields = type.includes('json') ? JSON.parse(raw.toString() || '{}') : Object.fromEntries(type.includes('urlencoded') ? new URLSearchParams(raw.toString()) : url.searchParams);
    calls.push({ route, fields, headers: req.headers, bytes: raw.length });
    const n = (attempts.get(route) || 0) + 1;
    attempts.set(route, n);
    if (url.pathname === '/out.mp4') return res.end(mp4(720, 1280, 5));
    const special = overrides.get(route) && overrides.get(route)(n);
    if (special === 'drop') return req.socket.destroy();
    const [status, body] = special || (replies[route] ? [200, replies[route](fields)] : [404, { error: { message: `no ${route}` } }]);
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(typeof body === 'string' ? body : JSON.stringify(body));
  });
});

// The smallest MP4 that carries a size and a duration.
function mp4(width, height, seconds, { rotated = false, padding = 0 } = {}) {
  const box = (type, body) => {
    const head = Buffer.alloc(8);
    head.writeUInt32BE(body.length + 8);
    head.write(type, 4, 'latin1');
    return Buffer.concat([head, body]);
  };
  const mvhd = Buffer.alloc(100);
  mvhd.writeUInt32BE(1000, 12);
  mvhd.writeUInt32BE(seconds * 1000, 16);
  const tkhd = Buffer.alloc(84);
  tkhd.writeInt32BE(rotated ? 0 : 65536, 40);
  tkhd.writeUInt32BE(width * 65536, 76);
  tkhd.writeUInt32BE(height * 65536, 80);
  return Buffer.concat([box('ftyp', Buffer.from('isom0000')), box('mdat', Buffer.alloc(padding)), box('moov', Buffer.concat([box('mvhd', mvhd), box('trak', box('tkhd', tkhd))]))]);
}

let app;
let base;
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'video-prop-social-'));
process.env.DATA_DIR = dataDir; // server.js reads it when it is loaded
const { createServer } = require('../src/server');

async function startApp() {
  app = createServer();
  await new Promise((r) => app.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${app.address().port}`;
}

test.before(async () => {
  await new Promise((r) => fake.listen(0, '127.0.0.1', r));
  fakeBase = `http://127.0.0.1:${fake.address().port}`;
  Object.assign(process.env, {
    REPLICATE_API_TOKEN: 'server-token', REPLICATE_API_BASE: `${fakeBase}/r`, SOCIAL_TICK_MS: '3600000',
    TIKTOK_API_BASE: fakeBase, THREADS_API_BASE: fakeBase, FACEBOOK_API_BASE: fakeBase,
    TIKTOK_CLIENT_KEY: 'ck', TIKTOK_CLIENT_SECRET: 'cs', THREADS_APP_ID: 'ti', THREADS_APP_SECRET: 'ts',
    FACEBOOK_APP_ID: 'fi', FACEBOOK_APP_SECRET: 'fs', PUBLIC_URL: 'https://app.example/',
  });
  await startApp();
});

test.after(() => {
  app.close();
  fake.close();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

const send = async (method, url, body, headers = {}) => {
  const res = await fetch(base + url, { method, headers: { 'Content-Type': 'application/json', ...headers }, body: body && JSON.stringify(body) });
  return { status: res.status, body: await res.json() };
};
const post = (url, body, headers) => send('POST', url, body || {}, headers);
const uploadBytes = async (bytes, type = 'video/mp4') => {
  const res = await fetch(base + '/api/uploads', { method: 'POST', headers: { 'Content-Type': type }, body: bytes });
  return { status: res.status, body: await res.json() };
};
const getPost = async (id) => (await send('GET', '/api/posts')).body.posts.find((p) => p.id === id);
const callsTo = (route) => calls.filter((c) => c.route === route);

// Move the app's own clock forward until a post has settled.
async function settle(t, id, rounds = 12) {
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() });
  for (let i = 0; i < rounds; i++) {
    await app.social.tick();
    const p = await getPost(id);
    if (Object.values(p.targets).every((x) => ['done', 'draft', 'failed'].includes(x.status))) break;
    await new Promise((r) => setTimeout(r, 20));
    t.mock.timers.tick(65000);
  }
  t.mock.timers.reset();
  return getPost(id);
}

async function connect(name) {
  const { body } = await post(`/api/social/${name}/connect`);
  const state = new URL(body.url).searchParams.get('state');
  return fetch(`${base}/oauth/${name}/callback?code=abc&state=${state}`);
}

test('connects all three accounts and never shows their tokens', async () => {
  const { body } = await post('/api/social/tiktok/connect');
  const url = new URL(body.url);
  assert.equal(url.origin + url.pathname, 'https://www.tiktok.com/v2/auth/authorize/');
  assert.equal(url.searchParams.get('redirect_uri'), 'https://app.example/oauth/tiktok/callback');

  for (const name of ['tiktok', 'threads', 'facebook']) assert.equal((await connect(name)).status, 200, name);
  const overview = await send('GET', '/api/social');
  assert.equal(overview.body.platforms.tiktok.name, 'Kedai Kita');
  assert.equal(overview.body.platforms.threads.name, '@kedaikita');
  assert.deepEqual(overview.body.platforms.facebook.pages, [{ id: '111', name: 'Kedai Kita' }, { id: '222', name: 'Kedai Dua' }]);
  assert.doesNotMatch(JSON.stringify(overview.body), /tt-1|tr-1|th-long|page-1|"cs"/);
  assert.equal(fs.statSync(path.join(dataDir, 'accounts.json')).mode & 0o777, 0o600);
});

test('a connection link works once, and a made-up one never does', async () => {
  const { body } = await post('/api/social/threads/connect');
  const state = new URL(body.url).searchParams.get('state');
  assert.equal((await fetch(`${base}/oauth/facebook/callback?code=x&state=${state}`)).status, 400);
  assert.equal((await fetch(`${base}/oauth/threads/callback?code=x&state=${state}`)).status, 400);
  assert.equal((await fetch(`${base}/oauth/threads/callback?code=x&state=guess`)).status, 400);
});

test('posts one upright video everywhere, with the right settings for each platform', async (t) => {
  const { body: up } = await uploadBytes(mp4(1080, 1920, 8));
  const { status, body } = await post('/api/posts', {
    platforms: ['tiktok', 'threads', 'facebook'], caption: 'Jom singgah 🎉', ai: true, upload: up.upload,
    tiktok: { privacy: 'SELF_ONLY', comment: true },
  });
  assert.equal(status, 201);
  const done = await settle(t, body.post.id);
  assert.deepEqual(Object.values(done.targets).map((x) => [x.status, x.url]), [
    ['done', 'https://www.tiktok.com/@kedaikita/video/7321234567890123456'],
    ['done', 'https://www.threads.com/@kedaikita/post/abc'],
    ['done', 'https://www.facebook.com/reel/901'],
  ]);

  const size = mp4(1080, 1920, 8).length;
  const init = callsTo('POST /v2/post/publish/video/init/').at(-1).fields;
  assert.deepEqual(init.post_info, {
    title: 'Jom singgah 🎉', privacy_level: 'SELF_ONLY', disable_comment: false, disable_duet: true, disable_stitch: true,
    brand_organic_toggle: false, brand_content_toggle: false, is_aigc: true,
  });
  assert.deepEqual(init.source_info, { source: 'FILE_UPLOAD', video_size: size, chunk_size: size, total_chunk_count: 1 });
  const put = callsTo('PUT /tt-upload').at(-1);
  assert.equal(put.headers['content-range'], `bytes 0-${size - 1}/${size}`);
  assert.equal(put.bytes, size);

  const container = callsTo('POST /v1.0/17841400000000001/threads').at(-1).fields;
  assert.equal(container.media_type, 'VIDEO');
  assert.equal(container.is_made_with_ai, 'true');
  const reel = callsTo('POST /v27.0/111/video_reels').at(-1).fields;
  assert.equal(reel.is_ai_generated, 'true');
  assert.equal(reel.video_state, 'PUBLISHED');
  assert.equal(callsTo('POST /rupload/901').at(-1).headers.file_size, String(size));

  // Threads downloads the video from us: that link works without the PIN, a changed one does not.
  const link = new URL(container.video_url);
  assert.equal(link.origin, 'https://app.example');
  assert.equal((await fetch(base + link.pathname)).status, 200);
  assert.equal((await fetch(base + link.pathname.replace(/\.(.)/, (m, c) => `.${c === '0' ? '1' : '0'}`))).status, 404);
  assert.equal((await fetch(base + link.pathname.replace(/\d+\./, '1.'))).status, 404);
});

test('sends a big TikTok video in pieces, and TikTok drafts to the inbox', async (t) => {
  const file = mp4(1280, 720, 8, { padding: 70 * 1000 * 1000 });
  const { body: up } = await uploadBytes(file);
  const before = callsTo('PUT /tt-upload').length;
  const { body } = await post('/api/posts', { platforms: ['tiktok'], caption: 'x', upload: up.upload, tiktok: { privacy: 'DRAFT' } });
  assert.equal((await settle(t, body.post.id)).targets.tiktok.status, 'draft');
  const { source_info, post_info } = callsTo('POST /v2/post/publish/inbox/video/init/').at(-1).fields;
  assert.equal(post_info, undefined);
  assert.equal(source_info.total_chunk_count, 2);
  const puts = callsTo('PUT /tt-upload').slice(before);
  assert.deepEqual(puts.map((c) => c.headers['content-range']), [`bytes 0-31999999/${file.length}`, `bytes 32000000-${file.length - 1}/${file.length}`]);
  assert.equal(puts[0].bytes + puts[1].bytes, file.length);
});

test('a wide video goes to Facebook as a normal video, text goes to the feed', async (t) => {
  const { body: up } = await uploadBytes(mp4(1280, 720, 8));
  let { body } = await post('/api/posts', { platforms: ['facebook'], caption: 'lebar', upload: up.upload });
  assert.equal((await settle(t, body.post.id)).targets.facebook.url, 'https://www.facebook.com/111/videos/900');
  assert.match(callsTo('POST /v27.0/111/videos').at(-1).fields.file_url, /^https:\/\/app\.example\/media\//);
  ({ body } = await post('/api/posts', { platforms: ['facebook', 'threads'], caption: 'teks sahaja' }));
  const p = await settle(t, body.post.id);
  assert.equal(p.targets.facebook.status, 'done');
  assert.equal(callsTo('POST /v1.0/17841400000000001/threads').at(-1).fields.media_type, 'TEXT');
});

test('phone videos filmed upright count as upright', async () => {
  const { videoInfo } = require('../src/mp4');
  const { fitsReel } = require('../src/platforms');
  const file = path.join(dataDir, 'phone.mp4');
  fs.writeFileSync(file, mp4(1920, 1080, 10, { rotated: true }));
  assert.deepEqual(await videoInfo(file), { duration: 10, width: 1080, height: 1920 });
  assert.equal(fitsReel(await videoInfo(file)), true);
  fs.writeFileSync(file, 'not a video at all, just some text');
  assert.equal(fitsReel(await videoInfo(file)), false);
});

test('a scheduled post waits for its time', async (t) => {
  const before = callsTo('POST /v27.0/111/feed').length;
  const { body } = await post('/api/posts', { platforms: ['facebook'], caption: 'esok', scheduledAt: new Date(Date.now() + 3600000).toISOString() });
  await app.social.tick();
  assert.equal(callsTo('POST /v27.0/111/feed').length, before);
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() + 3601000 });
  await app.social.tick();
  t.mock.timers.reset();
  assert.equal(callsTo('POST /v27.0/111/feed').length, before + 1);
  assert.equal((await getPost(body.post.id)).targets.facebook.status, 'done');
});

test('a post waits for its AI video, which cannot be deleted meanwhile', async (t) => {
  const { body: made } = await post('/api/jobs', { model: 'bytedance/seedance-1-lite', prompt: 'kucing' });
  const { body } = await post('/api/posts', { platforms: ['facebook'], caption: 'kucing', jobId: made.job.id });
  await app.social.tick();
  assert.equal((await getPost(body.post.id)).targets.facebook.status, 'waiting');
  assert.equal((await send('DELETE', `/api/jobs/${made.job.id}`)).status, 409);
  jobReady = true;
  const done = await settle(t, body.post.id);
  assert.equal(done.targets.facebook.status, 'done');
  assert.equal(done.video, `/videos/${made.job.id}.mp4`);
  assert.equal((await send('DELETE', `/api/jobs/${made.job.id}`)).status, 200);
});

test('tries again by itself when nothing went out, but never when it might have', async (t) => {
  const route = 'POST /v1.0/17841400000000001/threads';
  const from = attempts.get(route);
  overrides.set(route, (n) => (n === from + 1 ? [503, { error: { message: 'busy' } }] : undefined));
  let { body } = await post('/api/posts', { platforms: ['threads'], caption: 'cuba' });
  let p = await settle(t, body.post.id);
  assert.equal(p.targets.threads.status, 'done');
  assert.equal(attempts.get(route), from + 2);

  const feed = 'POST /v27.0/111/feed';
  const fed = attempts.get(feed);
  overrides.set(feed, (n) => (n === fed + 1 ? 'drop' : undefined));
  ({ body } = await post('/api/posts', { platforms: ['facebook'], caption: 'putus' }));
  p = await settle(t, body.post.id);
  assert.equal(p.targets.facebook.status, 'failed');
  assert.equal(p.targets.facebook.errorKey, 'se_unsure');
  assert.equal(attempts.get(feed), fed + 1);
  // The person has checked and asks for it again.
  await post(`/api/posts/${p.id}/retry`);
  assert.equal((await settle(t, p.id)).targets.facebook.status, 'done');
});

test('explains the limits of a TikTok app that has not been reviewed', async (t) => {
  overrides.set('POST /v2/post/publish/video/init/', () => [403, { error: { code: 'unaudited_client_can_only_post_to_private_accounts', message: 'review' } }]);
  const { body: up } = await uploadBytes(mp4(1080, 1920, 8));
  const { body } = await post('/api/posts', { platforms: ['tiktok'], caption: 'x', upload: up.upload, tiktok: { privacy: 'PUBLIC_TO_EVERYONE' } });
  assert.equal((await settle(t, body.post.id)).targets.tiktok.errorKey, 'se_unaudited');
  overrides.clear();
});

test('renews an expired TikTok token once and keeps the new refresh token', async (t) => {
  const before = callsTo('POST /v2/oauth/token/').length;
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() + 3 * 3600000 });
  await Promise.all([send('GET', '/api/social/tiktok/creator'), send('GET', '/api/social/tiktok/creator')]);
  t.mock.timers.reset();
  assert.deepEqual(callsTo('POST /v2/oauth/token/').slice(before).map((c) => c.fields.refresh_token), ['tr-1']);
  assert.equal(callsTo('POST /v2/post/publish/creator_info/query/').at(-1).headers.authorization, 'Bearer tt-2');
  assert.equal(JSON.parse(fs.readFileSync(path.join(dataDir, 'accounts.json'))).tiktok.refreshToken, 'tr-2');
});

test('a scheduled post stays with the Page it was made for', async (t) => {
  const { body } = await post('/api/posts', { platforms: ['facebook'], caption: 'page satu', scheduledAt: new Date(Date.now() + 1000).toISOString() });
  const changed = await post('/api/social/facebook/page', { id: '222' });
  assert.equal(changed.body.platforms.facebook.name, 'Kedai Dua');
  const before = callsTo('POST /v27.0/222/feed').length;
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() + 5000 });
  await app.social.tick();
  t.mock.timers.reset();
  assert.equal((await getPost(body.post.id)).targets.facebook.url, 'https://www.facebook.com/111_9');
  assert.equal(callsTo('POST /v27.0/222/feed').length, before);
  await post('/api/social/facebook/page', { id: '111' });
});

test('refuses posts that cannot work', async () => {
  const cases = [
    [{ platforms: [], caption: 'x' }, 'e_noPlatform'],
    [{ platforms: ['threads'], caption: '  ' }, 'e_emptyPost'],
    [{ platforms: ['tiktok'], caption: 'x', tiktok: { privacy: 'DRAFT' } }, 'e_tiktokVideo'],
    [{ platforms: ['threads'], caption: 'a'.repeat(501) }, 'e_captionLong'],
    [{ platforms: ['threads'], caption: '🎉'.repeat(126) }, 'e_captionLong'],
    [{ platforms: ['facebook'], caption: 'x', scheduledAt: '2020-01-01T00:00:00Z' }, 'e_badTime'],
    [{ platforms: ['facebook'], caption: 'x', upload: '../secret.key' }, 'e_jobNotFound'],
    [{ platforms: ['constructor'], caption: 'x' }, 'e_notFound'],
  ];
  for (const [body, code] of cases) assert.equal((await post('/api/posts', body)).body.code, code);
  const { body: up } = await uploadBytes(mp4(720, 1280, 5));
  const video = { platforms: ['tiktok'], upload: up.upload };
  assert.equal((await post('/api/posts', video)).body.code, 'e_tiktokPrivacy');
  assert.equal((await post('/api/posts', { ...video, tiktok: { privacy: 'SELF_ONLY', paidBrand: true } })).body.code, 'e_paidPrivate');
  assert.equal((await uploadBytes(Buffer.from('hello, I am text'))).body.code, 'e_videoType');
  assert.equal((await uploadBytes(mp4(1, 1, 1), 'text/plain')).body.code, 'e_videoType');
});

test('another website cannot post through the app', async () => {
  const body = { platforms: ['facebook'], caption: 'spam' };
  assert.equal((await post('/api/posts', body, { Origin: 'https://evil.example' })).status, 403);
  assert.equal((await post('/api/posts', { platforms: [] }, { Origin: 'https://app.example' })).status, 400);
  assert.equal((await post('/api/posts', { platforms: [] }, { Origin: base })).status, 400);
});

test('writes a caption with AI', async () => {
  assert.equal((await post('/api/caption', { about: 'kucing comel' })).body.caption, 'Jom singgah!\n#kedai');
  assert.equal((await post('/api/caption', {})).body.code, 'e_captionAbout');
});

test('after a restart, scheduled posts stay and an interrupted one is not sent twice', async () => {
  const { body } = await post('/api/posts', { platforms: ['facebook'], caption: 'nanti', scheduledAt: new Date(Date.now() + 3600000).toISOString() });
  const file = path.join(dataDir, 'posts.json');
  const saved = JSON.parse(fs.readFileSync(file));
  saved.push({ id: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', createdAt: new Date().toISOString(), caption: 'separuh', targets: { facebook: { status: 'sending', tries: 1 } } });
  await new Promise((r) => { app.close(r); app.closeAllConnections(); });
  fs.writeFileSync(file, JSON.stringify(saved));
  await startApp();
  const feed = callsTo('POST /v27.0/111/feed').length;
  await app.social.tick();
  assert.equal((await getPost('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa')).targets.facebook.errorKey, 'se_unsure');
  assert.equal((await getPost(body.post.id)).targets.facebook.status, 'waiting');
  assert.equal(callsTo('POST /v27.0/111/feed').length, feed);
  assert.equal((await send('DELETE', `/api/posts/${body.post.id}`)).status, 200);
});

test('every message exists in all four dialects', () => {
  const { LANGS } = require('../public/i18n');
  const keys = Object.keys(LANGS.ms).sort();
  for (const [lang, dict] of Object.entries(LANGS)) assert.deepEqual(Object.keys(dict).sort(), keys, lang);
});
