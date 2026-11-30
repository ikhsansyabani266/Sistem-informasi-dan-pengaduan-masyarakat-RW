# UI-SPEC — Spesifikasi Tampilan (dari desain Figma "RW Peduli")

Dokumen ini menerjemahkan frame Figma menjadi spesifikasi tertulis agar agen **tidak perlu** memanggil Figma MCP untuk tiap layar.

> **Catatan Implementasi Aktif (30 Nov 2026):**
> - Seluruh design tokens di Bagian 1 diimplementasikan sebagai CSS Variables di `shared/css/base.css`, ditambah gaya spesifik aplikasi di `user/css/user.css` dan `admin/css/admin.css` (menggantikan contoh konfigurasi Tailwind CDN & path PHP lama di dokumen awal ini).
> - Komponen bersama berada di `shared/js/components.js` dan `admin/js/components.js` (dengan helper focus trap keyboard `bindSheetTrap` pada seluruh bottom sheet).
> - Penyesuaian alur pasca-implementasi atas permintaan pengguna (didokumentasikan lengkap di `PROJECT-GUARDRAILS.md`, `PRD.md`, dan `docs/ROUTES.md`):
>   1. **Beranda Warga (`#/`)**: Hanya menampilkan pengumuman penting yang disematkan (`is_pinned = true`), sedangkan seluruh berita aktif tampil di **Papan Informasi (`#/informasi`)**.
>   2. **Navigasi Bawah Warga & Portal Admin**: Tab ke-4 pada bottom nav Warga adalah **Darurat (`#/kontak`)** yang berisi Direktori Kontak Darurat RW (Pemadam, Ambulans, IGD RS/Puskesmas, PPSU, Polsek, PLN dengan tombol Telepon & WA), sedangkan tautan **Portal Pengurus RW** dipindahkan secara samar ke bagian footer Beranda Warga.
>   3. **Timeline & Perbarui Status 3 Tahap**: Tahap `Menunggu` memakai template baku, sedangkan `Diproses` dan `Selesai` masing-masing mendukung catatan tindak lanjut dan lampiran foto bukti WebP terpisah.

> **Catatan akurasi.** Nilai warna/ukuran di bagian 1 adalah nilai desain yang dipakai saat merancang. Jika Anda punya akses Figma MCP, konfirmasi sekali dengan `get_variable_defs` pada file desain, lalu perbarui bagian 1 jika ada selisih. Teks antarmuka di bagian 3–5 harus dipakai **persis**.

## 1. Design Tokens

### 1.1 Warna
| Token | Nilai | Pemakaian |
|---|---|---|
| `primary` | `#0F766E` | tombol utama, tab aktif, chip aktif, judul seksi hijau, tautan "Lihat semua" |
| `primary-dark` | `#134E4A` | tombol utama saat ditekan (pressed), kartu hero gelap |
| `primary-soft` | `#E6F4F1` | banner sukses, latar kotak informasi, ikon bulat |
| `bg` | `#F8FAFC` | latar halaman |
| `surface` | `#FFFFFF` | kartu, input, bottom nav, bottom sheet |
| `border` | `#E2E8F0` | garis kartu, input, pemisah |
| `text` | `#0F172A` | teks utama, judul |
| `muted` | `#64748B` | teks sekunder, placeholder, label kecil |
| `danger` | `#B91C1C` | tombol "Hapus", teks error, border input error |
| `danger-soft` | `#FEE2E2` | latar ikon hapus, kotak error login |
| Status **Menunggu** | bg `#FEF3C7` · teks `#92400E` | badge status |
| Status **Diproses** | bg `#DBEAFE` · teks `#1D4ED8` | badge status |
| Status **Selesai** | bg `#DCFCE7` · teks `#166534` | badge status |
| Kategori **Kerja Bakti** | bg `#E6F4F1` · teks `#0F766E` | badge kategori info |
| Kategori **Keamanan** | bg `#DBEAFE` · teks `#1D4ED8` | badge kategori info |
| Kategori **Sosial** | bg `#EDE9FE` · teks `#6D28D9` | badge kategori info |
| Kategori **Umum** | bg `#F1F5F9` · teks `#475569` | badge kategori info |

