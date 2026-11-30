import { supabase } from '../../../shared/js/supabase.js';
import {
  esc, greeting, todayISO, formatDate, formatDateLong, overdueDays, OVERDUE_DAYS, REPORT_CATEGORY_LABELS,
} from '../../../shared/js/helpers.js';
import { icon } from '../../../shared/js/icons.js';
import { getAdmin } from '../auth.js';
import { adminReportCard } from '../nav.js';

/** Grafik batang horizontal + persentase tanpa library (CSS murni). */
function barChart(rows, labelFn) {
  const sum = rows.reduce((acc, r) => acc + Number(r.total), 0);
  const max = Math.max(1, ...rows.map((r) => Number(r.total)));
  return rows.map((r) => {
    const total = Number(r.total);
    const pct = sum > 0 ? Math.round((total / sum) * 100) : 0;
    const label = labelFn(r);
    return `
      <div class="bar-row">
        <span class="bar-label">${esc(label)}</span>
        <div class="bar-track" role="img" aria-label="${esc(label)}: ${total} laporan (${pct}%)">
          <div class="bar-fill" style="width:${(total / max) * 100}%"></div>
        </div>
        <span class="bar-value">${total} <small class="meta-small">(${pct}%)</small></span>
      </div>`;
  }).join('');
}

/** Kotak pemberitahuan prioritas untuk laporan berstatus Menunggu yang sudah terlewat > 2 hari. */
function priorityAlertBox(overdueList) {
  if (!overdueList.length) return '';
  const items = overdueList.map((r) => {
    const days = overdueDays(r);
    return `
      <div class="priority-item">
        <div class="priority-info">
          <strong>#${esc(r.code)} • ${esc(r.title)}</strong>
          <span>${esc(r.areas?.name ?? '')} • Pelapor: ${esc(r.reporter_name)} • Terlewat ${days} hari (${esc(formatDate(r.incident_date))})</span>
        </div>
        <a class="priority-btn" href="#/laporan/${esc(r.id)}?aksi=diproses">Langsung Proses ${icon.arrowRight(14)}</a>
      </div>`;
  }).join('');
  return `
    <section class="priority-alert" role="alert" aria-label="Pemberitahuan laporan prioritas">
      <div class="priority-head">
        ${icon.alert(22)}
        <div>
          <strong>Prioritas: ${overdueList.length} laporan menunggu lebih dari ${OVERDUE_DAYS} hari!</strong>
          <p>Segera tindak lanjuti laporan berikut agar keluhan warga tidak tertunda terlalu lama.</p>
        </div>
      </div>
      <div class="priority-list">${items}</div>
    </section>`;
}

/* ───────── Admin/08-Dashboard ───────── */
export async function dashboard() {
  const admin = await getAdmin();
  const [statsRes, catRes, areaRes, waitingRes, contactRes] = await Promise.all([
    supabase.rpc('get_report_stats'),
    supabase.rpc('get_category_stats'),
    supabase.rpc('get_area_stats'),
    supabase.from('reports')
      .select('id,code,reporter_name,title,category,location_detail,description,photo_path,status,incident_date,created_at,areas(name)')
      .eq('status', 'menunggu').order('incident_date', { ascending: true }).order('created_at', { ascending: true }),
    supabase.from('emergency_contacts').select('id,name,role,phone,whatsapp').order('sort_order', { ascending: true }).order('id', { ascending: true }),
  ]);
  for (const res of [statsRes, catRes, areaRes, waitingRes, contactRes]) if (res.error) throw res.error;
  const s = statsRes.data;

  // Pisahkan atau urutkan laporan menunggu: yang terlewat > 2 hari ditaruh paling atas agar diprioritaskan
  const allWaiting = waitingRes.data;
  const overdueList = allWaiting.filter((r) => overdueDays(r) > 0);
  const prioritizedWaiting = [
    ...overdueList,
    ...allWaiting.filter((r) => overdueDays(r) === 0).reverse(),
  ].slice(0, 5);

  return {
    header: { title: 'Dashboard Pengurus', subtitle: formatDateLong(todayISO()) },
    nav: 'dashboard',
    html: `
      <section class="info-box soft">
        <strong class="text-18">${greeting()}, ${esc(admin.full_name)}</strong>
        <p class="m-0 mt-4">Ada ${s.menunggu} laporan menunggu tindak lanjut Anda${overdueList.length ? ` (<strong>${overdueList.length} laporan terlewat &gt; ${OVERDUE_DAYS} hari</strong>)` : ''}.</p>
      </section>
      ${priorityAlertBox(overdueList)}
      <section class="stats section-gap" aria-label="Ringkasan laporan">
        <div class="stat"><div class="stat-num">${s.total}</div><div class="stat-label">Total Pengaduan</div></div>
        <div class="stat"><div class="stat-num stat-amber">${s.menunggu}</div><div class="stat-label">Belum Ditangani</div></div>
        <div class="stat"><div class="stat-num stat-selesai">${s.selesai}</div><div class="stat-label">Sudah Selesai</div></div>
      </section>
      <div class="section-title"><h2>Laporan per Kategori</h2></div>
      <section class="card chart">${barChart(catRes.data, (r) => REPORT_CATEGORY_LABELS[r.category] ?? r.category)}</section>
      <div class="section-title"><h2>Laporan per RT</h2></div>
      <section class="card chart">${barChart(areaRes.data, (r) => r.area_name)}</section>
      <div class="section-title"><h2>Laporan Menunggu Terbaru (Prioritas Utama)</h2></div>
      <div class="cards grid-2">
        ${prioritizedWaiting.map(adminReportCard).join('') || '<p class="meta-small">Tidak ada laporan yang menunggu. Kerja bagus!</p>'}
      </div>
      <div class="section-title"><h2>Kontak Darurat RW</h2><a href="#/kontak">Kelola kontak</a></div>
      <div class="contact-list">
        ${contactRes.data.map((c) => `
          <div class="contact-card">
            <div class="contact-info">
              <strong>${esc(c.name)}</strong>
              <span class="role">${esc(c.phone)}</span>
            </div>
            <a class="btn-call" href="#/kontak" aria-label="Ubah ${esc(c.name)}">${icon.pencil(14)}</a>
          </div>`).join('')}
      </div>`,
  };
}
