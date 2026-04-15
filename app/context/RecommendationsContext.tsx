// app/context/RecommendationsContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from './AuthContext';

export interface Item {
  id: string;
  name: string;
  type: 'service' | 'product';
  category: string;
  priceTier: 'low' | 'mid' | 'high';
  ecoFriendly: boolean;
  rating: number;
  reviewCount: number;
  description: string;
  imageUrl?: string;
  price?: number;
  duration?: string;
}

export interface Recommendation {
  item: Item;
  score: number;
  reason: string;
}

interface RecommendationsContextType {
  recommendations: Recommendation[];
  popularItems: Item[];
  userHistory: Item[];
  isLoading: boolean;
  refreshRecommendations: () => Promise<void>;
  getRecommendationsForUser: (category?: string) => Recommendation[];
  rateItem: (itemId: string, rating: number) => Promise<void>;
  addToHistory: (itemId: string) => Promise<void>;
}

const RecommendationsContext = createContext<RecommendationsContextType | undefined>(undefined);

// Mock data
const mockItems: Item[] = [
  { id: 'S_standard_cleaning', name: 'Standard Cleaning', type: 'service', category: 'standard', priceTier: 'mid', ecoFriendly: false, rating: 4.5, reviewCount: 128, description: 'Complete home cleaning service covering all major areas.', price: 89, duration: '2-3 hours' },
  { id: 'S_deep_cleaning', name: 'Deep Cleaning', type: 'service', category: 'premium', priceTier: 'high', ecoFriendly: false, rating: 4.8, reviewCount: 256, description: 'Thorough cleaning that reaches every corner of your home.', price: 149, duration: '4-5 hours' },
  { id: 'S_eco_cleaning', name: 'Eco-Friendly Cleaning', type: 'service', category: 'standard', priceTier: 'mid', ecoFriendly: true, rating: 4.7, reviewCount: 89, description: 'Green cleaning using only environmentally safe products.', price: 94, duration: '2-3 hours' },
  { id: 'S_window_cleaning', name: 'Window Cleaning', type: 'service', category: 'specialized', priceTier: 'mid', ecoFriendly: false, rating: 4.6, reviewCount: 67, description: 'Professional streak-free window cleaning.', price: 79, duration: '1-2 hours' },
  { id: 'S_carpet_cleaning', name: 'Carpet Cleaning', type: 'service', category: 'premium', priceTier: 'high', ecoFriendly: false, rating: 4.9, reviewCount: 312, description: 'Deep steam cleaning for carpets and rugs.', price: 129, duration: '2-3 hours' },
  { id: 'S_organizing', name: 'Professional Organizing', type: 'service', category: 'specialized', priceTier: 'mid', ecoFriendly: false, rating: 4.7, reviewCount: 45, description: 'Declutter and organize your space efficiently.', price: 99, duration: '3-4 hours' },
  { id: 'S_move_out', name: 'Move-Out Cleaning', type: 'service', category: 'premium', priceTier: 'high', ecoFriendly: false, rating: 4.9, reviewCount: 178, description: 'Complete cleaning for move-out requirements.', price: 199, duration: '5-6 hours' },
  { id: 'S_eco_deep', name: 'Eco Deep Clean', type: 'service', category: 'premium', priceTier: 'high', ecoFriendly: true, rating: 4.9, reviewCount: 92, description: 'Deep cleaning with eco-friendly products.', price: 169, duration: '4-5 hours' },
  { id: 'P_all_purpose_cleaner', name: 'All-Purpose Cleaner', type: 'product', category: 'general', priceTier: 'mid', ecoFriendly: false, rating: 4.4, reviewCount: 534, description: 'Versatile cleaner for all surfaces.', price: 12.99 },
  { id: 'P_eco_spray', name: 'Eco Spray Cleaner', type: 'product', category: 'general', priceTier: 'mid', ecoFriendly: true, rating: 4.6, reviewCount: 234, description: 'Biodegradable all-purpose cleaner.', price: 14.99 },
  { id: 'P_microfiber_cloths', name: 'Microfiber Cloths (Set of 6)', type: 'product', category: 'tools', priceTier: 'low', ecoFriendly: true, rating: 4.7, reviewCount: 892, description: 'Reusable, lint-free cleaning cloths.', price: 9.99 },
  { id: 'P_steam_mop', name: 'Steam Mop', type: 'product', category: 'equipment', priceTier: 'high', ecoFriendly: false, rating: 4.5, reviewCount: 167, description: 'Chemical-free floor cleaning.', price: 79.99 },
];

