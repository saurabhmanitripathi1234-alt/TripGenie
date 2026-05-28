import { Audio } from 'expo-av';
import * as Speech from 'expo-speech';
import { apiClient } from './apiClient';

let recording: Audio.Recording | null = null;

export const voiceService = {
  startRecording: async (onTranscript: (text: string) => void): Promise<void> => {
    try {
      const permission = await Audio.requestPermissionsAsync();
      if (!permission.granted) {
        throw new Error('Microphone permission not granted');
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      recording = new Audio.Recording();
      await recording.prepareToRecordAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      await recording.startAsync();

      // Simulate real-time transcription
      // In production, use Whisper API or Deepgram
      const interval = setInterval(async () => {
        if (recording) {
          // Mock transcription - replace with actual API call
          onTranscript('Listening...');
        }
      }, 1000);

      (recording as any)._interval = interval;
    } catch (error) {
      console.error('Failed to start recording:', error);
      throw error;
    }
  },

  stopRecording: async (): Promise<string> => {
    if (!recording) return '';

    try {
      clearInterval((recording as any)._interval);
      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      recording = null;

      if (uri) {
        // Send audio to backend for transcription
        const transcript = await voiceService.transcribeAudio(uri);
        return transcript;
      }
      return '';
    } catch (error) {
      console.error('Failed to stop recording:', error);
      return '';
    }
  },

  transcribeAudio: async (audioUri: string): Promise<string> => {
    try {
      const formData = new FormData();
      formData.append('audio', {
        uri: audioUri,
        type: 'audio/m4a',
        name: 'recording.m4a',
      } as any);

      const response = await apiClient.post('/voice/transcribe', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data.transcript;
    } catch (error) {
      console.error('Transcription failed:', error);
      return '';
    }
  },

  speak: async (text: string): Promise<void> => {
    try {
      await Speech.speak(text, {
        language: 'en-US',
        pitch: 1.0,
        rate: 1.0,
      });
    } catch (error) {
      console.error('Speech failed:', error);
    }
  },

  stopSpeaking: () => {
    Speech.stop();
  },

  synthesizeSpeech: async (text: string): Promise<string> => {
    // Call backend TTS service (ElevenLabs)
    try {
      const response = await apiClient.post('/voice/synthesize', { text });
      return response.data.audioUrl;
    } catch (error) {
      console.error('TTS failed:', error);
      return '';
    }
  },
};
