// Watak dan alat cerita dari '8-geran-lima-nama'.
const MERAH = '#E8503E', DARAH = '#D62839', BIRU = '#2F6FD0', UNGU = '#7A5BB5', JINGGA = '#E88B3A';
const kotak = (w, h, fill, st = INK, r = 28, sw = 11) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${st}" stroke-width="${sw}"/>`;
/* ---------- watak ---------- */
const along = o => man({ shirt: '#2E8B7A', pants: '#2E8B7A', hat: 'songkok', sampin: true, misai: '#6B5F55', ...o }).svg;
const angah = o => man({ shirt: '#4C8FD6', pants: '#3B4252', ...o }).svg;
const uda = o => woman(o).svg;
const bongsu = o => man({ shirt: '#9A78CF', pants: '#4A4A55', tie: YEL, ...o }).svg;
const aiman = o => man({ shirt: JINGGA, pants: '#4A5A6A', ...o }).svg;
const acik = o => woman({ hijab: '#F3B6C2', hijabD: '#DB93A3', skirt: '#8A5A8C', ...o }).svg;
const abah = o => man({ shirt: '#A9784B', pants: '#8A5F3A', hat: 'songkok', topi: '#FFFDF6', misai: '#F1ECE2', janggut: '#F1ECE2', ...o }).svg;
const pembeli = o => man({ shirt: '#2F3A52', pants: '#2F3A52', tie: RED, cermin: true, ...o }).svg;
const tanda = (x, y, p, txt, col = INK, sz = 40) => G(x, y, p, `<rect x="${-(txt.length * sz * .33 + 22)}" y="${-sz * .72}" width="${txt.length * sz * .66 + 44}" height="${sz * 1.44}" rx="${sz * .5}" fill="${col}" stroke="${INK}" stroke-width="6"/>${T(0, sz * .35, txt, sz, '#fff')}`);
/* ---------- alat ---------- */
const NAMA = ['ALONG', 'ANGAH', 'ACIK', 'UDA', 'BONGSU'];
const tick = `<path d="M-20,2 L-5,18 L22,-16" stroke="${INK}" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20,2 L-5,18 L22,-16" stroke="#2EB872" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
// Geran: baris(i) -> { p: muncul 0..1, col: warna latar, ikon: svg kanan }
function geran(x, y, s, rot, baris) {
  let g = `<rect x="-222" y="-282" width="460" height="580" rx="18" fill="#000" opacity=".16"/>` + kotak(460, 580, '#FFFBEF', INK, 18, 10) + `<rect x="-210" y="-270" width="420" height="540" rx="10" fill="none" stroke="#C9A24B" stroke-width="5"/>`;
  g += `<circle cx="0" cy="-222" r="26" fill="${YEL}" stroke="${INK}" stroke-width="6"/>` + star(0, -222, 18, '#fff') + T(0, -146, 'GERAN TANAH', 52, INK) + `<path d="M-180,-122 H180" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  NAMA.forEach((n, i) => {
    const b = { p: 1, col: '#F3ECD9', ikon: '', ...baris(i) }, Y = -78 + i * 74;
    if (b.p > 0) g += `<g transform="translate(0,${Y}) scale(${f(b.p * 100) / 100})"><rect x="-190" y="-32" width="380" height="64" rx="14" fill="${b.col}" stroke="${INK}" stroke-width="${b.tebal || 4}"/><text x="-170" y="16" font-size="45" font-weight="700" fill="${b.teks || INK}" font-family="${FONT}">${i + 1}. ${n}</text><g transform="translate(150,0)">${b.ikon}</g></g>`;
  });
  return G(x, y, s, g, rot);
}
function bual(x, y, p, lines, tx, ty, col = INK, size = 62, bg = '#fff', rot = 0) {   // buih kata, ekor menuju (tx, ty)
  const w = Math.max(...lines.map(l => l.length)) * size * .64 + 80, h = lines.length * size * 1.12 + 56, dx = tx - x, dy = ty - y, k = dy > 0 ? 1 : -1, bx = clamp(dx * .5, -w / 2 + 70, w / 2 - 70);
  if (Math.abs(dx) > w / 2 && Math.abs(dy) < h / 2) {
    const q = Math.sign(dx), e = q * (w / 2 - 12), v = clamp(dy, -h / 2 + 70, h / 2 - 70);
    return G(x, y, p, `<path d="M${f(e)},${f(v - 32)} L${f(dx)},${f(dy)} L${f(e)},${f(v + 32)} Z" fill="${bg}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>` + kotak(w, h, bg, INK, 40, 10) + `<path d="M${f(q * (w / 2 - 6))},${f(v - 24)} V${f(v + 24)}" stroke="${bg}" stroke-width="16"/>` + lines.map((l, i) => T(0, -h / 2 + 28 + (i + .84) * size * 1.12, l, size, col)).join(''), rot);
  }
  return G(x, y, p, `<path d="M${f(bx - 34)},${k * (h / 2 - 12)} L${f(dx)},${f(dy)} L${f(bx + 34)},${k * (h / 2 - 12)} Z" fill="${bg}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>` + kotak(w, h, bg, INK, 40, 10) + `<path d="M${f(bx - 27)},${k * (h / 2 - 9)} H${f(bx + 27)}" stroke="${bg}" stroke-width="14"/>` + lines.map((l, i) => T(0, -h / 2 + 28 + (i + .84) * size * 1.12, l, size, col)).join(''), rot);
}
const cop = (x, y, t, t0, txt, col = DARAH, size = 100, rot = -9, w = txt.length * size * .66 + 70) => G(x, y, t < t0 ? 0 : 1 + 1.6 * (1 - easeOut(clamp((t - t0) / .16))), kotak(w, size * 1.6, '#fff', col, 24, 16) + T(0, size * .36, txt, size, col), rot) + burst(x, y, t, t0 + .06, YEL, w * .5, 20);
const airmata = (x, y, s, t, t0) => { if (t < t0) return ''; let r = ''; for (const k of [-1, 1]) for (const o of [0, .5]) { const p = ((t - t0) * 1.5 + o + (k > 0 ? .25 : 0)) % 1; r += `<path transform="translate(${f(x + k * (34 + p * 34) * s)},${f(y + (-505 + p * 190) * s)}) scale(${f(s * 1.5 * (1 - p * .4) * 100) / 100})" d="M0,-16 Q16,6 0,14 Q-16,6 0,-16 Z" fill="#6EC3F4" stroke="${INK}" stroke-width="4"/>`; } return r; };
function kampung(lt, malam = false) {        // sawah, pokok kelapa, rumah kayu
  let s = street(lt * .6).replace('#D9CDB8', '#A9D67F').replace(/#C2B59E/g, '#8FC067');
  s += palm(96, 1186, 470, '#8A5A3B', '#4F9A57', Math.sin(lt * 1.6) * 14) + palm(990, 1186, 390, '#8A5A3B', '#4F9A57', Math.sin(lt * 1.6 + 1) * 14);
  return s;
}
function resit(x, y, rot, s = 1) { return G(x, y, s, `<path d="M-62,-84 H62 V72 l-20,14 l-21,-14 l-21,14 l-21,-14 l-21,14 l-20,-14 Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>${T(0, -40, 'CUKAI', 34, DARAH)}<path d="M-38,-14 H38 M-38,10 H38 M-38,34 H12" stroke="#C9C1B4" stroke-width="8" stroke-linecap="round"/>`, rot); }
const pen = (x, y, rot, s = 1) => `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${s})"><path d="M0,0 L-13,-34 V-150 q0,-14 13,-14 q13,0 13,14 V-34 Z" fill="${BIRU}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M0,0 L-13,-34 H13 Z" fill="#F2D3B3" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></g>`;
function bingkai(x, y, p, isi, rot = 0, kelabu = 0) {
  return G(x, y, p, `<g ${kelabu > 0 ? `style="filter:grayscale(${kelabu.toFixed(2)})"` : ''}>${kotak(430, 500, '#A66B3F', INK, 20, 11)}<rect x="-176" y="-211" width="352" height="422" rx="10" fill="#E3F2FA" stroke="${INK}" stroke-width="8"/><clipPath id="bk"><rect x="-172" y="-207" width="344" height="414" rx="8"/></clipPath><g clip-path="url(#bk)">${isi}</g></g>`, rot);
}
function motor(x, y, s) {
  const roda = X => `<circle cx="${X}" cy="-58" r="56" fill="${INK}"/><circle cx="${X}" cy="-58" r="34" fill="#D9DEE6" stroke="#fff" stroke-width="4"/><circle cx="${X}" cy="-58" r="9" fill="${INK}"/>`;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${s})">${roda(-130)}${roda(130)}<path d="M130,-58 L84,-210 H50 M84,-210 L120,-222" stroke="${INK}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-160,-128 Q-130,-168 -70,-160 L20,-150 Q46,-196 78,-190 L104,-104 Q60,-96 40,-70 H-50 Q-70,-124 -160,-128 Z" fill="${MERAH}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M-150,-162 Q-90,-190 2,-160 L-6,-142 H-140 Z" fill="${INK}"/><circle cx="104" cy="-184" r="17" fill="${YEL}" stroke="${INK}" stroke-width="7"/></g>`;
}
const barisan = (t, xs, y, s, opt) => [along, angah, aiman, uda, bongsu].map((fn, i) => fn({ x: xs[i], y: y + hop(t + i * .11, 10, opt.h || 14), s, look: [(540 - xs[i]) / 500, -.6], expr: 'grin', ...(opt.f ? opt.f(i) : {}) })).join('');