Pada `Dashboard`, angka "Belum Ditangani" berwarna amber (`#B45309`), "Sudah Selesai" hijau (`#166534`), "Total" teks utama; di Beranda "Sedang Diproses" biru (`#1D4ED8`) dan "Sudah Selesai" hijau.

### 1.2 Tipografi
- Font: **Inter** (fallback `system-ui, sans-serif`) — muat dari Google Fonts.
- Skala: judul halaman 22–24 px/bold · judul seksi 16–18 px/semibold · judul kartu 15–16 px/semibold · isi 14–16 px/regular (**isi minimal 16 px pada teks paragraf**) · label/meta 12–13 px · angka statistik 24–28 px/bold.

### 1.3 Spasi, radius, bayangan
- Padding layar horizontal **16 px**; jarak antar kartu 12 px; jarak antar seksi 24 px.
- Radius: kartu **12**, tombol **10**, input **8–10**, chip & FAB **penuh (pill)**, bottom sheet atas **20**.
- Bayangan kartu sangat halus (`0 1px 2px rgba(15,23,42,.06)`) + border `border`.
- Area sentuh minimum 44 px. Tombol utama tinggi 44–48 px.

### 1.4 Konfigurasi Tailwind inline (layout)
```html
<script src="https://cdn.tailwindcss.com"></script>
<script>
tailwind.config = { theme: { extend: {
  colors: { primary:'#0F766E', 'primary-dark':'#134E4A', 'primary-soft':'#E6F4F1',
            bg:'#F8FAFC', border:'#E2E8F0', ink:'#0F172A', muted:'#64748B',
            danger:'#B91C1C', 'danger-soft':'#FEE2E2' },
  fontFamily: { sans:['Inter','system-ui','sans-serif'] },
  borderRadius: { card:'12px', btn:'10px' } } } }
</script>
```

## 2. Komponen

Komponen berada di `app/Views/components/`. Teks & perilaku di bawah berlaku di semua layar.

