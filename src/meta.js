// Minimal Meta Model API client: Muse Video 2 for videos, Muse Ember for text.
// Docs: https://dev.meta.ai/docs/video-generation
// META_API_BASE can point at another server (the tests use a fake one).

const { ProviderError } = require('./errors');

const API_BASE = () => (process.env.META_API_BASE || 'https://api.meta.ai/v1').replace(/\/$/, '');
const TEXT_MODEL = () => process.env.META_TEXT_MODEL || 'muse-ember-1.1';

const STATUS = { queued: 'starting', in_progress: 'processing', completed: 'succeeded', failed: 'failed' };

async function send(token, path, options = {}) {
  const res = await fetch(API_BASE() + path, {
    ...options,
    headers: { Authorization: `Bearer ${token}`, ...(options.headers || {}) },
  });
  if (res.ok) return res;
  const text = await res.text();
  let error = {};
  try {
    error = JSON.parse(text).error || {};
  } catch {
    // Some 404s have no body at all.
  }
  throw new ProviderError('Meta', error.message || text.slice(0, 300) || `HTTP ${res.status}`, res.status, error.code);
}

const postJson = async (token, path, body, signal) =>
  (await send(token, path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal })).json();

// Same shape as a Replicate prediction, so the server can treat both alike.
function toPrediction(video) {
  return {
    id: video.id,
    status: STATUS[video.status] || 'processing',
    error: video.error ? video.error.message || video.error.code : null,
    errorCode: video.error ? video.error.code : null,
    completed_at: video.completed_at ? new Date(video.completed_at * 1000).toISOString() : null,
  };
}

async function createVideo(token, modelId, input) {
  return toPrediction(await postJson(token, '/videos', { model: modelId, ...input }));
}

async function getVideo(token, id) {
  return toPrediction(await (await send(token, `/videos/${encodeURIComponent(id)}`)).json());
}

// The finished MP4. Unlike Replicate's links it needs the key, and Meta keeps it for 30 days.
function videoContent(token, id) {
  return send(token, `/videos/${encodeURIComponent(id)}/content`);
}

// Ask the text model; `image` is a data URL.
async function runText(token, { system, prompt, image }) {
  const content = image ? [{ type: 'text', text: prompt }, { type: 'image_url', image_url: { url: image } }] : prompt;
  const reply = await postJson(
    token,
    '/chat/completions',
    {
      model: TEXT_MODEL(),
      reasoning_effort: 'low',
      messages: [{ role: 'developer', content: system }, { role: 'user', content }],
    },
    AbortSignal.timeout(90000),
  );
  return String(reply.choices?.[0]?.message?.content || '');
}

module.exports = { createVideo, getVideo, videoContent, runText };
