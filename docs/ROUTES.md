# ROUTES — Halaman, Aksi, dan Validasi

Aplikasi terdiri dari dua entry point terpisah dengan hash router:
- **Warga (`user/index.html`)**: `#/`, `#/pengaduan`, `#/pengaduan/baru`, `#/pengaduan/sukses/:code`, `#/pengaduan/:code`, `#/informasi`, `#/informasi/:id`, `#/kontak`.
- **Pengurus RW (`admin/index.html`)**: `#/login`, `#/`, `#/laporan`, `#/laporan/:id`, `#/informasi`, `#/informasi/baru`, `#/informasi/:id/edit`, `#/kontak`.

## 1. Rute Warga (`user/index.html`)

| Hash Path | Handler (`user/js/`) | Fitur |
|---|---|---|
| `#/` | `pages/warga.js → beranda` | Statistik, tombol lapor, daftar **Informasi Penting (Di-pin)**, tautan footer Portal Pengurus |
| `#/pengaduan` | `pages/warga.js → pengaduanDaftar` | Cari, filter chip status, bottom sheet Filter Kategori & Filter Tanggal, daftar laporan |
| `#/pengaduan/baru` | `pages/form.js → pengaduanForm` | Form pengaduan (RT 01–06) + kompresi foto otomatis ke WebP ≤ 2 MB |
| `#/pengaduan/sukses/:code` | `pages/form.js → pengaduanSukses` | Nomor laporan `#LP-...` & tautan ke detail laporan |
| `#/pengaduan/:code` | `pages/warga.js → pengaduanDetail` | Detail lengkap, foto warga, & timeline 3 tahap berbeda (Menunggu / Diproses / Selesai + foto bukti) |
| `#/informasi` | `pages/warga.js → informasiDaftar` | Papan Informasi (seluruh berita aktif), filter kategori & tanggal pelaksanaan |
| `#/informasi/:id` | `pages/warga.js → informasiDetail` | Detail berita + banner visual/foto |
| `#/kontak` | `pages/warga.js → kontakDarurat` | Direktori Kontak Darurat (Pemadam, Ambulans, RS, PPSU, Polsek, PLN) dengan tombol Telepon & WA |

### Query string daftar
| Param | Halaman | Nilai | Default |
|---|---|---|---|
| `q` | `#/pengaduan`, `#/informasi`, `#/kontak`, admin daftar | teks bebas (trim, maks. 100) | kosong |
| `status` | `#/pengaduan`, `admin#/laporan` | `menunggu`/`diproses`/`selesai` atau kosong | kosong (Semua) |
| `kategori` | `#/pengaduan`, `admin#/laporan`, `#/informasi` | nilai ENUM kategori atau kosong | kosong |
| `tanggal` | `#/pengaduan`, `#/informasi`, `admin#/laporan`, `admin#/informasi` | tanggal kalender valid `YYYY-MM-DD` (`isValidDateISO`) | kosong |
| `page` | semua daftar berpaginasi | integer ≥ 1 | 1 |

## 2. Rute Pengurus RW (`admin/index.html`)

| Hash Path | Handler (`admin/js/`) | Auth | Fitur |
|---|---|---|---|
| `#/login` | `pages/login.js → loginPage` | tamu | Login username + password, toggle mata, rate limit 5x/10 menit |
| `#/` | `pages/dashboard.js → dashboard` | admin | Peringatan prioritas laporan > 2 hari, 3 statistik, grafik per Kategori & per RT, kontak darurat |
| `#/laporan` | `pages/reports.js → laporanDaftar` | admin | Cari, filter status, kategori, & tanggal, badge prioritas > 2 hari |
| `#/laporan/:id` | `pages/reports.js → laporanStatus` | admin | Detail lengkap laporan + panel terpisah: Menunggu (template tetap), Diproses (catatan+foto), Selesai (catatan+foto) |
| `#/informasi` | `pages/announcements.js → informasiDaftar` | admin | Cari, filter tanggal, tombol Pin ke Beranda, Edit, & Hapus (bottom sheet) |
| `#/informasi/baru` | `pages/announcements.js → informasiBaru` | admin | Tambah pengumuman + opsi Pin ke Beranda + upload foto WebP |
| `#/informasi/:id/edit` | `pages/announcements.js → informasiEdit` | admin | Edit pengumuman + ganti/hapus foto WebP |
| `#/kontak` | `pages/contacts.js → kontakDaruratPage` | admin | Tambah, edit, & hapus (dengan bottom sheet konfirmasi) nomor kontak darurat |

