/**
 * DemDem Mobile – TypeScript Models
 * 
 * Mappés exactement sur le schéma Supabase (supabase_migration.sql)
 * Tables: profiles, vehicles, trips, bookings, payment_logs
 */

// ══════════════════════════════════════
// User / Profile
// ══════════════════════════════════════
export interface UserProfile {
  id: string;
  phone: string;
  first_name: string | null;
  last_name: string | null;
  avatar_url: string | null;
  role: 'passenger' | 'driver';
  verification_status: boolean;
  car_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  user: {
    id: string;
    email?: string;
    phone?: string;
  };
}

// ══════════════════════════════════════
// Vehicle
// ══════════════════════════════════════
export interface Vehicle {
  id: string;
  driver_id: string;
  brand: string;
  model: string;
  color: string | null;
  license_plate: string;
  clim_available: boolean;
  created_at: string;
}

// ══════════════════════════════════════
// Trip
// ══════════════════════════════════════
export interface Trip {
  id: string;
  driver_id: string;
  start_location: string;
  start_lat: number | null;
  start_lng: number | null;
  end_location: string;
  end_lat: number | null;
  end_lng: number | null;
  departure_time: string;
  price: number;
  total_seats: number;
  available_seats: number;
  preferences: string[];
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  created_at: string;
  // Joined fields
  driver?: UserProfile;
}

// ══════════════════════════════════════
// Booking
// ══════════════════════════════════════
export interface Booking {
  id: string;
  trip_id: string;
  passenger_id: string;
  seats_booked: number;
  payment_status: 'pending' | 'paid' | 'refunded' | 'failed';
  payment_method: 'wave' | 'orange_money' | 'cash' | null;
  payment_intent_id: string | null;
  status: 'pending' | 'confirmed' | 'cancelled';
  created_at: string;
  // Joined fields
  trip?: Trip;
}

// ══════════════════════════════════════
// Payment Log
// ══════════════════════════════════════
export interface PaymentLog {
  id: string;
  booking_id: string | null;
  provider: 'WAVE' | 'ORANGE_MONEY';
  event_type: string;
  payload: Record<string, unknown>;
  created_at: string;
}

// ══════════════════════════════════════
// Notification
// ══════════════════════════════════════
export interface Notification {
  id: string;
  icon: string;
  color: string;
  bg: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  category: 'booking' | 'message' | 'rating' | 'payment' | 'reminder' | 'promo';
}

// ══════════════════════════════════════
// Navigation
// ══════════════════════════════════════
export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Register: undefined;
  Otp: { phone: string };
  ForgotInit: undefined;
  ResetPassword: { phone?: string };
  ResetSuccess: undefined;
  RoleSelection: undefined;
  MainTabs: undefined;
  TripDetail: { tripId: string };
  Search: undefined;
  Filters: undefined;
  Payment: { tripId: string; seats: number };
  PaymentSuccess: { bookingId: string };
  EscrowSuccess: { price?: number };
  CreateTrip: undefined;
  Notifications: undefined;
  Settings: undefined;
  Verification: undefined;
  Wallet: undefined;
  Vehicles: undefined;
  AddVehicle: undefined;
  Help: undefined;
  Support: undefined;
  EditProfile: undefined;
  ChatList: undefined;
  ChatDetail: { id: string };
  Eco: undefined;
};

export type TabParamList = {
  Home: undefined;
  History: undefined;
  CreateTripPlaceholder: undefined;
  Support: undefined;
  Profile: undefined;
};
