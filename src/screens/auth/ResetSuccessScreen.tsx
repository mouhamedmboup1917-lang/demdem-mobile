/**
 * ResetSuccessScreen – DemDem Mobile
 * Portage de ResetSuccessScreen.jsx (demdem-app)
 */

import React, { useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../models/types';
import { Colors, Radius, Shadows } from '../../config/theme';
import { Ionicons } from '@expo/vector-icons';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function ResetSuccessScreen() {
  const nav = useNavigation<Nav>();

  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const slideY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, damping: 14, stiffness: 200 }),
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 350, useNativeDriver: true }),
        Animated.timing(slideY, { toValue: 0, duration: 350, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* Icône animée */}
      <Animated.View style={[styles.iconWrap, { transform: [{ scale }] }]}>
        <Ionicons name="checkmark" size={56} color="#B48C40" />
      </Animated.View>

      {/* Textes */}
      <Animated.View style={{ opacity, transform: [{ translateY: slideY }], alignItems: 'center' }}>
        <Text style={styles.title}>Mot de passe modifié</Text>
        <Text style={styles.subtitle}>
          Votre mot de passe a été réinitialisé avec succès.{'\n'}Vous pouvez maintenant vous connecter.
        </Text>
      </Animated.View>

      {/* Bouton */}
      <Animated.View style={{ opacity, transform: [{ translateY: slideY }], width: '100%' }}>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => nav.navigate('Login')}
          activeOpacity={0.85}
        >
          <Text style={styles.btnText}>Retour à la connexion</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: Colors.background,
    alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: 32,
  },
  iconWrap: {
    width: 120, height: 120, borderRadius: 60,
    backgroundColor: '#FDFBF7',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 32,
    borderWidth: 1, borderColor: '#e4ddd1',
    ...Shadows.md,
  },
  title: {
    fontSize: 26, fontWeight: '600', color: Colors.text,
    textAlign: 'center', letterSpacing: -0.5, marginBottom: 12,
  },
  subtitle: {
    fontSize: 14, color: Colors.muted, textAlign: 'center',
    lineHeight: 22, marginBottom: 48, fontWeight: '500',
  },
  btn: {
    backgroundColor: Colors.primary, borderRadius: Radius.lg,
    paddingVertical: 16, alignItems: 'center', ...Shadows.orange,
  },
  btnText: { color: 'white', fontSize: 16, fontWeight: '600' },
});
