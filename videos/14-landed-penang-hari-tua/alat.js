// Alat lukis daripada video 11 (lot lidi) + alat baru untuk video leasehold.
const zul = o => man({ shirt: '#3FA7A0', pants: '#3B4252', ...o }).svg;                 // pembeli lot lidi
const mira = o => woman({ hijab: '#F3B6C2', hijabD: '#DB93A3', skirt: '#3A5A8C', ...o }).svg;
const ali = o => man({ shirt: '#4C8FD6', pants: '#3B4252', ...o }).svg;
const siti = o => woman({ hijab: '#6CC7B4', hijabD: '#48A391', skirt: '#C98F45', ...o }).svg;
const silang = (x, y, p, s = 1) => G(x, y, p * s, `<path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="${INK}" stroke-width="54" stroke-linecap="round"/><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="${DARAH}" stroke-width="32" stroke-linecap="round"/>`);
const kilat = (x, y, s, rot) => G(x, y, s, `<path d="M18,-150 L-62,20 H-8 L-34,150 L66,-34 H8 L52,-150 Z" fill="${YEL}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>`, rot);
const lantai = () => '';                      // tanah sudah ada dalam langit()
const pening = { front: [36, -96, 1], back: [-36, -96, -1] };           // dua tangan pegang kepala
function pejabat(x, y, s) {                  // bangunan pejabat tanah
  return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-270" y="-330" width="540" height="330" fill="#FFF6E3" stroke="${INK}" stroke-width="11"/><path d="M-310,-326 L-240,-440 H240 L310,-326 Z" fill="${BIRU}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>${kotakT(0, -280, 460, 76, 'PEJABAT TANAH')}${[-180, 180].map(k => `<rect x="${k - 52}" y="-200" width="104" height="104" rx="8" fill="#BFE6FF" stroke="${INK}" stroke-width="9"/><path d="M${k},-198 V-98 M${k - 50},-148 H${k + 50}" stroke="${INK}" stroke-width="6"/>`).join('')}<rect x="-62" y="-196" width="124" height="196" fill="#B57B4B" stroke="${INK}" stroke-width="9"/><path d="M0,-192 V-4" stroke="${INK}" stroke-width="7"/><circle cx="-16" cy="-94" r="7" fill="${YEL}"/><circle cx="16" cy="-94" r="7" fill="${YEL}"/></g>`;
}
const kotakT = (x, y, w, h, t) => `<g transform="translate(${x},${y})">${kotak(w, h, '#fff', INK, 12, 8)}${T(0, 18, t, 50, INK)}</g>`;
const tutup = (svg, mati) => svg.replace(/^<g/, `<g opacity="${mati ? 0 : 1}"`);
const papanJual = `<path d="M0,40 V-60" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M0,40 V-60" stroke="#B57B4B" stroke-width="16" stroke-linecap="round"/><g transform="translate(0,-160) rotate(-4)">${kotak(330, 190, YEL, INK, 20, 11)}${T(0, -14, 'UNTUK', 52, INK)}${T(0, 58, 'DIJUAL', 72, DARAH)}</g>`;
const bank = `<path d="M-250,0 H250 V-44 H-250 Z" fill="#E9E3D6" stroke="${INK}" stroke-width="12"/>${[-170, -57, 57, 170].map(k => `<rect x="${k - 27}" y="-230" width="54" height="186" fill="#fff" stroke="${INK}" stroke-width="11"/>`).join('')}<rect x="-230" y="-290" width="460" height="62" fill="#E9E3D6" stroke="${INK}" stroke-width="12"/><path d="M-260,-290 L0,-430 L260,-290 Z" fill="${YEL}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>${T(0, -305, 'BANK', 74, INK)}`;
const kanta = (x, y, s, rot = 0) => `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${s})"><path d="M52,52 L128,128" stroke="${INK}" stroke-width="44" stroke-linecap="round"/><path d="M62,62 L126,126" stroke="${JINGGA}" stroke-width="22" stroke-linecap="round"/><circle r="74" fill="#D8F0FF" fill-opacity=".35" stroke="${INK}" stroke-width="30"/><circle r="74" fill="none" stroke="${YEL}" stroke-width="12"/><path d="M-40,-28 Q-26,-48 -4,-50" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/></g>`;
function geranB(x, y, s, rot, rows) {
  const H = 230 + rows.length * 92, a = -H / 2;
  let g = `<rect x="${-222}" y="${a + 10}" width="460" height="${H}" rx="18" fill="#000" opacity=".16"/>` + kotak(460, H, '#FFFBEF', INK, 18, 10) + `<rect x="-210" y="${a + 20}" width="420" height="${H - 40}" rx="10" fill="none" stroke="#C9A24B" stroke-width="5"/>`;
  g += `<circle cy="${a + 66}" r="26" fill="${YEL}" stroke="${INK}" stroke-width="6"/>` + star(0, a + 66, 18, '#fff') + T(0, a + 142, 'GERAN TANAH', 52, INK) + `<path d="M-180,${a + 164} H180" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  rows.forEach((r, i) => {
    const b = { p: 1, col: '#F3ECD9', teks: INK, v: '', ikon: '', z: 44, ...r };
    if (b.p > 0) g += `<g transform="translate(0,${a + 222 + i * 92}) scale(${f(b.p * 100) / 100})"><rect x="-192" y="-38" width="384" height="76" rx="14" fill="${b.col}" stroke="${b.garis ? DARAH : INK}" stroke-width="${b.garis ? 7 : 5}" ${b.garis ? 'stroke-dasharray="16 11"' : ''}/>` +
      (b.v || b.ikon ? `<text x="-170" y="${b.z * .36}" font-size="${b.z}" font-weight="700" fill="${b.teks}" font-family="${FONT}">${b.n}</text>` : T(0, b.z * .36, b.n, b.z, b.teks)) + (b.v ? T(132, 17, b.v, 50, b.vc || DARAH) : '') + (b.ikon ? `<g transform="translate(152,0)">${b.ikon}</g>` : '') + `</g>`;
  });
  return G(x, y, s, g, rot);
}


/* ---------- alat baru ---------- */
const garisLuar = `stroke="#fff" stroke-width="22" paint-order="stroke" stroke-linejoin="round"`;
// Kalendar koyak dengan nombor besar
const kalendar = (x, y, p, n, bawah, col = DARAH, rot = 0) => G(x, y, p, `<rect x="-205" y="-215" width="430" height="470" rx="34" fill="#000" opacity=".15"/>` + kotak(430, 470, '#fff', INK, 34, 13) +
  `<path d="M-215,-110 V-201 q0,-34 34,-34 H181 q34,0 34,34 V-110 Z" fill="${col}" stroke="${INK}" stroke-width="13"/>` + [-110, 110].map(k => `<rect x="${k - 15}" y="-276" width="30" height="88" rx="15" fill="#D5DCE4" stroke="${INK}" stroke-width="9"/>`).join('') +
  T(0, -138, 'BAKI', 62, '#fff') + T(0, 98, n, 220, col) + T(0, 190, bawah, 64, INK), rot);
// Jam dinding
const jamD = (x, y, p, a, col = '#fff') => G(x, y, p, `<circle r="225" fill="${INK}"/><circle r="203" fill="${YEL}"/><circle r="172" fill="${col}" stroke="${INK}" stroke-width="10"/>` +
  Array.from({ length: 12 }, (_, i) => `<path d="M0,-156 V-${i % 3 ? 140 : 122}" stroke="${INK}" stroke-width="${i % 3 ? 7 : 13}" stroke-linecap="round" transform="rotate(${i * 30})"/>`).join('') +
  `<path d="M0,16 V-86" stroke="${INK}" stroke-width="18" stroke-linecap="round" transform="rotate(${f(a / 12)})"/><path d="M0,22 V-126" stroke="${DARAH}" stroke-width="12" stroke-linecap="round" transform="rotate(${f(a)})"/><circle r="16" fill="${INK}"/>`);
const infiniti = (x, y, p, rot = 0) => { const d = 'M0,0 C-70,-120 -250,-120 -250,0 C-250,120 -70,120 0,0 C70,-120 250,-120 250,0 C250,120 70,120 0,0 Z'; return G(x, y, p, `<path d="${d}" stroke="${INK}" stroke-width="86" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="${GREEN}" stroke-width="58" fill="none" stroke-linejoin="round"/>`, rot); };
// Bar baki pajakan: v = tahun
const barBaki = (x, y, p, v) => { const q = v / 99, col = v > 60 ? '#2EB872' : v > 35 ? JINGGA : DARAH; return G(x, y, p, kotak(840, 150, '#fff', INK, 40, 14) + `<rect x="-396" y="-51" width="${f(792 * q)}" height="102" rx="24" fill="${col}"/>` + T(0, 26, `${Math.round(v)} TAHUN`, 76, INK, `stroke="#fff" stroke-width="14" paint-order="stroke" stroke-linejoin="round"`)); };
const kunci = (x, y, s, rot = 0) => keySvg(x, y, s, rot);
// Papan nama di atas tiang kecil / label rumah
const label = (x, y, p, txt, col, sz = 54) => { const wd = txt.length * sz * .66 + 60; return G(x, y, p, `<rect x="${f(-wd / 2)}" y="${-sz * .8}" width="${f(wd)}" height="${sz * 1.6}" rx="22" fill="${col}" stroke="${INK}" stroke-width="9"/>` + T(0, sz * .36, txt, sz, '#fff')); };
// Tanah berumput dengan rumah di atasnya
const tapak = (x, y, s) => `<g transform="translate(${f(x)},${f(y)}) scale(${s})"><path d="M-330,0 V46 H330 V0 Z" fill="#8A5A3B" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><path d="M-270,-70 H270 L330,0 H-330 Z" fill="#9BD586" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>${house(0, -28, .95)}</g>`;
function bandar(x, y, s) {                 // bangunan bandar
  const b = (X, W, H, c) => `<rect x="${X}" y="${-H}" width="${W}" height="${H}" fill="${c}" stroke="${INK}" stroke-width="10"/>` + Array.from({ length: Math.floor((H - 40) / 62) }, (_, i) => Array.from({ length: Math.floor((W - 24) / 44) }, (_, j) => `<rect x="${X + 20 + j * 44}" y="${-H + 28 + i * 62}" width="26" height="34" rx="4" fill="#FFF4B8" stroke="${INK}" stroke-width="4"/>`).join('')).join('');
  return `<g transform="translate(${f(x)},${f(y)}) scale(${s})">${b(-200, 130, 300, '#8FB8E8')}${b(80, 130, 360, '#F3B6A0')}${b(-80, 170, 460, '#B7A6E0')}</g>`;
}
function uni(x, y, s) {                    // universiti
  return `<g transform="translate(${f(x)},${f(y)}) scale(${s})"><rect x="-230" y="-210" width="460" height="210" fill="#FFF6E3" stroke="${INK}" stroke-width="11"/>${[-165, 165].map(k => `<rect x="${k - 34}" y="-150" width="68" height="90" rx="8" fill="#BFE6FF" stroke="${INK}" stroke-width="8"/>`).join('')}
   <path d="M-120,-206 L0,-310 L120,-206 Z" fill="${RED}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><rect x="-44" y="-130" width="88" height="130" fill="#B57B4B" stroke="${INK}" stroke-width="9"/>
   <g transform="translate(0,-385)"><path d="M-105,0 L0,-48 L105,0 L0,48 Z" fill="${INK}"/><path d="M-56,20 V62 Q0,92 56,62 V20 L0,48 Z" fill="${INK}"/><path d="M92,4 V66" stroke="${YEL}" stroke-width="9"/><circle cx="92" cy="74" r="13" fill="${YEL}" stroke="${INK}" stroke-width="5"/></g></g>`;
}
// Baris senarai semak
const baris = (x, y, p, txt, ok, col) => G(x, y, p, kotak(860, 122, '#fff', INK, 30, 11) + `<circle cx="-352" r="42" fill="${ok ? '#2EB872' : DARAH}" stroke="${INK}" stroke-width="8"/>` +
  (ok ? `<path d="M-372,2 L-357,18 L-331,-16" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M-368,-16 L-336,16 M-336,-16 L-368,16" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`) +
  `<text x="-282" y="25" font-size="70" font-weight="700" fill="${col}" font-family="${FONT}">${txt}</text>`);

