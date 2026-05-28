import { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '@/stores/authStore';

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated, validateToken } = useAuthStore();

  useEffect(() => {
    const init = async () => {
      await validateToken();
      
      setTimeout(() => {
        if (isAuthenticated) {
          router.replace('/(tabs)/home');
        } else {
          router.replace('/(auth)/login');
        }
      }, 2000);
    };

    init();
  }, []);

  return (
    <LinearGradient
      colors={['#000000', '#001d47', '#0056e0']}
      className="flex-1 items-center justify-center"
    >
      <Animated.View
        entering={FadeIn.duration(1000)}
        exiting={FadeOut.duration(500)}
        className="items-center"
      >
        <Text className="text-6xl font-bold text-white mb-4">✈️</Text>
        <Text className="text-4xl font-bold text-white mb-2">Tripy</Text>
        <Text className="text-lg text-white/70">AI Travel Assistant</Text>
        <ActivityIndicator size="large" color="#ffffff" className="mt-8" />
      </Animated.View>
    </LinearGradient>
  );
}
