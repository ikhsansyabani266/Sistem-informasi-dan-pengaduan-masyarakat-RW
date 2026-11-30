-- A. Zona waktu: Supabase memakai UTC, warga memakai WIB.
-- Pastikan nama constraint lewat pg_constraint dulu; default: reports_incident_date_check.
alter table public.reports drop constraint if exists reports_incident_date_check;
alter table public.reports add constraint reports_incident_date_check
  check (incident_date <= (now() at time zone 'Asia/Jakarta')::date);

drop policy if exists ann_read_public on public.announcements;
create policy ann_read_public on public.announcements for select to anon
  using (expires_at is null or expires_at >= (now() at time zone 'Asia/Jakarta')::date);

drop policy if exists ann_read_admin on public.announcements;
create policy ann_read_admin on public.announcements for select to authenticated
  using (expires_at is null
         or expires_at >= (now() at time zone 'Asia/Jakarta')::date
         or public.is_admin());

-- B. Status laporan HANYA boleh berubah lewat RPC update_report_status
-- (SECURITY DEFINER, tetap berjalan tanpa kedua policy ini).
drop policy if exists reports_update on public.reports;
drop policy if exists updates_insert on public.report_updates;
