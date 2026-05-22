/**
 * DemDem Mobile – Login Screen
 * Consomme /auth/login du backend existant
 */
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Radius, Shadows } from '../../config/theme';
import { useAuthStore } from '../../store/authStore';
import type { RootStackParamList } from '../../models/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function LoginScreen() {
  const nav = useNavigation<Nav>();
  const { login, isLoading, error, clearError } = useAuthStore();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  const handleLogin = async () => {
    clearError();
    if (!phone || !password) return;
    await login(phone, password);
  };

  return (
    <KeyboardAvoidingView style={s.root} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.header}>
        <View style={s.logoBox}><Ionicons name="car-sport" size={24} color="white" /></View>
        <Text style={s.h1}>Bon retour !</Text>
        <Text style={s.sub}>Ravi de vous revoir parmi nous</Text>
      </LinearGradient>

      <ScrollView style={s.body} contentContainerStyle={s.bodyInner} keyboardShouldPersistTaps="handled">
        <View style={s.card}>
          {error && <View style={s.err}><Ionicons name="warning" size={16} color={Colors.red} /><Text style={s.errTxt}>{error}</Text></View>}
          <Text style={s.label}>Numéro de téléphone</Text>
          <View style={s.inputWrap}><Ionicons name="call" size={18} color={Colors.muted} style={s.ico} /><TextInput style={s.input} value={phone} onChangeText={setPhone} placeholder="+221 77 00 00 00" placeholderTextColor={Colors.muted} keyboardType="phone-pad" /></View>
          <Text style={s.label}>Mot de passe</Text>
          <View style={s.inputWrap}><Ionicons name="lock-closed" size={18} color={Colors.muted} style={s.ico} /><TextInput style={s.input} value={password} onChangeText={setPassword} placeholder="••••••••" placeholderTextColor={Colors.muted} secureTextEntry={!showPwd} /><TouchableOpacity onPress={() => setShowPwd(!showPwd)} style={s.eye}><Ionicons name={showPwd ? 'eye-off' : 'eye'} size={20} color={Colors.muted} /></TouchableOpacity></View>
          <TouchableOpacity style={s.forgot} onPress={() => nav.navigate('ForgotInit' as any)}>
            <Text style={s.forgotTxt}>Mot de passe oublié ?</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleLogin} disabled={isLoading} activeOpacity={0.8}>
            <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.btn}>{isLoading ? <ActivityIndicator color="white" /> : <><Text style={s.btnTxt}>Se connecter</Text><Ionicons name="arrow-forward" size={18} color="white" /></>}</LinearGradient>
          </TouchableOpacity>
        </View>
        <View style={s.divRow}><View style={s.divLine} /><Text style={s.divTxt}>ou continuer avec</Text><View style={s.divLine} /></View>
        <View style={s.socRow}>
          <TouchableOpacity style={[s.socBtn, { backgroundColor: 'white', borderWidth: 1, borderColor: Colors.border }]}><Ionicons name="logo-google" size={20} color={Colors.textSecondary} /><Text style={[s.socTxt, { color: Colors.textSecondary }]}>Google</Text></TouchableOpacity>
          <TouchableOpacity style={[s.socBtn, { backgroundColor: Colors.facebook }]}><Ionicons name="logo-facebook" size={20} color="white" /><Text style={[s.socTxt, { color: 'white' }]}>Facebook</Text></TouchableOpacity>
        </View>
        <View style={s.regRow}><Text style={s.regTxt}>Pas encore de compte ? </Text><TouchableOpacity onPress={() => nav.navigate('Register')}><Text style={s.regLink}>S'inscrire</Text></TouchableOpacity></View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.card },
  header: { paddingTop: 60, paddingBottom: 48, paddingHorizontal: 24, borderBottomLeftRadius: 32, borderBottomRightRadius: 32, ...Shadows.orange },
  logoBox: { width: 52, height: 52, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.25)', justifyContent: 'center', alignItems: 'center', marginBottom: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)' },
  h1: { color: 'white', fontSize: 28, fontWeight: '600', letterSpacing: -1, marginBottom: 4 },
  sub: { color: 'rgba(255,255,255,0.9)', fontSize: 16, fontWeight: '500' },
  body: { flex: 1, marginTop: -24, zIndex: 2 },
  bodyInner: { padding: 24, paddingBottom: 40 },
  card: { backgroundColor: Colors.card, borderRadius: Radius.xl, padding: 20, ...Shadows.md, gap: 12 },
  err: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: Colors.redBg, padding: 12, borderRadius: Radius.md },
  errTxt: { color: Colors.red, fontSize: 13, fontWeight: '500', flex: 1 },
  label: { fontSize: 14, fontWeight: '500', color: Colors.textSecondary },
  inputWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8FAFC', borderRadius: Radius.lg, height: 52, borderWidth: 1, borderColor: 'transparent' },
  ico: { marginLeft: 14, marginRight: 8 },
  input: { flex: 1, fontSize: 16, fontWeight: '500', color: Colors.text },
  eye: { padding: 12 },
  forgot: { alignItems: 'flex-end' },
  forgotTxt: { color: Colors.primary, fontSize: 14, fontWeight: '500' },
  btn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 16, borderRadius: Radius.lg, ...Shadows.orange },
  btnTxt: { color: 'white', fontSize: 16, fontWeight: '600' },
  divRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 20 },
  divLine: { flex: 1, height: 1, backgroundColor: Colors.border },
  divTxt: { fontSize: 11, fontWeight: '600', color: Colors.mutedDark },
  socRow: { flexDirection: 'row', gap: 12 },
  socBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, borderRadius: Radius.lg, ...Shadows.sm },
  socTxt: { fontSize: 15, fontWeight: '500' },
  regRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  regTxt: { fontSize: 15, color: Colors.mutedDark },
  regLink: { fontSize: 15, fontWeight: '600', color: Colors.primary },
});
