// Notifikasi lead baru melalui bot Telegram milik ejen. Kod bot disimpan di pangkalan data dan tidak pernah dihantar ke halaman.
import * as db from './db.js';

const KUNCI = ['tgToken', 'tgBot', 'tgKod', 'tgChat'];
async function panggil(env, token, kaedah, isi = {}) {
  const r = await fetch(`${env.TELEGRAM_API || 'https://api.telegram.org'}/bot${token}/${kaedah}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(isi), signal: AbortSignal.timeout(10000) });
  const j = await r.json().catch(() => ({}));
  if (!j.ok) throw Object.assign(new Error(`Telegram ${kaedah}: ${r.status}`), { kod: r.status });
  return j.result;
}
async function simpanan(env) {
  const { results } = await env.DB.prepare(`SELECT kunci, nilai FROM tetapan WHERE kunci IN (${KUNCI.map(() => '?').join(',')})`).bind(...KUNCI).all();
  return Object.fromEntries(results.map((r) => [r.kunci, r.nilai]));
}
const untukHalaman = (t) => ({ bot: t.tgToken ? t.tgBot : '', aktif: !!(t.tgToken && t.tgChat), pautan: t.tgToken && !t.tgChat ? `https://t.me/${t.tgBot}?start=${t.tgKod}` : '' });
export const keadaan = async (env) => untukHalaman(await simpanan(env));

export async function beritahuLead(env, tapak, l) {
  try {
    const t = await simpanan(env);
    if (!t.tgToken || !t.tgChat) return;
    const baris = [['Nama', l.n], ['Telefon', '+' + l.h], ['Tentang', l.p], ['Borang', l.s], ['Dari', [l.dari, l.kempen].filter(Boolean).join(', ')], ['Nota', l.nota]].filter(([, v]) => v);
    const teks = 'Lead baru dari website\n\n' + baris.map(([k, v]) => `${k}: ${v}`).join('\n');
    await panggil(env, t.tgToken, 'sendMessage', { chat_id: t.tgChat, text: teks.slice(0, 3000), link_preview_options: { is_disabled: true }, reply_markup: { inline_keyboard: [[{ text: 'WhatsApp dia', url: `https://wa.me/${l.h}` }, { text: 'Buka senarai lead', url: `${tapak}/admin` }]] } });
  } catch (e) { console.error('Notifikasi Telegram gagal', e.message); } // lead tetap tersimpan
}

// Tindakan dari halaman Tetapan: { token }, { semak }, { uji } atau { buang }.
export async function urus(env, x) {
  const uji = (t) => panggil(env, t.tgToken, 'sendMessage', { chat_id: t.tgChat, text: 'NAZ Property dah bersambung. Setiap lead baru dari website akan muncul di sini.' });
  const simpan = async (v) => { await db.simpanTetapan(env, v); return { telegram: untukHalaman(await simpanan(env)) }; };
  try {
    if (x.buang) return await simpan({ tgToken: '', tgBot: '', tgKod: '', tgChat: '' });
    if (typeof x.token === 'string') {
      const token = x.token.match(/\d{6,}:[\w-]{30,}/)?.[0];
      if (!token) return { ralat: 'Kod itu tak lengkap. Salin semula dari BotFather. Contoh rupa: 1234567890:AAH...' };
      const b = await panggil(env, token, 'getMe');
      return await simpan({ tgToken: token, tgBot: b.username, tgKod: crypto.randomUUID().replace(/-/g, ''), tgChat: '' });
    }
    const t = await simpanan(env);
    if (!t.tgToken) return { ralat: 'Masukkan kod bot dulu.' };
    if (x.uji) { if (!t.tgChat) return { ralat: 'Telegram belum bersambung.' }; await uji(t); return { ok: 1 }; }
    const u = (await panggil(env, t.tgToken, 'getUpdates', { allowed_updates: ['message'], limit: 100 })).find((y) => y.message?.chat?.type === 'private' && y.message.text === `/start ${t.tgKod}`);
    if (!u) return { ralat: 'Belum nampak. Buka bot dalam Telegram, tekan START, kemudian cuba lagi.' };
    t.tgChat = String(u.message.chat.id);
    await uji(t);
    return await simpan({ tgChat: t.tgChat, tgKod: '' });
  } catch (e) {
    console.error(e.message);
    return { ralat: e.kod === 401 || e.kod === 404 ? 'Telegram tak terima kod itu. Salin semula dari BotFather.' : 'Tak dapat hubungi Telegram. Cuba lagi sebentar.' };
  }
}
