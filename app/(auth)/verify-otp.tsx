import { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAuthStore } from '@/stores/authStore';

export default function VerifyOTPScreen() {
  const router = useRouter();
  const { phone } = useLocalSearchParams();
  const { verifyOTP } = useAuthStore();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<TextInput[]>([]);

  const handleOTPChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (newOtp.every(digit => digit !== '')) {
      handleVerify(newOtp.join(''));
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (otpCode: string) => {
    setLoading(true);
    try {
      await verifyOTP(phone as string, otpCode);
      router.replace('/(tabs)/home');
    } catch (error) {
      Alert.alert('Error', 'Invalid OTP. Please try again.');
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={['#000000', '#001d47', '#0056e0']}
      className="flex-1 justify-center px-6"
    >
      <Animated.View
        entering={FadeInDown.delay(200).duration(1000)}
        className="items-center mb-12"
      >
        <Text className="text-6xl mb-4">📱</Text>
        <Text className="text-3xl font-bold text-white mb-2">Verify OTP</Text>
        <Text className="text-lg text-white/70 text-center">
          Enter the code sent to +91 {phone}
        </Text>
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(400).duration(1000)}
        className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 mb-6"
      >
        <View className="flex-row justify-between mb-6">
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => {
                if (ref) inputRefs.current[index] = ref;
              }}
              className="w-12 h-14 bg-white/20 rounded-xl text-white text-2xl text-center font-bold"
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={value => handleOTPChange(value, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              autoFocus={index === 0}
            />
          ))}
        </View>

        <TouchableOpacity
          className="bg-white rounded-2xl py-4 items-center"
          onPress={() => handleVerify(otp.join(''))}
          disabled={loading || otp.some(d => !d)}
        >
          <Text className="text-primary-600 text-lg font-bold">
            {loading ? 'Verifying...' : 'Verify'}
          </Text>
        </TouchableOpacity>
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(600).duration(1000)}
        className="items-center"
      >
        <TouchableOpacity className="py-4">
          <Text className="text-white/70">
            Didn't receive code? <Text className="text-white font-semibold">Resend</Text>
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="py-4"
          onPress={() => router.back()}
        >
          <Text className="text-white/70">
            ← Change phone number
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}
