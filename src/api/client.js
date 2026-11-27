const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';
const RESOURCE_PATH = '/tasks/';

export function getStoredToken() {
  return localStorage.getItem('api_token') || import.meta.env.VITE_API_TOKEN || '';
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem('api_token', token.trim());
  } else {
    localStorage.removeItem('api_token');
  }
}

async function request(endpoint, options = {}) {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Token ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
    try {
      const errData = await response.json();
      errorMessage = errData.detail || errData.error || JSON.stringify(errData);
    } catch {}
    throw new Error(errorMessage);
  }

  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  register: (payload) =>
    request('/auth/register/', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) =>
    request('/auth/login/', { method: 'POST', body: JSON.stringify(payload) }),
  getAll: () => request(RESOURCE_PATH),
  getById: (id) => request(`${RESOURCE_PATH}${id}/`),
  create: (payload) =>
    request(RESOURCE_PATH, { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) =>
    request(`${RESOURCE_PATH}${id}/`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) =>
    request(`${RESOURCE_PATH}${id}/`, { method: 'DELETE' }),
};
