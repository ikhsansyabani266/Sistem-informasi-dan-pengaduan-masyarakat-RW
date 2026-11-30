import { supabase } from '../../../shared/js/supabase.js';
import {
  esc, buildHash, formatDate, parseListParams, sanitizeSearch, setFlash, takeFlash, flashHtml, refreshPage, todayISO, isValidDateISO, photoUrl,
  PAGE_SIZE, ANNOUNCEMENT_CATEGORY_LABELS,
} from '../../../shared/js/helpers.js';
import { icon } from '../../../shared/js/icons.js';
import { convertToWebp, formatBytes, photoErrorMessage, MAX_OUTPUT_BYTES } from '../../../shared/js/image.js';
import { field, setFieldError, searchBar, emptyState, pagination, dateSheet, mountDateSheet, bindSheetTrap } from '../../../shared/js/components.js';
import { getAdmin } from '../auth.js';
import { adminAnnouncementCard, deleteSheet } from '../components.js';

const FORM_FIELDS = ['title', 'category', 'event_date', 'expires_at', 'body'];
const MSG_PUBLISHED = 'Pengumuman berhasil diterbitkan.';
const MSG_UPDATED = 'Pengumuman berhasil diperbarui.';
const MSG_DELETED = 'Pengumuman berhasil dihapus.';

/** Aturan & pesan dari docs/ROUTES.md bagian 3.4 (+ foto WebP opsional). */
export function validateAnnouncement(v, file) {
  const errors = {};
  const len = (s, min, max) => s.length >= min && s.length <= max;
  if (!len(v.title, 5, 150)) errors.title = 'Judul wajib diisi.';
  if (!ANNOUNCEMENT_CATEGORY_LABELS[v.category]) errors.category = 'Kategori wajib dipilih.';
  if (!isValidDateISO(v.event_date)) errors.event_date = 'Tanggal pelaksanaan wajib diisi.';
  if (v.expires_at && (!isValidDateISO(v.expires_at) || (v.event_date && v.expires_at < v.event_date))) {
    errors.expires_at = 'Masa berlaku tidak boleh sebelum tanggal pelaksanaan.';
  }
  if (!len(v.body, 10, 5000)) errors.body = 'Isi pengumuman wajib diisi.';
  if (file && (file.type !== 'image/webp' || file.size > MAX_OUTPUT_BYTES)) {
    errors.photo = 'Foto harus JPG, PNG, atau WEBP dan maksimal 2 MB.';
  }
  return errors;
}

