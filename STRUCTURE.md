# Struktur RW Peduli

- `index.php`: entry point hosting ke halaman warga.
- `user/`: aplikasi warga.
- `admin/`: panel pengurus.
- `shared/`: modul frontend dan integrasi Supabase.
- `assets/`: aset PWA dan ikon aplikasi.
- `uploads/`: aset lokal lama/kompatibilitas.
- `api/`: folder kompatibilitas; endpoint PHP lama diarsipkan.
- `_archive/mysql-legacy/`: arsip PHP/MySQL lama.

Data aplikasi menggunakan Supabase untuk autentikasi, basis data, dan penyimpanan foto.
