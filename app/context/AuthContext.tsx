// app/context/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
  id: string;
  name: string;
  email: string;
  userSegment?: string;
  joinDate: string;
  totalBookings?: number;
  preferences?: {
    ecoFriendly: boolean;
    priceTier: 'low' | 'mid' | 'high';
    preferredCategories: string[];
  };
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUserPreferences: (preferences: any) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user data
const MOCK_USERS = [
  {
    id: 'user_1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    password: 'password123',
    userSegment: 'busy_professional',
    joinDate: new Date().toISOString(),
    totalBookings: 12,
    preferences: {
      ecoFriendly: false,
      priceTier: 'high' as const,
      preferredCategories: ['premium', 'specialized']
    }
  },
  {
    id: 'user_2',
    name: 'Mike Chen',
    email: 'mike@example.com',
    password: 'password123',
    userSegment: 'budget_conscious',
    joinDate: new Date().toISOString(),
    totalBookings: 8,
    preferences: {
      ecoFriendly: false,
      priceTier: 'low' as const,
      preferredCategories: ['standard']
    }
  },
  {
    id: 'user_3',
    name: 'Emma Watson',
    email: 'emma@example.com',
    password: 'password123',
    userSegment: 'eco_friendly',
    joinDate: new Date().toISOString(),
    totalBookings: 15,
    preferences: {
      ecoFriendly: true,
      priceTier: 'mid' as const,
      preferredCategories: ['standard', 'specialized']
    }
  }
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      // Try to get from memory first
      const storedUser = await AsyncStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.log('AsyncStorage not available, using memory only');
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const foundUser = MOCK_USERS.find(u => u.email === email && u.password === password);
      
      if (!foundUser) {
        throw new Error('Invalid email or password');
      }
      
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      
      // Try to store, but don't fail if it doesn't work
      try {
        await AsyncStorage.setItem('user', JSON.stringify(userWithoutPassword));
        await AsyncStorage.setItem('authToken', 'mock-token-123');
      } catch (storageError) {
        console.log('Storage not available, continuing with memory only');
      }
      
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const existingUser = MOCK_USERS.find(u => u.email === email);
      if (existingUser) {
        throw new Error('User already exists');
      }
      
      const newUser: User = {
        id: `user_${Date.now()}`,
        name,
        email,
        joinDate: new Date().toISOString(),
        totalBookings: 0,
        preferences: {
          ecoFriendly: false,
          priceTier: 'mid',
          preferredCategories: ['standard']
        }
      };
      
      setUser(newUser);
      
      try {
        await AsyncStorage.setItem('user', JSON.stringify(newUser));
        await AsyncStorage.setItem('authToken', 'mock-token-123');
      } catch (storageError) {
        console.log('Storage not available, continuing with memory only');
      }
      
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      setUser(null);
      try {
        await AsyncStorage.removeItem('user');
        await AsyncStorage.removeItem('authToken');
      } catch (storageError) {
        console.log('Storage not available');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserPreferences = async (preferences: any) => {
    if (!user) return;
    
    const updatedUser = { ...user, preferences };
    setUser(updatedUser);
    
    try {
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (storageError) {
      console.log('Storage not available');
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      isAuthenticated: !!user,
      login,
      register,
      logout,
      updateUserPreferences,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Default export for Expo Router
export default AuthProvider;