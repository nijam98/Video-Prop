import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm as rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { getPlatformProxy } from 'wrangler';
import worker from '../src/index.js';
import { kemasTel } from '../src/api.js';
import { slugify, ansuran, pinjaman } from '../public/shared.js';

const B = 'https://nazproperty.my', KATA = 'kata-laluan-ujian';
let proxy, env, dir, cookie;
const kerja = [], ctx = { waitUntil: (p) => kerja.push(p) };
const buka = (path, o = {}) => worker.fetch(new Request(path.startsWith('http') ? path : B + path, { redirect: 'manual', ...o }), env, ctx);
const teks = async (path, o) => (await buka(path, o)).text();
const hantar = (path, isi, h = {}) => buka(path, { method: 'POST', body: typeof isi === 'string' || isi instanceof Uint8Array || isi instanceof URLSearchParams ? isi : JSON.stringify(isi), headers: { Origin: B, 'Content-Type': 'application/json', ...h } });
const api = async (n, isi) => { const r = await hantar('/admin/api/' + n, isi, { Cookie: cookie }); return { status: r.status, ...await r.json() }; };
const data = async (path) => JSON.parse((await teks(path, { headers: { Cookie: cookie } })).match(/id="data">([\s\S]*?)<\/script>/)[1]);
const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10, 0, 0, 0, 0, 1, 2]);
const L = (r, o = 0) => api('listing', { r: { fk: 'Sub-sale', fj: 'Teres', fa: 'Jitra', ...r }, im: [], o });

before(async () => {
  dir = await mkdtemp(join(tmpdir(), 'naz-'));
  proxy = await getPlatformProxy({ persist: { path: dir }, envFiles: [] });
  env = { DB: proxy.env.DB, PHOTOS: proxy.env.PHOTOS, SITE_URL: B, ADMIN_PASSWORD: KATA };
  assert.equal((await buka('/')).status, 503); // tertutup sehingga tetapan lengkap
  const r = await hantar('/admin/masuk', new URLSearchParams({ kata: KATA }), { 'Content-Type': 'application/x-www-form-urlencoded' });
  cookie = r.headers.get('Set-Cookie').split(';')[0];
  assert.equal((await api('tetapan', { nama: 'Ali Contoh', tel: '012-345 6789', ren: 'REN 00000', firma: 'Firma Contoh' })).lengkap, true);
});
after(async () => { await Promise.all(kerja); await proxy.dispose(); await rmdir(dir, { recursive: true, force: true }); });

test('nombor telefon, alamat dan kiraan', () => {
  assert.equal(kemasTel('012-345 6789'), '60123456789');
  assert.equal(kemasTel('+60 11-1234 5678'), '601112345678');
  assert.equal(kemasTel('+65 9123 4567'), '6591234567');
  for (const x of ['', '123', '99999999999999999']) assert.equal(kemasTel(x), '');
  assert.equal(slugify('Taman Seri & Indah, Fasa 2!'), 'taman-seri-dan-indah-fasa-2');
  assert.ok(ansuran(300000) > 1100 && ansuran(300000) < 1300);
  assert.ok(pinjaman(5000, 500, 35)[0] > 0);
});

test('tanpa listing, ruang kosong disorokkan', async () => {
  const h = await teks('/');
  assert.ok(!h.includes('id="pj"') && !h.includes('id="wl"') && !h.includes('0 listing'));
  assert.ok(!(await teks('/data-pasaran')).includes('id="lt2"'));
});

test('listing baru terus masuk halaman, carian, kawasan, jenis dan sitemap', async () => {
  const { id } = await L({ fn: 'Taman Ujian', fp: '268000', fd: '<b>tebal</b> $& dekat uum' });
  assert.equal(id, 'taman-ujian');
  assert.equal((await L({ fn: 'Taman Ujian' }, 1)).id, 'taman-ujian-2');
  assert.ok((await teks('/')).includes('id="pj"'));
  const h = await teks('/projek/taman-ujian');
  assert.match(h, /<title>[^<]*Taman Ujian/); assert.match(h, /rel="canonical" href="https:\/\/nazproperty\.my\/projek\/taman-ujian"/);
  assert.match(h, /<meta name="description" content="[^"]{40,}/); assert.match(h, /<meta name="keywords" content="[^"]*Jitra/i);
  assert.ok(h.includes('&#60;b&#62;tebal') && !h.includes('<b>tebal') && h.includes('$&#38; dekat'));
  for (const x of ['/', '/projek', '/projek?q=uum', '/kawasan/jitra', '/jenis/teres', '/sitemap.xml']) assert.ok((await teks(x)).includes('/projek/taman-ujian'), x);
  assert.ok(!(await teks('/projek?q=tiadalangsung')).includes('href="/projek/taman-ujian"'));
  const m = await teks('/sitemap.xml');
  assert.ok(m.includes('/kawasan/jitra') && !m.includes('taman-ujian-2'));
});

