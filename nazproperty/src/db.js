import { bina } from '../public/shared.js';

const SKEMA = [
  // r = isi borang (JSON), im = gambar (JSON), o = 0 dipaparkan, 1 draf, 2 terjual
  `CREATE TABLE IF NOT EXISTS listing (id TEXT PRIMARY KEY, r TEXT NOT NULL, im TEXT NOT NULL DEFAULT '[]', o INTEGER NOT NULL DEFAULT 1,
    c INTEGER NOT NULL, u INTEGER NOT NULL, lihat INTEGER NOT NULL DEFAULT 0, wa INTEGER NOT NULL DEFAULT 0)`,
  // f = tarikh follow-up (YYYY-MM-DD), log = sejarah nota, terbaru dahulu (JSON)
  `CREATE TABLE IF NOT EXISTS lead (id INTEGER PRIMARY KEY AUTOINCREMENT, c INTEGER NOT NULL, n TEXT NOT NULL, h TEXT NOT NULL, p TEXT NOT NULL DEFAULT '',
    listing TEXT NOT NULL DEFAULT '', s TEXT NOT NULL DEFAULT '', dari TEXT NOT NULL DEFAULT '', kempen TEXT NOT NULL DEFAULT '',
    st TEXT NOT NULL DEFAULT 'Baru', f TEXT NOT NULL DEFAULT '', log TEXT NOT NULL DEFAULT '[]')`,
  'CREATE INDEX IF NOT EXISTS lead_masa ON lead (c)',
  'CREATE TABLE IF NOT EXISTS klik (hari TEXT PRIMARY KEY, n INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS had (kunci TEXT NOT NULL, c INTEGER NOT NULL)',
  'CREATE INDEX IF NOT EXISTS had_kunci ON had (kunci, c)',
  'CREATE TABLE IF NOT EXISTS tetapan (kunci TEXT PRIMARY KEY, nilai TEXT NOT NULL)',
];
let sedia;
export const sediaDb = (env) => (sedia ||= env.DB.batch(SKEMA.map((s) => env.DB.prepare(s))).catch((e) => { sedia = undefined; throw e; }));

export const kini = () => Math.floor(Date.now() / 1000);
export const HARI = 86400;
export const hariMY = (t = kini()) => new Date((t + 8 * 3600) * 1000).toISOString().slice(0, 10);

// ---------- Tetapan ----------
export const TEKS = ['nama', 'panggilan', 'tel', 'ren', 'firma', 'statusRen', 'google', 'tiktok', 'tiktok2', 'facebook', 'instagram'];
export const FOTO = ['fotoDepan', 'fotoLatar', 'fotoRen', 'fotoBulat'];
const parse = (t, lain) => { try { return JSON.parse(t); } catch { return lain; } };
export async function tetapan(env) {
  const s = Object.fromEntries([...TEKS, ...FOTO].map((k) => [k, '']));
  for (const r of (await env.DB.prepare('SELECT kunci, nilai FROM tetapan').all()).results) s[r.kunci] = r.nilai;
  const { kunciPembantu, tgToken, tgBot, tgKod, tgChat, ...awam } = s; // kunci dan kod rahsia tidak pernah dihantar ke halaman
  awam.tiktok ||= env.TIKTOK || ''; awam.tiktok2 ||= env.TIKTOK2 || '';
  return { ...awam, adaKunci: !!kunciPembantu, testimoni: parse(s.testimoni, []), video: parse(s.video, []) };
}
export const simpanTetapan = (env, v) => env.DB.batch(Object.entries(v).map(([k, x]) =>
  env.DB.prepare('INSERT INTO tetapan (kunci, nilai) VALUES (?, ?) ON CONFLICT(kunci) DO UPDATE SET nilai = excluded.nilai').bind(k, x)));
export const kunciPembantu = async (env) => (await env.DB.prepare("SELECT nilai FROM tetapan WHERE kunci = 'kunciPembantu'").first())?.nilai || '';
export const lengkap = (s) => !!(s.nama && s.tel && s.ren && s.firma);

// ---------- Listing ----------
const baris = (x) => x && { ...bina({ ...x, r: parse(x.r, {}), im: parse(x.im, []) }), lihat: x.lihat, wa: x.wa };
export const semua = async (env) => (await env.DB.prepare('SELECT * FROM listing ORDER BY c DESC, id').all()).results.map(baris);
export const satu = async (env, id) => baris(await env.DB.prepare('SELECT * FROM listing WHERE id = ?').bind(id).first());
export async function idKosong(env, mahu) {
  for (let i = 1; i < 100; i++) {
    const id = i === 1 ? mahu : `${mahu}-${i}`;
    if (!await env.DB.prepare('SELECT 1 FROM listing WHERE id = ?').bind(id).first()) return id;
  }
  return `${mahu}-${crypto.randomUUID().slice(0, 8)}`;
}
export const simpan = (env, { id, r, im, o, c }) => env.DB.prepare(`INSERT INTO listing (id, r, im, o, c, u) VALUES (?1,?2,?3,?4,?5,?6)
  ON CONFLICT(id) DO UPDATE SET r = ?2, im = ?3, o = ?4, u = ?6`).bind(id, JSON.stringify(r), JSON.stringify(im), o, c, kini()).run();

// ---------- Had cubaan ----------
export const terlalu = async (env, kunci, max, saat) =>
  (await env.DB.prepare('SELECT COUNT(*) n FROM had WHERE kunci = ? AND c > ?').bind(kunci, kini() - saat).first()).n >= max;
export const catat = (env, kunci) => env.DB.batch([
  env.DB.prepare('INSERT INTO had (kunci, c) VALUES (?, ?)').bind(kunci, kini()),
  env.DB.prepare('DELETE FROM had WHERE c < ?').bind(kini() - HARI),
]);
