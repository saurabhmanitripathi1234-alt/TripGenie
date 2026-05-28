import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAuthStore } from '@/stores/authStore';

export default function LoginScreen() {
  const router = useRouter();
  const { sendOTP, loginWithGoogle, loginWithApple } = useAuthStore();
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async () => {
    if (phone.length !== 10) {
      Alert.alert('Error', 'Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);
    try {
      await sendOTP(phone);
      router.push({
        pathname: '/(auth)/verify-otp',
        params: { phone }
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      router.replace('/(tabs)/home');
    } catch (error) {
      Alert.alert('Error', 'Google login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleAppleLogin = async () => {
    setLoading(true);
    try {
      await loginWithApple();
      router.replace('/(tabs)/home');
    } catch (error) {
      Alert.alert('Error', 'Apple login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={['#000000', '#001d47', '#0056e0']}
      className="flex-1"
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1 justify-center px-6"
      >
        <Animated.View
          entering={FadeInDown.delay(200).duration(1000)}
          className="items-center mb-12"
        >
          <Text className="text-6xl mb-4">✈️</Text>
          <Text className="text-4xl font-bold text-white mb-2">Welcome to Tripy</Text>
          <Text className="text-lg text-white/70 text-center">
            Your AI-powered travel companion
          </Text>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(400).duration(1000)}
          className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 mb-6"
        >
          <Text className="text-white text-lg font-semibold mb-4">
            Sign in with Phone
          </Text>
          
          <View className="flex-row items-center bg-white/20 rounded-2xl px-4 mb-4">
            <Text className="text-white text-lg mr-2">+91</Text>
            <TextInput
              className="flex-1 text-white text-lg py-4"
              placeholder="Phone Number"
              placeholderTextColor="rgba(255,255,255,0.5)"
              keyboardType="phone-pad"
              maxLength={10}
              value={phone}
              onChangeText={setPhone}
            />
          </View>

          <TouchableOpacity
            className="bg-white rounded-2xl py-4 items-center"
            onPress={handleSendOTP}
            disabled={loading}
          >
            <Text className="text-primary-600 text-lg font-bold">
              {loading ? 'Sending...' : 'Send OTP'}
            </Text>
          </TouchableOpacity>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(600).duration(1000)}
          className="space-y-3"
        >
          <Text className="text-white/70 text-center mb-3">Or continue with</Text>
          
          <TouchableOpacity
            className="bg-white rounded-2xl py-4 flex-row items-center justify-center mb-3"
            onPress={handleGoogleLogin}
            disabled={loading}
          >
            <Text className="text-lg mr-2">🔍</Text>
            <Text className="text-gray-800 text-lg font-semibold">
              Continue with Google
            </Text>
          </TouchableOpacity>

          {Platform.OS === 'ios' && (
            <TouchableOpacity
              className="bg-black border border-white rounded-2xl py-4 flex-row items-center justify-center"
              onPress={handleAppleLogin}
              disabled={loading}
            >
              <Text className="text-lg mr-2">🍎</Text>
              <Text className="text-white text-lg font-semibold">
                Continue with Apple
              </Text>
            </TouchableOpacity>
          )}
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(800).duration(1000)}
          className="mt-8"
        >
          <TouchableOpacity
            className="py-4"
            onPress={() => router.replace('/(tabs)/home')}
          >
            <Text className="text-white/70 text-center">
              Continue as Guest →
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}
