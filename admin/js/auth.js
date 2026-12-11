import { supabase } from '../../shared/js/supabase.js';
import { ADMIN_EMAIL_DOMAIN } from '../../shared/js/config.js';

const MAX_FAILS = 5;
const WINDOW_MS = 10 * 60 * 1000;
const FAILS_KEY = 'rwpeduli_admin_fails';

export const MSG_BAD_LOGIN = 'Username atau password salah.';
export const MSG_TOO_MANY = 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.';

let cachedAdmin; // undefined = belum dicek, null = bukan pengurus

// Sinkronkan cache sesi jika token berakhir atau logout dari tab lain
if (supabase) {
  supabase.auth.onAuthStateChange((event) => {
    if (event === 'SIGNED_OUT') cachedAdmin = null;
    else if (event === 'SIGNED_IN' || event === 'USER_UPDATED') cachedAdmin = undefined;
  });
}

const usernameToEmail = (u) => {
  const name = u.trim().toLowerCase();
  return name.includes('@') ? name : `${name}@${ADMIN_EMAIL_DOMAIN}`;
};

// Pembatasan percobaan di sisi klien (lapisan tambahan; Supabase juga membatasi laju login).
const readFails = () => {
  try { return JSON.parse(localStorage.getItem(FAILS_KEY) ?? '[]').filter((t) => Date.now() - t < WINDOW_MS); } catch { return []; }
};
const recordFail = () => localStorage.setItem(FAILS_KEY, JSON.stringify([...readFails(), Date.now()]));
const isLocked = () => readFails().length >= MAX_FAILS;

/** Pengurus yang sedang login (punya sesi DAN baris di tabel admins), atau null. */
export async function getAdmin() {
  if (cachedAdmin !== undefined) return cachedAdmin;
  if (!supabase) return (cachedAdmin = null);
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return (cachedAdmin = null);

  const { data, error } = await supabase.from('admins').select('id,username,full_name').eq('id', session.user.id).maybeSingle();
  if (error) throw error;
  if (!data) { await supabase.auth.signOut(); return (cachedAdmin = null); }
  return (cachedAdmin = data);
}

/** @returns {Promise<{ error?: string }>} pesan umum yang sama untuk username salah maupun password salah. */
export async function login(username, password) {
  if (isLocked()) return { error: MSG_TOO_MANY };

  const { error } = await supabase.auth.signInWithPassword({ email: usernameToEmail(username), password });
  cachedAdmin = undefined;
  const admin = error ? null : await getAdmin();
  if (!admin) {
    recordFail();
    return { error: isLocked() ? MSG_TOO_MANY : MSG_BAD_LOGIN };
  }
  localStorage.removeItem(FAILS_KEY);
  return {};
}

export async function logout() {
  cachedAdmin = null;
  await supabase.auth.signOut();
}
