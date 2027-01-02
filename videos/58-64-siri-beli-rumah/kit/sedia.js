// node sedia.js <v> -> isi/vNN/lines.json dan bunyi.json daripada isi/vNN.js
const fs = require('fs'), path = require('path'), v = process.argv[2], { TOK, pecah, CTA } = require('./enjin0.js');
const B = new Function('const DARAH=0,BIRU=0,GREEN=0,JINGGA=0,UNGU=0,MERAH=0,INK=0;' + fs.readFileSync(path.join(__dirname, `../isi/v${v}.js`), 'utf8') + ';return BABAK;')(), dir = path.join(__dirname, `../isi/v${v}`);
fs.mkdirSync(dir + '/vo', { recursive: true });
const all = [...B, CTA];
fs.writeFileSync(dir + '/lines.json', JSON.stringify(all.map(b => ({ teks: pecah(b.s).map(p => p.sebut).join(' '), gaya: '[excited] ', ...(b.laju ? { laju: b.laju } : {}) })), null, 1));
fs.writeFileSync(dir + '/bunyi.json', JSON.stringify(all.map(b => { let n = 0; const P = pecah(b.s).map(p => { const k = n; n += TOK(p.sebut).length; return { ...p, k }; }), ix = a => (a || []).map(j => P[j].k); return { kuat: P.filter(p => p.kuat).map(p => p.k), win: ix(b.win), duit: ix(b.duit), salah: ix(b.salah), besar: ix(b.besar), loceng: !!b.loceng }; })));
