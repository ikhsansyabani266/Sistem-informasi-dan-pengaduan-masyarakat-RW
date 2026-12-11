# Listing Program Lengkap — RW Peduli

> **Panduan Pencarian Cepat (`Ctrl+F`)**:
> Gunakan **ID File** (contoh: `[PHP-04]`, `[JS-AD-06]`), **Tag Fitur** (contoh: `#update-status`, `#login`, `#upload-webp`), atau **Penanda di Dalam Kode** (`[TAG: ...]`) untuk langsung melompat ke bagian program yang Anda cari.

## Indeks Penanda & Kata Kunci Pencarian

| ID | File | Fungsi Utama | Kata Kunci (`Ctrl+F`) |
|---|---|---|---|
| **HTML-01** | `index.html` | Halaman root pengalih otomatis ke portal Warga (user/index.html) | `#entry-root #redirect-warga` |
| **HTML-02** | `user/index.html` | Entry point SPA aplikasi Warga (memuat base.css, user.css, dan user/js/app.js) | `#entry-warga #spa-warga #css-warga` |
| **HTML-03** | `admin/index.html` | Entry point SPA aplikasi Pengurus RW (memuat base.css, admin.css, dan admin/js/app.js) | `#entry-admin #spa-admin #css-admin` |
| **CSS-01** | `shared/css/base.css` | Design tokens (warna, tipografi, radius), komponen dasar, layout responsif, timeline, & kontak darurat | `#css-token #layout #tombol #badge #kartu #timeline #bottom-sheet #kontak-darurat` |
| **CSS-02** | `user/css/user.css` | Gaya khusus aplikasi Warga: kartu hero beranda, halaman sukses pengiriman laporan, dan tautan footer admin | `#css-warga #hero #halaman-sukses` |
| **CSS-03** | `admin/css/admin.css` | Gaya khusus Pengurus RW: tema header admin, grafik batang Dashboard, banner prioritas >2 hari, & kartu aksi | `#css-admin #grafik-dashboard #peringatan-prioritas #login-eye` |
| **JS-SH-01** | `shared/js/api.js` | Klien HTTP fetch terpusat ke backend PHP (/api/*.php) dengan cookie session & upload FormData | `#api-client #fetch #upload-foto #hapus-foto` |
| **JS-SH-02** | `shared/js/app-core.js` | Mesin SPA bersama untuk Warga & Pengurus (render shell, auth guard, listener hashchange, error fallback) | `#spa-engine #hashchange #guard #error-boundary` |
| **JS-SH-03** | `shared/js/components.js` | Komponen UI reusable: kartu laporan/pengumuman/kontak, badge, timeline, bottom nav, field form, & sheet | `#ui-components #kartu-laporan #kartu-pengumuman #timeline #whatsapp #bottom-sheet #focus-trap` |
| **JS-SH-04** | `shared/js/helpers.js` | Helper global: label enum, escape XSS esc(), format tanggal WIB, photoUrl(), flash message, & overdueDays() | `#helpers #xss-esc #format-tanggal #overdue #flash-message #label-enum` |
| **JS-SH-05** | `shared/js/icons.js` | Koleksi ikon SVG inline untuk UI (navigasi, kalender, kamera, telepon, WA, peringatan) | `#svg-icons #ui-icons` |
| **JS-SH-06** | `shared/js/image.js` | Kompresi & konversi gambar otomatis di sisi browser ke format WebP <= 2 MB (menghapus EXIF GPS) | `#webp-converter #kompresi-foto #validasi-foto #canvas` |
| **JS-SH-07** | `shared/js/router.js` | Pencocok pola rute hash (#/path/:param?query) untuk SPA Warga & Pengurus | `#router #hash-routing #query-string` |
| **JS-US-01** | `user/js/app.js` | Registrasi seluruh rute hash aplikasi Warga (Beranda, Pengaduan, Informasi, Kontak Darurat) | `#routes-warga #entry-js-warga` |
| **JS-US-02** | `user/js/nav.js` | Konfigurasi menu Bottom Navigation Warga (Beranda, Pengaduan, Informasi, Darurat) | `#nav-warga #bottom-nav` |
| **JS-US-03** | `user/js/pages/warga.js` | Halaman publik Warga: Beranda, Daftar Pengaduan + filter, Detail Pengaduan, Papan Informasi, Detail Pengumuman, & Kontak Darurat | `#halaman-warga #beranda #daftar-pengaduan #detail-pengaduan #papan-informasi #kontak-darurat` |
| **JS-US-04** | `user/js/pages/form.js` | Halaman Form Pengaduan Baru Warga (validasi per-field, konversi & upload WebP) dan Halaman Sukses | `#form-pengaduan #validasi-laporan #upload-webp #halaman-sukses` |
| **JS-AD-01** | `admin/js/app.js` | Registrasi rute Pengurus RW, Auth Guard (wajib sesi admin), dan handler tombol Keluar | `#routes-admin #auth-guard #logout` |
| **JS-AD-02** | `admin/js/auth.js` | Manajemen sesi login/logout admin ke api/auth.php & rate limit 5 gagal / 10 menit di localStorage | `#auth-js #login #logout #rate-limit #session` |
| **JS-AD-03** | `admin/js/nav.js` | Konfigurasi menu Bottom Navigation Pengurus RW (Dashboard, Laporan, Informasi, Keluar) | `#nav-admin #bottom-nav` |
| **JS-AD-04** | `admin/js/components.js` | Komponen UI khusus admin: adminReportCard (indikator prioritas), adminAnnouncementCard (pin/edit/hapus), & deleteSheet | `#comp-admin #kartu-laporan-admin #kartu-info-admin #sheet-hapus` |
| **JS-AD-05** | `admin/js/pages/login.js` | Halaman Login Pengurus RW dengan toggle visibilitas password dan tampilan error | `#page-login #toggle-password` |
| **JS-AD-06** | `admin/js/pages/dashboard.js` | Dashboard Pengurus: banner laporan prioritas > 2 hari, 3 kartu statistik, grafik kategori & RT, & ringkasan kontak | `#dashboard #grafik-kategori #grafik-rt #laporan-prioritas` |
| **JS-AD-07** | `admin/js/pages/reports.js` | Kelola Laporan Admin (filter lengkap) & Perbarui Status 3 tahap terpisah (Menunggu/Diproses/Selesai + foto bukti WebP) | `#kelola-laporan #update-status #foto-bukti #segmented-control` |
| **JS-AD-08** | `admin/js/pages/announcements.js` | Kelola Informasi RW (list, pin ke Beranda, hapus, tambah baru, & edit + banner foto WebP) | `#kelola-pengumuman #pin-beranda #crud-pengumuman` |
| **JS-AD-09** | `admin/js/pages/contacts.js` | Halaman CRUD Kontak Darurat RW dengan normalisasi nomor WhatsApp otomatis & konfirmasi hapus | `#kelola-kontak #crud-kontak #whatsapp` |
| **PHP-01** | `api/config.php` | Pusat konfigurasi: cek ekstensi PHP, loader .env, koneksi PDO MySQL (+07:00), session admin, JSON response, & validasi | `#php-config #pdo #env-loader #session-admin #json-helper #validasi-tanggal` |
| **PHP-02** | `api/auth.php` | Endpoint autentikasi pengurus: GET me, POST login (password_verify + regenerate session), POST logout | `#api-auth #login-php #password-verify #logout-php` |
| **PHP-03** | `api/areas.php` | Endpoint publik daftar wilayah RT (RT 01 - RT 06) | `#api-areas #master-rt` |
| **PHP-04** | `api/reports.php` | Endpoint pengaduan: stats, category_stats, area_stats, detail + timeline, list + filter, kirim laporan baru, & update_status transaksional | `#api-reports #statistik #grafik-kategori #grafik-rt #transaksi-pdo #update-status #kode-lp` |
| **PHP-05** | `api/announcements.php` | Endpoint pengumuman RW: active_count, detail, list (filter kedaluwarsa untuk warga), toggle_pin, create, update, & delete (+ hapus foto) | `#api-announcements #crud-pengumuman #pin-beranda #filter-kedaluwarsa` |
| **PHP-06** | `api/contacts.php` | Endpoint direktori kontak darurat RW: list + pencarian q, serta CRUD admin (create/update/delete) | `#api-contacts #crud-kontak #kontak-darurat` |
| **PHP-07** | `api/upload.php` | Endpoint penyimpanan file lokal: validasi MIME real WebP via finfo (<= 2 MB) ke uploads/ & hapus foto admin | `#api-upload #webp-validation #finfo #local-storage` |
| **PHP-08** | `database/tools/make_admin.php` | Skrip CLI khusus terminal untuk membuat atau mengganti password akun Pengurus RW di tabel admins | `#cli-make-admin #password-hash #admin-account` |

---

## 1. HTML

### [HTML-01] `index.html`
- **Fungsi**: Halaman root pengalih otomatis ke portal Warga (user/index.html)
- **Kata Kunci**: `#entry-root #redirect-warga`
- **Terhubung ke**: `user/index.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <!-- [TAG: HTML-REDIRECT] Pengalih otomatis ke halaman utama Warga -->
  <meta http-equiv="refresh" content="0; url=user/index.html">
  <title>Mengalihkan ke RW Peduli…</title>
  <script>
    location.replace('user/index.html' + location.hash);
  </script>
</head>
<body>
  <p>Mengalihkan ke <a href="user/index.html">RW Peduli</a>…</p>
</body>
</html>
```

### [HTML-02] `user/index.html`
- **Fungsi**: Entry point SPA aplikasi Warga (memuat base.css, user.css, dan user/js/app.js)
- **Kata Kunci**: `#entry-warga #spa-warga #css-warga`
- **Terhubung ke**: `shared/css/base.css, user/css/user.css, user/js/app.js`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0F766E">
  <title>RW Peduli</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <!-- [TAG: LOAD-CSS-WARGA] Memuat stylesheet bersama & khusus Warga -->
  <link rel="stylesheet" href="../shared/css/base.css">
  <link rel="stylesheet" href="css/user.css">
</head>
<body>
  <!-- [TAG: MOUNT-APP-WARGA] Wadah utama render SPA Warga -->
  <div id="app"></div>
  <noscript>Aplikasi ini membutuhkan JavaScript.</noscript>
  <!-- [TAG: LOAD-JS-WARGA] Entry point ES Module Warga -->
  <script type="module" src="js/app.js"></script>
</body>
</html>
```

### [HTML-03] `admin/index.html`
- **Fungsi**: Entry point SPA aplikasi Pengurus RW (memuat base.css, admin.css, dan admin/js/app.js)
- **Kata Kunci**: `#entry-admin #spa-admin #css-admin`
- **Terhubung ke**: `shared/css/base.css, admin/css/admin.css, admin/js/app.js`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#134E4A">
  <meta name="robots" content="noindex">
  <title>Pengurus — RW Peduli</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <!-- [TAG: LOAD-CSS-ADMIN] Memuat stylesheet bersama & khusus Pengurus -->
  <link rel="stylesheet" href="../shared/css/base.css">
  <link rel="stylesheet" href="css/admin.css">
</head>
<body>
  <!-- [TAG: MOUNT-APP-ADMIN] Wadah utama render SPA Pengurus RW -->
  <div id="app"></div>
  <noscript>Aplikasi ini membutuhkan JavaScript.</noscript>
  <!-- [TAG: LOAD-JS-ADMIN] Entry point ES Module Pengurus RW -->
  <script type="module" src="js/app.js"></script>
</body>
</html>
```

---

## 2. CSS

### [CSS-01] `shared/css/base.css`
- **Fungsi**: Design tokens (warna, tipografi, radius), komponen dasar, layout responsif, timeline, & kontak darurat
- **Kata Kunci**: `#css-token #layout #tombol #badge #kartu #timeline #bottom-sheet #kontak-darurat`
- **Terhubung ke**: `user/index.html, admin/index.html`

```css
/* RW Peduli — gaya dasar. Token dari UI-SPEC.md bagian 1. Mobile-first (390 px = Figma). */
/* [TAG: CSS-TOKENS] Variabel warna, font, radius, dan shadow global */
:root {
  --primary: #0f766e;
  --primary-dark: #134e4a;
  --primary-soft: #e6f4f1;
  --bg: #f8fafc;
  --surface: #ffffff;
  --border: #e2e8f0;
  --text: #0f172a;
  --muted: #64748b;
  --danger: #b91c1c;
  --danger-soft: #fee2e2;
  --menunggu-bg: #fef3c7; --menunggu-fg: #92400e;
  --diproses-bg: #dbeafe; --diproses-fg: #1d4ed8;
  --selesai-bg: #dcfce7;  --selesai-fg: #166534;
  --radius-card: 12px; --radius-btn: 10px; --radius-input: 10px;
  --shadow-card: 0 1px 2px rgba(15, 23, 42, .06);
  --nav-h: 64px;
}

*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body {
  margin: 0; background: var(--bg); color: var(--text);
  font-family: Inter, system-ui, sans-serif; font-size: 16px; line-height: 1.5;
}
a { color: inherit; text-decoration: none; }
button { font: inherit; cursor: pointer; }
img { max-width: 100%; display: block; }
:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

/* [TAG: CSS-LAYOUT] Header, konten utama, dan shell aplikasi */
/* ── Layout ── */
.shell { max-width: 36rem; margin: 0 auto; min-height: 100vh; position: relative; background: var(--bg); }
.page-header { padding: 20px 16px 8px; }
.page-header h1 { margin: 0; font-size: 24px; line-height: 1.2; font-weight: 700; }
.page-header p { margin: 2px 0 0; font-size: 14px; color: var(--muted); }
.page-header.has-back { display: flex; align-items: center; gap: 4px; padding: 10px 8px 4px; }
.page-header.has-back h1 { font-size: 22px; }
.back-btn { width: 48px; height: 48px; display: grid; place-items: center; border-radius: 999px; color: var(--text); }
.back-btn:hover { background: var(--border); }
.content { padding: 8px 16px calc(var(--nav-h) + 96px); }
.content.no-nav { padding-bottom: 96px; }
.stack > * + * { margin-top: 12px; }
.section-gap { margin-top: 24px; }
.cards { display: grid; gap: 12px; }

/* [TAG: CSS-BUTTONS] Gaya tombol utama, sekunder, bahaya, dan ukuran kecil */
/* ── Tombol ── */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 48px; padding: 0 20px; border-radius: var(--radius-btn); border: 1px solid transparent;
  background: var(--primary); color: #fff; font-weight: 600; font-size: 16px; width: 100%;
}
.btn:hover, .btn:active { background: var(--primary-dark); }
.btn:disabled { background: var(--border); color: var(--muted); cursor: not-allowed; }
.btn-secondary { background: var(--surface); color: var(--primary); border-color: rgba(15, 118, 110, .35); }
.btn-secondary:hover, .btn-secondary:active { background: var(--primary-soft); }
.btn-danger { background: var(--danger); }
.btn-danger:hover { background: #991b1b; }
.btn-light { background: #fff; color: var(--primary-dark); }
.btn-light:hover { background: var(--primary-soft); }
.btn-dark { background: rgba(0, 0, 0, .28); border-color: rgba(255, 255, 255, .35); }
.btn-dark:hover { background: rgba(0, 0, 0, .4); }

/* ── Input ── */
.search { position: relative; }
.search svg { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: var(--muted); }
.search input {
  width: 100%; height: 52px; padding: 0 16px 0 48px; border: 1px solid var(--border);
  border-radius: var(--radius-input); background: var(--surface); font: inherit; color: var(--text);
}
.search input::placeholder { color: var(--muted); }
.search input:focus { outline: none; border: 2px solid var(--primary); padding-left: 47px; }

/* ── Chip ── */
.chips { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding: 2px 0; margin: 0 -16px; padding-inline: 16px; }
.chips::-webkit-scrollbar { display: none; }
.chip {
  flex: none; min-height: 44px; display: inline-flex; align-items: center; padding: 0 18px; border-radius: 999px;
  border: 1px solid var(--border); background: var(--surface); font-size: 14px; font-weight: 500;
}
.chip.active { background: var(--primary); border-color: var(--primary); color: #fff; font-weight: 600; }

/* [TAG: CSS-BADGES] Warna badge status laporan & kategori pengumuman */
/* ── Badge ── */
.badge { display: inline-block; padding: 3px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; line-height: 1.5; }
.badge-menunggu { background: var(--menunggu-bg); color: var(--menunggu-fg); }
.badge-diproses { background: var(--diproses-bg); color: var(--diproses-fg); }
.badge-selesai  { background: var(--selesai-bg);  color: var(--selesai-fg); }
.badge-kerja_bakti { background: #e6f4f1; color: #0f766e; }
.badge-keamanan    { background: #dbeafe; color: #1d4ed8; }
.badge-sosial      { background: #ede9fe; color: #6d28d9; }
.badge-umum        { background: #f1f5f9; color: #475569; }

/* ── Kartu ── */
.card {
  display: block; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-card);
  padding: 16px; box-shadow: var(--shadow-card);
}
a.card:hover { border-color: #cbd5e1; }
.card-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.card-title { margin: 10px 0 8px; font-size: 16px; font-weight: 600; line-height: 1.35; }
.card-meta { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--muted); }
.card-meta .grow { flex: 1; min-width: 0; }
.card-meta .chev { color: var(--muted); }
.meta-small { font-size: 12px; color: var(--muted); }
.card-excerpt { margin: 0; font-size: 14px; color: var(--muted); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }

/* ── Empty state, pagination, flash ── */
.empty { text-align: center; padding: 56px 16px 24px; }
.empty .ring { width: 80px; height: 80px; margin: 0 auto 20px; border-radius: 999px; background: var(--primary-soft); color: var(--primary); display: grid; place-items: center; }
.empty h2 { margin: 0 0 8px; font-size: 22px; line-height: 1.25; }
.empty p { margin: 0 0 24px; color: var(--muted); }
.pager { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 20px; }
.pager .btn { width: auto; min-width: 120px; }
.pager span { font-size: 14px; color: var(--muted); }
.notice { background: var(--primary-soft); color: var(--primary); border-radius: var(--radius-btn); padding: 12px 16px; font-weight: 500; margin: 8px 0; }
.notice.error { background: var(--danger-soft); color: var(--danger); }
.loading { padding: 48px 0; text-align: center; color: var(--muted); }
.spinner { width: 28px; height: 28px; margin: 0 auto 12px; border: 3px solid var(--border); border-top-color: var(--primary); border-radius: 50%; animation: spin .8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.setup { background: var(--surface); border: 1px dashed var(--primary); border-radius: var(--radius-card); padding: 20px; margin: 24px 16px; }
.setup code { background: var(--primary-soft); padding: 1px 6px; border-radius: 6px; font-size: 14px; }

/* ── FAB & bottom nav ── */
.fab {
  position: fixed; bottom: calc(var(--nav-h) + 16px); z-index: 20;
  right: max(16px, calc(50% - 18rem + 16px));
  display: inline-flex; align-items: center; gap: 6px; min-height: 52px; padding: 0 22px;
  border-radius: 999px; background: var(--primary); color: #fff; font-weight: 600;
  box-shadow: 0 6px 16px rgba(15, 118, 110, .35);
}
.fab:hover { background: var(--primary-dark); }
.bottom-nav {
  position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); z-index: 30;
  width: 100%; max-width: 36rem; height: var(--nav-h); display: grid; grid-template-columns: repeat(4, 1fr);
  background: var(--surface); border-top: 1px solid var(--border);
}
.nav-item { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; font-size: 12px; color: var(--muted); min-height: 44px; }
.nav-item.active { color: var(--primary); font-weight: 600; }
.nav-item.active::before { content: ""; position: absolute; top: 0; width: 28px; height: 3px; border-radius: 0 0 3px 3px; background: var(--primary); }

/* [TAG: CSS-BOTTOM-SHEET] Panel modal sheet filter & konfirmasi hapus */
/* ── Bottom sheet ── */
.sheet-overlay { position: fixed; inset: 0; z-index: 40; background: rgba(15, 23, 42, .5); display: flex; align-items: flex-end; justify-content: center; }
.sheet-overlay[hidden] { display: none; }
.sheet { width: 100%; max-width: 36rem; background: var(--surface); border-radius: 20px 20px 0 0; padding: 12px 16px 24px; animation: slide-up .2s ease-out; }
@keyframes slide-up { from { transform: translateY(40px); opacity: 0; } to { transform: none; opacity: 1; } }
.sheet-handle { width: 40px; height: 4px; border-radius: 4px; background: #cbd5e1; margin: 0 auto 16px; }
.sheet h2 { margin: 0; font-size: 20px; }
.sheet > p { margin: 4px 0 12px; color: var(--muted); }
.radio-row { display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 0 12px; border: 1px solid var(--border); border-radius: var(--radius-btn); margin-bottom: 8px; cursor: pointer; }
.radio-row input { position: absolute; opacity: 0; }
.radio-row .dot { width: 22px; height: 22px; border-radius: 999px; border: 2px solid #cbd5e1; display: grid; place-items: center; color: #fff; flex: none; }
.radio-row:has(input:checked) { border-color: var(--primary); background: var(--primary-soft); }
.radio-row:has(input:checked) .dot { background: var(--primary); border-color: var(--primary); }
.radio-row:has(input:focus-visible) { outline: 2px solid var(--primary); outline-offset: 2px; }
.sheet .btn { margin-top: 8px; }

/* ── Desktop (OQ-5): kolom tengah, daftar 2 kolom ── */
@media (min-width: 768px) {
  body { background: #eef2f6; }
  .shell { box-shadow: 0 0 0 1px var(--border); }
  .cards.grid-2 { grid-template-columns: 1fr 1fr; }
}
@media (prefers-reduced-motion: reduce) { .sheet, .spinner { animation: none; } }

/* ── Form (dipakai Warga & Pengurus) ── */
.field { margin-bottom: 16px; }
.field label, .field .label { display: block; margin-bottom: 8px; font-size: 14px; font-weight: 600; }
.field .req { color: var(--danger); }
.field input, .field select, .field textarea {
  width: 100%; min-height: 54px; padding: 0 16px; border: 1px solid var(--border); border-radius: var(--radius-input);
  background: var(--surface); color: var(--text); font: inherit;
}
.field select { appearance: none; padding-right: 44px; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 14px center; }
.field textarea { min-height: 138px; padding: 14px 16px; resize: vertical; }
.field input::placeholder, .field textarea::placeholder { color: var(--muted); }
.field input:focus, .field select:focus, .field textarea:focus { outline: none; border: 2px solid var(--primary); padding-left: 15px; }
.field textarea:focus { padding-top: 13px; }
.field.invalid input, .field.invalid select, .field.invalid textarea, .field.invalid .upload { border-color: var(--danger); }
.field-error { margin: 6px 0 0; font-size: 12px; color: var(--danger); }
.field-error:empty { display: none; }
.hint { font-size: 14px; color: var(--muted); margin: 4px 0 0; }
.sticky-action {
  position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); z-index: 30; width: 100%; max-width: 36rem;
  padding: 12px 16px; background: var(--surface); border-top: 1px solid var(--border);
}
.upload {
  display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center; padding: 17px;
  border: 1.5px dashed #94a3b8; border-radius: var(--radius-card); background: var(--surface); cursor: pointer; min-height: 118px; justify-content: center;
}
.upload:hover { border-color: var(--primary); }
.upload input { position: absolute; width: 1px; height: 1px; opacity: 0; min-height: 0; padding: 0; }
.upload:has(input:focus-visible) { outline: 2px solid var(--primary); outline-offset: 2px; }
.upload strong { font-size: 16px; }
.upload small { color: var(--muted); font-size: 14px; }
.upload-preview { position: relative; margin-top: 12px; }
.upload-preview img { width: 100%; max-height: 220px; object-fit: cover; border-radius: var(--radius-card); border: 1px solid var(--border); }
.upload-preview button { margin-top: 8px; background: none; border: 0; color: var(--danger); font-weight: 600; min-height: 44px; }

/* ── Statistik & judul seksi (dipakai Warga & Pengurus) ── */
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.stat { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-card); padding: 13px; box-shadow: var(--shadow-card); }
.stat-row { display: flex; align-items: center; justify-content: space-between; }
.stat-num { font-size: 26px; font-weight: 700; line-height: 1.2; }
.stat-label { margin-top: 6px; font-size: 13px; color: var(--muted); line-height: 1.3; }
.stat .ico { color: var(--muted); }
.section-title { display: flex; align-items: center; justify-content: space-between; margin: 24px 0 12px; }
.section-title h2 { margin: 0; font-size: 18px; font-weight: 600; }
.section-title a { color: var(--primary); font-size: 14px; font-weight: 600; }
.result-count { margin: 16px 0 12px; font-size: 14px; color: var(--muted); }
.subhead { margin: 20px 0 12px; font-size: 16px; font-weight: 600; }

/* ── Detail ── */
.id-row { display: flex; align-items: center; gap: 12px; margin-top: 8px; }
.id-row span { font-size: 14px; color: var(--muted); }
.detail-title { margin: 14px 0; font-size: 24px; line-height: 1.25; font-weight: 700; }
.info-box { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-card); padding: 16px; }
.info-line { display: flex; gap: 10px; align-items: flex-start; font-size: 15px; }
.info-line + .info-line { margin-top: 8px; }
.info-line svg { flex: none; margin-top: 2px; color: var(--muted); }
.info-box.soft { background: var(--primary-soft); border-color: transparent; }
.info-box.soft strong { color: var(--primary-dark); }
.photo { margin-top: 16px; border-radius: var(--radius-card); width: 100%; max-height: 320px; object-fit: cover; }
.h3 { margin: 24px 0 8px; font-size: 18px; font-weight: 600; }
.prose p { margin: 0 0 12px; }
.prose ul { margin: 0 0 12px; padding-left: 20px; }
.kicker { font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--primary); }


/* [TAG: CSS-TIMELINE] Garis waktu riwayat tindak lanjut 3 tahap */
/* ── Timeline (dipakai Warga & Pengurus) ── */
.timeline { margin-top: 12px; }
.tl-step { display: grid; grid-template-columns: 24px 1fr; column-gap: 12px; }
.tl-mark { position: relative; }
.tl-dot { width: 14px; height: 14px; border-radius: 999px; background: #cbd5e1; margin: 7px 5px 0; position: relative; z-index: 1; }
.tl-step.reached .tl-dot { background: var(--primary); }
.tl-line { position: absolute; left: 11px; top: 24px; bottom: -4px; width: 2px; background: var(--border); }
.tl-step:last-child .tl-line { display: none; }
.tl-body { padding-bottom: 20px; }
.tl-body strong { display: block; font-size: 16px; }
.tl-body .when { font-size: 13px; color: var(--muted); }
.tl-body p { margin: 4px 0 0; font-size: 15px; }
.tl-step:not(.reached) .tl-body strong, .tl-step:not(.reached) .tl-body p { color: var(--muted); }

/* ── Baris tombol filter (Kategori + Tanggal) ── */
.filter-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }

/* ── Kartu Berita & Pengumuman Visual (tanpa emoji) ── */
.news-card {
  display: block; background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius-card); overflow: hidden; box-shadow: var(--shadow-card);
  transition: transform .15s ease, border-color .15s ease;
}
a.news-card:hover { border-color: #94a3b8; transform: translateY(-1px); }
.news-banner {
  position: relative; height: 136px; overflow: hidden;
  display: flex; align-items: flex-end; justify-content: space-between; padding: 14px 16px;
}
.news-banner.has-photo { padding: 0; }
.news-banner img { width: 100%; height: 100%; object-fit: cover; }
.news-banner::after {
  content: ""; position: absolute; inset: 0;
  background: radial-gradient(circle at 85% 20%, rgba(255,255,255,.22) 0, rgba(255,255,255,0) 55%);
  pointer-events: none;
}
.news-banner-kerja_bakti { background: linear-gradient(135deg, #0f766e 0%, #134e4a 100%); color: #ccfbf1; }
.news-banner-keamanan    { background: linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 100%); color: #dbeafe; }
.news-banner-sosial      { background: linear-gradient(135deg, #6d28d9 0%, #4c1d95 100%); color: #ede9fe; }
.news-banner-umum        { background: linear-gradient(135deg, #334155 0%, #0f172a 100%); color: #e2e8f0; }
.news-art {
  position: absolute; right: 14px; top: 50%; transform: translateY(-50%);
  width: 72px; height: 72px; border-radius: 999px;
  background: rgba(255,255,255,.12); display: grid; place-items: center; color: #fff;
}
.news-date-pill {
  position: relative; z-index: 1; display: inline-flex; align-items: center; gap: 6px;
  background: rgba(15, 23, 42, .55); backdrop-filter: blur(4px);
  color: #fff; padding: 5px 11px; border-radius: 999px; font-size: 12px; font-weight: 600;
}
.news-banner.has-photo .news-date-pill { position: absolute; left: 12px; bottom: 12px; }
.news-body { padding: 14px 16px 16px; }
.news-foot {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--border);
  font-size: 13px; font-weight: 600; color: var(--primary);
}
.news-foot span { display: inline-flex; align-items: center; gap: 6px; }
.news-hero {
  position: relative; height: 188px; border-radius: var(--radius-card);
  overflow: hidden; margin: 14px 0 16px; display: grid; place-items: center;
}
.news-hero img { width: 100%; height: 100%; object-fit: cover; }
.news-hero .news-art { position: static; transform: none; width: 88px; height: 88px; }

/* ── Foto Bukti pada Timeline Riwayat Tindak Lanjut ── */
.tl-photo-link { display: block; margin-top: 8px; }
.tl-photo {
  width: 100%; max-height: 200px; object-fit: cover;
  border-radius: var(--radius-card); border: 1px solid var(--border);
}

/* ── Badge Prioritas (>2 hari) & Tahap Tindak Lanjut Berbeda (Menunggu vs Diproses vs Selesai) ── */
.badge-overdue {
  display: inline-flex; align-items: center; gap: 4px;
  background: var(--danger-soft); color: var(--danger); border: 1px solid rgba(185, 28, 28, .25);
}
.card.is-overdue { border-color: rgba(185, 28, 28, .45); background: #fffafb; }
.priority-alert {
  background: var(--danger-soft); border: 1px solid rgba(185, 28, 28, .3);
  border-radius: var(--radius-card); padding: 16px; margin-top: 16px;
}
.priority-head { display: flex; align-items: flex-start; gap: 10px; color: var(--danger); }
.priority-head strong { display: block; font-size: 16px; line-height: 1.3; }
.priority-head p { margin: 2px 0 0; font-size: 14px; color: #7f1d1d; }
.priority-list { display: grid; gap: 10px; margin-top: 12px; }
.priority-item {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  background: var(--surface); border: 1px solid rgba(185, 28, 28, .25);
  border-radius: var(--radius-btn); padding: 12px;
}
.priority-info { min-width: 0; flex: 1; }
.priority-info strong { display: block; font-size: 15px; line-height: 1.3; }
.priority-info span { display: block; font-size: 12px; color: var(--muted); margin-top: 2px; }
.priority-btn {
  flex: none; display: inline-flex; align-items: center; gap: 6px;
  min-height: 40px; padding: 0 14px; border-radius: 8px;
  background: var(--danger); color: #fff; font-size: 13px; font-weight: 600;
}
.priority-btn:hover { background: #991b1b; }

/* Kotak Jawaban Tindak Lanjut Berbeda per Tahap di Timeline Warga & Admin */
.tl-box {
  margin-top: 8px; padding: 12px 14px; border-radius: var(--radius-btn);
  border: 1px solid var(--border); background: var(--surface);
}
.tl-box p { margin: 0; font-size: 15px; white-space: pre-line; }
.tl-box-menunggu { background: #f8fafc; border-style: dashed; }
.tl-box-diproses { background: #eff6ff; border-color: #bfdbfe; border-left: 4px solid var(--diproses-fg); }
.tl-box-selesai  { background: #f0fdf4; border-color: #bbf7d0; border-left: 4px solid var(--selesai-fg); }

/* Kotak Form Jawaban Admin Berbeda untuk Menunggu (Fixed), Diproses & Selesai */
.stage-panel {
  border-radius: var(--radius-card); padding: 16px; margin-bottom: 16px;
  border: 1px solid var(--border); background: var(--surface);
}
.stage-panel-menunggu { background: #fffbeb; border-color: #fde68a; }
.stage-panel-diproses { background: #eff6ff; border-color: #bfdbfe; }
.stage-panel-selesai  { background: #f0fdf4; border-color: #bbf7d0; }
.stage-head { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; font-weight: 700; font-size: 15px; }
.stage-panel-menunggu .stage-head { color: var(--menunggu-fg); }
.stage-panel-diproses .stage-head { color: var(--diproses-fg); }
.stage-panel-selesai  .stage-head { color: var(--selesai-fg); }
.template-fixed {
  padding: 12px 14px; border-radius: var(--radius-input);
  background: var(--surface); border: 1px dashed #f59e0b;
  color: var(--text); font-size: 15px; font-weight: 500;
}

/* [TAG: CSS-CONTACTS] Gaya badge Penting dan kartu Kontak Darurat */
/* ── Badge Berita Penting (Di-pin) & Direktori Kontak Darurat RW ── */
.badge-pinned {
  display: inline-flex; align-items: center; gap: 4px;
  background: #fef3c7; color: #92400e; border: 1px solid #fde68a;
}
.check-row {
  display: flex; align-items: flex-start; gap: 12px; padding: 14px;
  border: 1px solid var(--border); border-radius: var(--radius-card);
  background: var(--surface); cursor: pointer; margin-bottom: 16px;
}
.check-row input { width: 20px; height: 20px; min-height: 20px; margin-top: 2px; accent-color: var(--primary); flex: none; }
.check-row strong { display: block; font-size: 15px; }
.check-row span { display: block; font-size: 13px; color: var(--muted); margin-top: 2px; }
.check-row:has(input:checked) { border-color: var(--primary); background: var(--primary-soft); }

.contact-list { display: grid; gap: 10px; }
.contact-card {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius-card); padding: 14px 16px; box-shadow: var(--shadow-card); min-width: 0;
}
.contact-info { min-width: 0; flex: 1; }
.contact-info strong { display: block; font-size: 15px; line-height: 1.3; }
.contact-info .role { display: block; font-size: 13px; color: var(--muted); margin-top: 2px; }
.contact-info .num { display: inline-block; font-size: 12px; font-weight: 600; color: var(--primary-dark); margin-top: 4px; }
.contact-actions { display: flex; align-items: center; gap: 8px; flex: none; }
.btn-call, .btn-wa {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 40px; padding: 0 12px; border-radius: 10px;
  font-size: 13px; font-weight: 600; border: 1px solid transparent;
}
.btn-call { background: var(--primary-soft); color: var(--primary-dark); border-color: rgba(15, 118, 110, .2); }
.btn-call:hover { background: #ccebe5; }
.btn-wa { background: #16a34a; color: #fff; }
.btn-wa:hover { background: #15803d; }

/* Tautan pintu masuk pengurus yang samar/tersembunyi di kaki halaman */
.admin-portal-foot {
  margin-top: 28px; padding-top: 14px; border-top: 1px dashed var(--border);
  text-align: center; font-size: 12px; color: var(--muted);
}
.admin-portal-foot a {
  display: inline-flex; align-items: center; gap: 5px;
  color: var(--muted); opacity: .75; padding: 4px 10px; border-radius: 999px;
}
.admin-portal-foot a:hover { opacity: 1; color: var(--primary); background: var(--primary-soft); }

/* ── Kelas utilitas & tata letak pengganti inline style statis ── */
.setup h1 { margin-top: 0; }
.setup p:last-child { margin-bottom: 0; }
button.nav-item { background: none; border: 0; }
ol.timeline { list-style: none; padding: 0; margin-bottom: 0; }
.badge-icon { display: inline-flex; align-items: center; gap: 4px; }
.badge-group { display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.kicker-row { display: flex; align-items: center; gap: 8px; }
.btn-row { display: flex; gap: 8px; }
.wrap { flex-wrap: wrap; }
.text-center { text-align: center; }
.pre-line { white-space: pre-line; }
.link-primary { color: var(--primary); font-weight: 600; }
.stat-diproses { color: var(--diproses-fg); }
.stat-selesai { color: var(--selesai-fg); }
.stat-amber { color: #b45309; }
.text-14 { font-size: 14px; }
.text-16 { font-size: 16px; }
.text-18 { font-size: 18px; }
.mt-4 { margin-top: 4px; }
.mt-6 { margin-top: 6px; }
.mt-8 { margin-top: 8px; }
.mt-12 { margin-top: 12px; }
.mt-16 { margin-top: 16px; }
.mt-20 { margin-top: 20px; }
.mt-24 { margin-top: 24px; }
.mb-0 { margin-bottom: 0; }
.mb-6 { margin-bottom: 6px; }
.mb-8 { margin-bottom: 8px; }
.mb-16 { margin-bottom: 16px; }
.mb-20 { margin-bottom: 20px; }
.m-0 { margin: 0; }
.my-14 { margin: 14px 0; }
.hint-tight { margin: -8px 0 16px; }
.h4-sub { font-size: 15px; margin: 14px 0 6px; }
.fieldset-clean { border: 0; padding: 0; margin: 0 0 16px; }
.legend-label { padding: 0; margin-bottom: 8px; font-size: 14px; font-weight: 600; }
```

### [CSS-02] `user/css/user.css`
- **Fungsi**: Gaya khusus aplikasi Warga: kartu hero beranda, halaman sukses pengiriman laporan, dan tautan footer admin
- **Kata Kunci**: `#css-warga #hero #halaman-sukses`
- **Terhubung ke**: `user/index.html, user/js/pages/warga.js, user/js/pages/form.js`

```css
/* RW Peduli — gaya khusus halaman Warga. Dimuat setelah base.css. */

/* ── Hero ── */
/* [TAG: CSS-HERO-WARGA] Kartu ajakan utama di Beranda Warga */
.hero { background: var(--primary-dark); color: #fff; border-radius: var(--radius-card); padding: 20px; }
.hero small { display: block; font-size: 14px; opacity: .85; }
.hero h2 { margin: 6px 0 12px; font-size: 26px; line-height: 1.2; font-weight: 700; }
.hero p { margin: 0 0 14px; font-size: 16px; }
.hero .btn + .btn { margin-top: 10px; }

/* ── Sukses ── */
/* [TAG: CSS-SUCCESS-PAGE] Tampilan konfirmasi laporan terkirim & kode #LP */
.success { text-align: center; padding-top: 48px; }
.success .ring { width: 88px; height: 88px; margin: 0 auto 20px; border-radius: 999px; background: var(--primary-soft); color: var(--primary); display: grid; place-items: center; }
.success h2 { margin: 0 0 12px; font-size: 28px; line-height: 1.2; }
.success p { margin: 0 0 24px; color: var(--muted); }
.code-box { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-card); padding: 16px; margin-bottom: 20px; }
.code-box span { display: block; font-size: 14px; color: var(--muted); }
.code-box strong { font-size: 28px; color: var(--primary); letter-spacing: .02em; }
.success .btn + .btn { margin-top: 12px; }
```

### [CSS-03] `admin/css/admin.css`
- **Fungsi**: Gaya khusus Pengurus RW: tema header admin, grafik batang Dashboard, banner prioritas >2 hari, & kartu aksi
- **Kata Kunci**: `#css-admin #grafik-dashboard #peringatan-prioritas #login-eye`
- **Terhubung ke**: `admin/index.html, admin/js/pages/dashboard.js, admin/js/pages/login.js`

```css
/* RW Peduli — gaya khusus panel Pengurus. Dimuat setelah base.css. */

.btn-sm { min-height: 44px; margin-top: 14px; }

/* [TAG: CSS-ADMIN-LOGIN] Gaya kotak login & tombol ikon mata password */
/* Login */
.login-badge { width: 64px; height: 64px; margin: 16px 0 20px; border-radius: 16px; background: var(--primary-soft); color: var(--primary); display: grid; place-items: center; }
.password-wrap { position: relative; }
.password-wrap input { padding-right: 52px; }
.password-wrap .eye { position: absolute; right: 2px; top: 3px; width: 48px; height: 48px; border: 0; background: none; color: var(--muted); display: grid; place-items: center; border-radius: 999px; }
.password-wrap .eye:hover { color: var(--text); }
#login-form .btn { margin-top: 4px; }
#login-error .notice { margin: 0 0 16px; }

/* Dashboard: grafik batang horizontal */
/* [TAG: CSS-DASHBOARD-CHART] Grafik batang horizontal laporan per kategori & RT */
.chart { display: grid; gap: 14px; }
.bar-row { display: grid; grid-template-columns: 112px 1fr 68px; align-items: center; gap: 10px; font-size: 14px; }
.bar-label { color: var(--text); line-height: 1.25; }
.bar-track { height: 14px; border-radius: 999px; background: #eef2f6; overflow: hidden; }
.bar-fill { height: 100%; border-radius: 999px; background: var(--primary); min-width: 0; transition: width .3s ease; }
.bar-value { text-align: right; font-weight: 600; }
@media (prefers-reduced-motion: reduce) { .bar-fill { transition: none; } }

/* Kartu pengumuman pengurus */
.badge-expired { background: #f1f5f9; color: var(--muted); border: 1px solid var(--border); margin-left: 6px; }
.card-actions { display: flex; gap: 8px; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--border); }
.act { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 14px; border-radius: var(--radius-btn); border: 0; background: none; font-weight: 600; font-size: 14px; }
.act-edit { color: var(--primary); }
.act-edit:hover { background: var(--primary-soft); }
.act-delete { color: var(--danger); }
.act-delete:hover { background: var(--danger-soft); }

/* Segmented control status (Admin/09a) */
/* [TAG: CSS-SEGMENTED-STATUS] Tombol 3 tahap status Menunggu/Diproses/Selesai */
.segmented { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; padding: 4px; background: #eef2f6; border-radius: 12px; }
.seg { position: relative; display: grid; place-items: center; min-height: 48px; border-radius: 9px; font-size: 15px; color: var(--muted); cursor: pointer; }
.seg input { position: absolute; opacity: 0; inset: 0; cursor: pointer; }
.seg:has(input:checked) { background: var(--surface); color: var(--text); font-weight: 700; box-shadow: 0 1px 3px rgba(15, 23, 42, .15); }
.seg:has(input:focus-visible) { outline: 2px solid var(--primary); outline-offset: 2px; }

/* Konfirmasi hapus (Admin/10c) */
.danger-ring { width: 72px; height: 72px; margin: 4px auto 16px; border-radius: 999px; background: var(--danger-soft); color: var(--danger); display: grid; place-items: center; }
#delete-sheet .btn { margin-top: 10px; }
#del-error .notice { margin: 8px 0 0; }

.act-pin { color: #b45309; }
.act-pin:hover, .act-pin.active { background: #fef3c7; color: #92400e; }
```

---

## 3. JavaScript — Modul Bersama (shared/js)

### [JS-SH-01] `shared/js/api.js`
- **Fungsi**: Klien HTTP fetch terpusat ke backend PHP (/api/*.php) dengan cookie session & upload FormData
- **Kata Kunci**: `#api-client #fetch #upload-foto #hapus-foto`
- **Terhubung ke**: `api/*.php, user/js/pages/*.js, admin/js/pages/*.js, admin/js/auth.js`

```javascript
const API_BASE = '../api';

// [TAG: API-REQUEST] Pembungkus fetch JSON/FormData + penanganan error HTTP
async function request(endpoint, { method = 'GET', body, params } = {}) {
  const qs = params
    ? '?' + new URLSearchParams(
        Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== ''),
      ).toString()
    : '';

  const opts = {
    method,
    credentials: 'same-origin',
    headers: {},
  };

  if (body instanceof FormData) {
    opts.body = body;
  } else if (body !== undefined) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }

  const res = await fetch(`${API_BASE}/${endpoint}${qs === '?' ? '' : qs}`, opts);
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(json.error || `HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return json;
}

// [TAG: API-EXPORT] Metode publik: api.get, api.post, api.uploadPhoto, api.deletePhoto
export const api = {
  get: (endpoint, params) => request(endpoint, { method: 'GET', params }),
  post: (endpoint, body, params) => request(endpoint, { method: 'POST', body, params }),
  uploadPhoto: async (file) => {
    const fd = new FormData();
    fd.append('file', file);
    const res = await request('upload.php', { method: 'POST', body: fd });
    return res.path;
  },
  deletePhoto: (path) => request('upload.php', { method: 'POST', params: { action: 'delete' }, body: { path } }).catch(() => {}),
};
```

### [JS-SH-02] `shared/js/app-core.js`
- **Fungsi**: Mesin SPA bersama untuk Warga & Pengurus (render shell, auth guard, listener hashchange, error fallback)
- **Kata Kunci**: `#spa-engine #hashchange #guard #error-boundary`
- **Terhubung ke**: `user/js/app.js, admin/js/app.js, shared/js/router.js`

```javascript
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
// [TAG: SPA-START] Titik mulai siklus hidup aplikasi SPA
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

  // [TAG: SPA-RENDER] Eksekusi guard -> pencocokan rute -> render HTML -> mount event
  async function render() {
    const id = ++renderId;
    const { path, query } = parseHash();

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
      console.error(err); // detail teknis hanya di console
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
```

### [JS-SH-03] `shared/js/components.js`
- **Fungsi**: Komponen UI reusable: kartu laporan/pengumuman/kontak, badge, timeline, bottom nav, field form, & sheet
- **Kata Kunci**: `#ui-components #kartu-laporan #kartu-pengumuman #timeline #whatsapp #bottom-sheet #focus-trap`
- **Terhubung ke**: `user/js/pages/*.js, admin/js/pages/*.js, shared/js/helpers.js`

```javascript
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

// [TAG: COMP-BANNER] Banner foto atau ilustrasi SVG kategori pengumuman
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

// [TAG: COMP-REPORT-CARD] Kartu ringkasan laporan warga
export function reportCard(report, { href, showDetails = false } = {}) {
  const loc = report.location_detail ? ` (${esc(report.location_detail)})` : '';
  const lateDays = showDetails ? overdueDays(report) : 0;
  const photoTag = report.photo_path
    ? `<span class="badge badge-umum badge-icon">${icon.camera(12)} Foto</span>`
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
      <h3 class="card-title">${esc(report.title)}</h3>
      ${extra}
      <div class="card-meta">
        <span class="grow">${esc(report.areas?.name ?? '')}${loc} • ${esc(formatDate(report.incident_date))}</span>
        <span class="chev">${icon.chevron()}</span>
      </div>
    </a>`;
}

// [TAG: COMP-ANN-CARD] Kartu berita di Beranda & Papan Informasi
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
// [TAG: COMP-WA-NORMALIZE] Normalisasi nomor seluler ke format wa.me/628...
export function normalizeWa(raw) {
  const parts = String(raw ?? '').split('/').map((s) => s.trim()).filter(Boolean);
  const mobile = parts.find((p) => /^(08|\+?628)/.test(p.replace(/[^\d+]/g, '')));
  if (!mobile) return '';
  const digits = mobile.replace(/\D/g, '');
  if (!digits) return '';
  return digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
}

/** Kartu Direktori Kontak Darurat RW (Tap-to-Call & WhatsApp). */
// [TAG: COMP-CONTACT-CARD] Kartu kontak darurat dengan tombol Telepon & WA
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

// [TAG: COMP-TIMELINE] Render linimasa 3 tahap tindak lanjut laporan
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
// [TAG: COMP-FORM-FIELD] Generator input/select/textarea + container pesan error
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
// [TAG: COMP-SHEET-TRAP] Aksesibilitas focus trap & tombol Escape pada bottom sheet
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
```

### [JS-SH-04] `shared/js/helpers.js`
- **Fungsi**: Helper global: label enum, escape XSS esc(), format tanggal WIB, photoUrl(), flash message, & overdueDays()
- **Kata Kunci**: `#helpers #xss-esc #format-tanggal #overdue #flash-message #label-enum`
- **Terhubung ke**: `Seluruh modul JS Warga & Pengurus`

```javascript
// Satu-satunya tempat label & format bersama.

// [TAG: LABEL-ENUM] Kamus label status & kategori laporan/pengumuman
export const STATUS_LABELS = { menunggu: 'Menunggu', diproses: 'Diproses', selesai: 'Selesai' };

export const REPORT_CATEGORY_LABELS = {
  kebersihan: 'Kebersihan',
  drainase_air: 'Drainase/Air',
  infrastruktur_jalan: 'Infrastruktur/Jalan',
  keamanan: 'Keamanan',
  lainnya: 'Lainnya',
};

export const ANNOUNCEMENT_CATEGORY_LABELS = {
  kerja_bakti: 'Kerja Bakti',
  keamanan: 'Keamanan',
  sosial: 'Sosial',
  umum: 'Umum',
};

export const PAGE_SIZE = 10;
export const TEMPLATE_MENUNGGU = 'Laporan diterima. Pengurus RW akan meninjau lokasi.';
export const OVERDUE_DAYS = 2;

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const MONTHS_LONG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

/** Escape semua teks dinamis sebelum masuk ke HTML. */
// [TAG: SECURITY-XSS-ESC] Wajib membungkus seluruh data dinamis sebelum masuk HTML
export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}

/** Parse 'YYYY-MM-DD' sebagai tanggal lokal (menghindari geser zona waktu). */
function parseDateOnly(value) {
  const [y, m, d] = String(value).slice(0, 10).split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Pastikan string adalah tanggal kalender 'YYYY-MM-DD' yang benar-benar ada (mis. menolak 2026-02-31 atau 2026-99-99). */
export function isValidDateISO(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value ?? ''))) return false;
  const [y, m, d] = String(value).split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() + 1 === m && dt.getDate() === d;
}

export const formatDate = (value) => {
  const d = parseDateOnly(value);
  return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`;
};

export const formatDateLong = (value) => {
  const d = parseDateOnly(value);
  return `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS_LONG[d.getMonth()]} ${d.getFullYear()}`;
};

export const formatDateFull = (value) => {
  const d = parseDateOnly(value);
  return `${d.getDate()} ${MONTHS_LONG[d.getMonth()]} ${d.getFullYear()}`;
};

/** '26 Nov 2026 • 08.45' dari timestamp ISO. */
export const formatDateTime = (iso) => {
  const d = new Date(iso);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()} • ${hh}.${mm}`;
};

export function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function greeting() {
  const h = new Date().getHours();
  if (h < 11) return 'Selamat pagi';
  if (h < 15) return 'Selamat siang';
  if (h < 18) return 'Selamat sore';
  return 'Selamat malam';
}

/** Ambil nilai query hanya jika ada di daftar putih; selain itu kosong (bukan error). */
export function pickAllowed(value, allowed) {
  return allowed.includes(value) ? value : '';
}

/** Buang karakter yang punya arti khusus pada filter pencarian. */
export function sanitizeSearch(value) {
  return String(value ?? '').trim().slice(0, 100).replace(/[,()*%\\]/g, ' ');
}

export function buildHash(path, query = {}) {
  const qs = new URLSearchParams(Object.entries(query).filter(([, v]) => v !== '' && v != null && v !== 1)).toString();
  return `#${path}${qs ? `?${qs}` : ''}`;
}

// [TAG: PHOTO-URL] Mengubah path relatif uploads/*.webp menjadi URL gambar
export function photoUrl(path) {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  return `../${String(path).replace(/^\/+/, '')}`;
}

/** Parameter daftar standar (q, status, kategori, tanggal, page) dengan daftar putih. */
// [TAG: LIST-QUERY-PARAMS] Sanitasi parameter pencarian & filter daftar
export function parseListParams(query, { statuses = [], categories = [] } = {}) {
  const rawDate = (query.get('tanggal') ?? '').trim();
  return {
    q: sanitizeSearch(query.get('q')),
    status: pickAllowed(query.get('status') ?? '', statuses),
    kategori: pickAllowed(query.get('kategori') ?? '', categories),
    tanggal: isValidDateISO(rawDate) ? rawDate : '',
    page: Math.max(1, parseInt(query.get('page') ?? '1', 10) || 1),
  };
}

/** Dispatch ulang render halaman saat ini (dipakai setelah aksi yang tidak mengubah hash). */
export const refreshPage = () => window.dispatchEvent(new HashChangeEvent('hashchange'));

/** Pesan flash satu kali baca, tahan terhadap perpindahan halaman (sessionStorage). */
const FLASH_KEY = 'rwpeduli_flash';
export const setFlash = (message, tag = '') => sessionStorage.setItem(FLASH_KEY, JSON.stringify({ message, tag }));
export function takeFlash() {
  try {
    const raw = sessionStorage.getItem(FLASH_KEY);
    sessionStorage.removeItem(FLASH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
export const flashHtml = (flash) => (flash ? `<div class="notice" role="status">${esc(flash.message)}</div>` : '');

/** Hitung selisih hari kalender lokal dari timestamp/tanggal yang diberikan hingga hari ini. */
function daysSince(value) {
  if (!value) return 0;
  const d = /^\d{4}-\d{2}-\d{2}$/.test(String(value)) ? parseDateOnly(value) : new Date(value);
  if (Number.isNaN(d.getTime())) return 0;
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.round((today - target) / 86400000));
}

/** Laporan dianggap terlewat/prioritas jika statusnya masih 'menunggu' dan sudah > OVERDUE_DAYS hari sejak created_at (hari kalender lokal). */
// [TAG: OVERDUE-CALC] Hitung keterlambatan > 2 hari untuk laporan berstatus menunggu
export function overdueDays(report) {
  if (!report || report.status !== 'menunggu' || !report.created_at) return 0;
  const days = daysSince(report.created_at);
  return days > OVERDUE_DAYS ? days : 0;
}
```

### [JS-SH-05] `shared/js/icons.js`
- **Fungsi**: Koleksi ikon SVG inline untuk UI (navigasi, kalender, kamera, telepon, WA, peringatan)
- **Kata Kunci**: `#svg-icons #ui-icons`
- **Terhubung ke**: `shared/js/components.js, user/js/*.js, admin/js/*.js`

```javascript
// Ikon inline (stroke 2, mengikuti currentColor).
const svg = (size, body) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

// [TAG: SVG-ICON-REGISTRY] Daftar helper pembuat SVG inline
export const icon = {
  home: (s = 20) => svg(s, '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>'),
  calendar: (s = 20) => svg(s, '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
  check: (s = 20) => svg(s, '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>'),
  checkMark: (s = 14) => svg(s, '<path d="M5 12l5 5 9-10"/>'),
  search: (s = 22) => svg(s, '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>'),
  pin: (s = 20) => svg(s, '<path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>'),
  back: (s = 24) => svg(s, '<path d="M15 18l-6-6 6-6"/>'),
  chevron: (s = 18) => svg(s, '<path d="M9 18l6-6-6-6"/>'),
  plus: (s = 18) => svg(s, '<path d="M12 5v14M5 12h14"/>'),
  doc: (s = 22) => svg(s, '<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'),
  megaphone: (s = 22) => svg(s, '<path d="M3 11v2a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1z"/><path d="M15 9a4 4 0 010 6M18 6a8 8 0 010 12"/>'),
  shield: (s = 22) => svg(s, '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>'),
  eye: (s = 22) => svg(s, '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  eyeOff: (s = 22) => svg(s, '<path d="M3 3l18 18"/><path d="M10.6 6.1A9.8 9.8 0 0112 5c6.5 0 10 7 10 7a17 17 0 01-3.2 4M6.6 6.7C3.9 8.5 2 12 2 12s3.5 7 10 7c1.6 0 3-.4 4.3-1"/><path d="M9.9 9.9a3 3 0 004.2 4.2"/>'),
  dashboard: (s = 22) => svg(s, '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>'),
  logout: (s = 22) => svg(s, '<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>'),
  pencil: (s = 18) => svg(s, '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>'),
  trash: (s = 18) => svg(s, '<path d="M3 6h18M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2M6 6l1 14a2 2 0 002 2h6a2 2 0 002-2l1-14M10 11v6M14 11v6"/>'),
  user: (s = 20) => svg(s, '<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
  camera: (s = 14) => svg(s, '<path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/>'),
  leaf: (s = 28) => svg(s, '<path d="M11 20A7 7 0 019.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>'),
  heart: (s = 28) => svg(s, '<path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 000-7.8z"/>'),
  arrowRight: (s = 16) => svg(s, '<path d="M5 12h14M13 6l6 6-6 6"/>'),
  alert: (s = 20) => svg(s, '<path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><path d="M12 9v4M12 17h.01"/>'),
  clock: (s = 16) => svg(s, '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>'),
  bookmark: (s = 16) => svg(s, '<path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/>'),
  phone: (s = 16) => svg(s, '<path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>'),
  chat: (s = 16) => svg(s, '<path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>'),
};
```

### [JS-SH-06] `shared/js/image.js`
- **Fungsi**: Kompresi & konversi gambar otomatis di sisi browser ke format WebP <= 2 MB (menghapus EXIF GPS)
- **Kata Kunci**: `#webp-converter #kompresi-foto #validasi-foto #canvas`
- **Terhubung ke**: `user/js/pages/form.js, admin/js/pages/reports.js, admin/js/pages/announcements.js`

```javascript
// Konversi foto ke WebP di sisi klien sebelum diunggah (hemat bandwidth & storage).
// Sekaligus membuang metadata EXIF (mis. lokasi GPS) dan mengoreksi orientasi foto ponsel.

const MAX_INPUT_BYTES = 10 * 1024 * 1024;  // foto asli (sebelum dikompres)
export const MAX_OUTPUT_BYTES = 2 * 1024 * 1024;  // hasil WebP yang disimpan
const INPUT_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const MAX_DIMENSION = 1600; // sisi terpanjang, cukup jelas untuk bukti laporan
const QUALITIES = [0.82, 0.7, 0.55, 0.4];

const toBlob = (canvas, quality) => new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', quality));

/**
 * @param {File} file foto asli (JPG/PNG/WEBP)
 * @returns {Promise<File>} berkas .webp ≤ 2 MB
 * @throws {Error} dengan `code`: 'type' | 'too_big' | 'unsupported' | 'still_big'
 */
// [TAG: WEBP-CONVERTER] Resize maks 1600px & kompres bertahap hingga <= 2 MB
export async function convertToWebp(file) {
  if (!INPUT_TYPES.includes(file.type)) throw Object.assign(new Error('Tipe foto tidak didukung'), { code: 'type' });
  if (file.size > MAX_INPUT_BYTES) throw Object.assign(new Error('Foto terlalu besar'), { code: 'too_big' });

  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close?.();

  for (const quality of QUALITIES) {
    const blob = await toBlob(canvas, quality);
    // Peramban lama diam-diam mengembalikan PNG jika tidak bisa menulis WebP.
    if (!blob || blob.type !== 'image/webp') throw Object.assign(new Error('Peramban tidak mendukung WebP'), { code: 'unsupported' });
    if (blob.size <= MAX_OUTPUT_BYTES) {
      const name = file.name.replace(/\.[^.]+$/, '') || 'foto';
      return new File([blob], `${name}.webp`, { type: 'image/webp' });
    }
  }
  throw Object.assign(new Error('Foto masih terlalu besar'), { code: 'still_big' });
}

export const formatBytes = (n) => (n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

// [TAG: WEBP-ERROR-MSG] Terjemahan kode error konversi/upload ke Bahasa Indonesia
export function photoErrorMessage(err) {
  switch (err?.code) {
    case 'too_big': return 'Foto terlalu besar. Maksimal 10 MB.';
    case 'still_big': return 'Foto terlalu besar untuk dikompres. Coba foto lain.';
    case 'unsupported': return 'Peramban Anda tidak mendukung konversi WebP. Perbarui peramban lalu coba lagi.';
    default: return 'Foto harus JPG, PNG, atau WEBP dan maksimal 2 MB.';
  }
}
```

### [JS-SH-07] `shared/js/router.js`
- **Fungsi**: Pencocok pola rute hash (#/path/:param?query) untuk SPA Warga & Pengurus
- **Kata Kunci**: `#router #hash-routing #query-string`
- **Terhubung ke**: `shared/js/app-core.js`

```javascript
/** Router hash sederhana. routes: [[pola, handler], ...]; ':nama' = satu segmen, ':nama*' = sisa path. */
// [TAG: ROUTE-MATCHER] Mencocokkan path hash terhadap pola berparameter (:id, :code)
export function matchRoute(routes, path) {
  for (const [pattern, handler] of routes) {
    const names = [];
    const source = pattern
      .replace(/:(\w+)\*/g, (_, n) => { names.push(n); return '(.*)'; })
      .replace(/:(\w+)/g, (_, n) => { names.push(n); return '([^/]+)'; });
    const m = path.match(new RegExp(`^${source}$`));
    if (m) return { handler, params: Object.fromEntries(names.map((n, i) => [n, decodeURIComponent(m[i + 1])])) };
  }
  return null;
}

/** Pecah location.hash menjadi { path, query }. */
// [TAG: HASH-PARSER] Memecah location.hash menjadi path & URLSearchParams
export function parseHash() {
  const [rawPath, rawQuery = ''] = (location.hash.slice(1) || '/').split('?');
  return { path: rawPath.replace(/\/+$/, '') || '/', query: new URLSearchParams(rawQuery) };
}
```

---

## 4. JavaScript — Aplikasi Warga (user/js)

### [JS-US-01] `user/js/app.js`
- **Fungsi**: Registrasi seluruh rute hash aplikasi Warga (Beranda, Pengaduan, Informasi, Kontak Darurat)
- **Kata Kunci**: `#routes-warga #entry-js-warga`
- **Terhubung ke**: `user/index.html, user/js/pages/warga.js, user/js/pages/form.js`

```javascript
import { startApp } from '../../shared/js/app-core.js';
import { bottomNavWarga } from './nav.js';
import * as warga from './pages/warga.js';
import * as form from './pages/form.js';

// Urutan penting: rute statis sebelum rute dinamis.
// [TAG: ROUTES-WARGA] Peta URL hash aplikasi Warga (publik tanpa login)
const routes = [
  ['/', warga.beranda],
  ['/pengaduan', warga.pengaduanDaftar],
  ['/pengaduan/baru', form.pengaduanForm],
  ['/pengaduan/sukses/:code', form.pengaduanSukses],
  ['/pengaduan/:code', warga.pengaduanDetail],
  ['/informasi', warga.informasiDaftar],
  ['/informasi/:id', warga.informasiDetail],
  ['/kontak', warga.kontakDarurat],
];

startApp({ routes, renderNav: bottomNavWarga, notFound: warga.notFound });
```

### [JS-US-02] `user/js/nav.js`
- **Fungsi**: Konfigurasi menu Bottom Navigation Warga (Beranda, Pengaduan, Informasi, Darurat)
- **Kata Kunci**: `#nav-warga #bottom-nav`
- **Terhubung ke**: `user/js/app.js, shared/js/components.js`

```javascript
import { icon } from '../../shared/js/icons.js';
import { bottomNav } from '../../shared/js/components.js';

// Navigasi bawah Warga: Beranda · Pengaduan · Informasi · Kontak Darurat
// [TAG: BOTTOM-NAV-WARGA] 4 tab navigasi utama aplikasi Warga
const NAV = [
  { key: 'beranda', label: 'Beranda', href: '#/', icon: icon.home },
  { key: 'pengaduan', label: 'Pengaduan', href: '#/pengaduan', icon: icon.doc },
  { key: 'informasi', label: 'Informasi', href: '#/informasi', icon: icon.megaphone },
  { key: 'kontak', label: 'Darurat', href: '#/kontak', icon: icon.phone },
];

export const bottomNavWarga = (active) => bottomNav(NAV, active);
```

### [JS-US-03] `user/js/pages/warga.js`
- **Fungsi**: Halaman publik Warga: Beranda, Daftar Pengaduan + filter, Detail Pengaduan, Papan Informasi, Detail Pengumuman, & Kontak Darurat
- **Kata Kunci**: `#halaman-warga #beranda #daftar-pengaduan #detail-pengaduan #papan-informasi #kontak-darurat`
- **Terhubung ke**: `api/reports.php, api/announcements.php, api/contacts.php`

```javascript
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
// [TAG: PAGE-WARGA-BERANDA] Statistik laporan & daftar Informasi Penting (pinned)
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
// [TAG: PAGE-WARGA-LIST-LAPORAN] Pencarian, filter status/kategori/tanggal, & paginasi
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
// [TAG: PAGE-WARGA-DETAIL-LAPORAN] Detail laporan + foto + timeline tindak lanjut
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
// [TAG: PAGE-WARGA-LIST-INFO] Daftar pengumuman aktif + filter kategori & tanggal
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
// [TAG: RENDER-BULLET-BODY] Mengubah baris "- "/"• " menjadi <ul><li> dan teks biasa menjadi <p>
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
// [TAG: PAGE-WARGA-DETAIL-INFO] Detail pengumuman aktif (404 jika kedaluwarsa)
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
// [TAG: PAGE-WARGA-KONTAK] Direktori layanan darurat + tombol Telepon & WA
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
```

### [JS-US-04] `user/js/pages/form.js`
- **Fungsi**: Halaman Form Pengaduan Baru Warga (validasi per-field, konversi & upload WebP) dan Halaman Sukses
- **Kata Kunci**: `#form-pengaduan #validasi-laporan #upload-webp #halaman-sukses`
- **Terhubung ke**: `api/areas.php, api/upload.php, api/reports.php, shared/js/image.js`

```javascript
import { api } from '../../../shared/js/api.js';
import { esc, todayISO, isValidDateISO, REPORT_CATEGORY_LABELS } from '../../../shared/js/helpers.js';
import { icon } from '../../../shared/js/icons.js';
import { field, setFieldError } from '../../../shared/js/components.js';
import { notFound } from './warga.js';
import { convertToWebp, formatBytes, photoErrorMessage, MAX_OUTPUT_BYTES } from '../../../shared/js/image.js';

const FIELDS = ['reporter_name', 'area_id', 'category', 'title', 'location_detail', 'incident_date', 'description', 'photo'];

/** Aturan & pesan validasi form pengaduan. */
// [TAG: VALIDASI-FORM-LAPORAN] Validasi 7 field wajib + file WebP <= 2 MB
function validateReport(v, file, today = todayISO()) {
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
// [TAG: PAGE-FORM-LAPORAN] Render form RT 01-06 + pratinjau WebP + submit ke API
export async function pengaduanForm() {
  const { data: areas } = await api.get('areas.php');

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

      // [TAG: SUBMIT-LAPORAN] Upload foto WebP -> POST reports.php -> redirect sukses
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
            photoPath = await api.uploadPhoto(file);
          }
          const { data: created } = await api.post('reports.php', {
            reporter_name: values.reporter_name, area_id: Number(values.area_id), category: values.category,
            title: values.title, location_detail: values.location_detail, incident_date: values.incident_date,
            description: values.description, photo_path: photoPath,
          });
          location.hash = `#/pengaduan/sukses/${created.code}`; // navigasi baru: refresh tidak mengirim ulang
        } catch (err) {
          console.error(err);
          // Best-effort cleanup: endpoint upload.php?action=delete hanya untuk pengurus, jadi pembersihan oleh warga bersifat best-effort.
          if (photoPath) api.deletePhoto(photoPath);
          alertBox.innerHTML = '<div class="notice error">Pengaduan gagal dikirim. Periksa koneksi Anda lalu coba lagi.</div>';
          alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
          btn.disabled = false; btn.textContent = 'Kirim Pengaduan';
        }
      });
    },
  };
}

/* ───────── Warga/03b-Sukses ───────── */
// [TAG: PAGE-SUKSES-LAPORAN] Tampilkan kode unik #LP-YYYY-XXXX hasil dari DB
export async function pengaduanSukses({ code }) {
  if (!/^LP-\d{4}-\d{4,}$/.test(code)) return notFound();
  const { report: data } = await api.get('reports.php', { action: 'detail', code });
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
```

---

## 5. JavaScript — Aplikasi Pengurus RW (admin/js)

### [JS-AD-01] `admin/js/app.js`
- **Fungsi**: Registrasi rute Pengurus RW, Auth Guard (wajib sesi admin), dan handler tombol Keluar
- **Kata Kunci**: `#routes-admin #auth-guard #logout`
- **Terhubung ke**: `admin/index.html, admin/js/auth.js, admin/js/pages/*.js`

```javascript
import { startApp } from '../../shared/js/app-core.js';
import { emptyState } from '../../shared/js/components.js';
import { bottomNavAdmin } from './nav.js';
import { getAdmin, logout } from './auth.js';
import { loginPage } from './pages/login.js';
import { dashboard } from './pages/dashboard.js';
import { laporanDaftar, laporanStatus } from './pages/reports.js';
import { informasiDaftar, informasiBaru, informasiEdit } from './pages/announcements.js';
import { kontakDaruratPage } from './pages/contacts.js';

const notFound = () => ({
  header: { title: 'Halaman tidak ditemukan', back: '#/' },
  nav: null,
  html: emptyState({
    title: 'Halaman tidak ditemukan', text: 'Halaman yang Anda cari tidak ada.',
    actionHref: '#/', actionLabel: 'Kembali ke Dashboard',
  }),
});

// Path relatif terhadap aplikasi Pengurus (/admin/index.html#...). Statis sebelum dinamis.
// [TAG: ROUTES-ADMIN] Peta URL hash aplikasi Pengurus RW
const routes = [
  ['/login', loginPage],
  ['/', dashboard],
  ['/laporan', laporanDaftar],
  ['/laporan/:id', laporanStatus],
  ['/informasi', informasiDaftar],
  ['/informasi/baru', informasiBaru],
  ['/informasi/:id/edit', informasiEdit],
  ['/kontak', kontakDaruratPage],
];

startApp({
  routes,
  renderNav: bottomNavAdmin,
  notFound,
  brand: 'RW Peduli Pengurus',
  // Semua halaman kecuali /login wajib sesi pengurus yang valid.
  // [TAG: ADMIN-AUTH-GUARD] Redirect ke #/login jika belum login, atau #/ jika sudah login
  guard: async (path) => {
    const admin = await getAdmin();
    if (path === '/login') return admin ? '#/' : null;
    return admin ? null : '#/login';
  },
  onActions: (root) => root.querySelectorAll('[data-action="logout"]').forEach((btn) => {
    btn.addEventListener('click', async () => { await logout(); location.hash = '#/login'; });
  }),
});
```

### [JS-AD-02] `admin/js/auth.js`
- **Fungsi**: Manajemen sesi login/logout admin ke api/auth.php & rate limit 5 gagal / 10 menit di localStorage
- **Kata Kunci**: `#auth-js #login #logout #rate-limit #session`
- **Terhubung ke**: `api/auth.php, admin/js/app.js, admin/js/pages/login.js`

```javascript
import { api } from '../../shared/js/api.js';

const MAX_FAILS = 5;
const WINDOW_MS = 10 * 60 * 1000;
const FAILS_KEY = 'rwpeduli_admin_fails';

export const MSG_BAD_LOGIN = 'Username atau password salah.';
const MSG_TOO_MANY = 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.';

let cachedAdmin; // undefined = belum dicek, null = bukan pengurus

// Pembatasan percobaan di sisi klien.
const readFails = () => {
  try { return JSON.parse(localStorage.getItem(FAILS_KEY) ?? '[]').filter((t) => Date.now() - t < WINDOW_MS); } catch { return []; }
};
const recordFail = () => localStorage.setItem(FAILS_KEY, JSON.stringify([...readFails(), Date.now()]));
const isLocked = () => readFails().length >= MAX_FAILS;

/** Pengurus yang sedang login (sesi PHP aktif), atau null. */
// [TAG: AUTH-CHECK-SESSION] Cek sesi PHP aktif via GET auth.php?action=me
export async function getAdmin() {
  if (cachedAdmin !== undefined) return cachedAdmin;
  const res = await api.get('auth.php', { action: 'me' });
  cachedAdmin = res.admin ?? null;
  return cachedAdmin;
}

/** @returns {Promise<{ error?: string }>} pesan umum yang sama untuk username salah maupun password salah. */
// [TAG: AUTH-LOGIN] Kirim username/password & catat kegagalan untuk rate limit
export async function login(username, password) {
  if (isLocked()) return { error: MSG_TOO_MANY };

  try {
    const res = await api.post('auth.php', { username, password }, { action: 'login' });
    cachedAdmin = res.admin ?? null;
    if (!cachedAdmin) {
      recordFail();
      return { error: isLocked() ? MSG_TOO_MANY : MSG_BAD_LOGIN };
    }
    localStorage.removeItem(FAILS_KEY);
    return {};
  } catch {
    cachedAdmin = null;
    recordFail();
    return { error: isLocked() ? MSG_TOO_MANY : MSG_BAD_LOGIN };
  }
}

// [TAG: AUTH-LOGOUT] Hapus sesi admin di server & reset cache lokal
export async function logout() {
  cachedAdmin = null;
  await api.post('auth.php', {}, { action: 'logout' }).catch(() => {});
}
```

### [JS-AD-03] `admin/js/nav.js`
- **Fungsi**: Konfigurasi menu Bottom Navigation Pengurus RW (Dashboard, Laporan, Informasi, Keluar)
- **Kata Kunci**: `#nav-admin #bottom-nav`
- **Terhubung ke**: `admin/js/app.js, shared/js/components.js`

```javascript
import { icon } from '../../shared/js/icons.js';
import { bottomNav } from '../../shared/js/components.js';

// [TAG: BOTTOM-NAV-ADMIN] 4 item menu navigasi bawah Pengurus RW
const NAV = [
  { key: 'dashboard', label: 'Dashboard', href: '#/', icon: icon.dashboard },
  { key: 'laporan', label: 'Laporan', href: '#/laporan', icon: icon.doc },
  { key: 'informasi', label: 'Informasi', href: '#/informasi', icon: icon.megaphone },
  { key: 'keluar', label: 'Keluar', action: 'logout', icon: icon.logout },
];

export const bottomNavAdmin = (active) => bottomNav(NAV, active);
```

### [JS-AD-04] `admin/js/components.js`
- **Fungsi**: Komponen UI khusus admin: adminReportCard (indikator prioritas), adminAnnouncementCard (pin/edit/hapus), & deleteSheet
- **Kata Kunci**: `#comp-admin #kartu-laporan-admin #kartu-info-admin #sheet-hapus`
- **Terhubung ke**: `admin/js/pages/dashboard.js, admin/js/pages/announcements.js, admin/js/pages/contacts.js`

```javascript
import { icon } from '../../shared/js/icons.js';
import { esc, formatDate, todayISO, overdueDays, REPORT_CATEGORY_LABELS } from '../../shared/js/helpers.js';
import { badgeStatus, badgeOverdue, badgeCategory, badgePinned, announcementBanner } from '../../shared/js/components.js';

/** Kartu laporan versi pengurus: menampilkan ringkasan lengkap + indikator prioritas >2 hari + foto + tombol "Tindak Lanjuti". */
// [TAG: COMP-ADMIN-REPORT-CARD] Kartu laporan lengkap + badge Terlewat X hari
export function adminReportCard(report) {
  const loc = report.location_detail ? ` (${esc(report.location_detail)})` : '';
  const lateDays = overdueDays(report);
  const photoTag = report.photo_path
    ? `<span class="badge badge-umum badge-icon">${icon.camera(12)} Foto</span>`
    : '';
  return `
    <article class="card${lateDays ? ' is-overdue' : ''}">
      <div class="card-top">
        <span class="badge-group">${badgeStatus(report.status)}${badgeOverdue(lateDays)}${photoTag}</span>
        <span class="meta-small">#${esc(report.code ?? '')} • ${esc(REPORT_CATEGORY_LABELS[report.category] ?? '')}</span>
      </div>
      <h3 class="card-title">${esc(report.title)}</h3>
      ${report.description ? `<p class="card-excerpt mb-8">${esc(report.description)}</p>` : ''}
      ${report.reporter_name ? `<div class="meta-small mb-6">Pelapor: <strong>${esc(report.reporter_name)}</strong></div>` : ''}
      <div class="card-meta"><span class="grow">${esc(report.areas?.name ?? '')}${loc} • ${esc(formatDate(report.incident_date))}</span></div>
      <a class="btn ${lateDays ? 'btn-danger' : 'btn-secondary'} btn-sm" href="#/laporan/${esc(report.id)}${lateDays ? '?aksi=diproses' : ''}">${lateDays ? 'Proses Sekarang (Prioritas)' : 'Tindak Lanjuti'}</a>
    </article>`;
}

/** Kartu pengumuman versi pengurus: banner visual/foto, tombol Sematkan (Pin), Edit & Hapus, label "Kedaluwarsa". */
// [TAG: COMP-ADMIN-ANN-CARD] Kartu pengumuman + tombol Pin Beranda, Edit, & Hapus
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
// [TAG: COMP-DELETE-SHEET] Modal bottom sheet konfirmasi penghapusan data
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
```

### [JS-AD-05] `admin/js/pages/login.js`
- **Fungsi**: Halaman Login Pengurus RW dengan toggle visibilitas password dan tampilan error
- **Kata Kunci**: `#page-login #toggle-password`
- **Terhubung ke**: `admin/js/auth.js`

```javascript
import { icon } from '../../../shared/js/icons.js';
import { login, MSG_BAD_LOGIN } from '../auth.js';

/* ───────── Admin/07-Login (+07a) ───────── */
// [TAG: PAGE-ADMIN-LOGIN] Render form login & tangani submit autentikasi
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
```

### [JS-AD-06] `admin/js/pages/dashboard.js`
- **Fungsi**: Dashboard Pengurus: banner laporan prioritas > 2 hari, 3 kartu statistik, grafik kategori & RT, & ringkasan kontak
- **Kata Kunci**: `#dashboard #grafik-kategori #grafik-rt #laporan-prioritas`
- **Terhubung ke**: `api/reports.php, api/contacts.php, admin/js/components.js`

```javascript
import { api } from '../../../shared/js/api.js';
import {
  esc, greeting, todayISO, formatDate, formatDateLong, overdueDays, OVERDUE_DAYS, REPORT_CATEGORY_LABELS,
} from '../../../shared/js/helpers.js';
import { icon } from '../../../shared/js/icons.js';
import { getAdmin } from '../auth.js';
import { adminReportCard } from '../components.js';

/** Grafik batang horizontal + persentase tanpa library (CSS murni). */
// [TAG: DASHBOARD-BAR-CHART] Render grafik batang horizontal + persentase CSS murni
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
// [TAG: DASHBOARD-PRIORITY-ALERT] Kotak peringatan laporan menunggu > 2 hari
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
// [TAG: PAGE-ADMIN-DASHBOARD] Ambil 5 endpoint paralel & susun ringkasan pengurus
export async function dashboard() {
  const admin = await getAdmin();
  const [statsRes, catRes, areaRes, waitingRes, contactRes] = await Promise.all([
    api.get('reports.php', { action: 'stats' }),
    api.get('reports.php', { action: 'category_stats' }),
    api.get('reports.php', { action: 'area_stats' }),
    api.get('reports.php', { status: 'menunggu', order: 'waiting_priority', limit: 100 }),
    api.get('contacts.php'),
  ]);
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
```

### [JS-AD-07] `admin/js/pages/reports.js`
- **Fungsi**: Kelola Laporan Admin (filter lengkap) & Perbarui Status 3 tahap terpisah (Menunggu/Diproses/Selesai + foto bukti WebP)
- **Kata Kunci**: `#kelola-laporan #update-status #foto-bukti #segmented-control`
- **Terhubung ke**: `api/reports.php, api/upload.php, shared/js/image.js`

```javascript
import { api } from '../../../shared/js/api.js';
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
// [TAG: PAGE-ADMIN-LIST-LAPORAN] Daftar seluruh aduan + filter & badge prioritas
export async function laporanDaftar(_params, query) {
  const flash = takeFlash();
  const f = parseListParams(query, { statuses: Object.keys(STATUS_LABELS), categories: Object.keys(REPORT_CATEGORY_LABELS) });
  const { data: rows, count: total } = await api.get('reports.php', {
    q: f.q, status: f.status, kategori: f.kategori, tanggal: f.tanggal, page: f.page, limit: PAGE_SIZE,
  });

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
// [TAG: PAGE-ADMIN-UPDATE-STATUS] Detail aduan + form 3 tahap status terpisah
export async function laporanStatus({ id }, query) {
  if (!/^\d+$/.test(id)) return notFoundPage();
  const { report, updates } = await api.get('reports.php', { action: 'detail', id });
  if (!report) return notFoundPage();

  // Simpan riwayat terakhir untuk Diproses dan Selesai secara TERPISAH agar tidak tercampur
  const latestByStatus = {};
  for (const u of updates) latestByStatus[u.status] = u;

  // Jika datang dari tombol "Langsung Proses" di notifikasi prioritas (?aksi=diproses), langsung pilih tab Diproses
  const requestedAction = query?.get('aksi');
  const activeStatus = (requestedAction === 'diproses' && report.status === 'menunggu')
    ? 'diproses'
    : report.status;

  const diprosesNote = latestByStatus.diproses?.note ?? '';
  const diprosesPhotoUrl = photoUrl(latestByStatus.diproses?.photo_path);
  const selesaiNote = latestByStatus.selesai?.note ?? '';
  const selesaiPhotoUrl = photoUrl(latestByStatus.selesai?.photo_path);

  const lateDays = overdueDays(report);
  const photo = photoUrl(report.photo_path);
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

      // [TAG: SUBMIT-UPDATE-STATUS] Validasi catatan & upload bukti -> POST update_status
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
            await api.post('reports.php', {
              report_id: report.id,
              status: 'menunggu',
              note: TEMPLATE_MENUNGGU,
              photo_path: null,
            }, { action: 'update_status' });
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
            uploadedPath = await api.uploadPhoto(st.file);
          }
          const finalPhotoPath = uploadedPath ?? st.existingPath ?? null;
          await api.post('reports.php', {
            report_id: report.id,
            status,
            note,
            photo_path: finalPhotoPath,
          }, { action: 'update_status' });
          setFlash('Status laporan berhasil diperbarui.');
          location.hash = '#/laporan';
        } catch (err) {
          console.error(err);
          if (uploadedPath) api.deletePhoto(uploadedPath);
          alertBox.innerHTML = '<div class="notice error mt-16">Perubahan gagal disimpan. Silakan coba lagi.</div>';
          btn.disabled = false; btn.textContent = 'Simpan Perubahan';
        }
      });
    },
  };
}
```

### [JS-AD-08] `admin/js/pages/announcements.js`
- **Fungsi**: Kelola Informasi RW (list, pin ke Beranda, hapus, tambah baru, & edit + banner foto WebP)
- **Kata Kunci**: `#kelola-pengumuman #pin-beranda #crud-pengumuman`
- **Terhubung ke**: `api/announcements.php, api/upload.php, admin/js/components.js`

```javascript
import { api } from '../../../shared/js/api.js';
import {
  esc, buildHash, formatDate, parseListParams, sanitizeSearch, setFlash, takeFlash, flashHtml, refreshPage, isValidDateISO, photoUrl,
  PAGE_SIZE, ANNOUNCEMENT_CATEGORY_LABELS,
} from '../../../shared/js/helpers.js';
import { icon } from '../../../shared/js/icons.js';
import { convertToWebp, formatBytes, photoErrorMessage, MAX_OUTPUT_BYTES } from '../../../shared/js/image.js';
import { field, setFieldError, searchBar, emptyState, pagination, dateSheet, mountDateSheet, bindSheetTrap } from '../../../shared/js/components.js';
import { adminAnnouncementCard, deleteSheet } from '../components.js';

const FORM_FIELDS = ['title', 'category', 'event_date', 'expires_at', 'body'];
const MSG_PUBLISHED = 'Pengumuman berhasil diterbitkan.';
const MSG_UPDATED = 'Pengumuman berhasil diperbarui.';
const MSG_DELETED = 'Pengumuman berhasil dihapus.';

/** Aturan & pesan validasi pengumuman (+ foto WebP opsional). */
// [TAG: VALIDASI-PENGUMUMAN] Validasi judul, kategori, tanggal, masa berlaku, isi, & WebP
function validateAnnouncement(v, file) {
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
// [TAG: PAGE-ADMIN-LIST-INFO] Daftar semua pengumuman + tombol Pin, Edit, Hapus
export async function informasiDaftar(_params, query) {
  const flash = takeFlash();
  const f = parseListParams(query);
  const [list, active] = await Promise.all([
    api.get('announcements.php', {
      include_expired: 1, q: f.q, tanggal: f.tanggal, page: f.page, limit: PAGE_SIZE,
    }),
    api.get('announcements.php', { action: 'active_count' }),
  ]);
  const rows = list.data;
  const total = list.count;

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
        try {
          await api.post('announcements.php', { id, is_pinned: nextPinned }, { action: 'toggle_pin' });
        } catch (error) { console.error(error); btn.disabled = false; return; }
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
        try {
          await api.post('announcements.php', { id: pendingId }, { action: 'delete' });
        } catch (error) {
          console.error(error);
          confirmBtn.disabled = false; confirmBtn.textContent = 'Hapus';
          errBox.innerHTML = '<div class="notice error">Pengumuman gagal dihapus. Silakan coba lagi.</div>';
          return;
        }
        confirmBtn.disabled = false; confirmBtn.textContent = 'Hapus';
        setFlash(MSG_DELETED);
        overlay.hidden = true;
        refreshPage();
      });
    },
  };
}

/* ───────── Admin/10a-Tambah-Informasi & 10b-Edit-Informasi (+ Foto WebP Opsional) ───────── */
// [TAG: FORM-CRUD-INFO] Form bersama untuk Tambah & Edit pengumuman + upload banner WebP
async function announcementForm(item) {
  const editing = Boolean(item);
  const existingPhoto = photoUrl(item?.photo_path);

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
            uploadedPath = await api.uploadPhoto(photoFile);
          }
          const finalPhotoPath = uploadedPath ?? (keepExistingPhoto ? item.photo_path : null);
          const isPinned = form.querySelector('#f-is_pinned').checked;
          const payload = {
            title: v.title, category: v.category, event_date: v.event_date,
            expires_at: v.expires_at || null, body: v.body, is_pinned: isPinned, photo_path: finalPhotoPath,
          };
          if (editing) {
            await api.post('announcements.php', { ...payload, id: item.id }, { action: 'update' });
          } else {
            await api.post('announcements.php', payload, { action: 'create' });
          }
          setFlash(editing ? MSG_UPDATED : MSG_PUBLISHED, editing ? 'updated' : 'published');
          location.hash = '#/informasi';
        } catch (err) {
          console.error(err);
          if (uploadedPath) api.deletePhoto(uploadedPath);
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
  const { data } = await api.get('announcements.php', { action: 'detail', id, include_expired: 1 });
  return data ? announcementForm(data) : notFound();
}
```

### [JS-AD-09] `admin/js/pages/contacts.js`
- **Fungsi**: Halaman CRUD Kontak Darurat RW dengan normalisasi nomor WhatsApp otomatis & konfirmasi hapus
- **Kata Kunci**: `#kelola-kontak #crud-kontak #whatsapp`
- **Terhubung ke**: `api/contacts.php, shared/js/components.js, admin/js/components.js`

```javascript
import { api } from '../../../shared/js/api.js';
import { esc, setFlash, takeFlash, flashHtml, refreshPage } from '../../../shared/js/helpers.js';
import { icon } from '../../../shared/js/icons.js';
import { field, setFieldError, normalizeWa, bindSheetTrap } from '../../../shared/js/components.js';
import { deleteSheet } from '../components.js';

// [TAG: PAGE-ADMIN-KONTAK] Daftar kontak + form tambah/edit inline + hapus via sheet
export async function kontakDaruratPage() {
  const flash = takeFlash();
  const { data: contacts } = await api.get('contacts.php');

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
        try {
          await api.post('contacts.php', { id: pendingId }, { action: 'delete' });
        } catch (delErr) {
          console.error(delErr);
          confirmBtn.disabled = false; confirmBtn.textContent = 'Hapus';
          errBox.innerHTML = '<div class="notice error">Kontak darurat gagal dihapus. Silakan coba lagi.</div>';
          return;
        }
        confirmBtn.disabled = false; confirmBtn.textContent = 'Hapus';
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
        try {
          if (editId) {
            await api.post('contacts.php', { ...payload, id: editId }, { action: 'update' });
          } else {
            await api.post('contacts.php', payload, { action: 'create' });
          }
        } catch (err) {
          console.error(err);
          submitBtn.disabled = false;
          alertBox.innerHTML = '<div class="notice error">Gagal menyimpan kontak darurat.</div>';
          return;
        }
        submitBtn.disabled = false;
        setFlash(editId ? 'Kontak darurat berhasil diperbarui.' : 'Kontak darurat berhasil ditambahkan.');
        refreshPage();
      });
    },
  };
}
```

---

## 6. PHP — Backend API & CLI (api & database/tools)

### [PHP-01] `api/config.php`
- **Fungsi**: Pusat konfigurasi: cek ekstensi PHP, loader .env, koneksi PDO MySQL (+07:00), session admin, JSON response, & validasi
- **Kata Kunci**: `#php-config #pdo #env-loader #session-admin #json-helper #validasi-tanggal`
- **Terhubung ke**: `.env, seluruh api/*.php, database/tools/make_admin.php`

```php
<?php
declare(strict_types=1);

const TEMPLATE_MENUNGGU = 'Laporan diterima. Pengurus RW akan meninjau lokasi.';
const MAX_UPLOAD_BYTES = 2 * 1024 * 1024; // 2 MB
const REQUIRED_PHP_EXTENSIONS = ['mbstring', 'fileinfo', 'pdo_mysql'];

// [TAG: PHP-EXT-CHECK] Pastikan ekstensi mbstring, fileinfo, pdo_mysql aktif
$missingExtensions = array_values(array_filter(
    REQUIRED_PHP_EXTENSIONS,
    static fn(string $ext): bool => !extension_loaded($ext),
));
if ($missingExtensions !== []) {
    error_log('Ekstensi PHP wajib belum aktif: ' . implode(', ', $missingExtensions));
    if (PHP_SAPI === 'cli') {
        fwrite(STDERR, 'Ekstensi PHP wajib belum aktif: ' . implode(', ', $missingExtensions) . PHP_EOL);
        exit(1);
    }
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode(['error' => 'Server belum dikonfigurasi dengan benar.'], JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Muat variabel lingkungan dari file .env di root proyek (jika tersedia).
 * Tidak menimpa environment variable yang sudah diset oleh server.
 */
// [TAG: ENV-LOADER] Baca variabel DB dari file .env di root proyek
function loadEnv(string $envPath): void {
    static $loaded = false;
    if ($loaded || !is_file($envPath)) {
        return;
    }
    $loaded = true;
    $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        return;
    }
    foreach ($lines as $line) {
        $trimmed = trim($line);
        if ($trimmed === '' || str_starts_with($trimmed, '#') || !str_contains($trimmed, '=')) {
            continue;
        }
        [$name, $value] = explode('=', $trimmed, 2);
        $name = trim($name);
        $value = trim($value);
        if (
            (str_starts_with($value, '"') && str_ends_with($value, '"')) ||
            (str_starts_with($value, "'") && str_ends_with($value, "'"))
        ) {
            $value = substr($value, 1, -1);
        }
        if ($name !== '' && getenv($name) === false) {
            putenv("$name=$value");
            $_ENV[$name] = $value;
        }
    }
}

loadEnv(dirname(__DIR__) . DIRECTORY_SEPARATOR . '.env');

function envVal(string $key, ?string $default = null): ?string {
    $val = $_ENV[$key] ?? getenv($key);
    return ($val !== false && $val !== null) ? (string)$val : $default;
}

date_default_timezone_set(envVal('APP_TIMEZONE', 'Asia/Jakarta'));

// [TAG: PDO-CONNECTION] Singleton koneksi PDO MySQL utf8mb4 dengan timezone +07:00
function getDb(): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $host = envVal('DB_HOST');
    $port = envVal('DB_PORT', '3306');
    $name = envVal('DB_NAME');
    $user = envVal('DB_USER');
    $pass = envVal('DB_PASS', '');

    if (!$host || !$name || !$user) {
        throw new RuntimeException('Konfigurasi database (.env) belum lengkap.');
    }

    $dsn = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4', $host, $port, $name);
    $pdo = new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);
    $pdo->exec("SET time_zone = '+07:00'");
    return $pdo;
}

function startAdminSession(): void {
    if (session_status() === PHP_SESSION_NONE) {
        session_name('rwpeduli_sess');
        session_set_cookie_params([
            'lifetime' => 0,
            'path'     => '/',
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
        session_start();
    }
}

function getCurrentAdmin(): ?array {
    startAdminSession();
    $adminId = $_SESSION['admin_id'] ?? null;
    if (!$adminId) {
        return null;
    }
    $stmt = getDb()->prepare('SELECT id, username, full_name FROM admins WHERE id = ? LIMIT 1');
    $stmt->execute([(int)$adminId]);
    $admin = $stmt->fetch();
    if (!$admin) {
        unset($_SESSION['admin_id']);
        return null;
    }
    $admin['id'] = (int)$admin['id'];
    return $admin;
}

// [TAG: ADMIN-SESSION-GUARD] Middleware wajib login untuk seluruh aksi tulis admin
function requireAdmin(): array {
    $admin = getCurrentAdmin();
    if (!$admin) {
        jsonError('Akses ditolak. Silakan login terlebih dahulu.', 401);
    }
    return $admin;
}

// [TAG: JSON-RESPONSE] Helper respons JSON standar dengan header no-store
function jsonOut(array $data, int $status = 200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function jsonError(string $message, int $status = 400): never {
    jsonOut(['error' => $message], $status);
}

function readJsonBody(): array {
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return [];
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function isValidDateISO(?string $date): bool {
    if (!$date || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) {
        return false;
    }
    [$y, $m, $d] = array_map('intval', explode('-', $date));
    return checkdate($m, $d, $y);
}

function todayWib(): string {
    return date('Y-m-d');
}

function isValidPhotoPath(?string $path): bool {
    if ($path === null || $path === '') {
        return true;
    }
    return (bool)preg_match('#^uploads/[a-zA-Z0-9_-]+\.webp$#', $path);
}

function deleteLocalPhoto(?string $path): void {
    if (!$path || !preg_match('#^uploads/[a-zA-Z0-9_-]+\.webp$#', $path)) {
        return;
    }
    $full = dirname(__DIR__) . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $path);
    if (is_file($full)) {
        @unlink($full);
    }
}
```

### [PHP-02] `api/auth.php`
- **Fungsi**: Endpoint autentikasi pengurus: GET me, POST login (password_verify + regenerate session), POST logout
- **Kata Kunci**: `#api-auth #login-php #password-verify #logout-php`
- **Terhubung ke**: `api/config.php, admin/js/auth.js, tabel admins`

```php
<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'me';

try {
    // [TAG: AUTH-ME] Mengembalikan profil admin yang sedang login atau null
    if ($method === 'GET' && $action === 'me') {
        jsonOut(['admin' => getCurrentAdmin()]);
    }

    // [TAG: AUTH-LOGIN-PHP] Verifikasi username + password_verify() & set session
    if ($method === 'POST' && $action === 'login') {
        $body = readJsonBody();
        $username = strtolower(trim((string)($body['username'] ?? '')));
        $password = (string)($body['password'] ?? '');

        // Dukung input username atau username@domain
        if (str_contains($username, '@')) {
            $username = explode('@', $username, 2)[0];
        }

        if ($username === '' || $password === '') {
            jsonError('Username atau password salah.', 401);
        }

        $stmt = getDb()->prepare('SELECT id, username, password_hash, full_name FROM admins WHERE username = ? LIMIT 1');
        $stmt->execute([$username]);
        $row = $stmt->fetch();

        if (!$row || !password_verify($password, $row['password_hash'])) {
            jsonError('Username atau password salah.', 401);
        }

        startAdminSession();
        session_regenerate_id(true);
        $_SESSION['admin_id'] = (int)$row['id'];

        jsonOut([
            'admin' => [
                'id'        => (int)$row['id'],
                'username'  => $row['username'],
                'full_name' => $row['full_name'],
            ],
        ]);
    }

    // [TAG: AUTH-LOGOUT-PHP] Hapus sesi & cookie login admin
    if ($method === 'POST' && $action === 'logout') {
        startAdminSession();
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $p = session_get_cookie_params();
            setcookie(session_name(), '', time() - 42000, $p['path'], $p['domain'], $p['secure'], $p['httponly']);
        }
        session_destroy();
        jsonOut(['ok' => true]);
    }

    jsonError('Endpoint tidak ditemukan.', 404);
} catch (Throwable $e) {
    error_log($e->getMessage());
    jsonError('Terjadi kesalahan server.', 500);
}
```

### [PHP-03] `api/areas.php`
- **Fungsi**: Endpoint publik daftar wilayah RT (RT 01 - RT 06)
- **Kata Kunci**: `#api-areas #master-rt`
- **Terhubung ke**: `api/config.php, user/js/pages/form.js, tabel areas`

```php
<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

try {
    // [TAG: QUERY-AREAS] Ambil seluruh daftar RT urut berdasarkan id
    $rows = getDb()->query('SELECT id, name FROM areas ORDER BY id ASC')->fetchAll();
    foreach ($rows as &$r) {
        $r['id'] = (int)$r['id'];
    }
    jsonOut(['data' => $rows]);
} catch (Throwable $e) {
    error_log($e->getMessage());
    jsonError('Gagal memuat daftar RT.', 500);
}
```

### [PHP-04] `api/reports.php`
- **Fungsi**: Endpoint pengaduan: stats, category_stats, area_stats, detail + timeline, list + filter, kirim laporan baru, & update_status transaksional
- **Kata Kunci**: `#api-reports #statistik #grafik-kategori #grafik-rt #transaksi-pdo #update-status #kode-lp`
- **Terhubung ke**: `api/config.php, tabel reports, report_updates, areas`

```php
<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

const REPORT_STATUSES = ['menunggu', 'diproses', 'selesai'];
const REPORT_CATEGORIES = ['kebersihan', 'drainase_air', 'infrastruktur_jalan', 'keamanan', 'lainnya'];

function formatReportRow(array $r): array {
    $r['id'] = (int)$r['id'];
    if (isset($r['area_id'])) {
        $r['area_id'] = (int)$r['area_id'];
    }
    if (isset($r['area_name'])) {
        $r['areas'] = ['name' => $r['area_name']];
        unset($r['area_name']);
    }
    if (!empty($r['created_at']) && !str_contains($r['created_at'], 'T')) {
        $r['created_at'] = str_replace(' ', 'T', $r['created_at']) . '+07:00';
    }
    return $r;
}

function formatUpdateRow(array $u): array {
    if (!empty($u['created_at']) && !str_contains($u['created_at'], 'T')) {
        $u['created_at'] = str_replace(' ', 'T', $u['created_at']) . '+07:00';
    }
    return $u;
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'list';

try {
    $pdo = getDb();

    if ($method === 'GET') {
        // [TAG: QUERY-REPORT-STATS] Hitung total, menunggu, diproses, selesai untuk Beranda & Dashboard
        if ($action === 'stats') {
            $row = $pdo->query("
                SELECT
                    COUNT(*) AS total,
                    SUM(status = 'menunggu') AS menunggu,
                    SUM(status = 'diproses') AS diproses,
                    SUM(status = 'selesai')  AS selesai
                FROM reports
            ")->fetch();
            jsonOut([
                'data' => [
                    'total'    => (int)($row['total'] ?? 0),
                    'menunggu' => (int)($row['menunggu'] ?? 0),
                    'diproses' => (int)($row['diproses'] ?? 0),
                    'selesai'  => (int)($row['selesai'] ?? 0),
                ],
            ]);
        }

        // [TAG: QUERY-CATEGORY-STATS] Agregasi laporan per kategori (admin only)
        if ($action === 'category_stats') {
            requireAdmin();
            $rows = $pdo->query('SELECT category, COUNT(*) AS total FROM reports GROUP BY category')->fetchAll();
            $map = [];
            foreach ($rows as $r) {
                $map[$r['category']] = (int)$r['total'];
            }
            $out = [];
            foreach (REPORT_CATEGORIES as $cat) {
                $out[] = ['category' => $cat, 'total' => $map[$cat] ?? 0];
            }
            jsonOut(['data' => $out]);
        }

        // [TAG: QUERY-AREA-STATS] Agregasi laporan per RT dengan LEFT JOIN (admin only)
        if ($action === 'area_stats') {
            requireAdmin();
            $rows = $pdo->query('
                SELECT a.id AS area_id, a.name AS area_name, COUNT(r.id) AS total
                FROM areas a
                LEFT JOIN reports r ON r.area_id = a.id
                GROUP BY a.id, a.name
                ORDER BY total DESC, a.id ASC
            ')->fetchAll();
            foreach ($rows as &$r) {
                $r['area_id'] = (int)$r['area_id'];
                $r['total'] = (int)$r['total'];
            }
            jsonOut(['data' => $rows]);
        }

        // [TAG: QUERY-REPORT-DETAIL] Ambil 1 laporan (by code/id) + seluruh riwayat report_updates
        if ($action === 'detail') {
            $code = trim((string)($_GET['code'] ?? ''));
            $id = trim((string)($_GET['id'] ?? ''));

            if ($code !== '') {
                if (!preg_match('/^LP-\d{4}-\d{4,}$/', $code)) {
                    jsonOut(['report' => null, 'updates' => []]);
                }
                $stmt = $pdo->prepare('
                    SELECT r.id, r.code, r.reporter_name, r.area_id, r.category, r.title,
                           r.location_detail, r.incident_date, r.description, r.photo_path,
                           r.status, r.created_at, a.name AS area_name
                    FROM reports r
                    JOIN areas a ON a.id = r.area_id
                    WHERE r.code = ?
                    LIMIT 1
                ');
                $stmt->execute([$code]);
            } elseif ($id !== '' && ctype_digit($id)) {
                $stmt = $pdo->prepare('
                    SELECT r.id, r.code, r.reporter_name, r.area_id, r.category, r.title,
                           r.location_detail, r.incident_date, r.description, r.photo_path,
                           r.status, r.created_at, a.name AS area_name
                    FROM reports r
                    JOIN areas a ON a.id = r.area_id
                    WHERE r.id = ?
                    LIMIT 1
                ');
                $stmt->execute([(int)$id]);
            } else {
                jsonOut(['report' => null, 'updates' => []]);
            }

            $report = $stmt->fetch();
            if (!$report) {
                jsonOut(['report' => null, 'updates' => []]);
            }

            $updStmt = $pdo->prepare('
                SELECT status, note, photo_path, created_at
                FROM report_updates
                WHERE report_id = ?
                ORDER BY created_at ASC, id ASC
            ');
            $updStmt->execute([(int)$report['id']]);
            $updates = array_map('formatUpdateRow', $updStmt->fetchAll());

            jsonOut([
                'report'  => formatReportRow($report),
                'updates' => $updates,
            ]);
        }

        // [TAG: QUERY-REPORT-LIST] Filter status, kategori, tanggal, pencarian q, & paginasi
        // Default: list dengan filter & paginasi
        $where = [];
        $params = [];

        $status = trim((string)($_GET['status'] ?? ''));
        if ($status !== '' && in_array($status, REPORT_STATUSES, true)) {
            $where[] = 'r.status = ?';
            $params[] = $status;
        }

        $kategori = trim((string)($_GET['kategori'] ?? ''));
        if ($kategori !== '' && in_array($kategori, REPORT_CATEGORIES, true)) {
            $where[] = 'r.category = ?';
            $params[] = $kategori;
        }

        $tanggal = trim((string)($_GET['tanggal'] ?? ''));
        if ($tanggal !== '' && isValidDateISO($tanggal)) {
            $where[] = 'r.incident_date = ?';
            $params[] = $tanggal;
        }

        $q = trim((string)($_GET['q'] ?? ''));
        if ($q !== '') {
            $like = '%' . mb_substr($q, 0, 100) . '%';
            $where[] = '(r.code LIKE ? OR r.reporter_name LIKE ? OR r.title LIKE ? OR r.location_detail LIKE ? OR r.description LIKE ?)';
            array_push($params, $like, $like, $like, $like, $like);
        }

        $whereSql = $where ? ('WHERE ' . implode(' AND ', $where)) : '';

        $countStmt = $pdo->prepare("SELECT COUNT(*) FROM reports r $whereSql");
        $countStmt->execute($params);
        $total = (int)$countStmt->fetchColumn();

        $limit = max(1, min(100, (int)($_GET['limit'] ?? 10)));
        $page = max(1, (int)($_GET['page'] ?? 1));
        $offset = ($page - 1) * $limit;

        $orderSql = ($_GET['order'] ?? '') === 'waiting_priority'
            ? 'ORDER BY r.incident_date ASC, r.created_at ASC'
            : 'ORDER BY r.created_at DESC, r.id DESC';

        $sql = "
            SELECT r.id, r.code, r.reporter_name, r.category, r.title, r.location_detail,
                   r.description, r.photo_path, r.status, r.incident_date, r.created_at,
                   a.name AS area_name
            FROM reports r
            JOIN areas a ON a.id = r.area_id
            $whereSql
            $orderSql
            LIMIT $limit OFFSET $offset
        ";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $rows = array_map('formatReportRow', $stmt->fetchAll());

        jsonOut(['data' => $rows, 'count' => $total]);
    }

    if ($method === 'POST') {
        $body = readJsonBody();

        // [TAG: TX-UPDATE-STATUS] Transaksi admin: update reports.status + insert report_updates
        if ($action === 'update_status') {
            $admin = requireAdmin();
            $reportId = (int)($body['report_id'] ?? 0);
            $status = (string)($body['status'] ?? '');
            $note = isset($body['note']) ? trim((string)$body['note']) : null;
            $photoPath = isset($body['photo_path']) && $body['photo_path'] !== '' ? (string)$body['photo_path'] : null;

            if ($reportId <= 0 || !in_array($status, REPORT_STATUSES, true)) {
                jsonError('Status tidak valid.', 400);
            }
            if ($note !== null && mb_strlen($note) > 1000) {
                jsonError('Catatan maksimal 1000 karakter.', 400);
            }
            if (!isValidPhotoPath($photoPath)) {
                jsonError('Path foto tidak valid.', 400);
            }

            if ($status === 'menunggu') {
                $finalNote = TEMPLATE_MENUNGGU;
                $finalPhoto = null;
            } else {
                if ($note === null || mb_strlen($note) < 5) {
                    jsonError('Catatan minimal 5 karakter.', 400);
                }
                $finalNote = $note;
                $finalPhoto = $photoPath;
            }

            $pdo->beginTransaction();
            try {
                $chk = $pdo->prepare('SELECT id FROM reports WHERE id = ? LIMIT 1');
                $chk->execute([$reportId]);
                if (!$chk->fetch()) {
                    $pdo->rollBack();
                    jsonError('Laporan tidak ditemukan.', 404);
                }

                $upd = $pdo->prepare('UPDATE reports SET status = ? WHERE id = ?');
                $upd->execute([$status, $reportId]);

                $ins = $pdo->prepare('
                    INSERT INTO report_updates (report_id, status, note, photo_path, admin_id)
                    VALUES (?, ?, ?, ?, ?)
                ');
                $ins->execute([$reportId, $status, $finalNote, $finalPhoto, $admin['id']]);
                $pdo->commit();
            } catch (Throwable $e) {
                if ($pdo->inTransaction()) {
                    $pdo->rollBack();
                }
                throw $e;
            }

            jsonOut(['ok' => true]);
        }

        // [TAG: TX-CREATE-REPORT] Transaksi warga: validasi RT -> insert -> buat kode LP-YYYY-XXXX -> riwayat awal
        // Default POST: kirim laporan baru dari Warga
        $reporterName   = trim((string)($body['reporter_name'] ?? ''));
        $areaId         = (int)($body['area_id'] ?? 0);
        $category       = trim((string)($body['category'] ?? ''));
        $title          = trim((string)($body['title'] ?? ''));
        $locationDetail = trim((string)($body['location_detail'] ?? ''));
        $incidentDate   = trim((string)($body['incident_date'] ?? ''));
        $description    = trim((string)($body['description'] ?? ''));
        $photoPath      = isset($body['photo_path']) && $body['photo_path'] !== '' ? (string)$body['photo_path'] : null;

        if (mb_strlen($reporterName) < 3 || mb_strlen($reporterName) > 100) {
            jsonError('Nama pelapor wajib diisi (3–100 karakter).', 400);
        }
        if ($areaId <= 0) {
            jsonError('RT wajib dipilih.', 400);
        }
        if (!in_array($category, REPORT_CATEGORIES, true)) {
            jsonError('Kategori masalah wajib dipilih.', 400);
        }
        if (mb_strlen($title) < 5 || mb_strlen($title) > 120) {
            jsonError('Judul aduan wajib diisi (5–120 karakter).', 400);
        }
        if (mb_strlen($locationDetail) < 3 || mb_strlen($locationDetail) > 150) {
            jsonError('Titik lokasi wajib diisi (3–150 karakter).', 400);
        }
        if (!isValidDateISO($incidentDate) || $incidentDate > todayWib()) {
            jsonError('Tanggal kejadian tidak valid atau di masa depan.', 400);
        }
        if (mb_strlen($description) < 10 || mb_strlen($description) > 2000) {
            jsonError('Deskripsi masalah wajib diisi (10–2000 karakter).', 400);
        }
        if (!isValidPhotoPath($photoPath)) {
            jsonError('Path foto tidak valid.', 400);
        }

        $areaChk = $pdo->prepare('SELECT id FROM areas WHERE id = ? LIMIT 1');
        $areaChk->execute([$areaId]);
        if (!$areaChk->fetch()) {
            jsonError('RT tidak valid.', 400);
        }

        $pdo->beginTransaction();
        try {
            $ins = $pdo->prepare('
                INSERT INTO reports
                    (reporter_name, area_id, category, title, location_detail, incident_date, description, photo_path, status)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            ');
            $ins->execute([
                $reporterName, $areaId, $category, $title, $locationDetail,
                $incidentDate, $description, $photoPath, 'menunggu',
            ]);
            $id = (int)$pdo->lastInsertId();
            $code = sprintf('LP-%s-%04d', date('Y'), $id);

            $pdo->prepare('UPDATE reports SET code = ? WHERE id = ?')->execute([$code, $id]);
            $pdo->prepare('
                INSERT INTO report_updates (report_id, status, note, admin_id)
                VALUES (?, ?, ?, NULL)
            ')->execute([$id, 'menunggu', TEMPLATE_MENUNGGU]);

            $pdo->commit();
        } catch (Throwable $e) {
            if ($pdo->inTransaction()) {
                $pdo->rollBack();
            }
            throw $e;
        }

        jsonOut(['data' => ['id' => $id, 'code' => $code]], 201);
    }

    jsonError('Metode tidak diizinkan.', 405);
} catch (Throwable $e) {
    error_log($e->getMessage());
    jsonError('Terjadi kesalahan server.', 500);
}
```

### [PHP-05] `api/announcements.php`
- **Fungsi**: Endpoint pengumuman RW: active_count, detail, list (filter kedaluwarsa untuk warga), toggle_pin, create, update, & delete (+ hapus foto)
- **Kata Kunci**: `#api-announcements #crud-pengumuman #pin-beranda #filter-kedaluwarsa`
- **Terhubung ke**: `api/config.php, tabel announcements, folder uploads/`

```php
<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

const ANN_CATEGORIES = ['kerja_bakti', 'keamanan', 'sosial', 'umum'];

function formatAnnRow(array $a): array {
    $a['id'] = (int)$a['id'];
    $a['is_pinned'] = (bool)$a['is_pinned'];
    if (!empty($a['created_at']) && !str_contains($a['created_at'], 'T')) {
        $a['created_at'] = str_replace(' ', 'T', $a['created_at']) . '+07:00';
    }
    return $a;
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'list';

try {
    $pdo = getDb();

    if ($method === 'GET') {
        // [TAG: QUERY-ANN-ACTIVE-COUNT] Jumlah pengumuman yang belum kedaluwarsa
        if ($action === 'active_count') {
            $count = (int)$pdo->query('
                SELECT COUNT(*) FROM announcements
                WHERE expires_at IS NULL OR expires_at >= CURDATE()
            ')->fetchColumn();
            jsonOut(['count' => $count]);
        }

        // [TAG: QUERY-ANN-DETAIL] Detail pengumuman (warga dibatasi yang aktif; admin bisa lihat kedaluwarsa)
        if ($action === 'detail') {
            $id = trim((string)($_GET['id'] ?? ''));
            if (!ctype_digit($id)) {
                jsonOut(['data' => null]);
            }
            $includeExpired = ($_GET['include_expired'] ?? '') === '1';
            if ($includeExpired) {
                requireAdmin();
                $stmt = $pdo->prepare('
                    SELECT id, title, category, body, event_date, expires_at, is_pinned, photo_path, created_at
                    FROM announcements WHERE id = ? LIMIT 1
                ');
            } else {
                $stmt = $pdo->prepare('
                    SELECT id, title, category, body, event_date, expires_at, is_pinned, photo_path, created_at
                    FROM announcements
                    WHERE id = ? AND (expires_at IS NULL OR expires_at >= CURDATE())
                    LIMIT 1
                ');
            }
            $stmt->execute([(int)$id]);
            $row = $stmt->fetch();
            jsonOut(['data' => $row ? formatAnnRow($row) : null]);
        }

        // [TAG: QUERY-ANN-LIST] Daftar pengumuman dengan filter is_pinned, kategori, tanggal, q, & paginasi
        // List
        $includeExpired = ($_GET['include_expired'] ?? '') === '1';
        if ($includeExpired) {
            requireAdmin();
        }

        $where = [];
        $params = [];

        if (!$includeExpired) {
            $where[] = '(expires_at IS NULL OR expires_at >= CURDATE())';
        }
        if (($_GET['is_pinned'] ?? '') === '1') {
            $where[] = 'is_pinned = 1';
        }
        $kategori = trim((string)($_GET['kategori'] ?? ''));
        if ($kategori !== '' && in_array($kategori, ANN_CATEGORIES, true)) {
            $where[] = 'category = ?';
            $params[] = $kategori;
        }
        $tanggal = trim((string)($_GET['tanggal'] ?? ''));
        if ($tanggal !== '' && isValidDateISO($tanggal)) {
            $where[] = 'event_date = ?';
            $params[] = $tanggal;
        }
        $q = trim((string)($_GET['q'] ?? ''));
        if ($q !== '') {
            $like = '%' . mb_substr($q, 0, 100) . '%';
            $where[] = '(title LIKE ? OR body LIKE ?)';
            array_push($params, $like, $like);
        }

        $whereSql = $where ? ('WHERE ' . implode(' AND ', $where)) : '';

        $countStmt = $pdo->prepare("SELECT COUNT(*) FROM announcements $whereSql");
        $countStmt->execute($params);
        $total = (int)$countStmt->fetchColumn();

        $limit = max(1, min(100, (int)($_GET['limit'] ?? 10)));
        $page = max(1, (int)($_GET['page'] ?? 1));
        $offset = ($page - 1) * $limit;

        $stmt = $pdo->prepare("
            SELECT id, title, category, body, event_date, expires_at, is_pinned, photo_path, created_at
            FROM announcements
            $whereSql
            ORDER BY is_pinned DESC, created_at DESC, id DESC
            LIMIT $limit OFFSET $offset
        ");
        $stmt->execute($params);
        $rows = array_map('formatAnnRow', $stmt->fetchAll());

        jsonOut(['data' => $rows, 'count' => $total]);
    }

    if ($method === 'POST') {
        $admin = requireAdmin();
        $body = readJsonBody();

        // [TAG: ADMIN-ANN-PIN] Semat / lepas semat pengumuman di Beranda (404 jika id tidak ada)
        if ($action === 'toggle_pin') {
            $id = (int)($body['id'] ?? 0);
            $isPinned = !empty($body['is_pinned']) ? 1 : 0;
            if ($id <= 0) {
                jsonError('ID tidak valid.', 400);
            }
            $chk = $pdo->prepare('SELECT id FROM announcements WHERE id = ? LIMIT 1');
            $chk->execute([$id]);
            if (!$chk->fetch()) {
                jsonError('Pengumuman tidak ditemukan.', 404);
            }
            $stmt = $pdo->prepare('UPDATE announcements SET is_pinned = ? WHERE id = ?');
            $stmt->execute([$isPinned, $id]);
            jsonOut(['ok' => true]);
        }

        // [TAG: ADMIN-ANN-DELETE] Hapus baris DB + file banner WebP lokal jika ada
        if ($action === 'delete') {
            $id = (int)($body['id'] ?? 0);
            if ($id <= 0) {
                jsonError('ID tidak valid.', 400);
            }
            $sel = $pdo->prepare('SELECT photo_path FROM announcements WHERE id = ? LIMIT 1');
            $sel->execute([$id]);
            $row = $sel->fetch();
            if (!$row) {
                jsonError('Pengumuman tidak ditemukan.', 404);
            }
            $del = $pdo->prepare('DELETE FROM announcements WHERE id = ?');
            $del->execute([$id]);
            if (!empty($row['photo_path'])) {
                deleteLocalPhoto($row['photo_path']);
            }
            jsonOut(['ok' => true]);
        }

        // [TAG: ADMIN-ANN-UPSERT] Tambah atau perbarui pengumuman + bersihkan foto lama
        if ($action === 'create' || $action === 'update') {
            $title     = trim((string)($body['title'] ?? ''));
            $category  = trim((string)($body['category'] ?? ''));
            $eventDate = trim((string)($body['event_date'] ?? ''));
            $expiresAt = isset($body['expires_at']) && trim((string)$body['expires_at']) !== '' ? trim((string)$body['expires_at']) : null;
            $textBody  = trim((string)($body['body'] ?? ''));
            $isPinned  = !empty($body['is_pinned']) ? 1 : 0;
            $photoPath = isset($body['photo_path']) && $body['photo_path'] !== '' ? (string)$body['photo_path'] : null;

            if (mb_strlen($title) < 5 || mb_strlen($title) > 150) {
                jsonError('Judul wajib diisi (5–150 karakter).', 400);
            }
            if (!in_array($category, ANN_CATEGORIES, true)) {
                jsonError('Kategori wajib dipilih.', 400);
            }
            if (!isValidDateISO($eventDate)) {
                jsonError('Tanggal pelaksanaan wajib diisi.', 400);
            }
            if ($expiresAt !== null && (!isValidDateISO($expiresAt) || $expiresAt < $eventDate)) {
                jsonError('Masa berlaku tidak boleh sebelum tanggal pelaksanaan.', 400);
            }
            if (mb_strlen($textBody) < 10 || mb_strlen($textBody) > 5000) {
                jsonError('Isi pengumuman wajib diisi (10–5000 karakter).', 400);
            }
            if (!isValidPhotoPath($photoPath)) {
                jsonError('Path foto tidak valid.', 400);
            }

            if ($action === 'update') {
                $id = (int)($body['id'] ?? 0);
                if ($id <= 0) {
                    jsonError('ID tidak valid.', 400);
                }
                $oldStmt = $pdo->prepare('SELECT photo_path FROM announcements WHERE id = ? LIMIT 1');
                $oldStmt->execute([$id]);
                $old = $oldStmt->fetch();
                if (!$old) {
                    jsonError('Pengumuman tidak ditemukan.', 404);
                }

                $upd = $pdo->prepare('
                    UPDATE announcements
                    SET title = ?, category = ?, event_date = ?, expires_at = ?, body = ?, is_pinned = ?, photo_path = ?
                    WHERE id = ?
                ');
                $upd->execute([$title, $category, $eventDate, $expiresAt, $textBody, $isPinned, $photoPath, $id]);

                if (!empty($old['photo_path']) && $old['photo_path'] !== $photoPath) {
                    deleteLocalPhoto($old['photo_path']);
                }
                jsonOut(['data' => ['id' => $id]]);
            }

            $ins = $pdo->prepare('
                INSERT INTO announcements (title, category, event_date, expires_at, body, is_pinned, photo_path, created_by)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ');
            $ins->execute([$title, $category, $eventDate, $expiresAt, $textBody, $isPinned, $photoPath, $admin['id']]);
            jsonOut(['data' => ['id' => (int)$pdo->lastInsertId()]], 201);
        }

        jsonError('Aksi tidak dikenali.', 400);
    }

    jsonError('Metode tidak diizinkan.', 405);
} catch (Throwable $e) {
    error_log($e->getMessage());
    jsonError('Terjadi kesalahan server.', 500);
}
```

### [PHP-06] `api/contacts.php`
- **Fungsi**: Endpoint direktori kontak darurat RW: list + pencarian q, serta CRUD admin (create/update/delete)
- **Kata Kunci**: `#api-contacts #crud-kontak #kontak-darurat`
- **Terhubung ke**: `api/config.php, tabel emergency_contacts`

```php
<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'list';

try {
    $pdo = getDb();

    // [TAG: QUERY-CONTACTS-LIST] Ambil kontak urut sort_order ASC, id ASC + filter pencarian
    if ($method === 'GET') {
        $q = trim((string)($_GET['q'] ?? ''));
        if ($q !== '') {
            $like = '%' . mb_substr($q, 0, 100) . '%';
            $stmt = $pdo->prepare('
                SELECT id, name, role, phone, whatsapp, sort_order
                FROM emergency_contacts
                WHERE name LIKE ? OR role LIKE ? OR phone LIKE ?
                ORDER BY sort_order ASC, id ASC
            ');
            $stmt->execute([$like, $like, $like]);
        } else {
            $stmt = $pdo->query('
                SELECT id, name, role, phone, whatsapp, sort_order
                FROM emergency_contacts
                ORDER BY sort_order ASC, id ASC
            ');
        }
        $rows = $stmt->fetchAll();
        foreach ($rows as &$r) {
            $r['id'] = (int)$r['id'];
            $r['sort_order'] = (int)$r['sort_order'];
        }
        jsonOut(['data' => $rows]);
    }

    if ($method === 'POST') {
        requireAdmin();
        $body = readJsonBody();

        // [TAG: ADMIN-CONTACT-DELETE] Hapus kontak darurat (admin only)
        if ($action === 'delete') {
            $id = (int)($body['id'] ?? 0);
            if ($id <= 0) {
                jsonError('ID tidak valid.', 400);
            }
            $stmt = $pdo->prepare('DELETE FROM emergency_contacts WHERE id = ?');
            $stmt->execute([$id]);
            if ($stmt->rowCount() === 0) {
                jsonError('Kontak tidak ditemukan.', 404);
            }
            jsonOut(['ok' => true]);
        }

        // [TAG: ADMIN-CONTACT-UPSERT] Validasi & simpan/ubah kontak (404 jika id update tidak ditemukan)
        if ($action === 'create' || $action === 'update') {
            $name     = trim((string)($body['name'] ?? ''));
            $role     = trim((string)($body['role'] ?? ''));
            $phone    = trim((string)($body['phone'] ?? ''));
            $whatsapp = isset($body['whatsapp']) && trim((string)$body['whatsapp']) !== '' ? trim((string)$body['whatsapp']) : null;

            $digits = preg_replace('/\D/', '', $phone);
            if (mb_strlen($name) < 3 || mb_strlen($name) > 120) {
                jsonError('Nama kontak wajib diisi (min. 3 karakter).', 400);
            }
            if (mb_strlen($role) < 3 || mb_strlen($role) > 160) {
                jsonError('Peran/keterangan wajib diisi.', 400);
            }
            if (mb_strlen($phone) < 6 || mb_strlen($phone) > 60 || strlen($digits) < 3) {
                jsonError('Nomor telepon/WhatsApp tidak valid.', 400);
            }

            if ($action === 'update') {
                $id = (int)($body['id'] ?? 0);
                if ($id <= 0) {
                    jsonError('ID tidak valid.', 400);
                }
                $chk = $pdo->prepare('SELECT id FROM emergency_contacts WHERE id = ? LIMIT 1');
                $chk->execute([$id]);
                if (!$chk->fetch()) {
                    jsonError('Kontak tidak ditemukan.', 404);
                }
                $stmt = $pdo->prepare('
                    UPDATE emergency_contacts SET name = ?, role = ?, phone = ?, whatsapp = ?
                    WHERE id = ?
                ');
                $stmt->execute([$name, $role, $phone, $whatsapp, $id]);
                jsonOut(['data' => ['id' => $id]]);
            }

            $stmt = $pdo->prepare('
                INSERT INTO emergency_contacts (name, role, phone, whatsapp)
                VALUES (?, ?, ?, ?)
            ');
            $stmt->execute([$name, $role, $phone, $whatsapp]);
            jsonOut(['data' => ['id' => (int)$pdo->lastInsertId()]], 201);
        }

        jsonError('Aksi tidak dikenali.', 400);
    }

    jsonError('Metode tidak diizinkan.', 405);
} catch (Throwable $e) {
    error_log($e->getMessage());
    jsonError('Terjadi kesalahan server.', 500);
}
```

### [PHP-07] `api/upload.php`
- **Fungsi**: Endpoint penyimpanan file lokal: validasi MIME real WebP via finfo (<= 2 MB) ke uploads/ & hapus foto admin
- **Kata Kunci**: `#api-upload #webp-validation #finfo #local-storage`
- **Terhubung ke**: `api/config.php, folder uploads/, user/js/pages/form.js, admin/js/pages/*.js`

```php
<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'upload';

try {
    if ($method !== 'POST') {
        jsonError('Metode tidak diizinkan.', 405);
    }

    // [TAG: UPLOAD-DELETE-ADMIN] Hapus file WebP lokal (khusus admin yang login)
    if ($action === 'delete') {
        requireAdmin();
        $body = readJsonBody();
        $path = (string)($body['path'] ?? '');
        deleteLocalPhoto($path);
        jsonOut(['ok' => true]);
    }

    if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
        jsonError('File foto tidak ditemukan atau gagal diunggah.', 400);
    }

    $file = $_FILES['file'];
    if ((int)$file['size'] <= 0 || (int)$file['size'] > MAX_UPLOAD_BYTES) {
        jsonError('Ukuran foto maksimal 2 MB.', 400);
    }

    // [TAG: UPLOAD-VERIFY-WEBP] Verifikasi isi file asli adalah image/webp (maks 2 MB)
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mime = $finfo->file($file['tmp_name']);
    if ($mime !== 'image/webp') {
        jsonError('Format foto wajib WebP.', 400);
    }

    $uploadDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'uploads';
    if (!is_dir($uploadDir) && !mkdir($uploadDir, 0755, true) && !is_dir($uploadDir)) {
        jsonError('Gagal menyiapkan folder penyimpanan foto.', 500);
    }

    // [TAG: UPLOAD-SAVE-LOCAL] Simpan dengan nama acak aman di folder uploads/
    $filename = bin2hex(random_bytes(16)) . '.webp';
    $dest = $uploadDir . DIRECTORY_SEPARATOR . $filename;
    if (!move_uploaded_file($file['tmp_name'], $dest)) {
        jsonError('Gagal menyimpan file foto.', 500);
    }

    jsonOut(['path' => 'uploads/' . $filename]);
} catch (Throwable $e) {
    error_log($e->getMessage());
    jsonError('Gagal mengunggah foto.', 500);
}
```

### [PHP-08] `database/tools/make_admin.php`
- **Fungsi**: Skrip CLI khusus terminal untuk membuat atau mengganti password akun Pengurus RW di tabel admins
- **Kata Kunci**: `#cli-make-admin #password-hash #admin-account`
- **Terhubung ke**: `api/config.php, tabel admins`

```php
<?php
declare(strict_types=1);

// [TAG: CLI-ONLY-GUARD] Tolak akses jika dipanggil lewat browser/HTTP
if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    header('Content-Type: text/plain; charset=utf-8');
    exit("Akses ditolak: skrip ini hanya dapat dijalankan lewat CLI.\n");
}

require_once dirname(__DIR__, 2) . '/api/config.php';

function promptLine(string $label): string {
    echo $label;
    $line = fgets(STDIN);
    return $line === false ? '' : trim($line);
}

// [TAG: CLI-HIDDEN-PROMPT] Input password tersembunyi (Windows PowerShell / Unix stty)
function promptHidden(string $label): string {
    echo $label;
    if (stripos(PHP_OS_FAMILY, 'Windows') !== false) {
        $cmd = 'powershell -NoProfile -Command "$s = Read-Host -AsSecureString; [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($s))"';
        $val = shell_exec($cmd);
        echo PHP_EOL;
        return $val === null ? '' : rtrim($val, "\r\n");
    }
    if (function_exists('shell_exec') && trim((string)shell_exec('command -v stty')) !== '') {
        shell_exec('stty -echo');
        $line = fgets(STDIN);
        shell_exec('stty echo');
        echo PHP_EOL;
        return $line === false ? '' : rtrim($line, "\r\n");
    }
    $line = fgets(STDIN);
    return $line === false ? '' : rtrim($line, "\r\n");
}

echo "=== Buat / Perbarui Akun Pengurus RW (RW Peduli) ===\n";

$username = strtolower(promptLine('Username (3-50 karakter, huruf/angka/._-): '));
if (!preg_match('/^[a-z0-9._-]{3,50}$/', $username)) {
    fwrite(STDERR, "Error: Username tidak valid.\n");
    exit(1);
}

$fullName = promptLine('Nama lengkap (3-100 karakter): ');
if (mb_strlen($fullName) < 3 || mb_strlen($fullName) > 100) {
    fwrite(STDERR, "Error: Nama lengkap wajib 3-100 karakter.\n");
    exit(1);
}

$password = promptHidden('Password (min. 6 karakter): ');
if (mb_strlen($password) < 6) {
    fwrite(STDERR, "Error: Password minimal 6 karakter.\n");
    exit(1);
}

$confirm = promptHidden('Ulangi password: ');
if ($password !== $confirm) {
    fwrite(STDERR, "Error: Konfirmasi password tidak cocok.\n");
    exit(1);
}

try {
    // [TAG: CLI-UPSERT-ADMIN] Simpan atau perbarui akun pengurus dengan bcrypt/argon2
    $hash = password_hash($password, PASSWORD_DEFAULT);
    $pdo = getDb();
    $stmt = $pdo->prepare('
        INSERT INTO admins (username, password_hash, full_name)
        VALUES (?, ?, ?)
        ON DUPLICATE KEY UPDATE
            password_hash = VALUES(password_hash),
            full_name = VALUES(full_name)
    ');
    $stmt->execute([$username, $hash, $fullName]);
    echo "Sukses: Akun pengurus '$username' ($fullName) berhasil disimpan.\n";
} catch (Throwable $e) {
    fwrite(STDERR, "Gagal menyimpan akun pengurus: " . $e->getMessage() . "\n");
    exit(1);
}
```

