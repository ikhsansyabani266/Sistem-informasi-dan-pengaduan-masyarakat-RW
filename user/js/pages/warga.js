import { api } from '../../../shared/js/api.js';
import {
  esc, buildHash, formatDate, formatDateFull, formatDateLong, greeting, todayISO, sanitizeSearch, photoUrl,
  parseListParams as listParams, PAGE_SIZE, STATUS_LABELS, REPORT_CATEGORY_LABELS, ANNOUNCEMENT_CATEGORY_LABELS,
} from '../../../shared/js/helpers.js';
import { icon } from '../../../shared/js/icons.js';
import {
  badgeStatus, badgePinned, reportCard, announcementCard, announcementBanner, emergencyContactCard,
  searchBar, chips, emptyState, pagination, timeline,
  categorySheet, mountCategorySheet, dateSheet, mountDateSheet,
} from '../../../shared/js/components.js';

const STATUS_OPTIONS = [['', 'Semua'], ...Object.entries(STATUS_LABELS)];
const REPORT_CATEGORY_OPTIONS = Object.entries(REPORT_CATEGORY_LABELS);
const ANNOUNCEMENT_CATEGORY_OPTIONS = [['', 'Semua'], ...Object.entries(ANNOUNCEMENT_CATEGORY_LABELS)];

const notFound = () => ({
  header: { title: 'Halaman tidak ditemukan', back: '#/' },
  nav: null,
  html: emptyState({
    title: 'Halaman tidak ditemukan',
    text: 'Data yang Anda cari tidak ada atau sudah tidak berlaku.',
    actionHref: '#/', actionLabel: 'Kembali ke Beranda',
  }),
});

/* ───────── Warga/01-Beranda (Informasi Penting/Di-pin) ───────── */
export async function beranda() {
  const [statsRes, annRes] = await Promise.all([
    api.get('reports.php', { action: 'stats' }),
    api.get('announcements.php', { is_pinned: 1, limit: 5 }),
  ]);
  const s = statsRes.data;

  return {
    header: { title: 'RW Peduli', subtitle: 'Lingkungan nyaman, warga berdaya' },
    nav: 'beranda',
    fab: { href: '#/pengaduan/baru', label: 'Lapor' },
    html: `
      <section class="hero">
        <small>${greeting()}, Warga!</small>
        <h2>Lingkungan baik, dimulai dari kita.</h2>
        <p>Ada masalah di sekitar Anda?</p>
        <a class="btn btn-light" href="#/pengaduan/baru">Buat Pengaduan</a>
        <a class="btn btn-dark" href="#/pengaduan">Lihat Semua Laporan</a>
      </section>
      <section class="stats section-gap" aria-label="Ringkasan laporan">
        <div class="stat"><div class="stat-row"><span class="stat-num">${s.total}</span><span class="ico">${icon.home()}</span></div><div class="stat-label">Total Laporan</div></div>
        <div class="stat"><div class="stat-row"><span class="stat-num stat-diproses">${s.diproses}</span><span class="ico">${icon.calendar()}</span></div><div class="stat-label">Sedang Diproses</div></div>
        <div class="stat"><div class="stat-row"><span class="stat-num stat-selesai">${s.selesai}</span><span class="ico">${icon.check()}</span></div><div class="stat-label">Sudah Selesai</div></div>
      </section>
      <div class="section-title"><h2>Informasi Penting</h2><a href="#/informasi">Lihat semua berita</a></div>
      <div class="cards">${annRes.data.map(announcementCard).join('') || '<p class="meta-small">Belum ada berita penting yang disematkan. <a href="#/informasi" class="link-primary">Buka Papan Informasi</a> untuk melihat seluruh berita warga.</p>'}</div>
      <footer class="admin-portal-foot">
        <a href="../admin/index.html#/login" title="Portal Pengurus RW">${icon.shield(13)}<span>Portal Pengurus RW</span></a>
      </footer>`,
  };
}