/* ───────── Admin/10-Kelola-Informasi (+10d, 10e, 10f, 10c) ───────── */
export async function informasiDaftar(_params, query) {
  const flash = takeFlash();
  const f = parseListParams(query);
  const from = (f.page - 1) * PAGE_SIZE;

  let req = supabase.from('announcements')
    .select('id,title,category,body,event_date,expires_at,is_pinned,photo_path,created_at', { count: 'exact' })
    .order('is_pinned', { ascending: false }).order('created_at', { ascending: false }).range(from, from + PAGE_SIZE - 1);
  if (f.tanggal) req = req.eq('event_date', f.tanggal);
  if (f.q) req = req.or(`title.ilike.%${f.q}%,body.ilike.%${f.q}%`);

  const [list, active] = await Promise.all([
    req,
    supabase.from('announcements').select('id', { count: 'exact', head: true })
      .or(`expires_at.is.null,expires_at.gte.${todayISO()}`),
  ]);
  if (list.error && list.error.code !== 'PGRST103') throw list.error;
  if (active.error) throw active.error;
  const rows = list.error ? [] : list.data;
  const total = list.error ? 0 : list.count;

  const path = '/informasi';
  const base = { q: f.q, tanggal: f.tanggal };
  const dateLabel = f.tanggal ? formatDate(f.tanggal) : '';
  const body = rows.length
    ? `<div class="cards grid-2">${rows.map(adminAnnouncementCard).join('')}</div>${pagination({ path, query: base, page: f.page, totalPages: Math.ceil(total / PAGE_SIZE) })}`
    : emptyState({ title: 'Belum ada pengumuman<br>yang cocok', text: 'Coba kata kunci lain atau tambahkan pengumuman baru.', actionHref: '#/informasi', actionLabel: 'Reset Pencarian' });

  return {
    header: { title: 'Kelola Informasi', subtitle: 'Sampaikan kabar resmi untuk warga' },
    nav: 'informasi',
    fab: { href: '#/informasi/baru', label: 'Tambah' },
    html: `
      ${flashHtml(flash)}
      <form id="filter-form" class="stack">
        ${searchBar({ value: f.q, placeholder: 'Cari pengumuman' })}
        <button type="button" class="btn btn-secondary" data-open-date-sheet>${icon.calendar(18)}<span>${dateLabel ? `Tanggal: ${esc(dateLabel)}` : 'Filter Tanggal'}</span></button>
      </form>
      <p class="result-count">${active.count} pengumuman aktif${dateLabel ? ` • Tanggal: ${esc(dateLabel)}` : ''}${flash?.tag === 'published' ? ' • Baru diterbitkan' : ''}</p>
      ${body}
      ${dateSheet({ current: f.tanggal, subtitle: 'Pilih tanggal pelaksanaan pengumuman.' })}
      ${deleteSheet()}`,
    mount(root) {
      root.querySelector('#filter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        location.hash = buildHash(path, { ...base, q: sanitizeSearch(new FormData(e.target).get('q')) });
      });
      mountDateSheet(root, (tanggal) => { location.hash = buildHash(path, { ...base, tanggal }); });

      const overlay = root.querySelector('#delete-sheet');
      const confirmBtn = root.querySelector('#del-confirm');
      const errBox = root.querySelector('#del-error');
      let pendingId = null;
      const sheet = bindSheetTrap(overlay, { initialFocus: () => confirmBtn });

      root.querySelectorAll('[data-pin]').forEach((btn) => btn.addEventListener('click', async () => {
        const id = btn.dataset.pin;
        const nextPinned = btn.dataset.pinned !== '1';
        btn.disabled = true;
        const { error } = await supabase.from('announcements').update({ is_pinned: nextPinned }).eq('id', id);
        if (error) { console.error(error); btn.disabled = false; return; }
        setFlash(nextPinned ? 'Berita disematkan ke Beranda Warga.' : 'Semat berita dilepas dari Beranda Warga.');
        refreshPage();
      }));

      root.querySelectorAll('[data-delete]').forEach((btn) => btn.addEventListener('click', () => {
        pendingId = btn.dataset.delete; errBox.innerHTML = '';
        sheet.open(btn);
      }));
      root.querySelector('#del-cancel').addEventListener('click', () => { pendingId = null; sheet.close(); });

      confirmBtn.addEventListener('click', async () => {
        confirmBtn.disabled = true; confirmBtn.textContent = 'Menghapus…';
        const { data, error } = await supabase.from('announcements').delete().eq('id', pendingId).select('id,photo_path');
        confirmBtn.disabled = false; confirmBtn.textContent = 'Hapus';
        if (error || !data?.length) {
          if (error) console.error(error);
          errBox.innerHTML = '<div class="notice error">Pengumuman gagal dihapus. Silakan coba lagi.</div>';
          return;
        }
        if (data[0]?.photo_path) {
          supabase.storage.from('report-photos').remove([data[0].photo_path]);
        }
        setFlash(MSG_DELETED);
        overlay.hidden = true;
        refreshPage();
      });
    },
  };
}

