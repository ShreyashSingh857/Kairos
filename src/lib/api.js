const baseUrl = import.meta.env.VITE_API_BASE_URL;
const key = 'kairos_token';
const authHeaders = (init = {}) => {
  const token = localStorage.getItem(key);
  return { ...init, headers: { ...(init.headers || {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) } };
};
async function request(path, init) {
  const res = await fetch(`${baseUrl}${path}`, authHeaders({ ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } }));
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || 'Request failed');
  return json.data;
}
export const api = {
  get: path => request(path, { method: 'GET' }),
  post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),
  put: (path, body) => request(path, { method: 'PUT', body: JSON.stringify(body) }),
  patch: (path, body) => request(path, { method: 'PATCH', body: JSON.stringify(body) }),
  delete: path => request(path, { method: 'DELETE' }),
  upload: async (path, formData) => {
    const res = await fetch(`${baseUrl}${path}`, authHeaders({ method: 'POST', body: formData, headers: {} }));
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json.error || 'Request failed');
    return json.data;
  },
  tokenKey: key,
};