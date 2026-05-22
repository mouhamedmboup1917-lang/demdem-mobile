import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Colors, Radius } from '../../config/theme';
import type { RootStackParamList } from '../../models/types';

type Route = RouteProp<RootStackParamList, 'Otp'>;

export default function OtpScreen() {
  const nav = useNavigation();
  const route = useRoute<Route>();
  const [code, setCode] = useState('');
  const phone = route.params?.phone || '+221 77 000 00 00';

  const handleVerify = () => {
    // Navigate to RoleSelection after OTP verification for new users
    nav.navigate('RoleSelection' as any);
  };

  return (
    <View style={s.root}>
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={20} color="white" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Vérification OTP</Text>
        <View style={{ width: 44 }} />
      </LinearGradient>

      <View style={s.inner}>
        <Text style={s.title}>Entrez le code</Text>
        <Text style={s.subtitle}>Un code à 4 chiffres a été envoyé au {phone}</Text>

        <View style={s.inputWrap}>
          <TextInput
            style={s.input}
            placeholder="0000"
            value={code}
            onChangeText={setCode}
            keyboardType="number-pad"
            maxLength={4}
            autoFocus
          />
        </View>

        <TouchableOpacity style={s.resendBtn}>
          <Text style={s.resendTxt}>Renvoyer le code</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.8} onPress={handleVerify} style={s.btnWrap}>
          <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.submitBtn}>
            <Text style={s.submitTxt}>Vérifier</Text>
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
  inner: { padding: 24, flex: 1, alignItems: 'center', paddingTop: 40 },
  title: { fontSize: 24, fontWeight: '700', color: Colors.text, marginBottom: 8 },
  subtitle: { fontSize: 14, color: Colors.mutedDark, textAlign: 'center', marginBottom: 40 },
  inputWrap: { flexDirection: 'row', gap: 10, marginBottom: 30 },
  input: { backgroundColor: Colors.card, borderWidth: 2, borderColor: Colors.primary, borderRadius: Radius.lg, padding: 16, fontSize: 32, fontWeight: '700', color: Colors.text, textAlign: 'center', width: 140, letterSpacing: 8 },
  resendBtn: { marginBottom: 40 },
  resendTxt: { color: Colors.primary, fontSize: 15, fontWeight: '600' },
  btnWrap: { width: '100%' },
  submitBtn: { padding: 16, borderRadius: Radius.lg, alignItems: 'center', width: '100%' },
  submitTxt: { color: 'white', fontSize: 16, fontWeight: '600' },
});
