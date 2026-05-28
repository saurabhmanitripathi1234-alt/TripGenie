import { create } from 'zustand';
import { voiceService } from '@/services/voiceService';

interface VoiceState {
  isListening: boolean;
  transcript: string;
  isSpeaking: boolean;
  
  startListening: () => Promise<void>;
  stopListening: () => Promise<void>;
  setTranscript: (text: string) => void;
  speak: (text: string) => Promise<void>;
  stopSpeaking: () => void;
}

export const useVoiceStore = create<VoiceState>((set, get) => ({
  isListening: false,
  transcript: '',
  isSpeaking: false,

  startListening: async () => {
    set({ isListening: true, transcript: '' });
    try {
      await voiceService.startRecording((transcript) => {
        set({ transcript });
      });
    } catch (error) {
      console.error('Failed to start listening:', error);
      set({ isListening: false });
    }
  },

  stopListening: async () => {
    set({ isListening: false });
    await voiceService.stopRecording();
  },

  setTranscript: (text) => {
    set({ transcript: text });
  },

  speak: async (text) => {
    set({ isSpeaking: true });
    try {
      await voiceService.speak(text);
    } finally {
      set({ isSpeaking: false });
    }
  },

  stopSpeaking: () => {
    voiceService.stopSpeaking();
    set({ isSpeaking: false });
  },
}));
