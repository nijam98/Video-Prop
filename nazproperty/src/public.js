import { html, raw, respond, redirect, jsonScript } from './html.js';
import { BRAND, rm, priceText, specs, seoTitle, seoDesc, cut } from '../public/shared.js';
import * as db from './db.js';
import { visitorKey } from './auth.js';

const site = (env) => String(env.SITE_URL || 'https://nazproperty.my').replace(/\/+$/, '');
const thisYear = () => new Date(Date.now() + db.MYT * 1000).getUTCFullYear();

export const photoUrl = (p, i, size, slug = 'gambar') => `/img/${p.id}-${size}/${slug}-${i + 1}.jpg`;
export const phoneLabel = (d) => d.replace(/^60(\d{2})(\d{3,4})(\d{4})$/, '0$1-$2 $3');
const waLink = (s, text) => `https://wa.me/${s.phone}?text=${encodeURIComponent(text)}`;
const lines = (t) => String(t || '').split('\n').map((x) => x.replace(/^\s*[-*•]\s*/, '').trim()).filter(Boolean);

const WA_ICON = raw('<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M3.5 20.5l1.200-4.200A8.800 8.800 0 1 1 8 19.400z"/><path d="M9 8.500c0 3.600 2.900 6.500 6.500 6.500l.5-1.800-2.200-1-1 1a5.500 5.500 0 0 1-2-2l1-1-1-2.200z" fill="currentColor" stroke="none"/></svg>');

