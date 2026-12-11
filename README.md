# RW Peduli — Sistem Pengaduan Lingkungan & Informasi Warga RW

Aplikasi web responsif (*mobile-first*) untuk pelaporan masalah lingkungan warga, papan informasi resmi RW, dan direktori layanan darurat warga.  
Dibangun dengan **HTML5 + CSS3 eksternal + JavaScript ES Module (tanpa build)**, **PHP 8 + PDO**, dan **MySQL / MariaDB (XAMPP)**.

---

## 1. Kebutuhan Sistem

- **XAMPP** (Apache HTTP Server + MySQL / MariaDB 10.4+ atau MySQL 8.0+)
- **PHP 8.1+** dengan ekstensi berikut aktif di `php.ini`:
  - `pdo_mysql`
  - `mbstring`
  - `fileinfo`
- Browser modern (mendukung ES Modules & konversi Canvas WebP)

---

## 2. Struktur Folder Utama

```text
rw-peduli/
├── api/                 ← Endpoint REST PHP 8 (PDO, session auth, upload WebP)
├── user/                ← SPA Warga (publik, tanpa login)
├── admin/               ← SPA Pengurus RW (wajib login session)
├── shared/              ← CSS token & modul JS bersama
├── uploads/             ← Penyimpanan foto WebP lokal (dilindungi .htaccess)
├── database/            ← Skema MySQL, seed, reset, validasi, ERD, & tools CLI
│   ├── mysql_schema.sql
│   ├── mysql_seed.sql
│   ├── reset.sql
│   ├── ERD.md
│   ├── phpmyadmin/designer_layout.sql
│   ├── validation/validate.sql
│   └── tools/make_admin.php
├── backup/              ← Folder penyimpanan hasil mysqldump
├── .env.example         ← Contoh konfigurasi lingkungan database
├── .htaccess            ← Proteksi akses HTTP ke .env & .sql
└── index.html           ← Pengalih otomatis ke user/index.html
```

---

## 3. Langkah Setup dari Nol (XAMPP)

1. **Siapkan Folder Proyek**
   Letakkan folder proyek di dalam `htdocs` XAMPP (misalnya `htdocs/rw-peduli`), lalu jalankan **Apache** dan **MySQL** dari XAMPP Control Panel.

2. **Konfigurasi `.env`**
   Salin `.env.example` menjadi `.env`, lalu sesuaikan nilai `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, dan `DB_PASS` sesuai instalasi MySQL/XAMPP Anda (misalnya port `3306` atau `3307`).

3. **Impor Database**
   Buka **phpMyAdmin** (`http://localhost/phpmyadmin/`) atau terminal MySQL, lalu jalankan secara berurutan:
   1. `database/mysql_schema.sql` — membuat database `rw_peduli` dan seluruh tabel (*aman dijalankan ulang karena tidak berisi `DROP TABLE`*).
   2. `database/mysql_seed.sql` *(opsional)* — mengisi data awal RT 01–06, contoh laporan, pengumuman, kontak darurat, serta 1 akun pengurus bawaan.
   3. `database/phpmyadmin/designer_layout.sql` *(opsional)* — mengatur tata letak rapi `"Schema Utama"` pada tab **Designer** phpMyAdmin.

4. **Akses Aplikasi**
   - **Aplikasi Warga**: `http://localhost/rw-peduli/`
   - **Portal Pengurus RW (Admin)**: `http://localhost/rw-peduli/admin/`

## 3a. Checklist Hosting Produksi

1. Gunakan **PHP 8.1 atau lebih baru** dan aktifkan `pdo_mysql`, `mbstring`, `fileinfo`, serta `session`.
2. Buat database produksi baru dengan karakter set `utf8mb4`, lalu impor `database/mysql_schema.sql`. Impor `mysql_seed.sql` hanya jika benar-benar membutuhkan data contoh.
3. Buat user database khusus dengan hak minimum ke database `rw_peduli`; jangan menggunakan akun root.
4. Salin `.env.example` menjadi `.env`, isi kredensial database produksi, dan jangan mengunggah `.env.example` yang sudah berisi rahasia.
5. Pastikan folder `uploads/` dapat ditulis oleh PHP (umumnya permission 755 atau sesuai user web server), tetapi folder `database/` dan file `.sql` tidak dapat diakses publik.
6. Aktifkan HTTPS. Session admin otomatis memakai cookie `Secure` saat request datang melalui HTTPS.
7. Jalankan `php database/tools/make_admin.php` melalui terminal/server control panel untuk membuat akun admin baru. Jangan memakai akun seed `admin/admin123` di produksi; hapus akun tersebut setelah akun baru berhasil dibuat.
8. Uji seluruh alur: tambah informasi dengan foto, edit/hapus informasi, kirim laporan dengan foto, update Diproses/Selesai dengan foto bukti, login/logout, pencarian, filter, dan halaman detail.
9. Atur `upload_max_filesize` dan `post_max_size` PHP minimal 3M agar upload WebP maksimal 2 MB dapat diproses dengan aman.
10. Jadwalkan backup database dan folder `uploads/`. Jangan menyimpan backup di folder yang dapat diakses web.

> Catatan: aplikasi menggunakan path relatif dan dapat dipasang di root domain maupun subfolder seperti `/rw-peduli/`. Jika reverse proxy atau konfigurasi hosting mengubah path URL, uji halaman warga dan admin secara menyeluruh.

---

## 4. Membuat / Mengubah Akun Pengurus RW (`make_admin.php`)

> **PERINGATAN KEAMANAN:** Jika Anda mengimpor `database/mysql_seed.sql`, tersedia akun bawaan `admin` dengan password `admin123`. **Wajib segera ganti password atau buat akun baru** sebelum aplikasi digunakan secara nyata.

Jalankan skrip CLI berikut dari root folder proyek (hanya dapat dijalankan melalui terminal/CLI):

```powershell
php database/tools/make_admin.php
```

Ikuti prompt untuk mengisi `username`, `nama lengkap`, dan `password` (input tersembunyi). Jika `username` sudah ada, skrip akan memperbarui nama lengkap dan hash password-nya secara aman (`password_hash` `PASSWORD_DEFAULT`).

---

## 5. Backup, Restore, Validasi, & Reset

### Backup Database
```powershell
mysqldump -h 127.0.0.1 -P 3306 -u root --routines --triggers --single-transaction rw_peduli > backup/rw_peduli-backup.sql
```
*(Sesuaikan `-P` dengan port MySQL XAMPP Anda.)*

### Restore dari Backup
```powershell
Get-Content backup\rw_peduli-backup.sql -Raw | mysql -h 127.0.0.1 -P 3306 -u root rw_peduli
```

### Validasi Integritas Data
Jalankan `database/validation/validate.sql` di phpMyAdmin (tab **SQL**) atau MySQL CLI untuk memeriksa jumlah baris, *orphan record*, duplikat, tanggal/nilai tidak valid, encoding `utf8mb4`, dan konsistensi status laporan.

### Reset Total Database (Hati-Hati)
Jika perlu menghapus seluruh tabel dan memulai ulang dari nol, jalankan `database/reset.sql` (**akan menghapus semua data**), lalu impor ulang `database/mysql_schema.sql` dan `database/mysql_seed.sql`.
