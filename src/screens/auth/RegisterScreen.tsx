/**
 * DemDem Mobile – Register Screen
 * Consomme /auth/register du backend existant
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

export default function RegisterScreen() {
  const nav = useNavigation<Nav>();
  const { register, isLoading, error, clearError } = useAuthStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  const handleRegister = async () => {
    clearError();
    if (!name || !phone || !password) return;
    await register(phone, password, name);
  };

  return (
    <KeyboardAvoidingView style={s.root} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={s.backBtn}><Ionicons name="chevron-back" size={22} color="white" /></TouchableOpacity>
        <Text style={s.h1}>Créer un compte</Text>
        <Text style={s.sub}>Rejoignez la communauté DemDem</Text>
      </LinearGradient>

      <ScrollView style={s.body} contentContainerStyle={s.bodyInner} keyboardShouldPersistTaps="handled">
        <View style={s.card}>
          {error && <View style={s.err}><Ionicons name="warning" size={16} color={Colors.red} /><Text style={s.errTxt}>{error}</Text></View>}
          <Text style={s.label}>Nom complet</Text>
          <View style={s.inputWrap}><Ionicons name="person" size={18} color={Colors.muted} style={s.ico} /><TextInput style={s.input} value={name} onChangeText={setName} placeholder="Ex: Jean Kouassi" placeholderTextColor={Colors.muted} /></View>
          <Text style={s.label}>Numéro de téléphone</Text>
          <View style={s.inputWrap}><Ionicons name="call" size={18} color={Colors.muted} style={s.ico} /><TextInput style={s.input} value={phone} onChangeText={setPhone} placeholder="+221 77 00 00 00" placeholderTextColor={Colors.muted} keyboardType="phone-pad" /></View>
          <Text style={s.label}>Mot de passe</Text>
          <View style={s.inputWrap}><Ionicons name="lock-closed" size={18} color={Colors.muted} style={s.ico} /><TextInput style={s.input} value={password} onChangeText={setPassword} placeholder="••••••••" placeholderTextColor={Colors.muted} secureTextEntry={!showPwd} /><TouchableOpacity onPress={() => setShowPwd(!showPwd)} style={s.eye}><Ionicons name={showPwd ? 'eye-off' : 'eye'} size={20} color={Colors.muted} /></TouchableOpacity></View>
          <TouchableOpacity onPress={handleRegister} disabled={isLoading} activeOpacity={0.8}>
            <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.btn}>{isLoading ? <ActivityIndicator color="white" /> : <><Text style={s.btnTxt}>Continuer</Text><Ionicons name="arrow-forward" size={18} color="white" /></>}</LinearGradient>
          </TouchableOpacity>
        </View>
        <View style={s.regRow}><Text style={s.regTxt}>Déjà inscrit ? </Text><TouchableOpacity onPress={() => nav.navigate('Login')}><Text style={s.regLink}>Se connecter</Text></TouchableOpacity></View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.card },
  header: { paddingTop: 60, paddingBottom: 48, paddingHorizontal: 24, borderBottomLeftRadius: 32, borderBottomRightRadius: 32, ...Shadows.orange },
  backBtn: { width: 40, height: 40, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' },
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
  btn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 16, borderRadius: Radius.lg, marginTop: 8, ...Shadows.orange },
  btnTxt: { color: 'white', fontSize: 16, fontWeight: '600' },
  regRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  regTxt: { fontSize: 15, color: Colors.mutedDark },
  regLink: { fontSize: 15, fontWeight: '600', color: Colors.primary },
});