// ---------- Rangka halaman ----------
export function layout({ env, s, title, desc, path, noindex, image, ld, body, status, headers, sticky, nav }) {
  const base = site(env), url = base + path;
  const link = (href, label, id) => html`<a href="${href}"${nav === id ? raw(' aria-current="page"') : ''}>${label}</a>`;
  return respond(html`<html lang="ms-MY">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
${desc && html`<meta name="description" content="${desc}">`}
${noindex ? html`<meta name="robots" content="noindex,follow">` : html`<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${url}">`}
${s.google_verify && html`<meta name="google-site-verification" content="${s.google_verify}">`}
<meta property="og:site_name" content="${BRAND}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ms_MY">
<meta property="og:title" content="${title}">
${desc && html`<meta property="og:description" content="${desc}">`}
<meta property="og:url" content="${url}">
${image && html`<meta property="og:image" content="${base + image}">
<meta name="twitter:card" content="summary_large_image">`}
<meta name="theme-color" content="#FFC61A">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
<script src="/site.js" defer></script>
${(ld || []).map((d) => jsonScript('application/ld+json', { '@context': 'https://schema.org', ...d }))}
</head>
<body${sticky && raw(' class="has-sticky"')}>
<a class="skip" href="#isi">Terus ke isi</a>
<header class="top"><div class="wrap">
  <a class="brand" href="/" aria-label="${BRAND}, laman utama">${s.logo
    ? html`<img src="/img/${s.logo}-l/logo.png" alt="${BRAND}" height="44">`
    : html`<b>NAZ</b><span>Property</span>`}</a>
  <nav aria-label="Menu utama">${link('/projek', 'Projek', 'projek')}${link('/tentang', 'Tentang', 'tentang')}${link('/hubungi', 'Hubungi', 'hubungi')}</nav>
</div></header>
<main id="isi">${body}</main>
<footer class="foot"><div class="wrap">
  <div><p class="foot-name">${s.agent_name || BRAND}</p>
    ${s.ren && html`<p>${s.ren}</p>`}${s.agency && html`<p>${s.agency}</p>`}
    ${s.phone && html`<p><a href="tel:+${s.phone}">${phoneLabel(s.phone)}</a></p>`}</div>
  <div class="foot-links"><a href="/projek">Semua projek</a><a href="/tentang">Tentang</a><a href="/hubungi">Hubungi</a><a href="/privasi">Notis privasi</a>
    ${[['tiktok', 'TikTok'], ['facebook', 'Facebook'], ['instagram', 'Instagram']].map(([k, n]) => s[k] && html`<a href="${s[k]}" rel="noopener" target="_blank">${n}</a>`)}</div>
  <p class="foot-fine">Harga dan status boleh berubah. Sahkan dengan ejen sebelum membuat keputusan. © ${thisYear()} ${BRAND}</p>
</div></footer>
${sticky}
</body></html>`, { status, headers });
}

const agentLd = (env, s) => ({
  '@type': 'RealEstateAgent', '@id': site(env) + '/#ejen', name: BRAND, url: site(env) + '/',
  ...(s.phone && { telephone: '+' + s.phone }), ...(s.logo && { image: `${site(env)}/img/${s.logo}-l/logo.png` }),
  ...(s.about && { description: cut(s.about, 300) }),
  areaServed: ['Kedah', 'Perlis', 'Pulau Pinang'],
  sameAs: [s.tiktok, s.facebook, s.instagram].filter(Boolean),
});
const crumbLd = (env, list) => ({
  '@type': 'BreadcrumbList',
  itemListElement: list.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site(env) + path })),
});
const crumbs = (list) => html`<nav class="crumbs" aria-label="Laluan"><ol>${list.map(([name, path], i) =>
  html`<li>${i === list.length - 1 ? html`<span aria-current="page">${name}</span>` : html`<a href="${path}">${name}</a>`}</li>`)}</ol></nav>`;

// ---------- Kad projek ----------
const plain = (p) => html`<div class="nophoto"><span>${p.type || 'Hartanah'}</span></div>`;
function card(p, { eager, h = 'h3' } = {}) {
  const ph = p.photos[0], sp = specs(p), H = raw(h);
  return html`<article class="card${p.sold ? ' is-sold' : ''}">
  <div class="card-pic">${ph ? html`<img src="${photoUrl(ph, 0, 's', p.slug)}" width="${ph.w}" height="${ph.h}" alt="${p.title}${p.area && `, ${p.area}`}"${eager ? raw(' fetchpriority="high"') : raw(' loading="lazy"')}>` : plain(p)}
    ${p.sold ? html`<span class="flag">Terjual</span>` : p.category && html`<span class="flag">${p.category}</span>`}</div>
  <p class="tag">${p.price_max > p.price_min ? html`<small>Dari</small> ${rm(p.price_min)}` : priceText(p)}</p>
  <${H}><a href="/projek/${p.slug}">${p.title}</a></${H}>
  <p class="where">${[p.area, p.state].filter(Boolean).join(', ')}</p>
  <p class="spec">${[p.type, ...sp].filter(Boolean).join(' · ')}</p>
</article>`;
}
const grid = (items, o) => html`<div class="grid">${items.map((p, i) => card(p, { ...o, eager: o?.eager && i < 2 }))}</div>`;

// ---------- Carian ----------
const options = (list, sel, all) => html`<option value="">${all}</option>${list.map((o) => {
  const [v, l] = Array.isArray(o) ? o : [o, o];
  return html`<option value="${v}"${v === sel ? raw(' selected') : ''}>${l}</option>`;
})}`;
const FILTERS = ['q', 'bajet', 'kawasan', 'jenis', 'kategori', 'bilik', 'rizab', 'lppsa', 'susun'];

function filterForm(f, areas) {
  return html`<form class="filters" action="/projek" method="get" role="search" data-auto>
  <label class="f-q">Cari<input type="search" name="q" value="${f.q}" placeholder="Nama taman, kawasan atau kata kunci" maxlength="80"></label>
  <label>Bajet<select name="bajet">${options(db.BUDGETS.map((b) => [b.id, b.label]), f.bajet, 'Semua bajet')}</select></label>
  <label>Kawasan<select name="kawasan">${options(areas.map((a) => [a.slug, `${a.name} (${a.n})`]), f.kawasan, 'Semua kawasan')}</select></label>
  <button class="btn" type="submit">Cari</button>
  <details${['jenis', 'bilik', 'kategori', 'susun', 'rizab', 'lppsa'].some((k) => f[k]) && raw(' open')}><summary>Lebih banyak tapisan</summary><div>
  <label>Jenis<select name="jenis">${options(db.TYPES, f.jenis, 'Semua jenis')}</select></label>
  <label>Bilik<select name="bilik">${options([['2', '2 ke atas'], ['3', '3 ke atas'], ['4', '4 ke atas'], ['5', '5 ke atas']], f.bilik, 'Mana-mana')}</select></label>
  <label>Kategori<select name="kategori">${options(db.CATEGORIES, f.kategori, 'Baru & sub-sale')}</select></label>
  <label>Susun<select name="susun">${options([['terbaru', 'Terbaru'], ['murah', 'Harga terendah'], ['mahal', 'Harga tertinggi']], f.susun, 'Pilihan ejen')}</select></label>
  <div class="f-checks"><label class="check"><input type="checkbox" name="rizab" value="1"${f.rizab && raw(' checked')}> Rizab Melayu</label>
  <label class="check"><input type="checkbox" name="lppsa" value="1"${f.lppsa && raw(' checked')}> Boleh guna LPPSA</label></div>
  </div></details>
</form>`;
}
const query = (f, extra = {}) => {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries({ ...f, ...extra })) if (v) q.set(k, v);
  const s = q.toString();
  return s ? '?' + s : '';
};
const pager = (path, f, page, total) => {
  const last = Math.ceil(total / db.PAGE_SIZE);
  return last > 1 && html`<nav class="pager" aria-label="Halaman">
  ${page > 1 ? html`<a class="btn line" rel="prev" href="${path}${query(f, { page: page > 2 ? page - 1 : '' })}">← Sebelum</a>` : html`<span></span>`}
  <span>Halaman ${page} daripada ${last}</span>
  ${page < last ? html`<a class="btn line" rel="next" href="${path}${query(f, { page: page + 1 })}">Seterusnya →</a>` : html`<span></span>`}</nav>`;
};
const pageNo = (url) => Math.max(1, Math.min(9999, parseInt(url.searchParams.get('page'), 10) || 1));

// ---------- Halaman ----------
export async function home(env, s) {
  const [areas, { items, total }] = await Promise.all([db.listAreas(env), db.searchProjects(env, {}, { size: 9 })]);
  const lead = items.find((p) => p.photos.length && !p.sold);
  // Projek dalam pengepala tidak diulang di bawahnya bila sudah ada cukup projek.
  const rest = items.length > 3 ? items.filter((p) => p !== lead) : items;
  const title = `Rumah Untuk Dijual di Kedah, Perlis & Penang | ${BRAND}`;
  const desc = 'Cari projek perumahan baru dan rumah sub-sale di Kedah, Perlis dan Pulau Pinang. Lihat harga, gambar dan anggaran ansuran, kemudian WhatsApp ejen terus.';
  return layout({
    env, s, title, desc, path: '/', image: lead && photoUrl(lead.photos[0], 0, 's', lead.slug),
    ld: [agentLd(env, s), { '@type': 'WebSite', name: BRAND, url: site(env) + '/' }],
    body: html`
<section class="sign"><div class="wrap sign-in">
  <div class="sign-text">
    <h1>Rumah di utara,<br>harga terang.</h1>
    <p>Projek baru dan sub-sale di Kedah, Perlis dan Pulau Pinang.</p>
    <form class="quick" action="/projek" method="get" role="search">
      <label>Nama taman atau kawasan<input type="search" name="q" placeholder="cth: Changlun" maxlength="80"></label>
      <label>Bajet<select name="bajet">${options(db.BUDGETS.map((b) => [b.id, b.label]), '', 'Semua bajet')}</select></label>
      <button class="btn" type="submit">Cari rumah</button>
    </form>
  </div>
  ${lead && html`<a class="sign-pic" href="/projek/${lead.slug}"><img src="${photoUrl(lead.photos[0], 0, 'l', lead.slug)}" width="${lead.photos[0].w}" height="${lead.photos[0].h}" alt="${lead.title}, ${lead.area}" fetchpriority="high">
    <span class="sign-cap"><b>${lead.title}</b><span>${priceText(lead)}</span></span></a>`}
</div></section>
<section class="wrap block">
  <div class="head"><h2>Projek terkini</h2>${total > items.length && html`<a href="/projek">Lihat semua ${total} projek</a>`}</div>
  ${items.length ? grid(rest) : html`<p class="empty">Projek pertama akan disenaraikan tidak lama lagi. Tinggalkan nombor anda dan kami hubungi bila ada rumah yang sesuai.</p>`}
</section>
${areas.length > 0 && html`<section class="wrap block"><h2>Ikut kawasan</h2>
  <ul class="areas">${areas.map((a) => html`<li><a href="/kawasan/${a.slug}"><b>${a.name}</b><span>${a.n} projek</span><span>${a.price && `dari ${rm(a.price)}`}</span></a></li>`)}</ul></section>`}
<section class="ask" id="tanya"><div class="wrap ask-in">
  <div><h2>Belum jumpa yang sesuai?</h2><p>Beritahu bajet dan kawasan pilihan anda. Kami carikan dan hubungi anda semula.</p>
  ${s.phone && html`<p><a class="btn wa" data-wa="" href="${waLink(s, 'Salam, saya sedang mencari rumah. Boleh bantu?')}" target="_blank" rel="noopener">${WA_ICON} WhatsApp ejen</a></p>`}</div>
  ${leadForm({})}
</div></section>`,
  });
}

export async function listing(env, s, url) {
  const f = {};
  for (const k of FILTERS) { const v = (url.searchParams.get(k) || '').trim().slice(0, 80); if (v) f[k] = v; }
  const filtered = Object.keys(f).length > 0, page = pageNo(url);
  const [areas, { items, total }] = await Promise.all([db.listAreas(env), db.searchProjects(env, f, { page })]);
  if (page > 1 && !items.length) return notFound(env, s);
  return layout({
    env, s, nav: 'projek', noindex: filtered, path: '/projek' + (page > 1 ? `?page=${page}` : ''),
    title: `Semua Projek & Rumah Untuk Dijual${page > 1 ? ` (Halaman ${page})` : ''} | ${BRAND}`,
    desc: 'Senarai penuh projek baru dan rumah sub-sale. Tapis ikut bajet, kawasan, jenis rumah, bilik, Rizab Melayu dan LPPSA.',
    body: html`<div class="wrap page">
  <h1>Semua projek</h1>
  ${filterForm(f, areas)}
  <p class="count" role="status"><b>${total}</b> ${filtered ? 'projek sepadan' : 'projek'}${filtered && html` · <a href="/projek">Buang tapisan</a>`}</p>
  ${items.length ? grid(items, { eager: true, h: 'h2' }) : html`<div class="empty"><p>${filtered ? 'Tiada projek yang sepadan dengan carian ini. Cuba bajet atau kawasan lain.' : 'Belum ada projek disenaraikan.'}</p>
    <p><a class="btn" href="/hubungi">Minta kami carikan</a></p></div>`}
  ${pager('/projek', f, page, total)}</div>`,
  });
}

export async function areaPage(env, s, url, slug) {
  const areas = await db.listAreas(env), a = areas.find((x) => x.slug === slug);
  if (!a) return notFound(env, s);
  const page = pageNo(url), { items, total } = await db.searchProjects(env, { kawasan: slug }, { page });
  if (!items.length) return notFound(env, s);
  const place = [a.name, a.state].filter(Boolean).join(', '), path = `/kawasan/${slug}`;
  const trail = [['Laman utama', '/'], ['Projek', '/projek'], [a.name, path]];
  const kinds = [...new Set(items.map((p) => p.type).filter(Boolean))].slice(0, 4).join(', ');
  return layout({
    env, s, nav: 'projek', path: path + (page > 1 ? `?page=${page}` : ''),
    title: `Rumah Untuk Dijual di ${place}${page > 1 ? ` (Halaman ${page})` : ''} | ${BRAND}`,
    desc: cut(`${total} rumah dan projek perumahan untuk dijual di ${place}${a.price ? `, dari ${rm(a.price)}` : ''}. ${kinds ? kinds + '. ' : ''}Lihat gambar, harga dan anggaran ansuran, kemudian WhatsApp ejen.`, 158),
    image: items[0].photos[0] && photoUrl(items[0].photos[0], 0, 's', items[0].slug), ld: [crumbLd(env, trail)],
    body: html`<div class="wrap page">${crumbs(trail)}
  <h1>Rumah untuk dijual di ${a.name}</h1>
  <p class="lede">${total} projek${a.price && `, harga dari ${rm(a.price)}`}.${kinds && ` ${kinds}.`}</p>
  ${grid(items, { eager: true, h: 'h2' })}${pager(path, {}, page, total)}
  ${areas.length > 1 && html`<section class="block"><h2>Kawasan lain</h2><ul class="areas">${areas.filter((x) => x.slug !== slug).slice(0, 12).map((x) =>
    html`<li><a href="/kawasan/${x.slug}"><b>${x.name}</b><span>${x.n} projek</span><span>${x.price && `dari ${rm(x.price)}`}</span></a></li>`)}</ul></section>`}</div>`,
  });
}

function richText(t) {
  // Baris kosong = perenggan baru. Baris bermula "-" = senarai.
  return String(t || '').replace(/\r/g, '').split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean).map((b) => {
    const ls = b.split('\n');
    if (ls.every((l) => /^\s*[-*•]\s*/.test(l))) return html`<ul>${lines(b).map((l) => html`<li>${l}</li>`)}</ul>`;
    return html`<p>${ls.map((l, i) => html`${i > 0 && raw('<br>')}${l}`)}</p>`;
  });
}
const youtubeId = (u) => (u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/) || [])[1];

export async function projectPage(env, s, slug, { preview } = {}) {
  const p = await db.getProjectBySlug(env, slug);
  if (!p) {
    const moved = await db.currentSlug(env, slug);
    return moved ? redirect('/projek/' + moved, 301) : notFound(env, s);
  }
  if (!p.published && !preview) return notFound(env, s);
  const { items: near } = await db.searchProjects(env, { kawasan: p.area_slug, exclude: p.id }, { size: 3 });
  const more = near.length ? near : (await db.searchProjects(env, { exclude: p.id }, { size: 3 })).items;
  const base = site(env), path = '/projek/' + p.slug, imgs = p.photos.map((ph, i) => base + photoUrl(ph, i, 'l', p.slug));
  const trail = [['Laman utama', '/'], ['Projek', '/projek'], ...(p.area_slug && p.published ? [[p.area, '/kawasan/' + p.area_slug]] : []), [p.title, path]];
  const facts = [['Jenis', p.type], ['Kategori', p.category], ['Bilik tidur', p.beds], ['Bilik air', p.baths],
    ['Keluasan binaan', p.built_sqft && `${p.built_sqft.toLocaleString('en-MY')} kaki persegi`], ['Keluasan tanah', p.land_sqft && `${p.land_sqft.toLocaleString('en-MY')} kaki persegi`],
    ['Pegangan', p.tenure], ['Rizab Melayu', p.malay_reserve && 'Ya'], ['LPPSA', p.lppsa && 'Boleh guna'], ['Pemaju', p.developer], ['Siap', p.completion]].filter((x) => x[1]);
  const wa = s.phone && waLink(s, `Salam, saya berminat dengan ${p.title}${p.area ? ` (${p.area})` : ''}. Boleh saya dapatkan maklumat lanjut?\n${base}${path}`);
  const yt = youtubeId(p.video_url), kw = p.keywords.split(',').map((k) => k.trim()).filter(Boolean);
  const home = /Apartmen|Kondominium/.test(p.type) ? 'Apartment' : /Tanah|Kedai/.test(p.type) ? 'Place' : 'House';
  const ld = [{
    '@type': 'RealEstateListing', name: p.title, url: base + path, description: seoDesc(p), inLanguage: 'ms',
    datePosted: new Date((p.published_at || p.created_at) * 1000).toISOString(), dateModified: new Date(p.updated_at * 1000).toISOString(),
    ...(imgs.length && { image: imgs }), ...(kw.length && { keywords: kw.join(', ') }),
    ...(p.price_min && { offers: { '@type': 'Offer', price: p.price_min, priceCurrency: 'MYR', availability: 'https://schema.org/' + (p.sold ? 'SoldOut' : 'InStock'), offeredBy: { '@id': base + '/#ejen' } } }),
    mainEntity: { '@type': home, name: p.title, address: { '@type': 'PostalAddress', addressLocality: p.area, addressRegion: p.state, addressCountry: 'MY' },
      ...(home !== 'Place' && p.beds && { numberOfBedrooms: p.beds }), ...(home !== 'Place' && p.baths && { numberOfBathroomsTotal: p.baths }),
      ...(home !== 'Place' && p.built_sqft && { floorSize: { '@type': 'QuantitativeValue', value: p.built_sqft, unitCode: 'FTK' } }) },
  }, crumbLd(env, trail), agentLd(env, s)];
  return layout({
    env, s, nav: 'projek', path, title: seoTitle(p), desc: seoDesc(p), noindex: !p.published, ld,
    image: p.photos[0] && photoUrl(p.photos[0], 0, 's', p.slug), headers: preview ? { 'Cache-Control': 'no-store' } : {},
    sticky: !p.sold && html`<div class="sticky"><span>${p.price_max > p.price_min ? `Dari ${rm(p.price_min)}` : priceText(p)}</span><a class="btn line" href="#minta">Minta info</a>${wa && html`<a class="btn wa" data-wa="${p.slug}" href="${wa}" target="_blank" rel="noopener">${WA_ICON} WhatsApp</a>`}</div>`,
    body: html`<article class="wrap page proj"${p.published && !preview ? html` data-view="${p.slug}"` : ''}>
  ${!p.published && html`<p class="notice">Ini pratonton draf. Hanya anda yang boleh melihatnya.</p>`}
  ${crumbs(trail)}
  ${p.photos.length > 0 ? html`<div class="gallery" tabindex="0" role="region" aria-label="Gambar ${p.title}">${p.photos.map((ph, i) =>
    html`<img src="${photoUrl(ph, i, 'l', p.slug)}" srcset="${photoUrl(ph, i, 's', p.slug)} 800w, ${photoUrl(ph, i, 'l', p.slug)} 1600w" sizes="(min-width:900px) 760px, 92vw" width="${ph.w}" height="${ph.h}" alt="${p.title}${p.area && `, ${p.area}`}, gambar ${i + 1}"${i ? raw(' loading="lazy"') : raw(' fetchpriority="high"')}>`)}</div>
    ${p.photos.length > 1 && html`<p class="swipe">${p.photos.length} gambar. Leret ke sisi untuk lihat semua.</p>`}` : ''}
  <div class="proj-top"><div><h1>${p.title}</h1><p class="where">${[p.area, p.state].filter(Boolean).join(', ')}</p></div>
    <p class="price${p.sold ? ' sold' : ''}">${p.sold ? 'Terjual' : priceText(p)}</p></div>
  ${p.sold ? html`<p class="notice">Unit ini sudah terjual. Hubungi kami untuk rumah lain di kawasan yang sama.</p>` : ''}
  <div class="cols"><div class="main-col">
    ${facts.length > 0 && html`<dl class="facts">${facts.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>`}
    ${p.description && html`<section class="prose"><h2>Tentang ${p.title}</h2>${richText(p.description)}</section>`}
    ${p.highlights && html`<section class="prose"><h2>Kelebihan</h2><ul>${lines(p.highlights).map((l) => html`<li>${l}</li>`)}</ul></section>`}
    ${(p.nearby || p.map_url) && html`<section class="prose"><h2>Lokasi dan kemudahan berdekatan</h2>${p.nearby && html`<ul>${lines(p.nearby).map((l) => html`<li>${l}</li>`)}</ul>`}
      ${p.map_url && html`<p><a class="btn line" href="${p.map_url}" target="_blank" rel="noopener">Buka di peta</a></p>`}</section>`}
    ${p.video_url && html`<section class="prose"><h2>Video</h2>${yt ? html`<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${yt}" title="Video ${p.title}" loading="lazy" allowfullscreen></iframe></div>`
      : html`<p><a class="btn line" href="${p.video_url}" target="_blank" rel="noopener">Tonton video</a></p>`}</section>`}
    ${p.price_min && !p.sold ? calc(p) : ''}
  </div><aside id="minta"><h2>Minta maklumat lanjut</h2>
    ${wa && html`<p><a class="btn wa wide" data-wa="${p.slug}" href="${wa}" target="_blank" rel="noopener">${WA_ICON} WhatsApp ejen</a></p><p class="or">atau tinggalkan nombor anda</p>`}
    ${leadForm({ project: p })}</aside></div>
</article>
${more.length > 0 && html`<section class="wrap block"><h2>${near.length ? `Lagi di ${p.area}` : 'Projek lain'}</h2>${grid(more)}</section>`}`,
  });
}

