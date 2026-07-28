import { create } from 'zustand';

interface AppState {
  isLoaded: boolean;
  setIsLoaded: (val: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isLoaded: false,
  setIsLoaded: (val) => set({ isLoaded: val }),
}));
