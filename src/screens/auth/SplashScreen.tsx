/**
 * DemDem Mobile – Splash Screen
 * Miroir de SplashScreen.jsx web
 */

import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography } from '../../config/theme';
import { useAuthStore } from '../../store/authStore';

export default function SplashScreen() {
  const loadSession = useAuthStore((s) => s.loadSession);
  const spinValue = new Animated.Value(0);
  const fadeValue = new Animated.Value(0);
  const scaleValue = new Animated.Value(0.8);

  useEffect(() => {
    // Animations
    Animated.parallel([
      Animated.timing(fadeValue, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleValue, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Load session after splash
    const timer = setTimeout(() => {
      loadSession();
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <LinearGradient
      colors={[Colors.primary, Colors.primaryDark, Colors.primaryDarker]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {/* Decorative circles */}
      <View style={[styles.circle, styles.circle1]} />
      <View style={[styles.circle, styles.circle2]} />
      <View style={[styles.circle, styles.circle3]} />

      <Animated.View style={[styles.content, { opacity: fadeValue, transform: [{ scale: scaleValue }] }]}>
        <View style={styles.logoBox}>
          <Text style={styles.logoIcon}>🚗</Text>
        </View>
        <Text style={styles.title}>DemDem</Text>
        <Text style={styles.subtitle}>Covoiturage Sénégal</Text>
      </Animated.View>

      <Animated.View style={[styles.loader, { transform: [{ rotate: spin }] }]} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  circle: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  circle1: { width: 300, height: 300, right: -80, top: -80 },
  circle2: { width: 200, height: 200, left: -60, bottom: -60 },
  circle3: { width: 120, height: 120, right: 40, bottom: 120 },
  content: {
    alignItems: 'center',
  },
  logoBox: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  logoIcon: {
    fontSize: 36,
  },
  title: {
    fontSize: Typography.sizes['4xl'],
    fontWeight: Typography.weights.bold,
    color: '#FFFFFF',
    letterSpacing: -1,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.medium,
    color: 'rgba(255,255,255,0.8)',
    letterSpacing: 0.5,
  },
  loader: {
    position: 'absolute',
    bottom: 80,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    borderTopColor: '#FFFFFF',
  },
});