function calc(p) {
  return html`<section class="calc" data-calc="${p.price_min}"><h2>Anggaran ansuran bulanan</h2>
  <div class="calc-row"><label>Pembiayaan<select name="m"><option value="1">100%</option><option value="0.9" selected>90%</option><option value="0.8">80%</option><option value="0.7">70%</option></select></label>
  <label>Kadar setahun (%)<input name="r" type="number" inputmode="decimal" min="0.5" max="15" step="0.05" value="4"></label>
  <label>Tempoh (tahun)<input name="y" type="number" inputmode="numeric" min="5" max="40" value="35"></label></div>
  <p class="calc-out"><output></output></p>
  <p class="fine">Anggaran sahaja berdasarkan harga ${rm(p.price_min)}. Kadar dan kelulusan bergantung pada bank.</p></section>`;
}

// ---------- Borang lead ----------
export function leadForm({ project, v = {}, error }) {
  return html`<form class="lead" action="/hubungi" method="post">
  ${error && html`<p class="err" role="alert">${error}</p>`}
  ${project && html`<input type="hidden" name="projek" value="${project.slug}">`}
  <label>Nama<input name="nama" required maxlength="80" autocomplete="name" value="${v.nama}"></label>
  <label>Nombor telefon<input name="telefon" type="tel" required maxlength="20" autocomplete="tel" inputmode="tel" placeholder="cth: 012-345 6789" value="${v.telefon}"></label>
  <label>Pekerjaan (pilihan)<select name="kerja">${options(db.JOBS, v.kerja, 'Pilih')}</select></label>
  <label>${project ? 'Soalan (pilihan)' : 'Bajet dan kawasan pilihan'}<textarea name="mesej" rows="3" maxlength="1000">${v.mesej}</textarea></label>
  <p class="hp" aria-hidden="true"><label>Laman web<input name="laman" tabindex="-1" autocomplete="off"></label></p>
  <input type="hidden" name="sumber" value=""><input type="hidden" name="kempen" value="">
  <button class="btn wide" type="submit">Hantar</button>
  <p class="fine">Dengan menghantar, anda bersetuju dihubungi tentang pertanyaan ini. Baca <a href="/privasi">notis privasi</a>.</p>
</form>`;
}

