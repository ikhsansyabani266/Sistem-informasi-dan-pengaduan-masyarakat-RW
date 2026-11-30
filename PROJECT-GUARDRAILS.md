# PROJECT-GUARDRAILS.md — Kontrak Teknis & Aturan Penjaga Alur Sistem

Proyek: **RW Peduli** — Sistem Pengaduan Lingkungan & Informasi Warga RW  
Status: **Kontrak Mengikat (Mandatory Baseline)** — Wajib dibaca di setiap sesi sebelum mengubah kode, skema database, atau dokumentasi.

---

## 1. Prinsip "Do Not Break Existing Flow" (Jaga Alur yang Sudah Rapi)

Seluruh layar, rute, komponen, dan state di bawah ini adalah **baseline produksi yang sudah stabil**. Dilarang mengubah struktur rute, menghilangkan field, menghapus state, atau memutus alur tanpa izin eksplisit pengguna. Setiap perubahan fitur atau perbaikan bug **wajib bersifat *additive*** (menambah/memperbaiki tanpa merusak alur yang sudah ada).

### 1.1 Baseline Alur Warga (`user/index.html` → `user/js/`)
Navigasi bawah Warga (`user/js/nav.js`): **Beranda (`#/`) · Pengaduan (`#/pengaduan`) · Informasi (`#/informasi`) · Darurat (`#/kontak`)**.

| Layar / State | Rute Hash | File Penanggung Jawab | Kontrak Alur & State yang Wajib Dijaga |
|---|---|---|---|
| **01-Beranda** | `#/` | `user/js/pages/warga.js` (`beranda`) | Hero ajakan + CTA, 3 kartu statistik dari RPC `get_report_stats()`, daftar **Informasi Penting** (`announcements.is_pinned = true` & aktif), FAB `+ Lapor`, tautan samar `Portal Pengurus RW` di footer menuju `../admin/index.html#/login`. |
| **02-Daftar Pengaduan** (+ State `02a` Tanpa Hasil, `02b` Sheet Kategori, `02c` Terfilter, & Filter Tanggal) | `#/pengaduan` | `user/js/pages/warga.js` (`pengaduanDaftar`) | Pencarian (`q` pada `code`, `reporter_name`, `title`, `location_detail`, `description`), chip `status` (`Semua`, `menunggu`, `diproses`, `selesai`), tombol `Filter Kategori` (bottom sheet), tombol `Filter Tanggal` (bottom sheet kalender `incident_date`), paginasi 10 item, empty state + tombol `Reset Pencarian`. |
| **03-Form Pengaduan** (+ State `03a` Validasi Error) | `#/pengaduan/baru` | `user/js/pages/form.js` (`pengaduanForm`) | 8 field (`reporter_name`, `area_id` dari tabel `areas` RT 01–06, `category`, `title`, `location_detail`, `incident_date` ≤ hari ini WIB, `description`, `photo` opsional). Foto otomatis dikonversi di browser ke **WebP ≤ 2 MB** (`shared/js/image.js`). Error tampil merah per-field tanpa menghapus isian lain. Jika insert DB gagal, penghapusan foto di Storage dicoba secara *best-effort* (policy `photos_delete` hanya mengizinkan admin). |
| **03b-Sukses Pengaduan** | `#/pengaduan/sukses/:code` | `user/js/pages/form.js` (`pengaduanSukses`) | Menampilkan kode laporan `#LP-YYYY-XXXX` dari DB, tombol `Lihat Laporan Saya` (`#/pengaduan/:code`) & `Kembali ke Beranda`. Refresh halaman tidak boleh mengirim ulang laporan. |
| **04-Detail Pengaduan** (+ State `04a` Diproses & Selesai) | `#/pengaduan/:code` | `user/js/pages/warga.js` (`pengaduanDetail`) | Menampilkan identitas laporan, RT, titik lokasi, tanggal kejadian, foto warga (jika ada), deskripsi, nama pelapor, dan **Riwayat Tindak Lanjut (`timeline`)** 3 tahap dengan tampilan berbeda antara `Menunggu` (template tetap), `Diproses` (catatan + foto pengerjaan), dan `Selesai` (catatan + foto hasil akhir). |
| **05-Papan Informasi** | `#/informasi` | `user/js/pages/warga.js` (`informasiDaftar`) | Menampilkan seluruh berita aktif (`expires_at IS NULL OR expires_at >= (now() at time zone 'Asia/Jakarta')::date`), diurutkan `is_pinned DESC, created_at DESC`. Mendukung cari `q`, chip `kategori`, dan `Filter Tanggal Pelaksanaan`. Kartu memakai banner foto atau ilustrasi SVG per kategori (tanpa emoji). |
| **06-Detail Pengumuman** | `#/informasi/:id` | `user/js/pages/warga.js` (`informasiDetail`) | Menampilkan badge kategori + badge `Penting` (jika `is_pinned`), judul, tanggal terbit, hero banner/foto, kotak jadwal pelaksanaan & masa berlaku, serta isi berformat paragraf/daftar butir. Pengumuman kedaluwarsa wajib menampilkan *not found* bagi warga. |
| **07-Kontak Darurat** | `#/kontak` | `user/js/pages/warga.js` (`kontakDarurat`) | Direktori nomor darurat warga dari `public.emergency_contacts` (Damkar, Ambulans, IGD RS/Puskesmas, PPSU, Polsek, PLN) dengan pencarian dan tombol langsung **Telepon (`tel:`)** serta **WA (`https://wa.me/`)** (tombol WA hanya aktif bila nomor memiliki segmen seluler `08...`/`628...`/`+628...`). |

