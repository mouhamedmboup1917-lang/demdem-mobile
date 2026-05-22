/**
 * DemDem Mobile – Trip Detail Screen
 * Consomme /data/details/:id du backend existant
 */
import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { Colors, Radius, Shadows } from '../../config/theme';
import { useTripStore } from '../../store/tripStore';
import { useAuthStore } from '../../store/authStore';
import type { RootStackParamList } from '../../models/types';
import { Alert } from 'react-native';

type Route = RouteProp<RootStackParamList, 'TripDetail'>;

export default function TripDetailScreen() {
  const nav = useNavigation<any>();
  const route = useRoute<Route>();
  const userId = useAuthStore((s) => s.userId);
  const { currentTrip: trip, isLoading, fetchTripDetail, bookTrip } = useTripStore();

  useEffect(() => { fetchTripDetail(route.params.tripId); }, [route.params.tripId]);

  if (isLoading || !trip) return <View style={s.center}><ActivityIndicator size="large" color={Colors.primary} /></View>;

  const driver = trip.driver;
  const initials = `${(driver?.first_name?.[0] || 'D').toUpperCase()}${(driver?.last_name?.[0] || '').toUpperCase()}`;

  const handleBook = async () => {
    if (!userId) {
      Alert.alert('Erreur', 'Vous devez être connecté pour réserver.');
      return;
    }

    Alert.alert(
      'Confirmer la réservation',
      `Voulez-vous réserver 1 place pour ${(trip.price || 0).toLocaleString('fr-FR')} CFA ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Confirmer',
          onPress: async () => {
            const success = await bookTrip(trip.id, userId, 1, 'cash');
            if (success) {
              nav.navigate('Payment' as any, { tripId: trip.id, seats: 1 });
            } else {
              Alert.alert('Erreur ❌', 'Impossible de réserver ce trajet.');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={s.root}>
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={s.backBtn}><Ionicons name="chevron-back" size={20} color="white" /></TouchableOpacity>
        <Text style={s.headerTitle}>Détails du trajet</Text>
        <View style={{ width: 44 }} />
      </LinearGradient>

      <ScrollView style={s.scroll} contentContainerStyle={s.inner} showsVerticalScrollIndicator={false}>
        {/* Driver Info */}
        <View style={s.driverCard}>
          <View style={s.driverRow}>
            <View style={s.avatar}><Text style={s.avatarTxt}>{initials}</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={s.driverName}>{driver?.first_name || 'Conducteur'} {driver?.last_name || ''}</Text>
              <View style={s.ratingRow}><Ionicons name="star" size={14} color="#fbbf24" /><Text style={s.ratingTxt}>4.9 · 43 trajets</Text></View>
            </View>
            <TouchableOpacity style={s.waBtn} onPress={() => Linking.openURL(`https://wa.me/${driver?.phone || '221770000000'}`)}>
              <Ionicons name="logo-whatsapp" size={22} color="#25D366" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Route */}
        <View style={s.routeCard}>
          <View style={s.routeRow}>
            <View style={s.routeCol}>
              <View style={[s.dot, { backgroundColor: Colors.secondary }]} />
              <View style={s.line} />
              <View style={[s.dot, { backgroundColor: Colors.primary }]} />
            </View>
            <View style={{ flex: 1, gap: 20 }}>
              <View><Text style={s.locLabel}>DÉPART</Text><Text style={s.locValue}>{trip.start_location}</Text></View>
              <View><Text style={s.locLabel}>ARRIVÉE</Text><Text style={s.locValue}>{trip.end_location}</Text></View>
            </View>
          </View>
        </View>

        {/* Details Grid */}
        <View style={s.detailsGrid}>
          <View style={s.detailCard}><Ionicons name="calendar" size={20} color={Colors.blue} /><Text style={s.detailLabel}>Date</Text><Text style={s.detailValue}>{new Date(trip.departure_time).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</Text></View>
          <View style={s.detailCard}><Ionicons name="time" size={20} color={Colors.purple} /><Text style={s.detailLabel}>Heure</Text><Text style={s.detailValue}>{new Date(trip.departure_time).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</Text></View>
          <View style={s.detailCard}><Ionicons name="people" size={20} color={Colors.secondary} /><Text style={s.detailLabel}>Places</Text><Text style={s.detailValue}>{trip.available_seats}/{trip.total_seats}</Text></View>
          <View style={s.detailCard}><Ionicons name="cash" size={20} color={Colors.primary} /><Text style={s.detailLabel}>Prix</Text><Text style={s.detailValue}>{(trip.price || 0).toLocaleString('fr-FR')} CFA</Text></View>
        </View>

        {/* Preferences */}
        {trip.preferences && trip.preferences.length > 0 && (
          <View style={s.prefCard}>
            <Text style={s.prefTitle}>Préférences</Text>
            <View style={s.prefRow}>{trip.preferences.map((p, i) => <View key={i} style={s.prefPill}><Text style={s.prefTxt}>{p}</Text></View>)}</View>
          </View>
        )}
      </ScrollView>

      {/* Bottom CTA */}
      <View style={s.bottomBar}>
        <View>
          <Text style={s.bottomPrice}>{(trip.price || 0).toLocaleString('fr-FR')} CFA</Text>
          <Text style={s.bottomSub}>par place</Text>
        </View>
        <TouchableOpacity activeOpacity={0.8} onPress={handleBook}>
          <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.bookBtn}>
            <Text style={s.bookTxt}>Réserver</Text><Ionicons name="arrow-forward" size={18} color="white" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 52, paddingHorizontal: 20, paddingBottom: 20, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  backBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '600' },
  scroll: { flex: 1 },
  inner: { padding: 20, gap: 16, paddingBottom: 120 },
  driverCard: { backgroundColor: Colors.card, borderRadius: Radius.xl, padding: 16, ...Shadows.sm, borderWidth: 1, borderColor: Colors.border },
  driverRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: { width: 52, height: 52, borderRadius: 18, backgroundColor: Colors.indigoBg, justifyContent: 'center', alignItems: 'center' },
  avatarTxt: { fontSize: 18, fontWeight: '600', color: Colors.indigo },
  driverName: { fontSize: 17, fontWeight: '600', color: Colors.text },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  ratingTxt: { fontSize: 13, color: Colors.mutedDark, fontWeight: '500' },
  waBtn: { width: 48, height: 48, borderRadius: 16, backgroundColor: '#ECFDF5', justifyContent: 'center', alignItems: 'center' },
  routeCard: { backgroundColor: Colors.card, borderRadius: Radius.xl, padding: 20, ...Shadows.sm, borderWidth: 1, borderColor: Colors.border },
  routeRow: { flexDirection: 'row', gap: 14 },
  routeCol: { alignItems: 'center', width: 16 },
  dot: { width: 14, height: 14, borderRadius: 7 },
  line: { flex: 1, width: 2, backgroundColor: Colors.borderLight },
  locLabel: { fontSize: 10, color: Colors.muted, fontWeight: '700', letterSpacing: 0.5 },
  locValue: { fontSize: 16, fontWeight: '600', color: Colors.text, marginTop: 2 },
  detailsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  detailCard: { width: '48%', backgroundColor: Colors.card, borderRadius: Radius.lg, padding: 16, alignItems: 'center', gap: 6, ...Shadows.sm, borderWidth: 1, borderColor: Colors.border },
  detailLabel: { fontSize: 12, color: Colors.mutedDark, fontWeight: '500' },
  detailValue: { fontSize: 16, fontWeight: '600', color: Colors.text },
  prefCard: { backgroundColor: Colors.card, borderRadius: Radius.xl, padding: 16, ...Shadows.sm, borderWidth: 1, borderColor: Colors.border },
  prefTitle: { fontSize: 15, fontWeight: '600', color: Colors.text, marginBottom: 10 },
  prefRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  prefPill: { backgroundColor: Colors.primaryBg, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  prefTxt: { fontSize: 13, fontWeight: '500', color: Colors.primaryDark },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: Colors.card, borderTopWidth: 1, borderTopColor: Colors.border, paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 32 },
  bottomPrice: { fontSize: 22, fontWeight: '700', color: Colors.text },
  bottomSub: { fontSize: 12, color: Colors.mutedDark, fontWeight: '500' },
  bookBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 28, paddingVertical: 16, borderRadius: Radius.lg },
  bookTxt: { color: 'white', fontSize: 16, fontWeight: '600' },
});
