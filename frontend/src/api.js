import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5001/api/admin',
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    // Bypass ngrok browser warning
    config.headers['ngrok-skip-browser-warning'] = '69420';
    return config;
});

export default api;
