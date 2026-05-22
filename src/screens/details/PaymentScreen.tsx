import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Colors, Radius, Shadows } from '../../config/theme';
import type { RootStackParamList } from '../../models/types';

type Route = RouteProp<RootStackParamList, 'Payment'>;

export default function PaymentScreen() {
  const nav = useNavigation();
  const route = useRoute<Route>();
  const [method, setMethod] = useState<'wave' | 'orange_money' | 'cash'>('wave');
  
  const tripId = route.params?.tripId;
  const price = 3500; // Mock price

  const handlePay = () => {
    // Simulation of payment
    nav.navigate('PaymentSuccess' as any, { bookingId: 'booking_123' });
  };

  return (
    <View style={s.root}>
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={20} color="white" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Paiement</Text>
        <View style={{ width: 44 }} />
      </LinearGradient>

      <ScrollView style={s.scroll} contentContainerStyle={s.inner}>
        <View style={s.amountCard}>
          <Text style={s.amountLabel}>Montant à payer</Text>
          <Text style={s.amountValue}>{(price || 0).toLocaleString('fr-FR')} CFA</Text>
        </View>

        <Text style={s.sectionTitle}>Moyen de paiement</Text>
        
        <TouchableOpacity style={[s.methodCard, method === 'wave' && s.activeMethod]} onPress={() => setMethod('wave')} activeOpacity={0.8}>
          <View style={[s.radio, method === 'wave' && s.radioActive]}><View style={s.radioInner} /></View>
          <View style={s.methodIconBox}><Ionicons name="water" size={20} color="#10b981" /></View>
          <Text style={s.methodLabel}>Wave</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[s.methodCard, method === 'orange_money' && s.activeMethod]} onPress={() => setMethod('orange_money')} activeOpacity={0.8}>
          <View style={[s.radio, method === 'orange_money' && s.radioActive]}><View style={s.radioInner} /></View>
          <View style={[s.methodIconBox, { backgroundColor: '#ffedd5' }]}><Ionicons name="phone-portrait" size={20} color="#f97316" /></View>
          <Text style={s.methodLabel}>Orange Money</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[s.methodCard, method === 'cash' && s.activeMethod]} onPress={() => setMethod('cash')} activeOpacity={0.8}>
          <View style={[s.radio, method === 'cash' && s.radioActive]}><View style={s.radioInner} /></View>
          <View style={[s.methodIconBox, { backgroundColor: '#f1f5f9' }]}><Ionicons name="cash" size={20} color="#475569" /></View>
          <Text style={s.methodLabel}>En espèces (à bord)</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={s.bottom}>
        <TouchableOpacity activeOpacity={0.8} onPress={handlePay}>
          <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.submitBtn}>
            <Text style={s.submitTxt}>Confirmer et Payer</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 52, paddingHorizontal: 20, paddingBottom: 20, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  backBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '600' },
  scroll: { flex: 1 },
  inner: { padding: 20, gap: 16 },
  amountCard: { backgroundColor: Colors.card, padding: 24, borderRadius: Radius.xl, alignItems: 'center', ...Shadows.sm, borderWidth: 1, borderColor: Colors.border, marginBottom: 10 },
  amountLabel: { fontSize: 14, color: Colors.mutedDark, fontWeight: '500', marginBottom: 8 },
  amountValue: { fontSize: 32, fontWeight: '700', color: Colors.text },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: Colors.text, marginTop: 10 },
  methodCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.card, padding: 16, borderRadius: Radius.lg, borderWidth: 2, borderColor: Colors.border },
  activeMethod: { borderColor: Colors.primary, backgroundColor: Colors.primaryBg },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: Colors.muted, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  radioActive: { borderColor: Colors.primary },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },
  methodIconBox: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#dcfce7', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  methodLabel: { fontSize: 16, fontWeight: '600', color: Colors.text },
  bottom: { padding: 20, backgroundColor: Colors.card, borderTopWidth: 1, borderTopColor: Colors.border },
  submitBtn: { padding: 16, borderRadius: Radius.lg, alignItems: 'center' },
  submitTxt: { color: 'white', fontSize: 16, fontWeight: '600' },
});
