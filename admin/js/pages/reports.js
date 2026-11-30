import { supabase } from '../../../shared/js/supabase.js';
import {
  esc, buildHash, formatDate, formatDateFull, todayISO, parseListParams, sanitizeSearch, setFlash, takeFlash, flashHtml, photoUrl,
  overdueDays, TEMPLATE_MENUNGGU, PAGE_SIZE, STATUS_LABELS, REPORT_CATEGORY_LABELS,
} from '../../../shared/js/helpers.js';
import { icon } from '../../../shared/js/icons.js';
import { convertToWebp, formatBytes, photoErrorMessage, MAX_OUTPUT_BYTES } from '../../../shared/js/image.js';
import {
  badgeStatus, badgeOverdue, reportCard, searchBar, chips, emptyState, pagination, timeline,
  categorySheet, mountCategorySheet, dateSheet, mountDateSheet,
} from '../../../shared/js/components.js';

const STATUS_OPTIONS = [['', 'Semua'], ...Object.entries(STATUS_LABELS)];
const notFoundPage = () => ({
  header: { title: 'Perbarui Status', back: '#/laporan' },
  nav: null,
  html: emptyState({ title: 'Laporan tidak ditemukan', text: 'Data yang Anda cari tidak ada.', actionHref: '#/laporan', actionLabel: 'Kembali ke Kelola Laporan' }),
});

