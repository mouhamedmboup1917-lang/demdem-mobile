/**
 * FiltersScreen – DemDem Mobile
 * Portage de FiltersScreen.jsx (demdem-app)
 */

import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius, Shadows } from '../../config/theme';

const PREFERENCES = [
  { id: 'non-fumeur', label: 'Non-fumeur', icon: '🚭' },
  { id: 'musique', label: 'Musique', icon: '🎶' },
  { id: 'bavard', label: 'Bavard', icon: '💬' },
  { id: 'climatisation', label: 'Clim', icon: '❄️' },
  { id: 'animaux', label: 'Animaux', icon: '🐾' },
  { id: 'enfants', label: 'Enfants', icon: '👶' },
];

const SORT_OPTIONS = [
  'Prix croissant',
  'Prix décroissant',
  'Départ le plus tôt',
  'Meilleure note',
];

export default function FiltersScreen() {
  const nav = useNavigation();
  const [maxPrice, setMaxPrice] = useState(10000);
  const [prefs, setPrefs] = useState<string[]>([]);
  const [sortParam, setSortParam] = useState('Prix croissant');

  const togglePref = (p: string) =>
    setPrefs((f) => (f.includes(p) ? f.filter((x) => x !== p) : [...f, p]));

  const reset = () => {
    setMaxPrice(10000);
    setPrefs([]);
    setSortParam('Prix croissant');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => nav.goBack()}>
          <Ionicons name="chevron-back" size={20} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Filtres & Tri</Text>
        <TouchableOpacity onPress={reset}>
          <Text style={styles.resetText}>Réinitialiser</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 20, paddingBottom: 120 }}>
        {/* Prix maximum */}
        <Text style={styles.sectionTitle}>Prix maximum</Text>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>1 000 CFA</Text>
          <Text style={styles.priceValue}>{maxPrice.toLocaleString('fr-FR')} CFA</Text>
          <Text style={styles.priceLabel}>20 000 CFA</Text>
        </View>
        <Slider
          style={{ width: '100%', height: 40 }}
          minimumValue={1000}
          maximumValue={20000}
          step={500}
          value={maxPrice}
          onValueChange={setMaxPrice}
          minimumTrackTintColor={Colors.primary}
          maximumTrackTintColor={Colors.border}
          thumbTintColor={Colors.primary}
        />

        {/* Préférences */}
        <Text style={[styles.sectionTitle, { marginTop: 28 }]}>Préférences</Text>
        <View style={styles.prefGrid}>
          {PREFERENCES.map((p) => {
            const active = prefs.includes(p.id);
            return (
              <TouchableOpacity
                key={p.id}
                onPress={() => togglePref(p.id)}
                activeOpacity={0.8}
                style={[styles.prefChip, active && styles.prefChipActive]}
              >
                <Text style={styles.prefIcon}>{p.icon}</Text>
                <Text style={[styles.prefLabel, active && { color: Colors.primary }]}>{p.label}</Text>
                {active && <Ionicons name="checkmark" size={14} color={Colors.primary} style={{ marginLeft: 4 }} />}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Trier par */}
        <Text style={[styles.sectionTitle, { marginTop: 28 }]}>Trier par</Text>
        <View style={styles.sortCard}>
          {SORT_OPTIONS.map((s, i) => {
            const active = sortParam === s;
            return (
              <TouchableOpacity
                key={s}
                onPress={() => setSortParam(s)}
                activeOpacity={0.7}
                style={[styles.sortRow, i < SORT_OPTIONS.length - 1 && styles.sortBorder]}
              >
                <Text style={[styles.sortLabel, active && { color: Colors.text, fontWeight: '800' }]}>{s}</Text>
                {active && <Ionicons name="checkmark-circle" size={22} color={Colors.primary} />}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Bouton Appliquer sticky */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.applyBtn} onPress={() => nav.goBack()} activeOpacity={0.85}>
          <Ionicons name="filter" size={18} color="white" style={{ marginRight: 8 }} />
          <Text style={styles.applyText}>Appliquer les filtres</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: Colors.card, paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 56 : 20, paddingBottom: 16,
    borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  backBtn: {
    width: 40, height: 40, borderRadius: Radius.sm,
    backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontSize: 17, fontWeight: '600', color: Colors.text },
  resetText: { color: Colors.red, fontWeight: '600', fontSize: 15 },
  scroll: { flex: 1 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: Colors.text, marginBottom: 16 },
  priceRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4,
  },
  priceLabel: { fontSize: 13, color: Colors.muted, fontWeight: '600' },
  priceValue: { fontSize: 15, color: Colors.primary, fontWeight: '700' },
  prefGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  prefChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 14, paddingVertical: 10, borderRadius: Radius.full,
    backgroundColor: Colors.card, borderWidth: 1.5, borderColor: Colors.border,
  },
  prefChipActive: { borderColor: Colors.primary, backgroundColor: '#fff7ed' },
  prefIcon: { fontSize: 16 },
  prefLabel: { fontSize: 14, fontWeight: '500', color: Colors.mutedDark },
  sortCard: {
    backgroundColor: Colors.card, borderRadius: Radius.lg,
    paddingHorizontal: 20, ...Shadows.sm,
  },
  sortRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: 16,
  },
  sortBorder: { borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  sortLabel: { fontSize: 15, fontWeight: '500', color: Colors.mutedDark },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    padding: 20, paddingBottom: Platform.OS === 'ios' ? 36 : 20,
    backgroundColor: Colors.background,
  },
  applyBtn: {
    backgroundColor: Colors.primary, borderRadius: Radius.lg, paddingVertical: 16,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', ...Shadows.orange,
  },
  applyText: { color: 'white', fontSize: 16, fontWeight: '600' },
});
