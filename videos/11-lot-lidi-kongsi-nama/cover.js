// Cover TikTok 1080x1920. Guna: node cover.js [keluar.png]
// Grid profil memotong ke 3:4 (y 240..1680), jadi semua teks dan logo berada dalam kawasan itu.
const { chromium } = require('playwright');
const path = require('path');

function lukis() {
  const garis = (z, w = 30) => `stroke="${INK}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const sinar = (x, a, b) => { let s = `<rect x="-200" width="1480" height="1920" fill="${a}"/><g transform="translate(${x},1120)">`; for (let i = 0; i < 18; i++) { const p = i * Math.PI / 9; s += `<path d="M0,0 L${f(Math.cos(p) * 2000)},${f(Math.sin(p) * 2000)} L${f(Math.cos(p + .17) * 2000)},${f(Math.sin(p + .17) * 2000)} Z" fill="${b}"/>`; } return s + '</g>'; };
  let s = `<defs><clipPath id="kiri"><path d="M0,0 H600 L480,1920 H0 Z"/></clipPath><clipPath id="kanan"><path d="M600,0 H1080 V1920 H480 Z"/></clipPath></defs>`;
  s += `<g clip-path="url(#kiri)">${sinar(270, '#FF9C8A', '#FF8470')}<rect y="1560" width="1080" height="360" fill="#C9473A"/><path d="M0,1560 H1080" stroke="${INK}" stroke-width="9"/></g>`;
  s += `<g clip-path="url(#kanan)">${sinar(810, '#8FDDB0', '#74CF9B')}<rect y="1560" width="1080" height="360" fill="#1F9D5C"/><path d="M0,1560 H1080" stroke="${INK}" stroke-width="9"/></g>`;
  s += `<path d="M600,0 L480,1920" stroke="${INK}" stroke-width="30"/><path d="M600,0 L480,1920" stroke="#fff" stroke-width="14"/>`;
  s += T(540, 600, 'ADA NAMA KAU', 130, '#fff', garis()) + T(540, 748, 'DALAM GERAN?', 130, YEL, garis());
  s += geranB(262, 985, 1.02, -4, [{ n: 'ORANG LAIN', z: 54, col: '#FFD0C8', teks: DARAH }]);
  s += geranB(818, 985, 1.02, 4, [{ n: 'NAMA KAU', z: 60, col: '#C4EED4', teks: GREEN }]);
  s += zul({ x: 262, y: 1700, s: .92, expr: 'sad', look: [.3, -.7], front: [36, -96, 1], back: [-36, -96, -1] });
  s += mira({ x: 818, y: 1700, s: .92, flip: true, expr: 'grin', front: [150, -30, -1], back: [-150, -30, 1] });
  s += silang(445, 1130, 1, .55) + G(968, 1130, 2.7, tick);
  s += G(540, 1290, 1, `<circle r="92" fill="${YEL}" stroke="${INK}" stroke-width="14"/>${T(0, 34, 'VS', 98, INK)}`, -8);
  const label = (x, t, c, z, r) => G(x, 1545, 1, kotak(490, 150, '#fff', c, 26, 16) + T(0, z * .36, t, z, c), r);
  s += label(268, 'LOT LIDI', DARAH, 100, -3) + label(812, 'KONGSI NAMA', GREEN, 68, 3);
  const fr = document.getElementById('frame');
  fr.innerHTML = `<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0">${s}</svg><div id="tag" style="left:44px;top:292px;font-size:44px;padding:12px 32px;border-radius:44px">KISAH TANAH</div><img id="logo" src="logo.png" style="width:200px;height:200px;right:40px;top:256px">`;
  return document.getElementById('logo').decode();
}

(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => { console.error('RALAT:', e.message); process.exitCode = 1; });
  await p.addInitScript(() => { window.__CAPTURE__ = true; });
  await p.goto('file://' + path.join(__dirname, 'index.html'));
  await p.evaluate(() => document.fonts.load('700 40px Fredoka'));
  await p.evaluate(lukis);
  await p.screenshot({ path: process.argv[2] || path.join(__dirname, 'out', 'COVER-lot-lidi-kongsi-nama.png') });
  await b.close();
})();
