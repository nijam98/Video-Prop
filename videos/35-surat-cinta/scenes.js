// Surat Cinta dari Tuhan. Watak Abang (baju oren) dan format siri, tetapi rentak perlahan dan suasana malam.
// Semua masa ialah saat dalam video (ikut KATA dalam timing.js). POTONG = sempadan babak.
const POTONG = [0, 5.45, 12.26, 20.33, 27.63, 32.72, 34.42, 43.29, 48.71, 57];
const EMAS = '#FFD36B', LANTAI = 1180, KAKI = 1366;
const abg = o => man({ shirt: JINGGA, pants: '#4A5A6A', ...o }).svg;
const abgS = o => abg({ hat: 'songkok', ...o });
const io = (t, a, b) => { const p = seg(t, a, b); return p * p * (3 - 2 * p); };
const ant = (A, B, p) => A.map((v, i) => i === 2 ? (p > .5 ? B[2] : v) : lerp(v, B[i], p));   // antara dua sasaran tangan
const pudar = (a, s) => a <= .01 ? '' : `<g opacity="${Math.round(clamp(a) * 100) / 100}">${s}</g>`;

/* ---------- muka sayu: tambahan kepada face() dalam rig.js ---------- */
const mukaAsal = face;
face = function (cy, expr, look) {
  if (!['nangis', 'sebak', 'sayu'].includes(expr)) return mukaAsal(cy, expr, look);
  const ey = cy - 8, my = cy + 40, [lx, ly] = look, st = `stroke="${INK}" fill="none" stroke-linecap="round"`; let s = '';
  for (const x of [-31, 31]) {
    const k = Math.sign(x);
    if (expr === 'nangis') s += `<path d="M${x - 17},${ey - 3} Q${x},${ey + 16} ${x + 17},${ey - 3}" ${st} stroke-width="7"/>`;
    else if (expr === 'sebak') s += `<path d="M${x - 16},${ey + 5} Q${x},${ey - 15} ${x + 16},${ey + 5}" ${st} stroke-width="7"/>`;
    else s += `<circle cx="${x}" cy="${ey}" r="20" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${f(x + lx * 7)}" cy="${f(ey + ly * 7)}" r="11" fill="${INK}"/><circle cx="${f(x + lx * 7 + 4)}" cy="${f(ey + ly * 7 - 4)}" r="4" fill="#fff"/><path d="M${x - 13},${ey + 14} Q${x},${ey + 21} ${x + 13},${ey + 14}" stroke="#8FD3F7" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M${x + k * 18},${ey - 27} L${x - k * 13},${ey - 40}" ${st} stroke-width="6"/>`;
  }
  s += [-54, 54].map(x => `<ellipse cx="${x}" cy="${cy + 22}" rx="17" ry="10" fill="#F7A9B8"/>`).join('');
  return s + (expr === 'sebak' ? `<path d="M-21,${my - 6} Q0,${my + 15} 21,${my - 6}" ${st} stroke-width="6"/>` : expr === 'nangis' ? `<path d="M-19,${my + 9} Q-9,${my - 7} 0,${my + 1} Q9,${my - 7} 19,${my + 9}" ${st} stroke-width="6"/>` : `<path d="M-15,${my + 5} Q0,${my - 5} 15,${my + 5}" ${st} stroke-width="6"/>`);
};
// Air mata di pipi; (x, y, s) sama dengan watak, dy = anjakan duduk
const mata = (x, y, s, a, dy = 0) => { if (a <= 0) return ''; let r = ''; for (const k of [-1, 1]) for (const o of [0, .5]) { const p = (MASA * .55 + o + (k > 0 ? .27 : 0)) % 1; r += `<path transform="translate(${f(x + k * (35 + p * 8) * s)},${f(y + (-512 + dy + p * 92) * s)}) scale(${f(s * 13 * (.6 + .4 * Math.sin(p * Math.PI))) / 10})" opacity="${f(Math.sin(p * Math.PI) * 10) / 10}" d="M0,-16 Q15,6 0,13 Q-15,6 0,-16 Z" fill="#6EC3F4" stroke="${INK}" stroke-width="4"/>`; } return pudar(a, r); };

