-- Membuat akun Pengurus RW (tanpa halaman registrasi, OQ-3).
-- PENTING: Pengguna WAJIB mengganti placeholder <GANTI_USERNAME>, <GANTI_PASSWORD>,
-- dan <GANTI_NAMA> di bawah ini dengan nilai sendiri sebelum menjalankan skrip di SQL Editor.

do $$
declare
  v_uid uuid := 'a1111111-1111-4111-8111-111111111111';
  v_username text := '<GANTI_USERNAME>';
  v_password text := '<GANTI_PASSWORD>';
  v_full_name text := '<GANTI_NAMA>';
  v_email text := v_username || '@rwpeduli.local';
begin
  if v_password = '<GANTI_PASSWORD>' or v_username = '<GANTI_USERNAME>' then
    raise exception 'Harap ganti placeholder <GANTI_USERNAME> dan <GANTI_PASSWORD> terlebih dahulu.';
  end if;

  if not exists (select 1 from auth.users where email = v_email) then
    insert into auth.users (
      instance_id, id, aud, role, email, encrypted_password,
      email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
      created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token
    ) values (
      '00000000-0000-0000-0000-000000000000', v_uid, 'authenticated', 'authenticated',
      v_email, extensions.crypt(v_password, extensions.gen_salt('bf')),
      now(), '{"provider":"email","providers":["email"]}'::jsonb, jsonb_build_object('full_name', v_full_name),
      now(), now(), '', '', '', ''
    );

    insert into auth.identities (
      id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
    ) values (
      v_uid, v_uid,
      jsonb_build_object('sub', v_uid::text, 'email', v_email, 'email_verified', true, 'phone_verified', false),
      'email', v_uid::text, now(), now(), now()
    );
  end if;

  insert into public.admins (id, username, full_name)
  select id, v_username, v_full_name
  from auth.users where email = v_email
  on conflict (id) do update set username = excluded.username, full_name = excluded.full_name;
end $$;
