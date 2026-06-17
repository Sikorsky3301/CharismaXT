export type Gender = 'man' | 'woman' | 'prefer_not_to_say';
export type Goal = 'build_muscle' | 'lose_fat' | 'get_lean' | 'improve_charisma' | 'general_fitness';
export type ActivityLevel = 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extremely_active';
export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';
export type AIProvider = 'groq' | 'openai' | 'anthropic';

export interface Profile {
  id: string;
  user_id: string;
  name: string;
  gender: Gender;
  goals: Goal[];
  age: number;
  height_cm: number;
  weight_kg: number;
  target_weight_kg: number;
  activity_level: ActivityLevel;
  experience: ExperienceLevel;
  avatar_url?: string;
  charisma_score: number;
  streak: number;
  onboarding_done: boolean;
  created_at: string;
}

export interface ScanResult {
  id: string;
  user_id: string;
  photo_url?: string;
  total_score: number;
  jawline: number;
  leanness: number;
  symmetry: number;
  vibe: number;
  tips: string[];
  created_at: string;
}

export interface Exercise {
  id: string;
  name: string;
  category: string;
  muscle_groups: string[];
  sets: number;
  reps: number;
  rest_sec: number;
  description: string;
  duration_min?: number;
}

export interface WorkoutDay {
  day: string;
  focus: string;
  exercises: Exercise[];
}

export interface WorkoutPlan {
  id: string;
  user_id: string;
  name: string;
  goal: Goal;
  level: ExperienceLevel;
  schedule: WorkoutDay[];
  created_at: string;
}

export interface WorkoutLog {
  id: string;
  user_id: string;
  plan_id?: string;
  date: string;
  exercises_completed: ExerciseLog[];
  duration_min: number;
  completed_at: string;
}

export interface ExerciseLog {
  exercise_id: string;
  name: string;
  sets_completed: SetLog[];
}

export interface SetLog {
  set_number: number;
  reps: number;
  weight_kg?: number;
  completed: boolean;
}

export interface Meal {
  id: string;
  user_id: string;
  name: string;
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  logged_at: string;
}

export interface DailyLog {
  id: string;
  user_id: string;
  date: string;
  total_cal: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  water_ml: number;
}

export interface MacroTargets {
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
}

export interface AIProviderSettings {
  provider: AIProvider;
  api_key: string;
  model_name: string;
}

export interface OnboardingState {
  gender?: Gender;
  goals: Goal[];
  age: number;
  height_cm: number;
  weight_kg: number;
  target_weight_kg: number;
  activity_level: ActivityLevel;
  experience: ExperienceLevel;
  name: string;
}
