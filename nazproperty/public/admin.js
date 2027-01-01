// Ruang admin: lead, listing dan tetapan.
import { rm, esc, slugify, STATUS, TAMAT, MEDAN, bina, google, kad, gambar } from './shared.js';

const D = JSON.parse(document.getElementById('data').textContent), $ = (i) => document.getElementById(i);
try { localStorage.setItem('naz_admin', '1'); } catch { /* tiada */ }
async function api(nama, isi, mentah) {
  let r;
  try { r = await fetch('/admin/api/' + nama, { method: 'POST', body: mentah ? isi : JSON.stringify(isi) }); } catch { throw Error('Tiada sambungan internet. Cuba lagi.'); }
  const j = await r.json().catch(() => ({}));
  if (r.status === 401) { throw Error('Sesi dah tamat. Buka /admin di tab lain, log masuk, kemudian tekan simpan sekali lagi di sini.'); }
  if (!r.ok) throw Error(j.ralat || 'Tak dapat disimpan. Cuba lagi.');
  return j;
}
// Padam perlu dua kali tekan.
const pasti = (b, asal) => { if (b.dataset.y) return true; b.dataset.y = 1; b.textContent = 'Pasti padam?'; setTimeout(() => { if (b.isConnected && !b.disabled) { delete b.dataset.y; b.textContent = asal; } }, 5000); return false; };
const kecilkan = (src, sisi, q) => new Promise((ok, no) => {
  const m = new Image(); m.onerror = no;
  m.onload = () => { const k = Math.min(1, sisi / Math.max(m.naturalWidth, m.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(m.naturalWidth * k); c.height = Math.round(m.naturalHeight * k); c.getContext('2d').drawImage(m, 0, 0, c.width, c.height); c.toBlob((b) => (b ? ok({ b, w: c.width, h: c.height }) : no()), q ? 'image/jpeg' : 'image/webp', q || 0.9); };
  m.src = src;
});
// Simpan satu gambar dalam dua saiz. telus = kekalkan latar lutsinar.
async function naik(fail, telus) {
  const u = URL.createObjectURL(fail);
  try {
    const l = await kecilkan(u, 1600, telus ? 0 : 0.82), s = await kecilkan(u, 800, telus ? 0 : 0.78);
    const { id } = await api('gambar?saiz=l', l.b, 1); await api('gambar?saiz=s&id=' + id, s.b, 1);
    return { id, w: l.w, h: l.h };
  } finally { URL.revokeObjectURL(u); }
}

// ================= Lead =================
if (D.hal === 'lead') {
  let L = D.L, lf = '', lk = '', buka = 0;
  const HR = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'], BL = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogos', 'Sep', 'Okt', 'Nov', 'Dis'];
  const hari = (n = 0) => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }, iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const dt = (d) => `${HR[d.getDay()]}, ${d.getDate()} ${BL[d.getMonth()]}`, pendek = (d) => `${d.getDate()} ${BL[d.getMonth()]}`, dari = (f) => { const [y, m, d] = f.split('-'); return new Date(+y, m - 1, +d); };
  const masa = (l) => new Date(l.c * 1000), lepas = (d) => { const n = Math.round((hari() - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5); return n < 1 ? 'hari ini' : n === 1 ? 'semalam' : n + ' hari lepas'; };
  const tel = (h) => h.replace(/^60(\d{2})(\d{3,4})(\d{4})$/, '0$1-$2 $3'), tamat = (l) => TAMAT.includes(l.st);
  const fu = (l) => (tamat(l) || !l.f ? '' : l.f < iso(hari()) ? 'lewat' : l.f === iso(hari()) ? 'kini' : 'nanti');
  const pilih = (v) => STATUS.map((s) => `<option${s === v ? ' selected' : ''}>${s}</option>`).join('');
  const cepat = '<div class="cep f2"><button type="button" data-h="1">Esok</button><button type="button" data-h="3">3 hari</button><button type="button" data-h="7">Seminggu</button><button type="button" data-h="14">2 minggu</button><button type="button" data-h="">Tiada tarikh</button></div>';
  const kad2 = (l) => {
    const log = JSON.parse(l.log || '[]'), k = fu(l), t = l.f && !tamat(l) ? (k === 'lewat' ? 'Lewat follow-up, ' + pendek(dari(l.f)) : k === 'kini' ? 'Follow-up hari ini' : 'Follow-up ' + dt(dari(l.f))) : '';
    const sapa = `Salam/Hai ${l.n}, saya ${D.panggilan} dari NAZ Property. ${log.length > 1 || l.st !== 'Baru' ? 'Saya nak follow-up tentang' : 'Terima kasih kerana bertanya tentang'} ${l.p || 'rumah yang anda cari'}.`;
    return `<article class="pel ${k} ${tamat(l) ? 'tamat' : ''}" data-id="${l.id}"><div class="atas"><div><h3>${esc(l.n)}</h3><small><a href="tel:+${esc(l.h)}">${esc(tel(l.h))}</a></small></div><span class="st0">${esc(l.st)}</span></div><small>${esc(l.p || 'Pertanyaan umum')}</small><small>${esc([l.s, l.dari !== 'Tidak diketahui' && l.dari, l.kempen].filter(Boolean).join(', '))}, ${lepas(masa(l))}</small>${t ? `<p class="fu">${t}</p>` : ''}${log[0] ? `<p class="nt">${esc(log[0].x)}</p>` : ''}
<div class="act"><a class="b" href="${esc(`https://wa.me/${l.h}?text=${encodeURIComponent(sapa)}`)}" target="_blank" rel="noopener">WhatsApp</a><button type="button" class="u" data-a="fu" aria-expanded="${buka === l.id}">${buka === l.id ? 'Tutup' : 'Follow-up'}</button><button type="button" class="pd2" data-a="padam">Padam</button></div>${buka === l.id ? `<form><label class="f2">Nota<textarea class="in" name="nota" rows="2" maxlength="500" placeholder="Contoh: Dah call, nak tengok rumah Sabtu"></textarea></label><label>Status<select class="in" name="st">${pilih(l.st)}</select></label><label>Follow-up seterusnya<input class="in" name="f" type="date" value="${esc(l.f)}"></label>${cepat}<p class="er0 f2" role="alert"></p><button class="b f2">Simpan</button>${log.length ? `<ul class="sej f2">${log.map((x) => `<li><time>${pendek(new Date(x.t * 1000))}</time><span>${esc(x.x)}</span></li>`).join('')}</ul>` : ''}</form>` : ''}</article>`;
  };
  const susun = { lewat: 0, kini: 1, nanti: 2, '': 2 };
  const senarai = () => {
    const r = L.filter((l) => (!lf || (lf === 'fu' ? ['lewat', 'kini'].includes(fu(l)) : l.st === lf)) && (!lk || [l.n, l.h, tel(l.h).replace(/\D/g, ''), l.p, l.s, l.dari, l.log].join(' ').toLowerCase().includes(lk)))
      .sort((a, b) => tamat(a) - tamat(b) || susun[fu(a)] - susun[fu(b)] || b.c - a.c);
    $('ll').innerHTML = r.map(kad2).join('') || `<div class="none"><h3>${L.length ? 'Tiada lead di sini' : 'Belum ada lead'}</h3><p>${L.length ? 'Cuba tukar status atau perkataan carian.' : 'Lead dari borang website masuk ke sini sendiri. Lead dari tempat lain boleh ditambah dengan butang Tambah lead.'}</p></div>`;
  };
  const lukis = () => {
    const c = (s) => L.filter((l) => l.st === s).length, w = c('Baru'), perlu = L.filter((l) => ['lewat', 'kini'].includes(fu(l))).length;
    $('d1').textContent = w ? w + ' lead' : 'Tiada lead'; $('d2').textContent = w ? 'baru, belum dihubungi' : 'baru';
    const H = [...Array(14)].map((_, i) => { const d = hari(i - 13); return [d, L.filter((l) => masa(l).toDateString() === d.toDateString()).length]; }), tot = H.reduce((a, b) => a + b[1], 0), mx = Math.max(...H.map((d) => d[1]), 1);
    $('kp').innerHTML = [[perlu, 'perlu follow-up'], [tot, 'lead dalam 14 hari'], [c('Temujanji'), 'temujanji tengok rumah'], [D.klik, 'klik WhatsApp 14 hari']].map((k) => `<div><b>${k[0]}</b>${k[1]}</div>`).join('');
    const top = H.reduce((a, b, i) => (b[1] >= H[a][1] ? i : a), 0), cap = () => { $('cc').textContent = tot ? `Paling banyak ${H[top][1]} lead sehari. Sentuh bar untuk tengok tarikh.` : 'Belum ada lead dalam 14 hari.'; }; cap();
    $('ct').innerHTML = H.map(([d, n], i) => `<div tabindex="0" role="img" aria-label="${dt(d)}: ${n} lead" data-i="${i}">${i === top && n ? n : ''}<i style="height:${n / mx * 82}%"></i></div>`).join(''); $('cx').innerHTML = `<span>${dt(H[0][0])}</span><span>Hari ini</span>`;
    $('ct').onpointerover = $('ct').onfocusin = (e) => { const x = e.target.closest('[data-i]'); if (x) $('cc').textContent = x.getAttribute('aria-label'); }; $('ct').onpointerleave = cap;
    for (const [id, k] of [['sr', 's'], ['sd', 'dari']]) { const S = Object.entries(L.filter((l) => masa(l) >= H[0][0]).reduce((o, l) => { o[l[k]] = (o[l[k]] || 0) + 1; return o; }, {})).sort((a, b) => b[1] - a[1]); $(id).innerHTML = S.map(([n, v]) => `<div class="sr">${esc(n)}<i style="width:${v / S[0][1] * 100}%"></i><b>${v}</b></div>`).join('') || '<p>Belum ada.</p>'; }
    $('lc').innerHTML = [['', 'Semua', L.length], ['fu', 'Perlu follow-up', perlu], ...STATUS.map((s) => [s, s, c(s)]).filter((x) => x[2] || x[0] === lf)].map(([v, t, n]) => `<button type="button" data-s="${v}" aria-pressed="${v === lf}">${t} ${n}</button>`).join('');
    senarai();
  };
  $('lc').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { lf = b.dataset.s; lukis(); } });
  $('ls2').addEventListener('input', (e) => { lk = e.target.value.trim().toLowerCase(); senarai(); });
  const tarikh = (e) => { const b = e.target.closest('[data-h]'); if (b) b.closest('form').elements.f.value = b.dataset.h ? iso(hari(+b.dataset.h)) : ''; return b; };
  $('ll').addEventListener('click', async (e) => {
    if (tarikh(e)) return;
    const b = e.target.closest('[data-a]'); if (!b) return; const id = +b.closest('.pel').dataset.id;
    if (b.dataset.a === 'fu') { buka = buka === id ? 0 : id; senarai(); document.querySelector(`.pel[data-id="${id}"] textarea`)?.focus(); return; }
    if (!pasti(b, 'Padam')) return; b.disabled = true;
    try { await api('lead', { id, padam: 1 }); L = L.filter((l) => l.id !== id); $('sg').hidden = true; lukis(); } catch (x) { $('sg').textContent = x.message; $('sg').hidden = false; senarai(); }
  });
  const hantar = async (f, isi) => { const b = f.querySelector('button.b'), er = f.querySelector('.er0'); b.disabled = true; er.textContent = ''; try { L = (await api('lead', { ...Object.fromEntries(new FormData(f)), ...isi })).L; return true; } catch (x) { er.textContent = x.message; b.disabled = false; return false; } };
  $('ll').addEventListener('submit', async (e) => { e.preventDefault(); if (await hantar(e.target, { id: +e.target.closest('.pel').dataset.id })) { buka = 0; lukis(); } });
  const F = $('lf'); F.elements.st.innerHTML = pilih('Baru'); F.querySelector('.tr2').insertAdjacentHTML('beforeend', cepat);
  $('lp').innerHTML = [...new Set(L.map((l) => l.p).filter(Boolean))].slice(0, 30).map((p) => `<option value="${esc(p)}">`).join('');
  const tutup = (x) => { $('bl').hidden = x; if (!x) { F.reset(); F.elements.f.value = iso(hari(1)); F.querySelector('.er0').textContent = ''; F.querySelector('button.b').disabled = false; F.elements.n.focus(); } };
  $('tl').addEventListener('click', () => tutup(!$('bl').hidden)); $('lt0').addEventListener('click', () => tutup(true)); F.addEventListener('click', tarikh);
  F.addEventListener('submit', async (e) => { e.preventDefault(); if (await hantar(F)) { tutup(true); lf = ''; lukis(); } });
  lukis();
}

