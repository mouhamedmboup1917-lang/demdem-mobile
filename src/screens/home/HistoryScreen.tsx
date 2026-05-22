/**
 * DemDem Mobile – History Screen
 * Miroir de HistoryScreen.jsx web
 */
import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Radius, Shadows } from '../../config/theme';
import { useAuthStore } from '../../store/authStore';
import { useTripStore } from '../../store/tripStore';
import type { RootStackParamList, Booking } from '../../models/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const STATUS_MAP: Record<string, { label: string; color: string; bg: string }> = {
  confirmed: { label: 'Confirmé', color: '#059669', bg: '#ECFDF5' },
  pending: { label: 'En attente', color: '#F59E0B', bg: '#FFFBEB' },
  cancelled: { label: 'Annulé', color: '#EF4444', bg: '#FEF2F2' },
};

export default function HistoryScreen() {
  const nav = useNavigation<Nav>();
  const { userId } = useAuthStore();
  const { bookings, isLoading, fetchBookings } = useTripStore();

  useEffect(() => { if (userId) fetchBookings(userId); }, [userId]);

  const renderBooking = ({ item }: { item: Booking }) => {
    const st = STATUS_MAP[item.status] || STATUS_MAP.pending;
    return (
      <TouchableOpacity style={s.card} activeOpacity={0.7} onPress={() => { if (item.trip_id) nav.navigate('TripDetail', { tripId: item.trip_id }); }}>
        <View style={s.cardTop}>
          <View style={[s.statusBadge, { backgroundColor: st.bg }]}><Text style={[s.statusTxt, { color: st.color }]}>{st.label}</Text></View>
          <Text style={s.date}>{new Date(item.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}</Text>
        </View>
        <View style={s.routeRow}>
          <View style={s.routeCol}>
            <View style={[s.dot, { backgroundColor: Colors.secondary }]} />
            <View style={s.line} />
            <View style={[s.dot, { backgroundColor: Colors.primary }]} />
          </View>
          <View style={{ flex: 1, gap: 16 }}>
            <Text style={s.loc}>{item.trip?.start_location || '—'}</Text>
            <Text style={s.loc}>{item.trip?.end_location || '—'}</Text>
          </View>
        </View>
        <View style={s.cardBottom}>
          <View style={s.infoItem}><Ionicons name="people" size={14} color={Colors.mutedDark} /><Text style={s.infoTxt}>{item.seats_booked} place(s)</Text></View>
          <Text style={s.price}>{item.trip?.price?.toLocaleString('fr-FR') || '—'} CFA</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={s.root}>
      <View style={s.header}><Text style={s.title}>Mes Trajets</Text></View>
      {isLoading ? (
        <View style={s.center}><ActivityIndicator size="large" color={Colors.primary} /></View>
      ) : (
        <FlatList data={bookings} keyExtractor={(i) => i.id} renderItem={renderBooking} contentContainerStyle={s.list} showsVerticalScrollIndicator={false} ListEmptyComponent={<View style={s.center}><Ionicons name="car-outline" size={48} color={Colors.muted} /><Text style={s.emptyTitle}>Aucun trajet</Text><Text style={s.emptyTxt}>Vos trajets apparaîtront ici</Text></View>} />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 16, backgroundColor: Colors.card, borderBottomWidth: 1, borderBottomColor: Colors.border },
  title: { fontSize: 24, fontWeight: '600', color: Colors.text },
  list: { padding: 16, paddingBottom: 40, gap: 12 },
  card: { backgroundColor: Colors.card, borderRadius: Radius.xl, padding: 16, ...Shadows.sm, borderWidth: 1, borderColor: Colors.border },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusTxt: { fontSize: 12, fontWeight: '600' },
  date: { fontSize: 12, color: Colors.mutedDark, fontWeight: '500' },
  routeRow: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  routeCol: { alignItems: 'center', width: 12, paddingTop: 2 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  line: { flex: 1, width: 2, backgroundColor: Colors.borderLight },
  loc: { fontSize: 15, fontWeight: '600', color: Colors.text },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTopWidth: 1, borderTopColor: Colors.borderLight },
  infoItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  infoTxt: { fontSize: 13, color: Colors.mutedDark, fontWeight: '500' },
  price: { fontSize: 16, fontWeight: '700', color: Colors.primary },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 80, gap: 8 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: Colors.text },
  emptyTxt: { fontSize: 14, color: Colors.mutedDark },
});
