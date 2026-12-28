// Auto post: connected accounts, the list of posts, and the worker that sends each one
// when its time comes and its video is ready. Everything is kept in JSON files in DATA_DIR,
// so scheduled posts survive a restart (as long as DATA_DIR does).

const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { Transform } = require('node:stream');
const { pipeline } = require('node:stream/promises');
const { HttpError, SocialError } = require('./errors');
const { platforms } = require('./platforms');
const { videoInfo } = require('./mp4');
const { CAPTION_MAX, captionLength } = require('../public/limits');

const MAX_UPLOAD = 300 * 1000 * 1000;
const MAX_TRIES = 4; // the first try plus three automatic ones
const GIVE_UP_MS = 60 * 60000; // a platform still "processing" after an hour is reported as failed
const CONNECT_MS = 15 * 60000;
const MEDIA_MS = 24 * 3600000;
const BUSY = new Set(['sending', 'processing']);
const TIKTOK_PRIVACY = ['DRAFT', 'PUBLIC_TO_EVERYONE', 'MUTUAL_FOLLOW_FRIENDS', 'FOLLOWER_OF_CREATOR', 'SELF_ONLY'];

// The https address platforms use to reach this app. Render provides its own.
function publicUrl() {
  const url = (process.env.PUBLIC_URL || process.env.RENDER_EXTERNAL_URL || '').trim().replace(/\/+$/, '');
  return /^https:\/\/[^/]+/.test(url) ? url : null;
}

