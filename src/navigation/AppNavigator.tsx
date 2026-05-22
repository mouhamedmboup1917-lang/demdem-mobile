/**
 * DemDem Mobile – Navigation
 * 
 * Stack + Tabs navigation identique au web app.
 * Routes mappées sur les mêmes écrans que la version web.
 */

import React from 'react';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, Platform, TouchableOpacity } from 'react-native';
import { Colors, Shadows } from '../config/theme';
import { useAuthStore } from '../store/authStore';
import type { RootStackParamList, TabParamList } from '../models/types';

// Screens
import SplashScreen from '../screens/auth/SplashScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import HomeScreen from '../screens/home/HomeScreen';
import SearchScreen from '../screens/home/SearchScreen';
import HistoryScreen from '../screens/home/HistoryScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import EditProfileScreen from '../screens/profile/EditProfileScreen';
import NotificationsScreen from '../screens/details/NotificationsScreen';
import TripDetailScreen from '../screens/details/TripDetailScreen';
import SupportScreen from '../screens/home/SupportScreen';

import SettingsScreen from '../screens/profile/SettingsScreen';
import WalletScreen from '../screens/profile/WalletScreen';
import VehiclesScreen from '../screens/profile/VehiclesScreen';
import VerificationScreen from '../screens/profile/VerificationScreen';
import RoleSelectionScreen from '../screens/profile/RoleSelectionScreen';
import AddVehicleScreen from '../screens/profile/AddVehicleScreen';
import PaymentScreen from '../screens/details/PaymentScreen';
import PaymentSuccessScreen from '../screens/details/PaymentSuccessScreen';
import CreateTripScreen from '../screens/home/CreateTripScreen';
import ChatListScreen from '../screens/home/ChatListScreen';
import ChatDetailScreen from '../screens/home/ChatDetailScreen';
import EcoScreen from '../screens/home/EcoScreen';
import OtpScreen from '../screens/auth/OtpScreen';
import ForgotInitScreen from '../screens/auth/ForgotInitScreen';
import ResetPasswordScreen from '../screens/auth/ResetPasswordScreen';
import ResetSuccessScreen from '../screens/auth/ResetSuccessScreen';
import FiltersScreen from '../screens/home/FiltersScreen';
import HelpScreen from '../screens/details/HelpScreen';
import EscrowSuccessScreen from '../screens/details/EscrowSuccessScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

// ══════════════════════════════════════
// Bottom Tab Navigator
// ══════════════════════════════════════
function TabNavigator() {
  const userRole = useAuthStore((s) => s.userRole);
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';

          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'History':
              iconName = focused ? 'map' : 'map-outline';
              break;
            case 'Support':
              iconName = focused ? 'headset' : 'headset-outline';
              break;
            case 'Profile':
              iconName = focused ? 'person-circle' : 'person-circle-outline';
              break;
          }

          return (
            <View style={{ alignItems: 'center' }}>
              {focused && (
                <View
                  style={{
                    position: 'absolute',
                    top: -8,
                    width: 24,
                    height: 3,
                    backgroundColor: Colors.primary,
                    borderRadius: 2,
                  }}
                />
              )}
              <Ionicons name={iconName} size={size} color={color} />
            </View>
          );
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.muted,
        tabBarStyle: {
          backgroundColor: Colors.card,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 88 : 64,
          paddingBottom: Platform.OS === 'ios' ? 24 : 8,
          paddingTop: 8,
          elevation: 0,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          letterSpacing: 0.3,
          textTransform: 'uppercase',
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'Accueil' }} />
      <Tab.Screen name="History" component={HistoryScreen} options={{ tabBarLabel: 'Trajets' }} />
      
      {/* Floating Action Button pour proposer un trajet */}
      {userRole === 'driver' && (
        <Tab.Screen 
          name="CreateTripPlaceholder" 
          component={HomeScreen} // Composant factice, on l'intercepte via tabBarButton
          options={{
            tabBarLabel: '',
            tabBarButton: (props) => (
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => nav.navigate('CreateTrip')}
                style={{
                  top: -24,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <View style={{
                  width: 58,
                  height: 58,
                  borderRadius: 29,
                  backgroundColor: Colors.primary,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderWidth: 4,
                  borderColor: Colors.background,
                  ...Shadows.orangeLg
                }}>
                  <Ionicons name="add" size={32} color="white" />
                </View>
              </TouchableOpacity>
            ),
          }} 
        />
      )}

      <Tab.Screen name="Support" component={SupportScreen} options={{ tabBarLabel: 'Support' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarLabel: 'Profil' }} />
    </Tab.Navigator>
  );
}

// ══════════════════════════════════════
// Root Stack Navigator
// ══════════════════════════════════════
export default function AppNavigator() {
  const { isLoggedIn, isLoading } = useAuthStore();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        {isLoading ? (
          <Stack.Screen name="Splash" component={SplashScreen} />
        ) : !isLoggedIn ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen name="ForgotInit" component={ForgotInitScreen} options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="Otp" component={OtpScreen} options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="ResetSuccess" component={ResetSuccessScreen} options={{ animation: 'fade' }} />
          </>
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={TabNavigator} />
            <Stack.Screen name="TripDetail" component={TripDetailScreen} options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="Search" component={SearchScreen} options={{ animation: 'slide_from_bottom' }} />
            <Stack.Screen name="Notifications" component={NotificationsScreen} options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="Settings" component={SettingsScreen} options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="Wallet" component={WalletScreen} options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="Vehicles" component={VehiclesScreen} options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="Verification" component={VerificationScreen} options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} options={{ animation: 'slide_from_bottom' }} />
            <Stack.Screen name="AddVehicle" component={AddVehicleScreen} options={{ animation: 'slide_from_bottom' }} />
            <Stack.Screen name="Payment" component={PaymentScreen} options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} options={{ animation: 'fade' }} />
            <Stack.Screen name="CreateTrip" component={CreateTripScreen} options={{ animation: 'slide_from_bottom' }} />
            <Stack.Screen name="ChatList" component={ChatListScreen} options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="ChatDetail" component={ChatDetailScreen} options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="Eco" component={EcoScreen} options={{ animation: 'slide_from_bottom' }} />
            <Stack.Screen name="Filters" component={FiltersScreen} options={{ animation: 'slide_from_bottom' }} />
            <Stack.Screen name="Help" component={HelpScreen} options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="EscrowSuccess" component={EscrowSuccessScreen} options={{ animation: 'fade' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
