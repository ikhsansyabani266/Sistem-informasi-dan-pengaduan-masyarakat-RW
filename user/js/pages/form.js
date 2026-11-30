import { supabase } from '../../../shared/js/supabase.js';
import { esc, todayISO, isValidDateISO, REPORT_CATEGORY_LABELS } from '../../../shared/js/helpers.js';
import { icon } from '../../../shared/js/icons.js';
import { field, setFieldError } from '../../../shared/js/components.js';
import { notFound } from './warga.js';
import { convertToWebp, formatBytes, photoErrorMessage, MAX_OUTPUT_BYTES } from '../../../shared/js/image.js';

const FIELDS = ['reporter_name', 'area_id', 'category', 'title', 'location_detail', 'incident_date', 'description', 'photo'];

/** Aturan & pesan dari docs/ROUTES.md bagian 3.1. */
export function validateReport(v, file, today = todayISO()) {
  const errors = {};
  const len = (s, min, max) => s.length >= min && s.length <= max;

  if (!len(v.reporter_name, 3, 100)) errors.reporter_name = 'Nama pelapor wajib diisi.';
  if (!v.area_id) errors.area_id = 'RT wajib dipilih.';
  if (!REPORT_CATEGORY_LABELS[v.category]) errors.category = 'Kategori masalah wajib dipilih.';
  if (!len(v.title, 5, 120)) errors.title = 'Judul aduan wajib diisi.';
  if (!len(v.location_detail, 3, 150)) errors.location_detail = 'Titik lokasi wajib diisi.';
  if (!isValidDateISO(v.incident_date)) errors.incident_date = 'Tanggal kejadian wajib diisi.';
  else if (v.incident_date > today) errors.incident_date = 'Tanggal kejadian tidak boleh di masa depan.';
  if (!len(v.description, 10, 2000)) errors.description = 'Deskripsi masalah wajib diisi.';
  // `file` adalah hasil konversi: harus WebP ≤ 2 MB.
  if (file && (file.type !== 'image/webp' || file.size > MAX_OUTPUT_BYTES)) {
    errors.photo = 'Foto harus JPG, PNG, atau WEBP dan maksimal 2 MB.';
  }
  return errors;
}

