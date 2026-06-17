import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { OnboardingState, Profile } from '../types';

interface ProfileStore {
  profile: Profile | null;
  onboarding: Partial<OnboardingState>;
  _hasHydrated: boolean;
  setProfile: (p: Profile | null) => void;
  updateOnboarding: (patch: Partial<OnboardingState>) => void;
  resetOnboarding: () => void;
}

const defaultOnboarding: Partial<OnboardingState> = {
  goals: [],
  age: 25,
  height_cm: 175,
  weight_kg: 75,
  target_weight_kg: 70,
  activity_level: 'moderately_active',
  experience: 'beginner',
  name: '',
};

export const useProfileStore = create<ProfileStore>()(
  persist(
    (set) => ({
      profile: null,
      onboarding: defaultOnboarding,
      _hasHydrated: false,
      setProfile: (profile) => set({ profile }),
      updateOnboarding: (patch) =>
        set((s) => ({ onboarding: { ...s.onboarding, ...patch } })),
      resetOnboarding: () => set({ onboarding: defaultOnboarding }),
    }),
    {
      name: 'charismaxt-profile',
      storage: createJSONStorage(() => AsyncStorage),
      // Only persist real data — _hasHydrated always starts false
      partialize: (state) => ({
        profile: state.profile,
        onboarding: state.onboarding,
      }),
      onRehydrateStorage: () => (_state, error) => {
        if (!error) {
          useProfileStore.setState({ _hasHydrated: true });
        }
      },
    }
  )
);