/* ---------- latar tetap: langit biru muda + awan, sama untuk semua babak ---------- */
let MASA = 0;                               // masa keseluruhan video, supaya awan tidak melompat bila tukar babak
const awan = (x, y, k) => `<path transform="translate(${f(x)},${y}) scale(${k})" d="M-80,30 a34,34 0 0 1 10,-64 a48,48 0 0 1 88,-12 a38,38 0 0 1 62,42 a20,20 0 0 1 -6,34 Z" fill="#fff" stroke="#9CCBE8" stroke-width="5" stroke-linejoin="round"/>`;
function langit() {
  const aw = [[120, 400, 1.15, 13], [760, 350, 1.5, 9], [420, 620, .95, 17], [980, 720, 1.25, 11], [90, 880, 1.3, 8], [640, 960, 1, 14]];
  return `<rect x="-200" y="-200" width="1480" height="1800" fill="#BFE6FF"/>` + aw.map(([x, y, k, v]) => awan((x + MASA * v + 200) % 1480 - 200, y, k)).join('') +
    `<rect x="-200" y="1180" width="1480" height="420" fill="#A9D67F"/><path d="M-200,1180 H1280" stroke="${INK}" stroke-width="7"/>`;
}
function rays() { return langit(); }
function kampung() { return langit(); }

