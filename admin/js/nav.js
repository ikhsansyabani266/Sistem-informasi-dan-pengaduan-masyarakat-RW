import { icon } from '../../shared/js/icons.js';
import { bottomNav, badgeStatus, badgeOverdue } from '../../shared/js/components.js';
import { esc, formatDate, overdueDays, REPORT_CATEGORY_LABELS } from '../../shared/js/helpers.js';

const NAV = [
  { key: 'dashboard', label: 'Dashboard', href: '#/', icon: icon.dashboard },
  { key: 'laporan', label: 'Laporan', href: '#/laporan', icon: icon.doc },
  { key: 'informasi', label: 'Informasi', href: '#/informasi', icon: icon.megaphone },
  { key: 'keluar', label: 'Keluar', action: 'logout', icon: icon.logout },
];

export const bottomNavAdmin = (active) => bottomNav(NAV, active);

/** Kartu laporan versi pengurus: menampilkan ringkasan lengkap + indikator prioritas >2 hari + foto + tombol "Tindak Lanjuti". */
export function adminReportCard(report) {
  const loc = report.location_detail ? ` (${esc(report.location_detail)})` : '';
  const lateDays = overdueDays(report);
  const photoTag = report.photo_path
    ? `<span class="badge badge-umum badge-icon">${icon.camera(12)} Foto</span>`
    : '';
  return `
    <article class="card${lateDays ? ' is-overdue' : ''}">
      <div class="card-top">
        <span class="badge-group">${badgeStatus(report.status)}${badgeOverdue(lateDays)}${photoTag}</span>
        <span class="meta-small">#${esc(report.code ?? '')} • ${esc(REPORT_CATEGORY_LABELS[report.category] ?? '')}</span>
      </div>
      <h3 class="card-title">${esc(report.title)}</h3>
      ${report.description ? `<p class="card-excerpt mb-8">${esc(report.description)}</p>` : ''}
      ${report.reporter_name ? `<div class="meta-small mb-6">Pelapor: <strong>${esc(report.reporter_name)}</strong></div>` : ''}
      <div class="card-meta"><span class="grow">${esc(report.areas?.name ?? '')}${loc} • ${esc(formatDate(report.incident_date))}</span></div>
      <a class="btn ${lateDays ? 'btn-danger' : 'btn-secondary'} btn-sm" href="#/laporan/${esc(report.id)}${lateDays ? '?aksi=diproses' : ''}">${lateDays ? 'Proses Sekarang (Prioritas)' : 'Tindak Lanjuti'}</a>
    </article>`;
}
