import { startApp } from '../../shared/js/app-core.js';
import { bottomNavWarga } from './nav.js';
import * as warga from './pages/warga.js';
import * as form from './pages/form.js';

// Urutan penting: rute statis sebelum rute dinamis (docs/ROUTES.md).
const routes = [
  ['/', warga.beranda],
  ['/pengaduan', warga.pengaduanDaftar],
  ['/pengaduan/baru', form.pengaduanForm],
  ['/pengaduan/sukses/:code', form.pengaduanSukses],
  ['/pengaduan/:code', warga.pengaduanDetail],
  ['/informasi', warga.informasiDaftar],
  ['/informasi/:id', warga.informasiDetail],
  ['/kontak', warga.kontakDarurat],
];

startApp({ routes, renderNav: bottomNavWarga, notFound: warga.notFound });