/* ---------- alat video 13 ---------- */
// Blok apartment; (x, y) = tengah tapak, n tingkat
function blok(x, y, s, n = 6, col = '#F3B6A0') {
  const H = n * 74 + 90;
  let g = `<rect x="-150" y="${-H}" width="300" height="${H}" fill="${col}" stroke="${INK}" stroke-width="9"/><rect x="-168" y="${-H - 26}" width="336" height="30" rx="6" fill="#fff" stroke="${INK}" stroke-width="8"/>`;
  for (let i = 0; i < n; i++) for (const k of [-96, 0, 96]) g += `<rect x="${k - 30}" y="${-H + 24 + i * 74}" width="60" height="42" rx="4" fill="#BFE6FF" stroke="${INK}" stroke-width="5"/><path d="M${k - 38},${-H + 70 + i * 74} H${k + 38}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${s})">${g}<rect x="-34" y="-62" width="68" height="62" fill="#B57B4B" stroke="${INK}" stroke-width="7"/></g>`;
}
// Kad komen gaya TikTok (tanpa nama atau gambar pengomen)
const kadKomen = (x, y, p, rot = 0) => G(x, y, p, `<path d="M-440,-130 q0,-36 36,-36 H404 q36,0 36,36 V130 q0,36 -36,36 H-230 L-300,226 L-318,166 H-404 q-36,0 -36,-36 Z" fill="#fff" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>` +
  `<circle cx="-372" cy="-98" r="34" fill="${YEL}" stroke="${INK}" stroke-width="7"/>${T(-372, -82, '?', 48, INK)}<text x="-322" y="-84" font-size="36" font-weight="700" fill="#8A8178" font-family="${FONT}">Soalan follower</text>` +
  ['gaji 6k, elok rumah jenis landed', 'or apartment untuk untung', '10-20tahun nanti?'].map((l, i) => `<text x="-404" y="${-14 + i * 60}" font-size="50" font-weight="700" fill="${INK}" font-family="${FONT}">${l}</text>`).join(''), rot);
