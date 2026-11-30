import { icon } from '../../shared/js/icons.js';
import { bottomNav } from '../../shared/js/components.js';

// Navigasi bawah Warga: Beranda · Pengaduan · Informasi · Kontak Darurat
const NAV = [
  { key: 'beranda', label: 'Beranda', href: '#/', icon: icon.home },
  { key: 'pengaduan', label: 'Pengaduan', href: '#/pengaduan', icon: icon.doc },
  { key: 'informasi', label: 'Informasi', href: '#/informasi', icon: icon.megaphone },
  { key: 'kontak', label: 'Darurat', href: '#/kontak', icon: icon.phone },
];

export const bottomNavWarga = (active) => bottomNav(NAV, active);
