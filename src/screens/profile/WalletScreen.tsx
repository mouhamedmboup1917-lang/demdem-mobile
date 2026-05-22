import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius, Shadows } from '../../config/theme';

export default function WalletScreen() {
  const nav = useNavigation();

  return (
    <View style={s.root}>
      {/* Header */}
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.header}>
        <View style={s.headerTop}>
          <TouchableOpacity onPress={() => nav.goBack()} style={s.backBtn}>
            <Ionicons name="chevron-back" size={20} color="white" />
          </TouchableOpacity>
          <Text style={s.headerTitle}>Mon Portefeuille</Text>
          <View style={{ width: 44 }} />
        </View>

        <View style={s.balanceCard}>
          <Text style={s.balanceLabel}>Solde disponible</Text>
          <Text style={s.balanceValue}>12 500 <Text style={s.currency}>CFA</Text></Text>
          <View style={s.actionsRow}>
            <TouchableOpacity style={s.actionBtn}>
              <View style={[s.iconBox, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                <Ionicons name="arrow-down" size={20} color="white" />
              </View>
              <Text style={s.actionTxt}>Retirer</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.actionBtn}>
              <View style={[s.iconBox, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                <Ionicons name="add" size={20} color="white" />
              </View>
              <Text style={s.actionTxt}>Recharger</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={s.scroll} contentContainerStyle={s.inner}>
        <Text style={s.sectionTitle}>Transactions récentes</Text>
        
        {[
          { id: 1, title: 'Trajet Dakar - Thiès', date: 'Aujourd\'hui, 14:30', amount: '+3 500 CFA', type: 'in', icon: 'car' },
          { id: 2, title: 'Retrait Wave', date: 'Hier, 10:15', amount: '-10 000 CFA', type: 'out', icon: 'cash' },
          { id: 3, title: 'Trajet Mbour - Saly', date: '12 Mai 2026', amount: '+2 000 CFA', type: 'in', icon: 'car' },
        ].map((t) => (
          <View key={t.id} style={s.txCard}>
            <View style={[s.txIcon, { backgroundColor: t.type === 'in' ? '#dcfce7' : '#fee2e2' }]}>
              <Ionicons name={t.icon as any} size={20} color={t.type === 'in' ? '#16a34a' : '#dc2626'} />
            </View>
            <View style={s.txInfo}>
              <Text style={s.txTitle}>{t.title}</Text>
              <Text style={s.txDate}>{t.date}</Text>
            </View>
            <Text style={[s.txAmount, { color: t.type === 'in' ? '#16a34a' : '#dc2626' }]}>{t.amount}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: { paddingTop: 52, paddingHorizontal: 20, paddingBottom: 30, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  backBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '600' },
  balanceCard: { alignItems: 'center', marginTop: 10 },
  balanceLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 14, fontWeight: '500', marginBottom: 4 },
  balanceValue: { color: 'white', fontSize: 36, fontWeight: '700', letterSpacing: -1 },
  currency: { fontSize: 18, fontWeight: '600', color: 'rgba(255,255,255,0.8)' },
  actionsRow: { flexDirection: 'row', gap: 30, marginTop: 24 },
  actionBtn: { alignItems: 'center', gap: 8 },
  iconBox: { width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  actionTxt: { color: 'white', fontSize: 13, fontWeight: '500' },
  scroll: { flex: 1 },
  inner: { padding: 20, gap: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: Colors.text, marginBottom: 4 },
  txCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.card, padding: 16, borderRadius: Radius.lg, ...Shadows.sm, borderWidth: 1, borderColor: Colors.border },
  txIcon: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  txInfo: { flex: 1 },
  txTitle: { fontSize: 15, fontWeight: '600', color: Colors.text },
  txDate: { fontSize: 12, color: Colors.mutedDark, marginTop: 2 },
  txAmount: { fontSize: 15, fontWeight: '700' },
});