test('draf hanya untuk admin, terjual keluar daripada senarai', async () => {
  const { id } = await L({ fn: 'Projek Rahsia' }, 1);
  assert.equal((await buka('/projek/' + id)).status, 404);
  assert.ok(!(await teks('/admin/pratonton/' + id)).includes('Projek Rahsia'));
  assert.ok((await teks('/admin/pratonton/' + id, { headers: { Cookie: cookie } })).includes('Projek Rahsia'));
  await api('status', { id, o: 2 });
  assert.match(await teks('/projek/' + id), /terjual/i);
});

test('ubah kekalkan alamat, padam buang gambar', async () => {
  const g = (await api('gambar?saiz=l', PNG)).id; await api(`gambar?saiz=s&id=${g}`, PNG);
  const { id } = await api('listing', { r: { fn: 'Rumah A', fa: 'Kulim' }, im: [{ id: g, w: 4, h: 3 }], o: 0 });
  assert.equal((await buka(`/img/${g}-s/a.jpg`)).headers.get('Content-Type'), 'image/png');
  assert.equal((await api('listing', { id, r: { fn: 'Rumah B', fa: 'Kulim' }, im: [{ id: g }], o: 0 })).id, id);
  assert.match(await teks('/projek/' + id), /Rumah B/);
  await api('padam', { id }); await Promise.all(kerja);
  assert.equal((await buka('/projek/' + id)).status, 404);
  assert.equal((await env.PHOTOS.get(`img/${g}/l`)), null);
  assert.equal((await api('gambar?saiz=l', '<svg onload=alert(1)>')).status, 415);
});

test('borang lead masuk dashboard dan boleh di-follow-up', async () => {
  assert.equal((await hantar('/api/lead', { n: 'Siti', h: '013-222 3344', listing: 'taman-ujian', dari: 'TikTok', nota: 'Jitra' })).status, 200);
  assert.equal((await hantar('/api/lead', { n: 'Siti', h: '12' })).status, 400);
  assert.equal((await hantar('/api/lead', { n: 'Bot', h: '0132223344', laman: 'x' })).status, 200);
  assert.equal((await hantar('/api/lead', new URLSearchParams({ n: 'Tanpa skrip', h: '0132223345', p: 'Beli rumah' }), { 'Content-Type': 'application/x-www-form-urlencoded' })).headers.get('Location'), '/terima-kasih');
  assert.equal((await hantar('/api/lead', { n: 'X', h: '0132223344' }, { Origin: 'https://lain.com' })).status, 403);
  const d = await data('/admin'), l = d.L.find((x) => x.n === 'Siti');
  assert.equal(d.L.length, 2); assert.equal(l.p, 'Taman Ujian'); assert.equal(l.dari, 'TikTok'); assert.equal(JSON.parse(l.log)[0].x, 'Jitra');
  await api('lead', { id: l.id, st: 'Temujanji', f: '2027-01-02', nota: 'Tengok Sabtu' });
  const k = (await data('/admin')).L.find((x) => x.id === l.id);
  assert.deepEqual([k.st, k.f, JSON.parse(k.log).length], ['Temujanji', '2027-01-02', 2]);
  assert.equal((await api('lead', { n: '=1+1', h: '0111111222', st: 'Baru', dari: 'Facebook' })).L.length, 3);
  assert.ok((await teks('/admin/lead.csv', { headers: { Cookie: cookie } })).includes(`"'=1+1"`));
  await api('lead', { id: l.id, padam: 1 }); assert.equal((await data('/admin')).L.length, 2);
});

test('kiraan lawatan dan klik', async () => {
  for (const x of ['v:taman-ujian', 'w:taman-ujian', 'w:', 'bukan']) assert.equal((await hantar('/api/klik', x)).status, 204);
  const p = (await data('/admin/listing')).P.find((x) => x.id === 'taman-ujian');
  assert.deepEqual([p.lihat, p.wa, (await data('/admin')).klik], [1, 1, 2]);
});