export async function contact(env, s, { v, error, project } = {}) {
  return layout({
    env, s, nav: 'hubungi', path: '/hubungi', title: `Hubungi Ejen Hartanah | ${BRAND}`, status: error ? 400 : 200,
    desc: 'Beritahu bajet dan kawasan pilihan anda. Ejen NAZ Property akan hubungi anda dengan rumah yang sepadan di Kedah, Perlis dan Pulau Pinang.',
    body: html`<div class="wrap page narrow"><h1>Hubungi kami</h1>
  ${project ? html`<p class="lede">Tentang ${project.title}</p>` : html`<p class="lede">Beritahu rumah yang anda cari. Kami akan hubungi anda semula.</p>`}
  ${s.phone && html`<p><a class="btn wa" data-wa="${project?.slug}" href="${waLink(s, project ? `Salam, saya berminat dengan ${project.title}.` : 'Salam, saya sedang mencari rumah. Boleh bantu?')}" target="_blank" rel="noopener">${WA_ICON} WhatsApp ${phoneLabel(s.phone)}</a></p>`}
  ${leadForm({ project, v, error })}</div>`,
  });
}

export function normalPhone(t) {
  const plus = /^\s*\+/.test(t);
  let d = String(t || '').replace(/\D/g, '');
  if (!plus && d.startsWith('0')) d = '6' + d;
  else if (!plus && /^1\d{8,9}$/.test(d)) d = '60' + d;
  if (d.startsWith('60')) return /^60\d{8,10}$/.test(d) ? d : '';
  return plus && d.length >= 8 && d.length <= 15 ? d : '';
}

