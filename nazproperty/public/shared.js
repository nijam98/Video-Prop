// Dikongsi oleh pelayan dan pelayar, supaya kad, tajuk dan kiraan sentiasa sama.
export const BRAND = 'NAZ Property';
export const JENIS = ['Projek baru', 'Sub-sale', 'Teres', 'Semi-D', 'Banglo', 'Tanah', 'Komersial'];
export const KAWASAN = ['Alor Setar', 'Jitra', 'Changlun', 'Sungai Petani', 'Kulim', 'Gurun', 'Perlis', 'Pulau Pinang'];
export const NEGERI = [['Kedah', KAWASAN.slice(0, 6)], ['Perlis', ['Perlis']], ['Pulau Pinang', ['Pulau Pinang']]];
export const BAJET = [['', 'semua bajet'], ['200000', 'bawah RM200,000'], ['300000', 'bawah RM300,000'], ['500000', 'bawah RM500,000']];
export const JENIS_TANAH = ['Lot rumah', 'Pertanian', 'Pembangunan', 'Komersial'];
export const STATUS = ['Baru', 'Follow-up', 'Temujanji', 'Booking', 'Tunggu dokumen', 'Hantar bank', 'Lulus', 'Tidak lulus', 'Selesai', 'Batal'];
export const TAMAT = ['Selesai', 'Batal', 'Tidak lulus'];
// Medan borang listing. Nama pendek ini juga nama input dalam borang admin.
export const MEDAN = ['fn', 'fk', 'fj', 'fa', 'fl', 'fp', 'fv', 'fz', 'ft', 'fw', 'fq', 'fx', 'fe', 'fg', 'fo', 'fd', 'gt', 'gd', 'gk', 'fm'];
// fm = video listing: <id video>-<saiz bait>-<id gambar muka>
export const video = (t) => { const m = String(t || '').match(/^([a-f0-9]{32})-([1-9]\d{0,7})-([a-f0-9]{32})$/); return m && { id: m[1], saiz: +m[2], muka: m[3], src: `/klip/${m[1]}-${m[2]}.mp4` }; };

export const rm = (n) => 'RM' + Math.round(n).toLocaleString('en-MY');
export const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
export const slugify = (t) => String(t || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/&/g, ' dan ').replace(/[^a-z0-9]+/g, '-').slice(0, 70).replace(/^-+|-+$/g, '') || 'listing';
export const negeri = (k) => NEGERI.find(([, l]) => l.includes(k))?.[0] || '';
export const tempat = (k) => { const n = negeri(k); return n && n !== k ? `${k}, ${n}` : k; };

export const ansuran = (h) => h * 0.9 * (0.04 / 12) / (1 - (1 + 0.04 / 12) ** -420);
export const pinjaman = (gaji, hutang, tahun) => {
  const r = 0.04 / 12, n = tahun * 12, b = Math.max(0, gaji * 0.6 - hutang);
  return [Math.floor(b * (1 - (1 + r) ** -n) / r / 1000) * 1000, b];
};

export const pilihan = (x, semua) => (semua ? `<option value="">${semua}</option>` : '') + x.map((v) => `<option>${v}</option>`).join('');
export const gambar = (g, p, i = 0, saiz = 'l') => g.data || `/img/${g.id}-${saiz}/${p?.id || 'gambar'}-${i + 1}.jpg`;

// Data mentah borang -> semua yang dipaparkan.
export function bina({ id, r = {}, im = [], o = 0, c = 0, u = 0 }) {
  const g = (i) => String(r[i] ?? '').trim(), tanah = g('fj') === 'Tanah', n = g('fn') || 'Nama projek';
  const lt = tanah ? (g('fx') === 'Lot rumah' ? 'Lot rumah' : 'Tanah ' + g('fx').toLowerCase()) : g('fj') === 'Lain-lain' ? 'Rumah' : g('fj');
  const z = !tanah && +g('fz') ? ` ${+g('fz')} tingkat` : '';
  return {
    id, n, c, u, o: [0, 1, 2].includes(o) ? o : 0, a: g('fa'), im, r, des: g('fd'), k: g('gk'), tanah,
    l: (g('fl') && g('fl') !== g('fa') ? g('fl') + ', ' : '') + g('fa'),
    t: tanah ? ['Tanah'] : [g('fk'), g('fj')], p: +g('fp') || 0, mv: +g('fv') || 0,
    d: (tanah ? [lt, +g('fe') && g('fe') + ' ekar'] : [lt + z, +g('ft') && g('ft') + ' bilik', +g('fw') && g('fw') + ' bilik air']).filter(Boolean).join(', '),
    f: [['Jenis', tanah ? lt : lt + z + ', ' + g('fk').toLowerCase()], ['Kawasan', g('fa')], tanah && +g('fe') && ['Keluasan', g('fe') + ' ekar'],
      !tanah && +g('ft') && ['Bilik tidur', g('ft')], !tanah && +g('fw') && ['Bilik air', g('fw')],
      !tanah && +g('fq') && ['Keluasan', (+g('fq')).toLocaleString('en-MY') + ' kaki persegi'], g('fg') && ['Pegangan', g('fg')], g('fo') && ['Lot', g('fo')]].filter(Boolean),
  };
}

