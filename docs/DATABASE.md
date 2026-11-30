# DATABASE — RW Peduli

> **Implementasi Aktif (Supabase PostgreSQL):** Skema lengkap yang dijalankan berada di `database/schema.sql`, data awal di `database/seed.sql`, dan akun pengurus di `database/create_admin.sql`.

## 1. ERD

```mermaid
erDiagram
  admins ||--o{ report_updates : "menulis"
  admins ||--o{ announcements : "menerbitkan"
  areas ||--o{ reports : "asal RT"
  reports ||--|{ report_updates : "riwayat & foto bukti"
  admins { uuid id PK  text username  text full_name }
  areas { int id PK  text name }
  reports { bigint id PK  text code  text reporter_name  int area_id FK  report_category category  text title  text location_detail  date incident_date  text description  text photo_path  report_status status }
  report_updates { bigint id PK  bigint report_id FK  report_status status  text note  text photo_path  uuid admin_id FK }
  announcements { bigint id PK  text title  announcement_category category  text body  date event_date  date expires_at  boolean is_pinned  text photo_path  uuid created_by FK }
  emergency_contacts { int id PK  text name  text role  text phone  text whatsapp  int sort_order }
```

## 2. Tabel & Fungsi RPC (`database/schema.sql` & `database/migrations/002_hardening.sql`)

- **`public.admins`**: Profil pengurus RW yang terhubung ke `auth.users(id)`.
- **`public.areas`**: Daftar RT (`RT 01` s/d `RT 06`).
- **`public.reports`**: Pengaduan warga dengan trigger `set_report_code()` (`LP-YYYY-XXXX`) dan `add_initial_report_update()`. Constraint `reports_incident_date_check` memeriksa `incident_date <= (now() at time zone 'Asia/Jakarta')::date` agar sesuai zona waktu WIB warga.
- **`public.report_updates`**: Riwayat status laporan beserta `note` dan `photo_path` bukti pengerjaan/penyelesaian.
- **`public.announcements`**: Pengumuman warga dengan dukungan `is_pinned` (Informasi Penting di Beranda Warga) dan `photo_path` (banner foto WebP). Policy baca publik (`ann_read_public`) dan terautentikasi (`ann_read_admin`) menyaring masa berlaku menggunakan zona waktu WIB: `expires_at is null or expires_at >= (now() at time zone 'Asia/Jakarta')::date`.
- **`public.emergency_contacts`**: Direktori nomor darurat warga (Pemadam, Ambulans, IGD RS/Puskesmas, PPSU, Polsek, PLN) dengan tombol Tap-to-Call & WhatsApp.
- **Fungsi RPC**:
  - `get_report_stats()`: Total laporan, menunggu, diproses, selesai.
  - `get_category_stats()`: Jumlah laporan per kategori masalah.
  - `get_area_stats()`: Jumlah laporan per RT (diurutkan dari RT yang paling sering melapor).
  - `update_report_status(p_report_id, p_status, p_note, p_photo_path)`: Satu-satunya jalur perubahan status laporan & pencatatan riwayat oleh pengurus (`SECURITY DEFINER`, memvalidasi `public.is_admin()`). Tidak ada policy RLS `UPDATE` langsung pada `public.reports` maupun `INSERT` langsung pada `public.report_updates`, sehingga perubahan status laporan dijamin selalu atomik bersama riwayatnya.

## 3. Kebijakan RLS Aktif

| Tabel / Storage | Policy | Operasi & Peran | Aturan |
|---|---|---|---|
| `public.areas` | `areas_read` | `SELECT` (`anon`, `authenticated`) | `using (true)` |
| `public.admins` | `admins_self_read` | `SELECT` (`authenticated`) | `using (id = auth.uid())` |
| `public.reports` | `reports_read` | `SELECT` (`anon`, `authenticated`) | `using (true)` |
| `public.reports` | `reports_insert` | `INSERT` (`anon`, `authenticated`) | `with check (status = 'menunggu')` |
| `public.report_updates` | `updates_read` | `SELECT` (`anon`, `authenticated`) | `using (true)` |
| `public.announcements` | `ann_read_public` | `SELECT` (`anon`) | `using (expires_at is null or expires_at >= (now() at time zone 'Asia/Jakarta')::date)` |
| `public.announcements` | `ann_read_admin` | `SELECT` (`authenticated`) | `using (expires_at is null or expires_at >= (now() at time zone 'Asia/Jakarta')::date or public.is_admin())` |
| `public.announcements` | `ann_insert` / `ann_update` / `ann_delete` | `INSERT` / `UPDATE` / `DELETE` (`authenticated`) | `public.is_admin()` |
| `public.emergency_contacts` | `contacts_read` | `SELECT` (`anon`, `authenticated`) | `using (true)` |
| `public.emergency_contacts` | `contacts_insert` / `contacts_update` / `contacts_delete` | `INSERT` / `UPDATE` / `DELETE` (`authenticated`) | `public.is_admin()` |
| `storage.objects` (`report-photos`) | `photos_read` / `photos_upload` / `photos_delete` | `SELECT` / `INSERT` / `DELETE` | Baca publik, unggah `uploads/*.webp` untuk `anon` & `authenticated`, hapus khusus `public.is_admin()` |

## 4. Pemetaan Nilai ENUM ↔ Label Tampilan

Pemetaan berada di `shared/js/helpers.js` (`STATUS_LABELS`, `REPORT_CATEGORY_LABELS`, `ANNOUNCEMENT_CATEGORY_LABELS`).
