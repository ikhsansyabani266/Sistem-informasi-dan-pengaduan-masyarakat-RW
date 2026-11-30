import { icon } from '../../../shared/js/icons.js';
import { login, MSG_BAD_LOGIN } from '../auth.js';

/* ───────── Admin/07-Login (+07a) ───────── */
export function loginPage() {
  return {
    header: { title: 'RW Peduli', subtitle: 'Ruang pengurus lingkungan' },
    nav: null,
    html: `
      <div class="login-badge">${icon.shield(36)}</div>
      <h2 class="detail-title mb-8">Masuk sebagai<br>Pengurus RW</h2>
      <p class="hint m-0 mb-20 text-16">Kelola laporan dan informasi warga dalam satu tempat.</p>
      <form class="card" id="login-form" novalidate>
        <div id="login-error" role="alert"></div>
        <div class="field" data-field="username">
          <label for="f-username">Username</label>
          <input id="f-username" name="username" type="text" placeholder="pengurus.rw" autocomplete="username" autocapitalize="none" spellcheck="false" required>
        </div>
        <div class="field" data-field="password">
          <label for="f-password">Password</label>
          <div class="password-wrap">
            <input id="f-password" name="password" type="password" autocomplete="current-password" required>
            <button type="button" class="eye" id="toggle-password" aria-label="Tampilkan password" aria-pressed="false">${icon.eye()}</button>
          </div>
        </div>
        <button class="btn" type="submit" id="login-btn">Masuk</button>
      </form>
      <a class="btn btn-secondary mt-16" href="../user/index.html">Kembali ke Beranda</a>
      <p class="hint text-center mt-16">Akses khusus pengurus RW yang berwenang.</p>`,
    mount(root) {
      const form = root.querySelector('#login-form');
      const errorBox = root.querySelector('#login-error');
      const pwd = root.querySelector('#f-password');
      const btn = root.querySelector('#login-btn');
      const eye = root.querySelector('#toggle-password');

      eye.addEventListener('click', () => {
        const show = pwd.type === 'password';
        pwd.type = show ? 'text' : 'password';
        eye.innerHTML = show ? icon.eyeOff() : icon.eye();
        eye.setAttribute('aria-pressed', String(show));
        eye.setAttribute('aria-label', show ? 'Sembunyikan password' : 'Tampilkan password');
      });

      const showError = (message) => {
        errorBox.innerHTML = `<div class="notice error">${message}</div>`;
        root.querySelector('[data-field="password"]').classList.add('invalid');
      };

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        errorBox.innerHTML = '';
        root.querySelector('[data-field="password"]').classList.remove('invalid');
        const username = form.username.value.trim();
        const password = form.password.value;
        if (!username || !password) { showError(MSG_BAD_LOGIN); return; }

        btn.disabled = true; btn.textContent = 'Memproses…';
        try {
          const { error } = await login(username, password);
          if (error) { showError(error); pwd.value = ''; pwd.focus(); return; }
          location.hash = '#/';
        } catch (err) {
          console.error(err);
          showError('Terjadi kesalahan. Silakan coba lagi.');
        } finally {
          btn.disabled = false; btn.textContent = 'Masuk';
        }
      });
    },
  };
}
