import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView,
  RefreshControl, TextInput, Animated, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Radius, Shadows } from '../../config/theme';
import { useAuthStore } from '../../store/authStore';
import { useTripStore } from '../../store/tripStore';
import type { RootStackParamList } from '../../models/types';

// ─── Helpers ─────────────────────────────────────────────────────────────────
function formatDateInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean);
  return parts.join('/');
}

type Nav = NativeStackNavigationProp<RootStackParamList>;

const ROUTES = [
  { from: 'Dakar', to: 'Thiès', dur: '1h', price: '2 000', emoji: '🏛️' },
  { from: 'Dakar', to: 'Saint-Louis', dur: '3h', price: '4 500', emoji: '🌊' },
  { from: 'Dakar', to: 'Ziguinchor', dur: '7h', price: '9 000', emoji: '🌿' },
  { from: 'Thiès', to: 'Dakar', dur: '1h', price: '1 800', emoji: '🌆' },
];

export default function HomeScreen() {
  const nav = useNavigation<Nav>();
  const { userProfile } = useAuthStore();
  const { fetchTrips } = useTripStore();
  const [refreshing, setRefreshing] = useState(false);

  // Search form state
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [passengers, setPassengers] = useState(1);

  // Animation for expanded section
  const expandAnim = useRef(new Animated.Value(0)).current;
  const isExpanded = to.trim().length > 0;

  useEffect(() => {
    Animated.spring(expandAnim, {
      toValue: isExpanded ? 1 : 0,
      tension: 60,
      friction: 10,
      useNativeDriver: false,
    }).start();
  }, [isExpanded]);

  const expandedHeight = expandAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 100],
  });

  const expandedOpacity = expandAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0, 1],
  });

  const hour = new Date().getHours();
  const greeting = hour < 6 ? 'Bonne nuit' : hour < 12 ? 'Bonjour' : hour < 18 ? 'Bon après-midi' : 'Bonsoir';
  const greetEmoji = hour < 6 ? '🌙' : hour < 12 ? '☀️' : hour < 18 ? '🌤️' : '🌙';
  const today = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  const userName = userProfile?.first_name || 'Voyageur';

  useEffect(() => { fetchTrips(); }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTrips();
    setRefreshing(false);
  };

  const handleSwap = () => {
    const tmp = from;
    setFrom(to);
    setTo(tmp);
  };

  const handleSearch = () => {
    nav.navigate('Search');
  };

  return (
    <View style={s.root}>
      {/* ═══ Header ═══ */}
      <View style={s.headerWrap}>
        <Text style={s.date}>{today}</Text>
        <View style={s.headerRow}>
          <Text style={s.greeting}>{greeting}, {userName} <Text style={{ fontSize: 24 }}>{greetEmoji}</Text></Text>
          <View style={s.headerBtns}>
            <TouchableOpacity style={s.headerBtn} onPress={() => nav.navigate('Notifications')}>
              <Ionicons name="notifications" size={20} color={Colors.dark} />
              <View style={s.dot} />
            </TouchableOpacity>
            <TouchableOpacity style={s.headerBtn} onPress={() => nav.navigate('Support')}>
              <Ionicons name="help-circle" size={22} color={Colors.dark} />
            </TouchableOpacity>
          </View>
        </View>
        <Text style={s.subGreeting}>Où allez-vous aujourd'hui ?</Text>
      </View>

      <ScrollView 
        style={s.scroll} 
        contentContainerStyle={s.scrollInner} 
        showsVerticalScrollIndicator={false} 
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />}
      >
        {/* ═══ Search Card ═══ */}
        <View style={s.searchCard}>

          {/* ── Départ ── */}
          <View style={s.searchRow}>
            <View style={s.pinWrap}>
              <Text style={s.pinEmoji}>📍</Text>
            </View>
            <TextInput
              style={s.searchInput}
              value={from}
              onChangeText={setFrom}
              placeholder="D'où partons-nous ?"
              placeholderTextColor="#94a3b8"
              returnKeyType="next"
            />
          </View>

          {/* ── Séparateur + Swap ── */}
          <View style={s.separatorRow}>
            <View style={s.separatorLeft}>
              {[0, 1, 2, 3, 4].map((i) => (
                <View key={i} style={s.dashDot} />
              ))}
            </View>
            <TouchableOpacity style={s.swapBtn} onPress={handleSwap} activeOpacity={0.8}>
              <Ionicons name="swap-vertical" size={16} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* ── Destination ── */}
          <View style={s.searchRow}>
            <View style={s.pinWrap}>
              <Text style={s.pinEmoji}>📍</Text>
            </View>
            <TextInput
              style={s.searchInput}
              value={to}
              onChangeText={setTo}
              placeholder="Destination finale"
              placeholderTextColor="#94a3b8"
              returnKeyType="done"
            />
          </View>

          {/* ── Expanded: Date + Passagers ── */}
          <Animated.View style={[s.expandedWrap, { height: expandedHeight, opacity: expandedOpacity }]}>
            <View style={s.expandedInner}>
              {/* Thin separator */}
              <View style={s.expandSeparator} />

              <View style={s.expandRow}>
                {/* Date picker */}
                <View style={s.expandField}>
                  <Ionicons name="calendar-outline" size={17} color={Colors.primary} style={{ marginRight: 8 }} />
                  <TextInput
                    style={s.expandInput}
                    value={date}
                    onChangeText={(v) => setDate(formatDateInput(v))}
                    placeholder="jj/mm/aaaa"
                    placeholderTextColor="#94a3b8"
                    keyboardType="numeric"
                    maxLength={10}
                  />
                  <Ionicons name="chevron-down" size={14} color={Colors.mutedDark} />
                </View>

                {/* Passenger counter */}
                <View style={s.passengerField}>
                  <Ionicons name="people-outline" size={17} color={Colors.primary} />
                  <TouchableOpacity
                    style={s.counterBtn}
                    onPress={() => setPassengers((p) => Math.max(1, p - 1))}
                  >
                    <Text style={s.counterBtnTxt}>−</Text>
                  </TouchableOpacity>
                  <Text style={s.counterVal}>{passengers}</Text>
                  <TouchableOpacity
                    style={s.counterBtn}
                    onPress={() => setPassengers((p) => Math.min(8, p + 1))}
                  >
                    <Text style={s.counterBtnTxt}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* ── Bouton Rechercher ── */}
          <TouchableOpacity style={s.searchAction} activeOpacity={0.85} onPress={handleSearch}>
            <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.searchBtn} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
              <Ionicons name="search" size={20} color="white" />
              <Text style={s.searchBtnTxt}>Rechercher un trajet</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* ═══ Eco Widget ═══ */}
        <TouchableOpacity style={s.ecoContainer} activeOpacity={0.9} onPress={() => nav.navigate('Eco' as any)}>
          {/* Main Dark Green Card */}
          <LinearGradient colors={['#134e4a', '#064e3b']} style={s.ecoHero}>
            <View style={s.ecoHeroTop}>
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <View style={s.ecoIconBox}>
                  <Text style={{ fontSize: 20 }}>🌱</Text>
                </View>
                <View style={{ marginLeft: 12 }}>
                  <Text style={s.ecoHeroTitle}>Voyagez vert</Text>
                  <Text style={s.ecoHeroSub}>Chaque trajet partagé compte</Text>
                </View>
              </View>
              {/* Circular Progress */}
              <View style={s.progressCircle}>
                <Text style={s.progressTxt}>48%</Text>
              </View>
            </View>

            <Text style={s.ecoGoalTitle}>OBJECTIF : 5 TONNES CO₂</Text>
            <View style={s.progressBar}>
              <View style={[s.progressFill, { width: '48%' }]} />
            </View>
            <Text style={s.ecoGoalSub}>2,4 t économisées par la communauté</Text>
          </LinearGradient>

          {/* 4 Stats Grid */}
          <View style={s.statsGrid}>
            <View style={s.statBox}>
              <View style={[s.statIcoWrap, { backgroundColor: '#f1f5f9' }]}><Text style={s.statEmoji}>☁️</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={[s.statVal, { color: '#0f766e' }]}>2,4 t</Text>
                <Text style={s.statLabel}>CO₂ économisé</Text>
              </View>
            </View>
            <View style={s.statBox}>
              <View style={[s.statIcoWrap, { backgroundColor: '#f1f5f9' }]}><Text style={s.statEmoji}>🌳</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={[s.statVal, { color: '#c2410c' }]}>38</Text>
                <Text style={s.statLabel}>Arbres équivalents</Text>
              </View>
            </View>
            <View style={s.statBox}>
              <View style={[s.statIcoWrap, { backgroundColor: '#f1f5f9' }]}><Text style={s.statEmoji}>🛣️</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={[s.statVal, { color: '#047857' }]}>12 850</Text>
                <Text style={s.statLabel}>Km partagés</Text>
              </View>
            </View>
            <View style={s.statBox}>
              <View style={[s.statIcoWrap, { backgroundColor: '#f1f5f9' }]}><Text style={s.statEmoji}>👥</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={[s.statVal, { color: '#4338ca' }]}>1 240</Text>
                <Text style={s.statLabel}>Passagers</Text>
              </View>
            </View>
          </View>

          {/* Eco Tip Banner */}
          <View style={s.ecoBanner}>
            <View style={s.bannerIcon}><Ionicons name="bulb" size={20} color="white" /></View>
            <View style={{ flex: 1 }}>
              <Text style={s.bannerTitle}>Le saviez-vous ?</Text>
              <Text style={s.bannerTxt}>Un trajet partagé émet en moyenne 75% moins de CO₂ par passager.</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* ═══ Popular Destinations ═══ */}
        <View style={s.sectionHeader}>
          <Text style={s.sectionTitle}>Destinations populaires</Text>
          <TouchableOpacity onPress={() => nav.navigate('Search')}>
            <Text style={s.seeAll}>Voir tout ❯</Text>
          </TouchableOpacity>
        </View>

        <View style={s.routeGrid}>
          {ROUTES.map((r) => (
            <TouchableOpacity key={r.from + r.to} style={s.routeCard} activeOpacity={0.7} onPress={() => nav.navigate('Search')}>
              <Text style={{ fontSize: 24, marginBottom: 8 }}>{r.emoji}</Text>
              <Text style={s.routeFrom}>{r.from}</Text>
              <View style={s.routeArrow}>
                <Ionicons name="arrow-forward" size={10} color={Colors.muted} />
                <Text style={s.routeTo}>{r.to}</Text>
              </View>
              <View style={s.routeBottom}>
                <View style={s.routeDurRow}>
                  <Ionicons name="time-outline" size={12} color={Colors.mutedDark} />
                  <Text style={s.routeDur}>{r.dur}</Text>
                </View>
                <Text style={s.routePrice}>{r.price} <Text style={s.routeCFA}>CFA</Text></Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={s.moreBtn} onPress={() => nav.navigate('Search')} activeOpacity={0.7}>
          <Ionicons name="refresh" size={18} color={Colors.mutedDark} />
          <Text style={s.moreTxt}>Voir plus de trajets</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  headerWrap: { backgroundColor: Colors.background, paddingTop: 56, paddingHorizontal: 20, paddingBottom: 10 },
  date: { color: Colors.textSecondary, fontSize: 13, fontWeight: '700', textTransform: 'capitalize', marginBottom: 6 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greeting: { fontSize: 26, fontWeight: '700', color: '#1e3a5f', letterSpacing: -0.5, flex: 1 },
  headerBtns: { flexDirection: 'row', gap: 10 },
  headerBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#f1f5f9', justifyContent: 'center', alignItems: 'center' },
  dot: { position: 'absolute', top: 10, right: 12, width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.red },
  subGreeting: { color: '#475569', fontSize: 15, fontWeight: '500', marginTop: 8, marginBottom: 10 },
  scroll: { flex: 1 },
  scrollInner: { padding: 20, paddingBottom: 120 },

  // Search Card
  searchCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.xl,
    padding: 16,
    ...Shadows.md,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(217, 119, 6, 0.1)',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    paddingHorizontal: 4,
  },
  pinWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#FFF7ED',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  pinEmoji: { fontSize: 16 },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
    fontWeight: '500',
    height: '100%',
  },
  separatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 24,
    paddingHorizontal: 4,
  },
  separatorLeft: {
    width: 36,
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '100%',
    marginRight: 12,
    paddingVertical: 2,
  },
  dashDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#cbd5e1',
  },
  swapBtn: {
    position: 'absolute',
    right: 4,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.sm,
    zIndex: 2,
  },

  // Expanded Section
  expandedWrap: {
    overflow: 'hidden',
  },
  expandedInner: {
    paddingTop: 8,
  },
  expandSeparator: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginBottom: 16,
    marginHorizontal: 4,
  },
  expandRow: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 4,
  },
  expandField: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: Radius.md,
    height: 48,
    paddingHorizontal: 12,
  },
  expandInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text,
  },
  passengerField: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: Radius.md,
    height: 48,
    paddingHorizontal: 10,
    gap: 8,
  },
  counterBtn: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterBtnTxt: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  counterVal: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    minWidth: 14,
    textAlign: 'center',
  },

  searchAction: { marginTop: 16 },
  searchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 56,
    borderRadius: Radius.lg,
  },
  searchBtnTxt: { color: 'white', fontSize: 16, fontWeight: '700' },

  // Eco Container
  ecoContainer: { marginBottom: 30 },
  ecoHero: { borderRadius: 24, padding: 20, ...Shadows.md, marginBottom: 12 },
  ecoHeroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  ecoIconBox: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center' },
  ecoHeroTitle: { color: 'white', fontSize: 18, fontWeight: '700' },
  ecoHeroSub: { color: '#a7f3d0', fontSize: 12, fontWeight: '500', marginTop: 2 },
  progressCircle: { width: 56, height: 56, borderRadius: 28, borderWidth: 4, borderColor: '#d97706', borderLeftColor: 'rgba(255,255,255,0.2)', borderTopColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  progressTxt: { color: 'white', fontSize: 15, fontWeight: '700' },
  ecoGoalTitle: { color: '#fef08a', fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },
  progressBar: { height: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 3, marginTop: 8, marginBottom: 6 },
  progressFill: { height: '100%', backgroundColor: '#d97706', borderRadius: 3 },
  ecoGoalSub: { color: '#a7f3d0', fontSize: 11, fontWeight: '500' },

  // Stats Grid
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 12 },
  statBox: { width: '48%', flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.card, padding: 12, borderRadius: Radius.lg, borderWidth: 1, borderColor: '#e2e8f0', ...Shadows.sm },
  statIcoWrap: { width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  statEmoji: { fontSize: 18 },
  statVal: { fontSize: 16, fontWeight: '700', marginBottom: 2 },
  statLabel: { fontSize: 10, color: Colors.mutedDark, fontWeight: '600' },

  // Eco Banner
  ecoBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#dcfce7', padding: 14, borderRadius: Radius.lg, borderWidth: 1, borderColor: '#bbf7d0' },
  bannerIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#059669', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  bannerTitle: { color: '#065f46', fontSize: 13, fontWeight: '700', marginBottom: 2 },
  bannerTxt: { color: '#065f46', fontSize: 11, fontWeight: '500', lineHeight: 16 },

  // Section Header
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#1e3a5f' },
  seeAll: { color: Colors.primary, fontSize: 14, fontWeight: '600' },

  // Route Grid
  routeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  routeCard: { width: '48%', backgroundColor: Colors.card, borderRadius: Radius.xl, padding: 16, borderWidth: 1, borderColor: Colors.border, ...Shadows.sm },
  routeFrom: { fontSize: 16, fontWeight: '700', color: Colors.text, marginBottom: 2 },
  routeArrow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 12 },
  routeTo: { fontSize: 13, color: Colors.mutedDark, fontWeight: '600' },
  routeBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  routeDurRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  routeDur: { fontSize: 12, color: Colors.mutedDark, fontWeight: '600' },
  routePrice: { fontSize: 13, color: Colors.primary, fontWeight: '700' },
  routeCFA: { fontSize: 10 },

  // More Button
  moreBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 16, backgroundColor: Colors.card, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, ...Shadows.sm },
  moreTxt: { fontSize: 15, color: '#475569', fontWeight: '600' },
});
