import { apiClient } from './apiClient';
import * as Google from 'expo-auth-session/providers/google';
import * as AppleAuthentication from 'expo-apple-authentication';

interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email?: string;
    phone?: string;
    avatar?: string;
  };
}

export const authService = {
  sendOTP: async (phone: string): Promise<void> => {
    await apiClient.post('/auth/send-otp', { phone });
  },

  verifyOTP: async (phone: string, otp: string): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/verify-otp', { phone, otp });
    return response.data;
  },

  loginWithGoogle: async (): Promise<AuthResponse> => {
    // Mock implementation - replace with actual Google OAuth
    return {
      token: 'mock_google_token',
      user: {
        id: '1',
        name: 'Google User',
        email: 'user@gmail.com',
      },
    };
  },

  loginWithApple: async (): Promise<AuthResponse> => {
    // Mock implementation - replace with actual Apple Sign In
    return {
      token: 'mock_apple_token',
      user: {
        id: '2',
        name: 'Apple User',
        email: 'user@icloud.com',
      },
    };
  },

  validateToken: async (token: string): Promise<any> => {
    const response = await apiClient.get('/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout');
  },
};