export function RecommendationsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [popularItems, setPopularItems] = useState<Item[]>([]);
  const [userHistory, setUserHistory] = useState<Item[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const sortedByRating = [...mockItems].sort((a, b) => b.rating - a.rating);
    setPopularItems(sortedByRating.slice(0, 6));
    
    loadHistory();
  }, []);

  useEffect(() => {
    if (user) {
      refreshRecommendations();
    }
  }, [user]);

  const loadHistory = async () => {
    try {
      const history = await AsyncStorage.getItem('userHistory');
      if (history) {
        setUserHistory(JSON.parse(history));
      }
    } catch (error) {
      console.log('Storage not available for history');
    }
  };

  const refreshRecommendations = async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      // Simulate API call with user-based recommendations
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Generate personalized recommendations based on user segment
      let personalizedRecs: Recommendation[] = [];
      
      if (user.userSegment === 'busy_professional') {
        personalizedRecs = [
          { item: mockItems[1], score: 0.95, reason: "Perfect for your busy schedule - premium service" },
          { item: mockItems[6], score: 0.92, reason: "Complete move-out cleaning, highly rated" },
          { item: mockItems[7], score: 0.89, reason: "Eco-friendly deep cleaning option" },
          { item: mockItems[4], score: 0.87, reason: "Professional carpet cleaning" },
          { item: mockItems[11], score: 0.85, reason: "Efficient steam mop for quick cleaning" },
        ];
      } else if (user.userSegment === 'budget_conscious') {
        personalizedRecs = [
          { item: mockItems[0], score: 0.94, reason: "Affordable standard cleaning" },
          { item: mockItems[9], score: 0.91, reason: "Budget-friendly eco spray" },
          { item: mockItems[10], score: 0.88, reason: "Reusable cloths - save money long term" },
          { item: mockItems[8], score: 0.86, reason: "Versatile all-purpose cleaner" },
          { item: mockItems[5], score: 0.84, reason: "Organizing service at good value" },
        ];
      } else if (user.userSegment === 'eco_friendly') {
        personalizedRecs = [
          { item: mockItems[2], score: 0.98, reason: "100% eco-friendly cleaning" },
          { item: mockItems[7], score: 0.95, reason: "Deep clean with green products" },
          { item: mockItems[9], score: 0.92, reason: "Biodegradable eco spray" },
          { item: mockItems[10], score: 0.90, reason: "Reusable and sustainable" },
          { item: mockItems[11], score: 0.88, reason: "Chemical-free steam cleaning" },
        ];
      } else {
        personalizedRecs = [
          { item: mockItems[1], score: 0.92, reason: "Highly recommended for thorough cleaning" },
          { item: mockItems[4], score: 0.90, reason: "Best-rated carpet cleaning" },
          { item: mockItems[2], score: 0.88, reason: "Eco-friendly option available" },
          { item: mockItems[6], score: 0.86, reason: "Complete home transformation" },
          { item: mockItems[3], score: 0.84, reason: "Professional window cleaning" },
        ];
      }
      
      setRecommendations(personalizedRecs);
    } catch (error) {
      console.error('Failed to fetch recommendations:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getRecommendationsForUser = (category?: string): Recommendation[] => {
    let filtered = [...recommendations];
    if (category) {
      filtered = filtered.filter(rec => rec.item.category === category);
    }
    return filtered;
  };

  const rateItem = async (itemId: string, rating: number) => {
    try {
      console.log(`User ${user?.id} rated ${itemId} with ${rating} stars`);
      // In production: API call to your Python backend
    } catch (error) {
      console.error('Failed to submit rating:', error);
    }
  };

  const addToHistory = async (itemId: string) => {
    const item = mockItems.find(i => i.id === itemId);
    if (item && !userHistory.find(h => h.id === itemId)) {
      const newHistory = [item, ...userHistory].slice(0, 10);
      setUserHistory(newHistory);
      try {
        await AsyncStorage.setItem('userHistory', JSON.stringify(newHistory));
      } catch (error) {
        console.log('Storage not available');
      }
    }
  };

  return (
    <RecommendationsContext.Provider value={{
      recommendations,
      popularItems,
      userHistory,
      isLoading,
      refreshRecommendations,
      getRecommendationsForUser,
      rateItem,
      addToHistory,
    }}>
      {children}
    </RecommendationsContext.Provider>
  );
}

export function useRecommendations() {
  const context = useContext(RecommendationsContext);
  if (context === undefined) {
    throw new Error('useRecommendations must be used within a RecommendationsProvider');
  }
  return context;
}

// Default export for Expo Router
export default RecommendationsProvider;