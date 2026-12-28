// One adapter per platform. Each has the same shape:
//   configured()                     is the developer app filled in?
//   authUrl({ redirectUri, state })  where to send the person to allow access
//   exchange(code, redirectUri)      -> account to store
//   needsRefresh(account) / refresh(account)
//   start(account, post)             -> { state: 'processing', ref } or { state: 'done', url }
//   check(account, ref)              -> { state: 'processing' | 'done' | 'draft', url }
//
// Docs: developers.tiktok.com/doc/content-posting-api-reference-direct-post
//       developers.facebook.com/docs/threads/posts
//       developers.facebook.com/docs/video-api/guides/reels-publishing

const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const https = require('node:https');
const { SocialError } = require('./errors');

const env = (name) => (process.env[name] || '').trim();
const base = (name, fallback) => (env(name) || fallback).replace(/\/$/, '');
const TIKTOK_API = () => base('TIKTOK_API_BASE', 'https://open.tiktokapis.com');
const THREADS_API = () => base('THREADS_API_BASE', 'https://graph.threads.com');
const FACEBOOK_API = () => base('FACEBOOK_API_BASE', 'https://graph.facebook.com');
const GRAPH = 'v27.0';
const DAY = 86400000;
const VIDEO_TYPES = { '.mp4': 'video/mp4', '.mov': 'video/quicktime', '.webm': 'video/webm' };

// ---------- HTTP ----------

// Post ids are bigger than JavaScript's safe integers, so keep long numbers as text.
function parseJson(text) {
  try {
    return JSON.parse(text.replace(/([:[,]\s*)(\d{16,})(?=\s*[,}\]])/g, '$1"$2"'));
  } catch {
    try {
      return JSON.parse(text);
    } catch {
      return {};
    }
  }
}

function platformError(status, body) {
  // TikTok: { error: { code, message } } or, for tokens, { error, error_description }.
  // Meta: { error: { code: 190, message } } or, for Threads tokens, { error_message }.
  const e = body.error;
  const code = e && typeof e === 'object' ? e.code : e;
  const message = (e && typeof e === 'object' && (e.error_user_msg || e.message)) || body.error_description || body.error_message;
  const detail = [message, typeof code === 'string' && code !== message ? `(${code})` : ''].filter(Boolean).join(' ') || `HTTP ${status}`;
  let key = 'se_platform';
  if (code === 'unaudited_client_can_only_post_to_private_accounts') key = 'se_unaudited';
  else if (code === 'spam_risk_too_many_posts' || code === 'spam_risk_too_many_pending_share' || code === 'reached_active_user_cap') key = 'se_limit';
  else if (['access_token_invalid', 'scope_not_authorized', 'invalid_grant'].includes(code) || Number(code) === 190) key = 'se_reconnect';
  const retryable = status === 429 || status >= 500 || code === 'rate_limit_exceeded' || (typeof e === 'object' && e !== null && e.is_transient === true);
  return new SocialError(key, detail, { retryable, status });
}

const networkError = (err) =>
  new SocialError('se_network', (err.cause && err.cause.code) || err.code || err.name, { retryable: true });

async function request(url, options = {}) {
  let res;
  let text;
  try {
    res = await fetch(url, { signal: AbortSignal.timeout(60000), ...options });
    text = await res.text();
  } catch (err) {
    throw networkError(err);
  }
  const body = parseJson(text);
  // TikTok can answer HTTP 200 with an error code inside, and "ok" when all is well.
  const code = body.error && typeof body.error === 'object' ? body.error.code : body.error;
  if (!res.ok || (code && code !== 'ok') || body.error_message) throw platformError(res.status, body);
  return body;
}

const form = (fields) => new URLSearchParams(Object.entries(fields).filter(([, v]) => v !== undefined && v !== ''));
const get = (url, params) => request(`${url}?${form(params)}`);
const postForm = (url, params) => request(url, { method: 'POST', body: form(params) });

// The step that makes a post public. If the answer gets lost we cannot know whether it
// went through, so it must never be repeated automatically: that could post twice.
async function commit(promise) {
  try {
    return await promise;
  } catch (err) {
    if (err instanceof SocialError && err.retryable && err.status !== 429) {
      err.retryable = false;
      err.key = 'se_unsure';
    }
    throw err;
  }
}

