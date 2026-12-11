export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export function simpanToken(token) {
  localStorage.setItem('token', token);
}

export function ambilToken() {
  return localStorage.getItem('token');
}

export function hapusToken() {
  localStorage.removeItem('token');
}

async function request(path, options = {}) {
  const token = ambilToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && path !== '/auth/login') {
      hapusToken();
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    const err = new Error('Request gagal');
    err.messages = [].concat(data.message || 'Terjadi kesalahan pada server');
    err.status = res.status;
    throw err;
  }
  return data;
}

export const loginUser = (body) =>
  request('/auth/login', { method: 'POST', body: JSON.stringify(body) });
export const registerUser = (body) =>
  request('/auth/register', { method: 'POST', body: JSON.stringify(body) });

export const getMembers = () => request('/member');
export const getMemberStats = () => request('/member/stats');
export const createMember = (body) =>
  request('/member', { method: 'POST', body: JSON.stringify(body) });
export const updateMember = (id, body) =>
  request(`/member/${id}`, { method: 'PATCH', body: JSON.stringify(body) });
export const deleteMember = (id) => request(`/member/${id}`, { method: 'DELETE' });

export function pesanError(err) {
  if (err && err.messages) return err.messages;
  return ['Tidak dapat terhubung ke server. Pastikan backend NestJS sudah berjalan.'];
}