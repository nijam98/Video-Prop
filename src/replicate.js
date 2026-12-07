// Minimal Replicate API client using Node's built-in fetch.
// REPLICATE_API_BASE can point at another server (the tests use a fake one).

const API_BASE = () => (process.env.REPLICATE_API_BASE || 'https://api.replicate.com/v1').replace(/\/$/, '');

class ReplicateError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function call(token, path, options = {}) {
  const res = await fetch(API_BASE() + path, {
    ...options,
    headers: { Authorization: `Bearer ${token}`, ...(options.headers || {}) },
  });
  const text = await res.text();
  let body;
  try {
    body = text ? JSON.parse(text) : {};
  } catch {
    body = { detail: text };
  }
  if (!res.ok) {
    throw new ReplicateError(body.detail || body.title || body.error || `HTTP ${res.status}`, res.status);
  }
  return body;
}

// Upload an image so a model can use it as the first frame. Returns a URL Replicate accepts as input.
async function uploadFile(token, buffer, mimeType, filename) {
  const form = new FormData();
  form.append('content', new Blob([buffer], { type: mimeType }), filename);
  const file = await call(token, '/files', { method: 'POST', body: form });
  return file.urls.get;
}

// waitSeconds asks Replicate to hold the response until the prediction finishes (max 60).
function createPrediction(token, modelId, input, waitSeconds) {
  return call(token, `/models/${modelId}/predictions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(waitSeconds && { Prefer: `wait=${waitSeconds}` }) },
    body: JSON.stringify({ input }),
  });
}

function getPrediction(token, id) {
  return call(token, `/predictions/${encodeURIComponent(id)}`);
}

function cancelPrediction(token, id) {
  return call(token, `/predictions/${encodeURIComponent(id)}/cancel`, { method: 'POST' });
}

module.exports = { uploadFile, createPrediction, getPrediction, cancelPrediction, ReplicateError };
