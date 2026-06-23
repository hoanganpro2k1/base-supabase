import { create } from 'zustand';

export interface AuthUser {
  id: string;
  username: string;
  email?: string;
  name?: string;
  avatar?: string;
  role?: string;
}

interface AuthState {
  accessToken: string | null;
  user: AuthUser | null;
  setAuth: (accessToken: string, user?: AuthUser) => void;
  clearAuth: () => void;
  isInitialized: boolean;
  setInitialized: (status: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  user: null,
  isInitialized: false,

  setAuth: (accessToken, user) =>
    set((state) => ({
      accessToken,
      user: user || state.user,
      isInitialized: true,
    })),

  clearAuth: () => set({ accessToken: null, user: null, isInitialized: true }),

  setInitialized: (status) => set({ isInitialized: status }),
}));
