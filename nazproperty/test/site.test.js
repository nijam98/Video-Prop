import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm as rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { getPlatformProxy } from 'wrangler';
import worker from '../src/index.js';
import { normalPhone } from '../src/public.js';
import { slugify, seoTitle, seoDesc } from '../public/shared.js';

const B = 'https://nazproperty.my', PASSWORD = 'kata-laluan-ujian';
let proxy, env, dir, cookie;
const jobs = [], ctx = { waitUntil: (p) => jobs.push(p) };
const call = (path, o = {}) => worker.fetch(new Request(path.startsWith('http') ? path : B + path, { redirect: 'manual', ...o }), env, ctx);
const text = async (path, o) => (await call(path, o)).text();
const post = (path, data, headers = {}) => call(path, { method: 'POST', body: new URLSearchParams(data), headers: { Origin: B, ...headers } });
const save = (data, path = '/admin/projek/baru') => post(path, { publish: '1', state: 'Kedah', ...data }, { Cookie: cookie });

before(async () => {
  dir = await mkdtemp(join(tmpdir(), 'naz-'));
  proxy = await getPlatformProxy({ persist: { path: dir }, envFiles: [] });
  env = { DB: proxy.env.DB, PHOTOS: proxy.env.PHOTOS, SITE_URL: B, ADMIN_PASSWORD: PASSWORD };
  const r = await post('/admin/login', { password: PASSWORD });
  cookie = r.headers.get('Set-Cookie').split(';')[0];
});
after(async () => { await Promise.all(jobs); await proxy.dispose(); await rmdir(dir, { recursive: true, force: true }); });

test('nombor telefon Malaysia dikemaskan', () => {
  assert.equal(normalPhone('012-345 6789'), '60123456789');
  assert.equal(normalPhone('+60 11-1234 5678'), '601112345678');
  assert.equal(normalPhone('+65 9123 4567'), '6591234567');
  for (const bad of ['', '123', '99999999999999999']) assert.equal(normalPhone(bad), '');
});

test('alamat, tajuk dan ringkasan automatik', () => {
  assert.equal(slugify('Taman Seri & Indah, Fasa 2!'), 'taman-seri-dan-indah-fasa-2');
  assert.equal(seoTitle({ title: 'Taman A', area: 'Jitra', price_min: 250000 }), 'Taman A, Jitra | RM250,000 | NAZ Property');
  assert.ok(seoDesc({ title: 'Taman A', area: 'Jitra', description: 'ayat '.repeat(100) }).length <= 158);
});

test('projek terbit terus masuk halaman, carian, kawasan dan sitemap', async () => {
  const r = await save({ title: 'Taman Ujian', area: 'Changlun', price_min: 'RM 268k', keywords: 'dekat uum', description: '<b>tebal</b>' });
  assert.match(r.headers.get('Location'), /\/admin\/projek\/\d+\?ok=1/);
  const page = await text('/projek/taman-ujian-changlun');
  assert.match(page, /<title>Taman Ujian, Changlun \| RM268,000/);
  assert.match(page, /rel="canonical" href="https:\/\/nazproperty\.my\/projek\/taman-ujian-changlun"/);
  assert.ok(page.includes('&lt;b&gt;tebal') && !page.includes('<b>tebal'));
  assert.ok(!/<\/div>\s*0\s*<div/.test(page));
  assert.ok((await text('/projek?q=uum')).includes('Taman Ujian'));
  assert.ok(!(await text('/projek?q=tiadalangsung')).includes('Taman Ujian'));
  assert.ok((await text('/kawasan/changlun')).includes('Taman Ujian'));
  const map = await text('/sitemap.xml');
  assert.ok(map.includes('/projek/taman-ujian-changlun') && map.includes('/kawasan/changlun'));
});

test('draf tidak kelihatan kepada orang awam', async () => {
  await save({ title: 'Projek Rahsia', area: 'Jitra', publish: '0' });
  assert.equal((await call('/projek/projek-rahsia-jitra')).status, 404);
  assert.ok(!(await text('/sitemap.xml')).includes('rahsia'));
  assert.match(await text('/admin/pratonton/projek-rahsia-jitra'), /Kata laluan/);
  assert.match(await text('/admin/pratonton/projek-rahsia-jitra', { headers: { Cookie: cookie } }), /pratonton draf/);
});

