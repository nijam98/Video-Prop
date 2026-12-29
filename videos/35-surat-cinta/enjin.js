// Enjin: kad atas, kapsyen, kamera. Versi sayu: kamera bergerak perlahan, tiada hentakan, tukar babak secara malap.
const $ = id => document.getElementById(id);
const cache = {};
function setHTML(id, html) { if (cache[id] !== html) { $(id).innerHTML = html; cache[id] = html; } }
{ // jalur songket
  let s = `<rect width="1080" height="46" fill="#8E2B3A"/><path d="M0,5 H1080 M0,41 H1080" stroke="#F2C14E" stroke-width="4"/>`;
  for (let x = 20; x < 1080; x += 40) s += `<path d="M${x},10 l13,13 l-13,13 l-13,-13 Z" fill="#F2C14E"/><path d="M${x},18 l5,5 l-5,5 l-5,-5 Z" fill="#8E2B3A"/><circle cx="${x + 20}" cy="23" r="3.5" fill="#F2C14E"/>`;
  setHTML('songket', s);
}
window.renderAt = function (T0) {
  const t = clamp(T0, 0, 57 - 1e-4); MASA = t;
  let i = 0; while (i < FN.length - 1 && t >= POTONG[i + 1]) i++;
  const a = POTONG[i], b = POTONG[i + 1], z = 1.02 + .055 * (t - a) / (b - a);
  $('stage').innerHTML = DEFS + `<g transform="translate(540,1000) scale(${z.toFixed(4)}) translate(-540,-1000)">${FN[i](t)}</g>`;
  let m = 0; if (i) m = 1 - clamp((t - a) / .3); if (i < FN.length - 1) m = Math.max(m, 1 - clamp((b - t) / .2));
  $('malap').style.opacity = m.toFixed(3); $('malap').style.zIndex = 0;
  let hd = HEAD[0]; for (const x of HEAD) if (t >= x[0]) hd = x;
  setHTML('header', two(hd[1], hd[2], hd[3])); $('header').style.zIndex = $('tag').style.zIndex = 1;
  $('header').style.transform = `translateX(-50%) scale(${(hd[0] < 0 ? 1 : .8 + .2 * easeOut(clamp((t - hd[0]) / .3))).toFixed(3)}) rotate(${(Math.sin(t * 1.4) * .5).toFixed(2)}deg)`;
  $('header').style.opacity = hd[0] < 0 ? 1 : clamp((t - hd[0]) / .18).toFixed(2);
  let c = null; for (let k = 0; k < CAPS.length; k++) if (t >= CAPS[k].a - .05 && t < Math.min(CAPS[k + 1] ? CAPS[k + 1].a - .05 : 99, CAPS[k].b + .6)) c = CAPS[k];
  if (t > 54.6) { setHTML('caption', '<b>TEKAN BEG KUNING</b> 👇'); $('caption').style.fontSize = '84px'; }
  else setHTML('caption', c ? c.ws.map(w => { const s = (EJA[w[2]] || w[2]).replace(/[.,…]+$/, ''), k = KUAT.test(s.replace('?', '')); return `<span style="opacity:${t >= w[0] - .05 ? 1 : .45}">${k ? `<b>${s}</b>` : s}</span>`; }).join(' ') : '');
  if (c && t <= 54.6) { const n = c.ws.map(w => w[2]).join(' ').length; $('caption').style.fontSize = Math.min(92, 1620 / n) + 'px'; $('caption').style.transform = `scale(${(.9 + .1 * easeOut(clamp((t - c.a + .05) / .2))).toFixed(3)})`; }
  setHTML('disc', NOTA(t));
};
window.TOTAL = 57;
if (!window.__CAPTURE__) { const t0 = performance.now(); const loop = () => { renderAt(((performance.now() - t0) / 1000) % 57); requestAnimationFrame(loop); }; document.fonts.ready.then(loop); }