| Komponen (file) | Spesifikasi |
|---|---|
| **Tombol** | Varian: *utama* (bg `primary`, teks putih), *pressed* (`primary-dark`), *nonaktif* (bg `#E2E8F0`, teks `muted`), *sekunder* (putih, border `primary` lembut, teks `primary`), *hapus* (bg `danger`, teks putih). Radius 10, tinggi 44–48, teks semibold. |
| **Input** (`field`) | Label di atas (14 px semibold, tanda `*` untuk wajib), kolom tinggi 44, border `border`, radius 8–10, placeholder `muted`. State: normal, **fokus** (border `primary` 2 px), **error** (border `danger` + teks merah 12 px di bawah). Dropdown dengan ikon panah; tanggal dengan ikon kalender; textarea min. 4 baris. |
| **Badge status** (`badge_status`) | Pill kecil (12 px, semibold), warna sesuai tabel 1.1. Label: Menunggu / Diproses / Selesai. |
| **Badge kategori info** | Pill kecil, warna sesuai tabel 1.1. |
| **Kartu laporan** (`report_card`) | Putih, border, radius 12, padding 16. Baris atas: badge status (kiri) + nama kategori (kanan, `muted`, 12 px). Judul (16 px semibold). Baris bawah: `RT/Blok` lalu tanggal (`muted`, 12 px) dan ikon chevron `›` di kanan. Seluruh kartu adalah tautan. |
| **Kartu pengumuman** (`announcement_card`) | Putih, border, radius 12. Atas: badge kategori (kiri) + tanggal (kanan, `muted`). Judul semibold. Cuplikan isi 1–2 baris (`muted`). Versi admin menambah baris tombol **Edit** (ikon pensil, teks `primary`) dan **Hapus** (ikon tempat sampah, teks `danger`). |
| **Chip filter** | Pill; aktif: bg `primary` teks putih; tidak aktif: putih + border. Baris chip bisa digeser horizontal (`overflow-x-auto`, tanpa scrollbar). |
| **Kolom cari** | Input dengan ikon kaca pembesar di kiri; submit dengan Enter (form GET). |
| **Tombol "Filter Kategori"** | Tombol sekunder lebar penuh. Setelah filter aktif teksnya menjadi **"Kategori: {label}"**. Membuka *bottom sheet*. |
| **Bottom sheet** (`bottom_sheet`) | Naik dari bawah dengan latar gelap transparan (overlay), pegangan abu-abu di tengah atas, radius atas 20. Isi sheet filter: judul **"Filter Kategori"**, subjudul **"Pilih masalah lingkungan."** (admin: **"Pilih jenis masalah lingkungan."**), daftar radio (Kebersihan, Drainase/Air, Infrastruktur/Jalan, Keamanan, Lainnya; radio terpilih hijau dengan centang), tombol **"Terapkan Filter"** (utama) dan **"Batal"** (sekunder). Tutup dengan Batal, ketuk overlay, atau tombol Esc. |
| **Bottom nav Warga** (`bottom_nav_warga`) | Tetap di bawah, tinggi 64, 4 tab: **Beranda · Pengaduan · Informasi · Pengurus** (ikon + label 11–12 px). Tab aktif: ikon & label `primary`, garis indikator pendek di atas. Tab "Pengurus" → `/admin/login`. |
| **Bottom nav Admin** (`bottom_nav_admin`) | 4 tab: **Dashboard · Laporan · Informasi · Keluar**. "Keluar" mengirim POST logout. |
| **FAB** (`fab`) | Pill `primary`, melayang kanan-bawah 16 px di atas bottom nav. Warga: **"+ Lapor"** (→ `/pengaduan/baru`). Admin Informasi: **"+ Tambah"** (→ `/admin/informasi/baru`). |
| **Segmented control** | Tiga opsi sejajar (Menunggu · Diproses · Selesai) dalam wadah abu-abu muda; opsi terpilih putih dengan bayangan + teks tebal. Implementasi: 3 radio tersembunyi + label. |
| **Timeline** (`timeline`) | Garis vertikal tipis; tiap tahap = titik + judul status (semibold) + baris `tanggal • catatan` (`muted`). Tahap tercapai: titik `primary`. Tahap belum tercapai: titik abu-abu + teks `muted` + subteks "Menunggu tindak lanjut". |
| **Flash/banner sukses** (`flash`) | Kotak `primary-soft`, teks `primary`, radius 10, di bawah header. Pesan persis sesuai `docs/ROUTES.md`. |
| **Kotak error login** | Kotak `danger-soft`, teks `danger`: "Username atau password salah." |
| **Empty state** (`empty_state`) | Ikon bulat `primary-soft` (kaca pembesar), judul tebal tengah, subteks `muted`, tombol sekunder. |

## 3. Layout Dasar

- **Layout Warga** (`layouts/app.php`): header halaman (judul + subjudul) di tiap layar, konten, `bottom_nav_warga`. Layar form & detail memakai **header dengan tombol kembali (‹)** dan tanpa bottom nav.
- **Layout Admin** (`layouts/admin.php`): sama, dengan `bottom_nav_admin`; layar Perbarui Status, Tambah/Edit Informasi memakai header kembali.
- **Konten ≥ 768 px:** bungkus konten dalam kolom tengah `max-w-xl mx-auto`; bottom nav ikut dipusatkan pada lebar yang sama; daftar kartu boleh grid 2 kolom (OQ-5).
- Ruang bawah konten diberi `padding-bottom` ≥ 96 px agar tidak tertutup bottom nav/FAB.

## 4. Spesifikasi per Layar

> Data pada gambar Figma adalah contoh. Teks tetap (judul, label, tombol, pesan) harus persis seperti di bawah.

### 4.1 Warga

