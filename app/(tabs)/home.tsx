import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAuthStore } from '@/stores/authStore';

const POPULAR_DESTINATIONS = [
  { id: 1, name: 'Goa', emoji: '🏖️', image: 'beach' },
  { id: 2, name: 'Manali', emoji: '🏔️', image: 'mountain' },
  { id: 3, name: 'Jaipur', emoji: '🏰', image: 'palace' },
  { id: 4, name: 'Kerala', emoji: '🌴', image: 'backwater' },
];

const QUICK_ACTIONS = [
  { id: 1, title: 'Plan Trip', icon: 'map', color: '#0056e0' },
  { id: 2, title: 'Voice Search', icon: 'mic', color: '#e00056' },
  { id: 3, title: 'Explore', icon: 'compass', color: '#56e000' },
  { id: 4, title: 'Support', icon: 'help-circle', color: '#e0a000' },
];

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuthStore();

  const handleVoiceActivation = () => {
    router.push('/voice');
  };

  const handleChatOpen = () => {
    router.push('/chat');
  };

  return (
    <View className="flex-1 bg-black">
      <LinearGradient
        colors={['#001d47', '#000000']}
        className="pt-12 pb-6 px-6"
      >
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-white/70 text-sm">Welcome back,</Text>
            <Text className="text-white text-2xl font-bold">
              {user?.name || 'Traveler'} 👋
            </Text>
          </View>
          <TouchableOpacity className="w-12 h-12 bg-white/10 rounded-full items-center justify-center">
            <Ionicons name="notifications-outline" size={24} color="white" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 flex-row items-center"
          onPress={handleChatOpen}
        >
          <Ionicons name="search" size={24} color="white" />
          <Text className="text-white/70 text-lg ml-3 flex-1">
            Where do you want to go?
          </Text>
          <TouchableOpacity
            className="w-10 h-10 bg-primary-500 rounded-full items-center justify-center"
            onPress={handleVoiceActivation}
          >
            <Ionicons name="mic" size={20} color="white" />
          </TouchableOpacity>
        </TouchableOpacity>
      </LinearGradient>

      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        <Animated.View
          entering={FadeInDown.delay(200).duration(800)}
          className="mt-6"
        >
          <Text className="text-white text-xl font-bold mb-4">Quick Actions</Text>
          <View className="flex-row flex-wrap justify-between">
            {QUICK_ACTIONS.map((action, index) => (
              <Animated.View
                key={action.id}
                entering={FadeInDown.delay(300 + index * 100).duration(800)}
                className="w-[48%] mb-4"
              >
                <TouchableOpacity
                  className="bg-dark-800 rounded-2xl p-4 items-center"
                  style={{ borderWidth: 1, borderColor: action.color + '30' }}
                >
                  <View
                    className="w-12 h-12 rounded-full items-center justify-center mb-2"
                    style={{ backgroundColor: action.color + '20' }}
                  >
                    <Ionicons name={action.icon as any} size={24} color={action.color} />
                  </View>
                  <Text className="text-white font-semibold">{action.title}</Text>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(600).duration(800)}
          className="mt-6"
        >
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-white text-xl font-bold">Popular Destinations</Text>
            <TouchableOpacity>
              <Text className="text-primary-500">See all →</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {POPULAR_DESTINATIONS.map((dest, index) => (
              <Animated.View
                key={dest.id}
                entering={FadeInDown.delay(700 + index * 100).duration(800)}
                className="mr-4"
              >
                <TouchableOpacity className="w-48 bg-dark-800 rounded-2xl overflow-hidden">
                  <View className="h-32 bg-primary-900 items-center justify-center">
                    <Text className="text-6xl">{dest.emoji}</Text>
                  </View>
                  <View className="p-4">
                    <Text className="text-white text-lg font-bold">{dest.name}</Text>
                    <Text className="text-white/70 text-sm">Explore now</Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </ScrollView>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(1000).duration(800)}
          className="mt-6 mb-6"
        >
          <Text className="text-white text-xl font-bold mb-4">AI Recommendations</Text>
          <TouchableOpacity className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-6">
            <View className="flex-row items-center mb-2">
              <Text className="text-2xl mr-2">🤖</Text>
              <Text className="text-white text-lg font-bold">Try Voice Assistant</Text>
            </View>
            <Text className="text-white/80 mb-4">
              Say "Hey Tripy" to plan your next adventure hands-free
            </Text>
            <View className="bg-white/20 rounded-xl py-2 px-4 self-start">
              <Text className="text-white font-semibold">Try Now →</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </View>
  );
}
