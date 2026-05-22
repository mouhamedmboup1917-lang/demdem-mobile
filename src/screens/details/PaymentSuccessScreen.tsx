import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius, Shadows } from '../../config/theme';

export default function PaymentSuccessScreen() {
  const nav = useNavigation();

  const handleDone = () => {
    nav.navigate('MainTabs' as any);
  };

  return (
    <View style={s.root}>
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.bg}>
        <View style={s.card}>
          <View style={s.iconWrap}>
            <View style={s.iconInner}>
              <Ionicons name="checkmark" size={60} color={Colors.primary} />
            </View>
          </View>
          
          <Text style={s.title}>Paiement réussi !</Text>
          <Text style={s.subtitle}>Votre place a été confirmée pour le trajet. Le conducteur a été notifié.</Text>
          
          <View style={s.receipt}>
            <View style={s.row}><Text style={s.label}>Trajet</Text><Text style={s.value}>Dakar - Thiès</Text></View>
            <View style={s.divider} />
            <View style={s.row}><Text style={s.label}>Montant</Text><Text style={s.value}>3 500 CFA</Text></View>
            <View style={s.divider} />
            <View style={s.row}><Text style={s.label}>N° Réservation</Text><Text style={s.value}>#RES-0921A</Text></View>
          </View>

          <TouchableOpacity activeOpacity={0.8} onPress={handleDone} style={s.btn}>
            <Text style={s.btnTxt}>Retour à l'accueil</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  bg: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  card: { backgroundColor: Colors.card, width: '100%', borderRadius: Radius.xl, padding: 30, alignItems: 'center', ...Shadows.lg },
  iconWrap: { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.primaryBg, justifyContent: 'center', alignItems: 'center', marginBottom: 24, marginTop: -80, borderWidth: 8, borderColor: Colors.card },
  iconInner: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#dcfce7', justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '700', color: Colors.text, marginBottom: 12 },
  subtitle: { fontSize: 14, color: Colors.mutedDark, textAlign: 'center', lineHeight: 20, marginBottom: 30 },
  receipt: { width: '100%', backgroundColor: '#f8fafc', borderRadius: Radius.lg, padding: 20, marginBottom: 30, borderWidth: 1, borderColor: Colors.border },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontSize: 13, color: Colors.mutedDark, fontWeight: '500' },
  value: { fontSize: 14, fontWeight: '600', color: Colors.text },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: 12, borderStyle: 'dashed' },
  btn: { backgroundColor: Colors.primary, width: '100%', padding: 16, borderRadius: Radius.lg, alignItems: 'center' },
  btnTxt: { color: 'white', fontSize: 16, fontWeight: '600' },
});
