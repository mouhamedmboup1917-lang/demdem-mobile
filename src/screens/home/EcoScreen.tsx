import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius, Shadows } from '../../config/theme';

export default function EcoScreen() {
  const nav = useNavigation();

  return (
    <View style={s.root}>
      {/* Header */}
      <LinearGradient colors={['#10b981', '#059669']} style={s.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={20} color="white" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Impact Écologique</Text>
        <View style={{ width: 44 }} />
      </LinearGradient>

      <ScrollView style={s.scroll} contentContainerStyle={s.inner}>
        <View style={s.heroCard}>
          <Ionicons name="leaf" size={48} color="#10b981" style={{ marginBottom: 12 }} />
          <Text style={s.heroVal}>120 kg</Text>
          <Text style={s.heroLabel}>de CO₂ économisés</Text>
        </View>

        <Text style={s.sectionTitle}>Vos statistiques</Text>
        <View style={s.statsGrid}>
          <View style={s.statBox}>
            <View style={[s.statIconBox, { backgroundColor: '#dcfce7' }]}><Ionicons name="car" size={20} color="#16a34a" /></View>
            <Text style={s.statVal}>43</Text>
            <Text style={s.statLabel}>Trajets partagés</Text>
          </View>
          <View style={s.statBox}>
            <View style={[s.statIconBox, { backgroundColor: '#e0f2fe' }]}><Ionicons name="water" size={20} color="#0284c7" /></View>
            <Text style={s.statVal}>15 L</Text>
            <Text style={s.statLabel}>Carburant sauvé</Text>
          </View>
        </View>

        <View style={s.infoCard}>
          <Text style={s.infoTitle}>Qu'est-ce que cela signifie ?</Text>
          <Text style={s.infoText}>En choisissant le covoiturage, vous avez permis de réduire l'équivalent des émissions de CO₂ d'un trajet de 600km en voiture individuelle. Merci pour la planète ! 🌍</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 52, paddingHorizontal: 20, paddingBottom: 20, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  backBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '600' },
  scroll: { flex: 1 },
  inner: { padding: 20, gap: 20 },
  heroCard: { alignItems: 'center', backgroundColor: Colors.card, padding: 30, borderRadius: Radius.xl, ...Shadows.md, borderWidth: 1, borderColor: '#dcfce7' },
  heroVal: { fontSize: 36, fontWeight: '700', color: Colors.text },
  heroLabel: { fontSize: 16, color: Colors.mutedDark, fontWeight: '500', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: Colors.text },
  statsGrid: { flexDirection: 'row', gap: 16 },
  statBox: { flex: 1, backgroundColor: Colors.card, padding: 20, borderRadius: Radius.lg, alignItems: 'center', ...Shadows.sm, borderWidth: 1, borderColor: Colors.border },
  statIconBox: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  statVal: { fontSize: 24, fontWeight: '700', color: Colors.text },
  statLabel: { fontSize: 13, color: Colors.mutedDark, marginTop: 4, textAlign: 'center' },
  infoCard: { backgroundColor: '#f8fafc', padding: 20, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border },
  infoTitle: { fontSize: 16, fontWeight: '600', color: Colors.text, marginBottom: 8 },
  infoText: { fontSize: 14, color: Colors.mutedDark, lineHeight: 22 },
});
