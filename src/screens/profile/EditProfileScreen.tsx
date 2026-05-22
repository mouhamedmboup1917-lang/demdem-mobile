/**
 * DemDem Mobile – Edit Profile Screen
 * Consomme /user/update du backend existant
 */
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius, Shadows } from '../../config/theme';
import { useAuthStore } from '../../store/authStore';

export default function EditProfileScreen() {
  const nav = useNavigation();
  const { userProfile, updateProfile, isLoading } = useAuthStore();
  const [firstName, setFirstName] = useState(userProfile?.first_name || '');
  const [lastName, setLastName] = useState(userProfile?.last_name || '');
  const [phone] = useState(userProfile?.phone || '');

  const handleSave = async () => {
    await updateProfile({ first_name: firstName, last_name: lastName });
    Alert.alert('Succès', 'Profil mis à jour avec succès');
    nav.goBack();
  };

  return (
    <View style={s.root}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={s.backBtn}><Ionicons name="chevron-back" size={22} color={Colors.text} /></TouchableOpacity>
        <Text style={s.title}>Éditer Profil</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView style={s.scroll} contentContainerStyle={s.inner} keyboardShouldPersistTaps="handled">
        <View style={s.avatarSection}>
          <View style={s.avatar}><Text style={s.avatarTxt}>{(firstName[0] || 'P').toUpperCase()}{(lastName[0] || 'A').toUpperCase()}</Text></View>
          <TouchableOpacity><Text style={s.changeTxt}>Changer la photo</Text></TouchableOpacity>
        </View>
        <View style={s.form}>
          <Text style={s.label}>Prénom</Text>
          <TextInput style={s.input} value={firstName} onChangeText={setFirstName} placeholder="Votre prénom" placeholderTextColor={Colors.muted} />
          <Text style={s.label}>Nom</Text>
          <TextInput style={s.input} value={lastName} onChangeText={setLastName} placeholder="Votre nom" placeholderTextColor={Colors.muted} />
          <Text style={s.label}>Téléphone</Text>
          <TextInput style={[s.input, s.inputDisabled]} value={phone} editable={false} />
        </View>
        <TouchableOpacity onPress={handleSave} disabled={isLoading} style={s.saveBtn} activeOpacity={0.8}>
          {isLoading ? <ActivityIndicator color="white" /> : <Text style={s.saveTxt}>Sauvegarder</Text>}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16, backgroundColor: Colors.card, borderBottomWidth: 1, borderBottomColor: Colors.border },
  backBtn: { width: 40, height: 40, borderRadius: 14, backgroundColor: Colors.background, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 18, fontWeight: '600', color: Colors.text },
  scroll: { flex: 1 },
  inner: { padding: 24, gap: 24 },
  avatarSection: { alignItems: 'center', gap: 12 },
  avatar: { width: 80, height: 80, borderRadius: 26, backgroundColor: '#6366f1', justifyContent: 'center', alignItems: 'center' },
  avatarTxt: { fontSize: 28, fontWeight: '600', color: 'white' },
  changeTxt: { color: Colors.primary, fontSize: 14, fontWeight: '600' },
  form: { gap: 12 },
  label: { fontSize: 14, fontWeight: '500', color: Colors.textSecondary },
  input: { backgroundColor: '#F8FAFC', borderRadius: Radius.lg, height: 52, paddingHorizontal: 16, fontSize: 16, fontWeight: '500', color: Colors.text, borderWidth: 1, borderColor: 'transparent' },
  inputDisabled: { backgroundColor: '#F1F5F9', color: Colors.muted },
  saveBtn: { backgroundColor: Colors.primary, borderRadius: Radius.lg, paddingVertical: 16, alignItems: 'center', ...Shadows.orange },
  saveTxt: { color: 'white', fontSize: 16, fontWeight: '600' },
});
