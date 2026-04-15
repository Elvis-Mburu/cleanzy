// app/_layout.tsx
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './context/AuthContext';
import { RecommendationsProvider } from './context/RecommendationsContext';
import { ProtectedRoute } from '../components/ProtectedRoute';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RecommendationsProvider>
          <ProtectedRoute>
            <StatusBar style="dark" />
            <Stack>
              <Stack.Screen name="(auth)" options={{ headerShown: false }} />
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            </Stack>
          </ProtectedRoute>
        </RecommendationsProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}