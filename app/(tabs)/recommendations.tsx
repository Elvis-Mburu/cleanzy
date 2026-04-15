// app/(tabs)/recommendations.tsx
import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRecommendations } from '../context/RecommendationsContext';
import { COLORS, SPACING, SHADOWS } from '../../constants/theme';

export default function RecommendationsScreen() {
  const { recommendations, isLoading, refreshRecommendations, userHistory } = useRecommendations();

  useEffect(() => {
    refreshRecommendations('current_user');
  }, []);

  const onRefresh = async () => {
    await refreshRecommendations('current_user');
  };

  if (isLoading && recommendations.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={{ marginTop: SPACING.md, color: COLORS.textSecondary }}>Generating recommendations...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={isLoading} onRefresh={onRefresh} />}
      style={{ flex: 1, backgroundColor: COLORS.background }}
    >
      <View style={{ paddingTop: SPACING.xl, paddingBottom: SPACING.lg }}>
        <View style={{ paddingHorizontal: SPACING.lg, marginBottom: SPACING.md }}>
          <Text style={{ fontWeight: 'bold', fontSize: 28, color: COLORS.text }}>For You</Text>
          <Text style={{ fontSize: 14, color: COLORS.textSecondary, marginTop: 4 }}>
            AI-powered recommendations based on your preferences
          </Text>
        </View>
        
        {recommendations.length === 0 ? (
          <View style={{ alignItems: 'center', padding: SPACING.xxl }}>
            <Ionicons name="bulb-outline" size={64} color={COLORS.textLight} />
            <Text style={{ fontWeight: '500', fontSize: 16, color: COLORS.text, marginTop: SPACING.md }}>
              No recommendations yet
            </Text>
            <Text style={{ fontSize: 14, color: COLORS.textSecondary, textAlign: 'center', marginTop: SPACING.sm }}>
              Rate some services and products to get personalized recommendations
            </Text>
          </View>
        ) : (
          recommendations.map((rec, index) => (
            <TouchableOpacity
              key={rec.item.id}
              style={{
                backgroundColor: COLORS.surface,
                borderRadius: 20,
                marginHorizontal: SPACING.lg,
                marginBottom: SPACING.md,
                ...SHADOWS.medium,
                overflow: 'hidden',
              }}
            >
              <LinearGradient
                colors={[COLORS.primary + '10', COLORS.surface]}
                style={{ padding: SPACING.md }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.sm }}>
                  <View style={{
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    backgroundColor: COLORS.primary,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 14 }}>#{index + 1}</Text>
                  </View>
                  <View style={{ flex: 1, marginLeft: SPACING.sm }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Text style={{ fontWeight: '600', fontSize: 16, color: COLORS.text }}>{rec.item.name}</Text>
                      <View style={{ backgroundColor: COLORS.primary + '15', paddingHorizontal: SPACING.sm, paddingVertical: 2, borderRadius: 12 }}>
                        <Text style={{ fontSize: 12, color: COLORS.primary, fontWeight: '500' }}>{Math.round(rec.score * 100)}% Match</Text>
                      </View>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                      <Ionicons name="bulb" size={14} color={COLORS.accent} />
                      <Text style={{ fontSize: 12, color: COLORS.textSecondary, marginLeft: 4, flex: 1 }}>{rec.reason}</Text>
                    </View>
                  </View>
                </View>
                
                <View style={{ flexDirection: 'row', marginTop: SPACING.sm, paddingTop: SPACING.sm, borderTopWidth: 1, borderTopColor: COLORS.border }}>
                  <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
                    <Ionicons name="star" size={14} color="#F59E0B" />
                    <Text style={{ fontSize: 12, marginLeft: 4, color: COLORS.textSecondary }}>{rec.item.rating}</Text>
                  </View>
                  <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
                    <Ionicons name="people" size={14} color={COLORS.textSecondary} />
                    <Text style={{ fontSize: 12, marginLeft: 4, color: COLORS.textSecondary }}>{rec.item.reviewCount} reviews</Text>
                  </View>
                  <TouchableOpacity style={{
                    backgroundColor: COLORS.primary,
                    paddingHorizontal: SPACING.lg,
                    paddingVertical: SPACING.sm,
                    borderRadius: 12,
                  }}>
                    <Text style={{ color: '#fff', fontWeight: '500', fontSize: 12 }}>Book</Text>
                  </TouchableOpacity>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))
        )}
      </View>
    </ScrollView>
  );
}