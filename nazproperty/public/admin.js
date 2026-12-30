import { seoTitle, seoDesc, seoChecks, slugify } from './shared.js';
const $ = (id) => document.getElementById(id);

document.querySelectorAll('form[data-confirm]').forEach((f) => f.addEventListener('submit', (e) => { if (!confirm(f.dataset.confirm)) e.preventDefault(); }));
document.querySelectorAll('form[data-auto]').forEach((f) => f.addEventListener('change', (e) => { if (e.target.type !== 'search') f.requestSubmit(); }));

// ---------- Muat naik gambar: dikecilkan dalam telefon dahulu ----------
async function load(file) {
  const url = URL.createObjectURL(file);
  try { const img = new Image(); img.src = url; await img.decode(); return img; } catch { throw new Error(`${file.name}: format gambar ini tidak boleh dibuka.`); } finally { setTimeout(() => URL.revokeObjectURL(url), 5000); }
}
async function shrink(img, max, type, quality) {
  const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
  const x = c.getContext('2d');
  if (type === 'image/jpeg') { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); }
  x.drawImage(img, 0, 0, c.width, c.height);
  const blob = await new Promise((r) => c.toBlob(r, type, quality));
  if (!blob) throw new Error('Gambar tidak dapat diproses.');
  return { blob, w: c.width, h: c.height };
}
async function send(blob, query) {
  const r = await fetch('/admin/api/photo?' + new URLSearchParams(query), { method: 'POST', body: blob, headers: { 'Content-Type': blob.type } });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Muat naik gagal.');
  return d.id;
}

// ---------- Borang projek ----------
const form = $('pform');
if (form) {
  let photos = JSON.parse($('photos').value || '[]'), busy = 0, dirty = false;
  const meta = JSON.parse($('pmeta')?.textContent || '{}');
  const seo = () => {
    const v = Object.fromEntries(new FormData(form));
    const n = (t) => { const m = String(t || '').toLowerCase().replace(/rm|,|\s/g, '').match(/^(\d+(?:\.\d+)?)(k|juta)?/); return m ? Math.round(m[1] * (m[2] === 'k' ? 1e3 : m[2] ? 1e6 : 1)) : null; };
    const p = { ...v, photos };
    for (const k of ['price_min', 'price_max', 'beds', 'baths', 'built_sqft', 'land_sqft']) p[k] = n(v[k]);
    const auto = (v.title || '').toLowerCase().includes((v.area || '').toLowerCase()) ? v.title : `${v.title} ${v.area}`;
    $('g-url').textContent = 'nazproperty.my › projek › ' + (slugify(v.slug) || meta.slug || slugify(auto) || '…');
    $('g-title').textContent = p.title ? seoTitle(p) : 'Tajuk projek';
    $('g-desc').textContent = p.title ? seoDesc(p) : 'Isi tajuk dan penerangan untuk lihat pratonton.';
    $('g-checks').replaceChildren(...seoChecks(p).map((c) => { const li = document.createElement('li'); li.className = c.ok ? 'yes' : 'no'; li.textContent = (c.ok ? '✓ ' : '○ ') + c.text; return li; }));
  };
  const draw = () => {
    $('photos').value = JSON.stringify(photos);
    $('thumbs').replaceChildren(...photos.map((p, i) => {
      const li = document.createElement('li'), img = new Image();
      img.src = `/img/${p.id}-s/gambar.jpg`; img.alt = `Gambar ${i + 1}`; li.append(img);
      if (!i) { const b = document.createElement('b'); b.textContent = 'Utama'; li.append(b); }
      const row = document.createElement('div');
      const btn = (text, label, fn, off) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.setAttribute('aria-label', label); b.disabled = !!off; b.onclick = () => { fn(); dirty = true; draw(); }; row.append(b); };
      btn('←', `Gerakkan gambar ${i + 1} ke depan`, () => photos.splice(i - 1, 0, ...photos.splice(i, 1)), !i);
      btn('→', `Gerakkan gambar ${i + 1} ke belakang`, () => photos.splice(i + 1, 0, ...photos.splice(i, 1)), i === photos.length - 1);
      btn('×', `Buang gambar ${i + 1}`, () => photos.splice(i, 1));
      li.append(row); return li;
    }));
    seo();
  };
  $('files').addEventListener('change', async (e) => {
    const files = [...e.target.files], errs = []; e.target.value = ''; busy++;
    let done = 0;
    for (const f of files) {
      if (photos.length >= 30) { errs.push('Maksimum 30 gambar.'); break; }
      $('upmsg').textContent = `Memuat naik ${++done} daripada ${files.length}…`;
      try {
        const img = await load(f), l = await shrink(img, 1600, 'image/jpeg', 0.8), s = await shrink(img, 800, 'image/jpeg', 0.76);
        const id = await send(l.blob, { size: 'l' }); await send(s.blob, { size: 's', id });
        photos.push({ id, w: l.w, h: l.h }); dirty = true; draw();
      } catch (x) { errs.push(x.message); }
    }
    busy--; $('upmsg').textContent = errs.length ? errs.join(' ') : 'Gambar siap. Jangan lupa simpan projek.';
  });
  form.addEventListener('input', () => { dirty = true; seo(); });
  form.addEventListener('submit', (e) => { if (busy) { e.preventDefault(); $('upmsg').textContent = 'Tunggu gambar siap dimuat naik dahulu.'; $('upmsg').scrollIntoView({ block: 'center' }); } else dirty = false; });
  addEventListener('beforeunload', (e) => { if (dirty) e.preventDefault(); });
  draw();
}

// ---------- Logo ----------
if ($('logo-file')) {
  const show = (id) => { $('logo').value = id; const img = new Image(); img.src = `/img/${id}-l/logo.png`; img.alt = 'Logo'; $('logo-prev').replaceChildren(...(id ? [img] : [])); };
  $('logo-file').addEventListener('change', async (e) => {
    try { $('upmsg').textContent = 'Memuat naik…'; const { blob } = await shrink(await load(e.target.files[0]), 480, 'image/png'); show(await send(blob, { size: 'l' })); $('upmsg').textContent = 'Logo siap. Tekan Simpan tetapan.'; } catch (x) { $('upmsg').textContent = x.message; }
  });
  $('logo-clear').onclick = () => { show(''); $('upmsg').textContent = 'Tekan Simpan tetapan untuk buang logo.'; };
}
