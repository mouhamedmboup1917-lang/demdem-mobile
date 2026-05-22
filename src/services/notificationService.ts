/**
 * DemDem Mobile – Notification Service
 *
 * Consomme l'API de notifications du backend NestJS.
 */

import apiClient from './apiClient';
import { ENDPOINTS } from '../config/api';
import type { Notification } from '../models/types';

export const NotificationService = {
  /**
   * Récupérer toutes les notifications (GET /notifications)
   */
  async getNotifications(_userId: string): Promise<Notification[]> {
    try {
      const { data } = await apiClient.get<Notification[]>(ENDPOINTS.NOTIFICATIONS);
      return data;
    } catch {
      return getFallbackNotifications();
    }
  },

  /**
   * Nombre de notifications non lues (GET /notifications/unread-count)
   */
  async getUnreadCount(): Promise<number> {
    try {
      const { data } = await apiClient.get<{ count: number }>(ENDPOINTS.NOTIFICATIONS_UNREAD);
      return data.count;
    } catch {
      return 0;
    }
  },

  /**
   * Marquer une notification comme lue (PATCH /notifications/:id/read)
   */
  async markAsRead(notifId: string): Promise<void> {
    try {
      await apiClient.patch(`${ENDPOINTS.NOTIFICATIONS}/${notifId}/read`);
    } catch {
      // Silently fail
    }
  },

  /**
   * Marquer toutes comme lues (PATCH /notifications/read-all)
   */
  async markAllAsRead(_userId: string): Promise<void> {
    try {
      await apiClient.patch(ENDPOINTS.NOTIFICATIONS_READ_ALL);
    } catch {
      // Silently fail
    }
  },
};

// Données fallback identiques au web app
function getFallbackNotifications(): Notification[] {
  return [
    { id: '1', icon: 'checkmark-circle', color: '#10b981', bg: '#ecfdf5', title: 'Réservation confirmée !', body: 'Votre trajet Dakar→Thiès du 12 Oct. est confirmé.', time: 'Il y a 5 min', unread: true, category: 'booking' },
    { id: '2', icon: 'chatbubble-ellipses', color: '#3b82f6', bg: '#eff6ff', title: 'Nouveau message', body: 'Moussa Diakité vous a envoyé un message pour le départ.', time: 'Il y a 1h', unread: true, category: 'message' },
    { id: '3', icon: 'star', color: '#f59e0b', bg: '#fffbeb', title: 'Avis reçu', body: 'Aminata K. vous a donné 5 ⭐ – "Excellent chauffeur !"', time: 'Hier', unread: false, category: 'rating' },
    { id: '4', icon: 'wallet', color: '#8b5cf6', bg: '#f5f3ff', title: 'Paiement reçu', body: '5 000 CFA ont été crédités à votre portefeuille.', time: 'Il y a 2j', unread: false, category: 'payment' },
    { id: '5', icon: 'notifications', color: '#F97316', bg: '#fff7ed', title: 'Rappel de trajet', body: 'Votre trajet part dans 2 heures. Soyez prêt !', time: 'Il y a 3j', unread: false, category: 'reminder' },
    { id: '6', icon: 'pricetag', color: '#ef4444', bg: '#fef2f2', title: 'Offre spéciale', body: '−10% sur votre prochain trajet avec le code DEMDEM10', time: 'Il y a 5j', unread: false, category: 'promo' },
  ];
}