/* ───────── Warga/02-Daftar-Pengaduan (+02a, 02b, 02c) ───────── */
export async function pengaduanDaftar(_params, query) {
  const f = listParams(query, { statuses: Object.keys(STATUS_LABELS), categories: Object.keys(REPORT_CATEGORY_LABELS) });
  const { data: rows, count: total } = await api.get('reports.php', {
    q: f.q, status: f.status, kategori: f.kategori, tanggal: f.tanggal, page: f.page, limit: PAGE_SIZE,
  });

  const path = '/pengaduan';
  const base = { q: f.q, status: f.status, kategori: f.kategori, tanggal: f.tanggal };
  const catLabel = REPORT_CATEGORY_LABELS[f.kategori];
  const dateLabel = f.tanggal ? formatDate(f.tanggal) : '';
  const suffixParts = [];
  if (catLabel) suffixParts.push(`Kategori: ${esc(catLabel)}`);
  if (dateLabel) suffixParts.push(`Tanggal: ${esc(dateLabel)}`);
  const countText = `${total} laporan${suffixParts.length ? ` • ${suffixParts.join(' • ')}` : ' warga'}`;

  const body = rows.length
    ? `<div class="cards grid-2">${rows.map(reportCard).join('')}</div>${pagination({ path, query: base, page: f.page, totalPages: Math.ceil(total / PAGE_SIZE) })}`
    : emptyState({
      title: 'Belum ada laporan<br>yang cocok',
      text: 'Coba kata kunci lain atau ubah filter pencarian Anda.',
      actionHref: '#/pengaduan', actionLabel: 'Reset Pencarian',
    });

  return {
    header: { title: 'Pengaduan', subtitle: 'Pantau laporan lingkungan kita' },
    nav: 'pengaduan',
    fab: { href: '#/pengaduan/baru', label: 'Lapor' },
    html: `
      <form id="filter-form" class="stack">
        ${searchBar({ value: f.q, placeholder: 'Cari laporan atau lokasi' })}
        ${chips({ path, options: STATUS_OPTIONS, current: f.status, param: 'status', query: base })}
        <div class="filter-row">
          <button type="button" class="btn btn-secondary" data-open-sheet>${catLabel ? `Kategori: ${esc(catLabel)}` : 'Filter Kategori'}</button>
          <button type="button" class="btn btn-secondary" data-open-date-sheet>${icon.calendar(18)}<span>${dateLabel ? esc(dateLabel) : 'Filter Tanggal'}</span></button>
        </div>
      </form>
      <p class="result-count">${countText}</p>
      ${body}
      ${categorySheet({ options: [['', 'Semua Kategori'], ...REPORT_CATEGORY_OPTIONS], current: f.kategori })}
      ${dateSheet({ current: f.tanggal, max: todayISO() })}`,
    mount(root) {
      root.querySelector('#filter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        location.hash = buildHash(path, { ...base, q: sanitizeSearch(new FormData(e.target).get('q')) });
      });
      mountCategorySheet(root, (kategori) => { location.hash = buildHash(path, { ...base, kategori }); });
      mountDateSheet(root, (tanggal) => { location.hash = buildHash(path, { ...base, tanggal }); });
    },
  };
}

/* ───────── Warga/04-Detail-Pengaduan (+04a) ───────── */
export async function pengaduanDetail({ code }) {
  if (!/^LP-\d{4}-\d{4,}$/.test(code)) return notFound();
  const { report, updates } = await api.get('reports.php', { action: 'detail', code });
  if (!report) return notFound();

  const photo = photoUrl(report.photo_path);
  return {
    header: { title: 'Detail Pengaduan', back: '#/pengaduan' },
    nav: null,
    html: `
      <div class="id-row">${badgeStatus(report.status)}<span>#${esc(report.code)}</span></div>
      <h2 class="detail-title">${esc(report.title)}</h2>
      <div class="info-box">
        <div class="info-line">${icon.pin()}<span>${esc(REPORT_CATEGORY_LABELS[report.category])} • ${esc(report.areas?.name)}</span></div>
        <div class="info-line">${icon.pin()}<span>${esc(report.location_detail)}</span></div>
        <div class="info-line">${icon.calendar()}<span>${esc(formatDateFull(report.incident_date))}</span></div>
      </div>
      ${photo ? `<img class="photo" src="${esc(photo)}" alt="Foto laporan: ${esc(report.title)}">` : ''}
      <h3 class="h3">Deskripsi masalah</h3>
      <p class="m-0 mb-8 pre-line">${esc(report.description)}</p>
      <p class="meta-small text-14">Dilaporkan oleh ${esc(report.reporter_name)}</p>
      <h3 class="h3">Riwayat Tindak Lanjut</h3>
      ${timeline(updates)}`,
  };
}

