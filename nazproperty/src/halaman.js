// Halaman awam. Setiap halaman dihantar siap berisi, jadi Google nampak semuanya tanpa menunggu skrip.
import * as X from '../public/shared.js';
import { BRAND, esc, rm, JENIS, KAWASAN, NEGERI, BAJET, slugify, kad, gambar } from '../public/shared.js';
import * as R from './rangka.js';
import { G } from './panduan.js';
import { hariMY } from './db.js';

export const tapak = (env) => String(env.SITE_URL || 'https://nazproperty.my').replace(/\/+$/, '');
export const telefon = (d) => String(d).replace(/^60(\d{2})(\d{3,4})(\d{4})$/, '0$1-$2 $3');
export const wa = (s, m) => `https://wa.me/${s.tel}?text=${encodeURIComponent(m)}`;
const json = (d) => JSON.stringify(d).replace(/</g, '\\u003c');
const nyah = (t) => String(t).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const potong = (t, n) => { const s = nyah(t); if (s.length <= n) return s; const h = s.slice(0, n - 1); return h.slice(0, h.lastIndexOf(' ')).replace(/[\s,.;:]+$/, '') + '…'; };

// Isi elemen kosong ikut id.
function letak(h, isi) {
  for (const [id, v] of Object.entries(isi)) {
    const re = new RegExp(`(<(\\w+)[^>]*\\sid="${id}"[^>]*>)(</\\2>)`);
    if (re.test(h)) h = h.replace(re, (_, a, _t, z) => a + v + z);
  }
  return h;
}
const nyahkod = (t) => t.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)).replace(/&amp;/g, '&');
export function isiRuang(h, s) {
  const [depan, ...lagi] = String(s.panggilan || s.nama).split(' ');
  const foto = (k, saiz) => (s[k] ? `/img/${s[k]}-${saiz}/naz-property.jpg` : '');
  const v = {
    nama: esc(s.nama), panggilan: esc(s.panggilan || s.nama), namaTajuk: `${esc(depan)}${lagi.length ? ` <span class="em">${esc(lagi.join(' '))}</span>` : ''}`,
    ren: esc(s.ren), firma: esc(s.firma), telefon: esc(telefon(s.tel)), tel: esc(s.tel), statusRen: esc(s.statusRen || 'Berdaftar'),
    fotoDepan: foto('fotoDepan', 'l'), fotoLatar: foto('fotoLatar', 'l'), fotoDepanKecil: foto('fotoDepan', 's'), fotoLatarKecil: foto('fotoLatar', 's'), fotoRen: foto('fotoRen', 'l'), fotoBulat: foto('fotoBulat', 's'),
  };
  return h.replace(/\{\{(\w+)\}\}/g, (_, k) => v[k] ?? '').replace(/<source [^>]*srcset="">/g, '').replace(/<img src=""[^>]*>/g, '')
    .replace(/ data-wa="([^"]*)"/g, (m, t) => ` href="${esc(wa(s, nyahkod(t)))}" target="_blank" rel="noopener"${m}`);
}
const buka = (h, s) => h.replace(/<a ([^>]*?) data-o="(\w+)">[^<]*<\/a>/g, (m, _a, k) => (s[k]?.length ? m.replace(` data-o="${k}"`, '') : ''));

export function rangka({ env, s, path, tajuk, ringkas = '', kata, noindex, imej, ld = [], kelas = '', isi, status = 200, aktif = path, mesej, data, segera, waId = '' }) {
  const base = tapak(env), url = base + path;
  const nyala = (h) => h.replaceAll(`<a href="${aktif}">`, `<a href="${aktif}" class="on" aria-current="page">`);
  let bar = R.BAR; if (mesej) bar = bar.replace(/data-wa="[^"]*"/, () => `data-wa="${esc(mesej)}"`);
  const badan = isiRuang(buka(nyala(R.KEPALA.replace('{{menuAdmin}}', '')) + isi + nyala(R.MENU) + R.KAKI.replace('<p class="z">',
    `${['tiktok', 'tiktok2', 'facebook', 'instagram'].some((k) => s[k]) ? `<nav>${[['tiktok', 'TikTok'], ['tiktok2', 'TikTok Ilmu Property'], ['facebook', 'Facebook'], ['instagram', 'Instagram']].filter(([k]) => s[k]).map(([k, n]) => `<a href="${esc(s[k])}" target="_blank" rel="noopener">${n}</a>`).join('')}</nav>` : ''}<p class="z">`) + nyala(bar), s), s);
  return new Response(`<!DOCTYPE html>
<html lang="ms-MY"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(tajuk)}</title>
${ringkas ? `<meta name="description" content="${esc(ringkas)}">` : ''}${kata ? `\n<meta name="keywords" content="${esc(kata)}">` : ''}
${noindex ? '<meta name="robots" content="noindex,follow">' : `<meta name="robots" content="index,follow,max-image-preview:large">\n<link rel="canonical" href="${esc(url)}">`}
${[...new Set([env.GOOGLE_KOD, s.google])].filter(Boolean).map((k) => `<meta name="google-site-verification" content="${esc(k)}">`).join('')}
<meta property="og:site_name" content="${BRAND}"><meta property="og:type" content="website"><meta property="og:locale" content="ms_MY">
<meta property="og:title" content="${esc(tajuk)}"><meta property="og:description" content="${esc(ringkas)}"><meta property="og:url" content="${esc(url)}">
${imej ? `<meta property="og:image" content="${esc(base + imej)}"><meta name="twitter:card" content="summary_large_image">` : ''}
<meta name="theme-color" content="#0b1b33"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/img/qhomes-mark.png">
<link rel="preload" href="/fonts/instw.woff2" as="font" type="font/woff2" crossorigin>${segera ? `\n<link rel="preload" href="${esc(segera.replace('-l/', '-s/'))}" as="image" media="(max-width:700px)" fetchpriority="high"><link rel="preload" href="${esc(segera)}" as="image" media="(min-width:700.1px)" fetchpriority="high">` : ''}
<link rel="stylesheet" href="/site.css"><script type="module" src="/site.js"></script>
${ld.filter(Boolean).map((d) => `<script type="application/ld+json">${json({ '@context': 'https://schema.org', ...d })}</script>`).join('\n')}
</head><body class="${kelas}" data-tel="${esc(s.tel)}" data-wa-id="${esc(waId)}"><a class="skip" href="#isi">Terus ke isi</a><span id="isi"></span>
${badan}
${data ? `<script type="application/json" id="data">${json(data)}</script>` : ''}</body></html>`, {
    status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' },
  });
}

