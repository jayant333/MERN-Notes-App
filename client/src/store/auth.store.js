
import { create } from "zustand";

const useAuthStore = create((set) => ({
  user: null,
  accessToken: null,

  isAuthenticated: false,
  isInitialized: false,

  setAuth: (user, accessToken) =>
    set({
      user,
      accessToken,
      isAuthenticated: true,
      isInitialized: true,
    }),

  setAccessToken: (accessToken) =>
    set({ accessToken }),

  setInitialized: () =>
    set({ isInitialized: true }),

  clearAuth: () =>
    set({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      isInitialized: true,
    }),
}));

export default useAuthStore;
