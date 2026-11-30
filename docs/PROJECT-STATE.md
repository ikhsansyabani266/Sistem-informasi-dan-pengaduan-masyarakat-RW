# PROJECT-STATE — RW Peduli

Diperbarui: 30 Nov 2026 · Tahap aktif: **6 (perapian, hardening keamanan/DB, & sinkronisasi dokumentasi) — selesai**

## Keputusan stack (menimpa PRD §11, AGENTS §2, ARCHITECTURE)
Atas permintaan pengguna: **HTML + CSS eksternal + JavaScript (ES module, tanpa build) + Supabase** menggantikan PHP/MySQL/Tailwind. Kebutuhan fungsional PRD tetap berlaku.

| Dokumen lama | Padanan baru |
|---|---|
| PHP router/controller/view | Dua SPA statis terpisah: Warga (`user/index.html`) & Pengurus (`admin/index.html`) dengan hash router |
| MySQL + PDO | Supabase Postgres + `@supabase/supabase-js@2.119.0` (di-pin eksplisit di `shared/js/supabase.js`) |
| `password_hash`, sesi PHP, CSRF | Supabase Auth (pengurus) — token JWT + listener `onAuthStateChange` |
| Validasi server (Validator) | `CHECK` constraint (zona waktu WIB `Asia/Jakarta`) + RLS di DB, plus validasi form per-field & kalender `isValidDateISO()` di JS |
| `PhotoUploader` (finfo) | Konversi otomatis di klien ke **WebP ≤ 2 MB** (`shared/js/image.js`) + Supabase Storage bucket `report-photos` |
| `AuthMiddleware` | RLS `is_admin()` + guard rute `getAdmin()` di aplikasi Pengurus |
| Tailwind CDN | CSS eksternal terpisah: `shared/css/base.css`, `user/css/user.css`, `admin/css/admin.css` |

## Rencana tahap
| Tahap | Isi | Status |
|---|---|---|
| 1 | Skema+RLS+seed, CSS token, router, komponen, Beranda, Daftar+filter, Detail+timeline, Informasi + detail | ✅ |
| 2 | Pemisahan file Warga & Pengurus, CSS eksternal, Form pengaduan (validasi per-field, upload foto, simpan + code), halaman sukses | ✅ |
| 3 | Konversi foto otomatis ke WebP, Login Supabase Auth, guard admin, Dashboard + grafik | ✅ |
| 4 | Kelola laporan + Perbarui Status (riwayat transaksi RPC), Kelola Informasi (tambah/edit/hapus + sheet), Kontak Darurat | ✅ |
| 5 | Provisioning Supabase, pembuatan akun Pengurus RW, uji end-to-end REST/Auth/RPC, finalisasi dokumen | ✅ |
| 6 | Hardening kredensial, migrasi DB `002_hardening.sql` (WIB + status khusus RPC), pembersihan inline style & focus trap sheet, sinkronisasi dokumen | ✅ |

## Proyek Supabase Aktif
- **Nama Proyek**: `RW Peduli` (`vxcpynrzgfmctlycrevs`, region `ap-southeast-1`)
- **URL**: `https://vxcpynrzgfmctlycrevs.supabase.co` (sudah terpasang di `shared/js/config.js`)
- **Akun Pengurus RW**: Buat akun pengurus lewat `database/create_admin.sql` dengan password sendiri.

## Cara menjalankan di lokal
Jalankan server HTTP statis dari folder `Sistem informasi dan pengaduan masyarakat`:
```powershell
npx serve .
# atau
python -m http.server 8000
```
- **Aplikasi Warga**: `http://localhost:8000/`
- **Aplikasi Pengurus RW**: `http://localhost:8000/admin/`

## Struktur Proyek Final
```
user/                      ← Aplikasi Warga (User)
  ├── index.html
  ├── css/user.css
  └── js/
      ├── app.js
      ├── nav.js
      └── pages/{warga,form}.js
admin/                     ← Aplikasi Pengurus RW (Admin)
  ├── index.html
  ├── css/admin.css
  └── js/
      ├── app.js
      ├── auth.js
      ├── nav.js
      ├── components.js
      └── pages/{login,dashboard,reports,announcements,contacts}.js
shared/                    ← Kode & Gaya Bersama (dipakai User & Admin)
  ├── css/base.css
  └── js/{config,supabase,helpers,icons,image,components,router,app-core}.js
database/                  ← schema.sql, seed.sql, create_admin.sql, migrations/002_hardening.sql
docs/                      ← PROJECT-STATE.md, ARCHITECTURE.md, DATABASE.md, ROUTES.md, UI-SPEC.md
index.html                 ← Pengalih otomatis ke user/index.html
.gitignore  AGENTS.md  PRD.md  PROJECT-GUARDRAILS.md  README.md
```

