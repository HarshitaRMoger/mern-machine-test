const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export const apiFetch = async (path, { method = 'GET', body, token, isFile } = {}) => {
  const headers = {};
  if (!isFile) headers['Content-Type'] = 'application/json';
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: isFile ? body : body ? JSON.stringify(body) : undefined
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
};
