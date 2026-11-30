# PRD — RW Peduli
**Sistem Pengaduan Lingkungan & Informasi Warga RW**

| | |
|---|---|
| Versi | 1.1 |
| Tanggal | 30 November 2026 |
| Tim | Muhamad Ikhsan Syabani, Haris Riyadi Muharom (Kelas C01, Teknik Informatika) |
| Status | Desain Figma selesai (mobile 390 × 844). Implementasi HTML/CSS/JS + Supabase selesai & terverifikasi. |
| Dokumen terkait | `PROJECT-GUARDRAILS.md`, `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, `docs/ROUTES.md`, `docs/UI-SPEC.md`, `docs/PROJECT-STATE.md` |

> Dokumen ini adalah **sumber kebenaran tunggal** untuk *apa* yang dibangun. Aturan teknis dan kontrak penjaga alur ada di `PROJECT-GUARDRAILS.md`, `AGENTS.md`, dan `docs/`. Jika ada konflik, urutan prioritas: **`PROJECT-GUARDRAILS.md` → `PRD.md` → `docs/UI-SPEC.md` → `docs/ARCHITECTURE.md`**.

---

## 1. Ringkasan

RW Peduli adalah website responsif (mobile-first) untuk satu lingkungan Rukun Warga (terdiri dari beberapa RT). Warga dapat **melapor masalah lingkungan**, **memantau status penanganannya**, dan **membaca pengumuman resmi RW** tanpa login. Pengurus RW masuk lewat halaman login untuk **mengelola laporan** (ubah status + catatan tindak lanjut) dan **mengelola pengumuman**.

## 2. Latar Belakang & Masalah

Pelaporan dan pengumuman di tingkat RW umumnya lewat grup chat atau catatan manual. Akibatnya:

1. Laporan warga (sampah, saluran air, lampu jalan, fasilitas umum) mudah tenggelam di antara pesan lain.
2. Warga tidak tahu laporannya baru diterima, sedang diproses, atau sudah selesai.
3. Pengumuman resmi (kerja bakti, kegiatan, imbauan keamanan) terlewat oleh warga yang tidak mengikuti percakapan lama.
4. Pengurus tidak punya rekap terstruktur untuk mengevaluasi masalah yang paling sering muncul per RT/blok.

## 3. Tujuan & Indikator Keberhasilan

| ID | Tujuan | Indikator (uji saat demo) |
|---|---|---|
| G1 | Transparansi tindak lanjut | Setiap laporan punya status (Menunggu/Diproses/Selesai) dan riwayat catatan yang bisa dibaca warga |
| G2 | Kemudahan pelaporan | Warga bisa mengirim laporan lengkap (kategori + RT/Blok + lokasi) dalam ≤ 2 menit tanpa login |
| G3 | Pusat informasi terpadu | Semua pengumuman aktif ada di satu halaman dan bisa dicari/difilter kategori |
| G4 | Efisiensi pengurus | Pengurus bisa memfilter laporan, mengubah status, dan menerbitkan pengumuman dari antarmuka ringkas |
| G5 | Rekap | Dashboard menampilkan total laporan, belum ditangani, sudah selesai, dan sebaran per kategori |

## 4. Pengguna

| Peran | Akses | Kebutuhan utama | Kesulitan saat ini |
|---|---|---|---|
| **Warga** | Publik, tanpa login | Lapor terstruktur, tahu status, baca pengumuman | Laporan tertimpa chat, status tidak jelas, info terlewat |
| **Pengurus RW** (admin) | Login username + password | Pantau laporan, perbarui status, terbitkan info, lihat rekap | Tidak ada rekap, penanganan tidak terdokumentasi |

Pengguna berusia beragam (termasuk lansia): teks besar, tombol lebar, istilah sederhana, Bahasa Indonesia.

## 5. Ruang Lingkup

### 5.1 In scope (v1.0)
- Seluruh fitur di bagian 7 (Warga: 8 fitur `FR-W01` s/d `FR-W08`, Pengurus: 9 fitur `FR-A01` s/d `FR-A09`).
- Satu lingkungan RW dengan beberapa RT (`RT 01`–`RT 06`).
- Foto lampiran **opsional**, otomatis dikonversi ke WebP maks. 2 MB.
- Tampilan mobile-first, tetap rapi di desktop.
- Data uji (*dummy data*) untuk demo.

### 5.2 Out of scope (jangan dikerjakan, jangan ditambahkan "sekalian")
- Pembayaran iuran / payment gateway.
- Notifikasi SMS/WhatsApp/email otomatis.
- Peta GPS interaktif / integrasi peta pihak ketiga.
- Registrasi/login warga, multi-RW, multi-tenant.
- Aplikasi native, PWA offline, push notification.
- Komentar/balasan dua arah antara warga dan pengurus.

## 6. Aturan Bisnis

| ID | Aturan |
|---|---|
| BR1 | Status laporan hanya: `menunggu`, `diproses`, `selesai`. Laporan baru otomatis `menunggu`. |
| BR2 | Kategori laporan: Kebersihan, Drainase/Air, Infrastruktur/Jalan, Keamanan, Lainnya. |
| BR3 | Kategori pengumuman: Kerja Bakti, Keamanan, Sosial, Umum. |
| BR4 | Nomor laporan format `LP-{tahun}-{id 4 digit}` (contoh `LP-2026-0128`), dibuat otomatis, unik. |
| BR5 | Setiap penyimpanan di "Perbarui Status" membuat **satu entri riwayat** (status + catatan + waktu + admin). Entri pertama dibuat otomatis saat laporan masuk: status `menunggu`, catatan "Laporan diterima. Pengurus RW akan meninjau lokasi." |
| BR6 | Catatan tindak lanjut **dapat dilihat publik** pada detail laporan. Pengurus diberi tahu lewat teks di layar Perbarui Status. |
| BR7 | Pengumuman **aktif** jika `expires_at` kosong atau ≥ hari ini. Hanya yang aktif tampil ke warga. Pengurus melihat semua, yang kedaluwarsa ditandai. |
| BR8 | Tanggal kejadian tidak boleh di masa depan. |
| BR9 | Foto: input JPG/PNG/WEBP dikonversi otomatis di peramban ke **WebP** maks. 2 MB dan disimpan di bucket `report-photos`. |
| BR10 | Semua halaman aplikasi Pengurus (`admin/index.html`) selain `#/login` wajib sesi pengurus yang valid. |
| BR11 | Hasil daftar diurutkan terbaru lebih dulu. Daftar dipaginasi 10 item per halaman. |

