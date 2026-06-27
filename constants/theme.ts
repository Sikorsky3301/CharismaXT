export interface AppColors {
  background: string;
  cardBg: string;
  cardBg2: string;
  accent: string;
  accentDim: string;
  accentFaint: string;
  text: string;
  textMuted: string;
  textDim: string;
  border: string;
  success: string;
  successFaint: string;
  error: string;
  errorFaint: string;
  warning: string;
  warningFaint: string;
  overlay: string;
  white: string;
  transparent: string;
  protein: string;
  carbs: string;
  fat: string;
  jawline: string;
  leanness: string;
  symmetry: string;
  vibe: string;
  // ── Multi-color vivid system ──────────────────────────
  vivid1: string;   // indigo  – calories / nutrition
  vivid2: string;   // rose    – workout / training
  vivid3: string;   // amber   – streak / achievements
  vivid4: string;   // emerald – progress / health
  vivid5: string;   // violet  – charisma / personality
  vivid6: string;   // sky     – hydration / water
  onVivid: string;  // text on any vivid background
}

// ── Dark: deep blue-black canvas, electric multi-color accents ───────────────
export const DarkColors: AppColors = {
  background:   '#07090F',
  cardBg:       '#0E1520',
  cardBg2:      '#152030',
  accent:       '#38BDF8',
  accentDim:    '#0EA5E9',
  accentFaint:  '#071828',
  text:         '#EAF4FF',
  textMuted:    '#7BA3C0',
  textDim:      '#3D5A72',
  border:       '#1C3050',
  success:      '#34D399',
  successFaint: '#052010',
  error:        '#F87171',
  errorFaint:   '#200808',
  warning:      '#FBBF24',
  warningFaint: '#1A1000',
  overlay:      '#020508',
  white:        '#FFFFFF',
  transparent:  'transparent',
  protein:      '#60A5FA',
  carbs:        '#F472B6',
  fat:          '#FBBF24',
  jawline:      '#818CF8',
  leanness:     '#60A5FA',
  symmetry:     '#F472B6',
  vibe:         '#34D399',
  // vivid palette
  vivid1:  '#6366F1',   // indigo-500
  vivid2:  '#F43F5E',   // rose-500
  vivid3:  '#F59E0B',   // amber-500
  vivid4:  '#10B981',   // emerald-500
  vivid5:  '#A78BFA',   // violet-400
  vivid6:  '#38BDF8',   // sky-400
  onVivid: '#FFFFFF',
};

// ── Light: warm cream canvas, bold multi-color accents ───────────────────────
export const LightColors: AppColors = {
  background:   '#FFF8F2',
  cardBg:       '#FFFFFF',
  cardBg2:      '#FFF0E4',
  accent:       '#EA580C',
  accentDim:    '#C2410C',
  accentFaint:  '#FFEDD5',
  text:         '#1A0800',
  textMuted:    '#7C4A1E',
  textDim:      '#B07040',
  border:       '#FCD9B6',
  success:      '#15803D',
  successFaint: '#DCFCE7',
  error:        '#DC2626',
  errorFaint:   '#FEE2E2',
  warning:      '#D97706',
  warningFaint: '#FEF3C7',
  overlay:      '#1A0800',
  white:        '#FFFFFF',
  transparent:  'transparent',
  protein:      '#4F46E5',
  carbs:        '#E11D48',
  fat:          '#D97706',
  jawline:      '#4F46E5',
  leanness:     '#4F46E5',
  symmetry:     '#E11D48',
  vibe:         '#059669',
  // vivid palette
  vivid1:  '#4F46E5',   // indigo-600
  vivid2:  '#E11D48',   // rose-600
  vivid3:  '#D97706',   // amber-600
  vivid4:  '#059669',   // emerald-600
  vivid5:  '#7C3AED',   // violet-600
  vivid6:  '#0284C7',   // sky-600
  onVivid: '#FFFFFF',
};