// ================= Listing saya =================
if (D.hal === 'senarai') {
  let P = D.P.map((p) => ({ ...bina(p), lihat: p.lihat, wa: p.wa })); const VS = ['Dipaparkan', 'Draf', 'Terjual'], sg = (t) => { $('sg').textContent = t; $('sg').hidden = !t; };
  const lukis = () => { $('pl').innerHTML = P.map((p) => `<div class="pr2">${p.im[0] ? `<img class="th" src="${gambar(p.im[0], p, 0, 's')}" alt="" loading="lazy">` : '<div class="th kos">Tiada gambar</div>'}<div><b>${esc(p.n)}</b><small>${esc(p.l)}, ${p.p ? rm(p.p) : 'tanya harga'}</small></div><div>${D.n[p.id] || 0} lead<small style="display:block">${p.wa} klik WhatsApp, ${p.lihat} lawatan</small></div><select class="in" data-p="${p.id}" aria-label="Status ${esc(p.n)}">${VS.map((s, i) => `<option value="${i}"${p.o === i ? ' selected' : ''}>${s}</option>`).join('')}</select><div class="ac"><a class="b" href="/admin/listing/${p.id}">Ubah</a><a class="u" href="${p.o === 1 ? '/admin/pratonton/' : '/projek/'}${p.id}">Tengok</a><button type="button" class="u pd" data-d="${p.id}">Padam</button></div></div>`).join('') || '<div class="none"><h3>Belum ada listing</h3><p>Tekan Tambah listing untuk masukkan yang pertama.</p></div>'; };
  $('pl').addEventListener('change', async (e) => { const s = e.target, p = P.find((x) => x.id === s.dataset.p); if (!p) return; s.disabled = true; try { await api('status', { id: p.id, o: +s.value }); p.o = +s.value; sg(''); } catch (x) { sg(x.message); } lukis(); });
  $('pl').addEventListener('click', async (e) => { const b = e.target.closest('[data-d]'); if (!b || b.disabled || !pasti(b, 'Padam')) return; b.disabled = true; try { await api('padam', { id: b.dataset.d }); P = P.filter((p) => p.id !== b.dataset.d); sg(''); } catch (x) { sg(x.message); } lukis(); });
  lukis();
}