/* ───────── Admin/09-Kelola-Laporan (+09b, 09c, 09d) ───────── */
export async function laporanDaftar(_params, query) {
  const flash = takeFlash();
  const f = parseListParams(query, { statuses: Object.keys(STATUS_LABELS), categories: Object.keys(REPORT_CATEGORY_LABELS) });
  const from = (f.page - 1) * PAGE_SIZE;

  let req = supabase.from('reports')
    .select('id,code,reporter_name,title,category,location_detail,description,photo_path,status,incident_date,created_at,areas(name)', { count: 'exact' })
    .order('created_at', { ascending: false }).range(from, from + PAGE_SIZE - 1);
  if (f.status) req = req.eq('status', f.status);
  if (f.kategori) req = req.eq('category', f.kategori);
  if (f.tanggal) req = req.eq('incident_date', f.tanggal);
  if (f.q) req = req.or(`code.ilike.%${f.q}%,reporter_name.ilike.%${f.q}%,title.ilike.%${f.q}%,location_detail.ilike.%${f.q}%,description.ilike.%${f.q}%`);

  const { data, count, error } = await req;
  if (error && error.code !== 'PGRST103') throw error;
  const rows = error ? [] : data;
  const total = error ? 0 : count;

  const path = '/laporan';
  const base = { q: f.q, status: f.status, kategori: f.kategori, tanggal: f.tanggal };
  const catLabel = REPORT_CATEGORY_LABELS[f.kategori];
  const dateLabel = f.tanggal ? formatDate(f.tanggal) : '';
  const suffixParts = [];
  if (catLabel) suffixParts.push(`Kategori: ${esc(catLabel)}`);
  if (dateLabel) suffixParts.push(`Tanggal: ${esc(dateLabel)}`);
  const suffixText = suffixParts.length ? suffixParts.join(' • ') : 'Terbaru';

  const body = rows.length
    ? `<div class="cards grid-2">${rows.map((r) => reportCard(r, { href: `#/laporan/${r.id}`, showDetails: true })).join('')}</div>${pagination({ path, query: base, page: f.page, totalPages: Math.ceil(total / PAGE_SIZE) })}`
    : emptyState({
      title: 'Belum ada laporan<br>yang cocok',
      text: 'Coba kata kunci lain atau ubah filter pencarian Anda.',
      actionHref: '#/laporan', actionLabel: 'Reset Pencarian',
    });

  return {
    header: { title: 'Kelola Laporan', subtitle: 'Tinjau dan tangani aduan warga' },
    nav: 'laporan',
    html: `
      ${flashHtml(flash)}
      <form id="filter-form" class="stack">
        ${searchBar({ value: f.q, placeholder: 'Cari laporan atau lokasi' })}
        ${chips({ path, options: STATUS_OPTIONS, current: f.status, param: 'status', query: base })}
        <div class="filter-row">
          <button type="button" class="btn btn-secondary" data-open-sheet>${catLabel ? `Kategori: ${esc(catLabel)}` : 'Filter Kategori'}</button>
          <button type="button" class="btn btn-secondary" data-open-date-sheet>${icon.calendar(18)}<span>${dateLabel ? esc(dateLabel) : 'Filter Tanggal'}</span></button>
        </div>
      </form>
      <p class="result-count">${total} laporan • ${suffixText}</p>
      ${body}
      ${categorySheet({ options: [['', 'Semua Kategori'], ...Object.entries(REPORT_CATEGORY_LABELS)], current: f.kategori, subtitle: 'Pilih jenis masalah lingkungan.' })}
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

/* ───────── Admin/09a-Perbarui-Status (Menunggu = Template Fix, Diproses & Selesai = Form Berbeda) ───────── */
export async function laporanStatus({ id }, query) {
  if (!/^\d+$/.test(id)) return notFoundPage();
  const { data: report, error } = await supabase.from('reports')
    .select('id,code,reporter_name,category,title,location_detail,incident_date,description,photo_path,status,created_at,areas(name)')
    .eq('id', id).maybeSingle();
  if (error) throw error;
  if (!report) return notFoundPage();

  const { data: updates, error: updErr } = await supabase.from('report_updates')
    .select('status,note,photo_path,created_at').eq('report_id', report.id)
    .order('created_at', { ascending: true }).order('id', { ascending: true });
  if (updErr) throw updErr;

  // Simpan riwayat terakhir untuk Diproses dan Selesai secara TERPISAH agar tidak tercampur
  const latestByStatus = {};
  for (const u of updates) latestByStatus[u.status] = u;

  // Jika datang dari tombol "Langsung Proses" di notifikasi prioritas (?aksi=diproses), langsung pilih tab Diproses
  const requestedAction = query?.get('aksi');
  const activeStatus = (requestedAction === 'diproses' && report.status === 'menunggu')
    ? 'diproses'
    : report.status;

  const diprosesNote = latestByStatus.diproses?.note ?? '';
  const diprosesPhotoUrl = photoUrl(supabase, latestByStatus.diproses?.photo_path);
  const selesaiNote = latestByStatus.selesai?.note ?? '';
  const selesaiPhotoUrl = photoUrl(supabase, latestByStatus.selesai?.photo_path);

  const lateDays = overdueDays(report);
  const photo = photoUrl(supabase, report.photo_path);
  const segments = Object.entries(STATUS_LABELS).map(([value, label]) => `
    <label class="seg">
      <input type="radio" name="status" value="${value}"${value === activeStatus ? ' checked' : ''}>
      <span>${esc(label)}</span>
    </label>`).join('');

  return {
    header: { title: 'Perbarui Status', back: '#/laporan' },
    nav: null,
    html: `
      <h2 class="detail-title mt-8">Tindak lanjut laporan</h2>
      <article class="card${lateDays ? ' is-overdue' : ''}">
        <div class="card-top">
          <span class="badge-group">${badgeStatus(report.status)}${badgeOverdue(lateDays)}</span>
          <span class="meta-small">#${esc(report.code)}</span>
        </div>
        <h3 class="card-title">${esc(report.title)}</h3>
        <div class="info-box mt-12">
          <div class="info-line">${icon.user()}<span>Pelapor: <strong>${esc(report.reporter_name)}</strong></span></div>
          <div class="info-line">${icon.pin()}<span>${esc(REPORT_CATEGORY_LABELS[report.category])} • ${esc(report.areas?.name)}</span></div>
          <div class="info-line">${icon.pin()}<span>Titik lokasi: <strong>${esc(report.location_detail)}</strong></span></div>
          <div class="info-line">${icon.calendar()}<span>Tanggal kejadian: ${esc(formatDateFull(report.incident_date))}</span></div>
        </div>
        <h4 class="h3 h4-sub">Deskripsi masalah</h4>
        <p class="m-0 pre-line">${esc(report.description)}</p>
        ${photo ? `
          <h4 class="h3 h4-sub">Foto Lampiran Warga</h4>
          <a href="${esc(photo)}" target="_blank" rel="noopener">
            <img class="photo mt-6" src="${esc(photo)}" alt="Foto laporan: ${esc(report.title)}">
          </a>` : '<p class="meta-small mt-12 m-0">Tidak ada foto lampiran dari warga.</p>'}
      </article>
      <div id="form-alert" role="alert"></div>
      <form id="status-form" novalidate class="mt-20">
        <fieldset class="field fieldset-clean" data-field="status">
          <legend class="label legend-label">Status penanganan</legend>
          <div class="segmented">${segments}</div>
          <p class="field-error" id="f-status-error" role="alert"></p>
        </fieldset>

        <!-- Panel 1: MENUNGGU (Template Fix / Tidak bisa diedit manual) -->
        <section class="stage-panel stage-panel-menunggu" id="panel-menunggu"${activeStatus === 'menunggu' ? '' : ' hidden'}>
          <div class="template-fixed">${esc(TEMPLATE_MENUNGGU)}</div>
        </section>

        <!-- Panel 2: DIPROSES (Form khusus saat pengurus memproses laporan) -->
        <section class="stage-panel stage-panel-diproses" id="panel-diproses"${activeStatus === 'diproses' ? '' : ' hidden'}>
          <div class="field" data-field="note-diproses">
            <label for="f-note-diproses">Catatan Pengerjaan / Proses <span class="req">*</span></label>
            <textarea id="f-note-diproses" maxlength="1000" placeholder="Contoh: Petugas kebersihan RW sudah dijadwalkan mengangkut sampah dan membersihkan lokasi pada pukul 09.00 WIB." aria-describedby="f-note-diproses-error">${esc(diprosesNote)}</textarea>
            <p class="field-error" id="f-note-diproses-error" role="alert"></p>
          </div>
          <div class="field mb-0" data-field="photo-diproses">
            <span class="label">Foto Bukti Proses Pengerjaan (opsional)</span>
            <label class="upload" for="f-photo-diproses">
              ${icon.plus(24)}
              <strong>Upload Foto Pengerjaan (opsional)</strong>
              <small>JPG / PNG / WEBP • otomatis dikompres ke WebP</small>
              <input id="f-photo-diproses" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby="f-photo-diproses-error">
            </label>
            <div class="upload-preview" id="preview-diproses"${diprosesPhotoUrl ? '' : ' hidden'}>
              <img src="${diprosesPhotoUrl ? esc(diprosesPhotoUrl) : ''}" alt="Pratinjau foto pengerjaan">
              <p class="hint" id="info-diproses">${diprosesPhotoUrl ? 'Foto bukti tahap Diproses sudah terpasang' : ''}</p>
              <button type="button" id="remove-diproses">Hapus foto</button>
            </div>
            <p class="field-error" id="f-photo-diproses-error" role="alert"></p>
          </div>
        </section>

        <!-- Panel 3: SELESAI (Form khusus saat laporan selesai ditangani) -->
        <section class="stage-panel stage-panel-selesai" id="panel-selesai"${activeStatus === 'selesai' ? '' : ' hidden'}>
          <div class="field" data-field="note-selesai">
            <label for="f-note-selesai">Catatan Hasil Penyelesaian <span class="req">*</span></label>
            <textarea id="f-note-selesai" maxlength="1000" placeholder="Contoh: Perbaikan jalan / pembersihan lokasi telah selesai dilaksanakan bersama petugas RW. Kondisi lokasi sudah kembali normal." aria-describedby="f-note-selesai-error">${esc(selesaiNote)}</textarea>
            <p class="field-error" id="f-note-selesai-error" role="alert"></p>
          </div>
          <div class="field mb-0" data-field="photo-selesai">
            <span class="label">Foto Bukti Penyelesaian Akhir (opsional)</span>
            <label class="upload" for="f-photo-selesai">
              ${icon.plus(24)}
              <strong>Upload Foto Hasil Selesai (opsional)</strong>
              <small>JPG / PNG / WEBP • otomatis dikompres ke WebP</small>
              <input id="f-photo-selesai" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby="f-photo-selesai-error">
            </label>
            <div class="upload-preview" id="preview-selesai"${selesaiPhotoUrl ? '' : ' hidden'}>
              <img src="${selesaiPhotoUrl ? esc(selesaiPhotoUrl) : ''}" alt="Pratinjau foto penyelesaian">
              <p class="hint" id="info-selesai">${selesaiPhotoUrl ? 'Foto bukti tahap Selesai sudah terpasang' : ''}</p>
              <button type="button" id="remove-selesai">Hapus foto</button>
            </div>
            <p class="field-error" id="f-photo-selesai-error" role="alert"></p>
          </div>
        </section>

        <h3 class="h3">Riwayat Tindak Lanjut</h3>
        ${timeline(updates)}
        <div class="sticky-action"><button class="btn" type="submit" id="submit-btn">Simpan Perubahan</button></div>
      </form>`,
    mount(root) {
      const form = root.querySelector('#status-form');
      const btn = root.querySelector('#submit-btn');
      const alertBox = root.querySelector('#form-alert');

      const panels = {
        menunggu: root.querySelector('#panel-menunggu'),
        diproses: root.querySelector('#panel-diproses'),
        selesai: root.querySelector('#panel-selesai'),
      };

      // State masing-masing tahap (Diproses dan Selesai berdiri sendiri-sendiri)
      const stageState = {
        diproses: {
          noteEl: root.querySelector('#f-note-diproses'),
          fileEl: root.querySelector('#f-photo-diproses'),
          previewEl: root.querySelector('#preview-diproses'),
          infoEl: root.querySelector('#info-diproses'),
          removeEl: root.querySelector('#remove-diproses'),
          existingPath: latestByStatus.diproses?.photo_path ?? null,
          file: null,
          previewUrl: null,
          converting: null,
        },
        selesai: {
          noteEl: root.querySelector('#f-note-selesai'),
          fileEl: root.querySelector('#f-photo-selesai'),
          previewEl: root.querySelector('#preview-selesai'),
          infoEl: root.querySelector('#info-selesai'),
          removeEl: root.querySelector('#remove-selesai'),
          existingPath: latestByStatus.selesai?.photo_path ?? null,
          file: null,
          previewUrl: null,
          converting: null,
        },
      };

      const setErr = (fieldKey, msg) => {
        const wrap = root.querySelector(`[data-field="${fieldKey}"]`);
        if (!wrap) return;
        wrap.classList.toggle('invalid', Boolean(msg));
        wrap.querySelector('.field-error').textContent = msg || '';
      };

      // Tampilkan panel sesuai tab status yang dipilih
      form.querySelectorAll('input[name="status"]').forEach((radio) => {
        radio.addEventListener('change', () => {
          Object.entries(panels).forEach(([key, el]) => { el.hidden = key !== radio.value; });
        });
      });

      // Pasang handler upload & konversi WebP untuk masing-masing tahap (Diproses & Selesai)
      for (const key of ['diproses', 'selesai']) {
        const st = stageState[key];
        const clear = () => {
          if (st.previewUrl) URL.revokeObjectURL(st.previewUrl);
          st.previewUrl = null; st.file = null; st.existingPath = null;
          st.previewEl.hidden = true; st.fileEl.value = '';
        };
        st.noteEl.addEventListener('input', () => setErr(`note-${key}`, ''));
        st.fileEl.addEventListener('change', () => {
          const original = st.fileEl.files[0];
          setErr(`photo-${key}`, '');
          if (!original) return clear();

          btn.disabled = true; btn.textContent = 'Memproses foto…';
          st.converting = convertToWebp(original)
            .then((webp) => {
              if (st.previewUrl) URL.revokeObjectURL(st.previewUrl);
              st.file = webp;
              st.existingPath = null;
              st.previewUrl = URL.createObjectURL(webp);
              st.previewEl.querySelector('img').src = st.previewUrl;
              st.infoEl.textContent = `Dikonversi ke WebP: ${formatBytes(original.size)} → ${formatBytes(webp.size)}`;
              st.previewEl.hidden = false;
            })
            .catch((err) => { clear(); setErr(`photo-${key}`, photoErrorMessage(err)); })
            .finally(() => { st.converting = null; btn.disabled = false; btn.textContent = 'Simpan Perubahan'; });
        });
        st.removeEl.addEventListener('click', clear);
      }

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        alertBox.innerHTML = '';
        const status = new FormData(form).get('status');
        if (!STATUS_LABELS[status]) { setErr('status', 'Status tidak valid.'); return; }
        setErr('status', '');

        // Jika status Menunggu -> selalu gunakan template tetap
        if (status === 'menunggu') {
          btn.disabled = true; btn.textContent = 'Menyimpan…';
          try {
            const { error: rpcErr } = await supabase.rpc('update_report_status', {
              p_report_id: report.id,
              p_status: 'menunggu',
              p_note: TEMPLATE_MENUNGGU,
              p_photo_path: null,
            });
            if (rpcErr) throw rpcErr;
            setFlash('Status laporan berhasil diperbarui.');
            location.hash = '#/laporan';
          } catch (err) {
            console.error(err);
            alertBox.innerHTML = '<div class="notice error mt-16">Perubahan gagal disimpan. Silakan coba lagi.</div>';
            btn.disabled = false; btn.textContent = 'Simpan Perubahan';
          }
          return;
        }

        // Jika status Diproses atau Selesai -> gunakan form khusus tahap tersebut
        const st = stageState[status];
        await st.converting;
        let note = st.noteEl.value.trim();
        if (!note && latestByStatus[status]?.note) {
          note = latestByStatus[status].note;
        }

        const errors = {};
        if (note.length < 5) {
          errors.note = status === 'diproses'
            ? 'Catatan pengerjaan (Diproses) wajib diisi minimal 5 karakter.'
            : 'Catatan hasil penyelesaian (Selesai) wajib diisi minimal 5 karakter.';
        } else if (note.length > 1000) {
          errors.note = 'Catatan maksimal 1000 karakter.';
        }
        if (st.file && (st.file.type !== 'image/webp' || st.file.size > MAX_OUTPUT_BYTES)) {
          errors.photo = 'Foto harus JPG, PNG, atau WEBP dan maksimal 2 MB.';
        }
        const photoMsg = root.querySelector(`#f-photo-${status}-error`).textContent;
        if (photoMsg && !errors.photo) errors.photo = photoMsg;

        setErr(`note-${status}`, errors.note);
        setErr(`photo-${status}`, errors.photo);
        if (errors.note) { st.noteEl.focus(); return; }
        if (errors.photo) return;

        btn.disabled = true; btn.textContent = 'Menyimpan…';
        let uploadedPath = null;
        try {
          if (st.file) {
            uploadedPath = `uploads/${crypto.randomUUID()}.webp`;
            const up = await supabase.storage.from('report-photos').upload(uploadedPath, st.file, { contentType: 'image/webp' });
            if (up.error) throw up.error;
          }
          const finalPhotoPath = uploadedPath ?? st.existingPath ?? null;
          const { error: rpcErr } = await supabase.rpc('update_report_status', {
            p_report_id: report.id,
            p_status: status,
            p_note: note,
            p_photo_path: finalPhotoPath,
          });
          if (rpcErr) throw rpcErr;
          setFlash('Status laporan berhasil diperbarui.');
          location.hash = '#/laporan';
        } catch (err) {
          console.error(err);
          // Best-effort cleanup: hapus foto bukti yang baru diunggah jika RPC update_report_status gagal (diizinkan untuk pengurus).
          if (uploadedPath) supabase.storage.from('report-photos').remove([uploadedPath]);
          alertBox.innerHTML = '<div class="notice error mt-16">Perubahan gagal disimpan. Silakan coba lagi.</div>';
          btn.disabled = false; btn.textContent = 'Simpan Perubahan';
        }
      });
    },
  };
}
