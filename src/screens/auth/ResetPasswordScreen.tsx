/**
 * ResetPasswordScreen – DemDem Mobile
 * Portage de ResetPasswordScreen.jsx (demdem-app)
 */

import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../models/types';
import { Colors, Radius, Shadows } from '../../config/theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function ResetPasswordScreen() {
  const nav = useNavigation<Nav>();
  const [pass1, setPass1] = useState('');
  const [pass2, setPass2] = useState('');
  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);
  const [loading, setLoading] = useState(false);

  const mismatch = pass1.length > 0 && pass2.length > 0 && pass1 !== pass2;
  const valid = pass1.length >= 6 && pass1 === pass2;

  const handleSubmit = () => {
    if (!valid) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      nav.navigate('ResetSuccess');
    }, 1200);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header gradient */}
      <View style={styles.header}>
        <View style={styles.decorCircle} />
        <TouchableOpacity style={styles.backBtn} onPress={() => nav.goBack()}>
          <Ionicons name="chevron-back" size={20} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Nouveau mot de passe</Text>
        <Text style={styles.subtitle}>
          Définissez un nouveau mot de passe fort pour sécuriser votre compte.
        </Text>
      </View>

      {/* Card */}
      <ScrollView style={styles.card} contentContainerStyle={{ padding: 24, paddingBottom: 40 }}>
        {/* Champ 1 */}
        <Text style={styles.label}>NOUVEAU MOT DE PASSE</Text>
        <View style={styles.inputRow}>
          <Ionicons name="lock-closed" size={18} color={Colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            secureTextEntry={!show1}
            placeholder="••••••••"
            placeholderTextColor={Colors.muted}
            value={pass1}
            onChangeText={setPass1}
          />
          <TouchableOpacity onPress={() => setShow1(!show1)}>
            <Ionicons name={show1 ? 'eye-off' : 'eye'} size={18} color={Colors.muted} />
          </TouchableOpacity>
        </View>

        {/* Champ 2 */}
        <Text style={[styles.label, { marginTop: 20 }]}>CONFIRMER LE MOT DE PASSE</Text>
        <View style={[styles.inputRow, mismatch && { borderColor: Colors.red }]}>
          <Ionicons name="lock-closed" size={18} color={Colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            secureTextEntry={!show2}
            placeholder="••••••••"
            placeholderTextColor={Colors.muted}
            value={pass2}
            onChangeText={setPass2}
          />
          <TouchableOpacity onPress={() => setShow2(!show2)}>
            <Ionicons name={show2 ? 'eye-off' : 'eye'} size={18} color={Colors.muted} />
          </TouchableOpacity>
        </View>
        {mismatch && (
          <Text style={styles.errorText}>Les mots de passe ne correspondent pas</Text>
        )}

        {/* Submit */}
        <TouchableOpacity
          style={[styles.btn, !valid && { opacity: 0.6 }]}
          onPress={handleSubmit}
          disabled={!valid || loading}
          activeOpacity={0.85}
        >
          {loading
            ? <ActivityIndicator color="white" />
            : <Text style={styles.btnText}>Réinitialiser</Text>
          }
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 56 : 36,
    paddingBottom: 48,
    overflow: 'hidden',
  },
  decorCircle: {
    position: 'absolute', right: -40, top: -40,
    width: 160, height: 160, borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 16,
  },
  title: { color: 'white', fontSize: 26, fontWeight: '600', marginBottom: 8, letterSpacing: -0.5 },
  subtitle: { color: 'rgba(255,255,255,0.9)', fontSize: 14, lineHeight: 20 },
  card: {
    flex: 1, backgroundColor: Colors.card,
    borderTopLeftRadius: 24, borderTopRightRadius: 24,
    marginTop: -24,
    ...Shadows.md,
  },
  label: {
    fontSize: 12, fontWeight: '600', color: Colors.textSecondary,
    marginBottom: 8, letterSpacing: 0.5,
  },
  inputRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.input, borderRadius: Radius.md,
    borderWidth: 1.5, borderColor: Colors.border,
    paddingHorizontal: 14, paddingVertical: 2,
  },
  inputIcon: { marginRight: 10 },
  input: {
    flex: 1, fontSize: 15, color: Colors.text,
    paddingVertical: 12,
  },
  errorText: { color: Colors.red, fontSize: 13, marginTop: 6, marginLeft: 4, fontWeight: '500' },
  btn: {
    marginTop: 32, backgroundColor: Colors.primary,
    borderRadius: Radius.lg, paddingVertical: 16,
    alignItems: 'center', ...Shadows.orange,
  },
  btnText: { color: 'white', fontSize: 16, fontWeight: '600' },
});