#### `Warga/01-Beranda` → `/`
1. Header: **"RW Peduli"**, subjudul **"Lingkungan nyaman, warga berdaya"**.
2. Kartu hero (bg `primary-dark`/hijau tua, teks putih): kecil **"Selamat pagi, Warga!"** · judul besar **"Lingkungan baik, dimulai dari kita."** · teks **"Ada masalah di sekitar Anda?"** · tombol putih **"Buat Pengaduan"** (→ `/pengaduan/baru`) · tombol gelap **"Lihat Semua Laporan"** (→ `/pengaduan`).
3. Tiga kartu statistik sejajar (ikon kecil kanan atas): **Total Laporan**, **Sedang Diproses** (angka biru), **Sudah Selesai** (angka hijau). Angka dari database.
4. Seksi **"Informasi Warga Terbaru"** + tautan **"Lihat semua"** (→ `/informasi`). 2–3 `announcement_card` pengumuman aktif terbaru.
5. FAB **"+ Lapor"**. Bottom nav: tab Beranda aktif.

#### `Warga/02-Daftar-Pengaduan` → `/pengaduan`
1. Header **"Pengaduan"**, subjudul **"Pantau laporan lingkungan kita"**.
2. Kolom cari, placeholder **"Cari laporan atau lokasi"**.
3. Chip status: **Semua · Menunggu · Diproses · Selesai**.
4. Tombol **"Filter Kategori"** → bottom sheet (komponen).
5. Teks jumlah: **"{N} laporan warga"** (saat filter kategori aktif: **"{N} laporan • Kategori: {label}"**).
6. Daftar `report_card` (terbaru dulu), pagination di bawah, FAB **"+ Lapor"**, tab Pengaduan aktif.
- **State `02a-Tanpa-Hasil`**: empty state — judul **"Belum ada laporan yang cocok"**, subteks **"Coba kata kunci lain atau ubah filter pencarian Anda."**, tombol sekunder **"Reset Pencarian"** (→ `/pengaduan`).
- **State `02b-Filter-Kategori`**: bottom sheet terbuka di atas halaman (latar redup).
- **State `02c-Kategori-Kebersihan`**: tombol filter menjadi **"Kategori: Kebersihan"**, daftar terfilter.

#### `Warga/03-Form-Pengaduan` → `/pengaduan/baru`
1. Header kembali **"Pengaduan Baru"**.
2. Judul **"Ceritakan masalahnya"**; subteks **"Laporan Anda membantu kami bertindak."** dan **"* Wajib diisi"**.
3. Field berurutan: **Nama Pelapor \*** (placeholder "Nama lengkap Anda") · **RT/Blok \*** (dropdown) · **Kategori Masalah \*** (dropdown) · **Judul Aduan \*** · **Titik Lokasi \*** (placeholder contoh "Depan pos ronda") · **Tanggal Kejadian \*** (date picker) · **Deskripsi Masalah \*** (textarea) · **Foto (opsional)** (pilih file, petunjuk "maks. 2 MB", pratinjau kecil setelah dipilih).
4. Tombol **"Kirim Pengaduan"** (utama, lebar penuh), menempel di bawah layar (sticky).
- **State `03a-Validasi-Error`**: field bermasalah border `danger` + pesan merah di bawahnya (mis. "Nama pelapor wajib diisi."); input lain tetap terisi.

#### `Warga/03b-Sukses` → `/pengaduan/sukses/{code}`
Ikon centang dalam lingkaran `primary-soft` · judul **"Pengaduan terkirim"** · teks **"Terima kasih sudah peduli. Laporan Anda akan ditinjau oleh pengurus RW."** · kotak putih berisi **"Nomor laporan Anda"** + nomor besar tebal hijau (`#LP-2026-0128`) · tombol **"Lihat Laporan Saya"** (→ detail) · tombol sekunder **"Kembali ke Beranda"**. Header halaman: "Pengaduan"; bottom nav tidak tampil.

