import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Meal, DailyLog, MacroTargets } from '../types';
import { todayISO } from '../utils/dateUtils';

interface NutritionStore {
  meals: Meal[];
  dailyLogs: DailyLog[];
  targets: MacroTargets;
  setTargets: (t: MacroTargets) => void;
  addMeal: (meal: Omit<Meal, 'id' | 'user_id' | 'logged_at'>) => void;
  removeMeal: (id: string) => void;
  addWater: (ml: number) => void;
  getTodayLog: () => DailyLog;
  getTodayMeals: () => Meal[];
}

function emptyDailyLog(date: string): DailyLog {
  return { id: date, user_id: '', date, total_cal: 0, protein_g: 0, carbs_g: 0, fat_g: 0, water_ml: 0 };
}

export const useNutritionStore = create<NutritionStore>()(
  persist(
    (set, get) => ({
      meals: [],
      dailyLogs: [],
      targets: { calories: 2000, protein_g: 150, carbs_g: 200, fat_g: 65 },

      setTargets: (targets) => set({ targets }),

      addMeal: (meal) => {
        const newMeal: Meal = {
          ...meal,
          id: Date.now().toString(),
          user_id: '',
          logged_at: new Date().toISOString(),
        };
        set((s) => {
          const meals = [newMeal, ...s.meals];
          const today = todayISO();
          const todayMeals = meals.filter((m) => m.logged_at.startsWith(today));
          const total_cal = todayMeals.reduce((a, m) => a + m.calories, 0);
          const protein_g = todayMeals.reduce((a, m) => a + m.protein_g, 0);
          const carbs_g = todayMeals.reduce((a, m) => a + m.carbs_g, 0);
          const fat_g = todayMeals.reduce((a, m) => a + m.fat_g, 0);
          const dailyLogs = s.dailyLogs.filter((l) => l.date !== today);
          const existing = s.dailyLogs.find((l) => l.date === today) ?? emptyDailyLog(today);
          return { meals, dailyLogs: [{ ...existing, total_cal, protein_g, carbs_g, fat_g }, ...dailyLogs] };
        });
      },

      removeMeal: (id) => {
        set((s) => ({ meals: s.meals.filter((m) => m.id !== id) }));
      },

      addWater: (ml) => {
        const today = todayISO();
        set((s) => {
          const existing = s.dailyLogs.find((l) => l.date === today) ?? emptyDailyLog(today);
          const updated = { ...existing, water_ml: (existing.water_ml ?? 0) + ml };
          return { dailyLogs: [updated, ...s.dailyLogs.filter((l) => l.date !== today)] };
        });
      },

      getTodayLog: () => {
        const today = todayISO();
        return get().dailyLogs.find((l) => l.date === today) ?? emptyDailyLog(today);
      },

      getTodayMeals: () => {
        const today = todayISO();
        return get().meals.filter((m) => m.logged_at.startsWith(today));
      },
    }),
    {
      name: 'charismaxt-nutrition',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
