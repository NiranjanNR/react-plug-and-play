import axios from 'axios';
import { useAuthStore } from '../stores/authStore';

const axiosClient = axios.create({
    baseURL: 'https://your-api.com/api',
});

axiosClient.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default axiosClient;
