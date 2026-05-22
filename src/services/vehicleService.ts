/**
 * DemDem Mobile – Vehicle Service
 *
 * Consomme les endpoints véhicules du backend NestJS.
 * GET, POST, DELETE /vehicles
 */

import apiClient from './apiClient';
import { ENDPOINTS } from '../config/api';

export interface Vehicle {
  id: string;
  userId: string;
  brand: string;
  model: string;
  color: string;
  licensePlate: string;
  seats: number;
  year?: number;
  createdAt: string;
  updatedAt: string;
}

export type CreateVehicleDto = Omit<Vehicle, 'id' | 'userId' | 'createdAt' | 'updatedAt'>;

export const VehicleService = {
  /**
   * Lister les véhicules de l'utilisateur (GET /vehicles)
   */
  async getVehicles(): Promise<Vehicle[]> {
    try {
      const { data } = await apiClient.get<Vehicle[]>(ENDPOINTS.VEHICLES);
      return data;
    } catch {
      return [];
    }
  },

  /**
   * Ajouter un véhicule (POST /vehicles)
   */
  async addVehicle(vehicle: CreateVehicleDto): Promise<Vehicle> {
    const { data } = await apiClient.post<Vehicle>(ENDPOINTS.VEHICLES, vehicle);
    return data;
  },

  /**
   * Supprimer un véhicule (DELETE /vehicles/:id)
   */
  async deleteVehicle(vehicleId: string): Promise<void> {
    await apiClient.delete(`${ENDPOINTS.VEHICLES}/${vehicleId}`);
  },
};