const amaran = (x, y, p, rot = 0) => G(x, y, p, `<path d="M0,-210 L230,190 H-230 Z" fill="${YEL}" stroke="${INK}" stroke-width="20" stroke-linejoin="round"/>${T(0, 150, '!', 260, INK)}`, rot);
const donat = (x, y, p, q) => { const C = 2 * Math.PI * 150; return G(x, y, p, `<circle r="205" fill="#fff" stroke="${INK}" stroke-width="11"/><circle r="150" fill="none" stroke="#E4DED2" stroke-width="72"/><circle r="150" fill="none" stroke="${GREEN}" stroke-width="72" stroke-dasharray="${f(C * q)} ${f(C)}" transform="rotate(-90)"/>${T(0, 32, Math.round(q * 100) + '%', 92, GREEN)}`); };
const pejabatKerja = (x, y, s) => `<g transform="translate(${f(x)},${f(y)}) scale(${s})"><rect x="-130" y="-430" width="260" height="430" fill="#8FB8E8" stroke="${INK}" stroke-width="11"/>${[0, 1, 2, 3, 4].map(i => `<rect x="-100" y="${-400 + i * 66}" width="200" height="38" rx="5" fill="#E3F2FA" stroke="${INK}" stroke-width="6"/>`).join('')}<rect x="-34" y="-62" width="68" height="62" fill="#B57B4B" stroke="${INK}" stroke-width="8"/></g>`;

