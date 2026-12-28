// Latar tetap untuk semua babak: Menara Berkembar KLCC, Menara KL, taman dan air pancut.
// Garis latar lebih lembut daripada INK supaya watak dan kad di depan tetap jelas.
const GL = '#56697D';
const awan = (x, y, k) => `<path transform="translate(${f(x)},${y}) scale(${k})" d="M-80,30 a34,34 0 0 1 10,-64 a48,48 0 0 1 88,-12 a38,38 0 0 1 62,42 a20,20 0 0 1 -6,34 Z" fill="#fff" stroke="#9CCBE8" stroke-width="5" stroke-linejoin="round"/>`;
// Satu menara, tapak di (0, 0), tinggi 880. arah = sisi menara kecil (bustle)
function menara(arah, m) {
  const st = `stroke="${GL}" stroke-width="6" stroke-linejoin="round"`, W = m ? '#3E5478' : '#DCE7F0', B = m ? '#FFD98A' : '#8DB4D2', S = m ? '#2C3E5E' : '#B9CCDC';
  const petak = (x, w, y0, y1, step = 21) => {                        // badan berjalur, kiri lebih cerah, kanan berbayang
    let g = `<rect x="${x}" y="${y1}" width="${w}" height="${y0 - y1}" fill="${W}"/>`;
    for (let y = y1 + 12; y < y0 - 8; y += step) g += `<rect x="${x + 5}" y="${y}" width="${w - 10}" height="9" fill="${B}"/>`;
    g += `<rect x="${x + w * .74}" y="${y1}" width="${w * .26}" height="${y0 - y1}" fill="${S}" opacity=".55"/>`;
    for (const k of [.2, .4, .6, .8]) g += `<path d="M${f(x + w * k)},${y0} V${y1}" stroke="${GL}" stroke-width="2.5" opacity=".55"/>`;
    return g + `<rect x="${x}" y="${y1}" width="${w}" height="${y0 - y1}" fill="none" ${st}/>`;
  };
  const bibir = (w, y) => `<rect x="${-w / 2}" y="${y - 7}" width="${w}" height="13" rx="4" fill="${W}" ${st}/>`;
  let g = petak(arah < 0 ? -146 : 78, 68, 0, -384) + `<rect x="${arah < 0 ? -152 : 72}" y="-396" width="80" height="13" rx="4" fill="${W}" ${st}/>`;
  g += petak(-86, 172, 0, -498) + petak(-72, 144, -498, -592) + petak(-57, 114, -592, -662) + petak(-41, 82, -662, -716, 18) + petak(-26, 52, -716, -752, 16);
  g += bibir(186, -498) + bibir(158, -592) + bibir(127, -662) + bibir(94, -716);
  g += `<path d="M-24,-754 Q-20,-786 0,-792 Q20,-786 24,-754 Z" fill="${W}" ${st}/><path d="M0,-790 V-878" stroke="${GL}" stroke-width="12" stroke-linecap="round"/><path d="M0,-792 V-874" stroke="${W}" stroke-width="4" stroke-linecap="round"/><circle cy="-812" r="11" fill="${W}" ${st}/>`;
  return g;
}
const jambatanUdara = m => `<path d="M-84,-336 L0,-250 M84,-336 L0,-250" stroke="${GL}" stroke-width="16" stroke-linecap="round"/><path d="M-84,-336 L0,-250 M84,-336 L0,-250" stroke="${m ? '#8FA6C8' : '#EAF1F7'}" stroke-width="6" stroke-linecap="round"/><rect x="-86" y="-372" width="172" height="40" rx="5" fill="${m ? '#3E5478' : '#DCE7F0'}" stroke="${GL}" stroke-width="6"/><path d="M-80,-359 H80 M-80,-345 H80" stroke="${m ? '#FFD98A' : '#8DB4D2'}" stroke-width="7"/>`;
// Bangunan jauh dan Menara KL
function bandarJauh(m) {
  const c = m ? ['#26385C', '#2C4068'] : ['#A9CDE6', '#9DC4E0'], b = (x, w, h, i) => `<rect x="${x}" y="${-h}" width="${w}" height="${h}" fill="${c[i % 2]}"/>` + Array.from({ length: Math.floor(h / 42) - 1 }, (_, k) => `<path d="M${x + 12},${-h + 26 + k * 42} H${x + w - 12}" stroke="${m ? '#FFD98A' : '#C6E0F1'}" stroke-width="7" stroke-dasharray="14 11" opacity="${m ? .5 : 1}"/>`).join('');
  return b(-190, 120, 300, 0) + b(-60, 96, 420, 1) + b(44, 84, 250, 0) + b(470, 140, 300, 0) + b(886, 92, 330, 1) + b(988, 108, 470, 0) + b(1104, 120, 280, 1) +
    `<g transform="translate(92,0)"><path d="M-13,0 L-8,-500 H8 L13,0 Z" fill="${c[1]}" stroke="${m ? '#4A608C' : '#86B3D3'}" stroke-width="4"/><path d="M-34,-500 Q0,-478 34,-500 L42,-540 H-42 Z M-30,-540 H30 L20,-566 H-20 Z" fill="${c[0]}" stroke="${m ? '#4A608C' : '#86B3D3'}" stroke-width="5" stroke-linejoin="round"/><path d="M0,-566 V-668" stroke="${m ? '#4A608C' : '#86B3D3'}" stroke-width="7" stroke-linecap="round"/></g>`;
}
const pokok = (x, r, m) => `<path d="M${x},1196 V${1196 - r}" stroke="${GL}" stroke-width="11"/><circle cx="${x}" cy="${1186 - r * 1.15}" r="${r}" fill="${m ? '#2F6B4A' : '#7FC46C'}" stroke="${m ? '#1F4A34' : '#5C9A50'}" stroke-width="5"/>`;
const TETAP = {};
function latarTetap(m) {                      // bahagian yang tidak bergerak, dibina sekali sahaja
  return TETAP[m] || (TETAP[m] = `<g transform="translate(0,1186)">${bandarJauh(m)}</g><g transform="translate(540,1186)"><g transform="translate(-170,0)">${menara(-1, m)}</g><g transform="translate(170,0)">${menara(1, m)}</g>${jambatanUdara(m)}</g>` +
    `<rect x="300" y="1112" width="480" height="78" rx="8" fill="${m ? '#33486D' : '#EFE6D6'}" stroke="${GL}" stroke-width="6"/>` + [0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${322 + i * 64}" y="1132" width="44" height="54" rx="5" fill="${m ? '#FFD98A' : '#A8D3EC'}" stroke="${GL}" stroke-width="4"/>`).join('') +
    [[-60, 50], [20, 40], [238, 34], [292, 26], [796, 28], [848, 36], [1010, 42], [1092, 52]].map(([x, r]) => pokok(x, r, m)).join(''));
}
function pancut(x, h, k) {                    // air pancut taman KLCC
  const q = h * (.82 + .18 * Math.sin(MASA * 5 + k)); let s = '';
  for (const d of [-46, -23, 0, 23, 46]) s += `<path d="M${x},1232 Q${f(x + d * .7)},${f(1232 - q * 1.5)} ${f(x + d * 1.5)},1232" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="20 9" stroke-dashoffset="${f(-MASA * 130)}"/>`;
  return s;
}
function klcc(m = 0) {
  const aw = [[120, 420, 1.15, 13], [760, 350, 1.5, 9], [420, 620, .95, 17], [980, 700, 1.25, 11], [90, 820, 1.1, 8]];
  return `<rect x="-200" y="-200" width="1480" height="1800" fill="${m ? '#152447' : '#BFE6FF'}"/>` + (m ? '' : aw.map(([x, y, k, v]) => awan((x + MASA * v + 200) % 1480 - 200, y, k)).join('')) + latarTetap(m) +
    `<rect x="-200" y="1190" width="1480" height="420" fill="${m ? '#2C5B3C' : '#A9D67F'}"/><path d="M-200,1190 H1280" stroke="${GL}" stroke-width="6"/><ellipse cx="540" cy="1236" rx="560" ry="34" fill="${m ? '#2B5B93' : '#6EC3F4'}" stroke="${GL}" stroke-width="6"/>` + [[210, 74, 0], [540, 100, 2], [870, 74, 4]].map(a => pancut(...a)).join('');
}
