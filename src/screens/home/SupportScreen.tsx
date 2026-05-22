/**
 * DemDem Mobile – Support Screen
 */
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, Shadows } from '../../config/theme';

const FAQ = [
  { q: 'Comment réserver un trajet ?', a: 'Recherchez un trajet, sélectionnez-le et cliquez sur "Réserver".' },
  { q: 'Comment publier un trajet ?', a: 'Passez en mode Conducteur, vérifiez votre profil, puis créez un trajet.' },
  { q: 'Comment annuler une réservation ?', a: 'Allez dans "Mes Trajets" et appuyez sur "Annuler".' },
  { q: 'Comment contacter un conducteur ?', a: 'Utilisez le bouton WhatsApp sur la page du trajet.' },
];

export default function SupportScreen() {
  return (
    <View style={s.root}>
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.header}>
        <Text style={s.h1}>Support</Text>
        <Text style={s.sub}>24h/24 – 7j/7</Text>
      </LinearGradient>
      <ScrollView style={s.scroll} contentContainerStyle={s.scrollInner} showsVerticalScrollIndicator={false}>
        <View style={s.contactRow}>
          <TouchableOpacity style={s.contactCard} onPress={() => Linking.openURL('https://wa.me/221770000000')}>
            <Ionicons name="logo-whatsapp" size={24} color="#25D366" />
            <Text style={s.contactTxt}>WhatsApp</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.contactCard} onPress={() => Linking.openURL('mailto:support@demdem.sn')}>
            <Ionicons name="mail" size={24} color={Colors.blue} />
            <Text style={s.contactTxt}>Email</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.contactCard} onPress={() => Linking.openURL('tel:+221770000000')}>
            <Ionicons name="call" size={24} color={Colors.secondary} />
            <Text style={s.contactTxt}>Appeler</Text>
          </TouchableOpacity>
        </View>
        <Text style={s.faqTitle}>Questions fréquentes</Text>
        {FAQ.map((f, i) => (
          <View key={i} style={s.faqCard}>
            <Text style={s.faqQ}>{f.q}</Text>
            <Text style={s.faqA}>{f.a}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 24, borderBottomLeftRadius: 32, borderBottomRightRadius: 32, ...Shadows.orange },
  h1: { color: 'white', fontSize: 26, fontWeight: '600' },
  sub: { color: 'rgba(255,255,255,0.8)', fontSize: 14, fontWeight: '500', marginTop: 4 },
  scroll: { flex: 1 },
  scrollInner: { padding: 20, paddingBottom: 40 },
  contactRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  contactCard: { flex: 1, backgroundColor: Colors.card, borderRadius: Radius.lg, padding: 16, alignItems: 'center', gap: 8, ...Shadows.sm, borderWidth: 1, borderColor: Colors.border },
  contactTxt: { fontSize: 13, fontWeight: '600', color: Colors.text },
  faqTitle: { fontSize: 18, fontWeight: '600', color: Colors.text, marginBottom: 12 },
  faqCard: { backgroundColor: Colors.card, borderRadius: Radius.lg, padding: 16, marginBottom: 10, ...Shadows.sm, borderWidth: 1, borderColor: Colors.border },
  faqQ: { fontSize: 14, fontWeight: '600', color: Colors.text, marginBottom: 6 },
  faqA: { fontSize: 13, color: Colors.mutedDark, fontWeight: '500', lineHeight: 20 },
});
