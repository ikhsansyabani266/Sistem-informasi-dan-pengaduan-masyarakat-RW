// Satu-satunya tempat label & format bersama.
import { SUPABASE_URL } from './config.js';

export const STATUS_LABELS = { menunggu: 'Menunggu', diproses: 'Diproses', selesai: 'Selesai' };

export const REPORT_CATEGORY_LABELS = {
  kebersihan: 'Kebersihan',
  drainase_air: 'Drainase/Air',
  infrastruktur_jalan: 'Infrastruktur/Jalan',
  keamanan: 'Keamanan',
  lainnya: 'Lainnya',
};

export const ANNOUNCEMENT_CATEGORY_LABELS = {
  kerja_bakti: 'Kerja Bakti',
  keamanan: 'Keamanan',
  sosial: 'Sosial',
  umum: 'Umum',
};

export const PAGE_SIZE = 10;
export const TEMPLATE_MENUNGGU = 'Laporan diterima. Pengurus RW akan meninjau lokasi.';
export const OVERDUE_DAYS = 2;

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const MONTHS_LONG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

/** Escape semua teks dinamis sebelum masuk ke HTML. */
export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}

/** Parse 'YYYY-MM-DD' sebagai tanggal lokal (menghindari geser zona waktu). */
function parseDateOnly(value) {
  const [y, m, d] = String(value).slice(0, 10).split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Pastikan string adalah tanggal kalender 'YYYY-MM-DD' yang benar-benar ada (mis. menolak 2026-02-31 atau 2026-99-99). */
export function isValidDateISO(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value ?? ''))) return false;
  const [y, m, d] = String(value).split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() + 1 === m && dt.getDate() === d;
}

export const formatDate = (value) => {
  const d = parseDateOnly(value);
  return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`;
};

export const formatDateLong = (value) => {
  const d = parseDateOnly(value);
  return `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS_LONG[d.getMonth()]} ${d.getFullYear()}`;
};

export const formatDateFull = (value) => {
  const d = parseDateOnly(value);
  return `${d.getDate()} ${MONTHS_LONG[d.getMonth()]} ${d.getFullYear()}`;
};

/** '26 Nov 2026 • 08.45' dari timestamp ISO. */
export const formatDateTime = (iso) => {
  const d = new Date(iso);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()} • ${hh}.${mm}`;
};

export function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function greeting() {
  const h = new Date().getHours();
  if (h < 11) return 'Selamat pagi';
  if (h < 15) return 'Selamat siang';
  if (h < 18) return 'Selamat sore';
  return 'Selamat malam';
}

/** Ambil nilai query hanya jika ada di daftar putih; selain itu kosong (bukan error). */
export function pickAllowed(value, allowed) {
  return allowed.includes(value) ? value : '';
}

/** Buang karakter yang punya arti khusus pada filter pencarian. */
export function sanitizeSearch(value) {
  return String(value ?? '').trim().slice(0, 100).replace(/[,()*%\\]/g, ' ');
}

export function buildHash(path, query = {}) {
  const qs = new URLSearchParams(Object.entries(query).filter(([, v]) => v !== '' && v != null && v !== 1)).toString();
  return `#${path}${qs ? `?${qs}` : ''}`;
}

export function photoUrl(path) {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  const clean = String(path).replace(/^\/+/, '');
  if (clean.startsWith('uploads/seed-')) return `../${clean}`;
  return `${SUPABASE_URL}/storage/v1/object/public/report-photos/${clean}`;
}

/** Parameter daftar standar (q, status, kategori, tanggal, page) dengan daftar putih. */
export function parseListParams(query, { statuses = [], categories = [] } = {}) {
  const rawDate = (query.get('tanggal') ?? '').trim();
  return {
    q: sanitizeSearch(query.get('q')),
    status: pickAllowed(query.get('status') ?? '', statuses),
    kategori: pickAllowed(query.get('kategori') ?? '', categories),
    tanggal: isValidDateISO(rawDate) ? rawDate : '',
    page: Math.max(1, parseInt(query.get('page') ?? '1', 10) || 1),
  };
}

/** Dispatch ulang render halaman saat ini (dipakai setelah aksi yang tidak mengubah hash). */
export const refreshPage = () => window.dispatchEvent(new HashChangeEvent('hashchange'));

/** Pesan flash satu kali baca, tahan terhadap perpindahan halaman (sessionStorage). */
const FLASH_KEY = 'rwpeduli_flash';
export const setFlash = (message, tag = '') => sessionStorage.setItem(FLASH_KEY, JSON.stringify({ message, tag }));
export function takeFlash() {
  try {
    const raw = sessionStorage.getItem(FLASH_KEY);
    sessionStorage.removeItem(FLASH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
export const flashHtml = (flash) => (flash ? `<div class="notice" role="status">${esc(flash.message)}</div>` : '');

/** Hitung selisih hari kalender lokal dari timestamp/tanggal yang diberikan hingga hari ini. */
function daysSince(value) {
  if (!value) return 0;
  const d = /^\d{4}-\d{2}-\d{2}$/.test(String(value)) ? parseDateOnly(value) : new Date(value);
  if (Number.isNaN(d.getTime())) return 0;
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.round((today - target) / 86400000));
}

/** Laporan dianggap terlewat/prioritas jika statusnya masih 'menunggu' dan sudah > OVERDUE_DAYS hari sejak created_at (hari kalender lokal). */
export function overdueDays(report) {
  if (!report || report.status !== 'menunggu' || !report.created_at) return 0;
  const days = daysSince(report.created_at);
  return days > OVERDUE_DAYS ? days : 0;
}
