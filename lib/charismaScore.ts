import { Profile, ScanResult } from '../types';
import { estimateBMI } from '../utils/bmr';

function hashString(str: string): number {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash) ^ str.charCodeAt(i);
  }
  return Math.abs(hash);
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export interface RawScores {
  jawline: number;
  leanness: number;
  symmetry: number;
  vibe: number;
  total: number;
}

export function computeCharismaScore(
  imageUri: string,
  profile: Partial<Profile>,
  scanIndex: number = 0,
  recentWorkoutDays: number = 0
): RawScores {
  const seed = hashString(imageUri + (profile.id ?? 'anon'));

  // Base sub-scores from seed (each out of 250, seeded range 100–200)
  const baseJaw = (seed % 100) + 100;
  const baseLean = ((seed >> 3) % 100) + 100;
  const baseSym = ((seed >> 6) % 100) + 100;
  const baseVibe = ((seed >> 9) % 100) + 100;

  // BMI modifier: lower BMI → better jawline & leanness
  const bmi = profile.weight_kg && profile.height_cm
    ? estimateBMI(profile.weight_kg, profile.height_cm)
    : 25;
  const bmiBonus = clamp((25 - bmi) * 3, -30, 30);

  // Experience bonus
  const expBonus = profile.experience === 'advanced' ? 15 : profile.experience === 'intermediate' ? 8 : 0;

  // Workout streak bonus (max +40)
  const workoutBonus = clamp(recentWorkoutDays * 4, 0, 40);

  // Scan progression drift (each scan gets slightly better, up to +60 total)
  const progressBonus = clamp(scanIndex * 8, 0, 60);

  const jawline = clamp(baseJaw + bmiBonus + progressBonus / 4, 60, 245);
  const leanness = clamp(baseLean + bmiBonus + workoutBonus / 2 + progressBonus / 4, 60, 245);
  const symmetry = clamp(baseSym + expBonus + progressBonus / 4, 60, 245);
  const vibe = clamp(baseVibe + expBonus + workoutBonus / 2 + progressBonus / 4, 60, 245);

  const total = Math.round(jawline + leanness + symmetry + vibe);

  return {
    jawline: Math.round(jawline),
    leanness: Math.round(leanness),
    symmetry: Math.round(symmetry),
    vibe: Math.round(vibe),
    total,
  };
}

export function scoreTier(total: number): { label: string; color: string } {
  if (total >= 900) return { label: 'Elite', color: '#D5FF5F' };
  if (total >= 750) return { label: 'High', color: '#60A5FA' };
  if (total >= 600) return { label: 'Good', color: '#4ADE80' };
  if (total >= 450) return { label: 'Rising', color: '#FBBF24' };
  return { label: 'Building', color: '#F472B6' };
}