## 3. Aturan Validasi & Pesan

Seluruh pesan validasi, error, dan flash di bawah ini disinkronkan persis dengan implementasi kode aktual.

### 3.1 Form Pengaduan (`user/js/pages/form.js → validateReport`, `shared/js/image.js`)

| Field | Aturan Validasi | Pesan Error |
|---|---|---|
| `reporter_name` | Wajib, panjang `trim` 3–100 karakter | `"Nama pelapor wajib diisi."` |
| `area_id` | Wajib dipilih (`id` dari tabel `public.areas`) | `"RT wajib dipilih."` |
| `category` | Wajib, salah satu kunci `REPORT_CATEGORY_LABELS` | `"Kategori masalah wajib dipilih."` |
| `title` | Wajib, panjang `trim` 5–120 karakter | `"Judul aduan wajib diisi."` |
| `location_detail` | Wajib, panjang `trim` 3–150 karakter | `"Titik lokasi wajib diisi."` |
| `incident_date` | Wajib, tanggal kalender valid (`isValidDateISO`) | `"Tanggal kejadian wajib diisi."` |
| `incident_date` | Tidak boleh lebih besar dari `todayISO()` (tanggal hari ini lokal) | `"Tanggal kejadian tidak boleh di masa depan."` |
| `description` | Wajib, panjang `trim` 10–2000 karakter | `"Deskripsi masalah wajib diisi."` |
| `photo` | Opsional; dikonversi otomatis ke WebP ≤ 2 MB (`convertToWebp`) | `"Foto harus JPG, PNG, atau WEBP dan maksimal 2 MB."` (atau pesan spesifik dari `photoErrorMessage`: `"File yang dipilih bukan gambar yang valid."`, `"Format foto tidak didukung atau file rusak. Gunakan JPG, PNG, atau WEBP."`, `"Ukuran foto setelah kompresi masih di atas 2 MB. Gunakan foto dengan resolusi lebih kecil."`, `"Gagal mengunggah foto. Periksa koneksi internet Anda lalu coba lagi."`) |
| Submit gagal | Gagal simpan ke database Supabase | `"Gagal mengirim laporan. Periksa koneksi lalu coba lagi."` |

### 3.2 Perbarui Status (`admin/js/pages/reports.js → laporanStatus`)

| Field / Kondisi | Aturan Validasi | Pesan Error / Flash |
|---|---|---|
| `status` | Wajib salah satu kunci `STATUS_LABELS` (`menunggu`, `diproses`, `selesai`) | `"Status tidak valid."` |
| `status = menunggu` | Menggunakan template tetap `TEMPLATE_MENUNGGU` (`"Laporan diterima. Pengurus RW akan meninjau lokasi."`), tanpa foto | — |
| `status = diproses` (`note_diproses`) | Wajib, panjang `trim` ≥ 5 karakter | `"Catatan pengerjaan (Diproses) wajib diisi minimal 5 karakter."` |
| `status = diproses` (`note_diproses`) | Panjang `trim` ≤ 1000 karakter | `"Catatan maksimal 1000 karakter."` |
| `status = selesai` (`note_selesai`) | Wajib, panjang `trim` ≥ 5 karakter | `"Catatan hasil penyelesaian (Selesai) wajib diisi minimal 5 karakter."` |
| `status = selesai` (`note_selesai`) | Panjang `trim` ≤ 1000 karakter | `"Catatan maksimal 1000 karakter."` |
| `photo` (`diproses` / `selesai`) | Opsional; dikonversi otomatis ke WebP ≤ 2 MB (`convertToWebp`) | Pesan dari `photoErrorMessage(err)` (`shared/js/image.js`) |
| Simpan gagal | RPC `update_report_status` gagal | `"Gagal memperbarui status. Coba lagi."` |
| Simpan berhasil | Redirect ke `#/laporan` dengan flash banner | `"Status laporan berhasil diperbarui."` |

