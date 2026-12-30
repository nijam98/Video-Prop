import { ensureSchema, getSettings } from './db.js';
import { sameOrigin } from './auth.js';
import { redirect } from './html.js';
import * as pub from './public.js';
import { admin } from './admin.js';

const CSP = "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self'; frame-src https://www.youtube-nocookie.com; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";

async function route(request, env, ctx, url) {
  const path = url.pathname, m = request.method;
  if (path.length > 1 && path.endsWith('/')) return redirect(path.replace(/\/+$/, '').replace(/^\/{2,}/, '/') + url.search || '/', 301);
  const img = path.match(/^\/img\/([a-f0-9]{32})-([ls])\/[\w.-]+$/);
  if (img) return pub.image(env, request, ctx, img[1], img[2]);
  if (path === '/robots.txt') return pub.robots(env);

  await ensureSchema(env);
  if (path === '/admin' || path.startsWith('/admin/')) return admin(request, env, ctx, url);
  if (path === '/sitemap.xml') return pub.sitemap(env);
  if (m === 'POST') {
    if (!sameOrigin(request, url)) return new Response('Permintaan ditolak', { status: 403 });
    if (path === '/api/hit') return pub.hit(env, request);
    if (path === '/hubungi') return pub.submitLead(env, await getSettings(env), request);
  }
  if (m !== 'GET') return new Response(null, { status: 405 });

  const s = await getSettings(env);
  if (path === '/') return pub.home(env, s);
  if (path === '/projek') return pub.listing(env, s, url);
  if (path === '/hubungi') return pub.contact(env, s);
  if (path === '/terima-kasih') return pub.thanks(env, s, url);
  if (path === '/tentang') return pub.about(env, s);
  if (path === '/privasi') return pub.privacy(env, s);
  const p = path.match(/^\/(projek|kawasan)\/([a-z0-9-]+)$/);
  if (p) return p[1] === 'projek' ? pub.projectPage(env, s, p[2]) : pub.areaPage(env, s, url, p[2]);
  return pub.notFound(env, s);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url), main = new URL(env.SITE_URL || 'https://nazproperty.my').hostname;
    if (url.hostname === 'www.' + main) return redirect(`https://${main}${url.pathname}${url.search}`, 301);
    const head = request.method === 'HEAD';
    const req = head ? new Request(request, { method: 'GET' }) : request;
    let res;
    try { res = await route(req, env, ctx, url); } catch (e) {
      console.error(e);
      res = new Response('Maaf, ada masalah teknikal. Cuba lagi sebentar.', { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
    }
    res = new Response(head ? null : res.body, res);
    res.headers.set('X-Content-Type-Options', 'nosniff');
    res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.headers.set('Content-Security-Policy', CSP);
    if (url.protocol === 'https:') res.headers.set('Strict-Transport-Security', 'max-age=15552000');
    // Alamat ujian *.workers.dev tidak patut bersaing dengan domain sebenar di Google.
    if (url.hostname.endsWith('.workers.dev')) res.headers.set('X-Robots-Tag', 'noindex');
    return res;
  },
};
