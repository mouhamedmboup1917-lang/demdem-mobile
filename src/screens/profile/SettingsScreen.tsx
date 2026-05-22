import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius, Shadows } from '../../config/theme';
import { useAuthStore } from '../../store/authStore';

export default function SettingsScreen() {
  const nav = useNavigation();
  const logout = useAuthStore((s) => s.logout);
  const [notifications, setNotifications] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);

  const handleLogout = async () => {
    await logout();
    // La navigation se fera automatiquement via l'état isLoggedIn dans AppNavigator
  };

  return (
    <View style={s.root}>
      {/* Header */}
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={20} color="white" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Paramètres</Text>
        <View style={{ width: 44 }} />
      </LinearGradient>

      <ScrollView style={s.scroll} contentContainerStyle={s.inner}>
        {/* Section: Préférences */}
        <Text style={s.sectionTitle}>Préférences</Text>
        <View style={s.card}>
          <View style={s.row}>
            <View style={s.rowLeft}>
              <View style={[s.iconBox, { backgroundColor: '#E0F2FE' }]}>
                <Ionicons name="notifications" size={18} color="#0284C7" />
              </View>
              <Text style={s.rowText}>Notifications Push</Text>
            </View>
            <Switch value={notifications} onValueChange={setNotifications} trackColor={{ true: Colors.primary }} />
          </View>
          <View style={s.divider} />
          <View style={s.row}>
            <View style={s.rowLeft}>
              <View style={[s.iconBox, { backgroundColor: '#F1F5F9' }]}>
                <Ionicons name="moon" size={18} color="#475569" />
              </View>
              <Text style={s.rowText}>Mode Sombre</Text>
            </View>
            <Switch value={darkMode} onValueChange={setDarkMode} trackColor={{ true: Colors.primary }} />
          </View>
        </View>

        {/* Section: Sécurité */}
        <Text style={s.sectionTitle}>Sécurité</Text>
        <View style={s.card}>
          <TouchableOpacity style={s.row} activeOpacity={0.7}>
            <View style={s.rowLeft}>
              <View style={[s.iconBox, { backgroundColor: '#FEF3C7' }]}>
                <Ionicons name="lock-closed" size={18} color="#D97706" />
              </View>
              <Text style={s.rowText}>Changer le mot de passe</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.muted} />
          </TouchableOpacity>
          <View style={s.divider} />
          <TouchableOpacity style={s.row} activeOpacity={0.7}>
            <View style={s.rowLeft}>
              <View style={[s.iconBox, { backgroundColor: '#FEE2E2' }]}>
                <Ionicons name="shield-checkmark" size={18} color="#DC2626" />
              </View>
              <Text style={s.rowText}>Double authentification</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.muted} />
          </TouchableOpacity>
        </View>

        {/* Section: Danger */}
        <Text style={s.sectionTitle}>Zone de danger</Text>
        <View style={s.card}>
          <TouchableOpacity style={s.row} activeOpacity={0.7} onPress={handleLogout}>
            <View style={s.rowLeft}>
              <View style={[s.iconBox, { backgroundColor: '#FEE2E2' }]}>
                <Ionicons name="log-out" size={18} color="#DC2626" />
              </View>
              <Text style={[s.rowText, { color: '#DC2626' }]}>Se déconnecter</Text>
            </View>
          </TouchableOpacity>
          <View style={s.divider} />
          <TouchableOpacity style={s.row} activeOpacity={0.7}>
            <View style={s.rowLeft}>
              <View style={[s.iconBox, { backgroundColor: '#FEE2E2' }]}>
                <Ionicons name="trash" size={18} color="#DC2626" />
              </View>
              <Text style={[s.rowText, { color: '#DC2626' }]}>Supprimer le compte</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 52, paddingHorizontal: 20, paddingBottom: 20, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  backBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '600' },
  scroll: { flex: 1 },
  inner: { padding: 20, gap: 16, paddingBottom: 60 },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: Colors.mutedDark, marginLeft: 4, marginTop: 8 },
  card: { backgroundColor: Colors.card, borderRadius: Radius.xl, padding: 8, ...Shadows.sm, borderWidth: 1, borderColor: Colors.border },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12 },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBox: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  rowText: { fontSize: 16, fontWeight: '500', color: Colors.text },
  divider: { height: 1, backgroundColor: Colors.borderLight, marginLeft: 60 },
});
