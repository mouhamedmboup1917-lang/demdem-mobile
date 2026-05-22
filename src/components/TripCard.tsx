/**
 * DemDem Mobile – Trip Card Component
 * Carte réutilisable pour afficher un trajet
 */
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, Shadows } from '../config/theme';
import type { Trip } from '../models/types';
import { formatCFA } from '../utils/helpers';

interface TripCardProps {
  trip: Trip;
  onPress: () => void;
}

export default function TripCard({ trip, onPress }: TripCardProps) {
  const driverInitial = (trip.driver?.first_name?.[0] || 'D').toUpperCase();

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      {/* Header: Driver + Price */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{driverInitial}</Text>
        </View>
        <View style={styles.driverInfo}>
          <Text style={styles.driverName}>
            {trip.driver?.first_name || 'Conducteur'} {trip.driver?.last_name?.[0] || ''}.
          </Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={12} color={Colors.amber} />
            <Text style={styles.ratingText}>4.9</Text>
          </View>
        </View>
        <Text style={styles.price}>{formatCFA(trip.price)}</Text>
      </View>

      {/* Route */}
      <View style={styles.route}>
        <View style={styles.routeIndicator}>
          <View style={[styles.dot, { backgroundColor: Colors.secondary }]} />
          <View style={styles.line} />
          <View style={[styles.dot, { backgroundColor: Colors.primary }]} />
        </View>
        <View style={styles.routeLocations}>
          <View>
            <Text style={styles.locationLabel}>Départ</Text>
            <Text style={styles.locationValue}>{trip.start_location}</Text>
          </View>
          <View>
            <Text style={styles.locationLabel}>Arrivée</Text>
            <Text style={styles.locationValue}>{trip.end_location}</Text>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerItem}>
          <Ionicons name="time-outline" size={14} color={Colors.mutedDark} />
          <Text style={styles.footerText}>
            {new Date(trip.departure_time).toLocaleDateString('fr-FR', {
              day: 'numeric',
              month: 'short',
            })}
          </Text>
        </View>
        <View style={styles.footerItem}>
          <Ionicons name="people-outline" size={14} color={Colors.mutedDark} />
          <Text style={styles.footerText}>{trip.available_seats} places</Text>
        </View>
        {trip.preferences?.length > 0 && (
          <View style={styles.prefBadge}>
            <Text style={styles.prefText}>{trip.preferences[0]}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.xl,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: Colors.indigoBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.indigo,
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 2,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.mutedDark,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
  },
  route: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
    paddingLeft: 4,
  },
  routeIndicator: {
    alignItems: 'center',
    width: 16,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  line: {
    flex: 1,
    width: 2,
    backgroundColor: Colors.borderLight,
  },
  routeLocations: {
    flex: 1,
    gap: 16,
  },
  locationLabel: {
    fontSize: 10,
    color: Colors.muted,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  locationValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    gap: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    alignItems: 'center',
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  footerText: {
    fontSize: 12,
    color: Colors.mutedDark,
    fontWeight: '500',
  },
  prefBadge: {
    backgroundColor: Colors.primaryBg,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginLeft: 'auto',
  },
  prefText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
});