/* ---------- alat video 14: Penang dan hari tua ---------- */
const datuk = o => man({ shirt: JINGGA, pants: '#8A5F3A', hat: 'songkok', topi: '#FFFDF6', misai: '#F1ECE2', janggut: '#F1ECE2', ...o }).svg;   // Aiman bila dah tua
const nenek = o => woman({ hijab: '#C9B6E8', hijabD: '#A48CD0', skirt: '#8A5A8C', ...o }).svg;
// Laut + jambatan; (y) = paras jalan
function jambatan(t, y) {
  let g = `<rect x="-120" y="1040" width="1320" height="146" fill="#6EC3F4"/><path d="M-120,1040 H1200" stroke="${INK}" stroke-width="7"/>`;
  for (let i = 0; i < 9; i++) g += `<path d="M${f(-100 + i * 150 + Math.sin(t * 2 + i) * 12)},${1085 + (i % 2) * 48} q22,-16 44,0 t44,0" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  for (const x of [330, 750]) {
    for (const k of [-1, 1]) for (const d of [70, 130, 190]) g += `<path d="M${x},${y - 290 + d * .3} L${x + k * d},${y}" stroke="${INK}" stroke-width="7"/>`;
    g += `<rect x="${x - 17}" y="${y - 310}" width="34" height="${1100 - y + 310}" fill="#fff" stroke="${INK}" stroke-width="9"/>`;
  }
  for (const x of [120, 540, 960]) g += `<rect x="${x - 14}" y="${y}" width="28" height="${1100 - y}" fill="#E9E3D6" stroke="${INK}" stroke-width="8"/>`;
  g += `<rect x="-120" y="${y - 14}" width="1320" height="36" fill="#C9C1B4" stroke="${INK}" stroke-width="9"/>`;
  const kx = (t * 150) % 1300 - 110;
  return g + `<g transform="translate(${f(kx)},${y - 16})"><path d="M-62,-14 V-42 H-34 L-16,-72 H30 L50,-42 H64 V-14 Z" fill="${MERAH}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><circle cx="-34" cy="-12" r="14" fill="${INK}"/><circle cx="36" cy="-12" r="14" fill="${INK}"/></g>`;
}
// Lif dengan paparan tingkat
const lif = (x, y, s, tk) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-430" width="300" height="430" fill="#D9DEE6" stroke="${INK}" stroke-width="12"/><rect x="-108" y="-330" width="216" height="330" fill="#AEB8C6" stroke="${INK}" stroke-width="9"/><path d="M0,-330 V0" stroke="${INK}" stroke-width="8"/><rect x="-62" y="-408" width="124" height="60" rx="10" fill="${INK}"/>${T(0, -361, tk, 50, DARAH)}</g>`;
const bola = (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="30" fill="${YEL}" stroke="${INK}" stroke-width="8"/><path d="M${f(x - 28)},${f(y)} H${f(x + 28)}" stroke="${INK}" stroke-width="6"/>`;

/* ---------- hook dan CTA baharu ---------- */
const stopS = (x, y, p, rot = 0) => { const o = r => Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + i * Math.PI / 4; return `${f(r * Math.cos(a))},${f(r * Math.sin(a))}`; }).join(' '); return G(x, y, p, `<polygon points="${o(262)}" fill="${INK}"/><polygon points="${o(248)}" fill="#fff"/><polygon points="${o(226)}" fill="${DARAH}"/>${T(0, 58, 'STOP', 172, '#fff')}`, rot); };
const ikonSave = (x, y, p, isi) => G(x, y, p, `<path d="M-105,-150 q0,-26 26,-26 H79 q26,0 26,26 V170 L0,86 L-105,170 Z" fill="${isi ? YEL : '#fff'}" stroke="${INK}" stroke-width="20" stroke-linejoin="round"/>`);
const ikonHantar = (x, y, p, rot = 0) => G(x, y, p, `<path d="M-120,-10 L130,-110 L60,120 L4,34 Z" fill="#fff" stroke="${INK}" stroke-width="17" stroke-linejoin="round"/><path d="M4,34 L130,-110" stroke="${INK}" stroke-width="13"/>`, rot);
