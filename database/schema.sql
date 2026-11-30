-- RW Peduli — skema Supabase (PostgreSQL)
-- Jalankan di Supabase Dashboard → SQL Editor. Aman dijalankan sekali pada proyek baru.
-- Padanan dari DATABASE.md (MySQL), disesuaikan: ENUM → tipe enum Postgres,
-- tabel admins → profil yang menempel ke Supabase Auth, keamanan lewat RLS.

-- ───────── Tipe enum ─────────
create type public.report_status as enum ('menunggu', 'diproses', 'selesai');
create type public.report_category as enum ('kebersihan', 'drainase_air', 'infrastruktur_jalan', 'keamanan', 'lainnya');
create type public.announcement_category as enum ('kerja_bakti', 'keamanan', 'sosial', 'umum');

-- ───────── Tabel ─────────
-- Pengurus RW = pengguna Supabase Auth yang punya baris di tabel ini (dibuat manual, tanpa registrasi).
create table public.admins (
  id         uuid primary key references auth.users (id) on delete cascade,
  username   text not null unique,
  full_name  text not null,
  created_at timestamptz not null default now()
);

create table public.areas (
  id   int generated always as identity primary key,
  name text not null unique              -- contoh: "RT 03 / Blok B"
);

create table public.reports (
  id              bigint generated always as identity primary key,
  code            text unique,           -- LP-2026-0128, diisi trigger
  reporter_name   text not null check (char_length(reporter_name) between 3 and 100),
  area_id         int  not null references public.areas (id),
  category        public.report_category not null,
  title           text not null check (char_length(title) between 5 and 120),
  location_detail text not null check (char_length(location_detail) between 3 and 150),
  incident_date   date not null check (incident_date <= (now() at time zone 'Asia/Jakarta')::date),
  description     text not null check (char_length(description) between 10 and 2000),
  photo_path      text,
  status          public.report_status not null default 'menunggu',
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index idx_reports_status   on public.reports (status);
create index idx_reports_category on public.reports (category);
create index idx_reports_created  on public.reports (created_at desc);
create index idx_reports_area     on public.reports (area_id);

create table public.report_updates (
  id         bigint generated always as identity primary key,
  report_id  bigint not null references public.reports (id) on delete cascade,
  status     public.report_status not null,
  note       text check (char_length(note) <= 1000),
  photo_path text check (photo_path is null or photo_path like 'uploads/%.webp'),
  admin_id   uuid references public.admins (id) on delete set null,   -- null = entri otomatis
  created_at timestamptz not null default now()
);
create index idx_updates_report on public.report_updates (report_id, created_at);
create index idx_updates_admin  on public.report_updates (admin_id);

create table public.announcements (
  id         bigint generated always as identity primary key,
  title      text not null check (char_length(title) between 5 and 150),
  category   public.announcement_category not null,
  body       text not null check (char_length(body) between 10 and 5000),
  event_date date not null,              -- Tanggal Pelaksanaan
  expires_at date,                       -- Masa Berlaku (null = tidak kedaluwarsa)
  is_pinned  boolean not null default false, -- Disematkan di Beranda Warga (Informasi Penting)
  photo_path text check (photo_path is null or photo_path like 'uploads/%.webp'),
  created_by uuid references public.admins (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (expires_at is null or expires_at >= event_date)
);
create index idx_ann_category on public.announcements (category);
create index idx_ann_expires  on public.announcements (expires_at);
create index idx_ann_pinned   on public.announcements (is_pinned, created_at desc);
create index idx_ann_created_by on public.announcements (created_by);

create table public.emergency_contacts (
  id         int generated always as identity primary key,
  name       text not null check (char_length(name) between 3 and 100),
  role       text not null check (char_length(role) between 3 and 100),
  phone      text not null check (char_length(phone) between 6 and 25),
  whatsapp   text check (whatsapp is null or char_length(whatsapp) between 6 and 25),
  sort_order int  not null default 10,
  created_at timestamptz not null default now()
);

-- ───────── Fungsi & trigger ─────────
create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.admins where id = (select auth.uid()));
$$;

create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;
create trigger trg_reports_touch       before update on public.reports       for each row execute function public.touch_updated_at();
create trigger trg_announcements_touch before update on public.announcements for each row execute function public.touch_updated_at();

-- BR4: nomor laporan LP-{tahun}-{id 4 digit}
create or replace function public.set_report_code()
returns trigger language plpgsql set search_path = ''
as $$
begin
  new.code := 'LP-' || to_char(new.created_at, 'YYYY') || '-' || lpad(new.id::text, 4, '0');
  return new;
end;
$$;
create trigger trg_reports_code before insert on public.reports for each row execute function public.set_report_code();

-- BR5: entri riwayat pertama otomatis saat laporan masuk
create or replace function public.add_initial_report_update()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.report_updates (report_id, status, note, admin_id)
  values (new.id, 'menunggu', 'Laporan diterima. Pengurus RW akan meninjau lokasi.', null);
  return new;
end;
$$;
create trigger trg_reports_initial_update after insert on public.reports for each row execute function public.add_initial_report_update();

-- Statistik Beranda & Dashboard
create or replace function public.get_report_stats()
returns json language sql stable set search_path = ''
as $$
  select json_build_object(
    'total',    count(*),
    'menunggu', count(*) filter (where status = 'menunggu'),
    'diproses', count(*) filter (where status = 'diproses'),
    'selesai',  count(*) filter (where status = 'selesai')
  ) from public.reports;
$$;

-- Grafik batang Dashboard: jumlah laporan per kategori
create or replace function public.get_category_stats()
returns table (category public.report_category, total bigint)
language sql stable set search_path = ''
as $$
  select c.category, count(r.id)
  from unnest(enum_range(null::public.report_category)) as c(category)
  left join public.reports r on r.category = c.category
  group by c.category
  order by c.category;
$$;

-- Grafik batang Dashboard: jumlah laporan per RT (diurutkan dari RT yang paling sering melapor)
create or replace function public.get_area_stats()
returns table (area_id int, area_name text, total bigint)
language sql stable set search_path = ''
as $$
  select a.id, a.name, count(r.id) as total
  from public.areas a
  left join public.reports r on r.area_id = a.id
  group by a.id, a.name
  order by total desc, a.id asc;
$$;

-- BR5: ubah status + catat riwayat + foto bukti dalam SATU transaksi (hanya pengurus)
create or replace function public.update_report_status(
  p_report_id bigint,
  p_status public.report_status,
  p_note text,
  p_photo_path text default null
)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_final_note text;
  v_final_photo text;
begin
  if not public.is_admin() then
    raise exception 'Akses ditolak' using errcode = '42501';
  end if;
  if p_note is not null and char_length(p_note) > 1000 then
    raise exception 'Catatan maksimal 1000 karakter' using errcode = '22001';
  end if;
  if p_photo_path is not null and p_photo_path not like 'uploads/%.webp' then
    raise exception 'Path foto tidak valid' using errcode = '22023';
  end if;

  if p_status = 'menunggu' then
    v_final_note := 'Laporan diterima. Pengurus RW akan meninjau lokasi.';
    v_final_photo := null;
  else
    v_final_note := nullif(btrim(p_note), '');
    v_final_photo := p_photo_path;
  end if;

  update public.reports set status = p_status where id = p_report_id;
  if not found then
    raise exception 'Laporan tidak ditemukan' using errcode = 'P0002';
  end if;

  insert into public.report_updates (report_id, status, note, photo_path, admin_id)
  values (p_report_id, p_status, v_final_note, v_final_photo, (select auth.uid()));
end;
$$;
revoke execute on function public.update_report_status(bigint, public.report_status, text, text) from public, anon;
grant  execute on function public.update_report_status(bigint, public.report_status, text, text) to authenticated;

-- Fungsi trigger tidak boleh dipanggil lewat API; is_admin hanya untuk pengguna login (dipakai kebijakan RLS).
revoke execute on function public.add_initial_report_update() from public, anon, authenticated;
revoke execute on function public.set_report_code()          from public, anon, authenticated;
revoke execute on function public.touch_updated_at()        from public, anon, authenticated;
revoke execute on function public.is_admin()                from public, anon;
grant  execute on function public.is_admin()                to authenticated;

-- ───────── Row Level Security ─────────
alter table public.admins          enable row level security;
alter table public.areas           enable row level security;
alter table public.reports         enable row level security;
alter table public.report_updates  enable row level security;
alter table public.announcements   enable row level security;
alter table public.emergency_contacts enable row level security;

-- admins: pengurus hanya membaca profilnya sendiri
create policy admins_read_self on public.admins for select to authenticated
  using (id = (select auth.uid()));

-- areas: publik baca
create policy areas_read on public.areas for select to anon, authenticated using (true);

-- reports: publik baca & kirim (wajib status 'menunggu'); perubahan status HANYA lewat RPC update_report_status
create policy reports_read   on public.reports for select to anon, authenticated using (true);
create policy reports_insert on public.reports for insert to anon, authenticated
  with check (status = 'menunggu' and (photo_path is null or photo_path like 'uploads/%.webp'));

-- report_updates: publik baca (BR6); penambahan riwayat HANYA lewat trigger & RPC update_report_status
create policy updates_read   on public.report_updates for select to anon, authenticated using (true);

-- announcements: publik hanya yang aktif (BR7, zona waktu WIB); pengurus semuanya + CRUD
create policy ann_read_public on public.announcements for select to anon
  using (expires_at is null or expires_at >= (now() at time zone 'Asia/Jakarta')::date);
create policy ann_read_admin  on public.announcements for select to authenticated
  using (expires_at is null or expires_at >= (now() at time zone 'Asia/Jakarta')::date or public.is_admin());
create policy ann_insert      on public.announcements for insert to authenticated
  with check (public.is_admin() and (photo_path is null or photo_path like 'uploads/%.webp'));
create policy ann_update      on public.announcements for update to authenticated
  using (public.is_admin())
  with check (public.is_admin() and (photo_path is null or photo_path like 'uploads/%.webp'));
create policy ann_delete      on public.announcements for delete to authenticated using (public.is_admin());

-- emergency_contacts: publik baca; hanya pengurus CRUD
create policy contacts_read   on public.emergency_contacts for select to anon, authenticated using (true);
create policy contacts_insert on public.emergency_contacts for insert to authenticated with check (public.is_admin());
create policy contacts_update on public.emergency_contacts for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy contacts_delete on public.emergency_contacts for delete to authenticated using (public.is_admin());

-- ───────── Storage foto laporan ─────────
-- Peramban mengonversi semua foto ke WebP (maks. 2 MB) sebelum unggah; bucket menolak format lain.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('report-photos', 'report-photos', true, 2097152, array['image/webp'])
on conflict (id) do nothing;

create policy photos_read   on storage.objects for select to anon, authenticated using (bucket_id = 'report-photos');
create policy photos_upload on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'report-photos' and (storage.foldername(name))[1] = 'uploads' and name like 'uploads/%.webp');
create policy photos_delete on storage.objects for delete to authenticated
  using (bucket_id = 'report-photos' and public.is_admin());
