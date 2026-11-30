# RW Peduli — Sistem Pengaduan Lingkungan & Informasi Warga RW

Aplikasi web responsif (*mobile-first*) untuk pelaporan masalah lingkungan warga, papan informasi resmi RW, dan direktori layanan darurat warga, yang dibangun dengan **HTML5, CSS3 eksternal, JavaScript ES Module (tanpa build step)**, dan **Supabase (PostgreSQL + Auth + Storage WebP + Row Level Security)**.

## 1. Fitur Utama

### Aplikasi Warga (`user/`) — Publik, tanpa login
- **Beranda (`#/`)**: Ringkasan statistik laporan real-time, tombol cepat *Buat Pengaduan*, seksi **Informasi Penting** (pengumuman aktif yang disematkan/`is_pinned`), FAB `+ Lapor`, dan tautan *Portal Pengurus RW* di footer.
- **Daftar & Pencarian Pengaduan (`#/pengaduan`)**: Pencarian kata kunci, filter chip status (*Semua, Menunggu, Diproses, Selesai*), bottom sheet *Filter Kategori* dan *Filter Tanggal Kejadian*, serta paginasi.
- **Form Pengaduan Baru (`#/pengaduan/baru`)**: Validasi per-field, pilihan RT 01–06, kompresi & konversi foto otomatis di sisi klien menjadi **WebP ≤ 2 MB**, serta halaman sukses dengan kode unik `#LP-YYYY-XXXX`.
- **Detail & Linimasa Pengaduan (`#/pengaduan/:code`)**: Detail laporan warga, lampiran foto, dan **Riwayat Tindak Lanjut 3 tahap** (*Menunggu* → *Diproses* + catatan & foto pengerjaan → *Selesai* + catatan & foto penyelesaian).
- **Papan Informasi Warga (`#/informasi` & `#/informasi/:id`)**: Seluruh pengumuman aktif RW dengan pencarian, filter kategori, filter tanggal pelaksanaan, dan banner foto.
- **Direktori Kontak Darurat (`#/kontak`)**: Daftar nomor penting (Pemadam Kebakaran, Ambulans, IGD RS/Puskesmas, PPSU, Polsek, PLN) dengan tombol langsung **Telepon (`tel:`)** dan **WhatsApp (`https://wa.me/`)**.

### Aplikasi Pengurus RW (`admin/`) — Wajib login
- **Autentikasi Pengurus (`#/login`)**: Login Supabase Auth (`username` dipetakan ke `<username>@rwpeduli.local`), verifikasi tabel `public.admins`, dan pembatasan percobaan gagal.
- **Dashboard Pengurus (`#/`)**: Peringatan prioritas laporan `menunggu` yang terlewat **> 2 hari sejak `created_at`**, kartu statistik, grafik batang laporan per Kategori & per RT, daftar laporan menunggu terbaru, dan ringkasan kontak darurat.
- **Kelola Laporan & Perbarui Status (`#/laporan` & `#/laporan/:id`)**: Filter lengkap dan pembaruan status atomik melalui RPC `update_report_status` dengan panel input terpisah untuk *Menunggu* (template baku), *Diproses* (catatan wajib + foto bukti WebP), dan *Selesai* (catatan wajib + foto bukti WebP).
- **Kelola Informasi (`#/informasi`, `#/informasi/baru`, `#/informasi/:id/edit`)**: CRUD pengumuman RW, fitur **Pin ke Beranda Warga**, upload foto banner WebP, dan penanda pengumuman kedaluwarsa.
- **Kelola Kontak Darurat (`#/kontak`)**: CRUD nomor kontak darurat beserta normalisasi otomatis nomor WhatsApp seluler.

## 2. Struktur Folder

Folder antara **Warga (`user/`)** dan **Pengurus RW (`admin/`)** dipisahkan secara mandiri, dengan kode bersama di **`shared/`**:

