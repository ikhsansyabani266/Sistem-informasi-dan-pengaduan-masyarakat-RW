import { startApp } from '../../shared/js/app-core.js';
import { emptyState } from '../../shared/js/components.js';
import { bottomNavAdmin } from './nav.js';
import { getAdmin, logout } from './auth.js';
import { loginPage } from './pages/login.js';
import { dashboard } from './pages/dashboard.js';
import { laporanDaftar, laporanStatus } from './pages/reports.js';
import { informasiDaftar, informasiBaru, informasiEdit } from './pages/announcements.js';
import { kontakDaruratPage } from './pages/contacts.js';

const notFound = () => ({
  header: { title: 'Halaman tidak ditemukan', back: '#/' },
  nav: null,
  html: emptyState({
    title: 'Halaman tidak ditemukan', text: 'Halaman yang Anda cari tidak ada.',
    actionHref: '#/', actionLabel: 'Kembali ke Dashboard',
  }),
});

// Path relatif terhadap aplikasi Pengurus (/admin/index.html#...). Statis sebelum dinamis.
const routes = [
  ['/login', loginPage],
  ['/', dashboard],
  ['/laporan', laporanDaftar],
  ['/laporan/:id', laporanStatus],
  ['/informasi', informasiDaftar],
  ['/informasi/baru', informasiBaru],
  ['/informasi/:id/edit', informasiEdit],
  ['/kontak', kontakDaruratPage],
];

startApp({
  routes,
  renderNav: bottomNavAdmin,
  notFound,
  brand: 'RW Peduli Pengurus',
  // BR10: semua halaman kecuali /login wajib sesi pengurus yang valid.
  guard: async (path) => {
    const admin = await getAdmin();
    if (path === '/login') return admin ? '#/' : null;
    return admin ? null : '#/login';
  },
  onActions: (root) => root.querySelectorAll('[data-action="logout"]').forEach((btn) => {
    btn.addEventListener('click', async () => { await logout(); location.hash = '#/login'; });
  }),
});