export async function submitLead(env, s, request) {
  const form = await request.formData(), get = (k, n) => String(form.get(k) || '').trim().slice(0, n);
  const v = { nama: get('nama', 80), telefon: get('telefon', 20), kerja: get('kerja', 30), mesej: get('mesej', 1000) };
  if (get('laman', 10)) return redirect('/terima-kasih'); // bot mengisi medan tersembunyi
  const project = get('projek', 120) ? await db.getProjectBySlug(env, get('projek', 120)) : null;
  const known = project?.published ? project : null;
  const phone = normalPhone(v.telefon);
  if (!v.nama) return contact(env, s, { v, project: known, error: 'Sila isi nama anda.' });
  if (!phone) return contact(env, s, { v, project: known, error: 'Nombor telefon tidak lengkap. Contoh: 012-345 6789.' });
  const key = await visitorKey(env, request, 'lead');
  if (await db.tooMany(env, key, 10, 3600)) return contact(env, s, { v, project: known, error: 'Terlalu banyak borang dihantar dari sambungan ini. Cuba lagi sejam kemudian atau WhatsApp kami.' });
  await env.DB.prepare('INSERT INTO leads (created_at, name, phone, project_id, project_title, job, message, source, campaign) VALUES (?,?,?,?,?,?,?,?,?)')
    .bind(db.now(), v.nama, phone, known?.id ?? null, known?.title ?? '', db.JOBS.includes(v.kerja) ? v.kerja : '', v.mesej, get('sumber', 40) || 'Tidak diketahui', get('kempen', 80)).run();
  await db.recordTry(env, key);
  return redirect('/terima-kasih' + (known ? '?projek=' + known.slug : ''));
}