## 7. Kebutuhan Fungsional

> Kolom **Figma** merujuk nama frame pada file Figma (lihat `docs/UI-SPEC.md` untuk detail tiap layar).

### 7.1 Warga

| ID | Fitur | Deskripsi & aturan | Kriteria penerimaan | Figma |
|---|---|---|---|---|
| FR-W01 | Beranda | Tampilkan 3 statistik (Total Laporan, Sedang Diproses, Sudah Selesai), tombol "Buat Pengaduan" & "Lihat Semua Laporan", daftar **Informasi Penting** (pengumuman aktif yang di-pin `is_pinned = true`, maks. 5) + tautan "Lihat semua berita", tombol melayang "+ Lapor", dan tautan footer "Portal Pengurus RW" *(dokumentasi pasca-implementasi)* | Angka statistik sama dengan hasil hitung di database. Hanya pengumuman aktif yang di-pin tampil di Beranda. | `Warga/01-Beranda` |
| FR-W02 | Daftar pengaduan | Kolom cari (kode/pelapor/judul/lokasi/deskripsi), chip status (Semua/Menunggu/Diproses/Selesai), tombol "Filter Kategori" (bottom sheet radio + "Terapkan Filter"/"Batal"), tombol "Filter Tanggal" (bottom sheet kalender `incident_date`) *(dokumentasi pasca-implementasi)*, teks jumlah laporan, kartu laporan, pagination | Kombinasi cari + status + kategori + tanggal bekerja bersamaan. Hasil kosong menampilkan empty state "Belum ada laporan yang cocok" + tombol "Reset Pencarian". | `Warga/02-…`, `02a`, `02b`, `02c` |
| FR-W03 | Form pengaduan | Field: Nama Pelapor*, RT* (dropdown `RT 01`–`RT 06` dari tabel `areas`), Kategori Masalah*, Judul Aduan*, Titik Lokasi*, Tanggal Kejadian*, Deskripsi Masalah*, Foto (opsional). Validasi dan pesan error per-field. | Field wajib kosong → pesan merah di bawah field (contoh "Nama pelapor wajib diisi.") dan input tidak hilang. Valid → data + riwayat awal tersimpan. | `Warga/03-…`, `03a` |
| FR-W04 | Layar sukses | Ikon centang, "Pengaduan terkirim", nomor laporan, tombol "Lihat Laporan Saya" (→ detail) dan "Kembali ke Beranda" | Nomor laporan sesuai BR4. Refresh halaman sukses tidak mengirim ulang data. | `Warga/03b-Sukses` |
| FR-W05 | Detail pengaduan | Badge status + nomor, judul, kategori • RT, lokasi, tanggal, foto warga (jika ada), deskripsi, "Dilaporkan oleh …", **Riwayat Tindak Lanjut** (linimasa 3 tahap: Menunggu template tetap → Diproses catatan + foto bukti pengerjaan → Selesai catatan + foto bukti penyelesaian) *(dokumentasi pasca-implementasi)* | Linimasa memuat entri `report_updates` urut waktu beserta foto bukti tindak lanjut dari pengurus. | `Warga/04-…`, `04a` |
| FR-W06 | Papan informasi | Kolom cari, chip kategori (Semua/Kerja Bakti/Keamanan/Sosial/Umum), tombol "Filter Tanggal Pelaksanaan" *(dokumentasi pasca-implementasi)*, kartu pengumuman aktif dengan banner visual/foto | Filter kategori, tanggal pelaksanaan, dan cari bekerja bersamaan. Pengumuman yang di-pin tampil lebih dulu. | `Warga/05-Papan-Informasi` |
| FR-W07 | Detail pengumuman | Kategori (+ badge "Penting" jika di-pin), judul, tanggal terbit, hero banner/foto, isi lengkap, tanggal pelaksanaan/masa berlaku, tombol kembali | Pengumuman kedaluwarsa tidak bisa dibuka warga (404). | `Warga/06-Detail-Pengumuman` |
| FR-W08 | Kontak darurat *(dokumentasi pasca-implementasi)* | Halaman khusus `#/kontak` (tab ke-4 bottom nav "Darurat"): kolom cari + daftar nomor darurat dari `emergency_contacts` (Pemadam, Ambulans, IGD RS/Puskesmas, PPSU, Polsek, PLN) dengan tombol langsung **Telepon** (`tel:`) dan **WA** (`https://wa.me/`) | Pencarian nama/peran/nomor bekerja; tombol Telepon dan WA mengarah ke nomor yang sesuai. | — (pasca-implementasi) |

