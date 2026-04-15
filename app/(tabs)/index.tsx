// app/(tabs)/index.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  RefreshControl,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRecommendations } from '../context/RecommendationsContext';
import { COLORS, SPACING, SHADOWS } from '../../constants/theme';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { popularItems, refreshRecommendations, isLoading } = useRecommendations();
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All', icon: 'apps' },
    { id: 'standard', name: 'Standard', icon: 'home' },
    { id: 'premium', name: 'Premium', icon: 'diamond' },
    { id: 'specialized', name: 'Specialized', icon: 'build' },
    { id: 'eco', name: 'Eco-Friendly', icon: 'leaf' },
  ];

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshRecommendations('current_user');
    setRefreshing(false);
  };

  const filteredItems = popularItems.filter(item => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'eco') return item.ecoFriendly;
    return item.category === selectedCategory;
  });

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      style={{ flex: 1, backgroundColor: COLORS.background }}
    >
      <LinearGradient
        colors={[COLORS.gradientStart, COLORS.gradientEnd]}
        style={{
          paddingHorizontal: SPACING.lg,
          paddingTop: SPACING.xl,
          paddingBottom: SPACING.xxl,
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
        }}
      >
        <Text style={{ fontFamily: 'System', fontWeight: 'bold', fontSize: 32, color: '#fff' }}>
          Cleanzy
        </Text>
        <Text style={{ fontFamily: 'System', fontSize: 16, color: 'rgba(255,255,255,0.9)', marginTop: 4 }}>
          Intelligent cleaning recommendations
        </Text>
        
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: 'rgba(255,255,255,0.2)',
          borderRadius: 16,
          paddingHorizontal: SPACING.md,
          paddingVertical: SPACING.sm,
          marginTop: SPACING.lg,
        }}>
          <Ionicons name="search" size={20} color="rgba(255,255,255,0.8)" />
          <TextInput
            placeholder="Search services or products..."
            placeholderTextColor="rgba(255,255,255,0.6)"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={{
              flex: 1,
              marginLeft: SPACING.sm,
              color: '#fff',
              fontSize: 16,
            }}
          />
        </View>
      </LinearGradient>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md }}
      >
        {categories.map(cat => (
          <TouchableOpacity
            key={cat.id}
            onPress={() => setSelectedCategory(cat.id)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: selectedCategory === cat.id ? COLORS.primary : COLORS.surfaceGray,
              paddingHorizontal: SPACING.md,
              paddingVertical: SPACING.sm,
              borderRadius: 30,
              marginRight: SPACING.sm,
              borderWidth: selectedCategory === cat.id ? 0 : 1,
              borderColor: COLORS.border,
            }}
          >
            <Ionicons name={cat.icon as any} size={18} color={selectedCategory === cat.id ? '#fff' : COLORS.textSecondary} />
            <Text style={{
              marginLeft: SPACING.xs,
              fontWeight: selectedCategory === cat.id ? '600' : '400',
              color: selectedCategory === cat.id ? '#fff' : COLORS.textSecondary,
            }}>
              {cat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={{ paddingVertical: SPACING.md, paddingBottom: SPACING.xxl }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: SPACING.lg, marginBottom: SPACING.md }}>
          <Text style={{ fontWeight: 'bold', fontSize: 20, color: COLORS.text }}>Popular Picks</Text>
          <TouchableOpacity>
            <Text style={{ fontWeight: '500', fontSize: 14, color: COLORS.primary }}>See All</Text>
          </TouchableOpacity>
        </View>
        
        {filteredItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={{
              backgroundColor: COLORS.surface,
              borderRadius: 20,
              marginHorizontal: SPACING.lg,
              marginBottom: SPACING.md,
              ...SHADOWS.medium,
              overflow: 'hidden',
            }}
          >
            <View style={{ flexDirection: 'row', padding: SPACING.md }}>
              <View style={{
                width: 80,
                height: 80,
                borderRadius: 16,
                backgroundColor: item.type === 'service' ? COLORS.primaryLight : COLORS.secondary,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <Ionicons name={item.type === 'service' ? 'briefcase' : 'cart'} size={32} color="#fff" />
              </View>
              
              <View style={{ flex: 1, marginLeft: SPACING.md }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ fontWeight: '600', fontSize: 16, color: COLORS.text }}>{item.name}</Text>
                  {item.ecoFriendly && (
                    <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primaryLight + '20', paddingHorizontal: SPACING.sm, paddingVertical: 2, borderRadius: 12 }}>
                      <Ionicons name="leaf" size={12} color={COLORS.primary} />
                      <Text style={{ fontSize: 10, color: COLORS.primary, marginLeft: 2 }}>Eco</Text>
                    </View>
                  )}
                </View>
                
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                  <Ionicons name="star" size={14} color="#F59E0B" />
                  <Text style={{ fontSize: 12, color: COLORS.textSecondary, marginLeft: 4 }}>
                    {item.rating} ({item.reviewCount} reviews)
                  </Text>
                </View>
                
                <Text style={{ fontSize: 13, color: COLORS.textSecondary, marginTop: 4 }} numberOfLines={2}>
                  {item.description}
                </Text>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: SPACING.sm }}>
                  <Text style={{ fontWeight: 'bold', fontSize: 18, color: COLORS.primary }}>
                    {item.price ? `$${item.price}` : 'Contact for pricing'}
                  </Text>
                  <TouchableOpacity style={{
                    backgroundColor: COLORS.primary,
                    paddingHorizontal: SPACING.md,
                    paddingVertical: SPACING.sm,
                    borderRadius: 12,
                  }}>
                    <Text style={{ color: '#fff', fontWeight: '500', fontSize: 12 }}>Book Now</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}