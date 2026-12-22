// Minimal ElevenLabs client: Malay speech with the Eleven v4 model.
// ELEVENLABS_API_BASE can point at another server (the tests use a fake one).

const API_BASE = () => (process.env.ELEVENLABS_API_BASE || 'https://api.elevenlabs.io').replace(/\/$/, '');
const MODEL = 'eleven_v4';

class ElevenLabsError extends Error {
  constructor(message, status, code) {
    super(message);
    this.status = status;
    this.code = code; // e.g. quota_exceeded, paid_plan_required
  }
}

async function call(key, path, options = {}, timeoutMs = 30000) {
  let res;
  try {
    res = await fetch(API_BASE() + path, {
      ...options,
      headers: { 'xi-api-key': key, ...(options.headers || {}) },
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (err) {
    throw new ElevenLabsError(err.name === 'TimeoutError' ? 'timeout' : err.message, 502);
  }
  if (res.ok) return res;
  const text = await res.text();
  let detail;
  try {
    detail = JSON.parse(text).detail;
  } catch {
    detail = text;
  }
  // detail is an object for most errors, and a list for 422 validation errors.
  if (Array.isArray(detail)) detail = { message: detail.map((d) => d.msg).join('; ') };
  if (typeof detail === 'string') detail = { message: detail };
  throw new ElevenLabsError(detail?.message || `HTTP ${res.status}`, res.status, detail?.code || detail?.status);
}

async function listVoices(key) {
  const { voices } = await (await call(key, '/v1/voices')).json();
  return voices;
}

async function getSubscription(key) {
  return (await call(key, '/v1/user/subscription')).json();
}

// Returns the finished MP3 as a Buffer.
async function speak(key, voiceId, { text, stability }) {
  const res = await call(
    key,
    `/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text,
        model_id: MODEL,
        language_code: 'ms',
        voice_settings: { stability, similarity_boost: 0.75 },
      }),
    },
    180000,
  );
  return Buffer.from(await res.arrayBuffer());
}

module.exports = { listVoices, getSubscription, speak, ElevenLabsError, MODEL };