### 7.2 Pengurus RW

| ID | Fitur | Deskripsi & aturan | Kriteria penerimaan | Figma |
|---|---|---|---|---|
| FR-A01 | Login | Username + password, tombol "Masuk", "Kembali ke Beranda". Error "Username atau password salah". | Login benar → Dashboard. Salah → tetap di login dengan pesan error. | `Admin/07-Login`, `07a` |
| FR-A02 | Logout | Tab "Keluar" menghapus sesi | Setelah keluar, halaman admin mengarah ke login. | nav admin |
| FR-A03 | Dashboard | Sapaan + jumlah laporan menunggu, **peringatan prioritas** untuk laporan berstatus `menunggu` yang terlewat **> 2 hari sejak `created_at`** (hari kalender lokal) dengan tombol "Langsung Proses", 3 statistik (Total Pengaduan, Belum Ditangani, Sudah Selesai), grafik batang + persentase laporan per kategori & **per RT**, "Laporan Menunggu Terbaru" (maks. 5), serta ringkasan Kontak Darurat RW *(dokumentasi pasca-implementasi)* | Angka sama dengan database. Tombol "Langsung Proses" / "Tindak Lanjuti" membuka layar Perbarui Status laporan tsb. | `Admin/08-Dashboard` |
| FR-A04 | Kelola laporan | Cari + chip status + filter kategori (bottom sheet) + **filter tanggal** (bottom sheet) *(dokumentasi pasca-implementasi)*, daftar kartu dengan badge prioritas > 2 hari, banner sukses setelah perubahan | Sama seperti FR-W02 tetapi memuat semua detail ringkas; kartu mengarah ke Perbarui Status. | `Admin/09-…`, `09b`, `09c`, `09d` |
| FR-A05 | Perbarui status | Ringkasan lengkap 8 field laporan + foto warga, segmented control (Menunggu/Diproses/Selesai) dengan panel input terpisah: Menunggu memakai template tetap; Diproses & Selesai masing-masing memiliki textarea catatan wajib (≥ 5 karakter) + **upload foto bukti WebP opsional** *(dokumentasi pasca-implementasi)*, tombol "Simpan Perubahan" | Simpan → RPC `update_report_status` mengubah status laporan dan menambah entri riwayat baru beserta foto bukti, kembali ke daftar dengan banner "Status laporan berhasil diperbarui." | `Admin/09a-Perbarui-Status` |
| FR-A06 | Kelola informasi | Cari, **filter tanggal pelaksanaan**, teks "N pengumuman aktif", kartu dengan tombol **Pin ke Beranda / Lepas Pin Beranda** *(dokumentasi pasca-implementasi)*, Edit & Hapus, tombol melayang "+ Tambah" | Pengumuman kedaluwarsa ditandai (label) tetapi tetap tampil untuk pengurus. | `Admin/10-Kelola-Informasi` |
| FR-A07 | Tambah/Edit informasi | Field: Judul*, Kategori*, Tanggal Pelaksanaan*, Masa Berlaku, Isi Pengumuman*, **checkbox Tampilkan di Beranda Warga (`is_pinned`)**, dan **Foto Pengumuman opsional (WebP)** *(dokumentasi pasca-implementasi)*. Tombol "Terbitkan" (tambah) / "Simpan Perubahan" (edit). | Validasi per-field. Sukses → banner "Pengumuman berhasil diterbitkan." / "…diperbarui." | `Admin/10a`, `10b`, `10e`, `10f` |
| FR-A08 | Hapus informasi | Bottom sheet konfirmasi "Yakin ingin menghapus pengumuman ini?" + "Hapus" (merah) / "Batal" | Hapus → data & foto di Storage hilang, banner "Pengumuman berhasil dihapus." Batal → tidak ada perubahan. | `Admin/10c`, `10d` |
| FR-A09 | Kelola kontak darurat *(dokumentasi pasca-implementasi)* | Halaman `admin#/kontak`: daftar kontak darurat dengan tombol Edit & Hapus (bottom sheet konfirmasi), serta form Tambah/Edit Kontak (`name`*, `role`*, `phone`*) | Simpan/ubah/hapus memperbarui tabel `emergency_contacts` dan menampilkan banner flash. | — (pasca-implementasi) |