/* ---------- gaya duduk dan berjalan ---------- */
const kakiP = (d, col) => `<path d="${d}" stroke="${INK}" stroke-width="46" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${col}" stroke-width="33" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const tapakK = (x, y) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="27" ry="16" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
const letak = (x, y, s, g) => `<g transform="translate(${f(x)},${f(y)}) scale(${s})">${g}</g>`;
const lengan = (sx, sy, tx, ty, b, col) => { const A = ik(sx, sy, tx, ty, b), d = `M${f(sx)},${f(sy)} L${f(A.ex)},${f(A.ey)} L${f(A.hx)},${f(A.hy)}`; return `<path d="${d}" stroke="${INK}" stroke-width="33" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${d}" stroke="${col}" stroke-width="21" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` + handSvg(A.hx, A.hy); };
function sila(o) {                           // duduk bersila
  const { x, y, s } = o, c = o.pants || '#4A5A6A';
  return letak(x, y, s, `<ellipse cx="0" cy="0" rx="190" ry="20" fill="#000" opacity=".18"/>` + (o.fn || abgS)({ ...o, x: 0, y: 146, s: 1, legs: false }) + kakiP('M52,-44 L150,-40 L-14,-14', c) + tapakK(-34, -12) + kakiP('M-52,-44 L-150,-40 L20,-20', c) + tapakK(42, -16));
}
function peluk(o) {                          // peluk lutut
  const { x, y, s } = o, c = '#4A5A6A', L = [52, 163 - 359], q = Math.abs(Math.sin(MASA * 5.2)) * 6;
  return letak(x, y, s, `<ellipse cx="0" cy="0" rx="150" ry="18" fill="#000" opacity=".25"/>` + abg({ ...o, x: 0, y: 163 - q, s: 1, legs: false, front: [-74, 112, -1], back: [70, 124, 1] }) +
    kakiP('M-46,-36 L-74,-172 L-52,-20', c) + kakiP('M46,-36 L74,-172 L52,-20', c) + tapakK(-50, -10) + tapakK(50, -10) + lengan(-L[0], L[1] - q, 18, -72, 1, JINGGA) + lengan(L[0], L[1] - q, -22, -84, -1, JINGGA));
}
const jalan = (fn, o, q, a = 38, col = '#4A5A6A') => letak(o.x, o.y, o.s, `<ellipse cx="0" cy="4" rx="105" ry="16" fill="#000" opacity=".2"/>` + [-1, 1].map(k => { const fx = k * 28 + Math.sin(q) * k * a, ly = -Math.max(0, Math.cos(q) * k) * 20; return `<path d="M${k * 26},-210 L${f(fx)},${f(-16 + ly)}" stroke="${INK}" stroke-width="44"/><path d="M${k * 26},-216 L${f(fx)},${f(-18 + ly)}" stroke="${col}" stroke-width="32"/><ellipse cx="${f(fx + 10)}" cy="${f(-8 + ly)}" rx="36" ry="15" fill="${INK}"/>`; }).join('') + fn({ ...o, x: 0, y: -Math.abs(Math.cos(q)) * 6, s: 1, legs: false }));

