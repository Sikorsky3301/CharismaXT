import { ActivityLevel, Goal, MacroTargets } from '../types';

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  lightly_active: 1.375,
  moderately_active: 1.55,
  very_active: 1.725,
  extremely_active: 1.9,
};

const GOAL_ADJUSTMENTS: Record<Goal, number> = {
  lose_fat: -500,
  get_lean: -250,
  general_fitness: 0,
  improve_charisma: 0,
  build_muscle: 300,
};

export function calculateBMR(
  weightKg: number,
  heightCm: number,
  age: number,
  gender: 'man' | 'woman' | 'prefer_not_to_say'
): number {
  // Mifflin-St Jeor
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return gender === 'woman' ? base - 161 : base + 5;
}

export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  return Math.round(bmr * ACTIVITY_MULTIPLIERS[activityLevel]);
}

export function calculateTargetCalories(tdee: number, primaryGoal: Goal): number {
  return tdee + (GOAL_ADJUSTMENTS[primaryGoal] ?? 0);
}

export function calculateMacros(calories: number, goal: Goal): MacroTargets {
  let proteinRatio: number, fatRatio: number;

  switch (goal) {
    case 'build_muscle':
      proteinRatio = 0.30; fatRatio = 0.25; break;
    case 'lose_fat':
      proteinRatio = 0.40; fatRatio = 0.25; break;
    case 'get_lean':
      proteinRatio = 0.35; fatRatio = 0.25; break;
    default:
      proteinRatio = 0.30; fatRatio = 0.30; break;
  }

  const protein_g = Math.round((calories * proteinRatio) / 4);
  const fat_g = Math.round((calories * fatRatio) / 9);
  const carbs_g = Math.round((calories - protein_g * 4 - fat_g * 9) / 4);

  return { calories, protein_g, fat_g, carbs_g };
}

export function estimateBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}
