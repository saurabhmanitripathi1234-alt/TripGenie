import { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useChatStore } from '@/stores/chatStore';
import { useVoiceStore } from '@/stores/voiceStore';

const SUGGESTION_CHIPS = [
  '🏖️ Beach vacation under 30k',
  '🏔️ Mountain trek next month',
  '🏰 Historical places in Rajasthan',
  '🌴 Kerala backwaters trip',
];

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function ChatScreen() {
  const flatListRef = useRef<FlatList>(null);
  const { messages, sendMessage, isLoading } = useChatStore();
  const { isListening, startListening, stopListening } = useVoiceStore();
  const [input, setInput] = useState('');

  useEffect(() => {
    flatListRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    await sendMessage(userMessage);
  };

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleSuggestionPress = (suggestion: string) => {
    setInput(suggestion);
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isUser = item.role === 'user';

    return (
      <Animated.View
        entering={FadeInUp.duration(500)}
        className={`mb-4 ${isUser ? 'items-end' : 'items-start'}`}
      >
        <View
          className={`max-w-[80%] rounded-2xl p-4 ${
            isUser
              ? 'bg-primary-600'
              : 'bg-dark-800 border border-dark-700'
          }`}
        >
          <Text className={`text-base ${isUser ? 'text-white' : 'text-white'}`}>
            {item.content}
          </Text>
          <Text
            className={`text-xs mt-2 ${
              isUser ? 'text-white/70' : 'text-white/50'
            }`}
          >
            {new Date(item.timestamp).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Text>
        </View>
      </Animated.View>
    );
  };

  return (
    <View className="flex-1 bg-black">
      <LinearGradient
        colors={['#001d47', '#000000']}
        className="pt-12 pb-4 px-6"
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <View className="w-10 h-10 bg-primary-600 rounded-full items-center justify-center mr-3">
              <Text className="text-xl">🤖</Text>
            </View>
            <View>
              <Text className="text-white text-xl font-bold">Tripy AI</Text>
              <View className="flex-row items-center">
                <View className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                <Text className="text-white/70 text-sm">Online</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity className="w-10 h-10 bg-white/10 rounded-full items-center justify-center">
            <Ionicons name="ellipsis-vertical" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {messages.length === 0 ? (
        <View className="flex-1 justify-center items-center px-6">
          <Animated.View
            entering={FadeInDown.delay(200).duration(800)}
            className="items-center mb-8"
          >
            <Text className="text-6xl mb-4">✈️</Text>
            <Text className="text-white text-2xl font-bold mb-2 text-center">
              Hey! I'm Tripy
            </Text>
            <Text className="text-white/70 text-center text-base">
              Your AI travel assistant. Tell me where you want to go!
            </Text>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(400).duration(800)}
            className="w-full"
          >
            <Text className="text-white/70 text-sm mb-3">Try asking:</Text>
            {SUGGESTION_CHIPS.map((chip, index) => (
              <Animated.View
                key={index}
                entering={FadeInDown.delay(500 + index * 100).duration(800)}
              >
                <TouchableOpacity
                  className="bg-dark-800 border border-dark-700 rounded-2xl p-4 mb-3"
                  onPress={() => handleSuggestionPress(chip)}
                >
                  <Text className="text-white">{chip}</Text>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </Animated.View>
        </View>
      ) : (
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          contentContainerStyle={{ padding: 16 }}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
        />
      )}

      {isLoading && (
        <View className="px-6 pb-2">
          <View className="bg-dark-800 rounded-2xl p-4 flex-row items-center">
            <ActivityIndicator size="small" color="#0056e0" />
            <Text className="text-white/70 ml-3">Tripy is thinking...</Text>
          </View>
        </View>
      )}

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <View className="bg-dark-900 border-t border-dark-800 px-4 py-3">
          <View className="flex-row items-center">
            <View className="flex-1 bg-dark-800 rounded-full flex-row items-center px-4 mr-2">
              <TextInput
                className="flex-1 text-white text-base py-3"
                placeholder="Type your message..."
                placeholderTextColor="#666666"
                value={input}
                onChangeText={setInput}
                multiline
                maxLength={500}
              />
              <TouchableOpacity
                className={`w-10 h-10 rounded-full items-center justify-center ${
                  isListening ? 'bg-red-500' : 'bg-primary-600'
                }`}
                onPress={handleVoiceToggle}
              >
                <Ionicons
                  name={isListening ? 'stop' : 'mic'}
                  size={20}
                  color="white"
                />
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              className={`w-12 h-12 rounded-full items-center justify-center ${
                input.trim() ? 'bg-primary-600' : 'bg-dark-800'
              }`}
              onPress={handleSend}
              disabled={!input.trim() || isLoading}
            >
              <Ionicons name="send" size={20} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