// ---------- Data berstruktur ----------
const ejenLd = (env, s) => ({
  '@type': 'RealEstateAgent', '@id': tapak(env) + '/#ejen', name: BRAND, url: tapak(env) + '/', telephone: '+' + s.tel,
  ...(s.fotoRen && { image: `${tapak(env)}/img/${s.fotoRen}-l/naz-property.jpg` }), areaServed: NEGERI.map(([n]) => n),
  employee: { '@type': 'Person', name: s.nama, jobTitle: 'Perunding hartanah', identifier: s.ren }, parentOrganization: { '@type': 'Organization', name: s.firma },
  sameAs: [s.tiktok, s.tiktok2, s.facebook, s.instagram].filter(Boolean),
});
const laluan = (env, l) => ({ '@type': 'BreadcrumbList', itemListElement: l.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: tapak(env) + p })) });
const senaraiLd = (env, P) => P.length && ({ '@type': 'ItemList', itemListElement: P.slice(0, 50).map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.n, url: `${tapak(env)}/projek/${p.id}` })) });
const kecil = (P) => P.filter((p) => !p.o).map(({ id, n, a, l, t, p, mv, d, k, des, im, r }) =>
  ({ id, n, a, l, t, p, mv, d, k, des, im: im.slice(0, 1), r: { ft: r.ft, fo: r.fo, fe: r.fe, fx: r.fx } }));

// ---------- Muka depan dan halaman berkaitan ----------
const PT = 'rk cr wy way', LUKIS = [
  ['Sub-sale', 'Rumah siap, boleh masuk lebih cepat', 'M12 78V44l26-20 26 20v34M64 44l22-17 24 18v33M30 78V58h16v20M80 78V58h14v20M4 78h112'],
  ['Projek baru', 'Terus daripada pemaju', 'M22 78V34h36v44M30 44h20M30 54h20M30 64h20M74 78V14M74 18h36M74 18 60 28M98 18v16M90 34h16v12H90zM8 78h104'],
  ['Tanah', 'Lot rumah, pertanian dan pembangunan', 'M6 78h108M18 78l14-26h58l14 26M52 52l-4 26M72 52l4 26M94 44V28M94 34c-9 0-11-14 0-20 11 6 9 20 0 20M22 46V34M22 38c-7 0-8-11 0-16 8 5 7 16 0 16'],
  ['Komersial', 'Kedai, pejabat dan bangunan', 'M12 78V22h96v56M12 38h96M12 52h96M44 22v56M76 22v56M20 78V62h14v16M52 78V62h14v16M84 78V62h14v16M4 78h112']];
const pautK = (k) => '/kawasan/' + slugify(k), pautJ = (t) => '/jenis/' + slugify(t);
const art = (a) => `<a href="/panduan/${a.i}" data-g="${a.g}"><span>${a.g}</span><h3>${a.t}</h3><p>${a.s}</p></a>`;
const cip = (l) => l.map((v, i) => `<button type="button" aria-pressed="${!i}">${v}</button>`).join('');
const opsyenBajet = (besar) => BAJET.map(([v, t]) => `<option value="${v}">${besar ? t[0].toUpperCase() + t.slice(1) : t}</option>`).join('');
const pilih = (h, v) => (v ? h.replace(`<option>${v}</option>`, `<option selected>${v}</option>`).replace(`<option value="${v}">`, `<option value="${v}" selected>`) : h);

