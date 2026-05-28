import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '@/services/authService';

interface User {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  setUser: (user: User) => void;
  setToken: (token: string) => void;
  sendOTP: (phone: string) => Promise<void>;
  verifyOTP: (phone: string, otp: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithApple: () => Promise<void>;
  logout: () => Promise<void>;
  validateToken: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,

  setUser: (user) => set({ user, isAuthenticated: true }),
  
  setToken: async (token) => {
    await AsyncStorage.setItem('auth_token', token);
    set({ token, isAuthenticated: true });
  },

  sendOTP: async (phone) => {
    set({ isLoading: true });
    try {
      await authService.sendOTP(phone);
    } finally {
      set({ isLoading: false });
    }
  },

  verifyOTP: async (phone, otp) => {
    set({ isLoading: true });
    try {
      const response = await authService.verifyOTP(phone, otp);
      await get().setToken(response.token);
      set({ user: response.user });
    } finally {
      set({ isLoading: false });
    }
  },

  loginWithGoogle: async () => {
    set({ isLoading: true });
    try {
      const response = await authService.loginWithGoogle();
      await get().setToken(response.token);
      set({ user: response.user });
    } finally {
      set({ isLoading: false });
    }
  },

  loginWithApple: async () => {
    set({ isLoading: true });
    try {
      const response = await authService.loginWithApple();
      await get().setToken(response.token);
      set({ user: response.user });
    } finally {
      set({ isLoading: false });
    }
  },

  logout: async () => {
    await AsyncStorage.removeItem('auth_token');
    set({ user: null, token: null, isAuthenticated: false });
  },

  validateToken: async () => {
    const token = await AsyncStorage.getItem('auth_token');
    if (token) {
      try {
        const user = await authService.validateToken(token);
        set({ token, user, isAuthenticated: true });
      } catch {
        await get().logout();
      }
    }
  },
}));