### 1.2 Baseline Alur Pengurus RW / Admin (`admin/index.html` → `admin/js/`)
Navigasi bawah Admin (`admin/js/nav.js`): **Dashboard (`#/`) · Laporan (`#/laporan`) · Informasi (`#/informasi`) · Keluar (`data-action="logout"`)**.

| Layar / State | Rute Hash | File Penanggung Jawab | Kontrak Alur & State yang Wajib Dijaga |
|---|---|---|---|
| **07-Login** (+ State `07a` Login Error & Rate Limit) | `#/login` | `admin/js/pages/login.js`, `admin/js/auth.js` | Input `username` (dipetakan ke `<username>@rwpeduli.local`) + `password` + toggle ikon mata. Pesan gagal seragam: `"Username atau password salah."`. Pembatasan sisi klien 5 gagal / 10 menit. Wajib memverifikasi keberadaan baris di tabel `public.admins`. |
| **08-Dashboard** | `#/` | `admin/js/pages/dashboard.js` | Sapaan waktu + nama pengurus, **Banner Peringatan Prioritas** untuk laporan `menunggu` yang terlewat **> 2 hari kalender lokal sejak `created_at`** (`overdueDays(r) > 0`, dihitung hanya dari `created_at` dan menghasilkan `0` bila `created_at` tidak tersedia) dengan tombol `Langsung Proses` (`#/laporan/:id?aksi=diproses`), 3 kartu statistik, grafik batang + persentase **Laporan per Kategori** (`get_category_stats()`), grafik batang + persentase **Laporan per RT** (`get_area_stats()`), daftar laporan menunggu terbaru, dan ringkasan Kontak Darurat RW. |
| **09-Kelola Laporan** (+ State `09b` Banner Sukses, `09c/09d` Filter Kategori & Tanggal) | `#/laporan` | `admin/js/pages/reports.js` (`laporanDaftar`) | Menampilkan seluruh laporan warga lengkap dengan nomor `#LP-...`, nama pelapor, cuplikan deskripsi, badge `Terlewat X hari` (berdasarkan selisih hari kalender lokal dari `created_at` > 2 hari saat status `menunggu`), badge `Foto`, pencarian, chip status, filter kategori, dan filter tanggal. |
| **09a-Perbarui Status** | `#/laporan/:id` | `admin/js/pages/reports.js` (`laporanStatus`) | Menampilkan seluruh 8 field laporan warga + foto lampiran warga + segmented control 3 tahap yang **terpisah panel inputnya**: <br>1. `Menunggu`: **Template tetap** (`TEMPLATE_MENUNGGU`), tidak ditulis manual.<br>2. `Diproses`: Textarea catatan pengerjaan (wajib ≥ 5 karakter) + upload foto bukti proses (WebP).<br>3. `Selesai`: Textarea catatan hasil penyelesaian (wajib ≥ 5 karakter) + upload foto bukti selesai (WebP).<br>Menyimpan lewat RPC transaksi `update_report_status`. |
| **10-Kelola Informasi** (+ State `10c` Sheet Hapus, `10d/10e/10f` Banner Flash) | `#/informasi` | `admin/js/pages/announcements.js` (`informasiDaftar`) | Menampilkan semua pengumuman (termasuk yang berlabel `Kedaluwarsa`), filter cari & tanggal pelaksanaan, tombol cepat **`Pin ke Beranda` / `Lepas Pin Beranda`**, tombol `Edit`, tombol `Hapus` (dengan bottom sheet konfirmasi + hapus file foto di Storage), dan FAB `+ Tambah`. |
| **10a/10b-Tambah & Edit Informasi** | `#/informasi/baru`, `#/informasi/:id/edit` | `admin/js/pages/announcements.js` (`informasiBaru`, `informasiEdit`) | Form `title`, `category`, `event_date`, `expires_at`, `body`, checkbox `is_pinned` (*Tampilkan di Beranda Warga*), dan upload foto banner opsional (otomatis WebP). Saat foto diganti/dihapus, foto lama di Storage ikut dihapus. |
| **11-Kelola Kontak Darurat** | `#/kontak` | `admin/js/pages/contacts.js` (`kontakDaruratPage`) | CRUD daftar nomor darurat `public.emergency_contacts` dengan validasi form, normalisasi nomor WA (`normalizeWa`), dan bottom sheet konfirmasi hapus. |

