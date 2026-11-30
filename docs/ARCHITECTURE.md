# ARCHITECTURE — RW Peduli

## 1. Stack Teknologi

| Lapisan | Pilihan | Catatan |
|---|---|---|
| Frontend | HTML5 + CSS3 Eksternal + JavaScript (ES Module) | Tanpa build step, berjalan langsung di peramban modern |
| Pemisahan Aplikasi | Multi-Page Entry (`user/` dan `admin/`) | Masing-masing memakai hash router (`shared/js/router.js`) |
| Database | Supabase PostgreSQL 17 | Akses lewat `@supabase/supabase-js@2.119.0` (di-pin di `shared/js/supabase.js`) + fungsi RPC |
| Keamanan Data | Row Level Security (RLS) + `SECURITY DEFINER` RPC | Ditegakkan di level database (`database/schema.sql` & `database/migrations/002_hardening.sql`) |
| Autentikasi | Supabase Auth (Email/Password) | Hanya untuk Pengurus RW (`username@rwpeduli.local`); warga tanpa login |
| Penyimpanan Foto | Supabase Storage (`report-photos`) | Konversi otomatis di peramban ke **WebP ≤ 2 MB** (`shared/js/image.js`) |

## 2. Struktur Folder

- `user/`: Aplikasi Warga (`index.html`, `css/user.css`, `js/app.js`, `js/nav.js`, `js/pages/{warga,form}.js`).
- `admin/`: Aplikasi Pengurus RW (`index.html`, `css/admin.css`, `js/app.js`, `js/auth.js`, `js/nav.js`, `js/components.js`, `js/pages/{login,dashboard,reports,announcements,contacts}.js`).
- `shared/`: Kode dan CSS bersama (`css/base.css`, `js/{config,supabase,helpers,icons,image,components,router,app-core}.js`).
- `database/`: `schema.sql`, `seed.sql`, `create_admin.sql`, `migrations/002_hardening.sql`.
- `docs/`: `PROJECT-STATE.md`, `ARCHITECTURE.md`, `DATABASE.md`, `ROUTES.md`, `UI-SPEC.md`.

## 3. Alur Data & Keamanan

1. **Escape Output HTML**: Seluruh data dinamis dari database melewati helper `esc()` di `shared/js/helpers.js` sebelum dirender ke DOM.
2. **Validasi Ganda (Client & Database)**:
   - Di klien: validasi per-field dengan pesan Bahasa Indonesia serta validasi kalender `isValidDateISO()`.
   - Di database: `CHECK` constraint pada panjang teks, format path foto `uploads/%.webp`, batas tanggal kejadian mengacu zona waktu WIB `(now() at time zone 'Asia/Jakarta')::date`, serta kebijakan RLS per peran (`anon` vs `authenticated` + `public.is_admin()`).
3. **Konversi Foto WebP**:
   - Semua foto (pengaduan warga, bukti tindak lanjut `Diproses`/`Selesai` oleh admin, dan banner pengumuman) dikonversi otomatis ke `image/webp` (maks. dimensi 1600 px, ukuran ≤ 2 MB) di peramban sebelum diunggah ke bucket `report-photos`.
4. **Transaksi Pembaruan Status (`update_report_status`)**:
   - Satu-satunya jalur untuk mengubah `reports.status` dan mencatat baris baru di `report_updates` (beserta `note` dan `photo_path` terpisah untuk tahap `diproses` dan `selesai`, serta template tetap untuk `menunggu`) dalam satu transaksi PostgreSQL (`SECURITY DEFINER`). Tidak ada policy RLS `UPDATE` langsung pada `public.reports` atau `INSERT` langsung pada `public.report_updates`.
