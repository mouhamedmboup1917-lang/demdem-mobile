/**
 * DemDem Mobile – Search Screen (Redesigned)
 */
import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, ActivityIndicator, ScrollView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Radius, Shadows } from '../../config/theme';
import { useTripStore } from '../../store/tripStore';
import type { RootStackParamList, Trip } from '../../models/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function SearchScreen() {
  const nav = useNavigation<Nav>();
  const { trips, isLoading, fetchTrips } = useTripStore();

  useEffect(() => {
    fetchTrips();
  }, []);

  const renderTrip = ({ item }: { item: Trip }) => {
    const driverInitials = (item.driver?.first_name?.[0] || 'D') + (item.driver?.last_name?.[0] || '');
    const priceFormatted = (item.price || 0).toLocaleString('fr-FR');
    const depTime = new Date(item.departure_time).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    const arrTime = new Date(new Date(item.departure_time).getTime() + 1.25 * 3600000).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); // Mock arrival time
    const depDate = new Date(item.departure_time).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });

    return (
      <View style={s.card}>
        {/* Header: Avatar, Name, Price */}
        <View style={s.cardHeader}>
          <View style={s.avatarContainer}>
            <View style={s.avatar}>
              <Text style={s.avatarTxt}>{driverInitials.toUpperCase()}</Text>
            </View>
            <View style={s.avatarBadge}>
              <Ionicons name="checkmark" size={10} color="white" />
            </View>
          </View>
          
          <View style={s.driverInfo}>
            <Text style={s.driverName}>{item.driver?.first_name || 'Conducteur'} {item.driver?.last_name || ''}</Text>
            <View style={s.ratingRow}>
              <Ionicons name="star" size={13} color={Colors.amber} />
              <Text style={s.ratingTxt}>4.7 <Text style={{ color: Colors.mutedDark }}>· 8 avis</Text></Text>
            </View>
          </View>

          <View style={s.priceContainer}>
            <Text style={s.priceVal}>{priceFormatted}</Text>
            <View style={s.priceSub}>
              <Text style={s.cfaTxt}>CFA</Text>
              <Text style={s.perSeatTxt}>/ place</Text>
            </View>
          </View>
        </View>

        {/* Route Details */}
        <View style={s.routeBox}>
          <View style={s.routeRow}>
            <View style={s.routeDot} />
            <Text style={s.cityTxt}>{item.start_location}</Text>
            <View style={{ flex: 1 }} />
            <Text style={s.timeTxt}>{depTime}</Text>
          </View>
          <View style={s.routeLine} />
          <View style={s.routeRow}>
            <View style={s.routeDot} />
            <Text style={s.cityTxt}>{item.end_location}</Text>
            <View style={{ flex: 1 }} />
            <Text style={s.timeTxt}>{arrTime}</Text>
          </View>
        </View>

        {/* Tags */}
        <View style={s.tagsRow}>
          <View style={s.tag}>
            <Ionicons name="car" size={14} color={Colors.mutedDark} />
            <Text style={s.tagTxt}>Peugeot 208</Text>
          </View>
          <View style={s.tag}>
            <Ionicons name="calendar" size={14} color={Colors.mutedDark} />
            <Text style={s.tagTxt}>{depDate}</Text>
          </View>
          <View style={s.seatsBadge}>
            <Ionicons name="people" size={14} color="#059669" />
            <Text style={s.seatsTxt}>{item.available_seats} places</Text>
          </View>
        </View>

        {/* Action Button */}
        <TouchableOpacity style={s.bookBtn} activeOpacity={0.8} onPress={() => nav.navigate('TripDetail', { tripId: item.id })}>
          <Text style={s.bookBtnTxt}>Réserver l'itinéraire</Text>
          <Ionicons name="arrow-forward" size={18} color="white" />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={s.root}>
      {/* ═══ Gradient Header ═══ */}
      <LinearGradient colors={['#eab308', '#d97706', '#92400e']} locations={[0, 0.4, 1]} style={s.headerGradient}>
        <View style={s.headerTopRow}>
          <TouchableOpacity style={s.iconBtn} onPress={() => nav.goBack()}>
            <Ionicons name="chevron-back" size={20} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={s.summaryCapsule} activeOpacity={0.8}>
            <Ionicons name="location" size={18} color="white" />
            <View style={s.summaryTextWrap}>
              <Text style={s.summaryRoute}>Abidjan → Yamoussoukro</Text>
              <Text style={s.summaryDetails}>12 Oct. • 1 passager</Text>
            </View>
            <Ionicons name="pencil" size={14} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={s.iconBtn}>
            <Ionicons name="options" size={20} color="white" />
            <View style={s.filterDot} />
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.pillsScroll}>
          <TouchableOpacity style={[s.pill, s.pillActive]}>
            <Text style={s.pillActiveTxt}>Prix ↑</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.pill}>
            <Text style={s.pillTxt}>Départ ↑</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.pill}>
            <Text style={s.pillTxt}>Confort ★</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.pill}>
            <Text style={s.pillTxt}>Note ↓</Text>
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>

      {/* ═══ Content ═══ */}
      <View style={s.listHeader}>
        <Text style={s.resultsCount}><Text style={{ fontWeight: '800', color: Colors.dark }}>5</Text> trajets trouvés</Text>
        <View style={s.viewToggle}>
          <TouchableOpacity style={[s.toggleBtn, s.toggleActive]}>
            <Ionicons name="list" size={18} color={Colors.primaryDark} />
          </TouchableOpacity>
          <TouchableOpacity style={s.toggleBtn}>
            <Ionicons name="grid" size={18} color={Colors.mutedDark} />
          </TouchableOpacity>
        </View>
      </View>

      {isLoading ? (
        <View style={s.center}><ActivityIndicator size="large" color={Colors.primary} /></View>
      ) : (
        <FlatList
          data={trips}
          keyExtractor={(i) => i.id}
          renderItem={renderTrip}
          contentContainerStyle={s.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={s.center}>
              <Ionicons name="car-outline" size={48} color={Colors.muted} />
              <Text style={s.emptyTxt}>Aucun trajet trouvé</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fdfbf7' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 60, gap: 12 },
  emptyTxt: { fontSize: 16, color: Colors.mutedDark, fontWeight: '500' },

  // Gradient Header
  headerGradient: {
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    ...Shadows.md,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 20,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ef4444',
  },
  summaryCapsule: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 22,
    paddingHorizontal: 14,
    height: 48,
  },
  summaryTextWrap: {
    flex: 1,
    marginLeft: 10,
  },
  summaryRoute: {
    color: 'white',
    fontSize: 14,
    fontWeight: '700',
  },
  summaryDetails: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 12,
    fontWeight: '500',
  },
  pillsScroll: {
    paddingHorizontal: 16,
    gap: 10,
  },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    backgroundColor: 'transparent',
  },
  pillTxt: {
    color: 'white',
    fontSize: 13,
    fontWeight: '600',
  },
  pillActive: {
    backgroundColor: 'white',
    borderColor: 'white',
  },
  pillActiveTxt: {
    color: '#d97706',
    fontSize: 13,
    fontWeight: '700',
  },

  // Content
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  resultsCount: {
    fontSize: 15,
    color: '#475569',
    fontWeight: '500',
  },
  viewToggle: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    borderRadius: Radius.md,
    padding: 2,
  },
  toggleBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.sm,
  },
  toggleActive: {
    backgroundColor: 'white',
    ...Shadows.sm,
  },

  // List
  list: { padding: 16, paddingBottom: 40, gap: 16 },

  // Trip Card
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.xl,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    ...Shadows.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarTxt: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  avatarBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#22c55e',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  driverInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  driverName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingTxt: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.text,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  priceVal: {
    fontSize: 22,
    fontWeight: '800',
    color: '#d97706',
    lineHeight: 26,
  },
  priceSub: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
  },
  cfaTxt: {
    fontSize: 11,
    fontWeight: '700',
    color: '#d97706',
  },
  perSeatTxt: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.mutedDark,
  },
  
  // Route Box
  routeBox: {
    marginBottom: 16,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#d97706',
    backgroundColor: 'white',
    marginRight: 12,
  },
  cityTxt: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.text,
  },
  timeTxt: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
  },
  routeLine: {
    width: 2,
    height: 18,
    backgroundColor: '#e2e8f0',
    marginLeft: 4,
    marginVertical: 2,
  },

  // Tags
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 16,
    marginBottom: 16,
    gap: 16,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tagTxt: {
    fontSize: 13,
    color: '#64748b',
    fontWeight: '600',
  },
  seatsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#dcfce7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.sm,
    marginLeft: 'auto',
  },
  seatsTxt: {
    fontSize: 12,
    fontWeight: '700',
    color: '#059669',
  },

  // Book Button
  bookBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#d97706',
    paddingVertical: 14,
    borderRadius: Radius.lg,
  },
  bookBtnTxt: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
});

