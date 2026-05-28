import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

const MOCK_TRIPS = [
  {
    id: 1,
    destination: 'Goa',
    dates: 'Dec 20 - Dec 25, 2024',
    status: 'upcoming',
    image: '🏖️',
    bookings: ['Flight', 'Hotel'],
  },
  {
    id: 2,
    destination: 'Manali',
    dates: 'Nov 10 - Nov 15, 2024',
    status: 'completed',
    image: '🏔️',
    bookings: ['Flight', 'Hotel', 'Cab'],
  },
];

export default function TripsScreen() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');

  const filteredTrips = MOCK_TRIPS.filter(trip => trip.status === activeTab);

  return (
    <View className="flex-1 bg-black">
      <LinearGradient
        colors={['#001d47', '#000000']}
        className="pt-12 pb-6 px-6"
      >
        <Text className="text-white text-3xl font-bold mb-6">My Trips</Text>
        
        <View className="flex-row bg-dark-800 rounded-2xl p-1">
          {(['upcoming', 'completed', 'cancelled'] as const).map(tab => (
            <TouchableOpacity
              key={tab}
              className={`flex-1 py-3 rounded-xl ${
                activeTab === tab ? 'bg-primary-600' : ''
              }`}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                className={`text-center font-semibold capitalize ${
                  activeTab === tab ? 'text-white' : 'text-white/70'
                }`}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </LinearGradient>

      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        {filteredTrips.length === 0 ? (
          <Animated.View
            entering={FadeInDown.delay(200).duration(800)}
            className="items-center justify-center mt-20"
          >
            <Text className="text-6xl mb-4">✈️</Text>
            <Text className="text-white text-xl font-bold mb-2">No trips yet</Text>
            <Text className="text-white/70 text-center mb-6">
              Start planning your next adventure with Tripy AI
            </Text>
            <TouchableOpacity className="bg-primary-600 rounded-2xl px-8 py-4">
              <Text className="text-white font-bold text-lg">Plan a Trip</Text>
            </TouchableOpacity>
          </Animated.View>
        ) : (
          filteredTrips.map((trip, index) => (
            <Animated.View
              key={trip.id}
              entering={FadeInDown.delay(200 + index * 100).duration(800)}
              className="mb-4"
            >
              <TouchableOpacity className="bg-dark-800 rounded-2xl overflow-hidden">
                <View className="h-32 bg-primary-900 items-center justify-center">
                  <Text className="text-6xl">{trip.image}</Text>
                </View>
                <View className="p-4">
                  <View className="flex-row justify-between items-start mb-2">
                    <View className="flex-1">
                      <Text className="text-white text-xl font-bold mb-1">
                        {trip.destination}
                      </Text>
                      <Text className="text-white/70">{trip.dates}</Text>
                    </View>
                    <View
                      className={`px-3 py-1 rounded-full ${
                        trip.status === 'upcoming'
                          ? 'bg-green-500/20'
                          : 'bg-gray-500/20'
                      }`}
                    >
                      <Text
                        className={`text-xs font-semibold capitalize ${
                          trip.status === 'upcoming'
                            ? 'text-green-500'
                            : 'text-gray-500'
                        }`}
                      >
                        {trip.status}
                      </Text>
                    </View>
                  </View>

                  <View className="flex-row flex-wrap mt-3">
                    {trip.bookings.map((booking, idx) => (
                      <View
                        key={idx}
                        className="bg-dark-700 rounded-lg px-3 py-1 mr-2 mb-2"
                      >
                        <Text className="text-white/70 text-xs">{booking}</Text>
                      </View>
                    ))}
                  </View>

                  <View className="flex-row mt-4 space-x-2">
                    <TouchableOpacity className="flex-1 bg-primary-600 rounded-xl py-3 items-center mr-2">
                      <Text className="text-white font-semibold">View Details</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="flex-1 bg-dark-700 rounded-xl py-3 items-center">
                      <Text className="text-white font-semibold">Download</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableOpacity>
            </Animated.View>
          ))
        )}
      </ScrollView>
    </View>
  );
}