// Sends part of a file straight from disk, so a big video never sits in memory.
function sendFile(url, method, headers, file, start, end) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https:') ? https : http;
    const req = client.request(url, { method, headers: { ...headers, 'Content-Length': end - start + 1 } }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('error', (err) => reject(networkError(err)));
      res.on('end', () => {
        const body = parseJson(Buffer.concat(chunks).toString('utf8'));
        if (res.statusCode >= 200 && res.statusCode < 300) resolve(body);
        else reject(platformError(res.statusCode, body));
      });
    });
    req.setTimeout(120000, () => req.destroy(Object.assign(new Error('timeout'), { code: 'ETIMEDOUT' })));
    req.on('error', (err) => reject(networkError(err)));
    const stream = fs.createReadStream(file, { start, end });
    stream.on('error', (err) => {
      req.destroy();
      reject(new SocialError('se_videoMissing', err.code));
    });
    stream.pipe(req);
  });
}

// ---------- TikTok ----------

const MB = 1000 * 1000;
const TIKTOK_WHOLE = 64 * MB; // up to this size a video goes in one piece
const TIKTOK_CHUNK = 32 * MB;

function tiktokAccount(token) {
  return {
    id: token.open_id,
    accessToken: token.access_token,
    refreshToken: token.refresh_token,
    expiresAt: Date.now() + Number(token.expires_in || 7200) * 1000,
    scope: token.scope || '',
  };
}

const tiktokCall = (account, route, body) =>
  request(`${TIKTOK_API()}/v2/${route}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${account.accessToken}`, 'Content-Type': 'application/json; charset=UTF-8' },
    ...(body && { body: JSON.stringify(body) }),
  }).then((r) => r.data || {});

const tiktok = {
  needsVideo: true,
  configured: () => Boolean(env('TIKTOK_CLIENT_KEY') && env('TIKTOK_CLIENT_SECRET')),

  authUrl: ({ redirectUri, state }) =>
    `https://www.tiktok.com/v2/auth/authorize/?${form({
      client_key: env('TIKTOK_CLIENT_KEY'),
      scope: 'user.info.basic,video.upload,video.publish',
      response_type: 'code',
      redirect_uri: redirectUri,
      state,
    })}`,

  token: (fields) =>
    postForm(`${TIKTOK_API()}/v2/oauth/token/`, {
      client_key: env('TIKTOK_CLIENT_KEY'),
      client_secret: env('TIKTOK_CLIENT_SECRET'),
      ...fields,
    }),

  async exchange(code, redirectUri) {
    const account = tiktokAccount(await this.token({ code, grant_type: 'authorization_code', redirect_uri: redirectUri }));
    try {
      const creator = await this.creator(account);
      account.name = creator.nickname;
      account.username = creator.username;
    } catch {
      account.name = 'TikTok'; // the name is only a label; without it the connection still works
    }
    return account;
  },

  needsRefresh: (account) => account.expiresAt < Date.now() + 5 * 60000,

  // Every refresh replaces the refresh token too, so the result must be saved at once.
  async refresh(account) {
    const token = await this.token({ grant_type: 'refresh_token', refresh_token: account.refreshToken });
    return { ...account, ...tiktokAccount(token) };
  },

  // What this TikTok account allows right now. TikTok wants this shown before each post.
  async creator(account) {
    const d = await tiktokCall(account, 'post/publish/creator_info/query/');
    return {
      nickname: d.creator_nickname,
      username: d.creator_username,
      privacy: d.privacy_level_options || [],
      commentDisabled: Boolean(d.comment_disabled),
      duetDisabled: Boolean(d.duet_disabled),
      stitchDisabled: Boolean(d.stitch_disabled),
      maxSeconds: d.max_video_post_duration_sec,
    };
  },

  async start(account, { file, caption, ai, options }) {
    const { size } = await fs.promises.stat(file);
    const whole = size <= TIKTOK_WHOLE;
    const chunk = whole ? size : TIKTOK_CHUNK;
    const count = whole ? 1 : Math.floor(size / TIKTOK_CHUNK); // the last piece also carries the remainder
    const source_info = { source: 'FILE_UPLOAD', video_size: size, chunk_size: chunk, total_chunk_count: count };
    const draft = options.privacy === 'DRAFT';
    const data = draft
      ? await tiktokCall(account, 'post/publish/inbox/video/init/', { source_info })
      : await tiktokCall(account, 'post/publish/video/init/', {
          post_info: {
            title: caption,
            privacy_level: options.privacy,
            disable_comment: !options.comment,
            disable_duet: !options.duet,
            disable_stitch: !options.stitch,
            brand_organic_toggle: options.ownBrand,
            brand_content_toggle: options.paidBrand,
            is_aigc: ai,
          },
          source_info,
        });
    for (let i = 0; i < count; i++) {
      const start = i * chunk;
      const end = i === count - 1 ? size - 1 : start + chunk - 1;
      const headers = {
        'Content-Type': VIDEO_TYPES[path.extname(file)] || 'video/mp4',
        'Content-Range': `bytes ${start}-${end}/${size}`,
      };
      const sent = sendFile(data.upload_url, 'PUT', headers, file, start, end);
      await (i === count - 1 ? commit(sent) : sent); // TikTok publishes once the last piece arrives
    }
    return { state: 'processing', ref: { publishId: data.publish_id } };
  },

  async check(account, ref) {
    const d = await tiktokCall(account, 'post/publish/status/fetch/', { publish_id: ref.publishId });
    if (d.status === 'FAILED') throw new SocialError(/^spam_risk/.test(d.fail_reason) ? 'se_limit' : 'se_platform', d.fail_reason);
    if (d.status === 'SEND_TO_USER_INBOX') return { state: 'draft' };
    if (d.status !== 'PUBLISH_COMPLETE') return { state: 'processing' };
    const id = (d.publicaly_available_post_id || [])[0]; // TikTok's own spelling; only filled for public posts
    return { state: 'done', url: id && account.username ? `https://www.tiktok.com/@${account.username}/video/${id}` : undefined };
  },
};