/* ───────── Admin/10a-Tambah-Informasi & 10b-Edit-Informasi (+ Foto WebP Opsional) ───────── */
async function announcementForm(item) {
  const editing = Boolean(item);
  const existingPhoto = photoUrl(supabase, item?.photo_path);

  return {
    header: { title: editing ? 'Edit Informasi' : 'Tambah Informasi', back: '#/informasi' },
    nav: null,
    html: `
      <h2 class="detail-title mt-8">${editing ? 'Perbarui pengumuman' : 'Kabar baik untuk warga'}</h2>
      <p class="hint mb-20">Pastikan informasi sudah benar sebelum diterbitkan.</p>
      <div id="form-alert" role="alert"></div>
      <form id="announcement-form" novalidate>
        ${field({ label: 'Judul', name: 'title', required: true, placeholder: 'Contoh: Jadwal Kerja Bakti', value: item?.title ?? '', maxlength: 150 })}
        ${field({ label: 'Kategori', name: 'category', type: 'select', required: true, placeholder: 'Pilih kategori', options: Object.entries(ANNOUNCEMENT_CATEGORY_LABELS), value: item?.category ?? '' })}
        ${field({ label: 'Tanggal Pelaksanaan', name: 'event_date', type: 'date', required: true, value: item?.event_date ?? '' })}
        ${field({ label: 'Masa Berlaku', name: 'expires_at', type: 'date', value: item?.expires_at ?? '' })}
        <p class="hint hint-tight">Kosongkan jika pengumuman tidak kedaluwarsa.</p>
        ${field({ label: 'Isi Pengumuman', name: 'body', type: 'textarea', required: true, placeholder: 'Tulis isi pengumuman. Awali baris dengan "• " untuk daftar butir.', value: item?.body ?? '', maxlength: 5000 })}
        <label class="check-row" for="f-is_pinned">
          <input id="f-is_pinned" name="is_pinned" type="checkbox" value="1"${item?.is_pinned ? ' checked' : ''}>
          <div>
            <strong>Tampilkan di Beranda Warga (Berita Penting / Di-pin)</strong>
            <span>Centang agar berita ini muncul pada bagian Informasi Penting di halaman utama warga. Berita yang tidak dicentang hanya tampil di halaman Papan Informasi.</span>
          </div>
        </label>
        <div class="field" data-field="photo">
          <span class="label">Foto / Banner Pengumuman (opsional)</span>
          <label class="upload" for="f-photo">
            ${icon.plus(24)}
            <strong>Upload Foto Pengumuman (opsional)</strong>
            <small>JPG / PNG / WEBP • otomatis dikompres ke WebP</small>
            <input id="f-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby="f-photo-error">
          </label>
          <div class="upload-preview" id="photo-preview"${existingPhoto ? '' : ' hidden'}>
            <img src="${existingPhoto ? esc(existingPhoto) : ''}" alt="Pratinjau foto pengumuman">
            <p class="hint" id="photo-info">${existingPhoto ? 'Foto saat ini terpasang' : ''}</p>
            <button type="button" id="photo-remove">Hapus foto</button>
          </div>
          <p class="field-error" id="f-photo-error" role="alert"></p>
        </div>
        <div class="sticky-action"><button class="btn" type="submit" id="submit-btn">${editing ? 'Simpan Perubahan' : 'Terbitkan'}</button></div>
      </form>`,
    mount(root) {
      const form = root.querySelector('#announcement-form');
      const btn = root.querySelector('#submit-btn');
      const alertBox = root.querySelector('#form-alert');
      const fileInput = root.querySelector('#f-photo');
      const preview = root.querySelector('#photo-preview');
      const label = btn.textContent;

      let previewUrl = null;
      let photoFile = null;
      let keepExistingPhoto = Boolean(item?.photo_path);
      let converting = null;

      const clearPreview = () => {
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        previewUrl = null; photoFile = null; keepExistingPhoto = false;
        preview.hidden = true; fileInput.value = '';
      };

      fileInput.addEventListener('change', () => {
        const original = fileInput.files[0];
        setFieldError(root, 'photo', '');
        if (!original) return clearPreview();

        btn.disabled = true; btn.textContent = 'Memproses foto…';
        converting = convertToWebp(original)
          .then((webp) => {
            if (previewUrl) URL.revokeObjectURL(previewUrl);
            photoFile = webp;
            keepExistingPhoto = false;
            previewUrl = URL.createObjectURL(webp);
            preview.querySelector('img').src = previewUrl;
            preview.querySelector('#photo-info').textContent =
              `Dikonversi ke WebP: ${formatBytes(original.size)} → ${formatBytes(webp.size)}`;
            preview.hidden = false;
          })
          .catch((err) => { clearPreview(); setFieldError(root, 'photo', photoErrorMessage(err)); })
          .finally(() => { converting = null; btn.disabled = false; btn.textContent = label; });
      });
      root.querySelector('#photo-remove').addEventListener('click', clearPreview);

      form.addEventListener('input', (e) => { if (e.target.name && e.target.name !== 'photo') setFieldError(root, e.target.name, ''); });

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        alertBox.innerHTML = '';
        await converting;
        const data = new FormData(form);
        const v = Object.fromEntries(FORM_FIELDS.map((k) => [k, String(data.get(k) ?? '').trim()]));
        const errors = validateAnnouncement(v, photoFile);
        const photoMsg = root.querySelector('#f-photo-error').textContent;
        if (photoMsg && !errors.photo) errors.photo = photoMsg;

        [...FORM_FIELDS, 'photo'].forEach((k) => setFieldError(root, k, errors[k]));
        const bad = [...FORM_FIELDS, 'photo'].find((k) => errors[k]);
        if (bad) return root.querySelector(`[data-field="${bad}"] input, [data-field="${bad}"] select, [data-field="${bad}"] textarea`)?.focus();

        btn.disabled = true; btn.textContent = 'Menyimpan…';
        let uploadedPath = null;
        try {
          if (photoFile) {
            uploadedPath = `uploads/${crypto.randomUUID()}.webp`;
            const up = await supabase.storage.from('report-photos').upload(uploadedPath, photoFile, { contentType: 'image/webp' });
            if (up.error) throw up.error;
          }
          const finalPhotoPath = uploadedPath ?? (keepExistingPhoto ? item.photo_path : null);
          const isPinned = form.querySelector('#f-is_pinned').checked;
          const payload = {
            title: v.title, category: v.category, event_date: v.event_date,
            expires_at: v.expires_at || null, body: v.body, is_pinned: isPinned, photo_path: finalPhotoPath,
          };
          let result;
          if (editing) {
            result = await supabase.from('announcements').update(payload).eq('id', item.id).select('id');
          } else {
            const admin = await getAdmin();
            result = await supabase.from('announcements').insert({ ...payload, created_by: admin.id }).select('id');
          }
          if (result.error || !result.data?.length) throw result.error || new Error('Gagal menyimpan');
          if (editing && item.photo_path && item.photo_path !== finalPhotoPath) {
            supabase.storage.from('report-photos').remove([item.photo_path]);
          }
          setFlash(editing ? MSG_UPDATED : MSG_PUBLISHED, editing ? 'updated' : 'published');
          location.hash = '#/informasi';
        } catch (err) {
          console.error(err);
          // Best-effort cleanup: hapus foto pengumuman yang baru diunggah jika gagal menyimpan ke tabel (diizinkan untuk pengurus).
          if (uploadedPath) supabase.storage.from('report-photos').remove([uploadedPath]);
          alertBox.innerHTML = '<div class="notice error">Pengumuman gagal disimpan. Silakan coba lagi.</div>';
          btn.disabled = false; btn.textContent = label;
        }
      });
    },
  };
}

export const informasiBaru = () => announcementForm(null);

export async function informasiEdit({ id }) {
  const notFound = () => ({
    header: { title: 'Edit Informasi', back: '#/informasi' }, nav: null,
    html: emptyState({ title: 'Pengumuman tidak ditemukan', text: 'Data yang Anda cari tidak ada.', actionHref: '#/informasi', actionLabel: 'Kembali ke Kelola Informasi' }),
  });
  if (!/^\d+$/.test(id)) return notFound();
  const { data, error } = await supabase.from('announcements').select('id,title,category,body,event_date,expires_at,is_pinned,photo_path').eq('id', id).maybeSingle();
  if (error) throw error;
  return data ? announcementForm(data) : notFound();
}
