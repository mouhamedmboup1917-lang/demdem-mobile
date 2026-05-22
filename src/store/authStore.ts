/**
 * DemDem Mobile – Auth Store (Zustand)
 * 
 * Gestion d'état centralisée pour l'authentification.
 * Miroir du AuthContext.jsx du web app.
 */

import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { AuthService } from '../services/authService';
import { UserService } from '../services/userService';
import type { UserProfile } from '../models/types';

interface AuthState {
  // State
  isLoggedIn: boolean;
  isLoading: boolean;
  userId: string | null;
  userProfile: UserProfile | null;
  userRole: 'passenger' | 'driver';
  isDriverVerified: boolean;
  error: string | null;

  // Actions
  login: (phone: string, password: string) => Promise<boolean>;
  register: (phone: string, password: string, fullName: string) => Promise<boolean>;
  logout: () => Promise<void>;
  loadSession: () => Promise<void>;
  fetchProfile: () => Promise<void>;
  updateRole: (role: 'passenger' | 'driver') => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  // Initial state
  isLoggedIn: false,
  isLoading: true,
  userId: null,
  userProfile: null,
  userRole: 'passenger',
  isDriverVerified: false,
  error: null,

  // ──────────────────────────────
  // Login
  // ──────────────────────────────
  login: async (phone, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await AuthService.login(phone, password);
      const userId = response.user.id;
      
      set({ isLoggedIn: true, userId, isLoading: false });
      
      // Fetch profile in background
      get().fetchProfile();
      
      return true;
    } catch (error: any) {
      const message = error?.response?.data?.error_description 
        || error?.response?.data?.msg 
        || 'Erreur de connexion. Vérifiez vos identifiants.';
      set({ isLoading: false, error: message });
      return false;
    }
  },

  // ──────────────────────────────
  // Register
  // ──────────────────────────────
  register: async (phone, password, fullName) => {
    set({ isLoading: true, error: null });
    try {
      const response = await AuthService.register(phone, password, fullName);
      const userId = response.user.id;
      
      set({ isLoggedIn: true, userId, isLoading: false });
      
      return true;
    } catch (error: any) {
      const message = error?.response?.data?.error_description 
        || error?.response?.data?.msg 
        || 'Erreur lors de l\'inscription.';
      set({ isLoading: false, error: message });
      return false;
    }
  },

  // ──────────────────────────────
  // Logout
  // ──────────────────────────────
  logout: async () => {
    await AuthService.logout();
    set({
      isLoggedIn: false,
      userId: null,
      userProfile: null,
      userRole: 'passenger',
      isDriverVerified: false,
      error: null,
    });
  },

  // ──────────────────────────────
  // Load existing session
  // ──────────────────────────────
  loadSession: async () => {
    set({ isLoading: true });
    try {
      const isAuth = await AuthService.isAuthenticated();
      const userId = await SecureStore.getItemAsync('demdem_user_id');
      if (isAuth && userId) {
        // Essayer de récupérer le role stocké
        const role = await SecureStore.getItemAsync('demdem_role');
        set({ 
          isLoggedIn: true, 
          userId,
          userRole: (role as 'passenger' | 'driver') || 'passenger',
          isLoading: false,
        });
        // Fetch profile in background
        get().fetchProfile();
      } else {
        set({ isLoggedIn: false, isLoading: false });
      }
    } catch {
      set({ isLoggedIn: false, isLoading: false });
    }
  },

  // ──────────────────────────────
  // Fetch Profile
  // ──────────────────────────────
  fetchProfile: async () => {
    const { userId } = get();
    if (!userId) return;
    
    try {
      const profile = await UserService.getProfile(userId);
      set({
        userProfile: profile,
        userRole: profile.role || 'passenger',
        isDriverVerified: profile.verification_status || false,
      });
      // Persist role
      await SecureStore.setItemAsync('demdem_role', profile.role || 'passenger');
    } catch {
      // Profile fetch failed silently
    }
  },

  // ──────────────────────────────
  // Update Role
  // ──────────────────────────────
  updateRole: async (role) => {
    const { userId } = get();
    set({ userRole: role });
    await SecureStore.setItemAsync('demdem_role', role);
    
    if (userId) {
      try {
        await UserService.updateProfile(userId, { role });
      } catch {
        // Revert on failure
      }
    }
  },

  // ──────────────────────────────
  // Update Profile
  // ──────────────────────────────
  updateProfile: async (updates) => {
    const { userId } = get();
    if (!userId) return;
    
    set({ isLoading: true, error: null });
    try {
      const updated = await UserService.updateProfile(userId, updates);
      set({ userProfile: updated, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: 'Erreur lors de la mise à jour du profil.' });
    }
  },

  // ──────────────────────────────
  // Clear Error
  // ──────────────────────────────
  clearError: () => set({ error: null }),
}));
