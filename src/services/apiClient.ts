/**
 * DemDem Mobile – API Client (Axios)
 * 
 * Client HTTP configuré pour consommer le backend Supabase existant.
 * Gère automatiquement les tokens, le refresh, et les headers.
 * 
 * 👉 AUCUNE logique métier ici — seulement du transport HTTP.
 */

import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import * as SecureStore from 'expo-secure-store';
import { API_BASE_URL } from '../config/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ══════════════════════════════════════
// Request Interceptor — Attach Auth Token
// ══════════════════════════════════════
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await SecureStore.getItemAsync('demdem_access_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

// ══════════════════════════════════════
// Response Interceptor — Handle 401 + Refresh
// ══════════════════════════════════════
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = await SecureStore.getItemAsync('demdem_refresh_token');
        if (refreshToken) {
          // Utilisation du endpoint NestJS pour le refresh
          const res = await axios.post(
            `${API_BASE_URL}/auth/refresh`,
            { refresh_token: refreshToken },
            { headers: { 'Content-Type': 'application/json' } }
          );
          const { access_token, refresh_token } = res.data;
          await SecureStore.setItemAsync('demdem_access_token', access_token);
          await SecureStore.setItemAsync('demdem_refresh_token', refresh_token);

          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${access_token}`;
          }
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed — user must re-login
        await SecureStore.deleteItemAsync('demdem_access_token');
        await SecureStore.deleteItemAsync('demdem_refresh_token');
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