export async function thanks(env, s, url) {
  const p = await db.getProjectBySlug(env, url.searchParams.get('projek') || '');
  const title = p?.published ? p.title : '';
  return layout({
    env, s, path: '/terima-kasih', noindex: true, title: `Terima kasih | ${BRAND}`,
    body: html`<div class="wrap page narrow"><h1>Terima kasih, borang diterima</h1><p class="lede">Kami akan hubungi anda${title && ` tentang ${title}`}.</p>
  ${s.phone && html`<p>Mahu jawapan lebih cepat? WhatsApp terus.</p><p><a class="btn wa" data-wa="${title && p.slug}" href="${waLink(s, title ? `Salam, saya baru hantar borang tentang ${title}.` : 'Salam, saya baru hantar borang di website.')}" target="_blank" rel="noopener">${WA_ICON} WhatsApp ejen</a></p>`}
  <p><a href="/projek">Lihat projek lain</a></p></div>`,
  });
}

export const about = (env, s) => layout({
  env, s, nav: 'tentang', path: '/tentang', title: `Tentang ${s.agent_name || BRAND}, Ejen Hartanah Utara`, ld: [agentLd(env, s)],
  desc: cut(s.about, 158) || 'Ejen hartanah untuk pembeli dan penjual rumah di Kedah, Perlis dan Pulau Pinang.',
  body: html`<div class="wrap page narrow prose"><h1>${s.agent_name || BRAND}</h1>
  ${(s.ren || s.agency) && html`<p class="lede">${[s.ren, s.agency].filter(Boolean).join(' · ')}</p>`}
  ${s.about ? richText(s.about) : html`<p>Kami membantu pembeli dan penjual rumah di Kedah, Perlis dan Pulau Pinang.</p>`}
  <p><a class="btn" href="/projek">Lihat projek</a> <a class="btn line" href="/hubungi">Hubungi kami</a></p></div>`,
});