#### `Warga/04-Detail-Pengaduan` → `/pengaduan/{code}`
1. Header kembali **"Detail Pengaduan"**.
2. Baris: badge status + nomor `#LP-…` (`muted`).
3. Judul besar (bold). Kotak info putih berisi 3 baris berikon: `Kategori • RT/Blok`, `Titik lokasi`, `Tanggal kejadian`.
4. Foto laporan (jika ada; lebar penuh, radius 12).
5. **"Deskripsi masalah"** + isi; baris kecil **"Dilaporkan oleh {nama}"**.
6. **"Riwayat Tindak Lanjut"** → `timeline` (Menunggu → Diproses → Selesai). Tahap yang belum tercapai tampil abu-abu dengan subteks **"Menunggu tindak lanjut"**.
- **State `04a-Detail-Diproses`**: sama, badge **Diproses**, dua tahap tercapai.

#### `Warga/05-Papan-Informasi` → `/informasi`
Header **"Informasi Warga"**, subjudul **"Pengumuman resmi dari pengurus RW"**. Kolom cari **"Cari informasi warga"**. Chip: **Semua · Kerja Bakti · Keamanan · Sosial** (+ **Umum**). Subjudul seksi **"Terbaru untuk Anda"**. Daftar `announcement_card`. Tab Informasi aktif.

#### `Warga/06-Detail-Pengumuman` → `/informasi/{id}`
Header kembali **"Detail Pengumuman"**. Label kategori (huruf kapital kecil, hijau) · judul besar · **"Diterbitkan {tanggal}"** · kotak `primary-soft` berisi tanggal pelaksanaan (mis. "Minggu, 29 November 2026") dan info tambahan dari isi · isi lengkap (paragraf, daftar butir) · tombol **"Kembali ke Papan Informasi"**.

### 4.2 Pengurus RW

#### `Admin/07-Login` → `/admin/login`
Header **"RW Peduli"** + subjudul **"Ruang pengurus lingkungan"**. Ikon perisai dalam kotak `primary-soft`. Judul **"Masuk sebagai Pengurus RW"**, teks **"Kelola laporan dan informasi warga dalam satu tempat."** Kartu form: **Username** (placeholder `pengurus.rw`), **Password** (ikon mata untuk tampil/sembunyi, JS kecil), tombol **"Masuk"**. Di bawah kartu: tombol sekunder **"Kembali ke Beranda"**, teks kecil **"Akses khusus pengurus RW yang berwenang."**
- **State `07a-Login-Error`**: kotak error di atas field "Username atau password salah."; input password border `danger`.

#### `Admin/08-Dashboard` → `/admin`
1. Header **"Dashboard Pengurus"**, subjudul tanggal hari ini (format "Sabtu, 28 November 2026").
2. Kotak `primary-soft`: judul **"Selamat pagi, {nama pengurus}"** (sesuaikan waktu: pagi/siang/sore/malam) + teks **"Ada {N} laporan menunggu tindak lanjut Anda."**
3. Tiga statistik: **Total Pengaduan**, **Belum Ditangani** (amber), **Sudah Selesai** (hijau).
4. Grafik batang sederhana jumlah laporan per kategori (CSS/SVG, tanpa library).
5. **"Laporan Menunggu Terbaru"**: `report_card` (maks. 5, status Menunggu) masing-masing dengan tombol **"Tindak Lanjuti"** (→ `/admin/laporan/{id}`).
6. Bottom nav Admin: Dashboard aktif.

#### `Admin/09-Kelola-Laporan` → `/admin/laporan`
Header **"Kelola Laporan"**, subjudul **"Tinjau dan tangani aduan warga"**. Cari **"Cari laporan atau lokasi"**, chip status, tombol Filter Kategori, teks **"{N} laporan • Terbaru"**, daftar `report_card` (ketuk → Perbarui Status). Tab Laporan aktif.
- **State `09b-Laporan-Diperbarui`**: banner **"Status laporan berhasil diperbarui."** di atas daftar.
- **State `09c-Filter-Kategori`** / **`09d-Kategori-Kebersihan`**: bottom sheet / hasil terfilter (seperti Warga).