```text
Sistem informasi dan pengaduan masyarakat/
├── user/                      ← Aplikasi Warga (Publik, tanpa login)
│   ├── index.html             ← Entry point Warga
│   ├── css/user.css           ← CSS eksternal khusus Warga
│   └── js/
│       ├── app.js             ← Router Warga
│       ├── nav.js             ← Bottom Nav (Beranda · Pengaduan · Informasi · Darurat)
│       └── pages/
│           ├── warga.js       ← Beranda (Informasi Penting), Pengaduan, Papan Informasi, Kontak Darurat
│           └── form.js        ← Form Pengaduan + Konversi Foto WebP + Halaman Sukses
├── admin/                     ← Aplikasi Pengurus RW (Wajib login)
│   ├── index.html             ← Entry point Pengurus RW
│   ├── css/admin.css          ← CSS eksternal khusus Pengurus
│   └── js/
│       ├── app.js             ← Router & Auth Guard Pengurus
│       ├── auth.js            ← Autentikasi Supabase Auth + Rate Limit
│       ├── nav.js             ← Bottom Nav & Kartu Laporan Prioritas Admin
│       ├── components.js      ← Kartu Pengumuman Admin & Bottom Sheet Konfirmasi Hapus
│       └── pages/
│           ├── login.js       ← Halaman Login Pengurus RW
│           ├── dashboard.js   ← Dashboard Statistik, Peringatan >2 Hari, Grafik Kategori & RT
│           ├── reports.js     ← Kelola Laporan & Perbarui Status (Menunggu/Diproses/Selesai + Foto Bukti)
│           ├── announcements.js ← Kelola Informasi (Pin ke Beranda, Upload Foto WebP, Tambah/Edit/Hapus)
│           └── contacts.js    ← Kelola Direktori Kontak Darurat RW
├── shared/                    ← Modul & Gaya Bersama
│   ├── css/base.css           ← Design tokens (UI-SPEC) & komponen dasar
│   └── js/                    ← config.js, supabase.js, helpers.js, icons.js, image.js, components.js, router.js, app-core.js
├── database/                  ← Skema & Migrasi SQL Supabase
│   ├── schema.sql             ← Definisi tabel, enum, trigger, fungsi RPC, RLS (zona waktu WIB), & Storage bucket
│   ├── seed.sql               ← Data awal (RT 01–06, laporan contoh, pengumuman, kontak darurat)
│   ├── create_admin.sql       ← Skrip pembuatan akun Pengurus RW (isi placeholder sebelum dijalankan)
│   └── migrations/
│       └── 002_hardening.sql  ← Migrasi hardening zona waktu Asia/Jakarta & penguncian status khusus RPC
├── docs/                      ← Dokumentasi teknis (PROJECT-STATE, ARCHITECTURE, DATABASE, ROUTES, UI-SPEC)
├── index.html                 ← Pengalih otomatis ke user/index.html
├── .gitignore                 ← Daftar file yang diabaikan Git
├── PROJECT-GUARDRAILS.md      ← Kontrak teknis penjaga alur & sinkronisasi data Warga ↔ Admin
├── AGENTS.md                  ← Aturan kerja untuk agen AI
└── PRD.md                     ← Spesifikasi kebutuhan produk
```

## 3. Persiapan Database Supabase (Jika Menyiapkan Proyek Baru)

1. Buka **SQL Editor** di dashboard Supabase, lalu jalankan berurutan:
   - `database/schema.sql` (membuat tabel, enum, fungsi RPC, kebijakan RLS, dan bucket Storage `report-photos`).
   - `database/seed.sql` *(opsional)* untuk mengisi data awal RT 01–06, contoh laporan, pengumuman, dan kontak darurat.
2. Buat akun Pengurus RW:
   - Buka `database/create_admin.sql`, ganti placeholder `<GANTI_USERNAME>`, `<GANTI_PASSWORD>`, dan `<GANTI_NAMA>` dengan kredensial pengurus Anda, lalu jalankan di Supabase SQL Editor.
3. Sesuaikan `SUPABASE_URL` dan `SUPABASE_ANON_KEY` (hanya *anon/publishable key*, **jangan pernah** menaruh `service_role` key) di `shared/js/config.js`.

## 4. Cara Menjalankan di Lokal

Jalankan server HTTP statis dari folder proyek (atau gunakan ekstensi **Live Server** di VS Code):

```powershell
python -m http.server 8000
# atau
npx serve .
```

- **Aplikasi Warga**: `http://localhost:8000/user/index.html` (atau langsung `http://localhost:8000/`)
- **Aplikasi Pengurus RW**: `http://localhost:8000/admin/index.html`
  - Buat akun pengurus lewat `database/create_admin.sql` dengan password sendiri.

## 5. Dokumentasi Terkait

- [PRD.md](./PRD.md) — Spesifikasi kebutuhan produk & aturan bisnis
- [PROJECT-GUARDRAILS.md](./PROJECT-GUARDRAILS.md) — Kontrak teknis penjaga alur & integritas database
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Arsitektur aplikasi & keamanan
- [docs/DATABASE.md](./docs/DATABASE.md) — ERD, skema tabel, fungsi RPC, & kebijakan RLS
- [docs/ROUTES.md](./docs/ROUTES.md) — Daftar rute hash Warga & Admin beserta aturan validasi & pesan
- [docs/UI-SPEC.md](./docs/UI-SPEC.md) — Spesifikasi design tokens & komponen antarmuka
- [docs/PROJECT-STATE.md](./docs/PROJECT-STATE.md) — Status proyek & catatan perubahan
