import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemeChoice = 'dark' | 'light' | 'system';

interface SettingsStore {
  theme: ThemeChoice;
  setTheme: (t: ThemeChoice) => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      theme: 'dark',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'charismaxt-settings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
