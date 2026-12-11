import { icon } from './icons.js';
import {
  esc, buildHash, formatDate, formatDateTime, photoUrl, overdueDays, TEMPLATE_MENUNGGU,
  STATUS_LABELS, REPORT_CATEGORY_LABELS, ANNOUNCEMENT_CATEGORY_LABELS,
} from './helpers.js';

const CATEGORY_ART = {
  kerja_bakti: (s = 34) => icon.leaf(s),
  keamanan: (s = 34) => icon.shield(s),
  sosial: (s = 34) => icon.heart(s),
  umum: (s = 34) => icon.megaphone(s),
};

export function announcementBanner(item, { hero = false } = {}) {
  const photo = photoUrl(item.photo_path);
  const cat = esc(item.category || 'umum');
  const artFn = CATEGORY_ART[item.category] ?? CATEGORY_ART.umum;
  if (hero) {
    return photo
      ? `<div class="news-hero"><img src="${esc(photo)}" alt="Gambar pengumuman: ${esc(item.title)}"></div>`
      : `<div class="news-hero news-banner-${cat}"><div class="news-art">${artFn(42)}</div></div>`;
  }
  const datePill = `<span class="news-date-pill">${icon.calendar(14)}<span>Pelaksanaan: ${esc(formatDate(item.event_date ?? item.created_at))}</span></span>`;
  return photo
    ? `<div class="news-banner has-photo"><img src="${esc(photo)}" alt="${esc(item.title)}" loading="lazy">${datePill}</div>`
    : `<div class="news-banner news-banner-${cat}">${datePill}<div class="news-art">${artFn(34)}</div></div>`;
}

export const badgeStatus = (status) =>
  `<span class="badge badge-${esc(status)}">${esc(STATUS_LABELS[status] ?? status)}</span>`;

export const badgeCategory = (category) =>
  `<span class="badge badge-${esc(category)}">${esc(ANNOUNCEMENT_CATEGORY_LABELS[category] ?? category)}</span>`;

export const badgePinned = (isPinned) =>
  isPinned ? `<span class="badge badge-pinned">${icon.bookmark(12)} Penting</span>` : '';

export const badgeOverdue = (days) =>
  days > 0 ? `<span class="badge badge-overdue">${icon.clock(12)} Terlewat ${days} hari</span>` : '';

