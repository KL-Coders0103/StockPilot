// frontend/src/services/api.ts
import axios from 'axios';
import type { AxiosError, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { useAuthStore } from '../store/authStore';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1',
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (r: AxiosResponse) => r,
  (err: AxiosError) => {
    if (err.response?.status === 401) {
      const { principalType, logout } = useAuthStore.getState();
      logout();

      // Portal users go to portal login; business users go to business login
      const isPortal =
        principalType === 'SUPPLIER_PORTAL' ||
        principalType === 'CUSTOMER_PORTAL';
      window.location.href = isPortal ? '/portal/login' : '/login';
    }
    return Promise.reject(err);
  }
);