#### `Admin/09a-Perbarui-Status` → `/admin/laporan/{id}`
Header kembali **"Perbarui Status"**. Judul **"Tindak lanjut laporan"**. Kartu ringkasan laporan (badge, judul, RT/Blok, tanggal). **"Status penanganan"** → segmented control (status saat ini terpilih). **"Catatan Tindak Lanjut"** → textarea (placeholder contoh: "Petugas kebersihan dijadwalkan mengangkut sampah pada …"). Kotak `primary-soft`: **"Catatan ini dapat dilihat warga pada riwayat tindak lanjut laporan."** Tombol sticky **"Simpan Perubahan"**.

#### `Admin/10-Kelola-Informasi` → `/admin/informasi`
Header **"Kelola Informasi"**, subjudul **"Sampaikan kabar resmi untuk warga"**. Cari **"Cari pengumuman"**. Teks **"{N} pengumuman aktif"** (+ " • Baru diterbitkan" setelah menerbitkan). Daftar `announcement_card` versi admin (Edit/Hapus). FAB **"+ Tambah"**. Tab Informasi aktif. Pengumuman kedaluwarsa diberi label kecil "Kedaluwarsa".
- **`10e-Informasi-Terbit`**: banner **"Pengumuman berhasil diterbitkan."** + pengumuman baru di atas daftar.
- **`10f-Informasi-Diperbarui`**: banner **"Pengumuman berhasil diperbarui."**
- **`10d-Informasi-Dihapus`**: banner **"Pengumuman berhasil dihapus."**

#### `Admin/10a-Tambah-Informasi` → `/admin/informasi/baru` dan `Admin/10b-Edit-Informasi` → `/admin/informasi/{id}/edit`
Header kembali **"Tambah Informasi"** / **"Edit Informasi"**. Judul **"Kabar baik untuk warga"** / **"Perbarui pengumuman"**; subteks **"Pastikan informasi sudah benar sebelum diterbitkan."** Field: **Judul \***, **Kategori \***, **Tanggal Pelaksanaan \***, **Masa Berlaku**, **Isi Pengumuman \***. Tombol sticky **"Terbitkan"** (tambah) / **"Simpan Perubahan"** (edit).

#### `Admin/10c-Konfirmasi-Hapus`
Bottom sheet di atas daftar: ikon tempat sampah merah dalam lingkaran `danger-soft` · judul **"Yakin ingin menghapus pengumuman ini?"** · teks **"Pengumuman tidak lagi tampil di papan informasi warga."** · tombol **"Hapus"** (merah) · tombol sekunder **"Batal"**. "Hapus" mengirim POST ke `/admin/informasi/{id}/hapus`.

## 5. Frame Komponen di Figma
`Komponen/Tombol`, `Komponen/Input`, `Komponen/Badge status`, `Komponen/Kartu laporan`, `Komponen/Kartu pengumuman`, `Komponen/Navigasi bawah`, `Komponen/Bottom sheet` — acuan visual untuk bagian 2.

## 6. Daftar Frame ↔ File di `design/`
`Warga/`: 01-Beranda, 02-Daftar-Pengaduan, 02a-Tanpa-Hasil, 02b-Filter-Kategori, 02c-Kategori-Kebersihan, 03-Form-Pengaduan, 03a-Validasi-Error, 03b-Sukses, 04-Detail-Pengaduan, 04a-Detail-Diproses, 05-Papan-Informasi, 06-Detail-Pengumuman.
`Admin/`: 07-Login, 07a-Login-Error, 08-Dashboard, 09-Kelola-Laporan, 09a-Perbarui-Status, 09b-Laporan-Diperbarui, 09c-Filter-Kategori, 09d-Kategori-Kebersihan, 10-Kelola-Informasi, 10a-Tambah-Informasi, 10b-Edit-Informasi, 10c-Konfirmasi-Hapus, 10d-Informasi-Dihapus, 10e-Informasi-Terbit, 10f-Informasi-Diperbarui.
`Komponen/`: 7 frame di atas.
