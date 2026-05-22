/**
 * EscrowSuccessScreen – DemDem Mobile
 * Portage de EscrowSuccessScreen.jsx (demdem-app)
 * Affiché après la validation du PIN (fonds débloqués au conducteur)
 */

import React, { useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Animated, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../models/types';
import { Colors, Radius, Shadows } from '../../config/theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'EscrowSuccess'>;

export default function EscrowSuccessScreen() {
  const nav = useNavigation<Nav>();
  const route = useRoute<Route>();
  const price: number = (route.params as any)?.price ?? 4500;

  const gross = price;
  const netAmount = Math.round(gross * 0.9);
  const fee = gross - netAmount;

  const scale = useRef(new Animated.Value(0)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const slideY = useRef(new Animated.Value(10)).current;
  const footerY = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, stiffness: 220, damping: 20 }),
      Animated.parallel([
        Animated.timing(fade, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.timing(slideY, { toValue: 0, duration: 300, useNativeDriver: true }),
      ]),
      Animated.timing(footerY, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* Close */}
      <TouchableOpacity style={styles.closeBtn} onPress={() => nav.navigate('MainTabs')}>
        <Ionicons name="close" size={22} color={Colors.text} />
      </TouchableOpacity>

      {/* Icon + Title */}
      <View style={styles.center}>
        <Animated.View style={[styles.iconWrap, { transform: [{ scale }] }]}>
          <Ionicons name="lock-open" size={40} color="#ea580c" />
        </Animated.View>

        <Animated.Text style={[styles.title, { opacity: fade, transform: [{ translateY: slideY }] }]}>
          Fonds Débloqués !
        </Animated.Text>
        <Animated.Text style={[styles.subtitle, { opacity: fade, transform: [{ translateY: slideY }] }]}>
          Le passager a confirmé son arrivée à destination.{'\n'}Le séquestre est levé.
        </Animated.Text>

        {/* Card montant */}
        <Animated.View style={[styles.card, { opacity: fade, transform: [{ translateY: slideY }] }]}>
          <Text style={styles.cardLabel}>Montant net crédité</Text>
          <Text style={styles.cardAmount}>
            {netAmount.toLocaleString('fr-FR')} <Text style={styles.cardCurrency}>CFA</Text>
          </Text>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.rowLabel}>Montant payé (Séquestre)</Text>
            <Text style={styles.rowValue}>{gross.toLocaleString('fr-FR')} CFA</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Frais de plateforme (-10%)</Text>
            <Text style={[styles.rowValue, { color: Colors.red }]}>- {fee.toLocaleString('fr-FR')} CFA</Text>
          </View>
        </Animated.View>
      </View>

      {/* Footer */}
      <Animated.View style={[styles.footer, { transform: [{ translateY: footerY }] }]}>
        <TouchableOpacity style={styles.btnPrimary} onPress={() => nav.navigate('Wallet')} activeOpacity={0.85}>
          <Text style={styles.btnPrimaryText}>Voir mon portefeuille</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnOutline} onPress={() => nav.navigate('MainTabs')} activeOpacity={0.85}>
          <Text style={styles.btnOutlineText}>Retour à l'accueil</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  closeBtn: {
    position: 'absolute', top: Platform.OS === 'ios' ? 52 : 20, left: 20, zIndex: 10,
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: Colors.card, alignItems: 'center', justifyContent: 'center',
    ...Shadows.sm,
  },
  center: {
    flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, paddingTop: 60,
  },
  iconWrap: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: '#ffedd5', borderWidth: 1, borderColor: '#fed7aa',
    alignItems: 'center', justifyContent: 'center', marginBottom: 28,
    ...Shadows.orange,
  },
  title: {
    fontSize: 30, fontWeight: '700', color: Colors.text,
    textAlign: 'center', letterSpacing: -0.5, marginBottom: 12,
  },
  subtitle: {
    fontSize: 15, color: Colors.mutedDark, textAlign: 'center',
    lineHeight: 22, marginBottom: 28,
  },
  card: {
    width: '100%', backgroundColor: Colors.card, borderRadius: Radius.lg,
    padding: 20, borderWidth: 1, borderColor: Colors.border, ...Shadows.md,
  },
  cardLabel: {
    fontSize: 12, color: Colors.mutedDark, fontWeight: '600',
    textTransform: 'uppercase', letterSpacing: 0.5, textAlign: 'center', marginBottom: 6,
  },
  cardAmount: {
    fontSize: 36, fontWeight: '700', color: Colors.primary,
    textAlign: 'center', letterSpacing: -1,
  },
  cardCurrency: { fontSize: 18, color: Colors.muted, fontWeight: '600' },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  rowLabel: { fontSize: 13, color: Colors.mutedDark, fontWeight: '500' },
  rowValue: { fontSize: 13, color: Colors.text, fontWeight: '600' },
  footer: { padding: 24, paddingBottom: Platform.OS === 'ios' ? 40 : 24, gap: 12 },
  btnPrimary: {
    backgroundColor: Colors.primary, borderRadius: Radius.lg,
    paddingVertical: 16, alignItems: 'center', ...Shadows.orange,
  },
  btnPrimaryText: { color: 'white', fontSize: 16, fontWeight: '600' },
  btnOutline: {
    borderRadius: Radius.lg, paddingVertical: 14, alignItems: 'center',
    borderWidth: 1.5, borderColor: Colors.border,
  },
  btnOutlineText: { color: Colors.text, fontSize: 15, fontWeight: '600' },
});