// ================= Borang listing =================
if (D.hal === 'borang') {
  const V = (i) => $(i).value.trim(), own = {}; let IM = [], ED = null, sibuk = 0, ubah = 0;
  const buat = () => { const r = {}; MEDAN.forEach((i) => { r[i] = V(i); }); return bina({ id: ED || slugify(r.fn), r, im: IM }); };
  const lukis = () => {
    const tn = V('fj') === 'Tanah', p = buat(), ada = V('fn'), g = google(p, D.ren);
    document.querySelectorAll('#pf .nh').forEach((e) => { e.hidden = tn; }); document.querySelectorAll('#pf .nl').forEach((e) => { e.hidden = !tn; });
    for (const k of ['gt', 'gd', 'gk']) if (!own[k]) $(k).value = ada ? g[k] : '';
    $('vm').hidden = !V('fm');
    $('pc').innerHTML = kad(p, { tag: 'div' }); $('g1u').textContent = 'nazproperty.my/projek/' + (ada || ED ? p.id : ''); $('g1t').textContent = V('gt') || 'Tajuk muncul di sini'; $('g1d').textContent = V('gd') || 'Penerangan muncul di sini.';
    for (const [a, b, m] of [['n1', 'gt', 60], ['n2', 'gd', 155]]) { const c = $(b).value.length; $(a).textContent = c + ' / ' + m; $(a).className = c > m ? 'x' : ''; }
    $('gb').innerHTML = IM.map((s, i) => `<figure><img src="${esc(gambar(s, p, i, 's'))}" alt="Gambar ${i + 1}"><button type="button" data-r="${i}" aria-label="Buang gambar ${i + 1}">×</button>${i ? `<button type="button" class="ut" data-u="${i}">Jadi utama</button>` : '<figcaption>Utama</figcaption>'}</figure>`).join('');
  };
  const kunci = (x) => { sibuk = x; for (const i of ['pb', 'ps', 'fi']) $(i).disabled = !!x; $('pf').classList.toggle('bz', !!x); };
  const kosong = (p) => { $('pf').reset(); $('fm').value = ''; for (const k in own) delete own[k]; ED = p?.id || null; IM = p ? [...p.im] : []; if (p) { for (const k of MEDAN) if (p.r[k] !== undefined) $(k).value = p.r[k]; for (const k of ['gt', 'gd', 'gk']) own[k] = !!p.r[k]; } $('tt').textContent = p ? 'Ubah ' + (p.r.fn || '') : 'Tambah listing'; $('pb').textContent = p ? 'Simpan perubahan' : 'Terbitkan ke website'; $('er').textContent = ''; ubah = 0; lukis(); };
  $('vb').addEventListener('click', () => { if (sibuk) return; $('fm').value = ''; ubah = 1; lukis(); });
  $('pf').addEventListener('input', (e) => { if (e.target.id === 'fi') return; ubah = 1; if (/^g[tdk]$/.test(e.target.id)) own[e.target.id] = e.target.value !== ''; lukis(); });
  $('gb').addEventListener('click', (e) => { if (sibuk) return; const b = e.target.closest('[data-r]'), u = e.target.closest('[data-u]'); if (b) IM.splice(+b.dataset.r, 1); if (u) IM.unshift(...IM.splice(+u.dataset.u, 1)); if (b || u) { ubah = 1; lukis(); } });
  $('fi').addEventListener('change', async (e) => { const fs = [...e.target.files]; $('er').textContent = ''; for (const f of fs) { const u = URL.createObjectURL(f); try { await kecilkan(u, 40, 0.5); IM.push({ data: u, f }); ubah = 1; } catch { URL.revokeObjectURL(u); $('er').textContent = `Gambar ${f.name} tak dapat dibuka. Cuba guna JPG atau PNG.`; } } e.target.value = ''; lukis(); });
  const simpan = async (o) => {
    if (sibuk) return; if (!V('fn')) { $('er').textContent = 'Isi nama projek dulu.'; $('fn').focus(); return; }
    const lbl = $('pb').textContent, was = !!ED; $('er').textContent = ''; kunci(1); $('pb').textContent = 'Menyimpan...';
    try {
      const n = IM.filter((g) => g.f).length; let k = 0;
      for (let i = 0; i < IM.length; i++) if (IM[i].f) { $('pb').textContent = `Menyimpan gambar ${++k} daripada ${n}`; const g = await naik(IM[i].f); URL.revokeObjectURL(IM[i].data); IM[i] = g; }
      const p = buat(); for (const x of ['gt', 'gd', 'gk']) if (!own[x]) p.r[x] = '';
      const { id } = await api('listing', { id: ED, r: p.r, im: IM, o });
      kunci(0); if (was) history.replaceState(null, '', '/admin/listing/baru'); kosong(); $('ok').hidden = false;
      $('ok').innerHTML = `<h2>${esc(p.n)} ${o === 1 ? 'disimpan sebagai draf' : was ? 'dikemas kini' : 'dah masuk website'}</h2><p>${o === 1 ? 'Belum nampak di website. Terbitkan bila dah sedia.' : 'Ia ada di website sekarang, dalam carian dan dalam senarai untuk Google.'}</p><div class="bt"><a class="b" href="${o === 1 ? '/admin/pratonton/' : '/projek/'}${id}">Tengok listing</a><a class="u" href="/admin/listing">Listing saya</a></div>`; scrollTo(0, 0);
    } catch (x) { kunci(0); $('pb').textContent = lbl; $('er').textContent = x.message + ' Maklumat yang anda isi masih ada di sini.'; lukis(); }
  };
  $('pf').addEventListener('submit', (e) => { e.preventDefault(); simpan(D.p?.o === 2 && ED ? 2 : 0); }); $('ps').addEventListener('click', () => simpan(1));
  addEventListener('beforeunload', (e) => { if (ubah || sibuk) e.preventDefault(); });
  kosong(D.p);
}