test('semua halaman awam hidup dengan tajuk sendiri dan pautan tak putus', async () => {
  const siap = new Set(), baru = ['/'], tajuk = new Map();
  while (baru.length) {
    const p = baru.pop(); if (siap.has(p)) continue; siap.add(p);
    const r = await buka(p); assert.equal(r.status, 200, p); const h = await r.text();
    if (!r.headers.get('Content-Type').includes('html')) continue;
    assert.ok(!/\{\{|undefined|NaN/.test(h.replace(/<script[\s\S]*?<\/script>/g, '')), p); assert.equal((h.match(/<h1/g) || []).length, 1, 'h1 ' + p);
    const t = h.match(/<title>([^<]+)/)[1]; if (!/noindex/.test(h)) { assert.ok(!tajuk.has(t), `${t}: ${p} ${tajuk.get(t)}`); tajuk.set(t, p); assert.match(h, /name="description" content="[^"]{30,}/, p); }
    for (const [, u] of h.matchAll(/<a [^>]*href="(\/[^"#]*)/g)) if (!u.startsWith('/admin')) baru.push(u.replace(/&amp;/g, '&'));
  }
  for (const [, u] of (await teks('/sitemap.xml')).matchAll(/<loc>https:\/\/nazproperty\.my([^<]*)/g)) assert.ok(siap.has(u || '/'), 'tiada pautan ke ' + u);
  assert.ok(siap.size > 40); assert.equal((await buka('/tiada-langsung')).status, 404);
});

test('testimoni dan video hanya muncul bila ada', async () => {
  assert.equal((await buka('/testimoni')).status, 404); assert.equal((await buka('/video')).status, 404);
  await api('tetapan', { testimoni: [{ n: 'Ujian', g: 'Pembeli', t: 'Kata ujian' }, { n: '', t: 'x' }], video: [{ t: 'Tour', u: 'javascript:alert(1)' }] });
  assert.match(await teks('/testimoni'), /Kata ujian/); assert.equal((await buka('/video')).status, 404);
  await api('tetapan', { testimoni: [] });
});

test('admin dilindungi', async () => {
  assert.ok(!(await teks('/admin')).includes('id="data"'));
  assert.equal((await hantar('/admin/api/listing', { r: { fn: 'x' } })).status, 401);
  assert.equal((await hantar('/admin/api/status', {}, { Cookie: cookie, Origin: 'https://lain.com' })).status, 403);
  assert.equal((await hantar('/admin/api/status', {}, { Cookie: cookie.slice(0, -2) + 'xx' })).status, 401);
  const cuba = () => hantar('/admin/masuk', new URLSearchParams({ kata: 'salah' }), { 'Content-Type': 'application/x-www-form-urlencoded' });
  for (let i = 0; i < 8; i++) assert.equal((await cuba()).status, 401);
  assert.equal((await cuba()).status, 429);
});

test('www ke alamat utama, alamat ujian tidak diindeks', async () => {
  assert.equal((await buka('https://www.nazproperty.my/projek?a=1')).headers.get('Location'), B + '/projek?a=1');
  assert.equal((await buka('https://nazproperty.contoh.workers.dev/')).headers.get('X-Robots-Tag'), 'noindex');
  assert.match(await teks('/robots.txt'), /Disallow: \/admin[\s\S]*Sitemap: https:\/\/nazproperty\.my\/sitemap\.xml/);
});

test('kunci pembantu hanya untuk listing', async () => {
  const guna = (k, path, isi) => buka('/pembantu/' + path, { method: isi ? 'POST' : 'GET', body: isi instanceof Uint8Array ? isi : isi && JSON.stringify(isi), headers: k ? { Authorization: 'Bearer ' + k } : {} });
  assert.equal((await guna('', 'listing')).status, 401);
  assert.equal((await hantar('/admin/api/kunci', {})).status, 401); // perlu log masuk
  const { kunci } = await api('kunci', {});
  assert.match(kunci, /^naz_[a-f0-9]{64}$/);
  assert.ok(!/kunciPembantu/.test(await teks('/admin/tetapan', { headers: { Cookie: cookie } })));
  assert.equal((await guna('naz_' + '0'.repeat(64), 'listing')).status, 401);
  const g = await (await guna(kunci, 'gambar?saiz=l', PNG)).json();
  assert.equal((await guna(kunci, 'gambar?saiz=s&id=' + g.id, PNG)).status, 200);
  assert.equal((await guna(kunci, 'gambar?saiz=l&id=' + g.id, PNG)).status, 409); // tak boleh tindih gambar sedia ada
  const r = await (await guna(kunci, 'listing', { r: { fn: 'Taman Pembantu', fk: 'Sub-sale', fj: 'Teres', fa: 'Jitra', fp: '250000' }, im: [{ id: g.id, w: 9, h: 9 }], o: 0 })).json();
  assert.equal(r.id, 'taman-pembantu');
  assert.equal((await buka('/projek/taman-pembantu')).status, 200);
  assert.ok((await (await guna(kunci, 'listing')).json()).P.some((p) => p.id === r.id));
  assert.equal((await guna(kunci, 'status', { id: r.id, o: 2 })).status, 200);
  for (const x of ['lead', 'padam', 'tetapan', 'kunci']) assert.equal((await guna(kunci, x, { id: r.id })).status, 403, x);
  for (const x of ['/admin', '/admin/lead.csv']) assert.ok(!(await teks(x, { headers: { Authorization: 'Bearer ' + kunci } })).includes('id="data"'), x);
  assert.equal((await hantar('/admin/api/lead', {}, { Authorization: 'Bearer ' + kunci })).status, 401);
  await api('kunci', { buang: 1 });
  assert.equal((await guna(kunci, 'listing')).status, 401);
  await api('padam', { id: r.id });
});

test('http dan www dibawa ke alamat selamat', async () => {
  for (const x of ['http://nazproperty.my/projek?q=a', 'http://www.nazproperty.my/projek?q=a', 'https://www.nazproperty.my/projek?q=a']) {
    const r = await buka(x);
    assert.equal(r.status, 301); assert.equal(r.headers.get('Location'), B + '/projek?q=a');
  }
});

test('kod pengesahan Google keluar di muka depan', async () => {
  assert.ok(!(await teks('/')).includes('google-site-verification'));
  env.GOOGLE_KOD = 'kod-contoh';
  try { assert.equal((await teks('/')).split('<meta name="google-site-verification" content="kod-contoh">').length, 2); } finally { delete env.GOOGLE_KOD; }
});

test('video listing: muat naik berpotong, julat bait dan padam', async () => {
  const P = 2 << 20, penuh = new Uint8Array(P + 1000).map((_, i) => i % 251);
  penuh.set([0, 0, 0, 24, 0x66, 0x74, 0x79, 0x70]);
  const naik = async (n, isi, id) => { const r = await hantar(`/admin/api/video?n=${n}${id ? '&id=' + id : ''}`, isi, { Cookie: cookie }); return { status: r.status, ...await r.json() }; };
  assert.equal((await naik(0, PNG)).status, 415);
  const { id } = await naik(0, penuh.slice(0, P));
  assert.equal((await naik(1, penuh.slice(P), id)).status, 200);
  assert.equal((await naik(1, penuh.slice(P), id)).status, 409);
  const g = await api('gambar', PNG), fm = `${id}-${penuh.length}-${g.id}`, src = `/klip/${id}-${penuh.length}.mp4`;
  const julat = async (r) => { const x = await buka(src, r ? { headers: { Range: r } } : {}); return [x.status, x.headers.get('Content-Range'), new Uint8Array(await x.arrayBuffer())]; };
  assert.deepEqual(await julat(), [200, null, penuh]);
  assert.deepEqual(await julat('bytes=0-1'), [206, `bytes 0-1/${penuh.length}`, penuh.slice(0, 2)]);
  assert.deepEqual(await julat(`bytes=${P - 5}-${P + 5}`), [206, `bytes ${P - 5}-${P + 5}/${penuh.length}`, penuh.slice(P - 5, P + 6)]);
  assert.deepEqual((await julat(`bytes=${P + 10}-`))[2], penuh.slice(P + 10));
  assert.deepEqual((await julat('bytes=-7'))[2], penuh.slice(-7));
  assert.equal((await julat(`bytes=${penuh.length}-`))[0], 416);
  const l = await L({ fn: 'Taman Video', fp: '300000', fm });
  const h = await teks('/projek/' + l.id);
  assert.ok(h.includes(`<source src="${src}"`) && h.includes('VideoObject'));
  const bukan = await L({ fn: 'Taman Tanpa Video', fm: '"><script>' });
  assert.ok(!(await teks('/projek/' + bukan.id)).includes('<video'));
  await api('padam', { id: l.id }); await api('padam', { id: bukan.id }); await Promise.all(kerja);
  assert.equal(await env.PHOTOS.get(`vid/${id}/0`), null);
});

test('muka depan tanpa senarai panduan', async () => {
  assert.ok(!(await teks('/')).includes('id="art"'));
  assert.ok((await teks('/data-pasaran')).includes('id="art"')); assert.ok((await teks('/')).includes('href="/panduan"'));
});

test('dua akaun TikTok', async () => {
  assert.ok(!(await teks('/')).includes('id="tiktok"'));
  await api('tetapan', { tiktok: 'https://www.tiktok.com/@akaun.satu', tiktok2: 'https://www.tiktok.com/@akaun_dua' });
  for (const x of ['/', '/hubungi', '/tentang']) { const h = await teks(x); assert.ok(h.includes('Akaun utama') && h.includes('@akaun.satu') && h.includes('Ilmu property') && h.includes('@akaun_dua'), x); }
  await api('tetapan', { tiktok: '', tiktok2: '' });
  env.TIKTOK = 'https://www.tiktok.com/@asal';
  try { assert.ok((await teks('/')).includes('@asal')); } finally { delete env.TIKTOK; }
});

test('notifikasi Telegram: sambung, lead, gagal dan putus', async () => {
  const asal = globalThis.fetch, hantaran = [], TOKEN = '1234567890:' + 'A'.repeat(35); let mesej = [], rosak = false;
  globalThis.fetch = async (u, o) => {
    u = String(u); if (!u.startsWith('https://api.telegram.org/')) return asal(u, o);
    const k = u.split('/').pop(), isi = JSON.parse(o.body);
    if (rosak) throw new Error('putus');
    if (!u.includes(TOKEN)) return Response.json({ ok: false }, { status: 401 });
    if (k === 'sendMessage') hantaran.push(isi);
    return Response.json({ ok: true, result: k === 'getMe' ? { username: 'contoh_bot' } : k === 'getUpdates' ? mesej : {} });
  };
  const isiLead = async (n) => { const r = await hantar('/api/lead', { n, h: '0123456789', nota: 'Jitra', dari: 'TikTok', kempen: 'naz' }); await Promise.all(kerja); return r.status; };
  try {
    assert.equal((await hantar('/admin/api/telegram', { token: TOKEN })).status, 401); // perlu log masuk
    assert.equal((await api('telegram', { token: 'salah' })).status, 400);
    assert.equal((await api('telegram', { token: '9999999999:' + 'B'.repeat(35) })).status, 400);
    const { telegram: t } = await api('telegram', { token: 'Use this token: ' + TOKEN });
    assert.match(t.pautan, /^https:\/\/t\.me\/contoh_bot\?start=[a-f0-9]{32}$/); assert.equal(t.aktif, false);
    assert.equal(await isiLead('Belum Sambung'), 200); assert.equal(hantaran.length, 0);
    mesej = [{ message: { text: '/start orang-lain', chat: { id: 5, type: 'private' } } }];
    assert.equal((await api('telegram', { semak: 1 })).status, 400); // orang lain tak boleh sambung
    mesej.push({ message: { text: '/start ' + t.pautan.split('=')[1], chat: { id: 77, type: 'private' } } });
    assert.equal((await api('telegram', { semak: 1 })).telegram.aktif, true);
    const h = await teks('/admin/tetapan', { headers: { Cookie: cookie } });
    assert.ok(!h.includes(TOKEN) && !(await teks('/')).includes(TOKEN));
    assert.equal(await isiLead('Ahmad <b>'), 200);
    const m = hantaran.at(-1);
    assert.equal(m.chat_id, '77'); assert.match(m.text, /Nama: Ahmad <b>\nTelefon: \+60123456789/); assert.match(m.text, /Dari: TikTok, naz\nNota: Jitra/); assert.equal(m.parse_mode, undefined);
    assert.equal(m.reply_markup.inline_keyboard[0][0].url, 'https://wa.me/60123456789');
    rosak = true; assert.equal(await isiLead('Masih Simpan'), 200); rosak = false;
    assert.ok((await data('/admin')).L.some((l) => l.n === 'Masih Simpan'));
    await api('telegram', { buang: 1 }); const n = hantaran.length; await isiLead('Lepas Putus'); assert.equal(hantaran.length, n);
  } finally { globalThis.fetch = asal; }
});