## Pengecualian Inline Style yang Diizinkan
Seluruh atribut `style="..."` statis pada file `.js` telah dipindahkan ke kelas CSS di `shared/css/base.css`. Satu-satunya `style="..."` inline yang dipertahankan karena nilainya dihitung dinamis dari data adalah:
- `admin/js/pages/dashboard.js` (`barList`): `style="width:${(total / max) * 100}%"` pada elemen `.bar-fill` untuk menentukan lebar grafik batang proporsional.

## Log Perubahan (30 Nov 2026)
- **Tahap 1 (Keamanan Kredensial)**: Menghapus seluruh kredensial admin dari `README.md`, `docs/PROJECT-STATE.md`, dan `database/create_admin.sql` (diganti placeholder `<GANTI_USERNAME>`, `<GANTI_PASSWORD>`, `<GANTI_NAMA>` dengan guard pengecekan di SQL), serta menambahkan `.gitignore`.
- **Tahap 2 (Migrasi Database `002_hardening.sql`)**: Menambahkan `database/migrations/002_hardening.sql` dan menyinkronkan `database/schema.sql` serta proyek Supabase aktif untuk: (a) memakai zona waktu `Asia/Jakarta` (WIB) pada `reports_incident_date_check`, `ann_read_public`, dan `ann_read_admin`; (b) menonaktifkan/menghapus jalur `UPDATE` langsung ke `public.reports` dan `INSERT` langsung ke `public.report_updates` sehingga perubahan status laporan hanya bisa melalui RPC `public.update_report_status`.
- **Tahap 3 (Perbaikan JavaScript)**:
  - `overdueDays(report)` dan `daysSince(isoStr)` di `shared/js/helpers.js` dihitung murni dari selisih hari kalender lokal `new Date(report.created_at)` (mengembalikan `0` jika `created_at` tidak ada).
  - Menambahkan komentar penjelasan pada `.remove([...])` di `user/js/pages/form.js`, `admin/js/pages/reports.js`, dan `admin/js/pages/announcements.js` bahwa pembersihan foto di Storage bersifat *best-effort* sesuai RLS `photos_delete`.
  - Memperbaiki `normalizeWa` di `shared/js/components.js` agar mengembalikan `''` bila tidak ditemukan segmen nomor seluler (`08...`/`628...`/`+628...`).
  - Mem-pin `@supabase/supabase-js` di `shared/js/supabase.js` ke versi eksak `2.119.0`.
- **Tahap 4 (Kerapian Kode & Aksesibilitas)**:
  - Memindahkan seluruh inline `style="..."` statis dari file `.js` ke kelas utilitas di `shared/css/base.css` (menyisakan hanya `style="width:${...}%"` dinamis pada `.bar-fill`).
  - Mengganti `onclick="location.reload()"` di `shared/js/app-core.js` dengan `addEventListener`.
  - Menambahkan helper focus trap keyboard (`bindSheetTrap` di `shared/js/components.js`) untuk `categorySheet`, `dateSheet`, dan `deleteSheet`.
- **Tahap 5 (Sinkronisasi Dokumentasi)**: Memperbarui `PRD.md`, `docs/ROUTES.md`, `docs/DATABASE.md`, `PROJECT-GUARDRAILS.md`, `AGENTS.md`, dan `docs/PROJECT-STATE.md`.

## Batasan yang diketahui (sengaja tidak dikerjakan)
1. **Belum ada perlindungan spam/moderasi laporan**: Warga melapor tanpa login (`anon`) sesuai desain PRD; pembatasan laju pengiriman atau moderasi sebelum tampil belum diterapkan agar tidak menambah alur/skema baru.
2. **Foto yatim dari warga bisa tersisa di Storage karena policy delete khusus admin**: Jika pengiriman form laporan warga gagal setelah foto terunggah ke bucket `report-photos`, panggilan `.remove([photoPath])` dari klien `anon` ditolak secara senyap oleh policy RLS `photos_delete` (yang hanya mengizinkan `public.is_admin()` demi mencegah warga menghapus foto laporan warga lain).
3. **Rate limit login hanya di sisi klien (perlindungan utama ada di Supabase Auth)**: Pembatasan 5 percobaan gagal per 10 menit di `admin/js/auth.js` disimpan di `localStorage` browser sebagai pengaman UX, sedangkan pembatasan brute-force tingkat server ditangani oleh rate limiter bawaan Supabase Auth.
