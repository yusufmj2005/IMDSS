import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Auth ──────────────────────────────────────────────
export const login = (username, password) => {
  const formData = new URLSearchParams();
  formData.append('username', username);
  formData.append('password', password);
  return api.post('/auth/login', formData, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  });
};
export const register = (data) => api.post('/auth/register', data);
export const getUserMe = () => api.get('/auth/me');

// ── Failures ──────────────────────────────────────────
export const getFailures = (params = {}) => api.get('/failures', { params });
export const createFailure = (data) => api.post('/failures', data);
export const updateFailure = (id, data) => api.put(`/failures/${id}`, data);
export const deleteFailure = (id) => api.delete(`/failures/${id}`);
export const getStats = () => api.get('/failures/stats');

// ── AI ────────────────────────────────────────────────
export const runAnalysis = () => api.post('/analysis');
export const sendChat = (message, history = []) => api.post('/chat', { message, history });

// ── Settings ──────────────────────────────────────────
export const checkApiKey = () => api.get('/settings/api-key/status');
export const saveApiKey = (api_key) => api.post('/settings/api-key', { api_key });
export const testApiKey = () => api.post('/settings/test-key');
export const getCustomOptions = () => api.get('/settings/custom-options');
export const addCustomOption = (category, value) => api.post('/settings/custom-options', { category, value });

// ── Export ─────────────────────────────────────────────
export const exportCSV = async () => {
  try {
    const response = await api.get('/export/csv', { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;

    // Parse filename from headers
    let filename = 'failures.csv';
    const disposition = response.headers['content-disposition'];
    if (disposition && disposition.includes('filename=')) {
      const match = disposition.match(/filename="?([^"]+)"?/);
      if (match && match[1]) filename = match[1];
    }

    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error('Download failed', err);
    alert('Failed to download CSV');
  }
};

export default api;