// ================= Tetapan =================
if (D.hal === 'tetapan') {
  const s = D.s, T = [['nama', 'Nama penuh', 'Seperti dalam REN'], ['panggilan', 'Nama pendek', ''], ['tel', 'Nombor WhatsApp', '012-345 6789'], ['ren', 'Nombor REN', 'REN 12345'], ['firma', 'Firma dan nombor E', ''], ['statusRen', 'Status REN', 'Aktif 2026-2027']], S = [['tiktok', 'TikTok, akaun utama', 'https://'], ['tiktok2', 'TikTok, akaun ilmu property', 'https://'], ['facebook', 'Facebook', 'https://'], ['instagram', 'Instagram', 'https://'], ['google', 'Kod Google Search Console', 'Tampal kod pengesahan']];
  const FT = [['fotoDepan', 'Gambar anda di muka depan (latar lutsinar)'], ['fotoLatar', 'Gambar rumah di latar muka depan'], ['fotoRen', 'Gambar bersama tag REN'], ['fotoBulat', 'Gambar bulat kecil']], medan = (l) => l.map(([k, t, p]) => `<label>${t}<input class="in" name="${k}" value="${esc(s[k])}" placeholder="${p}"></label>`).join('');
  $('tt0').innerHTML = `${D.lengkap ? '' : '<p class="sg">Isi nama penuh, nombor WhatsApp, nombor REN dan firma. Website dibuka kepada umum selepas empat ini lengkap.</p>'}<form id="tf"><div class="fs"><h2>Maklumat anda</h2><div class="tr2 tl2">${medan(T)}</div></div><div class="fs"><h2>Gambar anda</h2><div class="fot">${FT.map(([k, t]) => `<label><span class="kot">${s[k] ? `<img src="/img/${s[k]}-s/a.jpg" alt="">` : ''}</span>${t}<input type="file" accept="image/*" data-k="${k}"></label>`).join('')}</div></div>
<div class="fs"><h2>Testimoni</h2><p>Muncul di website bila ada sekurang-kurangnya satu. Guna kata-kata sebenar pelanggan, dengan izin mereka.</p><div class="tl2" id="te"></div><p style="margin-top:14px"><button type="button" class="b o" data-t="te">Tambah testimoni</button></p></div><div class="fs"><h2>Video</h2><p>Pautan TikTok, YouTube atau Instagram.</p><div class="tl2" id="vi"></div><p style="margin-top:14px"><button type="button" class="b o" data-t="vi">Tambah video</button></p></div>
<div class="fs"><h2>Media sosial dan Google</h2><div class="tr2 tl2">${medan(S)}</div></div><p class="er0" id="er" role="alert"></p><p id="tk" role="status"></p><div class="bt"><button class="b">Simpan tetapan</button></div></form>
<div class="fs" style="margin-top:44px"><h2>Pindah data dari draft</h2><p>Pilih fail data NAZ Property. Maklumat, gambar dan listing dimasukkan sekali gus. Listing yang dah ada tidak diubah.</p><label class="up" style="margin-top:14px">Pilih fail data<input type="file" id="pd" accept=".json,application/json"></label><p id="ps0" role="status" style="margin-top:12px;font-weight:600"></p></div><div class="fs" id="tl" style="margin-top:44px"></div><div class="fs" id="kn" style="margin-top:44px"></div><form method="post" action="/admin/keluar" style="margin:44px 0 90px"><button class="u" style="background:none">Log keluar</button></form>`;
  const baris = { te: (x = {}) => `<div class="tr2"><label>Nama<input class="in" data-f="n" value="${esc(x.n)}"></label><label>Siapa<select class="in" data-f="g"><option>Pembeli</option><option${x.g === 'Pemilik' ? ' selected' : ''}>Pemilik</option></select></label><label class="f2">Kata mereka<textarea class="in" rows="3" data-f="t">${esc(x.t)}</textarea></label><button type="button" class="pd2" data-x>Buang</button></div>`, vi: (x = {}) => `<div class="tr2"><label>Tajuk<input class="in" data-f="t" value="${esc(x.t)}"></label><label>Pautan<input class="in" data-f="u" value="${esc(x.u)}" placeholder="https://"></label><button type="button" class="pd2" data-x>Buang</button></div>` };
  $('te').innerHTML = s.testimoni.map(baris.te).join(''); $('vi').innerHTML = s.video.map(baris.vi).join('');
  const ambil = (id) => [...$(id).children].map((d) => Object.fromEntries([...d.querySelectorAll('[data-f]')].map((e) => [e.dataset.f, e.value]))), f = $('tf'), foto = {};
  f.addEventListener('click', (e) => { const t = e.target.closest('[data-t]'), x = e.target.closest('[data-x]'); if (t) $(t.dataset.t).insertAdjacentHTML('beforeend', baris[t.dataset.t]()); if (x) x.closest('.tr2').remove(); });
  f.addEventListener('change', async (e) => { const k = e.target.dataset.k, fail = k && e.target.files[0]; if (!fail) return; const kot = e.target.closest('label').querySelector('.kot'); kot.textContent = 'Memuat naik...'; try { const g = await naik(fail, k === 'fotoDepan'); foto[k] = g.id; kot.innerHTML = `<img src="/img/${g.id}-s/a.jpg" alt="">`; $('tk').textContent = 'Gambar sedia. Tekan Simpan tetapan.'; } catch (x) { kot.textContent = x?.message || 'Gambar tak dapat dibuka.'; } });
  f.addEventListener('submit', async (e) => { e.preventDefault(); const b = f.querySelector('.bt .b'); b.disabled = true; $('er').textContent = $('tk').textContent = ''; try { const r = await api('tetapan', { ...Object.fromEntries(new FormData(f)), ...foto, testimoni: ambil('te'), video: ambil('vi') }); $('tk').textContent = r.lengkap ? 'Disimpan. Website dah dikemas kini.' : 'Disimpan. Lengkapkan nama, nombor WhatsApp, REN dan firma untuk buka website.'; } catch (x) { $('er').textContent = x.message; } b.disabled = false; });
  const lukisTl = (t) => {
    const b = (k, x, o) => `<button type="button" class="b${o ? ' o' : ''}" data-tl="${k}">${x}</button>`;
    $('tl').innerHTML = `<h2>Notifikasi Telegram</h2>${t.aktif ? `<p>Aktif melalui bot @${esc(t.bot)}. Setiap lead baru dihantar ke Telegram anda.</p><div class="bt" style="margin-top:16px">${b('uji', 'Hantar ujian')}${b('buang', 'Matikan', 1)}</div>`
      : t.pautan ? `<p>Bot @${esc(t.bot)} dijumpai. Tekan Buka Telegram, kemudian tekan START. Balik ke sini dan tekan Semak sambungan.</p><div class="bt" style="margin-top:16px"><a class="b" href="${esc(t.pautan)}" target="_blank" rel="noopener">Buka Telegram</a>${b('semak', 'Semak sambungan', 1)}${b('buang', 'Batal', 1)}</div>`
        : `<p>Telefon anda berbunyi setiap kali ada lead baru. Tampal kod bot yang BotFather beri.</p><label style="display:block;margin-top:14px">Kod bot<input class="in" id="tv" type="password" autocomplete="off" placeholder="1234567890:AAH..."></label><div class="bt" style="margin-top:16px">${b('token', 'Sambung')}</div>`}<p id="ts" role="status" style="margin-top:12px;font-weight:600"></p>`;
  };
  lukisTl(D.telegram);
  $('tl').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-tl]'); if (!b) return; const k = b.dataset.tl;
    b.disabled = true; $('ts').textContent = 'Sekejap...';
    try { const r = await api('telegram', k === 'token' ? { token: $('tv').value } : { [k]: 1 }); if (r.telegram) lukisTl(r.telegram); $('ts').textContent = k === 'uji' ? 'Dihantar. Semak Telegram anda.' : k === 'semak' ? 'Siap. Mesej pertama dah dihantar ke Telegram anda.' : k === 'buang' ? 'Dimatikan.' : ''; } catch (x) { $('ts').textContent = x.message; }
    b.disabled = false;
  });
  const lukisKunci = (kunci) => { $('kn').innerHTML = `<h2>Sambung dengan Claude</h2><p>Kunci ini membolehkan Claude tambah dan ubah listing untuk anda. Ia tak boleh buka lead, tetapan atau padam listing.</p>${kunci ? `<label style="display:block;margin-top:14px">Kunci anda, ditunjuk sekali sahaja<input class="in" id="kv" readonly value="${esc(kunci)}"></label><div class="bt" style="margin-top:16px"><button type="button" class="b" data-kn="salin">Salin kunci</button></div>` : `<div class="bt"><button type="button" class="b" data-kn="cipta">${s.adaKunci ? 'Cipta kunci baru' : 'Cipta kunci'}</button>${s.adaKunci ? '<button type="button" class="b o" data-kn="buang">Putuskan sambungan</button>' : ''}</div>`}<p id="kt" role="status" style="margin-top:12px;font-weight:600">${!kunci && s.adaKunci ? 'Sambungan aktif. Kunci baru akan matikan kunci lama.' : ''}</p>`; };
  lukisKunci();
  $('kn').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-kn]'); if (!b) return;
    if (b.dataset.kn === 'salin') { $('kv').select(); try { await navigator.clipboard.writeText($('kv').value); $('kt').textContent = 'Dah disalin.'; } catch { $('kt').textContent = 'Tekan lama pada kunci, kemudian pilih Copy.'; } return; }
    b.disabled = true;
    try { const buang = b.dataset.kn === 'buang', r = await api('kunci', { buang }); s.adaKunci = !buang; lukisKunci(r.kunci); if (buang) $('kt').textContent = 'Sambungan diputuskan.'; } catch (x) { $('kt').textContent = x.message; b.disabled = false; }
  });
  $('pd').addEventListener('change', async (e) => {
    const fail = e.target.files[0], kata = (t) => { $('ps0').textContent = t; }; if (!fail) return; e.target.disabled = true;
    try {
      let d; try { d = JSON.parse(await fail.text()); } catch { throw Error('Fail ini bukan fail data NAZ Property.'); } if (d.jenis !== 'nazproperty') throw Error('Fail ini bukan fail data NAZ Property.');
      const G = Object.keys(d.gambar || {}), peta = {}, ada = new Set((await (await fetch('/admin/listing')).text()).match(/"id":"[a-z0-9-]+"/g)?.map((x) => x.slice(6, -1)));
      const baru = (d.listing || []).filter((l) => !ada.has(l.id)), guna = new Set([...Object.values(d.foto || {}), ...baru.flatMap((l) => l.im)]); let k = 0;
      for (const g of G) if (guna.has(g)) { kata(`Memasukkan gambar ${++k} daripada ${guna.size}`); const u = d.gambar[g], b = atob(u.split(',')[1]), a = Uint8Array.from(b, (c) => c.charCodeAt(0)); peta[g] = await naik(new Blob([a], { type: u.slice(5, u.indexOf(';')) }), !u.startsWith('data:image/jpeg')); }
      for (const l of baru) { kata('Memasukkan ' + l.r.fn); await api('listing', { ...l, pindah: 1, im: l.im.map((g) => peta[g]).filter(Boolean) }); }
      if (d.tetapan) await api('tetapan', { ...d.tetapan, ...Object.fromEntries(Object.entries(d.foto || {}).map(([a, g]) => [a, peta[g]?.id || ''])) });
      kata(`Siap. ${baru.length} listing dimasukkan.`); setTimeout(() => location.reload(), 1500);
    } catch (x) { kata(x.message || 'Tak dapat dibaca. Cuba lagi.'); e.target.disabled = false; e.target.value = ''; }
  });
}
