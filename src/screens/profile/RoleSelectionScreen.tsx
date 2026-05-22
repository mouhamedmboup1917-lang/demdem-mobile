import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius, Shadows } from '../../config/theme';
import { useAuthStore } from '../../store/authStore';

export default function RoleSelectionScreen() {
  const nav = useNavigation();
  const { updateRole, userRole } = useAuthStore();

  const handleSelectRole = async (role: 'passenger' | 'driver') => {
    await updateRole(role);
    nav.goBack();
  };

  return (
    <View style={s.root}>
      {/* Header */}
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={20} color="white" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Choisissez votre rôle</Text>
        <View style={{ width: 44 }} />
      </LinearGradient>

      <View style={s.inner}>
        <Text style={s.subtitle}>Comment souhaitez-vous utiliser DemDem aujourd'hui ? Vous pourrez toujours changer plus tard.</Text>

        <TouchableOpacity style={[s.roleCard, userRole === 'passenger' && s.activeCard]} activeOpacity={0.8} onPress={() => handleSelectRole('passenger')}>
          <View style={[s.iconBox, { backgroundColor: '#eff6ff' }]}>
            <Ionicons name="person" size={32} color="#3b82f6" />
          </View>
          <View style={s.roleInfo}>
            <Text style={s.roleTitle}>Passager</Text>
            <Text style={s.roleSub}>Je cherche un trajet pour me déplacer</Text>
          </View>
          {userRole === 'passenger' && <Ionicons name="checkmark-circle" size={24} color={Colors.primary} />}
        </TouchableOpacity>

        <TouchableOpacity style={[s.roleCard, userRole === 'driver' && s.activeCard]} activeOpacity={0.8} onPress={() => handleSelectRole('driver')}>
          <View style={[s.iconBox, { backgroundColor: '#fff7ed' }]}>
            <Ionicons name="car" size={32} color={Colors.primary} />
          </View>
          <View style={s.roleInfo}>
            <Text style={s.roleTitle}>Conducteur</Text>
            <Text style={s.roleSub}>Je propose des trajets et je gagne de l'argent</Text>
          </View>
          {userRole === 'driver' && <Ionicons name="checkmark-circle" size={24} color={Colors.primary} />}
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
  inner: { padding: 20, gap: 20, flex: 1, justifyContent: 'center', marginTop: -40 },
  subtitle: { fontSize: 15, color: Colors.mutedDark, textAlign: 'center', marginBottom: 20, lineHeight: 22 },
  roleCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.card, padding: 20, borderRadius: Radius.xl, ...Shadows.md, borderWidth: 2, borderColor: 'transparent' },
  activeCard: { borderColor: Colors.primary, backgroundColor: Colors.primaryBg },
  iconBox: { width: 64, height: 64, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  roleInfo: { flex: 1 },
  roleTitle: { fontSize: 18, fontWeight: '700', color: Colors.text, marginBottom: 4 },
  roleSub: { fontSize: 13, color: Colors.mutedDark, lineHeight: 18 },
});
