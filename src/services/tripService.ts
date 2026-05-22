/**
 * DemDem Mobile – Trip Service
 *
 * Consomme les endpoints trajets/bookings du backend NestJS.
 */

import apiClient from './apiClient';
import { ENDPOINTS } from '../config/api';
import type { Trip, Booking } from '../models/types';

export const TripService = {
  /**
   * Lister tous les trajets disponibles
   */
  async listTrips(params?: { from?: string; to?: string }): Promise<Trip[]> {
    const queryParams: Record<string, string> = {};
    if (params?.from) queryParams.fromLocation = params.from;
    if (params?.to) queryParams.toLocation = params.to;

    const { data } = await apiClient.get<Trip[]>(ENDPOINTS.TRIPS, { params: queryParams });
    return data;
  },

  /**
   * Détail d'un trajet
   */
  async getTripDetail(tripId: string): Promise<Trip> {
    const { data } = await apiClient.get<Trip>(`${ENDPOINTS.TRIP_DETAIL}/${tripId}`);
    return data;
  },

  /**
   * Créer un trajet (conducteur)
   */
  async createTrip(trip: Omit<Trip, 'id' | 'created_at' | 'status' | 'driver'>): Promise<Trip> {
    const { data } = await apiClient.post<Trip>(ENDPOINTS.TRIPS, trip);
    return data;
  },

  /**
   * Réserver un trajet (passager)
   */
  async bookTrip(booking: {
    trip_id: string;
    passenger_id: string;
    seats_booked: number;
    payment_method: string;
  }): Promise<Booking> {
    const { data } = await apiClient.post<Booking>(
      `${ENDPOINTS.BOOK_TRIP}/${booking.trip_id}/book`,
      { seatsBooked: booking.seats_booked },
    );
    return data;
  },

  /**
   * Historique des réservations d'un passager (GET /trips/my-bookings)
   */
  async getUserBookings(_userId: string): Promise<Booking[]> {
    try {
      const { data } = await apiClient.get<Booking[]>(ENDPOINTS.MY_BOOKINGS);
      return data;
    } catch {
      return [];
    }
  },

  /**
   * Trajets créés par un conducteur (GET /trips/my-trips)
   */
  async getDriverTrips(_driverId: string): Promise<Trip[]> {
    try {
      const { data } = await apiClient.get<Trip[]>(ENDPOINTS.MY_TRIPS);
      return data;
    } catch {
      return [];
    }
  },

  /**
   * Valider le PIN d'arrivée (conducteur)
   */
  async validatePin(bookingId: string, pinCode: string): Promise<any> {
    const { data } = await apiClient.post(
      `${ENDPOINTS.VALIDATE_PIN}/${bookingId}/validate-pin`,
      { pinCode },
    );
    return data;
  },

  /**
   * Annuler une réservation
   */
  async cancelBooking(bookingId: string): Promise<any> {
    const { data } = await apiClient.post(
      `${ENDPOINTS.CANCEL_BOOKING}/${bookingId}/cancel`,
    );
    return data;
  },

  /**
   * Annuler un trajet (conducteur)
   */
  async cancelTrip(tripId: string): Promise<any> {
    const { data } = await apiClient.post(`${ENDPOINTS.TRIPS}/${tripId}/cancel`);
    return data;
  },
};
