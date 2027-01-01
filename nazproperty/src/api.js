// Lead, klik WhatsApp dan gambar.
import * as db from './db.js';
import { cincang } from './auth.js';
import { beritahuLead } from './telegram.js';

const jawab = (d, status = 200) => new Response(JSON.stringify(d), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
export { jawab };
export const ke = (to, status = 303, headers = {}) => new Response(null, { status, headers: { Location: to, ...headers } });

export function kemasTel(t) {
  const plus = /^\s*\+/.test(t);
  let d = String(t || '').replace(/\D/g, '');
  if (!plus && d.startsWith('0')) d = '6' + d;
  else if (!plus && /^1\d{8,9}$/.test(d)) d = '60' + d;
  if (d.startsWith('60')) return /^60\d{8,10}$/.test(d) ? d : '';
  return plus && d.length >= 8 && d.length <= 15 ? d : '';
}

export const PUNCA = ['Borang listing', 'Borang hubungi', 'Semak kelayakan', 'Semak swasta', 'Semak LPPSA', 'Pemilik rumah'];
export async function lead(env, request, ctx, tapak) {
  const borang = !(request.headers.get('Content-Type') || '').includes('json');
  let x = {};
  try { x = borang ? Object.fromEntries(await request.formData()) : await request.json(); } catch { /* kosong */ }
  const g = (k, n) => (typeof x?.[k] === 'string' ? x[k].trim().slice(0, n) : '');
  const salah = (e) => (borang ? new Response(e, { status: 400, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }) : jawab({ ralat: e }, 400));
  if (g('laman', 9)) return borang ? ke('/terima-kasih') : jawab({ ok: 1 }); // bot mengisi medan tersembunyi
  const n = g('n', 80), h = kemasTel(g('h', 20));
  if (!n) return salah('Isi nama anda dulu.');
  if (!h) return salah('Nombor telefon tak lengkap. Contoh: 012-345 6789.');
  const kunci = await cincang(env, request, 'lead');
  if (await db.terlalu(env, kunci, 10, 3600)) return salah('Terlalu banyak borang dihantar. Cuba lagi sejam lagi, atau WhatsApp saya terus.');
  const l = g('listing', 100) && await db.satu(env, g('listing', 100)), ada = l && l.o !== 1;
  const s = PUNCA.includes(g('s', 40)) ? g('s', 40) : ada ? 'Borang listing' : 'Borang hubungi';
  const nota = g('nota', 500);
  await env.DB.prepare('INSERT INTO lead (c, n, h, p, listing, s, dari, kempen, f, log) VALUES (?,?,?,?,?,?,?,?,?,?)')
    .bind(db.kini(), n, h, ada ? l.n : g('p', 200), ada ? l.id : '', s, g('dari', 40) || 'Tidak diketahui', g('kempen', 80), db.hariMY(), JSON.stringify(nota ? [{ t: db.kini(), x: nota }] : [])).run();
  await db.catat(env, kunci);
  ctx.waitUntil(beritahuLead(env, tapak, { n, h, p: ada ? l.n : g('p', 200), s, dari: g('dari', 40), kempen: g('kempen', 80), nota }));
  return borang ? ke('/terima-kasih') : jawab({ ok: 1 });
}

export async function kira(env, request) {
  const m = (await request.text()).slice(0, 120).match(/^(v|w):([a-z0-9-]*)$/);
  if (!m) return new Response(null, { status: 204 });
  const kerja = [];
  if (m[1] === 'w') kerja.push(env.DB.prepare('INSERT INTO klik (hari, n) VALUES (?, 1) ON CONFLICT(hari) DO UPDATE SET n = n + 1').bind(db.hariMY()));
  if (m[2]) kerja.push(env.DB.prepare(`UPDATE listing SET ${m[1] === 'v' ? 'lihat = lihat + 1' : 'wa = wa + 1'} WHERE id = ? AND o = 0`).bind(m[2]));
  if (kerja.length) await env.DB.batch(kerja);
  return new Response(null, { status: 204 });
}

// ---------- Gambar (KV): img/<id>/l ialah 1600px, img/<id>/s ialah 800px ----------
const jenisImej = (b) => (b[0] === 0xff && b[1] === 0xd8 ? 'image/jpeg' : b[0] === 0x89 && b[1] === 0x50 ? 'image/png'
  : String.fromCharCode(...b.slice(0, 4)) === 'RIFF' && String.fromCharCode(...b.slice(8, 12)) === 'WEBP' ? 'image/webp' : '');
export async function muatNaik(env, request, url) {
  const saiz = url.searchParams.get('saiz') === 's' ? 's' : 'l', beri = url.searchParams.get('id');
  if (beri && !/^[a-f0-9]{32}$/.test(beri)) return jawab({ ralat: 'Gambar tak sah.' }, 400);
  const isi = await request.arrayBuffer(), type = jenisImej(new Uint8Array(isi.slice(0, 12)));
  if (!type) return jawab({ ralat: 'Guna gambar JPG, PNG atau WebP.' }, 415);
  if (isi.byteLength > 5e6) return jawab({ ralat: 'Gambar terlalu besar.' }, 413);
  const id = beri || crypto.randomUUID().replace(/-/g, '');
  if (beri && await env.PHOTOS.get(`img/${id}/${saiz}`, 'arrayBuffer')) return jawab({ ralat: 'Gambar ini dah ada.' }, 409);
  await env.PHOTOS.put(`img/${id}/${saiz}`, isi, { metadata: { type } });
  return jawab({ id });
}
export const buangGambar = (env, ids) => Promise.all(ids.flatMap((id) => ['l', 's'].map((z) => env.PHOTOS.delete(`img/${id}/${z}`))));

// ---------- Video (KV): dipotong 2MB supaya iPhone boleh minta sebahagian ----------
const POTONG = 2 << 20, VIDEO_MAX = 40e6;
export async function muatVideo(env, request, url) {
  const n = +url.searchParams.get('n'), beri = url.searchParams.get('id');
  if (!Number.isInteger(n) || n < 0 || n * POTONG >= VIDEO_MAX || (n ? !/^[a-f0-9]{32}$/.test(beri) : beri)) return jawab({ ralat: 'Video tak sah.' }, 400);
  const isi = await request.arrayBuffer(), awal = String.fromCharCode(...new Uint8Array(isi.slice(4, 8)));
  if (!isi.byteLength || isi.byteLength > POTONG) return jawab({ ralat: 'Potongan video tak sah.' }, 413);
  if (!n && awal !== 'ftyp') return jawab({ ralat: 'Guna video MP4.' }, 415);
  const id = beri || crypto.randomUUID().replace(/-/g, '');
  if (n && await env.PHOTOS.get(`vid/${id}/${n}`, 'arrayBuffer')) return jawab({ ralat: 'Potongan ini dah ada.' }, 409);
  await env.PHOTOS.put(`vid/${id}/${n}`, isi);
  return jawab({ id });
}
export const buangVideo = (env, v) => v && Promise.all([buangGambar(env, [v.muka]), ...Array.from({ length: Math.ceil(v.saiz / POTONG) }, (_, i) => env.PHOTOS.delete(`vid/${v.id}/${i}`))]);
export async function klip(env, request, id, saiz) {
  const h = { 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Cache-Control': 'public, max-age=31536000, immutable' };
  const m = (request.headers.get('Range') || '').match(/^bytes=(\d*)-(\d*)$/), ada = m && (m[1] || m[2]);
  let a = 0, z = saiz - 1;
  if (ada) { if (m[1]) { a = +m[1]; if (m[2]) z = Math.min(z, +m[2]); } else a = Math.max(0, saiz - +m[2]); }
  if (saiz > VIDEO_MAX || a > z) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${saiz}` } });
  const ambil = (i) => env.PHOTOS.get(`vid/${id}/${i}`, { type: 'arrayBuffer', cacheTtl: 86400 });
  let i = Math.floor(a / POTONG), b = await ambil(i);
  const hujung = Math.floor(z / POTONG);
  if (!b) return new Response('Tiada video', { status: 404 });
  const isi = new ReadableStream({
    async pull(c) {
      b ||= await ambil(i);
      if (!b) return c.error(new Error('Potongan video hilang'));
      c.enqueue(new Uint8Array(b, i * POTONG < a ? a - i * POTONG : 0).subarray(0, z + 1 - Math.max(a, i * POTONG)));
      b = null;
      if (i++ >= hujung) c.close();
    },
  });
  return new Response(isi, { status: ada ? 206 : 200, headers: { ...h, 'Content-Length': String(z - a + 1), ...(ada && { 'Content-Range': `bytes ${a}-${z}/${saiz}` }) } });
}
export async function imej(env, request, ctx, id, saiz) {
  const tepi = globalThis.caches?.default, dulu = await tepi?.match(request);
  if (dulu) return dulu;
  let r = await env.PHOTOS.getWithMetadata(`img/${id}/${saiz}`, 'arrayBuffer');
  if (!r.value && saiz === 's') r = await env.PHOTOS.getWithMetadata(`img/${id}/l`, 'arrayBuffer');
  if (!r.value) return new Response('Tiada gambar', { status: 404 });
  const res = new Response(r.value, { headers: { 'Content-Type': r.metadata?.type || 'image/jpeg', 'Cache-Control': 'public, max-age=31536000, immutable' } });
  if (tepi) ctx.waitUntil(tepi.put(request, res.clone()));
  return res;
}
