import { api } from '../../shared/js/api.js';

const MAX_FAILS = 5;
const WINDOW_MS = 10 * 60 * 1000;
const FAILS_KEY = 'rwpeduli_admin_fails';

export const MSG_BAD_LOGIN = 'Username atau password salah.';
const MSG_TOO_MANY = 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.';

let cachedAdmin; // undefined = belum dicek, null = bukan pengurus

// Pembatasan percobaan di sisi klien.
const readFails = () => {
  try { return JSON.parse(localStorage.getItem(FAILS_KEY) ?? '[]').filter((t) => Date.now() - t < WINDOW_MS); } catch { return []; }
};
const recordFail = () => localStorage.setItem(FAILS_KEY, JSON.stringify([...readFails(), Date.now()]));
const isLocked = () => readFails().length >= MAX_FAILS;

/** Pengurus yang sedang login (sesi PHP aktif), atau null. */
export async function getAdmin() {
  if (cachedAdmin !== undefined) return cachedAdmin;
  const res = await api.get('auth.php', { action: 'me' });
  cachedAdmin = res.admin ?? null;
  return cachedAdmin;
}

/** @returns {Promise<{ error?: string }>} pesan umum yang sama untuk username salah maupun password salah. */
export async function login(username, password) {
  if (isLocked()) return { error: MSG_TOO_MANY };

  try {
    const res = await api.post('auth.php', { username, password }, { action: 'login' });
    cachedAdmin = res.admin ?? null;
    if (!cachedAdmin) {
      recordFail();
      return { error: isLocked() ? MSG_TOO_MANY : MSG_BAD_LOGIN };
    }
    localStorage.removeItem(FAILS_KEY);
    return {};
  } catch {
    cachedAdmin = null;
    recordFail();
    return { error: isLocked() ? MSG_TOO_MANY : MSG_BAD_LOGIN };
  }
}

export async function logout() {
  cachedAdmin = null;
  await api.post('auth.php', {}, { action: 'logout' }).catch(() => {});
}
