import { Exercise, WorkoutDay } from '../types';

export const MOCK_EXERCISES: Exercise[] = [
  { id: 'e1', name: 'Bench Press', category: 'Chest', muscle_groups: ['Chest', 'Triceps', 'Shoulders'], sets: 4, reps: 8, rest_sec: 90, description: 'Lie on bench, grip bar slightly wider than shoulders, lower to chest, press up explosively.' },
  { id: 'e2', name: 'Pull-Ups', category: 'Back', muscle_groups: ['Lats', 'Biceps', 'Rear Delt'], sets: 3, reps: 10, rest_sec: 90, description: 'Grip bar shoulder-width, hang fully, pull until chin clears bar, lower with control.' },
  { id: 'e3', name: 'Barbell Squat', category: 'Legs', muscle_groups: ['Quads', 'Glutes', 'Hamstrings'], sets: 4, reps: 8, rest_sec: 120, description: 'Bar on traps, feet shoulder-width, squat until thighs are parallel, drive through heels.' },
  { id: 'e4', name: 'Overhead Press', category: 'Shoulders', muscle_groups: ['Shoulders', 'Triceps', 'Core'], sets: 3, reps: 10, rest_sec: 90, description: 'Grip bar at shoulder height, press overhead until arms lock out, lower with control.' },
  { id: 'e5', name: 'Deadlift', category: 'Back', muscle_groups: ['Hamstrings', 'Glutes', 'Back', 'Traps'], sets: 3, reps: 6, rest_sec: 120, description: 'Hip hinge, grip bar just outside legs, drive hips forward to stand, lower with control.' },
  { id: 'e6', name: 'Dumbbell Curls', category: 'Arms', muscle_groups: ['Biceps', 'Forearms'], sets: 3, reps: 12, rest_sec: 60, description: 'Grip dumbbells palms up, curl to shoulders keeping elbows pinned, squeeze at top.' },
  { id: 'e7', name: 'Tricep Dips', category: 'Arms', muscle_groups: ['Triceps', 'Chest', 'Shoulders'], sets: 3, reps: 12, rest_sec: 60, description: 'Grip parallel bars, lower until elbows at 90°, press back up to lockout.' },
  { id: 'e8', name: 'Romanian Deadlift', category: 'Legs', muscle_groups: ['Hamstrings', 'Glutes', 'Lower Back'], sets: 3, reps: 10, rest_sec: 90, description: 'Hold bar at hip height, hinge forward keeping slight knee bend, feel hamstring stretch.' },
  { id: 'e9', name: 'Incline Dumbbell Press', category: 'Chest', muscle_groups: ['Upper Chest', 'Shoulders', 'Triceps'], sets: 3, reps: 10, rest_sec: 75, description: 'Set bench to 30–45°, press dumbbells up and slightly inward, control the descent.' },
  { id: 'e10', name: 'Cable Rows', category: 'Back', muscle_groups: ['Mid Back', 'Lats', 'Biceps'], sets: 3, reps: 12, rest_sec: 75, description: 'Sit at cable station, pull handle to abdomen, squeeze shoulder blades, return slowly.' },
  { id: 'e11', name: 'Leg Press', category: 'Legs', muscle_groups: ['Quads', 'Glutes', 'Hamstrings'], sets: 4, reps: 12, rest_sec: 90, description: 'Feet shoulder-width on platform, lower sled until 90°, press through heels.' },
  { id: 'e12', name: 'Lateral Raises', category: 'Shoulders', muscle_groups: ['Side Deltoid'], sets: 3, reps: 15, rest_sec: 60, description: 'Hold dumbbells at sides, raise to shoulder height with slight elbow bend, lower slowly.' },
  { id: 'e13', name: 'Plank', category: 'Core', muscle_groups: ['Core', 'Shoulders', 'Glutes'], sets: 3, reps: 1, rest_sec: 60, description: 'Hold push-up position on forearms, keep body straight, brace core throughout.', duration_min: 1 },
  { id: 'e14', name: 'Calf Raises', category: 'Legs', muscle_groups: ['Calves'], sets: 4, reps: 20, rest_sec: 45, description: 'Stand on edge of step, lower heel below platform, rise to toes, control descent.' },
  { id: 'e15', name: 'Face Pulls', category: 'Shoulders', muscle_groups: ['Rear Delt', 'Rotator Cuff', 'Traps'], sets: 3, reps: 15, rest_sec: 60, description: 'Set cable at forehead height, pull toward face with elbows flared, external rotate.' },
];

export const BEGINNER_WORKOUT_WEEK: WorkoutDay[] = [
  { day: 'Monday', focus: 'Push (Chest & Shoulders)', exercises: [MOCK_EXERCISES[0], MOCK_EXERCISES[3], MOCK_EXERCISES[6], MOCK_EXERCISES[11]] },
  { day: 'Tuesday', focus: 'Pull (Back & Biceps)', exercises: [MOCK_EXERCISES[1], MOCK_EXERCISES[9], MOCK_EXERCISES[5]] },
  { day: 'Wednesday', focus: 'Rest / Active Recovery', exercises: [] },
  { day: 'Thursday', focus: 'Legs', exercises: [MOCK_EXERCISES[2], MOCK_EXERCISES[7], MOCK_EXERCISES[10], MOCK_EXERCISES[13]] },
  { day: 'Friday', focus: 'Full Body', exercises: [MOCK_EXERCISES[8], MOCK_EXERCISES[4], MOCK_EXERCISES[12], MOCK_EXERCISES[14]] },
  { day: 'Saturday', focus: 'Arms & Core', exercises: [MOCK_EXERCISES[5], MOCK_EXERCISES[6], MOCK_EXERCISES[12]] },
  { day: 'Sunday', focus: 'Rest', exercises: [] },
];

export const MEAL_PRESETS = [
  { name: 'Chicken & Rice', calories: 480, protein_g: 42, carbs_g: 52, fat_g: 8 },
  { name: 'Greek Yogurt + Berries', calories: 180, protein_g: 18, carbs_g: 22, fat_g: 2 },
  { name: 'Protein Shake', calories: 220, protein_g: 30, carbs_g: 12, fat_g: 4 },
  { name: 'Eggs & Toast', calories: 320, protein_g: 22, carbs_g: 28, fat_g: 14 },
  { name: 'Salmon & Veggies', calories: 420, protein_g: 36, carbs_g: 18, fat_g: 18 },
  { name: 'Oatmeal', calories: 290, protein_g: 10, carbs_g: 52, fat_g: 6 },
  { name: 'Steak & Potatoes', calories: 620, protein_g: 48, carbs_g: 44, fat_g: 22 },
  { name: 'Banana', calories: 105, protein_g: 1, carbs_g: 27, fat_g: 0 },
];

export const MOTIVATIONAL_NUDGES = [
  "Every rep is a vote for the person you're becoming.",
  "Your future self is counting on today's you.",
  "Consistency beats perfection — show up.",
  "Small daily improvements lead to stunning results.",
  "The gym is where excuses go to die.",
  "Discipline is choosing between what you want now and what you want most.",
  "Your only competition is yesterday's version of you.",
  "Strong body, sharp mind, confident presence.",
];
