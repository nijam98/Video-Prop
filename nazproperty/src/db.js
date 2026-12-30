import { slugify } from '../public/shared.js';

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL,
    published INTEGER NOT NULL DEFAULT 0, sold INTEGER NOT NULL DEFAULT 0, featured INTEGER NOT NULL DEFAULT 0,
    category TEXT NOT NULL DEFAULT '', type TEXT NOT NULL DEFAULT '',
    area TEXT NOT NULL DEFAULT '', area_slug TEXT NOT NULL DEFAULT '', state TEXT NOT NULL DEFAULT '',
    developer TEXT NOT NULL DEFAULT '', price_min INTEGER, price_max INTEGER, beds INTEGER, baths INTEGER,
    built_sqft INTEGER, land_sqft INTEGER, tenure TEXT NOT NULL DEFAULT '',
    malay_reserve INTEGER NOT NULL DEFAULT 0, lppsa INTEGER NOT NULL DEFAULT 0, completion TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '', highlights TEXT NOT NULL DEFAULT '', nearby TEXT NOT NULL DEFAULT '',
    keywords TEXT NOT NULL DEFAULT '', map_url TEXT NOT NULL DEFAULT '', video_url TEXT NOT NULL DEFAULT '',
    photos TEXT NOT NULL DEFAULT '[]', seo_title TEXT NOT NULL DEFAULT '', seo_desc TEXT NOT NULL DEFAULT '',
    search_text TEXT NOT NULL DEFAULT '', views INTEGER NOT NULL DEFAULT 0, wa_clicks INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, published_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS projects_pub ON projects (published, area_slug)`,
  `CREATE TABLE IF NOT EXISTS old_slugs (slug TEXT PRIMARY KEY, project_id INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT, created_at INTEGER NOT NULL, name TEXT NOT NULL, phone TEXT NOT NULL,
    project_id INTEGER, project_title TEXT NOT NULL DEFAULT '', job TEXT NOT NULL DEFAULT '', message TEXT NOT NULL DEFAULT '',
    source TEXT NOT NULL DEFAULT '', campaign TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'baru', note TEXT NOT NULL DEFAULT '', follow_up TEXT NOT NULL DEFAULT '')`,
  `CREATE INDEX IF NOT EXISTS leads_time ON leads (created_at)`,
  `CREATE TABLE IF NOT EXISTS throttle (key TEXT NOT NULL, at INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS throttle_key ON throttle (key, at)`,
  `CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
];

let ready;
export function ensureSchema(env) {
  ready ||= env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s))).catch((e) => { ready = undefined; throw e; });
  return ready;
}

export const now = () => Math.floor(Date.now() / 1000);
export const DAY = 86400;
export const MYT = 8 * 3600; // waktu Malaysia

export const TYPES = ['Teres 1 Tingkat', 'Teres 2 Tingkat', 'Semi-D', 'Banglo', 'Townhouse', 'Apartmen', 'Kondominium', 'Rumah Kedai', 'Tanah'];
export const CATEGORIES = ['Projek baru', 'Sub-sale'];
export const STATES = ['Kedah', 'Perlis', 'Pulau Pinang', 'Perak', 'Kelantan', 'Terengganu', 'Pahang', 'Selangor', 'Kuala Lumpur', 'Putrajaya', 'Negeri Sembilan', 'Melaka', 'Johor', 'Sabah', 'Sarawak', 'Labuan'];
export const TENURES = ['Pegangan bebas', 'Pajakan'];
export const JOBS = ['Kerajaan', 'Swasta', 'Bekerja sendiri', 'Lain-lain'];
export const BUDGETS = [
  { id: '0-200', label: 'Bawah RM200k', min: 0, max: 200000 },
  { id: '200-300', label: 'RM200k – 300k', min: 200000, max: 300000 },
  { id: '300-400', label: 'RM300k – 400k', min: 300000, max: 400000 },
  { id: '400-500', label: 'RM400k – 500k', min: 400000, max: 500000 },
  { id: '500', label: 'RM500k ke atas', min: 500000, max: 1e12 },
];
export const LEAD_STATUS = [
  ['baru', 'Baru'], ['dihubungi', 'Sudah dihubungi'], ['temujanji', 'Temujanji'], ['loan', 'Semakan loan'],
  ['booking', 'Booking'], ['selesai', 'Selesai'], ['batal', 'Tidak jadi'],
];
export const statusName = (id) => (LEAD_STATUS.find((s) => s[0] === id) || [id, id])[1];

