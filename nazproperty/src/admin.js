import { html, raw, respond, redirect, json, jsonScript } from './html.js';
import { BRAND, priceText, seoChecks } from '../public/shared.js';
import * as db from './db.js';
import { isAdmin, checkPassword, passwordReady, sessionCookie, clearCookie, sameOrigin, visitorKey, MIN_PASSWORD } from './auth.js';
import { projectPage, photoUrl, phoneLabel, normalPhone } from './public.js';

const day = (t) => new Date((t + db.MYT) * 1000).toISOString().slice(0, 10);
const niceDate = (t) => new Date((t + db.MYT) * 1000).toLocaleString('ms-MY', { timeZone: 'UTC', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
const niceDay = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('ms-MY', { timeZone: 'UTC', day: 'numeric', month: 'short' });
const opt = (list, sel, blank) => html`${blank !== undefined && html`<option value="">${blank}</option>`}${list.map((o) => {
  const [v, l] = Array.isArray(o) ? o : [o, o];
  return html`<option value="${v}"${String(v) === String(sel ?? '') ? raw(' selected') : ''}>${l}</option>`;
})}`;

function shell({ title, nav, body, status, script }) {
  const tab = (href, id, label) => html`<a href="${href}"${nav === id ? raw(' aria-current="page"') : ''}>${label}</a>`;
  return respond(html`<html lang="ms-MY"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow"><title>${title} · Admin ${BRAND}</title><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/admin.css">${script && html`<script type="module" src="/admin.js"></script>`}</head>
<body class="adm"><header class="top"><div class="wrap"><a class="brand" href="/admin"><b>NAZ</b><span>Admin</span></a>
${nav && html`<nav aria-label="Menu admin">${tab('/admin', 'dash', 'Dashboard')}${tab('/admin/projek', 'projek', 'Projek')}${tab('/admin/lead', 'lead', 'Lead')}${tab('/admin/tetapan', 'set', 'Tetapan')}</nav>`}
</div></header><main class="wrap page">${body}</main></body></html>`, { status, headers: { 'Cache-Control': 'no-store' } });
}

const loginPage = (env, error, status = 200) => shell({
  title: 'Log masuk', status,
  body: html`<div class="login"><h1>Log masuk admin</h1>${passwordReady(env) ? html`<form method="post" action="/admin/login">
  ${error && html`<p class="err" role="alert">${error}</p>`}
  <label>Kata laluan<input type="password" name="password" required autocomplete="current-password" autofocus></label>
  <button class="btn wide" type="submit">Log masuk</button></form>` : html`<p class="notice">Kata laluan admin belum ditetapkan. Di Cloudflare, buka Worker <b>nazproperty</b> → Settings → Variables and Secrets, dan tambah secret bernama <code>ADMIN_PASSWORD</code> dengan sekurang-kurangnya ${MIN_PASSWORD} aksara.</p>`}</div>`,
});

// ---------- Dashboard ----------
const OPEN = "status NOT IN ('selesai','batal')";
async function dashboard(env, s) {
  const t = db.now(), today = day(t), DAYS = 30;
  const start = Math.floor((t + db.MYT) / db.DAY) * db.DAY - db.MYT - (DAYS - 1) * db.DAY;
  const month = Math.floor(Date.parse(today.slice(0, 7) + '-01T00:00:00Z') / 1000) - db.MYT;
  const q = (sql, ...a) => env.DB.prepare(sql).bind(...a);
  const [k, perDay, bySource, byStatus, byProject, todo] = (await env.DB.batch([
    q(`SELECT COALESCE(SUM(status='baru'),0) fresh, COALESCE(SUM(created_at>=?1),0) week, COALESCE(SUM(created_at>=?2),0) month, COALESCE(SUM(status='selesai'),0) won, COUNT(*) total FROM leads`, t - 7 * db.DAY, month),
    q(`SELECT date(created_at + ${db.MYT}, 'unixepoch') d, COUNT(*) n FROM leads WHERE created_at >= ? GROUP BY d`, start),
    q(`SELECT source name, COUNT(*) n FROM leads WHERE created_at >= ? GROUP BY source ORDER BY n DESC LIMIT 6`, start),
    q('SELECT status id, COUNT(*) n FROM leads GROUP BY status'),
    q(`SELECT p.id, p.title, p.slug, p.views, p.wa_clicks, (SELECT COUNT(*) FROM leads l WHERE l.project_id = p.id) leads FROM projects p WHERE p.published = 1 ORDER BY leads DESC, p.wa_clicks DESC, p.views DESC LIMIT 10`),
    q(`SELECT * FROM leads WHERE ${OPEN} AND ((follow_up != '' AND follow_up <= ?1) OR status = 'baru') ORDER BY (follow_up != '' AND follow_up <= ?1) DESC, created_at LIMIT 8`, today),
  ])).map((r) => r.results);
  const counts = Object.fromEntries(perDay.map((r) => [r.d, r.n]));
  const days = Array.from({ length: DAYS }, (_, i) => { const d = day(start + i * db.DAY); return { d, n: counts[d] || 0 }; });
  const max = Math.max(1, ...days.map((d) => d.n)), sum = days.reduce((a, d) => a + d.n, 0);
  const st = Object.fromEntries(byStatus.map((r) => [r.id, r.n]));
  const bars = (rows, href) => { const m = Math.max(1, ...rows.map((r) => r.n)); return html`<ul class="hbars">${rows.map((r) =>
    html`<li>${href ? html`<a href="${href(r)}">${r.name}</a>` : html`<span>${r.name}</span>`}<i><b data-w="${Math.round(r.n / m * 100)}" style="width:${Math.round(r.n / m * 100)}%"></b></i><strong>${r.n}</strong></li>`)}</ul>`; };
  const missing = [!s.phone && 'nombor WhatsApp', !s.agent_name && 'nama ejen', !s.ren && 'nombor REN', !s.logo && 'logo'].filter(Boolean);
  return shell({
    title: 'Dashboard', nav: 'dash',
    body: html`<div class="bar"><h1>Dashboard</h1><a class="btn" href="/admin/projek/baru">+ Projek baru</a></div>
${missing.length > 0 && html`<p class="notice">Belum diisi: ${missing.join(', ')}. <a href="/admin/tetapan">Lengkapkan tetapan</a></p>`}
<ul class="tiles">
  <li><a href="/admin/lead?status=baru"><span>Belum dihubungi</span><b>${k[0].fresh}</b></a></li>
  <li><a href="/admin/lead"><span>Lead 7 hari lepas</span><b>${k[0].week}</b></a></li>
  <li><a href="/admin/lead"><span>Lead bulan ini</span><b>${k[0].month}</b></a></li>
  <li><a href="/admin/lead?status=selesai"><span>Selesai (semua masa)</span><b>${k[0].won}</b></a></li>
</ul>
<section class="panel"><h2>Perlu tindakan</h2>${todo.length ? html`<ul class="todo">${todo.map((l) => html`<li>
  <a href="/admin/lead/${l.id}"><b>${l.name}</b><span>${l.project_title || 'Pertanyaan umum'}</span><small>${l.follow_up && l.follow_up <= today ? `Susulan ${niceDay(l.follow_up)}` : `Baru, ${niceDate(l.created_at)}`}</small></a>
  <a class="btn wa small" href="https://wa.me/${l.phone}" target="_blank" rel="noopener">WhatsApp</a></li>`)}</ul>` : html`<p class="fine">Tiada lead yang menunggu.</p>`}</section>
<section class="panel"><h2>Lead sehari, 30 hari lepas</h2><p class="fine">${sum} lead dari ${niceDay(days[0].d)} hingga ${niceDay(days[DAYS - 1].d)}. Paling tinggi sehari: ${sum ? max : 0}.</p>
  <div class="vbars" role="img" aria-label="${sum} lead dalam 30 hari lepas">${days.map((d) => html`<span title="${niceDay(d.d)}: ${d.n} lead" data-tip="${niceDay(d.d)}: ${d.n} lead" tabindex="-1"><i style="height:${d.n / max * 100}%"></i></span>`)}</div>
  <div class="vaxis" aria-hidden="true"><span>${niceDay(days[0].d)}</span><span>${niceDay(days[14].d)}</span><span>${niceDay(days[DAYS - 1].d)}</span></div>
  <details><summary>Lihat sebagai jadual</summary><table><thead><tr><th>Hari</th><th class="n">Lead</th></tr></thead><tbody>${days.filter((d) => d.n).reverse().map((d) => html`<tr><td>${niceDay(d.d)}</td><td class="n">${d.n}</td></tr>`)}</tbody></table></details></section>
<div class="two"><section class="panel"><h2>Sumber lead, 30 hari lepas</h2>${bySource.length ? bars(bySource) : html`<p class="fine">Belum ada lead.</p>`}</section>
<section class="panel"><h2>Peringkat lead</h2>${bars(db.LEAD_STATUS.map(([id, name]) => ({ id, name, n: st[id] || 0 })), (r) => '/admin/lead?status=' + r.id)}</section></div>
<section class="panel"><h2>Prestasi projek</h2>${byProject.length ? html`<div class="scroll"><table><thead><tr><th>Projek</th><th class="n">Lawatan</th><th class="n">Klik WhatsApp</th><th class="n">Lead</th></tr></thead><tbody>${byProject.map((p) =>
      html`<tr><td><a href="/admin/lead?projek=${p.id}">${p.title}</a></td><td class="n">${p.views}</td><td class="n">${p.wa_clicks}</td><td class="n">${p.leads}</td></tr>`)}</tbody></table></div>`
      : html`<p class="fine">Belum ada projek terbit. <a href="/admin/projek/baru">Tambah projek pertama</a></p>`}</section>`,
  });
}

// ---------- Projek ----------
async function projectList(env) {
  const { results } = await env.DB.prepare('SELECT p.*, (SELECT COUNT(*) FROM leads l WHERE l.project_id = p.id) leads FROM projects p ORDER BY published, updated_at DESC LIMIT 500').all();
  return shell({
    title: 'Projek', nav: 'projek',
    body: html`<div class="bar"><h1>Projek</h1><a class="btn" href="/admin/projek/baru">+ Projek baru</a></div>
${results.length ? html`<ul class="plist">${results.map((r) => {
      const p = { ...r, photos: JSON.parse(r.photos) }, c = seoChecks(p), ok = c.filter((x) => x.ok).length;
      return html`<li><a class="pthumb" href="/admin/projek/${p.id}" tabindex="-1" aria-hidden="true">${p.photos[0] && html`<img src="${photoUrl(p.photos[0], 0, 's')}" alt="" loading="lazy">`}</a>
  <div><a href="/admin/projek/${p.id}"><b>${p.title}</b></a><p>${[p.area, priceText(p)].filter(Boolean).join(' · ')}</p>
  <p class="meta"><span class="pill ${p.sold ? 'grey' : p.published ? 'on' : 'draft'}">${p.sold ? 'Terjual' : p.published ? 'Terbit' : 'Draf'}</span> SEO ${ok}/${c.length} · ${p.views} lawatan · ${p.leads} lead</p></div>
  <a class="btn line small" href="${p.published ? '/projek/' : '/admin/pratonton/'}${p.slug}" target="_blank">Lihat</a></li>`;
    })}</ul>` : html`<p class="empty">Belum ada projek. Tekan "+ Projek baru" untuk mula.</p>`}`,
  });
}

const num = (v) => {
  const m = String(v || '').toLowerCase().replace(/rm|,|\s/g, '').match(/^(\d+(?:\.\d+)?)(k|juta)?/);
  const n = m ? Math.round(+m[1] * (m[2] === 'k' ? 1e3 : m[2] ? 1e6 : 1)) : 0;
  return n > 0 && n < 1e11 ? n : null;
};
const httpUrl = (v) => { try { const u = new URL(v); return /^https?:$/.test(u.protocol) ? u.href.slice(0, 600) : ''; } catch { return ''; } };
const pick = (v, list) => (list.includes(v) ? v : '');

function readProject(form) {
  const g = (k, n = 200) => String(form.get(k) || '').replace(/\r\n/g, '\n').trim().slice(0, n);
  let photos = [];
  try { photos = JSON.parse(g('photos', 20000)); } catch { /* tiada gambar */ }
  photos = (Array.isArray(photos) ? photos : []).filter((p) => /^[a-f0-9]{32}$/.test(p?.id)).slice(0, 30)
    .map((p) => ({ id: p.id, w: Math.min(5000, +p.w | 0) || 1600, h: Math.min(5000, +p.h | 0) || 1200 }));
  const d = {
    title: g('title', 120), slug: g('slug', 100), published: form.get('publish') === '1' ? 1 : 0, sold: form.get('sold') ? 1 : 0, featured: form.get('featured') ? 1 : 0,
    category: pick(g('category'), db.CATEGORIES), type: pick(g('type'), db.TYPES), area: g('area', 60), state: pick(g('state'), db.STATES), developer: g('developer', 100),
    price_min: num(form.get('price_min')), price_max: num(form.get('price_max')), beds: num(form.get('beds')), baths: num(form.get('baths')),
    built_sqft: num(form.get('built_sqft')), land_sqft: num(form.get('land_sqft')), tenure: pick(g('tenure'), db.TENURES),
    malay_reserve: form.get('malay_reserve') ? 1 : 0, lppsa: form.get('lppsa') ? 1 : 0, completion: g('completion', 60),
    description: g('description', 8000), highlights: g('highlights', 2000), nearby: g('nearby', 2000),
    keywords: [...new Set(g('keywords', 500).split(/[,\n]/).map((x) => x.trim()).filter(Boolean))].join(', '),
    map_url: httpUrl(g('map_url', 600)), video_url: httpUrl(g('video_url', 600)), photos, seo_title: g('seo_title', 120), seo_desc: g('seo_desc', 320),
  };
  const errors = [];
  if (!d.title) errors.push('Isi tajuk projek.');
  if (d.published && !d.area) errors.push('Isi kawasan sebelum terbit, supaya Google tahu lokasinya.');
  if (d.price_max && d.price_min && d.price_max < d.price_min) errors.push('Harga tertinggi mesti lebih daripada harga mula.');
  if (g('map_url', 600) && !d.map_url) errors.push('Pautan peta mesti bermula dengan https://');
  if (g('video_url', 600) && !d.video_url) errors.push('Pautan video mesti bermula dengan https://');
  return { d, errors };
}

async function projectForm(env, p, { errors = [], saved } = {}) {
  const v = p || { photos: [], state: 'Kedah', category: 'Projek baru' };
  const { results: areas } = await env.DB.prepare("SELECT DISTINCT area FROM projects WHERE area != '' ORDER BY area").all();
  const text = (name, label, o = {}) => html`<label class="${o.c}">${label}<input name="${name}" value="${v[name]}"${raw(o.a || '')}${o.ph && html` placeholder="${o.ph}"`}>${o.hint && html`<small>${o.hint}</small>`}</label>`;
  const area = (name, label, rows, hint, ph) => html`<label class="full">${label}<textarea name="${name}" rows="${rows}"${ph && html` placeholder="${ph}"`}>${v[name]}</textarea>${hint && html`<small>${hint}</small>`}</label>`;
  const box = (name, label) => html`<label class="check"><input type="checkbox" name="${name}" value="1"${v[name] ? raw(' checked') : ''}> ${label}</label>`;
  const M = ' inputmode="numeric"';
  return shell({
    title: v.id ? v.title : 'Projek baru', nav: 'projek', script: true, status: errors.length ? 400 : 200,
    body: html`<p><a href="/admin/projek">← Semua projek</a></p><h1>${v.id ? 'Edit projek' : 'Projek baru'}</h1>
${saved && html`<p class="ok" role="status">${v.published ? html`Disimpan dan sudah terbit. <a href="/projek/${v.slug}" target="_blank">Buka halaman</a>` : html`Draf disimpan. <a href="/admin/pratonton/${v.slug}" target="_blank">Lihat pratonton</a>`}</p>`}
${errors.length > 0 && html`<ul class="err" role="alert">${errors.map((e) => html`<li>${e}</li>`)}</ul>`}
<form class="pform" method="post" action="/admin/projek/${v.id || 'baru'}" id="pform">
<fieldset><legend>Gambar</legend>
  <p class="fine">Pilih banyak gambar sekali gus. Gambar pertama jadi gambar utama dan muncul bila pautan dikongsi di WhatsApp.</p>
  <ul class="thumbs" id="thumbs"></ul><label class="btn line file">Tambah gambar<input type="file" id="files" accept="image/*" multiple></label><p id="upmsg" class="fine" role="status"></p>
  <input type="hidden" name="photos" id="photos" value="${JSON.stringify(v.photos)}"></fieldset>
<fieldset class="g"><legend>Maklumat utama</legend>
  ${text('title', 'Tajuk projek', { c: 'full', a: ' required maxlength="120"', ph: 'cth: Taman Seri Indah, Teres 1 Tingkat' })}
  <label>Kategori<select name="category">${opt(db.CATEGORIES, v.category)}</select></label>
  <label>Jenis<select name="type">${opt(db.TYPES, v.type, 'Pilih')}</select></label>
  ${text('area', 'Kawasan', { a: ' list="areas" maxlength="60"', ph: 'cth: Changlun', hint: 'Halaman kawasan dibuat automatik untuk Google.' })}<datalist id="areas">${areas.map((a) => html`<option value="${a.area}">`)}</datalist>
  <label>Negeri<select name="state">${opt(db.STATES, v.state, 'Pilih')}</select></label>
  ${text('price_min', 'Harga mula (RM)', { a: M, ph: 'cth: 268000' })}${text('price_max', 'Harga tertinggi (RM)', { a: M })}
  ${text('beds', 'Bilik tidur', { a: M })}${text('baths', 'Bilik air', { a: M })}
  ${text('built_sqft', 'Binaan (sqft)', { a: M })}${text('land_sqft', 'Tanah (sqft)', { a: M })}
  <label>Pegangan<select name="tenure">${opt(db.TENURES, v.tenure, 'Pilih')}</select></label>${text('completion', 'Siap', { ph: 'cth: Dijangka 2027' })}
  ${text('developer', 'Pemaju (pilihan)', { c: 'full' })}
  <div class="full checks">${box('malay_reserve', 'Rizab Melayu')}${box('lppsa', 'Boleh guna LPPSA')}${box('featured', 'Letak di atas sekali')}${box('sold', 'Sudah terjual')}</div></fieldset>
<fieldset class="g"><legend>Penerangan</legend>
  ${area('description', 'Penerangan', 9, 'Tulis dengan ayat sendiri, 80 patah perkataan ke atas. Kosongkan satu baris untuk perenggan baru.')}
  ${area('highlights', 'Kelebihan (satu setiap baris)', 4, '', 'Dekat dengan UUM\nTempat letak 2 kereta')}
  ${area('nearby', 'Kemudahan berdekatan (satu setiap baris)', 4, '', 'Sekolah kebangsaan, 3 minit')}
  ${text('map_url', 'Pautan Google Maps (pilihan)', { c: 'full', a: ' type="url"' })}${text('video_url', 'Pautan video YouTube atau TikTok (pilihan)', { c: 'full', a: ' type="url"' })}</fieldset>
<fieldset class="g"><legend>Google (SEO)</legend>
  <div class="full gprev" aria-live="polite"><p class="fine">Beginilah projek ini boleh kelihatan di Google. Google kadang-kadang menukar teks ini sendiri.</p><div class="gbox"><span id="g-url"></span><b id="g-title"></b><p id="g-desc"></p></div><ul id="g-checks"></ul></div>
  ${text('keywords', 'Kata kunci', { c: 'full', ph: 'cth: rumah changlun, teres mampu milik', hint: 'Asingkan dengan koma. Digunakan untuk carian dalam website. Google membaca tajuk dan penerangan, jadi gunakan juga perkataan ini di sana.' })}
  ${text('seo_title', 'Tajuk Google (pilihan)', { c: 'full', a: ' maxlength="120"', hint: 'Kosongkan untuk guna tajuk automatik.' })}
  <label class="full">Ringkasan Google (pilihan)<textarea name="seo_desc" rows="3" maxlength="320">${v.seo_desc}</textarea><small>Kosongkan untuk guna ringkasan automatik.</small></label>
  ${text('slug', 'Alamat halaman (pilihan)', { c: 'full', hint: 'Kosongkan untuk alamat automatik. Jika ditukar, alamat lama dihantar ke alamat baru.' })}</fieldset>
<div class="save"><button class="btn" name="publish" value="1">${v.published ? 'Simpan & kekal terbit' : 'Terbitkan'}</button>
  <button class="btn line" name="publish" value="0">${v.published ? 'Tukar jadi draf' : 'Simpan draf'}</button></div></form>
${v.id && html`<form method="post" action="/admin/projek/${v.id}/padam" class="danger" data-confirm="Padam ${v.title}? Gambar dan halaman akan hilang terus. Lead tetap disimpan."><button class="btn red small">Padam projek</button></form>`}
${v.id && jsonScript('application/json', { slug: v.slug }, 'pmeta')}`,
  });
}

const dropPhotos = (env, ids) => Promise.all(ids.flatMap((id) => [env.PHOTOS.delete(`img/${id}/l`), env.PHOTOS.delete(`img/${id}/s`)]));

async function postProject(env, ctx, request, id) {
  const before = id ? await db.getProject(env, id) : null;
  if (id && !before) return missing();
  const { d, errors } = readProject(await request.formData());
  if (errors.length) return projectForm(env, { ...d, id: before?.id, published: before?.published || 0 }, { errors });
  const r = await db.saveProject(env, d, before);
  const keep = new Set(d.photos.map((p) => p.id));
  if (before) ctx.waitUntil(dropPhotos(env, before.photos.map((p) => p.id).filter((x) => !keep.has(x))));
  return redirect(`/admin/projek/${r.id}?ok=1`);
}

const MAX_IMG = 4 * 1024 * 1024;
async function uploadPhoto(env, request, url) {
  const size = url.searchParams.get('size') === 's' ? 's' : 'l', given = url.searchParams.get('id');
  if (given && !/^[a-f0-9]{32}$/.test(given)) return json({ error: 'ID gambar salah.' }, 400);
  if (+request.headers.get('Content-Length') > MAX_IMG) return json({ error: 'Gambar terlalu besar.' }, 413);
  const buf = await request.arrayBuffer();
  if (buf.byteLength > MAX_IMG) return json({ error: 'Gambar terlalu besar.' }, 413);
  const b = new Uint8Array(buf, 0, Math.min(8, buf.byteLength));
  const type = b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff ? 'image/jpeg' : b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 ? 'image/png' : '';
  if (!type) return json({ error: 'Fail ini bukan gambar JPEG atau PNG.' }, 415);
  const id = given || crypto.randomUUID().replaceAll('-', '');
  await env.PHOTOS.put(`img/${id}/${size}`, buf, { metadata: { type } });
  return json({ id });
}

// ---------- Lead ----------
function leadFilter(url) {
  const f = { status: url.searchParams.get('status') || '', projek: url.searchParams.get('projek') || '', q: (url.searchParams.get('q') || '').trim().slice(0, 60) };
  const where = ['1=1'], args = [];
  if (f.status) { where.push('status = ?'); args.push(f.status); }
  if (+f.projek > 0) { where.push('project_id = ?'); args.push(+f.projek); }
  if (f.q) {
    const digits = f.q.replace(/\D/g, '').replace(/^0/, '');
    where.push(`(instr(lower(name), ?) > 0 OR instr(lower(note || ' ' || message || ' ' || project_title), ?) > 0${digits.length > 2 ? ' OR instr(phone, ?) > 0' : ''})`);
    args.push(f.q.toLowerCase(), f.q.toLowerCase(), ...(digits.length > 2 ? [digits] : []));
  }
  return { f, where: where.join(' AND '), args };
}

async function leadList(env, url) {
  const { f, where, args } = leadFilter(url), size = 50, page = Math.max(1, +url.searchParams.get('page') | 0);
  const [{ results: c }, { results: rows }, { results: projects }] = await env.DB.batch([
    env.DB.prepare(`SELECT COUNT(*) n FROM leads WHERE ${where}`).bind(...args),
    env.DB.prepare(`SELECT * FROM leads WHERE ${where} ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`).bind(...args, size, (page - 1) * size),
    env.DB.prepare('SELECT id, title FROM projects ORDER BY title'),
  ]);
  const qs = (extra) => '?' + new URLSearchParams(Object.entries({ ...f, ...extra }).filter(([, v]) => v));
  return shell({
    title: 'Lead', nav: 'lead', script: true,
    body: html`<div class="bar"><h1>Lead</h1><a class="btn line" href="/admin/lead.csv${qs({})}">Muat turun CSV</a></div>
<form class="lfilter" method="get" data-auto><label>Cari<input type="search" name="q" value="${f.q}" placeholder="Nama, telefon atau nota"></label>
<label>Peringkat<select name="status">${opt(db.LEAD_STATUS, f.status, 'Semua')}</select></label>
<label>Projek<select name="projek">${opt(projects.map((p) => [p.id, p.title]), f.projek, 'Semua')}</select></label><button class="btn line">Tapis</button></form>
<p class="count"><b>${c[0].n}</b> lead</p>
${rows.length ? html`<ul class="leads">${rows.map((l) => html`<li><div><a href="/admin/lead/${l.id}"><b>${l.name}</b></a> <span class="pill s-${l.status}">${db.statusName(l.status)}</span>
  <p>${l.project_title || 'Pertanyaan umum'}</p><p class="meta">${niceDate(l.created_at)} · ${l.source}${l.job && ` · ${l.job}`}${l.follow_up && ` · Susulan ${niceDay(l.follow_up)}`}</p>${l.note && html`<p class="note">${l.note.slice(0, 160)}</p>`}</div>
  <a class="btn wa small" href="https://wa.me/${l.phone}" target="_blank" rel="noopener">WhatsApp</a></li>`)}</ul>` : html`<p class="empty">Tiada lead ${f.status || f.projek || f.q ? 'untuk tapisan ini' : 'lagi. Lead dari borang website akan masuk ke sini'}.</p>`}
${c[0].n > size && html`<nav class="pager">${page > 1 ? html`<a class="btn line" href="${qs({ page: page - 1 })}">← Sebelum</a>` : html`<span></span>`}<span>Halaman ${page}</span>${page * size < c[0].n ? html`<a class="btn line" href="${qs({ page: page + 1 })}">Seterusnya →</a>` : html`<span></span>`}</nav>`}`,
  });
}

async function leadPage(env, s, id, saved) {
  const l = await env.DB.prepare('SELECT * FROM leads WHERE id = ?').bind(id).first();
  if (!l) return missing();
  const hello = `Salam ${l.name}, saya ${s.agent_name || 'dari ' + BRAND}. Terima kasih kerana bertanya${l.project_title ? ` tentang ${l.project_title}` : ' tentang rumah'}.`;
  return shell({
    title: l.name, nav: 'lead', script: true,
    body: html`<p><a href="/admin/lead">← Semua lead</a></p><h1>${l.name}</h1>${saved && html`<p class="ok" role="status">Disimpan.</p>`}
<p class="acts"><a class="btn wa" href="https://wa.me/${l.phone}?text=${encodeURIComponent(hello)}" target="_blank" rel="noopener">WhatsApp</a> <a class="btn line" href="tel:+${l.phone}">Telefon ${phoneLabel(l.phone)}</a></p>
<dl class="facts"><div><dt>Projek</dt><dd>${l.project_title || 'Pertanyaan umum'}</dd></div><div><dt>Masuk</dt><dd>${niceDate(l.created_at)}</dd></div><div><dt>Sumber</dt><dd>${l.source}${l.campaign && ` (${l.campaign})`}</dd></div>${l.job && html`<div><dt>Pekerjaan</dt><dd>${l.job}</dd></div>`}</dl>
${l.message && html`<section class="prose"><h2>Mesej</h2><p class="pre">${l.message}</p></section>`}
<form class="pform" method="post" action="/admin/lead/${l.id}"><fieldset class="g"><legend>Susulan</legend>
<label>Peringkat<select name="status">${opt(db.LEAD_STATUS, l.status)}</select></label><label>Tarikh susulan<input type="date" name="follow_up" value="${l.follow_up}"></label>
<label class="full">Nota<textarea name="note" rows="5" maxlength="4000">${l.note}</textarea></label></fieldset><div class="save"><button class="btn">Simpan</button></div></form>
<form method="post" action="/admin/lead/${l.id}/padam" class="danger" data-confirm="Padam lead ${l.name}? Tindakan ini tidak boleh dibatalkan."><button class="btn red small">Padam lead</button></form>`,
  });
}

async function leadCsv(env, url) {
  const { where, args } = leadFilter(url);
  const { results } = await env.DB.prepare(`SELECT * FROM leads WHERE ${where} ORDER BY created_at DESC LIMIT 5000`).bind(...args).all();
  // Tanda ' menghalang Excel daripada menjalankan teks pelawat sebagai formula.
  const cell = (v) => { let t = String(v ?? ''); if (/^[=+\-@\t\r]/.test(t)) t = "'" + t; return `"${t.replace(/"/g, '""')}"`; };
  const rows = [['Tarikh', 'Nama', 'Telefon', 'Projek', 'Pekerjaan', 'Sumber', 'Kempen', 'Peringkat', 'Susulan', 'Mesej', 'Nota'],
    ...results.map((l) => [new Date((l.created_at + db.MYT) * 1000).toISOString().slice(0, 16).replace('T', ' '), l.name, l.phone, l.project_title, l.job, l.source, l.campaign, db.statusName(l.status), l.follow_up, l.message, l.note])];
  return new Response('\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\r\n'), { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="lead-${day(db.now())}.csv"`, 'Cache-Control': 'no-store' } });
}

// ---------- Tetapan ----------
function settingsPage(env, s, { saved, errors = [] } = {}) {
  const f = (k, label, o = {}) => html`<label class="${o.c}">${label}<input name="${k}" value="${s[k]}"${raw(o.a || '')}>${o.hint && html`<small>${o.hint}</small>`}</label>`;
  const base = String(env.SITE_URL || '').replace(/\/+$/, '');
  return shell({
    title: 'Tetapan', nav: 'set', script: true, status: errors.length ? 400 : 200,
    body: html`<h1>Tetapan</h1>${saved && html`<p class="ok" role="status">Disimpan.</p>`}${errors.length > 0 && html`<ul class="err" role="alert">${errors.map((e) => html`<li>${e}</li>`)}</ul>`}
<form class="pform" method="post" action="/admin/tetapan"><fieldset class="g"><legend>Ejen</legend>
${f('agent_name', 'Nama ejen')}${f('phone', 'Nombor WhatsApp', { a: ' type="tel"', hint: 'Semua butang WhatsApp guna nombor ini.' })}${f('ren', 'Nombor REN', { hint: 'cth: REN 12345' })}${f('agency', 'Nama agensi')}
<label class="full">Tentang anda<textarea name="about" rows="6" maxlength="4000">${s.about}</textarea></label>
<div class="full logo"><span>Logo</span><div id="logo-prev">${s.logo && html`<img src="/img/${s.logo}-l/logo.png" alt="Logo sekarang">`}</div><label class="btn line file small">Pilih logo<input type="file" id="logo-file" accept="image/*"></label><button type="button" class="btn line small" id="logo-clear">Buang logo</button><input type="hidden" name="logo" id="logo" value="${s.logo}"><p id="upmsg" class="fine" role="status"></p></div></fieldset>
<fieldset class="g"><legend>Media sosial</legend>${f('tiktok', 'Pautan TikTok', { c: 'full', a: ' type="url"' })}${f('facebook', 'Pautan Facebook', { c: 'full', a: ' type="url"' })}${f('instagram', 'Pautan Instagram', { c: 'full', a: ' type="url"' })}</fieldset>
<fieldset class="g"><legend>Google Search Console</legend><ol class="full steps"><li>Buka <a href="https://search.google.com/search-console" target="_blank" rel="noopener">Search Console</a> dan tambah <b>${base}</b> sebagai "URL prefix".</li><li>Pilih cara "HTML tag", salin kod itu, tampal di bawah dan simpan. Kemudian tekan Verify di Google.</li><li>Di menu Sitemaps, hantar <code>${base}/sitemap.xml</code> sekali sahaja. Projek baru akan masuk ke sitemap secara automatik.</li></ol>
${f('google_verify', 'Kod pengesahan Google', { c: 'full' })}</fieldset>
<div class="save"><button class="btn">Simpan tetapan</button></div></form>
<form method="post" action="/admin/logout" class="danger"><button class="btn line small">Log keluar</button></form>`,
  });
}
async function postSettings(env, request) {
  const form = await request.formData(), g = (k, n = 200) => String(form.get(k) || '').replace(/\r\n/g, '\n').trim().slice(0, n), errors = [];
  const v = { agent_name: g('agent_name', 80), ren: g('ren', 60), agency: g('agency', 120), about: g('about', 4000), logo: /^[a-f0-9]{32}$/.test(g('logo')) ? g('logo') : '' };
  v.phone = normalPhone(g('phone', 30));
  if (g('phone') && !v.phone) { errors.push('Nombor WhatsApp tidak lengkap. Contoh: 012-345 6789.'); v.phone = g('phone', 30); }
  for (const k of ['tiktok', 'facebook', 'instagram']) { v[k] = httpUrl(g(k, 600)); if (g(k) && !v[k]) { errors.push(`Pautan ${k} mesti bermula dengan https://`); v[k] = g(k, 600); } }
  // Terima kod sahaja, atau keseluruhan tag <meta> yang disalin.
  const code = g('google_verify', 400);
  v.google_verify = (code.match(/content=["']([^"']+)["']/)?.[1] || code).replace(/[^\w-]/g, '').slice(0, 120);
  if (errors.length) return settingsPage(env, v, { errors });
  await db.saveSettings(env, v);
  return redirect('/admin/tetapan?ok=1');
}

const missing = () => shell({ title: 'Tidak dijumpai', nav: 'x', status: 404, body: html`<h1>Tidak dijumpai</h1><p><a href="/admin">Kembali ke dashboard</a></p>` });

// ---------- Laluan admin ----------
export async function admin(request, env, ctx, url) {
  const path = url.pathname, post = request.method === 'POST';
  if (!post && request.method !== 'GET') return new Response(null, { status: 405 });
  if (post && !sameOrigin(request, url)) return new Response('Permintaan ditolak', { status: 403 });

  if (path === '/admin/login' && post) {
    const key = await visitorKey(env, request, 'login');
    if (await db.tooMany(env, key, 8, 900)) return loginPage(env, 'Terlalu banyak cubaan. Cuba lagi 15 minit kemudian.', 429);
    const form = await request.formData();
    if (!(await checkPassword(env, String(form.get('password') || '')))) { await db.recordTry(env, key); return loginPage(env, 'Kata laluan salah.', 401); }
    return redirect('/admin', 303, { 'Set-Cookie': await sessionCookie(env, url) });
  }
  if (!(await isAdmin(env, request))) return path.startsWith('/admin/api/') ? json({ error: 'Sila log masuk semula.' }, 401) : post ? loginPage(env, 'Sesi tamat. Sila log masuk semula.', 401) : loginPage(env);
  if (path === '/admin/logout' && post) return redirect('/admin', 303, { 'Set-Cookie': clearCookie });

  const s = await db.getSettings(env), ok = url.searchParams.has('ok');
  if (path === '/admin' || path === '/admin/login') return dashboard(env, s);
  if (path === '/admin/projek') return projectList(env);
  if (path === '/admin/projek/baru') return post ? postProject(env, ctx, request) : projectForm(env);
  if (path === '/admin/lead') return leadList(env, url);
  if (path === '/admin/lead.csv') return leadCsv(env, url);
  if (path === '/admin/tetapan') return post ? postSettings(env, request) : settingsPage(env, s, { saved: ok });
  if (path === '/admin/api/photo' && post) return uploadPhoto(env, request, url);
  let m;
  if ((m = path.match(/^\/admin\/pratonton\/([a-z0-9-]+)$/))) return projectPage(env, s, m[1], { preview: true });
  if ((m = path.match(/^\/admin\/projek\/(\d+)(\/padam)?$/))) {
    if (post && !m[2]) return postProject(env, ctx, request, +m[1]);
    const p = await db.getProject(env, +m[1]);
    if (!p || (m[2] && !post)) return missing();
    if (!m[2]) return projectForm(env, p, { saved: ok });
    await db.deleteProject(env, p);
    ctx.waitUntil(dropPhotos(env, p.photos.map((x) => x.id)));
    return redirect('/admin/projek');
  }
  if ((m = path.match(/^\/admin\/lead\/(\d+)(\/padam)?$/))) {
    if (!post) return m[2] ? missing() : leadPage(env, s, +m[1], ok);
    if (m[2]) { await env.DB.prepare('DELETE FROM leads WHERE id = ?').bind(+m[1]).run(); return redirect('/admin/lead'); }
    const form = await request.formData(), st = String(form.get('status')), fu = String(form.get('follow_up') || '');
    await env.DB.prepare('UPDATE leads SET status = ?, note = ?, follow_up = ? WHERE id = ?')
      .bind(db.LEAD_STATUS.some((x) => x[0] === st) ? st : 'baru', String(form.get('note') || '').trim().slice(0, 4000), /^\d{4}-\d{2}-\d{2}$/.test(fu) ? fu : '', +m[1]).run();
    return redirect(`/admin/lead/${m[1]}?ok=1`);
  }
  return missing();
}
