// Enjin: kad atas, kapsyen, kamera (sama dengan video 11)
const $ = id => document.getElementById(id);
const cache = {};
function setHTML(id, html) { if (cache[id] !== html) { $(id).innerHTML = html; cache[id] = html; } }
$('stage').style.background = '#BFE6FF';
setHTML('tag', 'LPPSA vs SJKP' + (devicePixelRatio < 1 ? ' · PREVIEW' : ''));
{ // jalur songket
  let s = `<rect width="1080" height="46" fill="#8E2B3A"/><path d="M0,5 H1080 M0,41 H1080" stroke="#F2C14E" stroke-width="4"/>`;
  for (let x = 20; x < 1080; x += 40) s += `<path d="M${x},10 l13,13 l-13,13 l-13,-13 Z" fill="#F2C14E"/><path d="M${x},18 l5,5 l-5,5 l-5,-5 Z" fill="#8E2B3A"/><circle cx="${x + 20}" cy="23" r="3.5" fill="#F2C14E"/>`;
  setHTML('songket', s);
}

window.renderAt = function (T0) {
  const gt = clamp(T0, 0, TOTAL - 1e-4); MASA = gt; MULUT = BUKA[Math.min(BUKA.length - 1, Math.round(gt * 30))] || 0;
  let i = 0; while (i < FN.length - 1 && gt >= STARTS[i + 1]) i++;
  const t = gt - STARTS[i], w = k => k < 0 ? 0 : FIT[i].words[k][0];
  const hit = HITS[i].reduce((m, k) => Math.max(m, punch(t, w(k) + .05, 1, 7)), 0), cut = i ? 1 - easeOut(clamp(t / .28)) : 0;
  const z = 1.045 + .05 * (t / DUR[i]) + .075 * hit + .16 * cut, dx = Math.sin(t * 75) * 13 * hit, dy = Math.cos(t * 63) * 11 * hit;
  $('stage').innerHTML = `<g transform="translate(${f(540 + dx)},${f(1000 + dy)}) scale(${z.toFixed(4)}) rotate(${f(cut * (i % 2 ? 5 : -5))}) translate(-540,-1000)">${FN[i](t, w)}</g>` + speed(t, Math.max(hit * .8, cut));
  let hd = HEAD[i][0], h0 = i ? .02 : -1;
  for (const x of HEAD[i]) if (x[0] >= 0 && t >= w(x[0]) - .02) { hd = x; h0 = w(x[0]) - .02; }
  setHTML('header', hd[1](t, w));
  $('header').style.transform = `translateX(-50%) scale(${(pop(t, h0, .28) * (1 + .06 * hit)).toFixed(3)}) rotate(${(Math.sin(t * 5) * .8).toFixed(2)}deg)`;
  let cap = '', c0 = 0;
  for (const [k, txt] of CAPS[i]) if (k === 0 || t >= w(k) - .04) { cap = txt; c0 = w(k) - .04; }
  setHTML('caption', cap);
  $('caption').style.transform = `scale(${(cap ? .7 + .3 * backOut(clamp((t - c0) / .16)) : 1).toFixed(3)}) rotate(${(Math.sin(c0 * 9) * 1.6).toFixed(2)}deg)`;
  setHTML('disc', DISC[i]);
};
window.TOTAL = TOTAL;
if (!window.__CAPTURE__) {
  const t0 = performance.now();
  const loop = () => { renderAt(((performance.now() - t0) / 1000) % TOTAL); requestAnimationFrame(loop); };
  document.fonts.ready.then(loop);
}
