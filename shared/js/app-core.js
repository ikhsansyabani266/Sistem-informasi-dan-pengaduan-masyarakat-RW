import { isConfigured } from './config.js';
import { fab, pageHeader } from './components.js';
import { matchRoute, parseHash } from './router.js';

/**
 * Mesin SPA bersama untuk aplikasi Warga dan Pengurus.
 * @param {object}   o
 * @param {Array}    o.routes     [[pola, handler(params, query)], ...]
 * @param {Function} o.renderNav  (activeKey) => html bottom nav
 * @param {Function} o.notFound   () => page
 * @param {string}   o.brand      judul tab
 * @param {Function} [o.guard]    (path) => hash tujuan jika harus dialihkan (async boleh)
 * @param {Function} [o.onActions] (root) => pasang aksi nav (mis. keluar)
 */
export function startApp({ routes, renderNav, notFound, brand = 'RW Peduli', guard, onActions }) {
  const app = document.getElementById('app');
  let renderId = 0;

  const shell = (page, content) => `
    <div class="shell">
      ${pageHeader(page.header)}
      <main class="content${page.nav ? '' : ' no-nav'}" id="main">${content}</main>
      ${page.fab ? fab(page.fab) : ''}
      ${page.nav ? renderNav(page.nav) : ''}
    </div>`;

  async function render() {
    const id = ++renderId;
    const { path, query } = parseHash();

    if (!isConfigured) {
      app.innerHTML = `<div class="shell"><div class="setup">
        <h1>Hubungkan Supabase</h1>
        <p>Isi <code>SUPABASE_URL</code> dan <code>SUPABASE_ANON_KEY</code> di <code>shared/js/config.js</code>, lalu muat ulang halaman.</p>
        <p>Langkah lengkap: <code>docs/PROJECT-STATE.md</code>.</p></div></div>`;
      return;
    }

    app.innerHTML = shell({ header: { title: brand }, nav: null }, '<div class="loading" role="status"><div class="spinner"></div>Memuat…</div>');

    try {
      const redirect = guard ? await guard(path) : null;
      if (id !== renderId) return;
      if (redirect) { location.hash = redirect; return; }

      const match = matchRoute(routes, path);
      const page = match ? await match.handler(match.params, query) : notFound();
      if (id !== renderId) return; // navigasi lain sudah berjalan
      app.innerHTML = shell(page, page.html);
      document.title = `${page.header.title} — ${brand}`;
      window.scrollTo(0, 0);
      onActions?.(app);
      page.mount?.(app);
    } catch (err) {
      if (id !== renderId) return;
      console.error(err); // detail teknis hanya di console (NFR-07)
      app.innerHTML = shell(
        { header: { title: 'Terjadi kesalahan', back: '#/' }, nav: null },
        `<div class="notice error" role="alert">Terjadi kesalahan saat memuat data. Silakan coba lagi.</div>
         <button class="btn btn-secondary mt-12" type="button" data-reload>Muat Ulang</button>`,
      );
      app.querySelector('[data-reload]')?.addEventListener('click', () => location.reload());
    }
  }

  window.addEventListener('hashchange', render);
  render();
}