## 8. Kebutuhan Non-Fungsional

| ID | Kategori | Kebutuhan |
|---|---|---|
| NFR-01 | Platform | Berjalan di hosting statis / server lokal (`npx serve` / `python -m http.server`) + Supabase, di peramban modern (Chrome/Edge terbaru) |
| NFR-02 | Responsif | Tampil benar di lebar 360–1440 px tanpa scroll horizontal. ≤ 640 px mengikuti Figma persis. |
| NFR-03 | Keamanan | Row Level Security (RLS) di Postgres, Supabase Auth, escape output `esc()`, konversi & validasi upload WebP, tanpa `service_role` key di repositori |
| NFR-04 | Aksesibilitas | Kontras teks memadai, area sentuh ≥ 44 px, setiap input punya `<label>`, fokus terlihat, teks isi ≥ 16 px di mobile |
| NFR-05 | Performa | Halaman utama selesai dimuat < 2 detik; foto otomatis dikompres ke WebP ≤ 2 MB |
| NFR-06 | Bahasa | Seluruh teks antarmuka Bahasa Indonesia; kode dan nama variabel Bahasa Inggris |
| NFR-07 | Keandalan | Error ditangani rapi, tidak menampilkan stack trace ke pengguna |
| NFR-08 | Kemudahan pemeliharaan | Kode Warga dan Pengurus terpisah (`user/` vs `admin/`), CSS eksternal terpisah (`shared/css/base.css`, `user/css/user.css`, `admin/css/admin.css`) |