/* ---------- cahaya, langit dan bilik ---------- */
const DEFS = `<defs><radialGradient id="cah"><stop offset="0" stop-color="#FFD36B" stop-opacity=".85"/><stop offset=".35" stop-color="#FFC04D" stop-opacity=".34"/><stop offset="1" stop-color="#FFB03A" stop-opacity="0"/></radialGradient>
<linearGradient id="mlm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D1534"/><stop offset="1" stop-color="#3A4A92"/></linearGradient><linearGradient id="snj" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B2558"/><stop offset=".6" stop-color="#A3557A"/><stop offset="1" stop-color="#F2A15F"/></linearGradient>
<linearGradient id="fjr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22306E"/><stop offset=".65" stop-color="#8A6AA8"/><stop offset="1" stop-color="#FFC58A"/></linearGradient><linearGradient id="sul" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".5"/><stop offset="1" stop-color="#FFD36B" stop-opacity=".06"/></linearGradient></defs>`;
const cahaya = (x, y, r, a = 1) => a <= 0 ? '' : `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="url(#cah)" opacity="${Math.round(clamp(a) * 100) / 100}"/>`;
const bg = id => `<rect x="-300" y="-300" width="1680" height="2000" fill="url(#${id})"/>`;
const bintang = (a = 1, n = 60) => { let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${f(rnd(i) * 1240 - 80)}" cy="${f(rnd(i + 70) * 1000 - 60)}" r="${f(2 + rnd(i + 9) * 3.4)}" fill="#FFF6DC" opacity="${f(a * (.35 + .6 * Math.abs(Math.sin(MASA * (.5 + rnd(i)) + i))) * 10) / 10}"/>`; return s; };
const bulan = (x, y, s = 1) => cahaya(x, y, 260 * s, .5) + `<g transform="translate(${x},${y}) scale(${s})"><path d="M30,-88 a92,92 0 1 0 58,118 a76,76 0 1 1 -58,-118 Z" fill="#FFF1C2" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>`;
const tanah = (c = '#2F4A63') => `<rect x="-300" y="${LANTAI}" width="1680" height="600" fill="${c}"/><path d="M-300,${LANTAI} H1380" stroke="${INK}" stroke-width="7"/>`;
const bukit = c => `<path d="M-300,1190 V1050 Q-60,930 180,1030 T640,1010 T1080,1000 T1400,1040 V1190 Z" fill="${c}" stroke="${INK}" stroke-width="7"/>`;
function bilik() {
  let s = `<rect x="-300" y="-300" width="1680" height="1500" fill="#34407A"/>`;
  for (let y = 60; y < 1180; y += 96) s += `<path d="M-300,${y} H1380" stroke="#2C376C" stroke-width="5"/>`;
  s += `<rect x="-300" y="1150" width="1680" height="34" fill="#4A578F" stroke="${INK}" stroke-width="6"/><rect x="-300" y="1184" width="1680" height="600" fill="#6B4F5E"/>`;
  for (let i = -3; i < 14; i++) s += `<path d="M${i * 130},1184 l-90,420" stroke="#5B4250" stroke-width="5"/>`;
  return s;
}
function tingkap(x, y, hujan) {
  let s = `<rect x="${x - 160}" y="${y - 200}" width="320" height="400" rx="14" fill="#101A40" stroke="${INK}" stroke-width="10"/><clipPath id="tkp"><rect x="${x - 154}" y="${y - 194}" width="308" height="388" rx="10"/></clipPath><g clip-path="url(#tkp)">${bulan(x + 66, y - 92, .52)}`;
  if (hujan) for (let i = 0; i < 40; i++) { const k = (MASA * (1.2 + rnd(i) * .5) + rnd(i + 40)) % 1, X = x - 170 + rnd(i + 9) * 370 - k * 40, Y = y - 230 + k * 460; s += `<path d="M${f(X)},${f(Y)} l-7,34" stroke="#8FC4F2" stroke-width="5" stroke-linecap="round" opacity=".7"/>`; }
  return s + `</g><path d="M${x},${y - 196} V${y + 196} M${x - 156},${y} H${x + 156}" stroke="${INK}" stroke-width="22"/><path d="M${x},${y - 192} V${y + 192} M${x - 152},${y} H${x + 152}" stroke="#E9DEC6" stroke-width="10"/><rect x="${x - 160}" y="${y - 200}" width="320" height="400" rx="14" fill="none" stroke="${INK}" stroke-width="24"/><rect x="${x - 160}" y="${y - 200}" width="320" height="400" rx="14" fill="none" stroke="#E9DEC6" stroke-width="11"/><rect x="${x - 192}" y="${y + 200}" width="384" height="30" rx="8" fill="#E9DEC6" stroke="${INK}" stroke-width="7"/>`;
}
const rak = (x, y, w = 300) => `<path d="M${x - w / 2 + 44},${y + 10} v52 M${x + w / 2 - 44},${y + 10} v52" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M${x - w / 2 + 44},${y + 10} v50 M${x + w / 2 - 44},${y + 10} v50" stroke="#8A5A3B" stroke-width="13" stroke-linecap="round"/><rect x="${x - w / 2}" y="${y - 13}" width="${w}" height="30" rx="9" fill="#B57B4B" stroke="${INK}" stroke-width="8"/>`;
const debu = (n, x, y, w, h, a = 1, c = EMAS) => { let s = ''; for (let i = 0; i < n; i++) { const k = (MASA * (.1 + rnd(i) * .1) + rnd(i + 60)) % 1; s += `<circle cx="${f(x + (rnd(i + 8) - .5) * w + Math.sin(MASA + i) * 18)}" cy="${f(y - k * h)}" r="${f(3 + rnd(i + 4) * 5)}" fill="${c}" opacity="${f(a * Math.sin(k * Math.PI) * 10) / 10}"/>`; } return s; };
const hati = (x, y, s, a = 1, c = '#F0637A') => a <= .02 || s <= 0 ? '' : `<path transform="translate(${f(x)},${f(y)}) scale(${f(s * 100) / 100})" opacity="${f(a * 10) / 10}" d="M0,40 C-70,-6 -40,-56 0,-22 C40,-56 70,-6 0,40 Z" fill="${c}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
const hatiNaik = (t, t0, n, x, y, w, h, c) => { let s = ''; for (let i = 0; i < n; i++) { const k = ((t - t0) / 3 + rnd(i) * 1) % 1; if (t > t0 + rnd(i) * .8) s += hati(x + (rnd(i + 5) - .5) * w + Math.sin(k * 5 + i) * 24, y - k * h, .45 + rnd(i + 2) * .5, Math.sin(k * Math.PI), c); } return s; };

/* ---------- surat, al-Quran, buku ---------- */
const surat = (x, y, s, rot = 0, gl = 1, pudarW = 0) => cahaya(x, y, 290 * s, gl * (.85 + .15 * Math.sin(MASA * 2.6))) + G(x, y, s, kotak(210, 140, pudarW > .5 ? '#A79E8C' : '#FFF3D0', INK, 14, 9) + `<path d="M-98,60 L-22,2 M98,60 L22,2" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M-100,-62 L0,26 L100,-62" stroke="${INK}" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/>` + hati(0, 14, .72, 1, pudarW > .5 ? '#8E4B4B' : '#E8503E'), rot);
const quran = (x, y, s) => G(x, y, s, kotak(170, 224, '#1E8A6A', INK, 14, 10) + `<rect x="-66" y="-93" width="132" height="186" rx="8" fill="none" stroke="${EMAS}" stroke-width="6"/>` + [0, 45].map(r => `<rect x="-30" y="-30" width="60" height="60" transform="rotate(${r})" fill="${EMAS}"/>`).join('') + `<circle r="15" fill="#1E8A6A"/>`);
const rehal = (x, y, s) => G(x, y, s, `<path d="M-104,0 L78,-128 M104,0 L-78,-128" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M-104,0 L78,-128 M104,0 L-78,-128" stroke="#C08A4E" stroke-width="19" stroke-linecap="round"/>` + ['', 'scale(-1,1)'].map(k => `<g transform="${k}"><path d="M0,-124 Q-58,-160 -160,-154 V-236 Q-58,-240 0,-204 Z" fill="#FFF9E8" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>${[0, 1, 2].map(i => `<path d="M-138,${-216 + i * 19} Q-66,${-218 + i * 20} -20,${-188 + i * 19}" stroke="#C9B98E" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}</g>`).join(''));
function kulit() {                           // kulit depan, dilukis semula daripada buku dalam video rujukan
  const M = (x, y, t, z, c = EMAS, a = 'start') => `<text x="${x}" y="${y}" font-size="${z}" fill="${c}" font-family="Marcellus" text-anchor="${a}">${t}</text>`;
  let g = kotak(330, 440, '#1F4A8C', INK, 14, 11) + `<rect x="-158" y="-213" width="22" height="426" fill="#173A72"/>` + M(-118, -98, 'Surat', 88) + M(-118, -20, 'Cinta', 88) + M(-116, 36, 'dari', 32) + M(-50, 36, 'Tuhan', 58);
  g += `<text x="10" y="70" font-size="16" font-weight="600" fill="#fff" text-anchor="middle" font-family="Fredoka">Sinopsis Tadabbur 30 Juz Al-Quran</text><path d="M-32,-196 q-20,16 0,34 M52,-196 q20,16 0,34" stroke="${EMAS}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-132,150 L-84,116 L-58,130 L-8,88 L26,122 L58,104 L100,140 L154,126" stroke="#fff" stroke-width="4" fill="none" stroke-linejoin="round"/>`;
  for (let i = 0; i < 5; i++) g += `<path d="M-132,${148 + i * 8} q36,${-16 + i * 2} 72,0 t72,0 t72,0 t68,-4" stroke="${i % 2 ? '#9CC0EE' : '#fff'}" stroke-width="2.4" fill="none"/>`;
  return g + `<rect x="-80" y="182" width="180" height="24" fill="#1F4A8C"/>` + `<text x="10" y="201" font-size="20" font-weight="600" letter-spacing="2" fill="${EMAS}" text-anchor="middle" font-family="Fredoka">ADNIN ROSLAN</text>`;
}
const buku = (x, y, p, rot = 0) => G(x, y, p, `<rect x="-148" y="-206" width="328" height="438" rx="12" fill="#FFF9E8" stroke="${INK}" stroke-width="11"/><path d="M172,-190 V220 M162,-190 V222" stroke="#C9BFA6" stroke-width="3"/>` + kulit(), rot);
const bukuBuka = (x, y, p) => G(x, y, p, `<path d="M-330,-196 Q0,-226 330,-196 V-184 H-330 Z" fill="#FFF9E8" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>` + `<g transform="translate(-166,20) skewY(3)">${kotak(330, 430, '#1F4A8C', INK, 14, 11)}<rect x="-140" y="-190" width="280" height="380" rx="8" fill="none" stroke="#3C6BB4" stroke-width="5"/></g><g transform="translate(166,20) skewY(-3)">${kulit()}</g>`);
const nisan = (x, y, s) => G(x, y, s, `<path d="M-46,0 L-54,-96 Q-82,-124 -50,-160 Q-20,-172 0,-214 Q20,-172 50,-160 Q82,-124 54,-96 L46,0 Z" fill="#E9E6DE" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><path d="M-22,-112 H22 M-26,-84 H26 M-20,-56 H20" stroke="#B9B4A8" stroke-width="7" stroke-linecap="round"/>`);
function pokok(x, y, s, gugur) {
  let g = `<path d="M-8,0 Q-16,-150 0,-300 M-6,-190 L-84,-300 M0,-210 L78,-316" stroke="${INK}" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M-8,0 Q-16,-150 0,-300 M-6,-190 L-84,-300 M0,-210 L78,-316" stroke="#8A5A3B" stroke-width="24" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < 26; i++) { if (rnd(i + 2) < gugur) continue; const a = rnd(i) * 6.28, r = 40 + rnd(i + 50) * 100; g += `<ellipse cx="${f(Math.cos(a) * r)}" cy="${f(-340 + Math.sin(a) * r * .75)}" rx="30" ry="19" transform="rotate(${f(a * 57)} ${f(Math.cos(a) * r)} ${f(-340 + Math.sin(a) * r * .75)})" fill="${rnd(i + 5) > .5 ? '#F0A04B' : '#D9743C'}" stroke="${INK}" stroke-width="6"/>`; }
  return G(x, y, s, g);
}
const daun = (n, c, y0, y1) => { let s = ''; for (let i = 0; i < n; i++) { const k = (MASA * (.13 + rnd(i) * .08) + rnd(i + 20)) % 1; s += `<ellipse transform="translate(${f(rnd(i + 31) * 1080 + Math.sin(MASA * 1.3 + i) * 40)},${f(lerp(y0, y1, k))}) rotate(${f(MASA * 60 + i * 50)})" rx="19" ry="10" fill="${c}" stroke="${INK}" stroke-width="5" opacity="${f(Math.min(1, Math.sin(k * Math.PI) * 2) * 10) / 10}"/>`; } return s; };
const sejadah = (x, y, s, col = '#8E2B3A') => `<g transform="translate(${f(x)},${f(y)}) scale(${s})"><path d="M-150,-62 H150 L190,46 H-190 Z" fill="${col}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><path d="M-122,-44 H122 L150,28 H-150 Z" fill="none" stroke="#F2C14E" stroke-width="7" stroke-linejoin="round"/></g>`;
const sarang = (x, y, s, a) => { let d = ''; for (let i = 0; i < 6; i++) { const q = Math.PI / 2 + i * Math.PI / 10; d += `M0,0 L${f(Math.cos(q) * 150)},${f(Math.sin(q) * 150)} `; } for (const r of [50, 90, 130]) for (let i = 0; i < 5; i++) { const q = Math.PI / 2 + i * Math.PI / 10, b = q + Math.PI / 10, m = (q + b) / 2; d += `M${f(Math.cos(q) * r)},${f(Math.sin(q) * r)} Q${f(Math.cos(m) * r * .82)},${f(Math.sin(m) * r * .82)} ${f(Math.cos(b) * r)},${f(Math.sin(b) * r)} `; } return `<g transform="translate(${x},${y}) scale(${s})"><path d="${d}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity="${f(a * .8 * 100) / 100}"/></g>`; };
const begK = (x, y, p) => p <= 0 ? '' : `<g transform="translate(${f(x)},${f(y)}) scale(${f(p * 1000) / 1000})"><path d="M-88,-300 V-350 a88,88 0 0 1 176,0 V-300" fill="none" stroke="${INK}" stroke-width="46" stroke-linecap="round"/><path d="M-88,-300 V-350 a88,88 0 0 1 176,0 V-300" fill="none" stroke="#E8A317" stroke-width="22" stroke-linecap="round"/><path d="M-178,-300 H178 L206,-34 Q208,0 172,0 H-172 Q-208,0 -206,-34 Z" fill="${YEL}" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/><path d="M-92,-196 Q-88,-100 0,-100 Q88,-100 92,-196" fill="none" stroke="#fff" stroke-width="28" stroke-linecap="round"/></g>`;
const anakP = (x, y, p, col = DARAH) => G(x, y, p, `<path d="M-34,-120 H34 V10 H86 L0,116 L-86,10 H-34 Z" fill="${col}" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/>`, 38);
const label2 = (x, y, p, txt, col, sz = 74, rot = -2) => G(x, y, p, kotak(txt.length * sz * .64 + 90, sz * 1.7, col, INK, 28, 12) + T(0, sz * .36, txt, sz, col === YEL ? INK : '#fff'), rot);

/* ---------- babak ---------- */
const BAWAH = [-26, 186, 1], BAWAH2 = [26, 186, -1], PEGANG = [[-34, 104, -1], [34, 104, 1]];
function b1(t) {                             // surat turun dari langit
  let s = bg('mlm') + bintang() + bulan(880, 470, .9) + bukit('#26346E') + tanah();
  const p = io(t, 0, 3.15), g = io(t, 1.7, 3.15), ex = lp(790, 470, g) + Math.sin(t * 2.1) * 50 * (1 - g), ey = lp(560, 1052, io(t, 0, 2.75)), h = io(t, 1.8, 3.05);
  s += `<path d="M${f(ex - 40)},-300 H${f(ex + 40)} L${f(ex + 250)},${KAKI} H${f(ex - 250)} Z" fill="url(#sul)" opacity="${f((.55 + .1 * Math.sin(t * 2)) * 100) / 100}"/>` + debu(26, ex, ey + 80, 420, 520);
  s += abg({ x: 470, y: KAKI, s: 1, expr: t < 3.2 ? 'surprised' : 'sayu', look: [lp(.8, 0, h), lp(-.9, .8, h)], tilt: lp(5, 0, h), back: ant(BAWAH, [16, 72, 1], h), front: ant(BAWAH2, [-16, 72, -1], h) });
  return s + surat(ex, ey, lp(.9, 1, p), Math.sin(t * 2.1 + 1) * 16 * (1 - p)) + (h > .98 ? handSvg(385, 1062) + handSvg(555, 1062) : '');
}
function b2(t) {                             // cium, peluk, simpan atas rak, dilupakan
  const c = io(t, 5.6, 6.05) * (1 - io(t, 6.75, 7.15)), pk = io(t, 6.75, 7.15), jl = io(t, 7.5, 8.2), up = io(t, 8.1, 8.6), ltk = t > 8.8, blk = io(t, 9.05, 9.8), z = io(t, 9.2, 11.7);
  const x = lp(330, 520, jl) - blk * 190, S = .98, d = io(t, 9.6, 11.1);
  let s = bilik() + tingkap(250, 580, false) + rak(790, 826);
  const ex = lp(x, 790, up), ey = lp(lp(lp(1052, 902, c), 1000, pk), 742, up);
  const muka = ltk ? 'sayu' : t > 5.8 ? 'happy' : 'sayu';
  const tg = [ant(ant([16, 72, 1], [34, -70, 1], c), [40, 30, 1], pk), ant(ant([-16, 72, -1], [-34, -70, -1], c), [-40, 30, -1], pk)];
  const o = { x, y: KAKI, s: S, expr: muka, look: ltk ? [lp(.8, -.2, blk), lp(-.4, .7, blk)] : [.2, .3], tilt: c * 5 + pk * -5, back: ltk ? ant([-26, 160, 1], BAWAH, blk) : ant(tg[0], [120, -60, 1], up), front: ltk ? ant([150, -110, -1], BAWAH2, blk) : ant(tg[1], [160, -120, -1], up) };
  s += (jl > 0 && jl < 1) || (blk > 0 && blk < 1) ? jalan(abg, o, t * 10, 30) : abg(o);
  if (ltk) s += surat(790, 742, .92, 0, .8 * (1 - d * .9), d) + sarang(935, 640, 1.05, d) + debu(16, 800, 830, 340, 260, d * .8, '#D9DEF2');
  else s += surat(ex, ey, .92, Math.sin(t * 2) * 3, .7) + (up < .5 ? handSvg(ex - 84, ey + 16) + handSvg(ex + 84, ey + 16) : '');
  for (let i = 0; i < 4; i++) { const k = (t - 5.95 - i * .32) / 1.4; if (k > 0 && k < 1) s += hati(x + 120 + i * 30, 790 - k * 190, .7, Math.sin(k * Math.PI)); }
  return `<g transform="translate(${f(lp(540, 520, z))},${f(lp(900, 900, z))}) scale(${f(lp(1, 1.24, z) * 1000) / 1000}) translate(${f(-lp(540, 620, z))},${f(-lp(900, 880, z))})">${s}</g>`;
}
function b3(t) {                             // setiap tahun khatam, tapi tak faham
  const g = io(t, 16.4, 17.3), n = io(t, 18.1, 18.8), ay = Math.sin(t * 2.3) * 4 * (1 - g);
  let s = bilik() + tingkap(860, 640, false) + cahaya(540, 1170, 520, lp(.75, .4, g)) + sejadah(540, 1330, 1.9);
  s += sila({ x: 540, y: 1300, s: 1, expr: g < .5 ? 'happy' : n > .5 ? 'nangis' : 'sayu', look: [0, .9], tilt: ay + g * 6, back: ant([-46, 120, 1], [-46, 130, 1], g), front: ant([46, 120, -1], [-6, -52, -1], g * (1 - n) + n * .0) }) + (n > 0 ? mata(540, 1300, 1, n, 146) : '');
  s += rehal(540, 1392, 1.12);
  for (let i = 0; i < 5; i++) { const k = (t - 16.7 - i * .5) / 2.6; if (k > 0 && k < 1) s += pudar(Math.sin(k * Math.PI), G(250 + (i % 2) * 560 + Math.sin(k * 5 + i) * 26, 1110 - k * 330, 1, T(0, 0, '?', 150, i % 2 ? EMAS : '#fff', `stroke="${INK}" stroke-width="20" paint-order="stroke" stroke-linejoin="round"`), Math.sin(t * 3 + i) * 10)); }
  let kira = 0; for (let i = 0; i < 10; i++) if (t > 14.6 + i * .16) kira++;
  if (t > 14.3) s += G(270, 500, pop(t, 14.3, .35), kotak(400, 250, '#fff', INK, 32, 12) + T(0, -52, 'KHATAM', 66, GREEN) + T(0, 78, `${kira}x`, 128, INK), -4);
  return s;
}
function b4(t) {                             // menangis sorang-sorang; pujukan ada di belakang
  const w = io(t, 22.5, 25);
  let s = bilik() + `<rect x="-300" y="-300" width="1680" height="2000" fill="#0A1030" opacity=".5"/>` + tingkap(280, 640, true) + rak(820, 836);
  s += cahaya(820, 716, 420, .15 + w * .9) + pudar(w, `<path d="M745,640 L895,640 L700,${KAKI + 10} H190 Z" fill="url(#sul)"/>`) + quran(820, 708, .98) + (w > 0 ? debu(22, 680, 1240, 520, 520, w) : '');
  return s + peluk({ x: 470, y: KAKI, s: 1.04, expr: 'nangis', look: [0, 1], tilt: -6 + Math.sin(t * 1.4) * 2 }) + mata(462, KAKI, 1.04, 1, 163);
}
function b5(t) {                             // rambut makin putih, umur makin habis
  const k = clamp((t - 27.9) / 4.6), pt = io(t, 28.55, 29.5), tua = io(t, 30.0, 30.7);
  let s = bg('snj') + bintang(k * .8, 40) + cahaya(790, lp(560, 1190, k), 420, .95) + `<circle cx="790" cy="${f(lp(560, 1200, k))}" r="96" fill="#FFC06A" stroke="${INK}" stroke-width="8"/>` + bukit('#5A3B66') + tanah('#4B3552');
  for (let i = 0; i < 3; i++) s += pokok(((i * 520 - (t - 27.6) * 170) % 1560 + 1560) % 1560 - 240, 1206, 1.05, k * 1.05);
  s += daun(14, '#E88B3A', 760, 1380);
  const q = t * lp(6.4, 3.4, k), y = KAKI, muka = t < 29.6 ? 'sayu' : 'sad';
  const o = { x: 520, y, s: 1, look: [.5, .3], tilt: Math.sin(q) * 2 };
  s += pudar(1 - tua, jalan(abg, { ...o, expr: muka, rambut: mixHex('#2B2622', '#EDEAE2', pt), misai: pt > .6 ? '#EDEAE2' : null, front: [40 + Math.sin(q) * 34, 170, -1], back: [-40 + Math.sin(q) * 34, 170, 1] }, q));
  if (tua > 0) s += pudar(tua, `<path d="M688,1180 q-4,-40 -34,-34 M688,1176 V${KAKI}" stroke="${INK}" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M688,1180 q-4,-40 -34,-34 M688,1176 V${KAKI}" stroke="#B57B4B" stroke-width="13" fill="none" stroke-linecap="round"/>` + jalan(datuk, { ...o, expr: 'sad', tilt: 7 + Math.sin(q) * 1.5, front: [104, 118, -1], back: [-30, 176, 1] }, q, 20, '#8A5F3A'));
  return s;
}
function b6(t) {                             // tak sempat
  const v = io(t, 32.72, 33.5);
  let s = bg('mlm') + bintang(.9) + bulan(210, 520, .8) + bukit('#223064') + tanah('#2B4157') + pokok(905, 1230, 1.25, .5) + daun(16, '#FFF6E0', 780, 1390);
  s += `<path d="M190,1330 Q200,1236 470,1232 Q740,1236 750,1330 Z" fill="#7A5A48" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>` + nisan(262, 1292, 1.15) + nisan(680, 1292, 1.0);
  return s + surat(470, 1196, 1, -7, .95 * v);
}
function b7(t) {                             // buku muncul
  const e = backOut(clamp((t - 34.6) / .8)), k = io(t, 35.1, 35.9);
  let s = rays(t * .45, '#22367A', '#2B4390').replace('#EAD9B8', '#33508A') + cahaya(690, 760, 640, .95) + debu(26, 690, 1200, 760, 800);
  s += abg({ x: 200, y: KAKI, s: .95, expr: t < 35.2 ? 'surprised' : 'sebak', look: [.8, -.7], tilt: 4, front: ant(BAWAH2, [120, -70, -1], k), back: ant(BAWAH, [-14, 60, 1], k) }) + mata(200, KAKI, .95, k * .8);
  s += buku(690, lp(-400, 770, e) + Math.sin(t * 1.4) * 10, lp(1.22, 1.36, seg(t, 35, 43)), -3 + Math.sin(t * .9) * 1.2);
  const n = Math.round(lerp(1, 30, seg(t, 37.7, 39.4))), Y = 1240, X = 690;
  if (t > 37.4 && t < 39.8) s += label2(X, Y, pop(t, 37.4), `JUZUK 1-${n}`, GREEN, 80);
  if (t > 39.85 && t < 41.45) s += label2(X, Y, pop(t, 39.85), 'TULISAN BESAR', YEL, 70);
  if (t > 41.5) s += label2(X, Y, pop(t, 41.5), 'MUDAH FAHAM', YEL, 78);
  return s;
}
function b8(t) {                             // akhirnya faham
  const w = io(t, 46.4, 48.1);
  let s = bg('fjr') + bintang(.7 * (1 - w), 40) + bukit('#4B4684') + tanah('#4A5F86') + cahaya(540, 1080, 760, .45 + .5 * w) + hatiNaik(t, 43.6, 9, 540, 900, 820, 520, '#FFC95C') + sejadah(540, 1330, 1.9, '#2E8B7A');
  s += sila({ x: 540, y: 1300, s: 1.06, expr: w > .4 ? 'sebak' : 'sayu', look: [Math.sin(t * 1.3) * .35, .9], tilt: Math.sin(t * 1.1) * 2.5, back: [-46, 110, 1], front: [46, 110, -1] }) + mata(540, 1300, 1.06, .6 + .4 * w, 146);
  return s + cahaya(540, 1060, 260, .35 + .35 * w) + bukuBuka(540, 1216, .56) + handSvg(358, 1236) + handSvg(722, 1236);
}
function b9(t) {                             // hadiah untuk mak ayah; beg kuning
  const g = io(t, 50.3, 51.3), h = io(t, 52.4, 53.3);
  let s = bg('fjr') + bukit('#6A5590') + `<g transform="translate(790,1184) scale(.92)">${house(0, 0, 1)}</g>` + tanah('#6F9A6B') + cahaya(690, 1060, 560, .55);
  const S = .74, ax = lp(455, 505, h), bob = Math.sin(t * 2.2) * 3;
  s += abah({ x: 915, y: KAKI, s: S, flip: true, shirt: '#5E7FB1', pants: '#4A5A6A', expr: h > .5 ? 'sebak' : 'smile', look: [.7, 0], tilt: h * 5, front: ant(BAWAH2, [118, 40, -1], h) }) + mata(915, KAKI, S, h * .8);
  s += nenek({ x: 735, y: KAKI, s: S, flip: true, expr: h > .5 ? 'sebak' : g > .5 ? 'happy' : 'smile', look: [.7, .1], tilt: h * 6, front: ant([26, 150, -1], [96, 70, -1], g) }) + mata(735, KAKI, S, h * .9);
  s += abg({ x: ax, y: KAKI + bob * 0, s: S * 1.04, expr: h > .5 ? 'sebak' : 'happy', look: [.7, .1], tilt: h * 6, front: ant([40, 110, -1], [116, 74, -1], g), back: ant(BAWAH, [-14, 120, 1], .4) }) + mata(ax, KAKI, S * 1.04, h * .9);
  const bx = lp(ax + 78, 636, g), by = lp(1170, 1150, g); s += cahaya(bx, by, 190, .6) + buku(bx, by, .4, -4 + Math.sin(t * 2) * 2) + handSvg(bx - 62, by + 36);
  s += hatiNaik(t, 52.4, 7, 690, 900, 520, 300);
  const p = pop(t, 48.95, .4) * (1 + .025 * Math.sin(t * 6));
  s += cahaya(200, 1190, 330, .7 * clamp(p)) + begK(212, 1330, .78 * p) + anakP(118 - Math.abs(Math.sin(t * 5)) * 18, 1310 + Math.abs(Math.sin(t * 5)) * 24, .82 * pop(t, 49.3, .3));
  if (t < 52.3) s += label2(540, 440, pop(t, 49.05), 'TEKAN BEG KUNING', DARAH, 78);
  if (t > 54.6) s += label2(540, 440, pop(t, 54.6) * (1 + .02 * Math.sin(t * 6)), 'TEKAN BEG KUNING', DARAH, 78);
  return s;
}
function lp(a, b, p) { return a + (b - a) * p; }
const FN = [b1, b2, b3, b4, b5, b6, b7, b8, b9];

/* ---------- kad atas, kapsyen, nota ---------- */
const two = (a, b, col) => `<div style="font-size:${Math.min(56, Math.floor(860 / a.length))}px">${a}</div><div style="font-size:${Math.min(98, Math.floor(860 / b.length))}px;line-height:1.05;color:${col}">${b}</div>`;
const HEAD = [[-1, 'SURAT YANG TAK', 'PERNAH KAU FAHAM', DARAH], [5.45, 'KAU CIUM, KAU SIMPAN', 'ELOK-ELOK', BIRU], [8.95, 'TAPI TAK TAHU', 'APA ISINYA', DARAH], [12.3, 'MACAM TU LAH KITA', 'DENGAN AL-QURAN', GREEN], [16.3, 'DAH KHATAM, TAPI', 'TAK FAHAM', DARAH], [20.4, 'MALAM KAU', 'MENANGIS SENDIRI', BIRU], [22.6, 'PUJUKAN DIA', 'DAH LAMA ADA', '#C77A12'], [27.7, 'RAMBUT MAKIN PUTIH', 'UMUR MAKIN HABIS', DARAH], [32.8, 'JANGAN SAMPAI', 'TAK SEMPAT', DARAH], [34.5, 'SURAT CINTA', 'DARI TUHAN', BIRU], [43.35, 'SEKALI SEBELUM MATI', 'FAHAMLAH', GREEN], [48.8, 'BUKU INI ADA DI', 'BEG KUNING', '#C77A12'], [50.95, 'HADIAHKAN UNTUK', 'MAK AYAH', DARAH]];
const NOTA = t => t > 34.42 && t < 43.29 ? 'Ilustrasi sahaja. Rupa kulit buku sebenar<br>mungkin berbeza sedikit.' : '';
const EJA = { 'tu lah': 'tulah', bag: 'beg' };
const KUAT = /^(sayangkan|surat|elok-elok|isinya|al-quran|khatam|faham|allah|menangis|sorang-sorang|pujukan|putih|habis|tak sempat|sempat|cinta|tuhan|tadabbur|juzuk|besar|mudah|sekali|mati|dia|fahamlah|beg|kuning|mak|ayah|masih|ada)$/i;
const CAPS = (() => {                        // pecah ikut tanda baca, kemudian seimbangkan supaya muat satu baris
  const out = []; let c = [];
  const pecah = ws => { const n = ws.map(w => w[2]).join(' ').length; if (n <= 19 || ws.length < 2) return [ws]; let best = 1, bs = 1e9; for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).map(w => w[2]).join(' ').length, d = Math.abs(a - (n - a)); if (d < bs) { bs = d; best = i; } } return [...pecah(ws.slice(0, best)), ...pecah(ws.slice(best))]; };
  KATA.forEach((w, i) => { c.push(w); if (/[.,…?]$/.test(w[2]) || !KATA[i + 1] || KATA[i + 1][3] !== w[3]) { out.push(...pecah(c)); c = []; } });
  return out.map(ws => ({ a: ws[0][0], b: ws[ws.length - 1][1], ws }));
})();
