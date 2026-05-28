import { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  withSequence,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useVoiceStore } from '@/stores/voiceStore';

const { width } = Dimensions.get('window');

export default function VoiceScreen() {
  const router = useRouter();
  const { isListening, transcript, startListening, stopListening } = useVoiceStore();
  const [aiResponse, setAiResponse] = useState('');
  
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.5);

  useEffect(() => {
    if (isListening) {
      scale.value = withRepeat(
        withSequence(
          withTiming(1.2, { duration: 1000 }),
          withTiming(1, { duration: 1000 })
        ),
        -1,
        true
      );
      opacity.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 1000 }),
          withTiming(0.5, { duration: 1000 })
        ),
        -1,
        true
      );
    } else {
      scale.value = withTiming(1);
      opacity.value = withTiming(0.5);
    }
  }, [isListening]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  useEffect(() => {
    startListening();
    return () => stopListening();
  }, []);

  const handleClose = () => {
    stopListening();
    router.back();
  };

  return (
    <View className="flex-1 bg-black">
      <LinearGradient
        colors={['#000000', '#001d47', '#0056e0']}
        className="flex-1"
      >
        <BlurView intensity={20} className="flex-1">
          <View className="flex-1 justify-between pt-16 pb-12 px-6">
            <View className="items-end">
              <TouchableOpacity
                className="w-12 h-12 bg-white/10 rounded-full items-center justify-center"
                onPress={handleClose}
              >
                <Ionicons name="close" size={28} color="white" />
              </TouchableOpacity>
            </View>

            <View className="items-center">
              <View className="relative items-center justify-center mb-8">
                <Animated.View
                  style={[animatedStyle]}
                  className="absolute w-64 h-64 bg-primary-500 rounded-full"
                />
                <Animated.View
                  style={[animatedStyle]}
                  className="absolute w-48 h-48 bg-primary-400 rounded-full"
                />
                <View className="w-32 h-32 bg-primary-600 rounded-full items-center justify-center">
                  <Ionicons
                    name={isListening ? 'mic' : 'mic-off'}
                    size={64}
                    color="white"
                  />
                </View>
              </View>

              <Text className="text-white text-2xl font-bold mb-2">
                {isListening ? 'Listening...' : 'Tap to speak'}
              </Text>
              <Text className="text-white/70 text-center mb-8">
                {isListening
                  ? 'Say something or tap the mic to stop'
                  : 'Tap the microphone to start'}
              </Text>

              {transcript && (
                <View className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-4 w-full">
                  <Text className="text-white/70 text-sm mb-2">You said:</Text>
                  <Text className="text-white text-lg">{transcript}</Text>
                </View>
              )}

              {aiResponse && (
                <View className="bg-primary-600/20 backdrop-blur-lg rounded-2xl p-6 w-full">
                  <Text className="text-white/70 text-sm mb-2">Tripy:</Text>
                  <Text className="text-white text-lg">{aiResponse}</Text>
                </View>
              )}
            </View>

            <View className="items-center">
              <TouchableOpacity
                className={`w-20 h-20 rounded-full items-center justify-center ${
                  isListening ? 'bg-red-500' : 'bg-primary-600'
                }`}
                onPress={isListening ? stopListening : startListening}
              >
                <Ionicons
                  name={isListening ? 'stop' : 'mic'}
                  size={40}
                  color="white"
                />
              </TouchableOpacity>
              <Text className="text-white/70 text-sm mt-4">
                {isListening ? 'Tap to stop' : 'Tap to start'}
              </Text>
            </View>
          </View>
        </BlurView>
      </LinearGradient>
    </View>
  );
}
