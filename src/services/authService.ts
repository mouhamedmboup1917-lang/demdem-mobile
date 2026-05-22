/**
 * DemDem Mobile – Auth Service
 *
 * Consomme les endpoints d'authentification du backend NestJS.
 * Login, Register, Logout — zero logique métier recodée.
 */

import * as SecureStore from 'expo-secure-store';
import apiClient from './apiClient';
import { ENDPOINTS } from '../config/api';
import type { AuthResponse } from '../models/types';

export const AuthService = {
  /**
   * Login avec téléphone + mot de passe (via backend NestJS)
   */
  async login(phone: string, password: string): Promise<AuthResponse> {
    if (!phone || !password) {
      throw new Error('Identifiants manquants');
    }

    // Le backend attend un email, on génère un email basé sur le numéro
    const email = `${phone}@demdem.sn`;

    const { data } = await apiClient.post<AuthResponse>(ENDPOINTS.AUTH_LOGIN, {
      email,
      password,
    });

    // Le backend retourne access_token
    const token = data.access_token || (data as any).token;
    const refreshToken = data.refresh_token || token;

    await SecureStore.setItemAsync('demdem_access_token', token);
    await SecureStore.setItemAsync('demdem_refresh_token', refreshToken);
    await SecureStore.setItemAsync('demdem_user_id', data.user.id);

    return data;
  },

  /**
   * Inscription (via backend NestJS)
   */
  async register(phone: string, password: string, fullName: string): Promise<AuthResponse> {
    if (!phone || !password || !fullName) {
      throw new Error('Champs manquants');
    }

    const email = `${phone}@demdem.sn`;
    const parts = fullName.trim().split(' ');
    const firstName = parts[0] || 'Voyageur';
    const lastName = parts.length > 1 ? parts.slice(1).join(' ') : 'Inconnu';

    const { data } = await apiClient.post<AuthResponse>(ENDPOINTS.AUTH_REGISTER, {
      email,
      password,
      firstName,
      lastName,
      phone,
    });

    const token = data.access_token || (data as any).token;
    const refreshToken = data.refresh_token || token;

    await SecureStore.setItemAsync('demdem_access_token', token);
    await SecureStore.setItemAsync('demdem_refresh_token', refreshToken);
    await SecureStore.setItemAsync('demdem_user_id', data.user.id);

    return data;
  },

  /**
   * Déconnexion
   */
  async logout(): Promise<void> {
    try {
      await apiClient.post(ENDPOINTS.AUTH_LOGOUT);
    } catch {
      // Continue même si le backend échoue
    } finally {
      await SecureStore.deleteItemAsync('demdem_access_token');
      await SecureStore.deleteItemAsync('demdem_refresh_token');
      await SecureStore.deleteItemAsync('demdem_role');
      await SecureStore.deleteItemAsync('demdem_user_id');
    }
  },

  /**
   * Vérifier si l'utilisateur a un token valide
   */
  async isAuthenticated(): Promise<boolean> {
    const token = await SecureStore.getItemAsync('demdem_access_token');
    return !!token;
  },

  /**
   * Récupérer le token stocké
   */
  async getToken(): Promise<string | null> {
    return SecureStore.getItemAsync('demdem_access_token');
  },
};
