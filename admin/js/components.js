import { icon } from '../../shared/js/icons.js';
import { esc, formatDate, todayISO } from '../../shared/js/helpers.js';
import { badgeCategory, badgePinned, announcementBanner } from '../../shared/js/components.js';

/** Kartu pengumuman versi pengurus: banner visual/foto, tombol Sematkan (Pin), Edit & Hapus, label "Kedaluwarsa". */
export function adminAnnouncementCard(item) {
  const expired = item.expires_at && item.expires_at < todayISO();
  const expText = item.expires_at ? ` • Berlaku s/d ${esc(formatDate(item.expires_at))}` : '';
  return `
    <article class="news-card">
      ${announcementBanner(item)}
      <div class="news-body">
        <div class="card-top">
          <span class="badge-group">${badgeCategory(item.category)}${badgePinned(item.is_pinned)}${expired ? '<span class="badge badge-expired">Kedaluwarsa</span>' : ''}</span>
          <span class="meta-small">Diterbitkan ${esc(formatDate(item.created_at))}</span>
        </div>
        <h3 class="card-title">${esc(item.title)}</h3>
        <p class="card-excerpt">${esc(item.body.replace(/\s+/g, ' '))}</p>
        <div class="meta-small mt-8">Pelaksanaan: <strong>${esc(formatDate(item.event_date ?? item.created_at))}</strong>${expText}</div>
        <div class="card-actions wrap">
          <button type="button" class="act act-pin${item.is_pinned ? ' active' : ''}" data-pin="${esc(item.id)}" data-pinned="${item.is_pinned ? '1' : '0'}">${icon.bookmark(16)} ${item.is_pinned ? 'Lepas Pin Beranda' : 'Pin ke Beranda'}</button>
          <a class="act act-edit" href="#/informasi/${esc(item.id)}/edit">${icon.pencil()} Edit</a>
          <button type="button" class="act act-delete" data-delete="${esc(item.id)}">${icon.trash()} Hapus</button>
        </div>
      </div>
    </article>`;
}

/** Bottom sheet konfirmasi hapus (dipakai untuk pengumuman & kontak darurat). */
export function deleteSheet({
  title = 'Yakin ingin menghapus pengumuman ini?',
  text = 'Pengumuman tidak lagi tampil di papan informasi warga.',
} = {}) {
  return `
    <div class="sheet-overlay" id="delete-sheet" hidden>
      <div class="sheet" role="alertdialog" aria-modal="true" aria-labelledby="del-title" aria-describedby="del-text">
        <div class="sheet-handle"></div>
        <div class="danger-ring">${icon.trash(30)}</div>
        <h2 id="del-title" class="text-center">${esc(title)}</h2>
        <p id="del-text" class="text-center">${esc(text)}</p>
        <div id="del-error" role="alert"></div>
        <button class="btn btn-danger" type="button" id="del-confirm">Hapus</button>
        <button class="btn btn-secondary" type="button" id="del-cancel">Batal</button>
      </div>
    </div>`;
}
