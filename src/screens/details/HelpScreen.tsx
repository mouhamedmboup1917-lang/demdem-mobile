/**
 * HelpScreen – DemDem Mobile
 * Portage de HelpScreen.jsx (demdem-app)
 */

import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView,
  TextInput, Platform, Linking, Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius, Shadows } from '../../config/theme';

const FAQS = [
  { q: 'Comment réserver un trajet ?', a: 'Recherchez votre destination, sélectionnez un trajet et payez via votre portefeuille DemDem.' },
  { q: 'Comment devenir conducteur ?', a: 'Accédez à votre profil, vérifiez votre identité et votre permis, puis enregistrez votre véhicule et publiez votre premier trajet.' },
  { q: 'Comment annuler une réservation ?', a: 'Allez dans Mes Trajets, sélectionnez le trajet et appuyez sur Annuler. Les remboursements sont effectués sous 24h.' },
  { q: 'Quels sont les modes de paiement ?', a: 'Nous utilisons un portefeuille intégré. Rechargez-le via Orange Money, Wave ou virement.' },
  { q: 'Comment contacter le chauffeur ?', a: 'Après confirmation de votre réservation, appuyez sur le bouton WhatsApp sur la page du trajet pour contacter directement le conducteur.' },
];

const CONTACTS = [
  { icon: 'logo-whatsapp' as const, label: 'WhatsApp', sub: 'Réponse immédiate', color: '#064e3b', bg: '#dcfce7', onPress: () => Linking.openURL('https://wa.me/221000000') },
  { icon: 'mail' as const, label: 'Email', sub: 'support@demdem.sn', color: Colors.primary, bg: '#fff7ed', onPress: () => Linking.openURL('mailto:support@demdem.sn') },
  { icon: 'call' as const, label: 'Appeler', sub: '+221 00 00 00', color: Colors.blue, bg: Colors.blueBg, onPress: () => Linking.openURL('tel:+221000000') },
];

export default function HelpScreen() {
  const nav = useNavigation();
  const [search, setSearch] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const filteredFaqs = FAQS.filter(
    (f) =>
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      {/* Hero Header */}
      <View style={styles.header}>
        <View style={styles.decorCircle} />
        <TouchableOpacity style={styles.backBtn} onPress={() => nav.goBack()}>
          <Ionicons name="chevron-back" size={20} color={Colors.primary} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <View style={styles.headsetIcon}>
            <Ionicons name="headset" size={32} color="white" />
          </View>
          <Text style={styles.headerTitle}>Comment pouvons-nous vous aider ?</Text>
          <Text style={styles.headerSub}>Notre équipe répond généralement en 5 minutes.</Text>
        </View>
        {/* Search bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={16} color="white" style={{ marginRight: 8 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Chercher de l'aide..."
            placeholderTextColor="rgba(255,255,255,0.6)"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close" size={16} color="rgba(255,255,255,0.8)" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        {/* Contacts */}
        <Text style={styles.sectionTitle}>Contacter le support</Text>
        <View style={styles.contactRow}>
          {CONTACTS.map((c) => (
            <TouchableOpacity key={c.label} style={styles.contactCard} onPress={c.onPress} activeOpacity={0.8}>
              <View style={[styles.contactIcon, { backgroundColor: c.bg }]}>
                <Ionicons name={c.icon} size={22} color={c.color} />
              </View>
              <Text style={styles.contactLabel}>{c.label}</Text>
              <Text style={styles.contactSub} numberOfLines={1}>{c.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* FAQ */}
        <Text style={[styles.sectionTitle, { marginTop: 28 }]}>Questions fréquentes</Text>
        <View style={styles.faqCard}>
          {filteredFaqs.length === 0 ? (
            <View style={{ padding: 32, alignItems: 'center' }}>
              <Ionicons name="sad-outline" size={32} color={Colors.muted} style={{ marginBottom: 12 }} />
              <Text style={{ color: Colors.mutedDark, fontWeight: '600', fontSize: 14 }}>
                Aucune réponse trouvée pour "{search}"
              </Text>
            </View>
          ) : (
            filteredFaqs.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <View key={f.q} style={i < filteredFaqs.length - 1 ? styles.faqBorder : undefined}>
                  <TouchableOpacity
                    style={styles.faqRow}
                    onPress={() => setOpenFaq(isOpen ? null : i)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.faqQ, isOpen && { color: Colors.primary }]}>{f.q}</Text>
                    <Ionicons
                      name={isOpen ? 'chevron-up' : 'chevron-down'}
                      size={16}
                      color={isOpen ? Colors.primary : Colors.muted}
                    />
                  </TouchableOpacity>
                  {isOpen && (
                    <Text style={styles.faqA}>{f.a}</Text>
                  )}
                </View>
              );
            })
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 56 : 32,
    paddingBottom: 28,
    borderBottomLeftRadius: 32, borderBottomRightRadius: 32,
    overflow: 'hidden',
    ...Shadows.orange,
  },
  decorCircle: {
    position: 'absolute', right: -60, top: -60,
    width: 250, height: 250, borderRadius: 125,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  backBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: Colors.card, alignItems: 'center', justifyContent: 'center',
    marginBottom: 16,
  },
  headerCenter: { alignItems: 'center', marginBottom: 20 },
  headsetIcon: {
    width: 68, height: 68, borderRadius: 34,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
    borderWidth: 2, borderColor: 'rgba(255,255,255,0.4)',
  },
  headerTitle: { color: 'white', fontSize: 20, fontWeight: '600', textAlign: 'center', marginBottom: 6 },
  headerSub: { color: 'rgba(255,255,255,0.85)', fontSize: 13, textAlign: 'center' },
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: Radius.md, paddingHorizontal: 14, paddingVertical: 12,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)',
  },
  searchInput: { flex: 1, color: 'white', fontSize: 15, fontWeight: '500' },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: Colors.text, marginBottom: 14 },
  contactRow: { flexDirection: 'row', gap: 12 },
  contactCard: {
    flex: 1, backgroundColor: Colors.card, borderRadius: Radius.lg,
    padding: 14, alignItems: 'center', ...Shadows.sm,
    borderWidth: 1, borderColor: Colors.border,
  },
  contactIcon: {
    width: 44, height: 44, borderRadius: Radius.md,
    alignItems: 'center', justifyContent: 'center', marginBottom: 10,
  },
  contactLabel: { fontSize: 13, fontWeight: '600', color: Colors.text, marginBottom: 3 },
  contactSub: { fontSize: 11, color: Colors.mutedDark, fontWeight: '600', textAlign: 'center' },
  faqCard: {
    backgroundColor: Colors.card, borderRadius: Radius.lg,
    paddingHorizontal: 20, ...Shadows.sm,
    borderWidth: 1, borderColor: Colors.border, overflow: 'hidden',
  },
  faqBorder: { borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  faqRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: 18,
  },
  faqQ: { flex: 1, fontSize: 14, fontWeight: '600', color: Colors.text, paddingRight: 12, lineHeight: 20 },
  faqA: {
    fontSize: 13, color: Colors.mutedDark, lineHeight: 20,
    paddingBottom: 16, fontWeight: '500',
  },
});
