/**
 * DemDem Mobile – Design System
 * 
 * Miroir exact du thème web (index.css)
 * Couleurs, typographie, espacements et ombres
 */

export const Colors = {
  // Brand
  primary: '#d97706',
  primaryDark: '#b45309',
  primaryDarker: '#78350f',
  primaryLight: 'rgba(217, 119, 6, 0.10)',
  primaryLight2: 'rgba(217, 119, 6, 0.18)',
  primaryBg: 'rgba(217, 119, 6, 0.05)',

  // Eco Green
  secondary: '#22c55e',
  secondaryLight: 'rgba(34, 197, 94, 0.12)',

  // Neutrals
  dark: '#1e293b',
  text: '#1e293b',
  textSecondary: '#334155',
  muted: '#94a3b8',
  mutedDark: '#64748b',
  border: '#e4ddd1',
  borderDark: '#cbd5e1',
  borderLight: 'rgba(228, 221, 209, 0.5)',

  // Backgrounds
  background: '#fdfbf7',
  card: '#ffffff',
  input: '#fdfbf7',

  // Accent Colors
  blue: '#3b82f6',
  blueBg: 'rgba(59, 130, 246, 0.10)',
  purple: '#8b5cf6',
  purpleBg: 'rgba(139, 92, 246, 0.10)',
  indigo: '#6366f1',
  indigoBg: '#eef2ff',
  pink: '#ec4899',
  pinkBg: '#fce7f3',
  green: '#10b981',
  greenBg: '#ecfdf5',
  red: '#ef4444',
  redBg: 'rgba(239, 68, 68, 0.10)',
  amber: '#f59e0b',
  amberBg: '#fffbeb',

  // Social
  google: '#ffffff',
  facebook: '#1877f2',

  // Overlays
  overlay: 'rgba(0,0,0,0.5)',
  glassBg: 'rgba(255,255,255,0.15)',
  glassBorder: 'rgba(255,255,255,0.3)',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
} as const;

export const Radius = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 20,
  xl: 26,
  full: 999,
} as const;

export const Typography = {
  fontFamily: 'Inter',
  sizes: {
    xs: 11,
    sm: 13,
    base: 15,
    lg: 17,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
  },
  weights: {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
} as const;

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 16,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.04,
    shadowRadius: 24,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.14,
    shadowRadius: 40,
    elevation: 8,
  },
  orange: {
    shadowColor: '#d97706',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.30,
    shadowRadius: 20,
    elevation: 6,
  },
  orangeLg: {
    shadowColor: '#d97706',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.40,
    shadowRadius: 32,
    elevation: 10,
  },
} as const;