test('tajuk sama dapat alamat lain, alamat lama dihantar ke alamat baru', async () => {
  const a = (await save({ title: 'Desa Kembar', area: 'Gurun' })).headers.get('Location').split('?')[0];
  await save({ title: 'Desa Kembar', area: 'Gurun' });
  assert.equal((await call('/projek/desa-kembar-gurun-2')).status, 200);
  await save({ title: 'Desa Kembar', area: 'Gurun', slug: 'desa-baru' }, a);
  const r = await call('/projek/desa-kembar-gurun');
  assert.deepEqual([r.status, r.headers.get('Location')], [301, '/projek/desa-baru']);
});

test('gambar disimpan dan dipadam bersama projek', async () => {
  const up = (q, body) => call('/admin/api/photo?' + q, { method: 'POST', body, headers: { Origin: B, Cookie: cookie } });
  const jpg = new Uint8Array([0xff, 0xd8, 0xff, 1, 2, 3]);
  const { id } = await (await up('size=l', jpg)).json();
  await up('size=s&id=' + id, jpg);
  assert.equal((await up('size=l', '<svg/>')).status, 415);
  const loc = (await save({ title: 'Ada Gambar', area: 'Jitra', photos: JSON.stringify([{ id, w: 10, h: 10 }]) })).headers.get('Location').split('?')[0];
  const img = await call(`/img/${id}-l/ada-gambar-1.jpg`);
  assert.deepEqual([img.status, img.headers.get('Content-Type')], [200, 'image/jpeg']);
  await post(loc + '/padam', {}, { Cookie: cookie });
  await Promise.all(jobs);
  assert.equal((await call(`/img/${id}-l/ada-gambar-1.jpg`)).status, 404);
});

test('borang lead, dashboard dan CSV', async () => {
  assert.equal((await post('/hubungi', { nama: 'Ali', telefon: '12' })).status, 400);
  const r = await post('/hubungi', { nama: '=Ali', telefon: '0123456789', projek: 'taman-ujian-changlun', sumber: 'TikTok' });
  assert.equal(r.headers.get('Location'), '/terima-kasih?projek=taman-ujian-changlun');
  await post('/hubungi', { nama: 'Bot', telefon: '0123456780', laman: 'http://spam' });
  const list = await text('/admin/lead', { headers: { Cookie: cookie } });
  assert.ok(list.includes('=Ali') && list.includes('TikTok') && !list.includes('Bot<'));
  assert.ok((await text('/admin/lead.csv', { headers: { Cookie: cookie } })).includes(`"'=Ali"`));
  assert.equal((await call('/admin', { headers: { Cookie: cookie } })).status, 200);
  for (let i = 0; i < 12; i++) await post('/hubungi', { nama: 'X', telefon: '0123456789' });
  assert.equal((await post('/hubungi', { nama: 'X', telefon: '0123456789' })).status, 400);
});

test('admin dilindungi', async () => {
  assert.ok(!(await text('/admin/lead')).includes('Ali'));
  assert.ok(!(await text('/admin/lead.csv')).includes('Ali'));
  const far = String(Math.floor(Date.now() / 1000) + 9999);
  assert.ok(!(await text('/admin/lead', { headers: { Cookie: `naz_admin=${far}.${'a'.repeat(64)}` } })).includes('Ali'));
  assert.equal((await post('/admin/projek/1/padam', {}, { Cookie: cookie, Origin: 'https://lain.example' })).status, 403);
  const open = await worker.fetch(new Request(B + '/admin/login', { method: 'POST', body: new URLSearchParams({ password: '' }), headers: { Origin: B } }), { ...env, ADMIN_PASSWORD: '' }, ctx);
  assert.equal(open.headers.get('Set-Cookie'), null);
});

test('www, workers.dev dan alamat pelik', async () => {
  assert.equal((await call('https://www.nazproperty.my/projek?q=a')).headers.get('Location'), B + '/projek?q=a');
  assert.equal((await call('https://nazproperty.abc.workers.dev/')).headers.get('X-Robots-Tag'), 'noindex');
  assert.equal((await call(B + '//jahat.example/')).headers.get('Location'), '/jahat.example');
  assert.match(await text('/robots.txt'), /Sitemap: https:\/\/nazproperty\.my\/sitemap\.xml/);
});
