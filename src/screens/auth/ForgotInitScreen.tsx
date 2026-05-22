import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius } from '../../config/theme';

export default function ForgotInitScreen() {
  const nav = useNavigation();
  const [phone, setPhone] = useState('');

  const handleSend = () => {
    // Logic to send reset code
    nav.navigate('Otp' as any, { phone });
  };

  return (
    <View style={s.root}>
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={20} color="white" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Mot de passe oublié</Text>
        <View style={{ width: 44 }} />
      </LinearGradient>

      <View style={s.inner}>
        <View style={s.iconWrap}>
          <Ionicons name="lock-open" size={40} color={Colors.primary} />
        </View>
        <Text style={s.title}>Réinitialisation</Text>
        <Text style={s.subtitle}>Entrez votre numéro de téléphone pour recevoir un code de réinitialisation.</Text>

        <View style={s.inputWrap}>
          <Ionicons name="call" size={20} color={Colors.muted} style={s.inputIcon} />
          <TextInput
            style={s.input}
            placeholder="+221 77 000 00 00"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholderTextColor={Colors.muted}
          />
        </View>

        <TouchableOpacity activeOpacity={0.8} onPress={handleSend} style={s.btnWrap}>
          <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.submitBtn}>
            <Text style={s.submitTxt}>Envoyer le code</Text>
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
  iconWrap: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.primaryBg, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 24, fontWeight: '700', color: Colors.text, marginBottom: 8 },
  subtitle: { fontSize: 14, color: Colors.mutedDark, textAlign: 'center', marginBottom: 40, lineHeight: 22 },
  inputWrap: { width: '100%', position: 'relative', justifyContent: 'center', marginBottom: 30 },
  inputIcon: { position: 'absolute', left: 16, zIndex: 1 },
  input: { backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.lg, padding: 16, paddingLeft: 46, fontSize: 16, color: Colors.text },
  btnWrap: { width: '100%' },
  submitBtn: { padding: 16, borderRadius: Radius.lg, alignItems: 'center', width: '100%' },
  submitTxt: { color: 'white', fontSize: 16, fontWeight: '600' },
});
