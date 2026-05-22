/**
 * DemDem Mobile – Profile Screen
 * Miroir exact de ProfileScreen.jsx web
 */
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Radius, Shadows } from '../../config/theme';
import { useAuthStore } from '../../store/authStore';
import type { RootStackParamList } from '../../models/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function ProfileScreen() {
  const nav = useNavigation<Nav>();
  const { userProfile, userRole, isDriverVerified, logout } = useAuthStore();
  const initials = `${(userProfile?.first_name?.[0] || 'P').toUpperCase()}${(userProfile?.last_name?.[0] || 'A').toUpperCase()}`;
  const fullName = userProfile ? `${userProfile.first_name || ''} ${userProfile.last_name || ''}`.trim() : 'Pa Alassane';
  const phone = userProfile?.phone || '+221 77 00 00 00';

  const STATS = [
    { v: '43', l: 'Trajets', icon: 'map' as const, color: '#6366f1' },
    { v: '4.9', l: 'Évaluation', icon: 'star' as const, color: '#f59e0b' },
    { v: '120K', l: 'CFA', icon: 'wallet' as const, color: '#10b981' },
    { v: '2', l: 'Ans', icon: 'calendar' as const, color: '#3b82f6' },
  ];

  const MENU = [
    { icon: 'shield-checkmark' as const, label: 'Vérification identité', sub: isDriverVerified ? 'Profil vérifié à 100%' : 'Profil vérifié à 75%', color: '#3b82f6', bg: '#eff6ff', route: 'Verification' },
    { icon: 'wallet' as const, label: 'Mon portefeuille', sub: 'Solde: 12 500 CFA', color: '#8b5cf6', bg: '#f5f3ff', route: 'Wallet' },
    ...(userRole === 'driver' ? [{ icon: 'car-sport' as const, label: 'Mes véhicules', sub: isDriverVerified ? '1 véhicule enregistré' : 'Aucun véhicule', color: Colors.primary, bg: '#fff7ed', route: 'Vehicles' }] : []),
    { icon: 'person' as const, label: 'Mon Rôle', sub: userRole === 'driver' ? 'Conducteur' : 'Passager', color: '#ec4899', bg: '#fce7f3', route: 'RoleSelection' },
    { icon: 'headset' as const, label: 'Support et aide', sub: '24h/24 – 7j/7', color: '#10b981', bg: '#ecfdf5', route: 'Support' },
    { icon: 'settings' as const, label: 'Paramètres', sub: 'Notifications, confidentialité', color: '#64748b', bg: '#f1f5f9', route: 'Settings' },
  ];

  const handleLogout = async () => {
    await logout();
  };

  return (
    <View style={s.root}>
      {/* Header */}
      <LinearGradient colors={['#6366f1', '#4f46e5', '#4338ca']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.header}>
        <View style={s.circle1} /><View style={s.circle2} />
        <View style={s.headerContent}>
          <View style={s.headerTop}><Text style={s.headerTitle}>Mon Profil</Text><TouchableOpacity style={s.settingsBtn} onPress={() => nav.navigate('Settings' as any)}><Ionicons name="settings" size={18} color="white" /></TouchableOpacity></View>
          <View style={s.profileRow}>
            <View style={s.avatarWrap}>
              <View style={s.avatar}><Text style={s.avatarTxt}>{initials}</Text></View>
              <View style={s.verifiedBadge}><Ionicons name="checkmark" size={12} color="white" /></View>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.name}>{fullName}</Text>
              <View style={s.phonePill}><Ionicons name="call" size={12} color="white" /><Text style={s.phoneText}>{phone}</Text></View>
              <View style={s.badgeRow}>
                <View style={s.ratingBadge}><Ionicons name="star" size={12} color="#fbbf24" /><Text style={s.ratingTxt}>4.9</Text></View>
                {isDriverVerified && <View style={s.verifiedPill}><Text style={s.verifiedTxt}>Membre Vérifié</Text></View>}
              </View>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Stats Card */}
      <View style={s.statsWrap}>
        <View style={s.statsCard}>
          {STATS.map((st, i) => (
            <View key={st.l} style={[s.statItem, i < STATS.length - 1 && s.statBorder]}>
              <View style={[s.statIcon, { backgroundColor: `${st.color}15` }]}><Ionicons name={st.icon} size={14} color={st.color} /></View>
              <Text style={s.statValue}>{st.v}</Text>
              <Text style={s.statLabel}>{st.l}</Text>
            </View>
          ))}
        </View>
      </View>

      <ScrollView style={s.scroll} contentContainerStyle={s.scrollInner} showsVerticalScrollIndicator={false}>
        {/* Quick Actions */}
        <View style={s.actionsRow}>
          <TouchableOpacity style={s.actionBtn} onPress={() => nav.navigate('EditProfile')}><Ionicons name="pencil" size={16} color="#6366f1" /><Text style={s.actionTxt}>Éditer Profil</Text></TouchableOpacity>
          <TouchableOpacity style={s.actionBtn}><Ionicons name="share-social" size={16} color="#6366f1" /><Text style={s.actionTxt}>Partager</Text></TouchableOpacity>
        </View>

        {/* Menu Items */}
        <View style={s.menuCard}>
          {MENU.map((item, i) => (
            <TouchableOpacity key={item.label} style={[s.menuItem, i < MENU.length - 1 && s.menuBorder]} activeOpacity={0.6} onPress={() => nav.navigate(item.route as any)}>
              <View style={[s.menuIcon, { backgroundColor: item.bg }]}><Ionicons name={item.icon} size={18} color={item.color} /></View>
              <View style={{ flex: 1 }}><Text style={s.menuLabel}>{item.label}</Text><Text style={s.menuSub}>{item.sub}</Text></View>
              <Ionicons name="chevron-forward" size={16} color={Colors.muted} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity style={s.logoutBtn} onPress={handleLogout} activeOpacity={0.7}>
          <Ionicons name="log-out-outline" size={18} color={Colors.red} /><Text style={s.logoutTxt}>Se déconnecter</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: { paddingTop: 56, paddingBottom: 70, paddingHorizontal: 20, borderBottomLeftRadius: 40, borderBottomRightRadius: 40, position: 'relative', overflow: 'hidden' },
  circle1: { position: 'absolute', right: -60, top: -60, width: 250, height: 250, borderRadius: 125, backgroundColor: 'rgba(255,255,255,0.06)' },
  circle2: { position: 'absolute', left: -40, top: 40, width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(255,255,255,0.04)' },
  headerContent: { zIndex: 1 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  headerTitle: { color: 'white', fontSize: 22, fontWeight: '600' },
  settingsBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' },
  profileRow: { flexDirection: 'row', gap: 16, alignItems: 'center' },
  avatarWrap: { position: 'relative' },
  avatar: { width: 80, height: 80, borderRadius: 26, backgroundColor: 'rgba(255,255,255,0.25)', justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: 'rgba(255,255,255,0.5)' },
  avatarTxt: { fontSize: 28, fontWeight: '600', color: 'white' },
  verifiedBadge: { position: 'absolute', bottom: -4, right: -4, width: 24, height: 24, borderRadius: 12, backgroundColor: '#064e3b', borderWidth: 3, borderColor: '#4f46e5', justifyContent: 'center', alignItems: 'center' },
  name: { color: 'white', fontSize: 22, fontWeight: '600', letterSpacing: -0.5 },
  phonePill: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, alignSelf: 'flex-start', marginTop: 6, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  phoneText: { color: 'white', fontSize: 13, fontWeight: '500' },
  badgeRow: { flexDirection: 'row', gap: 6, marginTop: 8 },
  ratingBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  ratingTxt: { color: 'white', fontSize: 13, fontWeight: '600' },
  verifiedPill: { backgroundColor: 'rgba(34,197,94,0.3)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, borderWidth: 1, borderColor: 'rgba(34,197,94,0.3)' },
  verifiedTxt: { color: '#bbf7d0', fontSize: 13, fontWeight: '600' },
  statsWrap: { marginTop: -40, paddingHorizontal: 20, zIndex: 2 },
  statsCard: { flexDirection: 'row', backgroundColor: Colors.card, borderRadius: Radius.lg, padding: 16, ...Shadows.lg },
  statItem: { flex: 1, alignItems: 'center', gap: 6 },
  statBorder: { borderRightWidth: 1, borderRightColor: Colors.borderLight },
  statIcon: { width: 28, height: 28, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  statValue: { fontSize: 18, fontWeight: '600', color: Colors.text },
  statLabel: { fontSize: 12, fontWeight: '600', color: Colors.mutedDark },
  scroll: { flex: 1 },
  scrollInner: { padding: 20, paddingBottom: 40, gap: 16 },
  actionsRow: { flexDirection: 'row', gap: 12 },
  actionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: Colors.card, borderWidth: 1.5, borderColor: Colors.border, padding: 14, borderRadius: Radius.lg, ...Shadows.sm },
  actionTxt: { fontSize: 14, fontWeight: '500', color: Colors.text },
  menuCard: { backgroundColor: Colors.card, borderRadius: Radius.lg, overflow: 'hidden', ...Shadows.sm, borderWidth: 1, borderColor: Colors.border },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  menuBorder: { borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  menuIcon: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  menuLabel: { fontSize: 15, fontWeight: '600', color: Colors.text },
  menuSub: { fontSize: 13, color: Colors.mutedDark, fontWeight: '500', marginTop: 2 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: Colors.card, borderWidth: 1.5, borderColor: '#fee2e2', padding: 16, borderRadius: Radius.xl, ...Shadows.sm },
  logoutTxt: { fontSize: 15, fontWeight: '600', color: Colors.red },
});
