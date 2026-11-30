import { supabase } from '../../../shared/js/supabase.js';
import { esc, setFlash, takeFlash, flashHtml, refreshPage } from '../../../shared/js/helpers.js';
import { icon } from '../../../shared/js/icons.js';
import { field, setFieldError, normalizeWa, bindSheetTrap } from '../../../shared/js/components.js';
import { deleteSheet } from '../components.js';

export async function kontakDaruratPage() {
  const flash = takeFlash();
  const { data: contacts, error } = await supabase.from('emergency_contacts')
    .select('id,name,role,phone,whatsapp,sort_order')
    .order('sort_order', { ascending: true }).order('id', { ascending: true });
  if (error) throw error;

  const listHtml = contacts.map((c) => `
    <article class="contact-card wrap">
      <div class="contact-info">
        <strong>${esc(c.name)}</strong>
        <span class="role">${esc(c.role)}</span>
        <span class="num">Telp/WA: ${esc(c.phone)}</span>
      </div>
      <div class="contact-actions">
        <button type="button" class="act act-edit" data-edit='${esc(JSON.stringify(c))}'>${icon.pencil(16)} Edit</button>
        <button type="button" class="act act-delete" data-del="${esc(c.id)}">${icon.trash(16)} Hapus</button>
      </div>
    </article>`).join('');

  return {
    header: { title: 'Kontak Darurat RW', back: '#/' },
    nav: 'dashboard',
    html: `
      ${flashHtml(flash)}
      <p class="hint m-0 mb-16">Daftar nomor layanan darurat ini tampil di halaman Kontak Darurat Warga (#/kontak) lengkap dengan tombol Telepon langsung dan WhatsApp.</p>
      <div class="contact-list">${listHtml || '<p class="meta-small">Belum ada kontak darurat.</p>'}</div>
      <h2 class="subhead mt-24" id="contact-form-title">Tambah Kontak Darurat</h2>
      <div id="form-alert" role="alert"></div>
      <form class="card" id="contact-form" novalidate>
        <input type="hidden" name="id" id="f-id" value="">
        ${field({ label: 'Nama Kontak / Instansi', name: 'name', required: true, placeholder: 'Contoh: Pemadam Kebakaran (Damkar)', maxlength: 100 })}
        ${field({ label: 'Peran / Keterangan', name: 'role', required: true, placeholder: 'Contoh: Penanganan Kebakaran & Penyelamatan Darurat', maxlength: 100 })}
        ${field({ label: 'Nomor Telepon / WhatsApp', name: 'phone', required: true, placeholder: 'Contoh: 021-113 / 08111113113', maxlength: 25 })}
        <div class="btn-row">
          <button class="btn" type="submit" id="submit-btn">Simpan Kontak</button>
          <button class="btn btn-secondary" type="button" id="cancel-edit" hidden>Batal Edit</button>
        </div>
      </form>
      ${deleteSheet({
        title: 'Yakin ingin menghapus kontak darurat ini?',
        text: 'Nomor layanan ini tidak lagi tampil di halaman Kontak Darurat Warga.',
      })}`,
    mount(root) {
      const form = root.querySelector('#contact-form');
      const titleEl = root.querySelector('#contact-form-title');
      const idEl = root.querySelector('#f-id');
      const cancelBtn = root.querySelector('#cancel-edit');
      const submitBtn = root.querySelector('#submit-btn');
      const alertBox = root.querySelector('#form-alert');

      const resetForm = () => {
        form.reset(); idEl.value = '';
        titleEl.textContent = 'Tambah Kontak Darurat';
        submitBtn.textContent = 'Simpan Kontak';
        cancelBtn.hidden = true;
        ['name', 'role', 'phone'].forEach((k) => setFieldError(root, k, ''));
      };
      cancelBtn.addEventListener('click', resetForm);

      root.querySelectorAll('[data-edit]').forEach((btn) => btn.addEventListener('click', () => {
        const c = JSON.parse(btn.dataset.edit);
        idEl.value = c.id;
        form.querySelector('#f-name').value = c.name;
        form.querySelector('#f-role').value = c.role;
        form.querySelector('#f-phone').value = c.phone;
        titleEl.textContent = `Edit Kontak: ${c.name}`;
        submitBtn.textContent = 'Perbarui Kontak';
        cancelBtn.hidden = false;
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }));

      // Bottom sheet konfirmasi hapus kontak darurat (dengan focus trap bersama)
      const overlay = root.querySelector('#delete-sheet');
      const confirmBtn = root.querySelector('#del-confirm');
      const errBox = root.querySelector('#del-error');
      let pendingId = null;
      const sheet = bindSheetTrap(overlay, { initialFocus: () => confirmBtn });

      root.querySelectorAll('[data-del]').forEach((btn) => btn.addEventListener('click', () => {
        pendingId = btn.dataset.del; errBox.innerHTML = '';
        sheet.open(btn);
      }));
      root.querySelector('#del-cancel').addEventListener('click', () => { pendingId = null; sheet.close(); });

      confirmBtn.addEventListener('click', async () => {
        confirmBtn.disabled = true; confirmBtn.textContent = 'Menghapus…';
        const { data, error: delErr } = await supabase.from('emergency_contacts').delete().eq('id', pendingId).select('id');
        confirmBtn.disabled = false; confirmBtn.textContent = 'Hapus';
        if (delErr || !data?.length) {
          if (delErr) console.error(delErr);
          errBox.innerHTML = '<div class="notice error">Kontak darurat gagal dihapus. Silakan coba lagi.</div>';
          return;
        }
        setFlash('Kontak darurat berhasil dihapus.');
        overlay.hidden = true;
        refreshPage();
      });

      form.addEventListener('input', (e) => { if (e.target.name) setFieldError(root, e.target.name, ''); });

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        alertBox.innerHTML = '';
        const name = form.querySelector('#f-name').value.trim();
        const role = form.querySelector('#f-role').value.trim();
        const phone = form.querySelector('#f-phone').value.trim();

        const errors = {};
        if (name.length < 3) errors.name = 'Nama kontak wajib diisi (min. 3 karakter).';
        if (role.length < 3) errors.role = 'Peran/keterangan wajib diisi.';
        if (phone.length < 6 || phone.replace(/\D/g, '').length < 3) errors.phone = 'Nomor telepon/WhatsApp tidak valid (min. 6 karakter).';
        ['name', 'role', 'phone'].forEach((k) => setFieldError(root, k, errors[k]));
        if (Object.keys(errors).length) return;

        submitBtn.disabled = true;
        const payload = { name, role, phone, whatsapp: normalizeWa(phone) || null };
        const editId = idEl.value;
        const res = editId
          ? await supabase.from('emergency_contacts').update(payload).eq('id', editId).select('id')
          : await supabase.from('emergency_contacts').insert(payload).select('id');

        submitBtn.disabled = false;
        if (res.error || !res.data?.length) {
          if (res.error) console.error(res.error);
          alertBox.innerHTML = '<div class="notice error">Gagal menyimpan kontak darurat.</div>';
          return;
        }
        setFlash(editId ? 'Kontak darurat berhasil diperbarui.' : 'Kontak darurat berhasil ditambahkan.');
        refreshPage();
      });
    },
  };
}