// ---------- Threads ----------

const threads = {
  configured: () => Boolean(env('THREADS_APP_ID') && env('THREADS_APP_SECRET')),

  authUrl: ({ redirectUri, state }) =>
    `https://threads.com/oauth/authorize?${form({
      client_id: env('THREADS_APP_ID'),
      redirect_uri: redirectUri,
      scope: 'threads_basic,threads_content_publish',
      response_type: 'code',
      state,
    })}`,

  async exchange(code, redirectUri) {
    const short = await postForm(`${THREADS_API()}/oauth/access_token`, {
      client_id: env('THREADS_APP_ID'),
      client_secret: env('THREADS_APP_SECRET'),
      grant_type: 'authorization_code',
      redirect_uri: redirectUri,
      code,
    });
    const long = await get(`${THREADS_API()}/access_token`, {
      grant_type: 'th_exchange_token',
      client_secret: env('THREADS_APP_SECRET'),
      access_token: short.access_token,
    });
    const me = await get(`${THREADS_API()}/v1.0/me`, { fields: 'id,username', access_token: long.access_token });
    return { id: String(me.id), name: `@${me.username}`, ...this.dates(long) };
  },

  dates: (token) => ({
    accessToken: token.access_token,
    issuedAt: Date.now(),
    expiresAt: Date.now() + Number(token.expires_in || 5183944) * 1000,
  }),

  // Tokens last 60 days. Renewing one that is a few days old keeps the account connected for good.
  needsRefresh: (account) => account.issuedAt < Date.now() - 7 * DAY,

  async refresh(account) {
    const token = await get(`${THREADS_API()}/refresh_access_token`, { grant_type: 'th_refresh_token', access_token: account.accessToken });
    return { ...account, ...this.dates(token) };
  },

  async start(account, { file, mediaUrl, caption, ai }) {
    const container = await postForm(`${THREADS_API()}/v1.0/${account.id}/threads`, {
      media_type: file ? 'VIDEO' : 'TEXT',
      video_url: file ? mediaUrl : undefined, // Threads has no upload; it fetches the video from us
      text: caption,
      is_made_with_ai: ai ? 'true' : undefined,
      access_token: account.accessToken,
    });
    return { state: 'processing', ref: { containerId: String(container.id) } };
  },

  async check(account, ref) {
    const token = account.accessToken;
    const c = await get(`${THREADS_API()}/v1.0/${ref.containerId}`, { fields: 'status,error_message', access_token: token });
    if (c.status === 'ERROR' || c.status === 'EXPIRED') throw new SocialError('se_platform', c.error_message || c.status);
    if (c.status === 'IN_PROGRESS') return { state: 'processing' };
    // Publishing the same container again returns the same post, so repeating this is safe.
    const { id } = await postForm(`${THREADS_API()}/v1.0/${account.id}/threads_publish`, { creation_id: ref.containerId, access_token: token });
    const media = await get(`${THREADS_API()}/v1.0/${id}`, { fields: 'permalink', access_token: token }).catch(() => ({}));
    return { state: 'done', url: media.permalink };
  },
};

