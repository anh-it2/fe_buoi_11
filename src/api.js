const BASE_URL = 'http://localhost:3000/api/users';

function sanitize(user) {
  if (!user || typeof user !== 'object') return user;
  const out = {};
  for (const [k, v] of Object.entries(user)) {
    out[k] = typeof v === 'string' ? v.trim() : v;
  }
  return out;
}

function messageForStatus(status, serverMsg) {
  if (serverMsg) return serverMsg;
  if (status === 400) return 'Dữ liệu không hợp lệ (400)';
  if (status === 401) return 'Chưa xác thực (401)';
  if (status === 403) return 'Không có quyền truy cập (403)';
  if (status === 404) return 'Không tìm thấy tài nguyên (404)';
  if (status === 409) return 'Dữ liệu bị xung đột (409)';
  if (status === 422) return 'Dữ liệu không hợp lệ (422)';
  if (status >= 500) return `Lỗi máy chủ (${status})`;
  if (status >= 400) return `Lỗi yêu cầu (${status})`;
  return `Lỗi không xác định (${status})`;
}

async function request(url, options = {}) {
  let res;
  try {
    res = await fetch(url, options);
  } catch (err) {
    const e = new Error('Không thể kết nối với cơ sở dữ liệu');
    e.cause = err;
    throw e;
  }

  let data = null;
  const text = await res.text();
  if (text) {
    try { data = JSON.parse(text); } catch { data = { error: text }; }
  }

  if (!res.ok) {
    const serverMsg = data?.error || data?.message;
    const err = new Error(messageForStatus(res.status, serverMsg));
    err.status = res.status;
    err.body = data;
    throw err;
  }
  return data;
}

export async function fetchUsers({ page, limit, search }) {
  const params = new URLSearchParams({ page, limit });
  const s = (search ?? '').trim();
  if (s) params.append('search', s);
  return request(`${BASE_URL}?${params.toString()}`);
}

export async function createUser(user) {
  return request(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(sanitize(user)),
  });
}

export async function updateUser(id, user) {
  return request(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(sanitize(user)),
  });
}

export async function deleteUser(id) {
  return request(`${BASE_URL}/${id}`, { method: 'DELETE' });
}
