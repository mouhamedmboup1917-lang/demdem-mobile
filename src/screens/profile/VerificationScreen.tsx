import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius, Shadows } from '../../config/theme';

export default function VerificationScreen() {
  const nav = useNavigation();

  return (
    <View style={s.root}>
      {/* Header */}
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={20} color="white" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Vérification (KYC)</Text>
        <View style={{ width: 44 }} />
      </LinearGradient>

      <ScrollView style={s.scroll} contentContainerStyle={s.inner}>
        <View style={s.infoBox}>
          <Ionicons name="information-circle" size={24} color={Colors.primary} />
          <Text style={s.infoTxt}>Pour garantir la sécurité de tous, nous devons vérifier votre identité avant que vous puissiez proposer des trajets.</Text>
        </View>

        <View style={s.stepCard}>
          <View style={s.stepHeader}>
            <View style={[s.stepNum, { backgroundColor: Colors.primary }]}><Text style={s.stepNumTxt}>1</Text></View>
            <Text style={s.stepTitle}>Pièce d'identité</Text>
          </View>
          <Text style={s.stepSub}>Carte Nationale d'Identité ou Passeport</Text>
          <TouchableOpacity style={s.uploadBtn} activeOpacity={0.8}>
            <Ionicons name="camera" size={24} color={Colors.mutedDark} />
            <Text style={s.uploadTxt}>Scanner ma pièce d'identité</Text>
          </TouchableOpacity>
        </View>

        <View style={s.stepCard}>
          <View style={s.stepHeader}>
            <View style={[s.stepNum, { backgroundColor: Colors.border }]}><Text style={[s.stepNumTxt, { color: Colors.mutedDark }]}>2</Text></View>
            <Text style={s.stepTitle}>Permis de conduire</Text>
          </View>
          <Text style={s.stepSub}>Recto et verso de votre permis valide</Text>
          <TouchableOpacity style={s.uploadBtn} activeOpacity={0.8}>
            <Ionicons name="document-text" size={24} color={Colors.mutedDark} />
            <Text style={s.uploadTxt}>Ajouter mon permis</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={s.bottom}>
        <TouchableOpacity activeOpacity={0.8}>
          <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.submitBtn}>
            <Text style={s.submitTxt}>Soumettre pour vérification</Text>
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
  infoBox: { flexDirection: 'row', backgroundColor: Colors.primaryBg, padding: 16, borderRadius: Radius.lg, alignItems: 'center', gap: 12 },
  infoTxt: { flex: 1, color: Colors.primaryDark, fontSize: 13, fontWeight: '500', lineHeight: 20 },
  stepCard: { backgroundColor: Colors.card, padding: 20, borderRadius: Radius.xl, ...Shadows.sm, borderWidth: 1, borderColor: Colors.border },
  stepHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8 },
  stepNum: { width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  stepNumTxt: { color: 'white', fontSize: 14, fontWeight: '700' },
  stepTitle: { fontSize: 16, fontWeight: '600', color: Colors.text },
  stepSub: { fontSize: 13, color: Colors.mutedDark, marginLeft: 40, marginBottom: 16 },
  uploadBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 16, borderRadius: Radius.lg, backgroundColor: '#f8fafc', borderWidth: 1, borderColor: Colors.border, borderStyle: 'dashed' },
  uploadTxt: { fontSize: 14, fontWeight: '500', color: Colors.text },
  bottom: { padding: 20, backgroundColor: Colors.card, borderTopWidth: 1, borderTopColor: Colors.border },
  submitBtn: { padding: 16, borderRadius: Radius.lg, alignItems: 'center' },
  submitTxt: { color: 'white', fontSize: 16, fontWeight: '600' },
});