// ---------- Facebook Page ----------

// Reels need an upright 9:16 video of 3 to 90 seconds; anything else goes up as a normal video.
function fitsReel({ width, height, duration }) {
  if (!width || !height || !duration) return false;
  return duration >= 3 && duration <= 90 && width >= 540 && height >= 960 && Math.abs(width / height - 9 / 16) < 0.02;
}

const graph = (route) => `${FACEBOOK_API()}/${GRAPH}/${route}`;

const facebook = {
  configured: () => Boolean(env('FACEBOOK_APP_ID') && env('FACEBOOK_APP_SECRET')),

  authUrl: ({ redirectUri, state }) =>
    `https://www.facebook.com/${GRAPH}/dialog/oauth?${form({
      client_id: env('FACEBOOK_APP_ID'),
      redirect_uri: redirectUri,
      response_type: 'code',
      state,
      // Apps using "Facebook Login for Business" send a configuration ID instead of a scope list.
      ...(env('FACEBOOK_CONFIG_ID')
        ? { config_id: env('FACEBOOK_CONFIG_ID') }
        : { scope: 'pages_show_list,pages_read_engagement,pages_manage_posts,publish_video' }),
    })}`,

  async exchange(code, redirectUri) {
    const app = { client_id: env('FACEBOOK_APP_ID'), client_secret: env('FACEBOOK_APP_SECRET') };
    const short = await get(graph('oauth/access_token'), { ...app, redirect_uri: redirectUri, code });
    const long = await get(graph('oauth/access_token'), { ...app, grant_type: 'fb_exchange_token', fb_exchange_token: short.access_token });
    const { data = [] } = await get(graph('me/accounts'), { fields: 'id,name,access_token', limit: 100, access_token: long.access_token });
    const pages = data.filter((p) => p.access_token).map((p) => ({ id: String(p.id), name: p.name, accessToken: p.access_token }));
    if (!pages.length) throw new SocialError('se_noPages');
    // Page tokens made from a long-lived user token do not expire, so nothing needs refreshing.
    return { ...pages[0], pages };
  },

  needsRefresh: () => false,

  async start(account, { file, info, mediaUrl, caption, ai }) {
    const token = account.accessToken;
    if (!file) {
      const post = await commit(postForm(graph(`${account.id}/feed`), { message: caption, access_token: token }));
      return { state: 'done', url: `https://www.facebook.com/${post.id}` };
    }
    if (!fitsReel(info)) {
      const video = await commit(postForm(graph(`${account.id}/videos`), { file_url: mediaUrl, description: caption, access_token: token }));
      return { state: 'processing', ref: { videoId: String(video.id) } };
    }
    const { size } = await fs.promises.stat(file);
    const session = await postForm(graph(`${account.id}/video_reels`), { upload_phase: 'start', access_token: token });
    const headers = { Authorization: `OAuth ${token}`, offset: '0', file_size: String(size), 'Content-Type': 'application/octet-stream' };
    await sendFile(session.upload_url, 'POST', headers, file, 0, size - 1);
    await commit(
      postForm(graph(`${account.id}/video_reels`), {
        upload_phase: 'finish',
        video_id: session.video_id,
        video_state: 'PUBLISHED',
        description: caption,
        is_ai_generated: ai ? 'true' : undefined,
        access_token: token,
      }),
    );
    return { state: 'processing', ref: { videoId: String(session.video_id), reel: true } };
  },

  async check(account, ref) {
    const token = account.accessToken;
    const { status = {} } = await get(graph(ref.videoId), { fields: 'status', access_token: token });
    const phases = [status.uploading_phase, status.processing_phase, status.publishing_phase].filter(Boolean);
    const broken = phases.find((p) => p.status === 'error' || p.error || (p.errors && p.errors.length));
    if (broken || ['error', 'expired', 'upload_failed'].includes(status.video_status)) {
      const e = broken && (broken.error || (broken.errors && broken.errors[0]));
      throw new SocialError('se_platform', (e && e.message) || status.video_status);
    }
    const published = status.publishing_phase ? status.publishing_phase.status === 'complete' : status.video_status === 'ready';
    if (!published) return { state: 'processing' };
    const url = ref.reel ? `https://www.facebook.com/reel/${ref.videoId}` : `https://www.facebook.com/${account.id}/videos/${ref.videoId}`;
    return { state: 'done', url };
  },
};

module.exports = { platforms: { tiktok, threads, facebook }, fitsReel };
