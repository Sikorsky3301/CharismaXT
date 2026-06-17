import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { WorkoutPlan, WorkoutLog, ExerciseLog } from '../types';
import { BEGINNER_WORKOUT_WEEK } from '../constants/mockData';
import { todayISO, getDayName } from '../utils/dateUtils';

interface WorkoutStore {
  plan: WorkoutPlan | null;
  logs: WorkoutLog[];
  activeSession: { exerciseLogs: ExerciseLog[]; startTime: number } | null;
  setPlan: (plan: WorkoutPlan) => void;
  addLog: (log: WorkoutLog) => void;
  startSession: () => void;
  endSession: (exerciseLogs: ExerciseLog[]) => void;
  cancelSession: () => void;
  getTodayWorkout: () => WorkoutPlan['schedule'][0] | null;
  getStreak: () => number;
}

export const useWorkoutStore = create<WorkoutStore>()(
  persist(
    (set, get) => ({
      plan: {
        id: 'default',
        user_id: '',
        name: 'Starter Plan',
        goal: 'general_fitness',
        level: 'beginner',
        schedule: BEGINNER_WORKOUT_WEEK,
        created_at: new Date().toISOString(),
      },
      logs: [],
      activeSession: null,

      setPlan: (plan) => set({ plan }),
      addLog: (log) => set((s) => ({ logs: [log, ...s.logs] })),
      startSession: () => set({ activeSession: { exerciseLogs: [], startTime: Date.now() } }),
      endSession: (exerciseLogs) => {
        const { activeSession, logs } = get();
        if (!activeSession) return;
        const log: WorkoutLog = {
          id: Date.now().toString(),
          user_id: '',
          date: todayISO(),
          exercises_completed: exerciseLogs,
          duration_min: Math.round((Date.now() - activeSession.startTime) / 60000),
          completed_at: new Date().toISOString(),
        };
        set({ logs: [log, ...logs], activeSession: null });
      },
      cancelSession: () => set({ activeSession: null }),

      getTodayWorkout: () => {
        const { plan } = get();
        if (!plan) return null;
        const today = getDayName(todayISO());
        return plan.schedule.find((d) => d.day === today) ?? plan.schedule[0];
      },

      getStreak: () => {
        const { logs } = get();
        if (!logs.length) return 0;
        let streak = 0;
        const today = new Date();
        for (let i = 0; i < 30; i++) {
          const d = new Date(today);
          d.setDate(today.getDate() - i);
          const iso = d.toISOString().split('T')[0];
          if (logs.some((l) => l.date === iso)) streak++;
          else if (i > 0) break;
        }
        return streak;
      },
    }),
    {
      name: 'charismaxt-workouts',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
