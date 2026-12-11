import { supabase } from './supabase.js';
import { todayISO } from './helpers.js';

function assertClient() {
  if (!supabase) throw new Error('Konfigurasi Supabase belum diisi.');
}

function throwIfError(error, status = 400) {
  if (!error) return;
  const err = new Error(error.message || 'Terjadi kesalahan pada server.');
  err.status = error.code === '42501' ? 403 : status;
  throw err;
}

const cleanSearch = (q) => String(q ?? '').trim().replace(/[,()*%\\]/g, ' ');

async function handleGet(endpoint, params = {}) {
  assertClient();
  const action = params.action ?? '';

  if (endpoint === 'areas.php') {
    const { data, error } = await supabase.from('areas').select('id,name').order('id', { ascending: true });
    throwIfError(error);
    return { data: data ?? [] };
  }

  if (endpoint === 'reports.php') {
    if (action === 'stats') {
      const { data, error } = await supabase.rpc('get_report_stats');
      throwIfError(error);
      return { data: data ?? { total: 0, menunggu: 0, diproses: 0, selesai: 0 } };
    }
    if (action === 'category_stats') {
      const { data, error } = await supabase.rpc('get_category_stats');
      throwIfError(error);
      return { data: data ?? [] };
    }
    if (action === 'area_stats') {
      const { data, error } = await supabase.rpc('get_area_stats');
      throwIfError(error);
      return { data: data ?? [] };
    }
    if (action === 'detail') {
      let query = supabase
        .from('reports')
        .select('id,code,reporter_name,area_id,category,title,location_detail,incident_date,description,photo_path,status,created_at,updated_at,areas(name)');
      if (params.code) query = query.eq('code', params.code);
      else if (params.id) query = query.eq('id', Number(params.id));
      else return { report: null, updates: [] };

      const { data: report, error } = await query.maybeSingle();
      throwIfError(error);
      if (!report) return { report: null, updates: [] };

      const { data: updates, error: upErr } = await supabase
        .from('report_updates')
        .select('id,status,note,photo_path,created_at')
        .eq('report_id', report.id)
        .order('created_at', { ascending: true })
        .order('id', { ascending: true });
      throwIfError(upErr);
      return { report, updates: updates ?? [] };
    }

    const page = Math.max(1, Number(params.page) || 1);
    const limit = Math.max(1, Math.min(100, Number(params.limit) || 10));
    let query = supabase
      .from('reports')
      .select('id,code,reporter_name,area_id,category,title,location_detail,incident_date,description,photo_path,status,created_at,updated_at,areas(name)', { count: 'exact' });

    if (params.status) query = query.eq('status', params.status);
    if (params.kategori) query = query.eq('category', params.kategori);
    if (params.tanggal) query = query.eq('incident_date', params.tanggal);
    const q = cleanSearch(params.q);
    if (q) {
      query = query.or(`title.ilike.%${q}%,location_detail.ilike.%${q}%,code.ilike.%${q}%,reporter_name.ilike.%${q}%`);
    }

    if (params.order === 'waiting_priority') {
      query = query.order('incident_date', { ascending: true }).order('created_at', { ascending: true });
    } else {
      query = query.order('created_at', { ascending: false }).order('id', { ascending: false });
    }

    const from = (page - 1) * limit;
    const { data, count, error } = await query.range(from, from + limit - 1);
    throwIfError(error);
    return { data: data ?? [], count: count ?? 0 };
  }

  if (endpoint === 'announcements.php') {
    const today = todayISO();
    if (action === 'active_count') {
      const { count, error } = await supabase
        .from('announcements')
        .select('id', { count: 'exact', head: true })
        .or(`expires_at.is.null,expires_at.gte.${today}`);
      throwIfError(error);
      return { count: count ?? 0 };
    }
    if (action === 'detail') {
      let query = supabase
        .from('announcements')
        .select('id,title,category,body,event_date,expires_at,is_pinned,photo_path,created_at,updated_at')
        .eq('id', Number(params.id));
      if (!params.include_expired) {
        query = query.or(`expires_at.is.null,expires_at.gte.${today}`);
      }
      const { data, error } = await query.maybeSingle();
      throwIfError(error);
      return { data: data ?? null };
    }

    const page = Math.max(1, Number(params.page) || 1);
    const limit = Math.max(1, Math.min(100, Number(params.limit) || 10));
    let query = supabase
      .from('announcements')
      .select('id,title,category,body,event_date,expires_at,is_pinned,photo_path,created_at,updated_at', { count: 'exact' });

    if (!params.include_expired) {
      query = query.or(`expires_at.is.null,expires_at.gte.${today}`);
    }
    if (params.is_pinned === 1 || params.is_pinned === '1' || params.is_pinned === true) {
      query = query.eq('is_pinned', true);
    }
    if (params.kategori) query = query.eq('category', params.kategori);
    if (params.tanggal) query = query.eq('event_date', params.tanggal);
    const q = cleanSearch(params.q);
    if (q) query = query.or(`title.ilike.%${q}%,body.ilike.%${q}%`);

    query = query
      .order('is_pinned', { ascending: false })
      .order('created_at', { ascending: false })
      .order('id', { ascending: false });

    const from = (page - 1) * limit;
    const { data, count, error } = await query.range(from, from + limit - 1);
    throwIfError(error);
    return { data: data ?? [], count: count ?? 0 };
  }

  if (endpoint === 'contacts.php') {
    let query = supabase
      .from('emergency_contacts')
      .select('id,name,role,phone,whatsapp,sort_order,created_at')
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true });
    const q = cleanSearch(params.q);
    if (q) query = query.or(`name.ilike.%${q}%,role.ilike.%${q}%,phone.ilike.%${q}%`);
    const { data, error } = await query;
    throwIfError(error);
    return { data: data ?? [] };
  }

  throw new Error(`Endpoint tidak dikenal: ${endpoint}`);
}

