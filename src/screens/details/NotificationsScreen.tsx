/**
 * DemDem Mobile – Notifications Screen
 * Miroir de NotificationsScreen.jsx web
 */
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius, Shadows } from '../../config/theme';
import { NotificationService } from '../../services/notificationService';
import { useAuthStore } from '../../store/authStore';
import type { Notification } from '../../models/types';

const CATS: [string, string][] = [['all', 'Tout'], ['booking', 'Réservations'], ['message', 'Messages'], ['payment', 'Paiements']];

export default function NotificationsScreen() {
  const nav = useNavigation();
  const { userId } = useAuthStore();
  const [cat, setCat] = useState('all');
  const [notifs, setNotifs] = useState<Notification[]>([]);

  useEffect(() => {
    if (userId) NotificationService.getNotifications(userId).then(setNotifs);
  }, [userId]);

  const filtered = cat === 'all' ? notifs : notifs.filter((n) => n.category === cat);
  const unreadCount = notifs.filter((n) => n.unread).length;

  const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
    'checkmark-circle': 'checkmark-circle',
    'chatbubble-ellipses': 'chatbubble-ellipses',
    'star': 'star',
    'wallet': 'wallet',
    'notifications': 'notifications',
    'pricetag': 'pricetag',
  };

  const renderNotif = ({ item }: { item: Notification }) => (
    <TouchableOpacity style={[s.notifCard, item.unread && s.notifUnread]} activeOpacity={0.7}>
      {item.unread && <View style={s.unreadBar} />}
      <View style={[s.notifIcon, { backgroundColor: item.bg }]}><Ionicons name={iconMap[item.icon] || 'notifications'} size={20} color={item.color} /></View>
      <View style={{ flex: 1 }}>
        <View style={s.notifHeader}>
          <Text style={s.notifTitle}>{item.title}</Text>
          {item.unread && <View style={s.unreadDot} />}
        </View>
        <Text style={s.notifBody}>{item.body}</Text>
        <View style={s.timeRow}><Ionicons name="time" size={12} color={Colors.muted} /><Text style={s.timeTxt}>{item.time}</Text></View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={s.root}>
      <LinearGradient colors={[Colors.primary, Colors.primaryDark, Colors.primaryDarker]} style={s.header}>
        <View style={s.circle1} /><View style={s.circle2} />
        <View style={s.headerContent}>
          <View style={s.headerRow}>
            <TouchableOpacity onPress={() => nav.goBack()} style={s.backBtn}><Ionicons name="chevron-back" size={18} color="white" /></TouchableOpacity>
            <TouchableOpacity style={s.markAllBtn}><Ionicons name="checkmark-done" size={16} color="rgba(255,255,255,0.9)" /><Text style={s.markAllTxt}>Tout marquer</Text></TouchableOpacity>
          </View>
          <View style={s.titleRow}>
            <Text style={s.h1}>Notifications</Text>
            {unreadCount > 0 && <View style={s.countBadge}><Text style={s.countTxt}>{unreadCount} nlles</Text></View>}
          </View>
        </View>
      </LinearGradient>

      {/* Category Pills */}
      <View style={s.catRow}>
        {CATS.map(([k, l]) => (
          <TouchableOpacity key={k} onPress={() => setCat(k)} style={[s.catPill, cat === k && s.catActive]}>
            <Text style={[s.catTxt, cat === k && s.catActiveTxt]}>{l}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList data={filtered} keyExtractor={(i) => i.id} renderItem={renderNotif} contentContainerStyle={s.list} showsVerticalScrollIndicator={false}
        ListEmptyComponent={<View style={s.center}><View style={s.emptyCircle}><Ionicons name="notifications-off" size={32} color={Colors.muted} /></View><Text style={s.emptyTitle}>Aucune notification</Text><Text style={s.emptyTxt}>Vous êtes à jour dans cette catégorie.</Text></View>}
      />
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: { paddingTop: 48, paddingHorizontal: 20, paddingBottom: 24, borderBottomLeftRadius: 36, borderBottomRightRadius: 36, position: 'relative', overflow: 'hidden', ...Shadows.orange },
  circle1: { position: 'absolute', right: -60, top: -60, width: 250, height: 250, borderRadius: 125, backgroundColor: 'rgba(255,255,255,0.06)' },
  circle2: { position: 'absolute', left: -40, top: 40, width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(255,255,255,0.04)' },
  headerContent: { zIndex: 1 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  backBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' },
  markAllBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  markAllTxt: { color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: '600' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  h1: { color: 'white', fontSize: 26, fontWeight: '600' },
  countBadge: { backgroundColor: Colors.card, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  countTxt: { color: Colors.primaryDark, fontSize: 13, fontWeight: '600' },
  catRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 20, paddingVertical: 16 },
  catPill: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 99, borderWidth: 1.5, borderColor: Colors.border, backgroundColor: 'white' },
  catActive: { backgroundColor: Colors.primary, borderColor: Colors.primary, ...Shadows.orange },
  catTxt: { fontSize: 13, fontWeight: '600', color: Colors.mutedDark },
  catActiveTxt: { color: 'white' },
  list: { paddingHorizontal: 20, paddingBottom: 40, gap: 12 },
  notifCard: { flexDirection: 'row', gap: 14, backgroundColor: Colors.card, borderRadius: Radius.xl, padding: 16, ...Shadows.sm, borderWidth: 1, borderColor: Colors.borderLight, position: 'relative', overflow: 'hidden' },
  notifUnread: { borderColor: Colors.primaryLight, ...Shadows.md },
  unreadBar: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, backgroundColor: Colors.primary },
  notifIcon: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  notifHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 },
  notifTitle: { fontSize: 15, fontWeight: '600', color: Colors.text, flex: 1 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.red, marginTop: 4 },
  notifBody: { fontSize: 13, color: '#475569', fontWeight: '500', lineHeight: 19, marginBottom: 6 },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  timeTxt: { fontSize: 12, color: Colors.muted, fontWeight: '500' },
  center: { alignItems: 'center', paddingTop: 60, gap: 8 },
  emptyCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.borderLight, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: Colors.text },
  emptyTxt: { fontSize: 14, color: Colors.mutedDark, fontWeight: '500' },
});
