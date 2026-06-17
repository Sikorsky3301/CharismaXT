import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScanResult } from '../types';

interface ScanStore {
  scans: ScanResult[];
  addScan: (scan: ScanResult) => void;
  getLatestScore: () => number;
  getScoreHistory: () => { date: string; score: number }[];
}

export const useScanStore = create<ScanStore>()(
  persist(
    (set, get) => ({
      scans: [],
      addScan: (scan) => set((s) => ({ scans: [scan, ...s.scans] })),
      getLatestScore: () => get().scans[0]?.total_score ?? 0,
      getScoreHistory: () =>
        get()
          .scans.slice(0, 10)
          .reverse()
          .map((s) => ({ date: s.created_at.split('T')[0], score: s.total_score })),
    }),
    {
      name: 'charismaxt-scans',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