export const privacy = (env, s) => layout({
  env, s, path: '/privasi', title: `Notis Privasi | ${BRAND}`, desc: `Maklumat yang ${BRAND} kumpul melalui website ini dan cara ia digunakan.`,
  body: html`<div class="wrap page narrow prose"><h1>Notis privasi</h1>
  <h2>Maklumat yang dikumpul</h2><p>Bila anda menghantar borang, kami menyimpan nama, nombor telefon, pekerjaan jika diisi, mesej anda, projek yang ditanya dan dari mana anda menemui website ini.</p>
  <h2>Kegunaan</h2><p>Maklumat ini digunakan untuk menghubungi anda tentang pertanyaan hartanah anda dan mengurus urusan yang berkaitan.</p>
  <h2>Penyimpanan</h2><p>Maklumat disimpan dalam pangkalan data website yang dihoskan oleh Cloudflare dan hanya boleh dibuka oleh pengurus website.</p>
  <h2>Hak anda</h2><p>Anda boleh meminta untuk melihat, membetulkan atau memadam maklumat anda${s.phone ? html` dengan menghubungi <a href="tel:+${s.phone}">${phoneLabel(s.phone)}</a>` : html` melalui <a href="/hubungi">borang hubungi</a>`}.</p></div>`,
});

export const notFound = (env, s) => layout({
  env, s, path: '/', noindex: true, status: 404, title: `Halaman tidak dijumpai | ${BRAND}`,
  body: html`<div class="wrap page narrow"><h1>Halaman tidak dijumpai</h1><p class="lede">Projek ini mungkin sudah dibuang atau alamatnya salah.</p><p><a class="btn" href="/projek">Lihat semua projek</a></p></div>`,
});