// Tajuk, ringkasan dan kata carian automatik. Diguna bila ejen tidak menulis sendiri.
export function google(p, ren = '') {
  const w = p.tanah ? 'tanah' : 'rumah', g = (i) => String(p.r[i] ?? '').trim();
  return {
    gt: `${p.n}, ${p.a} | ${p.tanah ? 'Tanah dijual' : g('fk') === 'Sub-sale' ? 'Rumah dijual' : 'Projek baru'}`,
    gd: `${p.d} di ${p.l}. ${p.p ? 'Harga ' + rm(p.p) + '. ' : ''}Semak kelayakan dan aturkan lawatan dengan ${BRAND}${ren ? ', ' + ren : ''}.`,
    gk: [p.n, w + ' ' + p.a, p.tanah ? p.d.split(',')[0].toLowerCase() + ' ' + p.a : g('fj') !== 'Lain-lain' ? g('fj').toLowerCase() + ' ' + p.a : '',
      p.tanah ? '' : g('fk').toLowerCase() + ' ' + p.a, p.p ? w + ' bawah RM' + Math.ceil(p.p / 1e5) * 100 + 'k' : ''].filter(Boolean).join(', '),
  };
}

const kos = '<span class="kos">Gambar akan datang</span>';
export const kad = (p, { segera, tag = 'a' } = {}) => `<${tag} class="c"${tag === 'a' ? ` href="/projek/${p.id}"` : ''}>${p.im[0]
  ? `<img src="${esc(gambar(p.im[0], p, 0, 's'))}"${p.im[0].data ? '' : ` srcset="${esc(gambar(p.im[0], p, 0, 's'))} 800w, ${esc(gambar(p.im[0], p, 0, 'l'))} 1600w" sizes="(max-width:820px) 92vw, 440px"`} alt="${esc(p.n + ', ' + p.a)}"${segera ? ' fetchpriority="high"' : ' loading="lazy"'}>` : kos}<strong>${p.p ? rm(p.p) : 'Tanya harga'}</strong>${p.p && p.mv > p.p
  ? `<em>${rm(p.mv - p.p)} bawah MV</em>` : ''}<div><h3>${esc(p.n)}</h3><p>${esc(p.l)}<br>${esc(p.d)}</p></div></${tag}>`;

export const tapis = (P, { a, t, b, q, z } = {}) => P.filter((p) => !p.o
  && (!q || q.toLowerCase().split(/\s+/).every((w) => [p.n, p.l, p.a, negeri(p.a), p.d, p.k, p.des, ...p.t].join(' ').toLowerCase().includes(w)))
  && (!a || p.a === a) && (!t || p.t.includes(t)) && (!b || (p.p && p.p <= b)))
  .sort((x, y) => (z ? ((x.p || 9e9) - (y.p || 9e9)) * z : 0));
export const tiada = (tajuk, isi, mesej, butang) => `<div class="none"><h3>${tajuk}</h3><p>${isi}</p><a class="b" data-wa="${esc(mesej)}">${butang}</a></div>`;
export const senarai = (P, f = {}) => tapis(P, f).map((p, i) => kad(p, { segera: i < 2 })).join('')
  || tiada('Belum ada rumah untuk pilihan ini', 'Beritahu saya apa yang anda cari. Saya hubungi bila ada yang sesuai.',
    'Salam/Hai, saya cari rumah. ' + [f.t, f.a, f.b ? 'bawah ' + rm(f.b) : ''].filter(Boolean).join(', '), 'WhatsApp saya');
