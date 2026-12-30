const enc = new TextEncoder();
const COOKIE = 'naz_admin';
const DAYS = 30;
export const MIN_PASSWORD = 12;

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
async function hmac(secret, text) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, enc.encode(text)));
}
function same(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export const passwordReady = (env) => String(env.ADMIN_PASSWORD || '').length >= MIN_PASSWORD;
export const checkPassword = async (env, given) =>
  passwordReady(env) && same(await hmac(env.ADMIN_PASSWORD, 'pw:' + given), await hmac(env.ADMIN_PASSWORD, 'pw:' + env.ADMIN_PASSWORD));

export async function sessionCookie(env, url) {
  const exp = String(Math.floor(Date.now() / 1000) + DAYS * 86400);
  return `${COOKIE}=${exp}.${await hmac(env.ADMIN_PASSWORD, 'session:' + exp)}; Path=/admin; HttpOnly; SameSite=Lax; Max-Age=${DAYS * 86400}${url.protocol === 'https:' ? '; Secure' : ''}`;
}
export const clearCookie = `${COOKIE}=; Path=/admin; HttpOnly; SameSite=Lax; Max-Age=0`;

export async function isAdmin(env, request) {
  if (!passwordReady(env)) return false;
  const m = (request.headers.get('Cookie') || '').match(new RegExp(`(?:^|;\\s*)${COOKIE}=(\\d+)\\.([a-f0-9]{64})`));
  if (!m || +m[1] < Date.now() / 1000) return false;
  return same(m[2], await hmac(env.ADMIN_PASSWORD, 'session:' + m[1]));
}

// Kunci pembantu: hanya untuk listing dan gambar listing. Hanya cincangannya disimpan; kunci asal ditunjuk sekali.
const sha = async (t) => hex(await crypto.subtle.digest('SHA-256', enc.encode(t)));
export async function kunciBaru() {
  const k = 'naz_' + hex(crypto.getRandomValues(new Uint8Array(32)));
  return [k, await sha(k)];
}
export async function kunciSah(request, simpanan) {
  const k = (request.headers.get('Authorization') || '').match(/^Bearer (naz_[a-f0-9]{64})$/)?.[1];
  return !!(k && simpanan) && same(await sha(k), simpanan);
}

// Tolak POST yang datang dari laman lain.
export const asalSama = (request, url) => request.headers.get('Origin') === url.origin;
// Alamat IP tidak disimpan, hanya cincangannya untuk had cubaan.
export const cincang = async (env, request, kind) =>
  `${kind}:${(await hmac(env.ADMIN_PASSWORD || 'naz', request.headers.get('CF-Connecting-IP') || 'local')).slice(0, 24)}`;
