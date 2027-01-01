// Tukar kandungan isi/vNN.js kepada FIT/HEAD/CAPS. Skrip satu babak: "kata, |*kata kuat*|sebutan~PAPARAN"
// '|' = kapsyen baharu; c[j] = saat kapsyen ke-j mula disebut.
const TOK = s => (s.replace(/\b([A-Z]) (?=[A-Z]\b)/g, "$1").match(/[\p{L}\p{N}-]+/gu) || []).filter(x => /[\p{L}\p{N}]/u.test(x));
const pecah = s => s.split('|').map(x => { const [a, b] = x.split('~'); return { sebut: a.replace(/\*/g, '').trim(), papar: (b ?? a).trim().replace(/\*([^*]+)\*/g, (_, k) => `<b>${k.toUpperCase()}</b>`), kuat: /\*/.test(b ?? a) }; });
const CTA = { s: 'Nak tahu|*maklumat?*|Klik *website*|di *bio!*|Jangan lupa|*follow* tau,|untuk info|*lebih lanjut!*', laju: 1.12, d: 'Maklumat umum sahaja. Semak syarat terkini.', h: [[0, 'NAK TAHU', 'MAKLUMAT?', '#2F6FD0'], [2, 'KLIK WEBSITE', 'DI BIO!', '#1F9D5C'], [4, 'JANGAN LUPA', 'FOLLOW TAU!', '#E8503E']], win: [3, 5] };
if (typeof module !== 'undefined') module.exports = { TOK, pecah, CTA };