---

## 2. Pemisahan Tegas & Sinkronisasi Koneksi Data Warga vs Admin

### 2.1 Pemisahan Struktur File & Hak Akses
1. **Isolasi Folder**:
   - Kode Warga hanya boleh berada di `user/` (`user/index.html`, `user/css/user.css`, `user/js/`).
   - Kode Admin hanya boleh berada di `admin/` (`admin/index.html`, `admin/css/admin.css`, `admin/js/`).
   - Modul bersama berada di `shared/` (`shared/css/base.css`, `shared/js/`).
   - **Dilarang** mengimpor file dari `admin/js/` ke dalam `user/js/` atau sebaliknya.
2. **Batas Hak Akses (Guard & RLS)**:
   - Warga beroperasi dengan peran Supabase `anon` (tanpa login).
   - Admin beroperasi dengan peran `authenticated` **dan** wajib terdaftar di `public.admins` (`public.is_admin() = true`).
   - Router Admin (`admin/js/app.js`) wajib menjalankan `guard` `getAdmin()` pada setiap navigasi hash dan `admin/js/auth.js` wajib mendengarkan `supabase.auth.onAuthStateChange` agar sesi yang kedaluwarsa/logout langsung tertutup.

### 2.2 Kontrak Sinkronisasi Dua Arah (*Single Source of Truth*)
Database Supabase (`https://vxcpynrzgfmctlycrevs.supabase.co`) adalah satu-satunya sumber kebenaran data:
1. **Warga → Database → Admin**:
   - Saat Warga mengirim form di `#/pengaduan/baru`, seluruh 8 field (`reporter_name`, `area_id`, `category`, `title`, `location_detail`, `incident_date`, `description`, `photo_path`) masuk ke `public.reports` dengan status baku `'menunggu'`.
   - Trigger DB `trg_reports_code` otomatis membentuk `code` (`LP-YYYY-XXXX`) dan trigger `trg_reports_initial_update` otomatis membuat baris pertama di `public.report_updates` dengan catatan baku `Laporan diterima. Pengurus RW akan meninjau lokasi.`.
   - Data tersebut **wajib langsung tampil utuh** (8 field + foto + riwayat) di Dashboard Admin (`#/`) dan Kelola Laporan Admin (`#/laporan` & `#/laporan/:id`).
