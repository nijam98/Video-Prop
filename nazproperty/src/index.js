import { asalSama } from './auth.js';
import * as db from './db.js';
import * as H from './halaman.js';
import { lead, kira, imej, klip, ke } from './api.js';
import { admin, pembantu } from './admin.js';

const CSP = "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";

async function laluan(request, env, ctx, url) {
  const path = url.pathname, m = request.method;
  if (path.length > 1 && path.endsWith('/')) return ke((path.replace(/\/+$/, '').replace(/^\/{2,}/, '/') || '/') + url.search, 301);
  const g = path.match(/^\/img\/([a-f0-9]{32})-([ls])\/[\w.-]+$/);
  if (g) return imej(env, request, ctx, g[1], g[2]);
  const k = path.match(/^\/klip\/([a-f0-9]{32})-([1-9]\d{0,7})\.mp4$/);
  if (k) return klip(env, request, k[1], +k[2]);
  if (path === '/robots.txt') return H.robots(env);

  await db.sediaDb(env);
  if (path === '/admin' || path.startsWith('/admin/')) return admin(env, ctx, request, url);
  if (path.startsWith('/pembantu/')) return pembantu(env, ctx, request, url);
  if (m === 'POST') {
    if (!asalSama(request, url)) return new Response('Permintaan ditolak', { status: 403 });
    if (path === '/api/klik') return kira(env, request);
    if (path === '/api/lead') return lead(env, request, ctx, H.tapak(env));
  }
  if (m !== 'GET') return new Response(null, { status: 405 });

  const [s, P] = await Promise.all([db.tetapan(env), db.semua(env)]);
  if (!db.lengkap(s)) return H.belumSiap();
  if (path === '/sitemap.xml') return H.sitemap(env, s, P);
  if (H.DEPAN_IKUT_ALAMAT[path]) return H.depan(env, s, P, H.DEPAN_IKUT_ALAMAT[path]);
  if (path === '/projek') return H.projek(env, s, P, url);
  if (path === '/panduan') return H.panduan(env, s);
  if (path === '/privasi') return H.privasi(env, s);
  if (path === '/terima-kasih') return H.terimaKasih(env, s);
  if (H.ALAMAT_STATIK.includes(path)) return H.statik(env, s, path);
  const p = path.match(/^\/(projek|kawasan|jenis|panduan)\/([a-z0-9-]+)$/);
  if (p?.[1] === 'kawasan') return H.kawasan(env, s, P, p[2]);
  if (p?.[1] === 'jenis') return H.jenis(env, s, P, p[2]);
  if (p?.[1] === 'panduan') return H.baca(env, s, p[2]);
  const l = p && P.find((x) => x.id === p[2] && x.o !== 1);
  return l ? H.listing(env, s, P, l) : H.tiadaHalaman(env, s);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url), utama = new URL(H.tapak(env)).hostname;
    if (url.hostname === 'www.' + utama) return ke(`https://${utama}${url.pathname}${url.search}`, 301);
    if (url.protocol === 'http:' && url.hostname === utama && H.tapak(env).startsWith('https:')) return ke(`https://${utama}${url.pathname}${url.search}`, 301);
    const kepala = request.method === 'HEAD';
    let res;
    try { res = await laluan(kepala ? new Request(request, { method: 'GET' }) : request, env, ctx, url); } catch (e) {
      console.error(e);
      res = new Response('Maaf, ada masalah teknikal. Cuba lagi sebentar.', { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
    }
    res = new Response(kepala ? null : res.body, res);
    res.headers.set('X-Content-Type-Options', 'nosniff');
    res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.headers.set('Content-Security-Policy', CSP);
    if (url.protocol === 'https:') res.headers.set('Strict-Transport-Security', 'max-age=15552000');
    // Alamat ujian *.workers.dev tidak patut bersaing dengan domain sebenar di Google.
    if (url.hostname.endsWith('.workers.dev')) res.headers.set('X-Robots-Tag', 'noindex');
    return res;
  },
};
