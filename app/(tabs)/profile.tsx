// app/(tabs)/profile.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { COLORS, SHADOWS, SPACING } from '../../constants/theme';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const [notifications, setNotifications] = React.useState(true);
  const [ecoMode, setEcoMode] = React.useState(user?.preferences?.ecoFriendly || false);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: logout }
      ]
    );
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <View style={{
        backgroundColor: COLORS.primary,
        paddingTop: SPACING.xl,
        paddingBottom: SPACING.xxl,
        paddingHorizontal: SPACING.lg,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        alignItems: 'center',
      }}>
        <View style={{
          width: 100,
          height: 100,
          borderRadius: 50,
          backgroundColor: '#fff',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <Ionicons name="person" size={50} color={COLORS.primary} />
        </View>
        <Text style={{ fontWeight: 'bold', fontSize: 24, color: '#fff', marginTop: SPACING.md }}>
          {user?.name}
        </Text>
        <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.9)' }}>
          {user?.email}
        </Text>
        {user?.userSegment && (
          <View style={{
            backgroundColor: 'rgba(255,255,255,0.2)',
            paddingHorizontal: SPACING.md,
            paddingVertical: SPACING.xs,
            borderRadius: 20,
            marginTop: SPACING.sm,
          }}>
            <Text style={{ color: '#fff', fontSize: 12 }}>
              {user.userSegment.replace('_', ' ').toUpperCase()}
            </Text>
          </View>
        )}
      </View>

      <View style={{ marginTop: SPACING.lg }}>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          paddingVertical: SPACING.lg,
          backgroundColor: COLORS.surface,
          marginHorizontal: SPACING.lg,
          borderRadius: 20,
          marginBottom: SPACING.lg,
          ...SHADOWS.small,
        }}>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold', color: COLORS.primary }}>
              {user?.totalBookings || 0}
            </Text>
            <Text style={{ fontSize: 12, color: COLORS.textSecondary }}>Bookings</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold', color: COLORS.primary }}>
              {user?.joinDate ? new Date().getFullYear() - new Date(user.joinDate).getFullYear() : 0}
            </Text>
            <Text style={{ fontSize: 12, color: COLORS.textSecondary }}>Years Active</Text>
          </View>
        </View>

        <TouchableOpacity style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: SPACING.md,
          paddingHorizontal: SPACING.lg,
          backgroundColor: COLORS.surface,
        }}>
          <Ionicons name="notifications" size={22} color={COLORS.primary} />
          <Text style={{ flex: 1, marginLeft: SPACING.md, fontSize: 16 }}>Push Notifications</Text>
          <Switch value={notifications} onValueChange={setNotifications} trackColor={{ false: COLORS.border, true: COLORS.primary }} />
        </TouchableOpacity>
        
        <TouchableOpacity style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: SPACING.md,
          paddingHorizontal: SPACING.lg,
          backgroundColor: COLORS.surface,
          marginTop: 1,
        }}>
          <Ionicons name="leaf" size={22} color={COLORS.primary} />
          <Text style={{ flex: 1, marginLeft: SPACING.md, fontSize: 16 }}>Eco-Friendly Mode</Text>
          <Switch value={ecoMode} onValueChange={setEcoMode} trackColor={{ false: COLORS.border, true: COLORS.primary }} />
        </TouchableOpacity>
        
        <TouchableOpacity style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: SPACING.md,
          paddingHorizontal: SPACING.lg,
          backgroundColor: COLORS.surface,
          marginTop: SPACING.md,
        }}>
          <Ionicons name="card" size={22} color={COLORS.primary} />
          <Text style={{ flex: 1, marginLeft: SPACING.md, fontSize: 16 }}>Payment Methods</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
        </TouchableOpacity>
        
        <TouchableOpacity style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: SPACING.md,
          paddingHorizontal: SPACING.lg,
          backgroundColor: COLORS.surface,
          marginTop: 1,
        }}>
          <Ionicons name="location" size={22} color={COLORS.primary} />
          <Text style={{ flex: 1, marginLeft: SPACING.md, fontSize: 16 }}>Addresses</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={handleLogout}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: SPACING.md,
            paddingHorizontal: SPACING.lg,
            backgroundColor: COLORS.surface,
            marginTop: SPACING.xl,
          }}
        >
          <Ionicons name="log-out" size={22} color={COLORS.error} />
          <Text style={{ flex: 1, marginLeft: SPACING.md, fontSize: 16, color: COLORS.error }}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}