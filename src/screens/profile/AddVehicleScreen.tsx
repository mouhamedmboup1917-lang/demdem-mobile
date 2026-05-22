import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius, Shadows } from '../../config/theme';

export default function AddVehicleScreen() {
  const nav = useNavigation();
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [plate, setPlate] = useState('');

  const handleSave = () => {
    // Logique d'enregistrement du véhicule
    nav.goBack();
  };

  return (
    <View style={s.root}>
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={20} color="white" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Ajouter un véhicule</Text>
        <View style={{ width: 44 }} />
      </LinearGradient>

      <ScrollView style={s.scroll} contentContainerStyle={s.inner}>
        <View style={s.formGroup}>
          <Text style={s.label}>Marque</Text>
          <TextInput
            style={s.input}
            placeholder="Ex: Toyota"
            value={brand}
            onChangeText={setBrand}
            placeholderTextColor={Colors.muted}
          />
        </View>

        <View style={s.formGroup}>
          <Text style={s.label}>Modèle</Text>
          <TextInput
            style={s.input}
            placeholder="Ex: Corolla"
            value={model}
            onChangeText={setModel}
            placeholderTextColor={Colors.muted}
          />
        </View>

        <View style={s.formGroup}>
          <Text style={s.label}>Immatriculation</Text>
          <TextInput
            style={s.input}
            placeholder="Ex: DK-1234-AA"
            value={plate}
            onChangeText={setPlate}
            placeholderTextColor={Colors.muted}
            autoCapitalize="characters"
          />
        </View>
      </ScrollView>

      <View style={s.bottom}>
        <TouchableOpacity activeOpacity={0.8} onPress={handleSave}>
          <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.submitBtn}>
            <Text style={s.submitTxt}>Enregistrer le véhicule</Text>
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
  scroll: { flex: 1 },
  inner: { padding: 20, gap: 16 },
  formGroup: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: Colors.text, marginBottom: 8 },
  input: { backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.lg, padding: 14, fontSize: 16, color: Colors.text },
  bottom: { padding: 20, backgroundColor: Colors.card, borderTopWidth: 1, borderTopColor: Colors.border },
  submitBtn: { padding: 16, borderRadius: Radius.lg, alignItems: 'center' },
  submitTxt: { color: 'white', fontSize: 16, fontWeight: '600' },
});
