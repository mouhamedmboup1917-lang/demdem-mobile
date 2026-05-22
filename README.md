# DemDem Mobile

Application mobile React Native (Expo) pour la plateforme de covoiturage DemDem Sénégal.

## 🏗️ Architecture

```
demdem-mobile/
├── App.tsx                    # Point d'entrée
├── src/
│   ├── config/
│   │   ├── api.ts             # Configuration API (endpoints Supabase)
│   │   └── theme.ts           # Design system (couleurs, typographie)
│   ├── models/
│   │   └── types.ts           # Types TypeScript (mappés sur le schéma DB)
│   ├── services/
│   │   ├── apiClient.ts       # Client Axios (intercepteurs token/refresh)
│   │   ├── authService.ts     # Auth (login/register/logout)
│   │   ├── userService.ts     # Profil utilisateur (lecture/modification)
│   │   ├── tripService.ts     # Trajets et réservations
│   │   └── notificationService.ts  # Notifications
│   ├── store/
│   │   ├── authStore.ts       # État auth (Zustand)
│   │   └── tripStore.ts       # État trajets (Zustand)
│   ├── navigation/
│   │   └── AppNavigator.tsx   # Stack + Tabs navigation
│   ├── screens/
│   │   ├── auth/              # Splash, Login, Register
│   │   ├── home/              # Home, Search, History, Support
│   │   ├── profile/           # Profile, EditProfile
│   │   └── details/           # TripDetail, Notifications
│   └── utils/
│       └── helpers.ts         # Utilitaires (formatage CFA, dates, etc.)
```

## 🚀 Démarrage

### 1. Configurer le backend

Modifier `src/config/api.ts` avec votre URL Supabase :

```typescript
export const API_BASE_URL = 'https://votre-projet.supabase.co';
export const SUPABASE_ANON_KEY = 'votre-clé-anon';
```

### 2. Installer les dépendances

```bash
cd demdem-mobile
npm install
```

### 3. Lancer l'application

```bash
npx expo start
```

Scannez le QR code avec Expo Go sur votre téléphone.

## 📱 Fonctionnalités

- ✅ **Authentification** : Login / Register / Logout (via Supabase Auth)
- ✅ **Profil** : Lecture et modification du profil utilisateur
- ✅ **Dashboard** : Accueil identique au web (recherche, destinations populaires)
- ✅ **Trajets** : Recherche, détail, historique
- ✅ **Notifications** : Affichage avec catégories et filtres
- ✅ **Navigation** : Tabs (Accueil/Trajets/Support/Profil) + Stack
- ✅ **Sécurité** : Tokens stockés dans SecureStore
- ✅ **Design** : Interface premium, identique au web app

## 🔗 Endpoints Backend Consommés

| Endpoint | Usage |
|----------|-------|
| `/auth/v1/token` | Login |
| `/auth/v1/signup` | Inscription |
| `/auth/v1/logout` | Déconnexion |
| `/rest/v1/profiles` | Profil utilisateur |
| `/rest/v1/trips` | Trajets |
| `/rest/v1/bookings` | Réservations |
| `/rest/v1/vehicles` | Véhicules |
| `/rest/v1/notifications` | Notifications |
| `/rest/v1/payment_logs` | Paiements |

> ⚠️ **Aucune logique métier n'est recodée dans le mobile** — tout passe par le backend existant.

## 🎨 Stack Technique

- **Framework** : React Native + Expo
- **Language** : TypeScript
- **Navigation** : React Navigation (Stack + Tabs)
- **État** : Zustand
- **HTTP** : Axios
- **Tokens** : expo-secure-store
- **UI** : Expo Linear Gradient, Ionicons
