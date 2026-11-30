# AGENTS.md — Aturan untuk Agen AI (Antigravity)

Proyek: **RW Peduli** — Sistem Pengaduan Lingkungan & Informasi Warga RW.
File ini dimuat otomatis oleh Antigravity. Baca seluruhnya sebelum mengubah apa pun.

## 1. Urutan baca (wajib di awal setiap sesi)

1. `PROJECT-GUARDRAILS.md` — **kontrak penjaga alur, sinkronisasi data Warga ↔ Admin, dan integritas database (WAJIB dipatuhi pertama kali)**
2. `docs/PROJECT-STATE.md` — posisi proyek saat ini
3. `PRD.md` — apa yang dibangun (sumber kebenaran fitur)
4. Dokumen yang relevan dengan tugas: `docs/UI-SPEC.md`, `docs/DATABASE.md`, `docs/ROUTES.md`, `docs/ARCHITECTURE.md`

Prioritas jika dokumen berkonflik: **`PROJECT-GUARDRAILS.md` → `PRD.md` → `docs/UI-SPEC.md` → `docs/ARCHITECTURE.md` → file ini**.
Jika ada hal yang tidak jelas atau belum diputuskan (lihat "Pertanyaan Terbuka" di PRD), **tanyakan** ke pengguna atau pakai *default sementara* dan catat di `docs/PROJECT-STATE.md`. Jangan menebak diam-diam.

## 2. Stack (jangan diganti tanpa persetujuan)

- HTML + CSS eksternal (`shared/css/base.css`, `user/css/user.css`, `admin/css/admin.css`) + JavaScript ES module (tanpa framework, tanpa build)
- Supabase: Postgres + RLS, Auth (pengurus), Storage (foto WebP) lewat `supabase-js`
- Dua aplikasi terpisah: Warga (`user/index.html`, `user/js/`) dan Pengurus (`admin/index.html`, `admin/js/`); kode bersama di `shared/js/`
- Semua foto yang diunggah dikonversi otomatis ke **WebP** di sisi klien (`shared/js/image.js`, maks. 2 MB) sebelum dikirim ke Supabase Storage.
- Keamanan ditegakkan oleh RLS di database (`database/schema.sql`), bukan oleh JS. Jangan pernah menaruh `service_role` key di klien.

## 3. Scope guard

Dilarang menambah: pembayaran iuran, notifikasi WhatsApp/SMS/email, peta GPS, login/registrasi warga, komentar dua arah, PWA/offline, multi-RW. Jangan menambah fitur "bonus". Jika menurut Anda sebuah fitur penting, **usulkan dulu**, jangan langsung membuat.

## 4. Aturan kode

- Bahasa antarmuka: **Bahasa Indonesia**. Nama variabel/fungsi/tabel/kolom: **Bahasa Inggris** (`snake_case` untuk DB, `camelCase` untuk fungsi JS).
- Satu tanggung jawab per modul: halaman di `pages/`, komponen UI bersama di `shared/components.js`, helper & format di `shared/helpers.js`.
- Semua output dinamis ke HTML wajib di-escape lewat helper `esc()`.
- Jangan membuat inline style berlebih; gunakan kelas CSS eksternal di `shared/css/`, `user/css/`, dan `admin/css/`.

## 5. Keamanan (tidak bisa ditawar)

1. Semua tabel di skema `public` wajib mengaktifkan **Row Level Security (RLS)** dengan kebijakan eksplisit.
2. Semua output dinamis lewat helper `esc()`.
3. Perubahan status laporan wajib memakai fungsi RPC `update_report_status` (`SECURITY DEFINER` yang memeriksa `public.is_admin()`).
4. Upload foto: konversi ke WebP ≤ 2 MB di klien, bucket `report-photos` menolak MIME selain `image/webp` dan path wajib `uploads/*.webp`.
5. Semua rute di aplikasi Pengurus (`admin/index.html`) selain `#/login` wajib melewati guard `getAdmin()`.
6. Hanya `publishable` / `anon` key yang boleh ada di `shared/js/config.js`.
7. Jangan tampilkan pesan error teknis/stack trace ke pengguna.

## 6. Fidelity UI (Figma)

- Desain mobile 390 × 844. Implementasi **mobile-first**, ≤ 640 px harus sama dengan Figma.
- Sumber tampilan, urut prioritas: (1) `docs/UI-SPEC.md`, (2) Figma MCP (hemat, lihat bagian 7).
- Jangan mengarang warna/jarak/teks. Gunakan token pada `docs/UI-SPEC.md` (dipetakan ke CSS variables di `shared/css/base.css`).
- Teks UI (judul, label, placeholder, pesan error/sukses) harus **persis** seperti di `docs/UI-SPEC.md` dan `docs/ROUTES.md`.
- Data pada desain adalah contoh. Di aplikasi, semua data berasal dari database Supabase.

## 7. Cara memakai Figma MCP (kuota terbatas)

Akun Figma proyek ini kemungkinan paket **Free/Starter** dengan kuota panggilan MCP sangat kecil (sekitar 20 per bulan). Karena itu:

- **Jangan** memanggil Figma MCP untuk layar yang sudah tercakup di `docs/UI-SPEC.md`.
- Pakai MCP hanya untuk: (a) memastikan token warna/tipografi (`get_variable_defs`), (b) satu layar kunci yang detailnya tidak jelas.
- Catat setiap panggilan MCP di `docs/PROJECT-STATE.md` (tanggal, frame, tujuan) agar kuota terpantau.

## 8. Cara bekerja

1. Ambil **satu** tahap/tugas dari `docs/PROJECT-STATE.md`.
2. Baca dokumen relevan. Buat rencana singkat sebelum menulis kode.
3. Implementasikan kecil-kecil. Jalankan dan uji.
4. Perbarui `docs/PROJECT-STATE.md`.

## 9. Definition of Done per tugas

- [ ] Perilaku sesuai kriteria penerimaan FR di `PRD.md`.
- [ ] Tampilan sesuai `docs/UI-SPEC.md` pada 390 px dan tidak rusak pada 360–1440 px.
- [ ] Validasi form berjalan dan menampilkan pesan error sesuai spesifikasi.
- [ ] Tidak ada pelanggaran bagian 3 (scope) dan bagian 5 (keamanan).
- [ ] Tidak ada error di console browser / query Supabase.
- [ ] Dokumen status diperbarui.

## 10. Hal yang harus ditanyakan dulu ke pengguna

- Mengganti stack, menambah dependensi, atau mengubah skema database yang sudah ada.
- Mengubah teks/tampilan yang berbeda dari Figma.
- Menghapus atau memindah banyak file.
- Menjawab Pertanyaan Terbuka (OQ-1 sampai OQ-5) di PRD.
