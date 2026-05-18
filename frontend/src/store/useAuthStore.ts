import { create } from 'zustand';
import { User } from '../types';
import { authApi, userApi } from '../services/api';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  fetchMe: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  isLoading: false,

  login: async (email, password) => {
    const res = await authApi.login({ email, password });
    const token = res.data.access_token;
    localStorage.setItem('token', token);
    set({ token });
    const userRes = await userApi.getMe();
    set({ user: userRes.data });
  },

  register: async (data) => {
    await authApi.register(data);
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },

  fetchMe: async () => {
    try {
      const res = await userApi.getMe();
      set({ user: res.data });
    } catch {
      localStorage.removeItem('token');
      set({ user: null, token: null });
    }
  },
}));
