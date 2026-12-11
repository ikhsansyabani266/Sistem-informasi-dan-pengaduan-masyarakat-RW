const API_BASE = '../api';

async function request(endpoint, { method = 'GET', body, params } = {}) {
  const qs = params
    ? '?' + new URLSearchParams(
        Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== ''),
      ).toString()
    : '';

  const opts = {
    method,
    credentials: 'same-origin',
    headers: {},
  };

  if (body instanceof FormData) {
    opts.body = body;
  } else if (body !== undefined) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }

  const res = await fetch(`${API_BASE}/${endpoint}${qs === '?' ? '' : qs}`, opts);
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(json.error || `HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return json;
}

export const api = {
  get: (endpoint, params) => request(endpoint, { method: 'GET', params }),
  post: (endpoint, body, params) => request(endpoint, { method: 'POST', body, params }),
  uploadPhoto: async (file) => {
    const fd = new FormData();
    fd.append('file', file);
    const res = await request('upload.php', { method: 'POST', body: fd });
    return res.path;
  },
  deletePhoto: (path) => request('upload.php', { method: 'POST', params: { action: 'delete' }, body: { path } }).catch(() => {}),
};
