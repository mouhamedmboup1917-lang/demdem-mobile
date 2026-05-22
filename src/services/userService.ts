/**
 * DemDem Mobile – User Service
 *
 * Consomme les endpoints profil du backend NestJS.
 * Lecture et mise à jour du profil — AUCUNE logique métier recodée.
 */

import apiClient from './apiClient';
import { ENDPOINTS } from '../config/api';
import type { UserProfile } from '../models/types';

export const UserService = {
  /**
   * Récupérer le profil de l'utilisateur courant (NestJS GET /users/profile)
   */
  async getProfile(_userId: string): Promise<UserProfile> {
    const { data } = await apiClient.get<UserProfile>(ENDPOINTS.USER_PROFILE);
    return data;
  },

  /**
   * Mettre à jour le profil (NestJS PUT /users/profile)
   */
  async updateProfile(_userId: string, updates: Partial<UserProfile>): Promise<UserProfile> {
    const { data } = await apiClient.put<UserProfile>(ENDPOINTS.USER_UPDATE, updates);
    return data;
  },

  /**
   * Soumettre les documents KYC
   */
  async submitKyc(licenseUrl: string, carteGriseUrl: string): Promise<any> {
    const { data } = await apiClient.put(ENDPOINTS.USER_KYC, { licenseUrl, carteGriseUrl });
    return data;
  },

  /**
   * Déposer de l'argent dans le portefeuille
   */
  async deposit(amount: number): Promise<{ balance: number }> {
    const { data } = await apiClient.post<{ balance: number }>(ENDPOINTS.WALLET_DEPOSIT, { amount });
    return data;
  },

  /**
   * Retirer de l'argent du portefeuille
   */
  async withdraw(amount: number): Promise<{ balance: number }> {
    const { data } = await apiClient.post<{ balance: number }>(ENDPOINTS.WALLET_WITHDRAW, { amount });
    return data;
  },

  /**
   * Historique des transactions du portefeuille
   */
  async getWalletHistory(): Promise<any[]> {
    const { data } = await apiClient.get<any[]>(ENDPOINTS.WALLET_HISTORY);
    return data;
  },
};