async function handlePost(endpoint, body = {}, params = {}) {
  assertClient();
  const action = params.action ?? '';

  if (endpoint === 'reports.php') {
    if (action === 'update_status') {
      const { error } = await supabase.rpc('update_report_status', {
        p_report_id: Number(body.report_id ?? body.id),
        p_status: body.status,
        p_note: body.note ?? null,
        p_photo_path: body.photo_path || null,
      });
      throwIfError(error);
      return { ok: true };
    }

    const { data, error } = await supabase
      .from('reports')
      .insert({
        reporter_name: body.reporter_name,
        area_id: Number(body.area_id),
        category: body.category,
        title: body.title,
        location_detail: body.location_detail,
        incident_date: body.incident_date,
        description: body.description,
        photo_path: body.photo_path || null,
        status: 'menunggu',
      })
      .select('id,code')
      .single();
    throwIfError(error);
    return { data };
  }

  if (endpoint === 'announcements.php') {
    if (action === 'pin') {
      const { error } = await supabase
        .from('announcements')
        .update({ is_pinned: Boolean(body.is_pinned) })
        .eq('id', Number(body.id));
      throwIfError(error);
      return { ok: true };
    }
    if (action === 'delete') {
      const { error } = await supabase.from('announcements').delete().eq('id', Number(body.id));
      throwIfError(error);
      return { ok: true };
    }
    if (action === 'update') {
      const { error } = await supabase
        .from('announcements')
        .update({
          title: body.title,
          category: body.category,
          event_date: body.event_date,
          expires_at: body.expires_at || null,
          body: body.body,
          is_pinned: Boolean(body.is_pinned),
          photo_path: body.photo_path || null,
        })
        .eq('id', Number(body.id));
      throwIfError(error);
      return { ok: true };
    }

    const { data, error } = await supabase
      .from('announcements')
      .insert({
        title: body.title,
        category: body.category,
        event_date: body.event_date,
        expires_at: body.expires_at || null,
        body: body.body,
        is_pinned: Boolean(body.is_pinned),
        photo_path: body.photo_path || null,
      })
      .select('id')
      .single();
    throwIfError(error);
    return { data };
  }

  if (endpoint === 'contacts.php') {
    if (action === 'delete') {
      const { error } = await supabase.from('emergency_contacts').delete().eq('id', Number(body.id));
      throwIfError(error);
      return { ok: true };
    }
    if (action === 'update') {
      const { error } = await supabase
        .from('emergency_contacts')
        .update({
          name: body.name,
          role: body.role,
          phone: body.phone,
          whatsapp: body.whatsapp || null,
          sort_order: Number(body.sort_order ?? 10),
        })
        .eq('id', Number(body.id));
      throwIfError(error);
      return { ok: true };
    }

    const { data, error } = await supabase
      .from('emergency_contacts')
      .insert({
        name: body.name,
        role: body.role,
        phone: body.phone,
        whatsapp: body.whatsapp || null,
        sort_order: Number(body.sort_order ?? 10),
      })
      .select('id')
      .single();
    throwIfError(error);
    return { data };
  }

  throw new Error(`Endpoint tidak dikenal: ${endpoint}`);
}

export const api = {
  get: (endpoint, params) => handleGet(endpoint, params),
  post: (endpoint, body, params) => handlePost(endpoint, body, params),
  uploadPhoto: async (file) => {
    assertClient();
    const path = `uploads/${crypto.randomUUID()}.webp`;
    const { error } = await supabase.storage
      .from('report-photos')
      .upload(path, file, { contentType: 'image/webp', upsert: false });
    throwIfError(error);
    return path;
  },
  deletePhoto: async (path) => {
    if (!supabase || !path || String(path).startsWith('uploads/seed-')) return;
    await supabase.storage.from('report-photos').remove([path]).catch(() => {});
  },
};