export function reportCard(report, { href, showDetails = false } = {}) {
  const loc = report.location_detail ? ` (${esc(report.location_detail)})` : '';
  const lateDays = showDetails ? overdueDays(report) : 0;
  const photo = photoUrl(report.photo_path);
  const photoTag = report.photo_path
    ? `<span class="badge badge-umum badge-icon">${icon.camera(12)} Foto</span>`
    : '';
  const photoThumb = photo
    ? `<div class="card-thumb"><img src="${esc(photo)}" alt="Ilustrasi lingkungan: ${esc(report.title)}" loading="lazy"></div>`
    : '';
  const extra = showDetails && (report.reporter_name || report.description)
    ? `<p class="card-excerpt mb-8">${esc(report.description ?? '')}</p>
       ${report.reporter_name ? `<div class="meta-small mb-6">Pelapor: <strong>${esc(report.reporter_name)}</strong></div>` : ''}`
    : '';
  return `
    <a class="card${lateDays ? ' is-overdue' : ''}" href="${esc(href ?? `#/pengaduan/${report.code}`)}">
      <div class="card-top">
        <span class="badge-group">${badgeStatus(report.status)}${badgeOverdue(lateDays)}${photoTag}</span>
        <span class="meta-small">#${esc(report.code)} • ${esc(REPORT_CATEGORY_LABELS[report.category] ?? '')}</span>
      </div>
      ${photoThumb}
      <h3 class="card-title">${esc(report.title)}</h3>
      ${extra}
      <div class="card-meta">
        <span class="grow">${esc(report.areas?.name ?? '')}${loc} • ${esc(formatDate(report.incident_date))}</span>
        <span class="chev">${icon.chevron()}</span>
      </div>
    </a>`;
}

export function announcementCard(item) {
  return `
    <a class="news-card" href="#/informasi/${esc(item.id)}">
      ${announcementBanner(item)}
      <div class="news-body">
        <div class="card-top">
          <span class="badge-group">${badgeCategory(item.category)}${badgePinned(item.is_pinned)}</span>
          <span class="meta-small">Diterbitkan ${esc(formatDate(item.created_at))}</span>
        </div>
        <h3 class="card-title">${esc(item.title)}</h3>
        <p class="card-excerpt">${esc(item.body.replace(/\s+/g, ' '))}</p>
        <div class="news-foot">
          <span>Baca selengkapnya ${icon.arrowRight(15)}</span>
        </div>
      </div>
    </a>`;
}

/** Normalisasi nomor WhatsApp: hanya menerima bagian nomor seluler (08... / 628... / +628...); kembalikan '' jika tidak ada. */
export function normalizeWa(raw) {
  const parts = String(raw ?? '').split('/').map((s) => s.trim()).filter(Boolean);
  const mobile = parts.find((p) => /^(08|\+?628)/.test(p.replace(/[^\d+]/g, '')));
  if (!mobile) return '';
  const digits = mobile.replace(/\D/g, '');
  if (!digits) return '';
  return digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
}

/** Kartu Direktori Kontak Darurat RW (Tap-to-Call & WhatsApp). */
export function emergencyContactCard(c) {
  const firstPhone = String(c.phone ?? '').split('/')[0];
  const tel = firstPhone.replace(/[^\d+]/g, '');
  const wa = normalizeWa(c.whatsapp || firstPhone);
  return `
    <article class="contact-card" title="${esc(c.name)} — ${esc(c.role)} (${esc(c.phone)})">
      <div class="contact-info">
        <strong>${esc(c.name)}</strong>
        <span class="role">${esc(c.role)}</span>
        <span class="num">${esc(c.phone)}</span>
      </div>
      <div class="contact-actions">
        <a class="btn-call" href="tel:${esc(tel)}" aria-label="Telepon ${esc(c.name)}">${icon.phone(15)}<span>Telepon</span></a>
        ${wa ? `<a class="btn-wa" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener" aria-label="WhatsApp ${esc(c.name)}">${icon.chat(15)}<span>WA</span></a>` : ''}
      </div>
    </article>`;
}

export function searchBar({ name = 'q', value = '', placeholder }) {
  return `
    <div class="search">
      ${icon.search()}
      <label class="sr-only" for="search-${name}">${esc(placeholder)}</label>
      <input id="search-${name}" type="search" name="${name}" value="${esc(value)}" placeholder="${esc(placeholder)}" maxlength="100" autocomplete="off">
    </div>`;
}

/** options: [[nilai, label], ...]; setiap chip adalah tautan yang mempertahankan query lain. */
export function chips({ path, options, current, param, query }) {
  const items = options.map(([value, label]) => {
    const href = buildHash(path, { ...query, [param]: value, page: 1 });
    const active = value === current ? ' active' : '';
    return `<a class="chip${active}" href="${esc(href)}"${active ? ' aria-current="true"' : ''}>${esc(label)}</a>`;
  });
  return `<div class="chips" role="group">${items.join('')}</div>`;
}

export function emptyState({ title, text, actionHref, actionLabel }) {
  return `
    <div class="empty">
      <div class="ring">${icon.search(36)}</div>
      <h2>${title}</h2>
      <p>${text}</p>
      ${actionHref ? `<a class="btn btn-secondary" href="${esc(actionHref)}">${esc(actionLabel)}</a>` : ''}
    </div>`;
}

export function pagination({ path, query, page, totalPages }) {
  if (totalPages <= 1) return '';
  const prev = page > 1
    ? `<a class="btn btn-secondary" href="${esc(buildHash(path, { ...query, page: page - 1 }))}">Sebelumnya</a>`
    : '<span></span>';
  const next = page < totalPages
    ? `<a class="btn btn-secondary" href="${esc(buildHash(path, { ...query, page: page + 1 }))}">Berikutnya</a>`
    : '<span></span>';
  return `<nav class="pager" aria-label="Halaman">${prev}<span>Halaman ${page} dari ${totalPages}</span>${next}</nav>`;
}

export function timeline(updates) {
  const stages = [
    {
      status: 'menunggu',
      pendingSub: 'Menunggu tindak lanjut',
      pendingNote: TEMPLATE_MENUNGGU,
    },
    {
      status: 'diproses',
      pendingSub: 'Menunggu tindak lanjut',
      pendingNote: 'Petugas akan dijadwalkan setelah peninjauan.',
    },
    {
      status: 'selesai',
      pendingSub: 'Belum selesai',
      pendingNote: 'Konfirmasi penyelesaian akan muncul di sini.',
    },
  ];
  const steps = stages.map((stage) => {
    const entries = updates.filter((u) => u.status === stage.status);
    const latest = entries[entries.length - 1];
    const sub = latest ? formatDateTime(latest.created_at) : stage.pendingSub;
    const note = stage.status === 'menunggu'
      ? TEMPLATE_MENUNGGU
      : (latest ? (latest.note || '') : stage.pendingNote);
    const photo = latest && stage.status !== 'menunggu' ? photoUrl(latest.photo_path) : null;
    const photoHtml = photo
      ? `<a class="tl-photo-link" href="${esc(photo)}" target="_blank" rel="noopener">
           <img class="tl-photo" src="${esc(photo)}" alt="Foto bukti tahap ${esc(STATUS_LABELS[stage.status])}" loading="lazy">
         </a>`
      : '';
    const contentHtml = latest
      ? `<div class="tl-box tl-box-${stage.status}">
           ${note ? `<p>${esc(note)}</p>` : ''}
           ${photoHtml}
         </div>`
      : `<p>${esc(note)}</p>`;
    return `
      <li class="tl-step${latest ? ' reached' : ''}">
        <div class="tl-mark"><span class="tl-dot"></span><span class="tl-line"></span></div>
        <div class="tl-body">
          <strong>${esc(STATUS_LABELS[stage.status])}</strong>
          <span class="when">${esc(sub)}</span>
          ${contentHtml}
        </div>
      </li>`;
  });
  return `<ol class="timeline">${steps.join('')}</ol>`;
}

/** items: [{ key, label, href, icon, method? }]; dipakai nav Warga dan nav Pengurus. */
export function bottomNav(items, active) {
  const html = items.map((item) => {
    const isActive = item.key === active;
    const attrs = `class="nav-item${isActive ? ' active' : ''}"${isActive ? ' aria-current="page"' : ''}`;
    const inner = `${item.icon(22)}<span>${esc(item.label)}</span>`;
    return item.action
      ? `<button type="button" ${attrs} data-action="${esc(item.action)}">${inner}</button>`
      : `<a ${attrs} href="${esc(item.href)}">${inner}</a>`;
  });
  return `<nav class="bottom-nav" aria-label="Navigasi utama">${html.join('')}</nav>`;
}

/** Field form. type: text | date | select | textarea. Pesan error dikosongkan lewat setFieldError. */
export function field({ label, name, type = 'text', required = false, placeholder = '', options = [], value = '', max = '', maxlength = '' }) {
  const id = `f-${name}`;
  const common = `id="${id}" name="${name}" aria-describedby="${id}-error"${required ? ' aria-required="true"' : ''}`;
  let control;
  if (type === 'select') {
    control = `<select ${common}><option value="">${esc(placeholder || 'Pilih')}</option>${options.map(([v, l]) => `<option value="${esc(v)}"${String(v) === String(value) ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
  } else if (type === 'textarea') {
    control = `<textarea ${common} placeholder="${esc(placeholder)}" maxlength="${maxlength}">${esc(value)}</textarea>`;
  } else {
    control = `<input ${common} type="${type}" value="${esc(value)}" placeholder="${esc(placeholder)}"${max ? ` max="${max}"` : ''}${maxlength ? ` maxlength="${maxlength}"` : ''}>`;
  }
  return `<div class="field" data-field="${name}"><label for="${id}">${esc(label)}${required ? ' <span class="req">*</span>' : ''}</label>${control}<p class="field-error" id="${id}-error" role="alert"></p></div>`;
}

export function setFieldError(root, name, message) {
  const wrap = root.querySelector(`[data-field="${name}"]`);
  if (!wrap) return;
  wrap.classList.toggle('invalid', Boolean(message));
  wrap.querySelector('.field-error').textContent = message || '';
  wrap.querySelector('input, select, textarea')?.setAttribute('aria-invalid', message ? 'true' : 'false');
}

export const fab = ({ href, label }) =>
  `<a class="fab" href="${esc(href)}">${icon.plus()}<span>${esc(label)}</span></a>`;

export function pageHeader({ title, subtitle, back }) {
  if (back) {
    return `<header class="page-header has-back">
      <a class="back-btn" href="${esc(back)}" aria-label="Kembali">${icon.back()}</a>
      <h1>${esc(title)}</h1>
    </header>`;
  }
  return `<header class="page-header"><h1>${esc(title)}</h1>${subtitle ? `<p>${esc(subtitle)}</p>` : ''}</header>`;
}

export function categorySheet({ options, current, subtitle = 'Pilih masalah lingkungan.' }) {
  const rows = options.map(([value, label]) => `
    <label class="radio-row">
      <input type="radio" name="kategori" value="${esc(value)}"${value === current ? ' checked' : ''}>
      <span class="dot">${icon.checkMark(12)}</span><span>${esc(label)}</span>
    </label>`).join('');
  return `
    <div class="sheet-overlay" id="category-sheet" hidden>
      <form class="sheet" id="category-form" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
        <div class="sheet-handle"></div>
        <h2 id="sheet-title">Filter Kategori</h2>
        <p>${esc(subtitle)}</p>
        ${rows}
        <button class="btn" type="submit">Terapkan Filter</button>
        <button class="btn btn-secondary" type="button" data-close>Batal</button>
      </form>
    </div>`;
}

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Helper bersama untuk memasang focus trap (Tab/Shift+Tab berputar di dalam sheet),
 * tombol Esc, klik overlay, dan mengembalikan fokus ke pemicu saat bottom sheet ditutup.
 */
export function bindSheetTrap(overlay, { initialFocus } = {}) {
  let triggerEl = null;

  const getFocusables = () => [...overlay.querySelectorAll(FOCUSABLE_SELECTOR)]
    .filter((el) => !el.closest('[hidden]'));

  const close = () => {
    if (overlay.hidden) return;
    overlay.hidden = true;
    triggerEl?.focus?.();
  };

  const open = (opener) => {
    triggerEl = opener ?? document.activeElement;
    overlay.hidden = false;
    const first = (typeof initialFocus === 'function' ? initialFocus() : null) ?? getFocusables()[0];
    first?.focus?.();
  };

  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });

  document.addEventListener('keydown', function onKey(e) {
    if (!document.body.contains(overlay)) {
      document.removeEventListener('keydown', onKey);
      return;
    }
    if (overlay.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === 'Tab') {
      const items = getFocusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || !overlay.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !overlay.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  return { open, close };
}

/** Pasang perilaku buka/tutup bottom sheet; onApply menerima nilai radio terpilih. */
export function mountCategorySheet(root, onApply) {
  const overlay = root.querySelector('#category-sheet');
  const form = root.querySelector('#category-form');
  const openBtn = root.querySelector('[data-open-sheet]');
  if (!overlay || !form || !openBtn) return;

  const sheet = bindSheetTrap(overlay, {
    initialFocus: () => form.querySelector('input:checked, input'),
  });
  openBtn.addEventListener('click', () => sheet.open(openBtn));
  form.querySelector('[data-close]').addEventListener('click', sheet.close);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    onApply(new FormData(form).get('kategori') ?? '');
  });
}

export function dateSheet({ current, max, subtitle = 'Pilih tanggal kejadian laporan.' }) {
  return `
    <div class="sheet-overlay" id="date-sheet" hidden>
      <form class="sheet" id="date-form" role="dialog" aria-modal="true" aria-labelledby="date-sheet-title">
        <div class="sheet-handle"></div>
        <h2 id="date-sheet-title">Filter Tanggal</h2>
        <p>${esc(subtitle)}</p>
        <div class="field mb-8">
          <label for="f-filter-date">Tanggal Kejadian</label>
          <input id="f-filter-date" type="date" name="tanggal" value="${esc(current)}"${max ? ` max="${esc(max)}"` : ''}>
        </div>
        <button class="btn" type="submit">Terapkan Tanggal</button>
        ${current ? '<button class="btn btn-secondary" type="button" data-reset-date>Semua Tanggal</button>' : ''}
        <button class="btn btn-secondary" type="button" data-close-date>Batal</button>
      </form>
    </div>`;
}

/** Pasang perilaku buka/tutup bottom sheet Filter Tanggal; onApply menerima string 'YYYY-MM-DD' atau ''. */
export function mountDateSheet(root, onApply) {
  const overlay = root.querySelector('#date-sheet');
  const form = root.querySelector('#date-form');
  const openBtn = root.querySelector('[data-open-date-sheet]');
  if (!overlay || !form || !openBtn) return;

  const sheet = bindSheetTrap(overlay, {
    initialFocus: () => form.querySelector('#f-filter-date'),
  });
  openBtn.addEventListener('click', () => sheet.open(openBtn));
  form.querySelector('[data-close-date]').addEventListener('click', sheet.close);
  form.querySelector('[data-reset-date]')?.addEventListener('click', () => onApply(''));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    onApply(new FormData(form).get('tanggal') ?? '');
  });
}