function isiDepan(P, s) {
  const a = P.filter((p) => !p.o), n = (t) => a.filter((p) => p.t.includes(t)).length, im = a.flatMap((p) => p.im.slice(0, 2).map((g, i) => gambar(g, p, i, 's')));
  const dinding = im.length ? [0, 1, 2].map((c) => { const l = [...Array(Math.max(4, im.length))].map((_, i) => `<img src="${im[(i + c * 2 + (c > 1)) % im.length]}" alt="" loading="lazy">`).join(''); return `<div>${l + l}</div>`; }).join('') : '';
  return {
    ha: X.pilihan(KAWASAN, 'Semua kawasan'), ht: X.pilihan(JENIS, 'Semua jenis'), hb: opsyenBajet(true),
    mk2: [0, 1].map((z) => `<div${z ? ' aria-hidden="true"' : ''}>${[...KAWASAN, ...KAWASAN].map((k, i) => `<a href="${pautK(k)}"${z || i >= KAWASAN.length ? ' tabindex="-1"' : ''}${i >= KAWASAN.length ? ' aria-hidden="true"' : ''}>${k}</a>`).join('')}</div>`).join(''),
    wl: dinding, pt: cip(['Semua', 'Projek baru', 'Sub-sale']), pq: `Tengok semua ${a.length} listing`,
    pj: a.slice(0, 10).map((p) => kad(p)).join('') + '<a class="jl" href="/jual-rumah"><span>Rekod saya: terjual dalam 7 hari</span><h3>Ada rumah nak dijual?</h3><b>Jual dengan saya</b></a>',
    kt: LUKIS.map(([t, d, g]) => `<a href="${t === 'Tanah' && !n(t) ? '/cari-tanah' : pautJ(t)}"><svg viewBox="0 0 120 84" aria-hidden="true"><path pathLength="1" d="${g}"/></svg><h3>${t}</h3><p>${d}</p><b>${n(t) ? n(t) + ' listing' : t === 'Tanah' ? 'Cari tanah' : 'Tanya saya'}</b></a>`).join(''),
    ma: '<option value="">Semua kawasan</option>' + NEGERI.map(([g, l]) => `<optgroup label="${g}">${l.map((k) => `<option value="${k}">${k} (${a.filter((p) => p.a === k).length})</option>`).join('')}</optgroup>`).join(''),
    mj: X.pilihan(JENIS.filter((t) => t !== 'Tanah'), 'Mana-mana'), mv: X.pilihan(X.JENIS_TANAH, 'Mana-mana'),
    nt: '<tr><th>Negeri</th><th>Harga purata</th><th>Deposit 10%</th><th>Ansuran sebulan</th></tr>' + [['Pulau Pinang', 503388], ['Kedah', 333193], ['Perak', 283162], ['Perlis', 268383]].map(([k, v]) => `<tr${k === 'Kedah' ? ' class="on"' : ''}><th>${k}<i style="width:${v / 5033.88}%"></i></th><td>${rm(v)}</td><td>${rm(v * 0.1)}</td><td>${rm(X.ansuran(v))}</td></tr>`).join(''),
    lt2: '<tr><th>Kawasan</th><th>Listing</th><th>Julat harga</th></tr>' + KAWASAN.map((k) => [k, a.filter((p) => p.a === k)]).filter((x) => x[1].length).sort((x, y) => y[1].length - x[1].length).map(([k, l]) => { const h = l.filter((p) => p.p).map((p) => p.p), lo = Math.min(...h), hi = Math.max(...h); return `<tr><th><a href="${pautK(k)}">${k}</a></th><td>${l.length}</td><td>${!h.length ? 'Tanya harga' : lo === hi ? rm(lo) : rm(lo) + ' hingga ' + rm(hi)}</td></tr>`; }).join(''),
    a6: ['beli-rumah-kedah', 'proses-beli-subsale', 'beli-tanah', 'lppsa-atau-bank', 'letak-harga-rumah', 'rumah-pusaka'].map((i) => art(G.find((g) => g.i === i))).join(''),
    tt2: new Set(s.testimoni.map((t) => t.g)).size > 1 ? cip(['Semua', 'Pembeli', 'Pemilik']) : '',
    tg: s.testimoni.map((t) => `<div data-g="${esc(t.g)}"><h3>${esc(t.n)}</h3><p>${esc(t.t)}</p></div>`).join(''),
    vs: s.video.map((v) => `<a class="v q" href="${esc(v.u)}" target="_blank" rel="noopener"><h3>${esc(v.t)}</h3><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#c9a24b"/><path d="M17 13v18l14-9z" fill="#0b1b33"/></svg></a>`).join(''),
  };
}
const NOTA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11.2a3.7 3.7 0 1 1-3.2-3.67M14 3c.3 2.7 2 4.5 4.8 4.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function tiktok(s) {
  const a = [[s.tiktok, 'Akaun utama', 'NAZ Property'], [s.tiktok2, 'Akaun kedua', 'Ilmu property']].filter(([u]) => u);
  return a.length ? `<section class="pt tk0" id="tiktok"><div class="w"><h2>Ikut saya di <span class="em">TikTok</span></h2><div class="tkk">${a.map(([u, t, d]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${NOTA}<span>${t}</span><h3>${d}</h3><p>${esc(u.match(/@[\w.]+/)?.[0] || 'TikTok')}</p><b>Buka TikTok</b></a>`).join('')}</div></div></section>` : '';
}
const DEPAN = {
  utama: ['/', `${BRAND}, Ejen Hartanah Kedah, Perlis dan Pulau Pinang`, 'Rumah baru, rumah sub-sale dan tanah untuk dijual di Alor Setar, Sungai Petani, Jitra, Changlun, Kulim, Perlis dan Pulau Pinang. Semak kelayakan pinjaman dan cari ikut bajet.'],
  'cari-rumah': ['/cari-rumah', `Cari Rumah Ikut Bajet di Kedah, Perlis, Penang | ${BRAND}`, 'Pilih kawasan dan bajet, atau ansuran sebulan yang anda mampu. Terus nampak rumah yang sesuai dan sebabnya, tanpa perlu beri nombor telefon.'],
  'cari-tanah': ['/cari-tanah', `Cari Tanah Dijual di Kedah, Perlis, Penang | ${BRAND}`, 'Cari lot rumah, tanah pertanian dan tanah pembangunan ikut kawasan, keluasan, status lot dan bajet di Kedah, Perlis dan Pulau Pinang.'],
  'data-pasaran': ['/data-pasaran', `Harga Rumah Kedah, Perlis dan Pulau Pinang 2026 | ${BRAND}`, 'Harga purata rumah di Kedah RM333,193 dan Pulau Pinang RM503,388, dengan anggaran deposit dan ansuran sebulan. Sumber NAPIC.'],
  tentang: ['/tentang', '', '7 tahun jual beli rumah di utara, lebih 500 pemilik dan pembeli dibantu. Perunding hartanah berdaftar untuk projek baru dan rumah sub-sale.'],
  hubungi: ['/hubungi', `Hubungi Ejen Hartanah di Kedah | ${BRAND}`, 'WhatsApp atau tinggalkan nombor. Beritahu kawasan, bajet, atau rumah yang anda nak jual di Kedah, Perlis dan Pulau Pinang.'],
  testimoni: ['/testimoni', `Testimoni Pelanggan | ${BRAND}`, 'Kata pembeli dan pemilik rumah yang berurusan dengan NAZ Property di Kedah, Perlis dan Pulau Pinang.'],
  video: ['/video', `Video House Tour | ${BRAND}`, 'Tengok house tour rumah di Kedah, Perlis dan Pulau Pinang.'],
};
export const DEPAN_IKUT_ALAMAT = Object.fromEntries(Object.entries(DEPAN).map(([k, v]) => [v[0], k]));
const borangLead = (s, { tajuk, listing = '', mesej, butang, umum }) => `<form class="fm" id="af" action="/api/lead" method="post">${tajuk ? `<h2>${tajuk}</h2>` : ''}${umum ? `<label>Anda nak<select name="p">${X.pilihan(['Beli rumah', 'Beli tanah', 'Jual rumah atau tanah', 'Semak kelayakan pinjaman', 'Jadi agent'])}</select></label>` : ''}<label>Nama<input name="n" autocomplete="name" maxlength="80" required></label><label>Nombor telefon<input name="h" type="tel" autocomplete="tel" maxlength="20" required></label>${umum ? '<label>Kawasan dan bajet, jika ada<textarea name="nota" rows="3" maxlength="500" placeholder="Contoh: Jitra, bawah RM300,000"></textarea></label>' : ''}<div class="bot" aria-hidden="true"><label>Laman<input name="laman" tabindex="-1" autocomplete="off"></label></div><input type="hidden" name="listing" value="${esc(listing)}"><button class="b">Hubungi saya</button><p id="am" role="status"></p><a class="b o" data-wa="${esc(mesej)}">${butang}</a><a class="who" href="/tentang"><img src="{{fotoBulat}}" alt=""><span><b>{{panggilan}}</b>{{ren}}, QHomes Realty</span></a><small class="nt0">Nama dan nombor disimpan supaya saya boleh hubungi anda. <a href="/privasi">Notis privasi</a></small></form>`;

export function depan(env, s, P, k) {
  if ((k === 'testimoni' || k === 'video') && !s[k].length) return tiadaHalaman(env, s);
  const tanah = k === 'cari-tanah', v = tanah ? 'cari-rumah' : k, on = (v === 'utama' && s.testimoni.length ? PT + ' ag' : PT).split(' ');
  let ada = 0;
  const kosong = !P.some((p) => !p.o); // belum ada listing: sorokkan bahagian yang bergantung padanya
  let isi = R.BAHAGIAN.filter((b) => b.di.includes(v) && (!b.buka || s[b.buka].length) && !(kosong && /id="(pj|lt2)"/.test(b.isi))).map((b) => {
    let h = b.isi;
    for (const c of ['rk', 'cr', 'ag', 'wy', 'way']) { const m = h.match(new RegExp(`^<section class="${c}( pt)?"`)); if (m) h = h.replace(m[0], `<section class="${c}${on.includes(c) ? ' pt' : ''}"`); }
    // Halaman dalaman perlukan satu tajuk utama.
    if (v !== 'utama' && !ada && h.includes('<h2')) { ada = 1; h = h.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/, '<h1 class="h2"$1>$2</h1>'); }
    return h;
  }).join('\n');
  if (kosong) isi = isi.replace(/<div class="wall" id="wl"[^>]*><\/div>/, '').replace('class="rk', 'class="rk tw');
  const tinggal = `<section class="pt tn0" id="tinggal-nombor"><div class="w"><div><h2>Tinggalkan nombor, <span class="em">saya hubungi</span></h2><p class="ld">Beritahu apa yang anda perlukan. Saya balas melalui WhatsApp.</p></div>${borangLead(s, { mesej: 'Salam/Hai, saya nak tanya tentang rumah.', butang: 'WhatsApp terus', umum: 1 })}</div></section>`;
  if (v === 'tentang') isi += tiktok(s);
  if (v === 'hubungi' || v === 'utama') isi = isi.replace(/<section class="way/, () => tiktok(s) + tinggal + '\n<section class="way');
  if (v === 'data-pasaran' || v === 'cari-rumah') isi += `<section class="pt"><div class="w"><h2>Listing ikut kawasan</h2>${pautan()}</div></section>`;
  isi = isi.replace('id="hf"', 'id="hf" action="/projek"').replace('id="ha"', 'id="ha" name="a"').replace('id="ht"', 'id="ht" name="t"').replace('id="hb"', 'id="hb" name="b"');
  if (tanah) isi = isi.replace('id="mf"', 'id="mf" data-tanah="1"').replace('Cari rumah atau tanah ikut bajet anda', 'Cari tanah ikut bajet anda');
  const [path, tajuk, ringkas] = DEPAN[k], utama = v === 'utama';
  return rangka({
    env, s, path, tajuk: tajuk || `${s.panggilan || s.nama}, ${s.ren} | ${BRAND}`, ringkas, kelas: utama ? 'h' : 'h dlm', aktif: tanah ? '/cari-rumah' : path,
    isi: `<main id="p-utama">${letak(isi, isiDepan(P, s))}</main>`, data: { P: kecil(P) },
    imej: s.fotoLatar && `/img/${s.fotoLatar}-l/naz-property.jpg`, segera: utama && s.fotoDepan && `/img/${s.fotoDepan}-l/naz-property.jpg`,
    ld: utama ? [ejenLd(env, s), { '@type': 'WebSite', name: BRAND, url: tapak(env) + '/' }, senaraiLd(env, P.filter((p) => !p.o))]
      : [k === 'tentang' && ejenLd(env, s), laluan(env, [['Utama', '/'], [nyah(tajuk.split(' | ')[0] || 'Kenali saya'), path]])],
  });
}
const pautan = () => `<div class="pau">${KAWASAN.map((k) => `<a href="${pautK(k)}">Rumah di ${k}</a>`).join('')}</div>`;

// ---------- Senarai: semua, ikut kawasan, ikut jenis ----------
function halamanSenarai({ env, s, P, path, h1, tajuk, ringkas, f, noindex }) {
  const jumpa = X.tapis(P, f);
  const isi = letak(R.SENARAI, {
    lt: pilih(X.pilihan(JENIS, 'semua jenis'), f.t), la: pilih(X.pilihan(KAWASAN, 'semua kawasan'), f.a), lb: pilih(opsyenBajet(), f.b && String(f.b)),
    ln: jumpa.length + ' hartanah', ls: X.senarai(P, f),
  }).replace('Semua listing</h1>', esc(h1) + '</h1>').replace('id="lq"', () => `id="lq" value="${esc(f.q || '')}"`).replace(/<\/div><\/main>$/, `${pautan()}</div></main>`);
  return rangka({ env, s, path, tajuk, ringkas, isi, noindex, aktif: '/projek', data: { P: kecil(P) },
    imej: jumpa[0]?.im[0] && gambar(jumpa[0].im[0], jumpa[0]), ld: [laluan(env, [['Utama', '/'], ['Listing', '/projek'], ...(path === '/projek' ? [] : [[h1, path]])]), senaraiLd(env, jumpa)] });
}
export function projek(env, s, P, url) {
  const q = url.searchParams, dari = (k, l) => (l.includes(q.get(k)) ? q.get(k) : '');
  const f = { a: dari('a', KAWASAN), t: dari('t', JENIS), b: +dari('b', BAJET.map((b) => b[0])) || 0, q: (q.get('q') || '').trim().slice(0, 80) };
  return halamanSenarai({ env, s, P, path: '/projek', h1: 'Semua listing', tajuk: `Rumah dan Tanah Dijual di Kedah, Perlis, Penang | ${BRAND}`, f,
    ringkas: `${P.filter((p) => !p.o).length} hartanah untuk dijual oleh ${BRAND}. Tapis ikut jenis, kawasan dan bajet, kemudian aturkan lawatan melalui WhatsApp.` });
}
export function kawasan(env, s, P, slug) {
  const k = KAWASAN.find((x) => slugify(x) === slug); if (!k) return tiadaHalaman(env, s);
  const l = X.tapis(P, { a: k }), h = l.filter((p) => p.p).map((p) => p.p);
  return halamanSenarai({ env, s, P, path: pautK(k), h1: `Rumah dijual di ${k}`, f: { a: k }, noindex: !l.length, tajuk: `Rumah Dijual di ${X.tempat(k)} | ${BRAND}`,
    ringkas: `${l.length} rumah dan tanah untuk dijual di ${X.tempat(k)}${h.length ? ', bermula ' + rm(Math.min(...h)) : ''}. ${[...new Set(l.map((p) => p.n))].slice(0, 3).join(', ')}. Semak kelayakan dan aturkan lawatan.` });
}
export function jenis(env, s, P, slug) {
  const t = JENIS.find((x) => slugify(x) === slug); if (!t) return tiadaHalaman(env, s);
  const l = X.tapis(P, { t }), nama = { 'Projek baru': 'Projek perumahan baru', 'Sub-sale': 'Rumah sub-sale', Tanah: 'Tanah dijual', Komersial: 'Hartanah komersial' }[t] || `Rumah ${t} dijual`;
  return halamanSenarai({ env, s, P, path: pautJ(t), h1: nama, f: { t }, noindex: !l.length, tajuk: `${nama} di Kedah, Perlis, Penang | ${BRAND}`,
    ringkas: `${l.length} listing ${nama.toLowerCase()} di ${[...new Set(l.map((p) => p.a))].slice(0, 4).join(', ') || 'Kedah, Perlis dan Pulau Pinang'}. Tengok gambar, harga dan ansuran, kemudian aturkan lawatan.` });
}

// ---------- Satu listing ----------
export function listing(env, s, P, p, { pratonton } = {}) {
  const jual = p.o === 2, m = p.p && !p.tanah ? X.ansuran(p.p) : 0, auto = X.google(p, s.ren), g = (i) => String(p.r[i] || '').trim() || auto[i], path = '/projek/' + p.id;
  const lagi = P.filter((x) => !x.o && x.id !== p.id).sort((x, y) => (y.a === p.a) - (x.a === p.a) || (y.t.some((t) => p.t.includes(t)) - x.t.some((t) => p.t.includes(t)))).slice(0, 3);
  const mesej = jual ? `Salam/Hai, ${p.n} dah terjual. Ada rumah lain yang serupa?` : `Salam/Hai, saya berminat dengan ${p.n}.`;
  const galeri = p.im.map((i, n) => `<img src="${gambar(i, p, n, 'l')}" srcset="${gambar(i, p, n, 's')} 800w, ${gambar(i, p, n, 'l')} 1600w" sizes="(max-width:820px) 88vw, 900px" alt="${esc(`${p.n}, ${p.a}${n ? `, gambar ${n + 1}` : ''}`)}"${i.w ? ` width="${i.w}" height="${i.h}"` : ''}${n ? ' loading="lazy"' : ' fetchpriority="high"'}>`).join('') || '<div class="kos">Gambar akan datang</div>';
  const v = X.video(p.r.fm);
  const isi = `<main id="p-det" class="pg"><div class="w"><div class="tp"><a class="u bk" href="/projek">Semua listing</a><div class="gal" tabindex="0" aria-label="Gambar ${esc(p.n)}">${galeri}</div></div><div class="dt"><div><h1>${esc(p.n)}</h1><div class="pr">${jual ? 'Dah terjual' : p.p ? rm(p.p) : 'Tanya harga'}</div>${jual ? '<p class="jual0">Hartanah ini dah terjual. Beritahu saya apa yang anda cari, saya carikan yang serupa.</p>' : ''}<dl>${[...p.f, ...(p.mv ? [['Nilai pasaran (MV)', rm(p.mv)]] : []), ...(m && !jual ? [['Ansuran', rm(m) + ' sebulan (90%, 4%, 35 tahun)']] : [])].map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>${p.des ? `<p style="margin-top:24px;white-space:pre-line">${esc(p.des)}</p>` : ''}${v ? `<h2 class="vt">Video rumah ini</h2><video class="vl" controls playsinline preload="none" poster="/img/${v.muka}-l/${p.id}-video.jpg"><source src="${v.src}" type="video/mp4"></video>` : ''}<div class="pau">${KAWASAN.includes(p.a) ? `<a href="${pautK(p.a)}">Rumah lain di ${esc(p.a)}</a>` : ''}${p.t.filter((t) => JENIS.includes(t)).map((t) => `<a href="${pautJ(t)}">${t}</a>`).join('')}<a href="/semak-kelayakan">Semak kelayakan pinjaman</a></div></div>${borangLead(s, { tajuk: jual ? 'Nak cari yang serupa?' : `Nak tengok ${p.tanah ? 'tanah' : 'rumah'} ini?`, listing: p.id, mesej, butang: 'WhatsApp terus' })}</div>${lagi.length ? `<div class="lagi"><h2>Listing lain</h2><a class="u" href="/projek">Semua listing</a></div><div class="cs gr">${lagi.map((x) => kad(x)).join('')}</div>` : ''}</div></main>`;
  const base = tapak(env), url = base + path, imej = p.im.map((i, n) => base + gambar(i, p, n, 'l'));
  return rangka({
    env, s, path, isi, mesej, tajuk: g('gt'), ringkas: potong(g('gd'), 300), kata: g('gk'), noindex: !!p.o || pratonton, aktif: '/projek', waId: p.id, imej: p.im[0] && gambar(p.im[0], p),
    ld: p.o ? [] : [{
      '@type': 'RealEstateListing', name: p.n, url, description: potong(p.des || g('gd'), 500), datePosted: hariMY(Math.floor(p.c / 1000)), ...(imej.length && { image: imej }),
      ...(p.p && { offers: { '@type': 'Offer', price: p.p, priceCurrency: 'MYR', availability: 'https://schema.org/InStock', url, seller: { '@id': base + '/#ejen' } } }),
      mainEntity: { '@type': p.tanah ? 'Landform' : 'House', name: p.n, address: { '@type': 'PostalAddress', addressLocality: p.l, addressRegion: X.negeri(p.a), addressCountry: 'MY' },
        ...(+p.r.ft && { numberOfBedrooms: +p.r.ft }), ...(+p.r.fw && { numberOfBathroomsTotal: +p.r.fw }), ...(+p.r.fq && { floorSize: { '@type': 'QuantitativeValue', value: +p.r.fq, unitCode: 'FTK' } }) },
    }, ...(v ? [{ '@type': 'VideoObject', name: `Video ${p.n}, ${p.a}`, description: potong(p.des || g('gd'), 300), thumbnailUrl: `${base}/img/${v.muka}-l/${p.id}-video.jpg`, contentUrl: base + v.src, uploadDate: new Date(p.u * 1000).toISOString() }] : []), ejenLd(env, s), laluan(env, [['Utama', '/'], ['Listing', '/projek'], [`Rumah dijual di ${p.a}`, pautK(p.a)], [p.n, path]])],
  });
}

// ---------- Borang semakan, ejen dan panduan ----------
const STATIK = {
  '/semak-kelayakan': ['SEMAK', `Semak Kelayakan Pinjaman Perumahan | ${BRAND}`, 'Isi gaji dan hutang bulanan, terus nampak anggaran pinjaman rumah dan harga rumah yang anda mampu. Tiada apa dihantar sehingga anda tekan WhatsApp.'],
  '/semak-kelayakan-swasta': ['SWASTA', `Semak Kelayakan Loan Rumah Kerja Swasta | ${BRAND}`, 'Kira kelayakan loan rumah ikut slip gaji swasta, komisen, OT dan hutang. Lengkap dengan senarai dokumen yang bank minta.'],
  '/semak-lppsa': ['LPPSA', `Semak Kelayakan LPPSA 2026 untuk Penjawat Awam | ${BRAND}`, 'Kira anggaran had LPPSA ikut gaji pokok, elaun tetap dan hutang. Had tertinggi RM1 juta sejak 4 Oktober 2026, kadar tetap 4%.'],
  '/jual-rumah': ['JUAL', `Jual Rumah di Kedah, Perlis dan Pulau Pinang | ${BRAND}`, 'Nak jual rumah? Dapatkan julat harga ikut jualan sebenar di taman anda, dan panduan kos serta langkah menjual sampai siap.'],
  '/kerjasama-ejen': ['EJEN', `Co-broke dan Jadi Agent Hartanah di Kedah | ${BRAND}`, 'Co-broke untuk ejen berdaftar, atau mula kerjaya sebagai perunding hartanah. Kursus NCC dua hari, umur 18 tahun ke atas.'],
};
export const ALAMAT_STATIK = [...Object.keys(STATIK), '/panduan', '/privasi'];
export function statik(env, s, path) {
  const [k, tajuk, ringkas] = STATIK[path];
  const isi = letak(R[k], { b2: X.pilihan(KAWASAN, 'Belum pasti'), b3: X.pilihan(JENIS.slice(2), 'Belum pasti'), r2: X.pilihan(JENIS.slice(2)), r3: X.pilihan(KAWASAN), ao: G.filter((a) => a.g === 'Pemilik').map(art).join('') });
  return rangka({ env, s, path, tajuk, ringkas, isi, ld: [laluan(env, [['Utama', '/'], [tajuk.split(' | ')[0], path]])] });
}
export const panduan = (env, s) => rangka({ env, s, path: '/panduan', tajuk: `Panduan Beli dan Jual Rumah di Malaysia | ${BRAND}`, ringkas: `${G.length} panduan ringkas tentang beli rumah, tanah, LPPSA, SJKP, Rizab Melayu dan cukai jual rumah, dengan angka dan rujukan.`,
  isi: letak(R.PANDUAN, { ac: cip(['Semua', 'Pembeli', 'Pembiayaan', 'Pemilik']), al: G.map(art).join('') }), ld: [laluan(env, [['Utama', '/'], ['Panduan', '/panduan']])] });
export function baca(env, s, id) {
  const a = G.find((x) => x.i === id); if (!a) return tiadaHalaman(env, s);
  const path = '/panduan/' + id, url = tapak(env) + path;
  return rangka({
    env, s, path, aktif: '/panduan', tajuk: a.t.length < 48 ? `${a.t} | ${BRAND}` : a.t, ringkas: potong(a.s + ' ' + a.h.replace(/<table>[\s\S]*?<\/table>/g, ''), 158), mesej: `Salam/Hai, saya baca panduan: ${a.t} Saya nak tanya: `,
    isi: `<main id="p-baca" class="pg"><div class="w"><article class="rd"><div class="tp"><a class="u bk" href="/panduan">Semua panduan</a><h1>${a.t}</h1><p class="ld">${a.s}</p></div>${a.h}${a.r ? `<p class="src">Rujukan: ${a.r.map((r) => `<a href="${esc(r[1])}" target="_blank" rel="noopener">${r[0]}</a>`).join(', ')}. Disemak Disember 2026.</p>` : ''}<div class="cta"><h3>Ada soalan tentang situasi anda?</h3><a class="b" data-wa="Salam/Hai, saya baca panduan: ${esc(a.t)}. Saya nak tanya: ">Tanya di WhatsApp</a></div></article><h2 style="font-size:34px;margin:48px 0 20px">Baca juga</h2><div class="ar">${G.filter((x) => x !== a).sort((x, y) => (y.g === a.g) - (x.g === a.g)).slice(0, 2).map(art).join('')}</div></div></main>`,
    ld: [{ '@type': 'Article', headline: a.t, description: a.s, url, mainEntityOfPage: url, inLanguage: 'ms-MY', dateModified: '2026-12-30', author: { '@id': tapak(env) + '/#ejen' } }, ejenLd(env, s), laluan(env, [['Utama', '/'], ['Panduan', '/panduan'], [a.t, path]])],
  });
}
const biasa = (o) => rangka({ ...o, isi: `<main class="pg"><div class="w"><article class="rd"><div class="tp"><h1>${o.h1}</h1></div>${o.isi}</article></div></main>` });
export const privasi = (env, s) => biasa({ env, s, path: '/privasi', h1: 'Notis privasi', tajuk: `Notis Privasi | ${BRAND}`, ringkas: `Maklumat yang ${BRAND} kumpul melalui website ini dan cara ia digunakan.`, isi: `
<h3>Maklumat yang disimpan</h3><p>Bila anda hantar borang, atau isi nombor telefon dan tekan WhatsApp di halaman semakan, kami simpan nama, nombor telefon, perkara yang ditanya, ringkasan yang anda isi seperti kawasan dan anggaran pinjaman, serta dari mana anda jumpa website ini.</p>
<p>Gaji, hutang dan umur yang anda isi dikira dalam telefon anda sahaja. Angka itu tidak disimpan di website, tetapi ada dalam mesej WhatsApp yang anda hantar sendiri.</p>
<h3>Kegunaan</h3><p>Untuk menghubungi anda tentang pertanyaan hartanah anda dan mengurus urusan berkaitan. Kami juga kira jumlah lawatan dan klik WhatsApp tanpa nama.</p>
<h3>Simpanan</h3><p>Maklumat disimpan di Cloudflare, dan hanya pengurus website boleh membukanya. Pemberitahuan pertanyaan baru mungkin dihantar kepada kami melalui Telegram.</p>
<h3>Hak anda</h3><p>Anda boleh minta untuk melihat, membetulkan atau memadam maklumat anda. Hubungi <a href="tel:+{{tel}}">{{telefon}}</a>.</p>` });
export const terimaKasih = (env, s) => biasa({ env, s, path: '/terima-kasih', noindex: true, h1: 'Terima kasih', tajuk: `Terima kasih | ${BRAND}`, isi: '<p class="ld">Borang diterima. Saya akan hubungi anda.</p><p><a class="u" href="/projek">Tengok listing lain</a></p>' });
export const tiadaHalaman = (env, s) => biasa({ env, s, path: '/', aktif: '-', status: 404, noindex: true, h1: 'Halaman tidak dijumpai', tajuk: `Halaman tidak dijumpai | ${BRAND}`, isi: '<p class="ld">Listing ini mungkin dah dibuang, atau alamatnya salah.</p><p><a class="u" href="/projek">Tengok semua listing</a></p>' });
export const belumSiap = () => new Response(`<!DOCTYPE html><html lang="ms-MY"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${BRAND}</title><link rel="stylesheet" href="/site.css"><body class="pg"><main class="msk"><h1>${BRAND}</h1><p>Website sedang disiapkan. Datang semula sekejap lagi.</p></main></body></html>`, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Retry-After': '3600', 'Cache-Control': 'no-store' } });

// ---------- Untuk Google ----------
export const robots = (env) => new Response(`User-agent: *\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${tapak(env)}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
export function sitemap(env, s, P) {
  const base = tapak(env), a = P.filter((p) => !p.o), tarikh = (u) => new Date(u * 1000).toISOString(), akhir = (l) => (l.length ? tarikh(Math.max(...l.map((p) => p.u))) : '');
  const u = (path, t, lagi = '') => `<url><loc>${base}${path}</loc>${t ? `<lastmod>${t}</lastmod>` : ''}${lagi}</url>`;
  const urls = [u('/', akhir(a)), u('/projek', akhir(a)),
    ...a.map((p) => u('/projek/' + p.id, tarikh(p.u), p.im.slice(0, 10).map((g, i) => `<image:image><image:loc>${base}${gambar(g, p, i)}</image:loc></image:image>`).join(''))),
    ...KAWASAN.map((k) => [pautK(k), a.filter((p) => p.a === k)]).concat(JENIS.map((t) => [pautJ(t), a.filter((p) => p.t.includes(t))])).filter((x) => x[1].length).map(([p, l]) => u(p, akhir(l))),
    ...Object.entries(DEPAN).filter(([k]) => k !== 'utama' && (!['testimoni', 'video'].includes(k) || s[k].length)).map(([, v]) => u(v[0])), ...ALAMAT_STATIK.map((p) => u(p)), ...G.map((g) => u('/panduan/' + g.i))];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
}
