import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius, Shadows } from '../../config/theme';

export default function VehiclesScreen() {
  const nav = useNavigation();

  return (
    <View style={s.root}>
      {/* Header */}
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={20} color="white" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Mes Véhicules</Text>
        <View style={{ width: 44 }} />
      </LinearGradient>

      <ScrollView style={s.scroll} contentContainerStyle={s.inner}>
        {/* Liste des véhicules mockée pour l'instant */}
        <View style={s.vehicleCard}>
          <View style={s.vehicleImgBox}>
            <Ionicons name="car" size={40} color={Colors.primary} />
          </View>
          <View style={s.vehicleInfo}>
            <Text style={s.brand}>Toyota Corolla</Text>
            <Text style={s.plate}>DK-1234-AA</Text>
            <View style={s.tagsRow}>
              <View style={s.tag}><Text style={s.tagTxt}>Climatisé</Text></View>
              <View style={s.tag}><Text style={s.tagTxt}>4 places</Text></View>
            </View>
          </View>
          <TouchableOpacity style={s.deleteBtn}>
            <Ionicons name="trash" size={18} color="#dc2626" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={s.addBtn} activeOpacity={0.8} onPress={() => nav.navigate('AddVehicle' as any)}>
          <Ionicons name="add" size={24} color={Colors.primary} />
          <Text style={s.addTxt}>Ajouter un véhicule</Text>
        </TouchableOpacity>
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
  inner: { padding: 20, gap: 16 },
  vehicleCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.card, padding: 16, borderRadius: Radius.xl, ...Shadows.sm, borderWidth: 1, borderColor: Colors.border },
  vehicleImgBox: { width: 64, height: 64, borderRadius: 16, backgroundColor: Colors.primaryBg, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  vehicleInfo: { flex: 1 },
  brand: { fontSize: 16, fontWeight: '600', color: Colors.text },
  plate: { fontSize: 14, color: Colors.mutedDark, marginTop: 2, marginBottom: 8 },
  tagsRow: { flexDirection: 'row', gap: 6 },
  tag: { backgroundColor: '#f1f5f9', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  tagTxt: { fontSize: 10, fontWeight: '600', color: '#475569' },
  deleteBtn: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#fee2e2', justifyContent: 'center', alignItems: 'center', marginLeft: 10 },
  addBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 16, borderRadius: Radius.xl, borderWidth: 2, borderColor: Colors.primary, borderStyle: 'dashed', marginTop: 10 },
  addTxt: { fontSize: 16, fontWeight: '600', color: Colors.primary },
});
