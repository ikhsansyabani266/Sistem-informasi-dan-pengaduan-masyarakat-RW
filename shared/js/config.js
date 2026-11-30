// Isi dengan nilai dari Supabase Dashboard → Project Settings → API.
// Anon key aman berada di sisi klien; keamanan data dijaga oleh RLS (database/schema.sql).
// JANGAN pernah menaruh service_role key di sini.
export const SUPABASE_URL = 'https://vxcpynrzgfmctlycrevs.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_gjcDCWP4y4jamvlw-35m7g_6UChVH5j';

// Login pengurus memakai "username"; Supabase Auth butuh email → username@domain ini.
// Harus sama dengan email akun yang dibuat di Authentication → Users (lihat database/create_admin.sql).
export const ADMIN_EMAIL_DOMAIN = 'rwpeduli.local';

export const isConfigured = !SUPABASE_URL.includes('YOUR-') && !SUPABASE_ANON_KEY.includes('YOUR-');
