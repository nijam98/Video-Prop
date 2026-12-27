// Alat bersama untuk cover TikTok (1080x1920). Isi penting duduk dalam y 240..1680 (potongan 3:4 di grid profil).
const ukur = (() => { const c = document.createElement('canvas').getContext('2d'); return (t, s) => { c.font = `700 ${s}px Fredoka`; return c.measureText(t).width; }; })();
const muat = (t, s, w) => Math.min(s, s * w / ukur(t, s));                     // kecilkan huruf supaya muat dalam lebar w
const tebal = (x, y, txt, sz, col, rot = -3) => `<g transform="translate(${x},${y}) rotate(${rot})">` +
  [32, 24, 16, 8].map(d => T(0, d, txt, sz, INK, `stroke="${INK}" stroke-width="${f(sz * .1 + 26)}" stroke-linejoin="round"`)).join('') +
  T(0, 0, txt, sz, col, `stroke="${INK}" stroke-width="${f(sz * .1 + 17)}" paint-order="stroke" stroke-linejoin="round"`) + `</g>`;
const sinar = (cx, cy, a, b) => { let s = `<rect width="1080" height="1920" fill="${a}"/>`; for (let i = 0; i < 20; i++) { const p = i * Math.PI / 10 + .05, q = p + .157; s += `<path d="M${cx},${cy} L${f(cx + Math.cos(p) * 2000)},${f(cy + Math.sin(p) * 2000)} L${f(cx + Math.cos(q) * 2000)},${f(cy + Math.sin(q) * 2000)} Z" fill="${b}"/>`; } return s; };
const tanah = (y, col) => `<rect x="-10" y="${y}" width="1100" height="${1940 - y}" fill="${col}" stroke="${INK}" stroke-width="8"/>`;
const pil = (x, txt, w, col = DARAH) => G(x, 332, 1, kotak(w, 114, '#fff', INK, 32, 12) + T(0, 23, txt, muat(txt, 66, w - 70), col), -3);
const jalur = (txt, w = 940) => G(540, 1596, 1, kotak(w, 130, YEL, INK, 34, 13) + T(0, 27, txt, muat(txt, 82, w - 90), INK), -1.5);
const plat = (x, y, txt, col, w, rot = 0) => G(x, y, 1, kotak(w, 84, col, INK, 24, 10) + T(0, 17, txt, muat(txt, 50, w - 46), '#fff'), rot);
const logo = `<image href="logo.png" x="856" y="258" width="182" height="182"/>`;
const nota = txt => T(540, 1752, txt, 32, '#fff', 'opacity=".75"');