/* ───────── Warga/03-Form-Pengaduan (+03a) ───────── */
export async function pengaduanForm() {
  const { data: areas, error } = await supabase.from('areas').select('id,name').order('id');
  if (error) throw error;

  return {
    header: { title: 'Pengaduan Baru', back: '#/' },
    nav: null,
    html: `
      <h2 class="detail-title mt-8">Ceritakan masalahnya</h2>
      <p class="hint mb-20">Laporan Anda membantu kami bertindak.<br>* Wajib diisi</p>
      <div id="form-alert" role="alert"></div>
      <form id="report-form" novalidate>
        ${field({ label: 'Nama Pelapor', name: 'reporter_name', required: true, placeholder: 'Nama lengkap Anda', maxlength: 100 })}
        ${field({ label: 'RT', name: 'area_id', type: 'select', required: true, placeholder: 'Pilih RT', options: areas.map((a) => [a.id, a.name]) })}
        ${field({ label: 'Kategori Masalah', name: 'category', type: 'select', required: true, placeholder: 'Pilih kategori', options: Object.entries(REPORT_CATEGORY_LABELS) })}
        ${field({ label: 'Judul Aduan', name: 'title', required: true, placeholder: 'Ringkasan singkat masalah', maxlength: 120 })}
        ${field({ label: 'Titik Lokasi', name: 'location_detail', required: true, placeholder: 'Depan pos ronda', maxlength: 150 })}
        ${field({ label: 'Tanggal Kejadian', name: 'incident_date', type: 'date', required: true, max: todayISO() })}
        ${field({ label: 'Deskripsi Masalah', name: 'description', type: 'textarea', required: true, placeholder: 'Jelaskan masalah dengan singkat dan jelas.', maxlength: 2000 })}
        <div class="field" data-field="photo">
          <span class="label">Foto (opsional)</span>
          <label class="upload" for="f-photo">
            ${icon.plus(24)}
            <strong>Upload Foto (opsional)</strong>
            <small>JPG / PNG / WEBP • otomatis dikompres ke WebP</small>
            <input id="f-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby="f-photo-error">
          </label>
          <div class="upload-preview" id="photo-preview" hidden>
            <img alt="Pratinjau foto yang dipilih"><p class="hint" id="photo-info"></p><button type="button" id="photo-remove">Hapus foto</button>
          </div>
          <p class="field-error" id="f-photo-error" role="alert"></p>
        </div>
        <div class="sticky-action"><button class="btn" type="submit" id="submit-btn">Kirim Pengaduan</button></div>
      </form>`,
    mount(root) {
      const form = root.querySelector('#report-form');
      const alertBox = root.querySelector('#form-alert');
      const fileInput = root.querySelector('#f-photo');
      const preview = root.querySelector('#photo-preview');
      const btn = root.querySelector('#submit-btn');
      let previewUrl = null;
      let photoFile = null;      // hasil konversi WebP yang akan diunggah
      let converting = null;     // promise konversi yang sedang berjalan

      const clearPreview = () => {
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        previewUrl = null; photoFile = null; preview.hidden = true; fileInput.value = '';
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
            previewUrl = URL.createObjectURL(webp);
            preview.querySelector('img').src = previewUrl;
            preview.querySelector('#photo-info').textContent =
              `Dikonversi ke WebP: ${formatBytes(original.size)} → ${formatBytes(webp.size)}`;
            preview.hidden = false;
          })
          .catch((err) => { clearPreview(); setFieldError(root, 'photo', photoErrorMessage(err)); })
          .finally(() => { converting = null; btn.disabled = false; btn.textContent = 'Kirim Pengaduan'; });
      });
      root.querySelector('#photo-remove').addEventListener('click', clearPreview);

      // Hapus pesan error saat pengguna mulai memperbaiki field.
      form.addEventListener('input', (e) => { if (e.target.name && e.target.name !== 'photo') setFieldError(root, e.target.name, ''); });

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        alertBox.innerHTML = '';
        await converting;
        const data = new FormData(form);
        const val = (k) => String(data.get(k) ?? '').trim();
        const values = Object.fromEntries(FIELDS.filter((k) => k !== 'photo').map((k) => [k, val(k)]));
        const file = photoFile;

        const errors = validateReport(values, file);
        // Error konversi foto yang masih tampil harus diselesaikan (hapus/pilih ulang) sebelum kirim.
        const photoMsg = root.querySelector('#f-photo-error').textContent;
        if (photoMsg && !errors.photo) errors.photo = photoMsg;
        FIELDS.filter((k) => k !== 'photo' || errors.photo).forEach((k) => setFieldError(root, k, errors[k]));
        const firstBad = FIELDS.find((k) => errors[k]);
        if (firstBad) return root.querySelector(`[data-field="${firstBad}"] input, [data-field="${firstBad}"] select, [data-field="${firstBad}"] textarea`)?.focus();

        btn.disabled = true; btn.textContent = 'Mengirim…';
        let photoPath = null;
        try {
          if (file) {
            photoPath = `uploads/${crypto.randomUUID()}.webp`;
            const up = await supabase.storage.from('report-photos').upload(photoPath, file, { contentType: 'image/webp' });
            if (up.error) throw up.error;
          }
          const { data: created, error: insErr } = await supabase.from('reports').insert({
            reporter_name: values.reporter_name, area_id: Number(values.area_id), category: values.category,
            title: values.title, location_detail: values.location_detail, incident_date: values.incident_date,
            description: values.description, photo_path: photoPath,
          }).select('code').single();
          if (insErr) throw insErr;
          location.hash = `#/pengaduan/sukses/${created.code}`; // navigasi baru: refresh tidak mengirim ulang
        } catch (err) {
          console.error(err);
          // Best-effort cleanup: kebijakan RLS storage hanya mengizinkan pengurus menghapus, sehingga panggilan dari warga (anon) dapat ditolak diam-diam.
          if (photoPath) supabase.storage.from('report-photos').remove([photoPath]);
          alertBox.innerHTML = '<div class="notice error">Pengaduan gagal dikirim. Periksa koneksi Anda lalu coba lagi.</div>';
          alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
          btn.disabled = false; btn.textContent = 'Kirim Pengaduan';
        }
      });
    },
  };
}

/* ───────── Warga/03b-Sukses ───────── */
export async function pengaduanSukses({ code }) {
  if (!/^LP-\d{4}-\d{4,}$/.test(code)) return notFound();
  const { data, error } = await supabase.from('reports').select('code').eq('code', code).maybeSingle();
  if (error) throw error;
  if (!data) return notFound();

  return {
    header: { title: 'Pengaduan' },
    nav: null,
    html: `
      <section class="success">
        <div class="ring">${icon.checkMark(44)}</div>
        <h2>Pengaduan terkirim</h2>
        <p>Terima kasih sudah peduli. Laporan Anda akan ditinjau oleh pengurus RW.</p>
        <div class="code-box"><span>Nomor laporan Anda</span><strong>#${esc(data.code)}</strong></div>
        <a class="btn" href="#/pengaduan/${esc(data.code)}">Lihat Laporan Saya</a>
        <a class="btn btn-secondary" href="#/">Kembali ke Beranda</a>
      </section>`,
  };
}