// ---------- Tetapan ----------
export const SETTING_KEYS = ['agent_name', 'phone', 'ren', 'agency', 'about', 'logo', 'tiktok', 'facebook', 'instagram', 'google_verify'];
export async function getSettings(env) {
  const { results } = await env.DB.prepare('SELECT key, value FROM settings').all();
  const s = Object.fromEntries(SETTING_KEYS.map((k) => [k, '']));
  for (const r of results) s[r.key] = r.value;
  return s;
}
export const saveSettings = (env, values) => env.DB.batch(Object.entries(values).map(([k, v]) =>
  env.DB.prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value').bind(k, v)));

// ---------- Projek ----------
function hydrate(row) {
  if (!row) return null;
  let photos = [];
  try { photos = JSON.parse(row.photos); } catch { /* biar kosong */ }
  return { ...row, photos };
}

export const getProject = async (env, id) => hydrate(await env.DB.prepare('SELECT * FROM projects WHERE id = ?').bind(id).first());
export const getProjectBySlug = async (env, slug) => hydrate(await env.DB.prepare('SELECT * FROM projects WHERE slug = ?').bind(slug).first());
export const currentSlug = async (env, old) =>
  (await env.DB.prepare('SELECT p.slug FROM old_slugs o JOIN projects p ON p.id = o.project_id WHERE o.slug = ?').bind(old).first())?.slug;

export const PAGE_SIZE = 12;
const SORTS = {
  terbaru: 'published_at DESC, id DESC',
  murah: 'price_min IS NULL, price_min ASC, id DESC',
  mahal: 'price_min DESC, id DESC',
};
export async function searchProjects(env, f = {}, { page = 1, size = PAGE_SIZE } = {}) {
  const where = ['published = 1'], args = [];
  for (const word of String(f.q || '').toLowerCase().split(/\s+/).filter(Boolean).slice(0, 8)) {
    where.push('instr(search_text, ?) > 0'); args.push(word);
  }
  for (const [key, col] of [['jenis', 'type'], ['kategori', 'category'], ['kawasan', 'area_slug']]) {
    if (f[key]) { where.push(`${col} = ?`); args.push(f[key]); }
  }
  const b = BUDGETS.find((x) => x.id === f.bajet);
  if (b) { where.push('price_min >= ? AND price_min < ?'); args.push(b.min, b.max); }
  if (+f.bilik > 0) { where.push('beds >= ?'); args.push(+f.bilik); }
  if (f.rizab) where.push('malay_reserve = 1');
  if (f.lppsa) where.push('lppsa = 1');
  if (f.exclude) { where.push('id != ?'); args.push(f.exclude); }
  const w = where.join(' AND ');
  const order = Object.hasOwn(SORTS, f.susun || '') ? SORTS[f.susun] : 'featured DESC, ' + SORTS.terbaru;
  const [count, rows] = await env.DB.batch([
    env.DB.prepare(`SELECT COUNT(*) n FROM projects WHERE ${w}`).bind(...args),
    env.DB.prepare(`SELECT * FROM projects WHERE ${w} ORDER BY sold, ${order} LIMIT ? OFFSET ?`).bind(...args, size, (page - 1) * size),
  ]);
  return { total: count.results[0].n, items: rows.results.map(hydrate) };
}

export async function listAreas(env) {
  const { results } = await env.DB.prepare(`SELECT area_slug slug, MIN(area) name, MIN(state) state, COUNT(*) n, MIN(price_min) price,
    MAX(updated_at) updated_at FROM projects WHERE published = 1 AND area_slug != '' GROUP BY area_slug ORDER BY n DESC, name`).all();
  return results;
}

const COLS = ['slug', 'title', 'published', 'sold', 'featured', 'category', 'type', 'area', 'area_slug', 'state', 'developer', 'price_min', 'price_max',
  'beds', 'baths', 'built_sqft', 'land_sqft', 'tenure', 'malay_reserve', 'lppsa', 'completion', 'description', 'highlights', 'nearby', 'keywords',
  'map_url', 'video_url', 'photos', 'seo_title', 'seo_desc', 'search_text', 'updated_at', 'published_at'];

async function freeSlug(env, wanted, id) {
  for (let i = 1; i < 200; i++) {
    const slug = i === 1 ? wanted : `${wanted}-${i}`;
    const clash = await env.DB.prepare('SELECT id FROM projects WHERE slug = ?1 AND id != ?2 UNION ALL SELECT project_id FROM old_slugs WHERE slug = ?1 AND project_id != ?2')
      .bind(slug, id || 0).first();
    if (!clash) return slug;
  }
  return `${wanted}-${crypto.randomUUID().slice(0, 8)}`;
}

export async function saveProject(env, data, before) {
  const t = now();
  const auto = slugify(data.title.toLowerCase().includes(data.area.toLowerCase()) ? data.title : `${data.title} ${data.area}`);
  const slug = await freeSlug(env, slugify(data.slug) || before?.slug || auto || 'projek', before?.id);
  const row = {
    ...data, slug, area_slug: slugify(data.area), photos: JSON.stringify(data.photos), updated_at: t,
    published_at: before?.published_at || (data.published ? t : null),
    search_text: [data.title, data.area, data.state, data.developer, data.type, data.category, data.tenure, data.keywords, data.highlights, data.nearby,
      data.description, data.malay_reserve ? 'rizab melayu' : '', data.lppsa ? 'lppsa' : ''].join(' \n ').toLowerCase(),
  };
  const vals = COLS.map((c) => row[c] ?? null);
  if (!before) {
    const r = await env.DB.prepare(`INSERT INTO projects (${COLS.join(',')}, created_at) VALUES (${COLS.map(() => '?').join(',')}, ?)`).bind(...vals, t).run();
    return { id: r.meta.last_row_id, slug };
  }
  const work = [env.DB.prepare(`UPDATE projects SET ${COLS.map((c) => c + ' = ?').join(',')} WHERE id = ?`).bind(...vals, before.id),
    env.DB.prepare('DELETE FROM old_slugs WHERE slug = ?').bind(slug)];
  // Alamat lama kekal berfungsi supaya kedudukan Google tidak hilang.
  if (before.slug !== slug && before.published_at) work.push(env.DB.prepare('INSERT OR REPLACE INTO old_slugs (slug, project_id) VALUES (?, ?)').bind(before.slug, before.id));
  await env.DB.batch(work);
  return { id: before.id, slug };
}

export async function deleteProject(env, p) {
  await env.DB.batch([
    env.DB.prepare('DELETE FROM projects WHERE id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM old_slugs WHERE project_id = ?').bind(p.id),
    env.DB.prepare('UPDATE leads SET project_id = NULL WHERE project_id = ?').bind(p.id),
  ]);
}

// ---------- Had cubaan ----------
export async function tooMany(env, key, max, seconds) {
  const r = await env.DB.prepare('SELECT COUNT(*) n FROM throttle WHERE key = ? AND at > ?').bind(key, now() - seconds).first();
  return r.n >= max;
}
export const recordTry = (env, key) => env.DB.batch([
  env.DB.prepare('INSERT INTO throttle (key, at) VALUES (?, ?)').bind(key, now()),
  env.DB.prepare('DELETE FROM throttle WHERE at < ?').bind(now() - DAY),
]);
