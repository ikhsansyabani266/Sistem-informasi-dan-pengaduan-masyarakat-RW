import { icon } from '../../shared/js/icons.js';
import { bottomNav } from '../../shared/js/components.js';

const NAV = [
  { key: 'dashboard', label: 'Dashboard', href: '#/', icon: icon.dashboard },
  { key: 'laporan', label: 'Laporan', href: '#/laporan', icon: icon.doc },
  { key: 'informasi', label: 'Informasi', href: '#/informasi', icon: icon.megaphone },
  { key: 'keluar', label: 'Keluar', action: 'logout', icon: icon.logout },
];

export const bottomNavAdmin = (active) => bottomNav(NAV, active);