/* ───────── Warga/05-Papan-Informasi ───────── */
export async function informasiDaftar(_params, query) {
  const f = listParams(query, { categories: Object.keys(ANNOUNCEMENT_CATEGORY_LABELS) });
  const { data: rows, count: total } = await api.get('announcements.php', {
    q: f.q, kategori: f.kategori, tanggal: f.tanggal, page: f.page, limit: PAGE_SIZE,
  });

  const path = '/informasi';
  const base = { q: f.q, kategori: f.kategori, tanggal: f.tanggal };
  const dateLabel = f.tanggal ? formatDate(f.tanggal) : '';
  const body = rows.length
    ? `<div class="cards grid-2">${rows.map(announcementCard).join('')}</div>${pagination({ path, query: base, page: f.page, totalPages: Math.ceil(total / PAGE_SIZE) })}`
    : emptyState({
      title: 'Belum ada pengumuman<br>yang cocok',
      text: 'Coba kata kunci lain atau pilih kategori berbeda.',
      actionHref: '#/informasi', actionLabel: 'Reset Pencarian',
    });

  return {
    header: { title: 'Informasi Warga', subtitle: 'Pengumuman resmi dari pengurus RW' },
    nav: 'informasi',
    html: `
      <form id="filter-form" class="stack">
        ${searchBar({ value: f.q, placeholder: 'Cari informasi warga' })}
        ${chips({ path, options: ANNOUNCEMENT_CATEGORY_OPTIONS, current: f.kategori, param: 'kategori', query: base })}
        <button type="button" class="btn btn-secondary" data-open-date-sheet>${icon.calendar(18)}<span>${dateLabel ? `Tanggal Pelaksanaan: ${esc(dateLabel)}` : 'Filter Tanggal Pelaksanaan'}</span></button>
      </form>
      <p class="result-count">${total} pengumuman aktif${dateLabel ? ` • Tanggal: ${esc(dateLabel)}` : ''}</p>
      ${body}
      ${dateSheet({ current: f.tanggal, subtitle: 'Pilih tanggal pelaksanaan kegiatan/pengumuman.' })}`,
    mount(root) {
      root.querySelector('#filter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        location.hash = buildHash(path, { ...base, q: sanitizeSearch(new FormData(e.target).get('q')) });
      });
      mountDateSheet(root, (tanggal) => { location.hash = buildHash(path, { ...base, tanggal }); });
    },
  };
}

/** Isi pengumuman: baris berawalan "• " / "- " menjadi daftar, sisanya paragraf. */
function renderBody(body) {
  const out = [];
  let list = [];
  const flush = () => { if (list.length) { out.push(`<ul>${list.join('')}</ul>`); list = []; } };
  for (const raw of body.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    if (/^[•-]\s+/.test(line)) list.push(`<li>${esc(line.replace(/^[•-]\s+/, ''))}</li>`);
    else { flush(); out.push(`<p>${esc(line)}</p>`); }
  }
  flush();
  return out.join('');
}

/* ───────── Warga/06-Detail-Pengumuman ───────── */
export async function informasiDetail({ id }) {
  if (!/^\d+$/.test(id)) return notFound();
  const { data: item } = await api.get('announcements.php', { action: 'detail', id });
  if (!item) return notFound(); // kedaluwarsa atau tidak ada → 404

  return {
    header: { title: 'Detail Pengumuman', back: '#/informasi' },
    nav: null,
    html: `
      <div class="kicker-row"><span class="kicker">${esc(ANNOUNCEMENT_CATEGORY_LABELS[item.category])}</span>${badgePinned(item.is_pinned)}</div>
      <h2 class="detail-title mt-8">${esc(item.title)}</h2>
      <p class="meta-small text-14">Diterbitkan ${esc(formatDateFull(item.created_at.slice(0, 10)))}</p>
      ${announcementBanner(item, { hero: true })}
      <div class="info-box soft">
        <div class="info-line">${icon.calendar()}<strong>Pelaksanaan: ${esc(formatDateLong(item.event_date))}</strong></div>
        ${item.expires_at ? `<div class="info-line mt-8"><span>Berlaku hingga ${esc(formatDate(item.expires_at))}</span></div>` : ''}
      </div>
      <div class="prose mt-20">${renderBody(item.body)}</div>
      <a class="btn btn-secondary mt-12" href="#/informasi">Kembali ke Papan Informasi</a>`,
  };
}

export { notFound };

/* ───────── Warga/07-Kontak-Darurat ───────── */
export async function kontakDarurat(_params, query) {
  const q = sanitizeSearch(query.get('q'));
  const { data } = await api.get('contacts.php', { q });

  const body = data.length
    ? `<div class="contact-list">${data.map(emergencyContactCard).join('')}</div>`
    : emptyState({
      title: 'Kontak tidak ditemukan',
      text: 'Coba kata kunci lain untuk mencari layanan darurat.',
      actionHref: '#/kontak', actionLabel: 'Reset Pencarian',
    });

  return {
    header: { title: 'Kontak Darurat', subtitle: 'Nomor darurat & bantuan cepat warga' },
    nav: 'kontak',
    html: `
      <form id="filter-form" class="stack">
        ${searchBar({ value: q, placeholder: 'Cari pemadam, ambulans, rumah sakit, PPSU…' })}
      </form>
      <div class="info-box soft my-14">
        Gunakan tombol <strong>Telepon</strong> untuk panggilan darurat langsung atau <strong>WA</strong> untuk mengirim pesan lokasi kejadian.
      </div>
      ${body}`,
    mount(root) {
      root.querySelector('#filter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        location.hash = buildHash('/kontak', { q: sanitizeSearch(new FormData(e.target).get('q')) });
      });
    },
  };
}
