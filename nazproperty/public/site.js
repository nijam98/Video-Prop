(() => {
  // Ingat dari mana pelawat datang, supaya dashboard lead tahu sumbernya.
  const store = { get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* tiada storan */ } } };
  if (!store.get('sumber')) {
    const q = new URLSearchParams(location.search);
    let host = '';
    try { host = document.referrer && new URL(document.referrer).hostname; } catch { /* abaikan */ }
    const known = [[/tiktok/, 'TikTok'], [/facebook|fb\.|^fb$/, 'Facebook'], [/instagram|^ig$/, 'Instagram'], [/google/, 'Google'], [/bing/, 'Bing'], [/yahoo/, 'Yahoo'], [/youtu/, 'YouTube'], [/whatsapp|^wa$/, 'WhatsApp']];
    const name = (t) => (known.find(([r]) => r.test(t.toLowerCase())) || [0, t])[1];
    const src = q.get('gclid') ? 'Google Ads' : q.get('utm_source') ? name(q.get('utm_source')) : q.get('ttclid') ? 'TikTok' : q.get('fbclid') ? 'Facebook'
      : host && host !== location.hostname ? name(host) : 'Terus';
    store.set('sumber', src.slice(0, 40));
    store.set('kempen', (q.get('utm_campaign') || '').slice(0, 80));
  }
  document.querySelectorAll('form.lead').forEach((f) => {
    f.elements.sumber.value = store.get('sumber') || '';
    f.elements.kempen.value = store.get('kempen') || '';
    f.addEventListener('submit', () => { const b = f.querySelector('button'); setTimeout(() => { b.disabled = true; b.textContent = 'Menghantar…'; }); });
  });
  addEventListener('pageshow', (e) => { if (e.persisted) document.querySelectorAll('form.lead button').forEach((b) => { b.disabled = false; b.textContent = 'Hantar'; }); });

  const hit = (t) => navigator.sendBeacon?.('/api/hit', t);
  const view = document.querySelector('[data-view]')?.dataset.view;
  if (view && !store.get('v:' + view)) { store.set('v:' + view, '1'); hit('v:' + view); }
  document.addEventListener('click', (e) => { const a = e.target.closest('[data-wa]'); if (a?.dataset.wa) hit('w:' + a.dataset.wa); });

  document.querySelectorAll('form[data-auto]').forEach((f) => {
    f.addEventListener('change', (e) => { if (e.target.type !== 'search') f.requestSubmit(); });
    // Alamat lebih kemas: buang tapisan kosong.
    f.addEventListener('submit', () => { [...f.elements].forEach((x) => { if (x.name && !x.value) x.disabled = true; }); });
  });
  addEventListener('pageshow', () => document.querySelectorAll('form[data-auto] :disabled').forEach((x) => { x.disabled = false; }));

  document.querySelectorAll('[data-calc]').forEach((box) => {
    const g = (n) => parseFloat(box.querySelector(`[name=${n}]`).value);
    const run = () => {
      const P = box.dataset.calc * g('m'), r = g('r') / 1200, n = g('y') * 12;
      box.querySelector('output').textContent = P > 0 && r > 0 && n > 0 ? 'RM' + Math.round(P * r / (1 - (1 + r) ** -n)).toLocaleString('en-MY') + ' sebulan' : 'Isi kadar dan tempoh';
    };
    box.addEventListener('input', run); run();
  });
})();
