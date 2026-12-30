// Dikongsi oleh pelayan dan borang admin, supaya pratonton Google sama dengan halaman sebenar.
export const BRAND = 'NAZ Property';

export const rm = (n) => 'RM' + Math.round(Number(n)).toLocaleString('en-MY');

export function priceText(p) {
  if (!p.price_min) return 'Harga atas permintaan';
  if (p.price_max && p.price_max > p.price_min) return `${rm(p.price_min)} – ${rm(p.price_max)}`;
  return rm(p.price_min);
}

const has = (text, part) => String(text || '').toLowerCase().includes(String(part || '').toLowerCase());

export function cut(text, max) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const head = s.slice(0, max - 1);
  const space = head.lastIndexOf(' ');
  return (space > max * 0.6 ? head.slice(0, space) : head).replace(/[\s,.;:|–-]+$/, '') + '…';
}

export function specs(p) {
  const out = [];
  if (p.beds) out.push(`${p.beds} bilik`);
  if (p.baths) out.push(`${p.baths} bilik air`);
  const area = p.built_sqft || p.land_sqft;
  if (area) out.push(`${Number(area).toLocaleString('en-MY')} sqft`);
  return out;
}

export function seoTitle(p) {
  if (p.seo_title && p.seo_title.trim()) return p.seo_title.trim();
  let t = String(p.title || '').trim();
  if (p.area && !has(t, p.area)) t += `, ${p.area}`;
  if (p.price_min) {
    const price = (p.price_max > p.price_min ? 'Dari ' : '') + rm(p.price_min);
    if ((t + ' | ' + price).length <= 62) t += ` | ${price}`;
  }
  if ((t + ' | ' + BRAND).length <= 62) t += ` | ${BRAND}`;
  return t;
}

export function seoDesc(p) {
  if (p.seo_desc && p.seo_desc.trim()) return p.seo_desc.trim();
  const place = [p.area, p.state].filter(Boolean).join(', ');
  const bits = [`${p.title || ''}${place ? ` di ${place}` : ''}.`];
  const facts = [p.type, ...specs(p)].filter(Boolean).join(', ');
  if (facts) bits.push(facts + '.');
  if (p.price_min) bits.push((p.price_max > p.price_min ? 'Dari ' : 'Harga ') + rm(p.price_min) + '.');
  bits.push(String(p.description || '').replace(/^[-*•]\s*/gm, ''));
  return cut(bits.join(' '), 158);
}

export function slugify(text) {
  return String(text || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/&/g, ' dan ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80).replace(/-+$/, '');
}

// Semakan ringkas sebelum terbit. Setiap satu ialah perkara yang boleh dibaiki oleh ejen sendiri.
export function seoChecks(p) {
  const title = seoTitle(p), desc = seoDesc(p);
  const words = String(p.description || '').trim().split(/\s+/).filter(Boolean).length;
  const photos = (p.photos || []).length;
  const kw = String(p.keywords || '').split(',').map((k) => k.trim()).filter(Boolean);
  const body = [p.title, p.description, p.highlights, p.nearby, p.area, p.type].join(' ');
  return [
    { ok: !!p.area && has(title, p.area), text: 'Tajuk Google ada nama kawasan' },
    { ok: title.length >= 25 && title.length <= 65, text: `Panjang tajuk Google ${title.length} aksara (sasaran 25–65)` },
    { ok: desc.length >= 90 && desc.length <= 160, text: `Panjang ringkasan Google ${desc.length} aksara (sasaran 90–160)` },
    { ok: words >= 80, text: `Penerangan ${words} patah perkataan (sasaran 80 ke atas)` },
    { ok: photos >= 5, text: `${photos} gambar (sasaran 5 ke atas)` },
    { ok: !!p.price_min, text: 'Harga diisi' },
    { ok: kw.length > 0 && kw.some((k) => has(body, k)), text: 'Sekurang-kurangnya satu kata kunci digunakan dalam tajuk atau penerangan' },
  ];
}