// hooks: { dataDir, videoDir, findJob(id), refreshJob(job), mediaKey }
function createSocial({ dataDir, videoDir, findJob, refreshJob, mediaKey }) {
  const ACCOUNTS_FILE = path.join(dataDir, 'accounts.json');
  const POSTS_FILE = path.join(dataDir, 'posts.json');
  let accounts = read(ACCOUNTS_FILE, {});
  let posts = read(POSTS_FILE, []);
  let chain = Promise.resolve();

  function read(file, fallback) {
    let text;
    try {
      text = fs.readFileSync(file, 'utf8');
    } catch {
      return fallback;
    }
    try {
      return JSON.parse(text);
    } catch (err) {
      // Keep the damaged file instead of silently overwriting it.
      console.error(`Fail rosak: ${file}`, err.message);
      fs.renameSync(file, `${file}.rosak`);
      return fallback;
    }
  }

  function write(file, value) {
    const text = JSON.stringify(value, null, 2);
    const done = chain.then(async () => {
      await fsp.writeFile(`${file}.tmp`, text, { mode: 0o600 });
      await fsp.rename(`${file}.tmp`, file);
    });
    chain = done.catch((err) => console.error('Gagal simpan:', err));
    return done;
  }
  const saveAccounts = () => write(ACCOUNTS_FILE, accounts);
  const savePosts = () => write(POSTS_FILE, posts);

  // A post that was being sent when the app stopped may or may not have gone out.
  // Leave that for the person to check: sending it again could post it twice.
  for (const post of posts) {
    for (const target of Object.values(post.targets)) {
      if (target.status === 'sending') Object.assign(target, { status: 'failed', errorKey: 'se_unsure', errorDetail: null });
    }
  }
  const used = new Set(posts.map((p) => p.upload).filter(Boolean));
  for (const file of fs.readdirSync(videoDir)) {
    if (file.startsWith('up-') && !used.has(file)) fs.rmSync(path.join(videoDir, file), { force: true });
  }

  // ---------- accounts ----------

  const pending = new Map(); // state -> { platform, lang, expires }
  const refreshing = new Map(); // platform -> promise, so a one-time refresh token is used once

  function adapter(name) {
    if (!Object.hasOwn(platforms, name)) throw new HttpError(404, 'e_notFound');
    return platforms[name];
  }

  const redirectUri = (name) => `${publicUrl() || 'https://ALAMAT-APP-ANDA'}/oauth/${name}/callback`;

  function overview() {
    const out = {};
    for (const [name, p] of Object.entries(platforms)) {
      const a = accounts[name];
      out[name] = {
        configured: p.configured(),
        connected: Boolean(a),
        name: a && a.name,
        pageId: a && a.pages ? a.id : undefined,
        pages: a && a.pages ? a.pages.map(({ id, name: label }) => ({ id, name: label })) : undefined,
        redirectUri: redirectUri(name),
      };
    }
    return { hasPublicUrl: Boolean(publicUrl()), platforms: out };
  }

  function connectUrl(name, lang) {
    const p = adapter(name);
    if (!publicUrl()) throw new HttpError(400, 'e_noPublicUrl');
    if (!p.configured()) throw new HttpError(400, 'e_notConfigured');
    for (const [key, v] of pending) if (v.expires < Date.now()) pending.delete(key);
    const state = crypto.randomBytes(24).toString('hex');
    pending.set(state, { platform: name, lang, expires: Date.now() + CONNECT_MS });
    return p.authUrl({ redirectUri: redirectUri(name), state });
  }

  // The platform sends the person back here. The PIN cookie does not travel on that redirect,
  // so the unguessable one-time state is what proves the connection was started in this app.
  async function finishConnect(name, query) {
    const p = adapter(name);
    const state = query.get('state') || '';
    const entry = pending.get(state);
    pending.delete(state);
    if (!entry || entry.platform !== name || entry.expires < Date.now()) return { ok: false, key: 'e_connectExpired' };
    const { lang } = entry;
    if (!query.get('code')) return { ok: false, lang, key: 'e_connectDenied' };
    try {
      accounts[name] = await p.exchange(query.get('code').replace(/#_$/, ''), redirectUri(name));
      await saveAccounts();
      return { ok: true, lang, name: accounts[name].name };
    } catch (err) {
      if (!(err instanceof SocialError)) throw err;
      return { ok: false, lang, key: err.key, detail: err.detail };
    }
  }

  async function disconnect(name) {
    adapter(name);
    delete accounts[name];
    await saveAccounts();
  }

  async function choosePage(id) {
    const a = accounts.facebook;
    const page = a && a.pages.find((p) => p.id === String(id));
    if (!page) throw new HttpError(404, 'e_notFound');
    accounts.facebook = { ...page, pages: a.pages };
    await saveAccounts();
  }

  function refreshAccount(name) {
    if (!refreshing.has(name)) {
      const before = accounts[name];
      const run = async () => {
        try {
          const fresh = await platforms[name].refresh(before);
          // Do not bring back an account that was disconnected or replaced meanwhile.
          if (accounts[name] === before) accounts[name] = fresh;
        } catch (err) {
          if (accounts[name] === before) before.retryRefreshAt = Date.now() + 3600000;
          throw err;
        } finally {
          await saveAccounts();
        }
      };
      refreshing.set(name, run().finally(() => refreshing.delete(name)));
    }
    return refreshing.get(name);
  }

  // The account a post was made for. If another account has been connected since, the post
  // fails instead of quietly appearing in the wrong place.
  async function account(name, id = accounts[name] && accounts[name].id) {
    const a = accounts[name];
    if (!a) throw new SocialError('se_notConnected');
    if (a.id !== id) {
      const page = (a.pages || []).find((p) => p.id === id);
      if (!page) throw new SocialError('se_notConnected');
      return page;
    }
    if (platforms[name].needsRefresh(a)) {
      try {
        await refreshAccount(name);
      } catch (err) {
        if (a.expiresAt < Date.now()) {
          if (!err.retryable) err.key = 'se_reconnect';
          throw err;
        }
      }
    }
    if (!accounts[name]) throw new SocialError('se_notConnected');
    return accounts[name];
  }

  async function tiktokCreator() {
    return platforms.tiktok.creator(await account('tiktok'));
  }

  // ---------- videos ----------

  // A link to one video that works without the PIN for a day, because Threads and Facebook
  // download the video themselves.
  const sign = (exp, file) => crypto.createHmac('sha256', mediaKey).update(`media:${exp}:${file}`).digest('hex');

  function mediaUrl(file) {
    const exp = Date.now() + MEDIA_MS;
    return `${publicUrl()}/media/${exp}.${sign(exp, file)}/${file}`;
  }

  function mediaFile(pathname) {
    const m = /^\/media\/(\d+)\.([0-9a-f]{64})\/([\w-]+\.\w+)$/.exec(pathname);
    if (!m || Number(m[1]) < Date.now()) return null;
    const good = Buffer.from(sign(m[1], m[3]), 'hex');
    return crypto.timingSafeEqual(good, Buffer.from(m[2], 'hex')) ? m[3] : null;
  }

  async function saveUpload(req) {
    const ext = { 'video/mp4': '.mp4', 'video/quicktime': '.mov' }[(req.headers['content-type'] || '').split(';')[0]];
    if (!ext) throw new HttpError(400, 'e_videoType');
    if (Number(req.headers['content-length']) > MAX_UPLOAD) throw new HttpError(413, 'e_videoSize');
    const file = `up-${crypto.randomUUID()}${ext}`;
    const tmp = path.join(videoDir, `${file}.part`);
    let size = 0;
    const limit = new Transform({
      transform(chunk, _enc, cb) {
        size += chunk.length;
        cb(size > MAX_UPLOAD ? new HttpError(413, 'e_videoSize') : null, chunk);
      },
    });
    try {
      await pipeline(req, limit, fs.createWriteStream(tmp));
      const fh = await fsp.open(tmp);
      const head = Buffer.alloc(8);
      await fh.read(head, 0, 8, 0).finally(() => fh.close());
      if (!['ftyp', 'moov', 'mdat', 'wide', 'free'].includes(head.toString('latin1', 4, 8))) throw new HttpError(400, 'e_videoType');
      await fsp.rename(tmp, path.join(videoDir, file));
    } catch (err) {
      await fsp.rm(tmp, { force: true });
      throw err;
    }
    return { upload: file, video: `/videos/${file}` };
  }

  // The file for a post, or null while its AI video is still being made.
  async function readyFile(post) {
    if (post.upload) return path.join(videoDir, post.upload);
    let job = findJob(post.jobId);
    if (job && !job.video) job = await refreshJob(job);
    if (!job || job.status === 'failed' || job.status === 'canceled') throw new SocialError('se_videoMissing');
    if (job.video) return path.join(videoDir, path.basename(job.video));
    // Replicate deletes its copy after about an hour, so a day later it can never arrive.
    if (Date.parse(job.createdAt) < Date.now() - 24 * 3600000) throw new SocialError('se_videoMissing');
    return null;
  }

  // ---------- posts ----------

  const view = (post) => {
    const job = post.jobId && findJob(post.jobId);
    return { ...post, video: post.upload ? `/videos/${post.upload}` : (job && job.video) || null };
  };
  const list = () => posts.map(view);

  function find(id) {
    const post = posts.find((p) => p.id === id);
    if (!post) throw new HttpError(404, 'e_postNotFound');
    return post;
  }

  function tiktokOptions(o = {}) {
    // TikTok requires the person to choose who can see the post; there is no default.
    if (!TIKTOK_PRIVACY.includes(o.privacy)) throw new HttpError(400, 'e_tiktokPrivacy');
    const options = { privacy: o.privacy };
    for (const key of ['comment', 'duet', 'stitch', 'ownBrand', 'paidBrand']) options[key] = o[key] === true;
    if (options.paidBrand && options.privacy === 'SELF_ONLY') throw new HttpError(400, 'e_paidPrivate');
    return options;
  }

  async function create(body) {
    const names = [...new Set(Array.isArray(body.platforms) ? body.platforms.map(String) : [])];
    if (!names.length) throw new HttpError(400, 'e_noPlatform');
    const caption = String(body.caption || '').trim();
    const label = { tiktok: 'TikTok', threads: 'Threads', facebook: 'Facebook' };

    let jobId;
    let upload;
    if (body.jobId) {
      const job = findJob(body.jobId);
      if (!job || job.status === 'failed' || job.status === 'canceled') throw new HttpError(404, 'e_jobNotFound');
      jobId = job.id;
    } else if (body.upload) {
      upload = String(body.upload);
      if (!/^up-[0-9a-f-]{36}\.(mp4|mov)$/.test(upload) || !fs.existsSync(path.join(videoDir, upload))) throw new HttpError(404, 'e_jobNotFound');
    } else if (!caption) throw new HttpError(400, 'e_emptyPost');

    const targets = {};
    for (const name of names) {
      const p = adapter(name);
      if (!accounts[name]) throw new HttpError(400, 'e_notConnected', { p: label[name] });
      if (p.needsVideo && !jobId && !upload) throw new HttpError(400, 'e_tiktokVideo');
      if (captionLength(name, caption) > CAPTION_MAX[name]) throw new HttpError(400, 'e_captionLong', { p: label[name], n: CAPTION_MAX[name] });
      targets[name] = { status: 'waiting', tries: 0, accountId: accounts[name].id, accountName: accounts[name].name, options: name === 'tiktok' ? tiktokOptions(body.tiktok) : undefined };
    }

    let scheduledAt = null;
    if (body.scheduledAt) {
      const time = Date.parse(body.scheduledAt);
      if (Number.isNaN(time) || time < Date.now() - 60000 || time > Date.now() + 366 * 86400000) throw new HttpError(400, 'e_badTime');
      scheduledAt = new Date(time).toISOString();
    }

    const post = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), scheduledAt, caption, ai: body.ai === true, jobId, upload, targets };
    posts.unshift(post);
    await savePosts();
    return view(post);
  }

  async function retry(id) {
    const post = find(id);
    for (const target of Object.values(post.targets)) {
      if (target.status !== 'failed') continue;
      Object.assign(target, { status: 'waiting', tries: 0, nextAt: 0, errorKey: null, errorDetail: null, ref: undefined });
    }
    await savePosts();
    return view(post);
  }

  async function remove(id) {
    const post = find(id);
    if (Object.values(post.targets).some((t) => BUSY.has(t.status))) throw new HttpError(409, 'e_postBusy');
    posts = posts.filter((p) => p !== post);
    await savePosts();
    if (post.upload && !posts.some((p) => p.upload === post.upload)) {
      await fsp.rm(path.join(videoDir, post.upload), { force: true });
    }
  }

  // True while deleting this AI video would break a post that has not finished.
  const usesJob = (jobId) =>
    posts.some((p) => p.jobId === jobId && Object.values(p.targets).some((t) => t.status === 'waiting' || BUSY.has(t.status)));

  // ---------- worker ----------

  function fail(target, err) {
    const known = err instanceof SocialError;
    if (!known) console.error(err);
    if (known && err.retryable && target.status === 'sending' && target.tries < MAX_TRIES) {
      Object.assign(target, { status: 'waiting', nextAt: Date.now() + target.tries * 60000 });
      return;
    }
    Object.assign(target, { status: 'failed', errorKey: known ? err.key : 'se_platform', errorDetail: known ? err.detail : err.message });
  }

  function apply(target, result) {
    if (result.state === 'processing') {
      if (target.status !== 'processing') Object.assign(target, { status: 'processing', since: Date.now(), checks: 0, ref: result.ref });
      target.checks += 1;
      target.nextAt = Date.now() + Math.min(60, 5 * 2 ** (target.checks - 1)) * 1000;
    } else {
      Object.assign(target, { status: result.state, url: result.url, finishedAt: new Date().toISOString() });
    }
  }

  async function send(post, name, target) {
    let file = null;
    if (post.jobId || post.upload) {
      try {
        file = await readyFile(post);
      } catch (err) {
        if (!(err instanceof SocialError)) {
          // Replicate could not be reached: the video is not lost, so ask again later.
          target.nextAt = Date.now() + 60000;
          return;
        }
        fail(target, err);
        return savePosts();
      }
      if (!file) {
        target.nextAt = Date.now() + 10000;
        return;
      }
    }
    if (!posts.includes(post)) return; // deleted while we were waiting for the video
    target.status = 'sending';
    target.tries += 1;
    await savePosts(); // before anything goes out, so a crash can never lead to posting twice
    try {
      if (file && !fs.existsSync(file)) throw new SocialError('se_videoMissing');
      const result = await platforms[name].start(await account(name, target.accountId), {
        file,
        info: file ? await videoInfo(file) : null,
        mediaUrl: file ? mediaUrl(path.basename(file)) : undefined,
        caption: post.caption,
        ai: post.ai,
        options: target.options || {},
      });
      apply(target, result);
    } catch (err) {
      fail(target, err);
    }
    await savePosts();
  }

  async function check(name, target) {
    try {
      apply(target, await platforms[name].check(await account(name, target.accountId), target.ref));
    } catch (err) {
      if (err instanceof SocialError && err.retryable) apply(target, { state: 'processing' });
      else fail(target, err);
    }
    if (target.status === 'processing' && Date.now() - target.since > GIVE_UP_MS) fail(target, new SocialError('se_timeout'));
    await savePosts();
  }

  const running = new Set(); // targets being worked on right now

  // One round: start everything that is due and check everything that is being processed.
  function tick() {
    const work = [];
    const now = Date.now();
    for (const post of posts) {
      if (post.scheduledAt && Date.parse(post.scheduledAt) > now) continue;
      for (const [name, target] of Object.entries(post.targets)) {
        if (running.has(target) || (target.nextAt || 0) > now) continue;
        const job = target.status === 'waiting' ? send(post, name, target) : target.status === 'processing' ? check(name, target) : null;
        if (!job) continue;
        running.add(target);
        work.push(job.catch((err) => console.error('Auto post:', err)).finally(() => running.delete(target)));
      }
    }
    // Keep Threads connected even when nothing is posted for weeks.
    const t = accounts.threads;
    if (t && platforms.threads.needsRefresh(t) && !((t.retryRefreshAt || 0) > now)) {
      work.push(refreshAccount('threads').catch((err) => console.error('Threads:', err.message)));
    }
    return Promise.all(work);
  }

  const timer = setInterval(tick, Number(process.env.SOCIAL_TICK_MS) || 5000);
  timer.unref();

  return {
    overview, connectUrl, finishConnect, disconnect, choosePage, tiktokCreator,
    saveUpload, mediaFile, list, create, retry, remove, usesJob, tick,
    stop: () => clearInterval(timer),
  };
}

module.exports = { createSocial, publicUrl };
