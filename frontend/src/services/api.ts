import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const admin = localStorage.getItem('admin');
  if (admin) {
    const { token } = JSON.parse(admin);
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