2. **Admin → Database → Warga**:
   - Saat Admin menyimpan tindak lanjut di `#/laporan/:id`, pembaruan **wajib** melalui RPC `public.update_report_status(p_report_id, p_status, p_note, p_photo_path)` agar `reports.status` dan baris baru `report_updates` (beserta `note` dan `photo_path`) tersimpan atomik dalam satu transaksi.
   - Catatan dan foto bukti pada tahap `diproses` dan `selesai` disimpan terpisah per `status` di `report_updates`, sehingga ketika laporan berpindah dari `diproses` ke `selesai`, Warga tetap melihat catatan + foto tahap `Diproses` **sekaligus** catatan + foto tahap `Selesai` pada timeline `#/pengaduan/:code`.
   - Saat Admin menyematkan berita (`is_pinned = true`), berita tersebut langsung tampil di seksi **Informasi Penting** pada Beranda Warga (`#/`). Berita dengan `is_pinned = false` hanya tampil di Papan Informasi (`#/informasi`).

---

## 3. Kontrak Validasi & Integritas Database

### 3.1 Skema Tabel, Relasi & Nilai ENUM Baku (`database/schema.sql`)
Dilarang mengubah nama tabel, kolom, atau nilai ENUM berikut tanpa migrasi resmi:
- **ENUM `public.report_status`**: `'menunggu'`, `'diproses'`, `'selesai'`
- **ENUM `public.report_category`**: `'kebersihan'`, `'drainase_air'`, `'infrastruktur_jalan'`, `'keamanan'`, `'lainnya'`
- **ENUM `public.announcement_category`**: `'kerja_bakti'`, `'keamanan'`, `'sosial'`, `'umum'`
- **Tabel & Relasi Kunci**:
  - `public.admins (id PK FK→auth.users ON DELETE CASCADE, username UNIQUE, full_name, created_at)`
  - `public.areas (id PK, name UNIQUE)` — berisi `RT 01` s/d `RT 06`.
  - `public.reports (id PK, code UNIQUE, reporter_name, area_id FK→areas.id, category, title, location_detail, incident_date, description, photo_path, status, created_at, updated_at)`
  - `public.report_updates (id PK, report_id FK→reports.id ON DELETE CASCADE, status, note, photo_path, admin_id FK→admins.id ON DELETE SET NULL, created_at)`
  - `public.announcements (id PK, title, category, body, event_date, expires_at, is_pinned, photo_path, created_by FK→admins.id ON DELETE SET NULL, created_at, updated_at)`
  - `public.emergency_contacts (id PK, name, role, phone, whatsapp, sort_order, created_at)`

### 3.2 Aturan Validasi Berlapis, Kebijakan RLS, & Larangan *Orphan Record*
1. **Zona Waktu Database (`Asia/Jakarta` / WIB)**:
   - Constraint `reports_incident_date_check` wajib memakai `incident_date <= (now() at time zone 'Asia/Jakarta')::date`.
   - Policy RLS `ann_read_public` dan `ann_read_admin` pada `public.announcements` wajib memeriksa `expires_at is null or expires_at >= (now() at time zone 'Asia/Jakarta')::date`.
2. **Daftar Policy RLS Aktif & Perubahan Status Khusus RPC**:
   - Policy aktif: `areas_read`, `admins_self_read`, `reports_read`, `reports_insert`, `updates_read`, `ann_read_public`, `ann_read_admin`, `ann_insert`, `ann_update`, `ann_delete`, `contacts_read`, `contacts_insert`, `contacts_update`, `contacts_delete`, serta Storage `photos_read`, `photos_upload`, `photos_delete`.
   - **Tidak ada** policy `reports_update` maupun `updates_insert`. Perubahan status laporan dan penambahan baris `report_updates` **hanya** boleh dilakukan lewat RPC `public.update_report_status` (`SECURITY DEFINER`).
