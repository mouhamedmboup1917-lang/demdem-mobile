/**
 * DemDem Mobile – Configuration API
 *
 * Se connecte au backend NestJS (demdem-backend).
 * Tous les endpoints sont mappés sur les routes réelles du backend.
 */

// ═══════════════════════════════════════════
// 🔧 Modifier cette URL avec votre backend
// ═══════════════════════════════════════════
export const API_BASE_URL = 'http://localhost:3000';

// Endpoints mappés sur le backend NestJS
export const ENDPOINTS = {
  // Auth
  AUTH_LOGIN: '/auth/login',
  AUTH_REGISTER: '/auth/register',
  AUTH_LOGOUT: '/auth/logout',
  AUTH_REFRESH: '/auth/refresh',

  // User / Profile
  USER_PROFILE: '/users/profile',
  USER_UPDATE: '/users/profile',
  USER_KYC: '/users/kyc',

  // Wallet
  WALLET_DEPOSIT: '/users/wallet/deposit',
  WALLET_WITHDRAW: '/users/wallet/withdraw',
  WALLET_HISTORY: '/users/wallet/history',

  // Trips
  TRIPS: '/trips',
  TRIP_DETAIL: '/trips', // /trips/:id

  // Bookings
  MY_BOOKINGS: '/trips/my-bookings',         // Réservations passager
  MY_TRIPS: '/trips/my-trips',               // Trajets conducteur
  BOOK_TRIP: '/trips',                       // /trips/:id/book (POST)
  VALIDATE_PIN: '/trips/bookings',           // /trips/bookings/:id/validate-pin
  CANCEL_BOOKING: '/trips/bookings',         // /trips/bookings/:id/cancel

  // Vehicles
  VEHICLES: '/vehicles',

  // Notifications
  NOTIFICATIONS: '/notifications',
  NOTIFICATIONS_UNREAD: '/notifications/unread-count',
  NOTIFICATIONS_READ_ALL: '/notifications/read-all',
} as const;

