// Ruang admin: log masuk, lead, listing dan tetapan. Semua di bawah /admin.
import { BRAND, esc, slugify, JENIS, KAWASAN, JENIS_TANAH, MEDAN, STATUS, pilihan, video } from '../public/shared.js';
import * as R from './rangka.js';
import * as db from './db.js';
import * as auth from './auth.js';
import * as telegram from './telegram.js';
import { jawab, ke, kemasTel, muatNaik, buangGambar, muatVideo, buangVideo } from './api.js';
import { listing as halamanListing, telefon } from './halaman.js';

const MENU = [['/admin', 'Lead'], ['/admin/listing', 'Listing saya'], ['/admin/listing/baru', 'Tambah listing'], ['/admin/tetapan', 'Tetapan']];
function kulit({ tajuk, aktif, isi, data, status = 200 }) {
  const a = (h, t, k = '') => `<a href="${h}"${h === aktif || k ? ` class="${[k, h === aktif && 'on'].filter(Boolean).join(' ')}"` : ''}>${t}</a>`;
  const kepala = R.KEPALA.replace('{{menuAdmin}}', aktif ? `<nav id="an">${MENU.map(([h, t]) => a(h, t)).join('')}<a class="b" href="/">Lihat website</a></nav>` : '').replace(/<button id="mu"[\s\S]*?<\/audio>/, '').replace(/<nav id="hn">[\s\S]*?<\/nav>/, '').replace(/<button id="mb"[^>]*>Menu<\/button>/, '');
  const bawah = aktif ? `<nav id="atab" aria-label="Menu admin">${a('/admin', 'Lead')}${a('/admin/listing', 'Listing')}${a('/admin/tetapan', 'Tetapan')}${a('/admin/listing/baru', 'Tambah', 'wx')}</nav>` : '';
  return new Response(`<!DOCTYPE html><html lang="ms-MY"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex,nofollow">
<title>${esc(tajuk)} | Admin ${BRAND}</title><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/img/qhomes-mark.png"><link rel="stylesheet" href="/site.css">${data ? '<script type="module" src="/admin.js"></script>' : ''}</head>
<body class="a">${kepala}${isi}${bawah}${data ? `<script type="application/json" id="data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>` : ''}</body></html>`, {
    status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

const masuk = (env, ralat, status = 200) => kulit({
  tajuk: 'Log masuk', status, isi: `<main class="msk"><h1>Log masuk</h1>${auth.passwordReady(env) ? `<form method="post" action="/admin/masuk">${ralat ? `<p class="er0" role="alert">${ralat}</p>` : ''}<label>Kata laluan<input class="in" type="password" name="kata" required autocomplete="current-password" autofocus></label><button class="b">Log masuk</button></form>`
    : `<p>Kata laluan admin belum ditetapkan. Di Cloudflare, buka Worker <b>nazproperty</b>, kemudian Settings, Variables and Secrets. Tambah Secret bernama <b>ADMIN_PASSWORD</b>, sekurang-kurangnya ${auth.MIN_PASSWORD} aksara.</p>`}</main>` });
async function cubaMasuk(env, request, url) {
  const kunci = await auth.cincang(env, request, 'masuk');
  if (await db.terlalu(env, kunci, 8, 900)) return masuk(env, 'Terlalu banyak cubaan. Tunggu 15 minit.', 429);
  if (!await auth.checkPassword(env, String((await request.formData()).get('kata') || ''))) { await db.catat(env, kunci); return masuk(env, 'Kata laluan salah.', 401); }
  return ke('/admin', 303, { 'Set-Cookie': await auth.sessionCookie(env, url) });
}

const LEAD = 'SELECT id, c, n, h, p, listing, s, dari, kempen, st, f, log FROM lead ORDER BY c DESC';
async function halamanLead(env, s) {
  const [l, k, g] = await env.DB.batch([env.DB.prepare(LEAD + ' LIMIT 1000'),
    env.DB.prepare('SELECT COALESCE(SUM(n), 0) n FROM klik WHERE hari > ?').bind(db.hariMY(db.kini() - 14 * db.HARI)), env.DB.prepare('SELECT COUNT(*) n FROM listing WHERE o = 0')]);
  const isi = db.lengkap(s) ? R.A_LEAD : R.A_LEAD.replace('<div class="w ds">', '<div class="w ds"><p class="sg">Website belum dibuka kepada umum. <a class="u" href="/admin/tetapan" style="white-space:normal">Lengkapkan tetapan</a> dulu.</p>');
  return kulit({ tajuk: 'Lead', aktif: '/admin', isi, data: { hal: 'lead', L: l.results, klik: k.results[0].n, papar: g.results[0].n, panggilan: s.panggilan || s.nama } });
}
async function simpanLead(env, x) {
  const t = (y, n) => String(y ?? '').trim().slice(0, n), st = STATUS.includes(x.st) ? x.st : 'Baru', f = /^\d{4}-\d\d-\d\d$/.test(x.f) ? x.f : '', nota = t(x.nota, 500);
  if (x.id) {
    const l = await env.DB.prepare('SELECT st, log FROM lead WHERE id = ?').bind(+x.id).first();
    if (!l) return jawab({ ralat: 'Lead ini dah dipadam.' }, 404);
    const log = JSON.parse(l.log);
    if (nota || st !== l.st) log.unshift({ t: db.kini(), x: nota || 'Status: ' + st });
    await env.DB.prepare('UPDATE lead SET st = ?, f = ?, log = ? WHERE id = ?').bind(st, f, JSON.stringify(log.slice(0, 40)), +x.id).run();
  } else {
    const n = t(x.n, 80), h = kemasTel(t(x.h, 20));
    if (!n) return jawab({ ralat: 'Isi nama dulu.' }, 400);
    if (!h) return jawab({ ralat: 'Nombor telefon tak lengkap. Contoh: 012-345 6789.' }, 400);
    await env.DB.prepare('INSERT INTO lead (c, n, h, p, s, dari, st, f, log) VALUES (?,?,?,?,?,?,?,?,?)')
      .bind(db.kini(), n, h, t(x.p, 200), 'Tambah sendiri', t(x.dari, 40) || 'Tidak diketahui', st, f, JSON.stringify(nota ? [{ t: db.kini(), x: nota }] : [])).run();
  }
  return jawab({ L: (await env.DB.prepare(LEAD + ' LIMIT 1000').all()).results });
}
async function csv(env) {
  const sel = (v) => { const t = String(v ?? ''); return `"${(/^[=+\-@\t\r]/.test(t) ? "'" + t : t).replace(/"/g, '""')}"`; };
  const { results } = await env.DB.prepare(LEAD).all();
  const b = [['Tarikh', 'Nama', 'Telefon', 'Tentang', 'Borang', 'Dijumpai melalui', 'Kempen', 'Status', 'Follow-up', 'Nota'],
    ...results.map((l) => [new Date((l.c + 8 * 3600) * 1000).toISOString().slice(0, 16).replace('T', ' '), l.n, telefon(l.h), l.p, l.s, l.dari, l.kempen, l.st, l.f, JSON.parse(l.log).map((y) => `${db.hariMY(y.t)}: ${y.x}`).join(' | ')])];
  return new Response('\ufeff' + b.map((r) => r.map(sel).join(',')).join('\r\n'), { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="lead-${db.hariMY()}.csv"`, 'Cache-Control': 'no-store' } });
}

const mentah = ({ id, r, im, o, c, u, lihat, wa }) => ({ id, r, im, o, c, u, lihat, wa });
async function halamanSenarai(env) {
  const [P, n] = await Promise.all([db.semua(env), env.DB.prepare("SELECT listing id, COUNT(*) n FROM lead WHERE listing != '' GROUP BY listing").all()]);
  return kulit({ tajuk: 'Listing saya', aktif: '/admin/listing', isi: R.A_SENARAI, data: { hal: 'senarai', P: P.map(mentah), n: Object.fromEntries(n.results.map((x) => [x.id, x.n])) } });
}
const borang = (p, s) => {
  const isi = R.A_BORANG.replace('id="fj">', `id="fj">${pilihan([...JENIS.slice(2), 'Lain-lain'])}`).replace('id="fa">', `id="fa">${pilihan(KAWASAN)}`).replace('id="fx">', `id="fx">${pilihan(JENIS_TANAH)}`);
  return kulit({ tajuk: p ? 'Ubah ' + p.n : 'Tambah listing', aktif: p ? '/admin/listing' : '/admin/listing/baru', isi, data: { hal: 'borang', p: p && mentah(p), ren: s.ren } });
};

async function simpanListing(env, ctx, x) {
  const dulu = x.id && !x.pindah ? await db.satu(env, String(x.id)) : null;
  if (x.id && !x.pindah && !dulu) return jawab({ ralat: 'Listing ini dah dipadam.' }, 404);
  const r = {}; for (const k of MEDAN) r[k] = String(x.r?.[k] ?? '').trim().slice(0, k === 'fd' ? 6000 : k === 'gk' || k === 'gd' ? 500 : 160);
  if (!video(r.fm)) r.fm = '';
  if (!r.fn) return jawab({ ralat: 'Isi nama projek dulu.' }, 400);
  if (!KAWASAN.includes(r.fa)) return jawab({ ralat: 'Pilih kawasan dulu.' }, 400);
  const im = (Array.isArray(x.im) ? x.im : []).filter((g) => /^[a-f0-9]{32}$/.test(g?.id)).slice(0, 40).map((g) => ({ id: g.id, w: Math.round(+g.w) || 0, h: Math.round(+g.h) || 0 }));
  let id = dulu?.id;
  if (x.pindah) { id = slugify(x.id); if (await db.satu(env, id)) return jawab({ id, sudahAda: 1 }); }
  id ||= await db.idKosong(env, slugify(r.fn));
  await db.simpan(env, { id, r, im, o: [0, 1, 2].includes(x.o) ? x.o : 1, c: dulu?.c || (x.pindah && +x.c) || Date.now() });
  if (dulu && dulu.r.fm !== r.fm) ctx.waitUntil(Promise.resolve(buangVideo(env, video(dulu.r.fm))));
  if (dulu) { const kekal = new Set(im.map((g) => g.id)); ctx.waitUntil(buangGambar(env, dulu.im.map((g) => g.id).filter((g) => !kekal.has(g)))); }
  return jawab({ id });
}

async function simpanTetapan(env, ctx, x) {
  const lama = await db.tetapan(env), v = {}, t = (y, n) => String(y ?? '').trim().slice(0, n), https = (y) => { try { const u = new URL(t(y, 300)); return u.protocol === 'https:' ? u.href : ''; } catch { return ''; } };
  for (const k of db.TEKS) if (k in x) v[k] = t(x[k], 160);
  if ('tel' in v && v.tel) { v.tel = kemasTel(v.tel); if (!v.tel) return jawab({ ralat: 'Nombor WhatsApp tak lengkap. Contoh: 012-345 6789.' }, 400); }
  for (const k of ['tiktok', 'tiktok2', 'facebook', 'instagram']) if (v[k]) { v[k] = https(v[k]); if (!v[k]) return jawab({ ralat: `Pautan ${k} mesti bermula dengan https://` }, 400); }
  if (v.google) v.google = (v.google.match(/content="([^"]+)"/)?.[1] || v.google).replace(/[^\w-]/g, '');
  for (const k of db.FOTO) if (k in x && (x[k] === '' || /^[a-f0-9]{32}$/.test(x[k]))) { v[k] = x[k]; if (lama[k] && lama[k] !== x[k]) ctx.waitUntil(buangGambar(env, [lama[k]])); }
  if (Array.isArray(x.testimoni)) v.testimoni = JSON.stringify(x.testimoni.slice(0, 30).map((y) => ({ n: t(y.n, 80), g: y.g === 'Pemilik' ? 'Pemilik' : 'Pembeli', t: t(y.t, 800) })).filter((y) => y.n && y.t));
  if (Array.isArray(x.video)) v.video = JSON.stringify(x.video.slice(0, 30).map((y) => ({ t: t(y.t, 120), u: https(y.u) })).filter((y) => y.t && y.u));
  if (Object.keys(v).length) await db.simpanTetapan(env, v);
  return jawab({ ok: 1, lengkap: db.lengkap({ ...lama, ...v }) });
}

async function api(env, ctx, request, url, nama) {
  if (nama === 'gambar') return muatNaik(env, request, url);
  if (nama === 'video') return muatVideo(env, request, url);
  let x; try { x = await request.json(); } catch { return jawab({ ralat: 'Data tak lengkap.' }, 400); }
  if (nama === 'listing') return simpanListing(env, ctx, x);
  if (nama === 'status') { const r = await env.DB.prepare('UPDATE listing SET o = ?, u = ? WHERE id = ?').bind([0, 1, 2].includes(x.o) ? x.o : 1, db.kini(), String(x.id)).run(); return jawab({ ok: r.meta.changes }, r.meta.changes ? 200 : 404); }
  if (nama === 'padam') { const p = await db.satu(env, String(x.id)); if (p) { await env.DB.prepare('DELETE FROM listing WHERE id = ?').bind(p.id).run(); ctx.waitUntil(Promise.all([buangGambar(env, p.im.map((g) => g.id)), buangVideo(env, video(p.r.fm))])); } return jawab({ ok: 1 }); }
  if (nama === 'lead') {
    if (x.padam) await env.DB.prepare('DELETE FROM lead WHERE id = ?').bind(+x.id).run();
    else return simpanLead(env, x);
    return jawab({ ok: 1 });
  }
  if (nama === 'tetapan') return simpanTetapan(env, ctx, x);
  if (nama === 'telegram') { const r = await telegram.urus(env, x); return jawab(r, r.ralat ? 400 : 200); }
  if (nama === 'kunci') {
    const [kunci, cincangan] = x.buang ? ['', ''] : await auth.kunciBaru();
    await db.simpanTetapan(env, { kunciPembantu: cincangan });
    return jawab({ kunci });
  }
  return jawab({ ralat: 'Tidak dijumpai' }, 404);
}

// Laluan pembantu: baca, tambah dan ubah listing sahaja. Tiada lead, tetapan atau padam.
export async function pembantu(env, ctx, request, url) {
  if (!await auth.kunciSah(request, await db.kunciPembantu(env))) return jawab({ ralat: 'Kunci tak sah.' }, 401);
  const nama = url.pathname.slice(10);
  if (request.method === 'GET' && nama === 'listing') return jawab({ P: (await db.semua(env)).map(mentah) });
  if (request.method === 'POST' && ['listing', 'gambar', 'video', 'status'].includes(nama)) return api(env, ctx, request, url, nama);
  return jawab({ ralat: 'Tidak dibenarkan.' }, 403);
}

export async function admin(env, ctx, request, url) {
  const path = url.pathname, post = request.method === 'POST';
  if (post && !auth.asalSama(request, url)) return new Response('Permintaan ditolak', { status: 403 });
  if (post && path === '/admin/masuk') return cubaMasuk(env, request, url);
  if (!await auth.isAdmin(env, request)) return path.startsWith('/admin/api/') ? jawab({ ralat: 'Sila log masuk semula.' }, 401) : masuk(env, '', 200);
  if (post) {
    if (path === '/admin/keluar') return ke('/admin', 303, { 'Set-Cookie': auth.clearCookie });
    return path.startsWith('/admin/api/') ? api(env, ctx, request, url, path.slice(11)) : new Response(null, { status: 404 });
  }
  const s = await db.tetapan(env), p = path.match(/^\/admin\/(listing|pratonton)\/([a-z0-9-]+)$/);
  if (path === '/admin') return halamanLead(env, s);
  if (path === '/admin/lead.csv') return csv(env);
  if (path === '/admin/listing') return halamanSenarai(env);
  if (path === '/admin/listing/baru') return borang(null, s);
  if (path === '/admin/tetapan') return kulit({ tajuk: 'Tetapan', aktif: path, isi: '<main id="p-tetapan"><div class="dh"><div class="w"><h1>Tetapan</h1></div></div><div class="w ds" id="tt0"></div></main>', data: { hal: 'tetapan', s, lengkap: db.lengkap(s), telegram: await telegram.keadaan(env) } });
  const l = p && await db.satu(env, p[2]);
  if (l) return p[1] === 'listing' ? borang(l, s) : halamanListing(env, s, await db.semua(env), l, { pratonton: true });
  return ke('/admin');
}
