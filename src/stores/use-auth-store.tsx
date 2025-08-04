import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type User = {
  userId: string;
  username: string;
  token: string | null;
  emailOrPhoneNumber: string;
  password: string;
  rememberMe: boolean;
};

interface AuthState {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  isAuthUser: boolean;
}

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthUser: false,
      login: (user: User) =>
        set({
          user,
          isAuthUser: true,
        }),
      logout: () =>
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                token: null,
              }
            : null,
          isAuthUser: false,
        })),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useAuthStore;