### 3.3 Login (`admin/js/pages/login.js`, `admin/js/auth.js`)

| Kondisi | Aturan | Pesan Error |
|---|---|---|
| Username/password kosong atau kredensial salah / bukan baris di `public.admins` | `signIn(username, password)` gagal | `"Username atau password salah."` |
| Rate limit sisi klien | Maksimal 5 percobaan gagal dalam jendela 10 menit (`localStorage` `rw_login_fails`) | `"Terlalu banyak percobaan. Coba lagi beberapa menit lagi."` |

### 3.4 Pengumuman (`admin/js/pages/announcements.js → validateAnnouncement`)

| Field / Aksi | Aturan Validasi | Pesan Error / Flash |
|---|---|---|
| `title` | Wajib, panjang `trim` 5–150 karakter | `"Judul wajib diisi."` |
| `category` | Wajib, salah satu kunci `ANNOUNCEMENT_CATEGORY_LABELS` | `"Kategori wajib dipilih."` |
| `event_date` | Wajib, tanggal kalender valid (`isValidDateISO`) | `"Tanggal pelaksanaan wajib diisi."` |
| `expires_at` | Opsional; jika diisi wajib tanggal kalender valid dan `>= event_date` | `"Masa berlaku tidak boleh sebelum tanggal pelaksanaan."` |
| `body` | Wajib, panjang `trim` 10–5000 karakter | `"Isi pengumuman wajib diisi."` |
| `photo` | Opsional; dikonversi otomatis ke WebP ≤ 2 MB (`convertToWebp`) | `"Foto harus JPG, PNG, atau WEBP dan maksimal 2 MB."` (atau pesan dari `photoErrorMessage`) |
| Simpan gagal | Insert / update database gagal | `"Gagal menyimpan pengumuman. Coba lagi."` |
| Hapus gagal | Delete database gagal | `"Gagal menghapus pengumuman. Coba lagi."` |
| Pin gagal | Update `is_pinned` gagal | `"Gagal mengubah status pin berita."` |
| Flash sukses | Tambah / Edit / Hapus / Pin / Lepas Pin | `"Pengumuman berhasil diterbitkan."` · `"Pengumuman berhasil diperbarui."` · `"Pengumuman berhasil dihapus."` · `"Berita disematkan ke Beranda Warga."` · `"Semat berita dilepas dari Beranda Warga."` |

### 3.5 Kontak (`admin/js/pages/contacts.js → kontakDaruratPage`)

| Field / Aksi | Aturan Validasi | Pesan Error / Flash |
|---|---|---|
| `name` | Wajib, panjang `trim` ≥ 3 karakter (maks. 120 di DB) | `"Nama kontak wajib diisi (min. 3 karakter)."` |
| `role` | Wajib, panjang `trim` ≥ 3 karakter (maks. 160 di DB) | `"Peran/keterangan wajib diisi."` |
| `phone` | Wajib, panjang `trim` ≥ 6 karakter dan mengandung ≥ 3 digit angka (maks. 60 di DB) | `"Nomor telepon/WhatsApp tidak valid (min. 6 karakter)."` |
| `whatsapp` | Otomatis dinormalisasi lewat `normalizeWa(phone)` (hanya terisi jika ada segmen nomor seluler `08...`/`628...`/`+628...`, kosong jika nomor darurat pendek/telepon rumah) | — |
| Simpan gagal | Insert / update database gagal | `"Gagal menyimpan kontak. Pastikan Anda login sebagai Pengurus RW."` |
| Hapus gagal | Delete database gagal | `"Gagal menghapus kontak."` |
| Flash sukses | Tambah / Edit / Hapus | `"Kontak darurat berhasil ditambahkan."` · `"Kontak darurat berhasil diperbarui."` · `"Kontak darurat berhasil dihapus."` |
