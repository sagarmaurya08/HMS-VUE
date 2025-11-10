import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api', // your backend base URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach token automatically (if available)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token'); // stored after login
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Optional: Interceptor to handle expired tokens globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.warn('Unauthorized or token expired');
      // Optionally redirect to login
      localStorage.removeItem('token');
      // window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export default api;
