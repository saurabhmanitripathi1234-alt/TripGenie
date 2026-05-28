import { View, Text, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAuthStore } from '@/stores/authStore';
import { useState } from 'react';

const MENU_ITEMS = [
  {
    section: 'Account',
    items: [
      { id: 1, title: 'Personal Information', icon: 'person-outline', route: '/profile/personal' },
      { id: 2, title: 'Travelers', icon: 'people-outline', route: '/profile/travelers' },
      { id: 3, title: 'Payment Methods', icon: 'card-outline', route: '/profile/payments' },
    ],
  },
  {
    section: 'Preferences',
    items: [
      { id: 4, title: 'Travel Preferences', icon: 'airplane-outline', route: '/profile/preferences' },
      { id: 5, title: 'Notifications', icon: 'notifications-outline', route: '/profile/notifications' },
      { id: 6, title: 'Language', icon: 'language-outline', route: '/profile/language' },
    ],
  },
  {
    section: 'Support',
    items: [
      { id: 7, title: 'Help Center', icon: 'help-circle-outline', route: '/support' },
      { id: 8, title: 'Contact Us', icon: 'mail-outline', route: '/support/contact' },
      { id: 9, title: 'About', icon: 'information-circle-outline', route: '/about' },
    ],
  },
];

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const [darkMode, setDarkMode] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  return (
    <View className="flex-1 bg-black">
      <LinearGradient
        colors={['#001d47', '#000000']}
        className="pt-12 pb-6 px-6"
      >
        <Text className="text-white text-3xl font-bold mb-6">Profile</Text>
        
        <Animated.View
          entering={FadeInDown.delay(200).duration(800)}
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 flex-row items-center"
        >
          <View className="w-16 h-16 bg-primary-600 rounded-full items-center justify-center mr-4">
            <Text className="text-3xl">👤</Text>
          </View>
          <View className="flex-1">
            <Text className="text-white text-xl font-bold">
              {user?.name || 'Guest User'}
            </Text>
            <Text className="text-white/70">{user?.phone || user?.email || 'Not logged in'}</Text>
          </View>
          <TouchableOpacity>
            <Ionicons name="chevron-forward" size={24} color="white" />
          </TouchableOpacity>
        </Animated.View>
      </LinearGradient>

      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        <Animated.View
          entering={FadeInDown.delay(300).duration(800)}
          className="bg-dark-800 rounded-2xl p-4 mb-4 flex-row items-center justify-between"
        >
          <View className="flex-row items-center">
            <Ionicons name="moon" size={24} color="white" />
            <Text className="text-white text-base ml-3">Dark Mode</Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#333', true: '#0056e0' }}
            thumbColor={darkMode ? '#fff' : '#f4f3f4'}
          />
        </Animated.View>

        {MENU_ITEMS.map((section, sectionIndex) => (
          <Animated.View
            key={section.section}
            entering={FadeInDown.delay(400 + sectionIndex * 100).duration(800)}
            className="mb-6"
          >
            <Text className="text-white/70 text-sm font-semibold mb-3 px-2">
              {section.section.toUpperCase()}
            </Text>
            <View className="bg-dark-800 rounded-2xl overflow-hidden">
              {section.items.map((item, index) => (
                <TouchableOpacity
                  key={item.id}
                  className={`flex-row items-center justify-between p-4 ${
                    index !== section.items.length - 1 ? 'border-b border-dark-700' : ''
                  }`}
                  onPress={() => router.push(item.route as any)}
                >
                  <View className="flex-row items-center">
                    <Ionicons name={item.icon as any} size={24} color="white" />
                    <Text className="text-white text-base ml-3">{item.title}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#666" />
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>
        ))}

        <Animated.View
          entering={FadeInDown.delay(800).duration(800)}
          className="mb-8"
        >
          <TouchableOpacity
            className="bg-red-500/20 border border-red-500 rounded-2xl py-4 items-center"
            onPress={handleLogout}
          >
            <Text className="text-red-500 font-bold text-lg">Logout</Text>
          </TouchableOpacity>
        </Animated.View>

        <View className="items-center mb-8">
          <Text className="text-white/50 text-sm">Version 1.0.0</Text>
          <Text className="text-white/50 text-xs mt-1">Made with ❤️ by Tripy</Text>
        </View>
      </ScrollView>
    </View>
  );
}
