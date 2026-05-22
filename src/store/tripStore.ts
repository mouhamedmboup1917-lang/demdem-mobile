/**
 * DemDem Mobile – Trip Store (Zustand)
 * 
 * Gestion d'état pour les trajets et réservations.
 */

import { create } from 'zustand';
import { TripService } from '../services/tripService';
import type { Trip, Booking } from '../models/types';

interface TripState {
  trips: Trip[];
  currentTrip: Trip | null;
  bookings: Booking[];
  isLoading: boolean;
  error: string | null;

  fetchTrips: (params?: { from?: string; to?: string }) => Promise<void>;
  fetchTripDetail: (tripId: string) => Promise<void>;
  fetchBookings: (userId: string) => Promise<void>;
  bookTrip: (tripId: string, passengerId: string, seats: number, method: string) => Promise<boolean>;
  createTrip: (trip: Omit<Trip, 'id' | 'created_at' | 'status' | 'driver'>) => Promise<boolean>;
  clearError: () => void;
}

export const useTripStore = create<TripState>((set) => ({
  trips: [],
  currentTrip: null,
  bookings: [],
  isLoading: false,
  error: null,

  fetchTrips: async (params) => {
    set({ isLoading: true, error: null });
    try {
      const trips = await TripService.listTrips(params);
      set({ trips, isLoading: false });
    } catch {
      set({ isLoading: false, error: 'Impossible de charger les trajets.' });
    }
  },

  fetchTripDetail: async (tripId) => {
    set({ isLoading: true, error: null });
    try {
      const trip = await TripService.getTripDetail(tripId);
      set({ currentTrip: trip, isLoading: false });
    } catch {
      set({ isLoading: false, error: 'Impossible de charger le trajet.' });
    }
  },

  fetchBookings: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const bookings = await TripService.getUserBookings(userId);
      set({ bookings, isLoading: false });
    } catch {
      set({ isLoading: false, error: 'Impossible de charger l\'historique.' });
    }
  },

  bookTrip: async (tripId, passengerId, seats, method) => {
    set({ isLoading: true, error: null });
    try {
      await TripService.bookTrip({
        trip_id: tripId,
        passenger_id: passengerId,
        seats_booked: seats,
        payment_method: method,
      });
      set({ isLoading: false });
      return true;
    } catch {
      set({ isLoading: false, error: 'Erreur lors de la réservation.' });
      return false;
    }
  },

  createTrip: async (trip) => {
    set({ isLoading: true, error: null });
    try {
      await TripService.createTrip(trip);
      set({ isLoading: false });
      return true;
    } catch {
      set({ isLoading: false, error: 'Erreur lors de la création du trajet.' });
      return false;
    }
  },

  clearError: () => set({ error: null }),
}));