// ---------- Untuk Google ----------
export const robots = (env) => new Response(`User-agent: *\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${site(env)}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

export async function sitemap(env) {
  const [{ results }, areas] = await Promise.all([
    env.DB.prepare('SELECT slug, photos, updated_at FROM projects WHERE published = 1 ORDER BY updated_at DESC LIMIT 5000').all(), db.listAreas(env)]);
  const base = site(env), date = (t) => new Date(t * 1000).toISOString(), latest = results[0]?.updated_at;
  const u = (path, t, extra) => html`<url><loc>${base + path}</loc>${t && html`<lastmod>${date(t)}</lastmod>`}${extra}</url>\n`;
  const doc = html`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${u('/', latest)}${u('/projek', latest)}${u('/tentang')}${u('/hubungi')}${areas.map((a) => u('/kawasan/' + a.slug, a.updated_at))}${results.map((p) =>
    u('/projek/' + p.slug, p.updated_at, JSON.parse(p.photos).slice(0, 10).map((ph, i) => html`<image:image><image:loc>${base + photoUrl(ph, i, 'l', p.slug)}</image:loc></image:image>`)))}</urlset>`;
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n' + doc, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
}

// ---------- Kiraan lawatan dan klik ----------
export async function hit(env, request) {
  const m = (await request.text()).slice(0, 120).match(/^(v|w):([a-z0-9-]+)$/);
  if (m) await env.DB.prepare(`UPDATE projects SET ${m[1] === 'v' ? 'views = views + 1' : 'wa_clicks = wa_clicks + 1'} WHERE slug = ? AND published = 1`).bind(m[2]).run();
  return new Response(null, { status: 204 });
}

export async function image(env, request, ctx, id, size) {
  const edge = globalThis.caches?.default, hitCache = await edge?.match(request);
  if (hitCache) return hitCache;
  const { value, metadata } = await env.PHOTOS.getWithMetadata(`img/${id}/${size}`, 'arrayBuffer');
  if (!value) return new Response('Tiada gambar', { status: 404 });
  const res = new Response(value, { headers: { 'Content-Type': metadata?.type === 'image/png' ? 'image/png' : 'image/jpeg', 'Cache-Control': 'public, max-age=31536000, immutable' } });
  if (edge) ctx.waitUntil(edge.put(request, res.clone()));
  return res;
}