3. **Validasi Tanggal Kalender**: Semua input tanggal dan parameter URL `?tanggal=YYYY-MM-DD` wajib divalidasi dengan `isValidDateISO()` (`shared/js/helpers.js`) sebelum dikirim ke query PostgREST.
4. **Keamanan Query, Output, & Kerapian Gaya**:
   - Semua pencarian teks bebas wajib disanitasi dengan `sanitizeSearch()` dan parameter filter wajib melewati whitelist `pickAllowed()`.
   - Semua output teks ke HTML wajib dibungkus `esc()`.
   - Semua gaya statis wajib menggunakan kelas CSS di `shared/css/base.css`, `user/css/user.css`, atau `admin/css/admin.css`. Satu-satunya `style="..."` inline yang diizinkan di seluruh file `.js` adalah lebar persentase dinamis `style="width:${(total / max) * 100}%"` pada `.bar-fill` di `admin/js/pages/dashboard.js`.
5. **Aturan Upload Foto (Wajib WebP) & Pembersihan *Best-Effort***:
   - Semua upload foto (pengaduan warga, bukti tindak lanjut admin, banner pengumuman) wajib melalui `convertToWebp()` (`shared/js/image.js`) sehingga menghasilkan file `image/webp` ≤ 2 MB dengan nama `uploads/<uuid>.webp`.
   - Jika transaksi database gagal setelah upload, atau jika foto lama diganti/dihapus, kode memanggil `.remove([...])` pada bucket `report-photos` sebagai upaya *best-effort*: panggilan ini berhasil ketika dijalankan oleh admin (`public.is_admin()`), sedangkan pada sesi warga (`anon`) ditolak tanpa melempar error oleh policy RLS `photos_delete` demi mencegah penghapusan foto warga lain oleh publik.
6. **Larangan Menghapus Data Induk (`areas`)**:
   - Dilarang melakukan `DELETE` atau `TRUNCATE` pada tabel `public.areas` karena direferensikan oleh `public.reports(area_id)` dan digunakan oleh RPC `get_area_stats()`.

---

## 4. Protokol Wajib Sebelum & Sesudah Mengubah Kode

### 4.1 Sebelum Mengubah Kode (Pre-Flight Checklist)
1. Baca `PROJECT-GUARDRAILS.md`, `docs/PROJECT-STATE.md`, `docs/DATABASE.md`, dan `docs/ROUTES.md`.
2. Pastikan fitur yang akan disentuh tidak melanggar **Scope Guard** di `AGENTS.md` bagian 3 (dan tidak menggunakan emoji pada UI sesuai instruksi pengguna; gunakan ikon SVG di `shared/js/icons.js`).
3. **Dilarang** menambah kolom, tabel, fungsi RPC, atau rute baru secara sepihak di JavaScript tanpa menerapkan migrasinya di database Supabase dan memperbarui `database/schema.sql` serta dokumentasi di `docs/` secara serentak.

### 4.2 Sesudah Mengubah Kode (Post-Change Verification)
1. **Uji Sintaks & Import**: Jalankan pemeriksaan sintaks `node --check` pada seluruh file `.js` di `user/js/`, `admin/js/`, dan `shared/js/`.
2. **Uji Alur Dua Arah**:
   - Pastikan alur **Warga → Database → Admin** tetap utuh (form warga menyimpan seluruh field + foto WebP, dan halaman Admin menampilkannya tanpa ada field yang hilang).
   - Pastikan alur **Admin → Database → Warga** tetap utuh (perubahan status `Menunggu`/`Diproses`/`Selesai`, catatan, foto bukti, pin pengumuman, dan kontak darurat langsung tampil sinkron di halaman Warga).
3. **Cek Integritas Database**: Pastikan tidak ada *orphan record*, tidak ada laporan dengan `status` yang berbeda dari riwayat `report_updates`, dan tidak ada fungsi RPC yang duplikat/ambigu.