## 9. Data (ringkas)

Entitas: `admins`, `areas`, `reports`, `report_updates`, `announcements`, `emergency_contacts` *(dokumentasi pasca-implementasi)*. Skema lengkap + data awal di `database/schema.sql` dan `database/seed.sql` (dokumentasi di `docs/DATABASE.md`).

## 10. Desain & Alur

- **Desain**: file Figma "RW Peduli" (mobile). Spesifikasi tertulis tiap layar di `docs/UI-SPEC.md`.
- **Sitemap**

```mermaid
flowchart LR
  B[Beranda] --> P[Pengaduan Lingkungan]
  B --> I[Papan Informasi Warga]
  B --> K[Kontak Darurat Warga]
  B --> A[Panel Pengurus RW]
  P --> P1[Daftar Pengaduan] --> P3[Detail & Riwayat]
  P --> P2[Form Pengaduan] --> P4[Sukses]
  I --> I1[Daftar Pengumuman] --> I2[Detail Pengumuman]
  A --> A0[Login] --> A1[Dashboard]
  A1 --> A2[Kelola Laporan] --> A3[Perbarui Status]
  A1 --> A4[Kelola Informasi] --> A5[Tambah / Edit / Hapus]
  A1 --> A6[Kelola Kontak Darurat]
```

## 11. Stack Teknologi (keputusan, direvisi 29–30 Nov 2026)

HTML + CSS eksternal (`shared/css/base.css`, `user/css/user.css`, `admin/css/admin.css`) + JavaScript (ES module, tanpa build) · Supabase (Postgres, Auth, Storage, RLS, `@supabase/supabase-js@2.119.0`) · dua aplikasi terpisah: Warga (`user/index.html`, dengan pengalih di `index.html`) dan Pengurus (`admin/index.html`) · foto dikonversi otomatis ke WebP di peramban. Detail di `docs/PROJECT-STATE.md`.

## 12. Rencana Rilis

| Tahap | Fokus | Status |
|---|---|---|
| 1 | Skema Supabase + RLS + seed, CSS token, halaman Warga (baca) | ✅ |
| 2 | Pemisahan Warga/Pengurus, CSS eksternal, Form Pengaduan + Sukses | ✅ |
| 3 | Konversi foto ke WebP, Login Supabase Auth, Guard & Dashboard Admin | ✅ |
| 4 | Kelola Laporan + Perbarui Status (RPC transaksi), Kelola Informasi (CRUD), Kontak Darurat | ✅ |
| 5 | Provisioning DB Supabase, akun pengurus, verifikasi end-to-end & dokumentasi | ✅ |
| 6 | Hardening kredensial, migrasi DB `002_hardening.sql` (WIB + status khusus RPC), pembersihan inline style & focus trap sheet, sinkronisasi dokumen | ✅ |

## 13. Pertanyaan Terbuka (keputusan)

| ID | Pertanyaan | Keputusan |
|---|---|---|
| OQ-1 | Apakah nama pelapor boleh tampil publik di detail laporan? | Ya (sesuai desain Figma) |
| OQ-2 | Boleh mundur status (Selesai → Diproses)? | Boleh, setiap perubahan tercatat di riwayat |
| OQ-3 | Berapa akun pengurus & bagaimana dibuat? | Dibuat lewat Supabase Auth + tabel `admins`, tanpa halaman registrasi |
| OQ-4 | Pagination pakai tombol Sebelumnya/Berikutnya atau "Muat lebih banyak"? | Tombol Sebelumnya/Berikutnya |
| OQ-5 | Tampilan desktop (≥ 768 px)? | Kolom konten dipusatkan, daftar jadi grid 2 kolom |

## 14. Definition of Done (seluruh proyek)

- [x] Semua FR pada bagian 7 lulus kriteria penerimaannya.
- [x] Tidak ada fitur out-of-scope (bagian 5.2).
- [x] Tampilan sesuai Figma pada 390 px dan responsif pada 360–1440 px.
- [x] File Warga dan Pengurus terpisah; CSS eksternal terpisah; foto otomatis WebP.
- [x] Database Supabase aktif dan teruji end-to-end.
