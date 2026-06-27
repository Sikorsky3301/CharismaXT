import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';

export const paperDarkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary:              '#A78BFA',   // vivid5 — violet
    onPrimary:            '#FFFFFF',
    primaryContainer:     '#1C1040',
    onPrimaryContainer:   '#EAF4FF',
    secondary:            '#6366F1',   // vivid1 — indigo
    onSecondary:          '#FFFFFF',
    secondaryContainer:   '#0E0A2C',
    onSecondaryContainer: '#A78BFA',
    tertiary:             '#10B981',   // vivid4 — emerald
    background:           '#07090F',
    onBackground:         '#EAF4FF',
    surface:              '#0E1520',
    onSurface:            '#EAF4FF',
    surfaceVariant:       '#152030',
    onSurfaceVariant:     '#7BA3C0',
    outline:              '#1C3050',
    outlineVariant:       '#1C3050',
    error:                '#F87171',
    onError:              '#07090F',
    errorContainer:       '#200808',
    onErrorContainer:     '#F87171',
    inverseSurface:       '#EAF4FF',
    inverseOnSurface:     '#07090F',
    inversePrimary:       '#6366F1',
    shadow:               '#000000',
    scrim:                '#020508',
    backdrop:             '#020508',
  },
};

export const paperLightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary:              '#7C3AED',   // vivid5 — violet
    onPrimary:            '#FFFFFF',
    primaryContainer:     '#F3E8FF',
    onPrimaryContainer:   '#1A0800',
    secondary:            '#4F46E5',   // vivid1 — indigo
    onSecondary:          '#FFFFFF',
    secondaryContainer:   '#EEF2FF',
    onSecondaryContainer: '#4F46E5',
    tertiary:             '#059669',   // vivid4 — emerald
    background:           '#FFF8F2',
    onBackground:         '#1A0800',
    surface:              '#FFFFFF',
    onSurface:            '#1A0800',
    surfaceVariant:       '#FFF0E4',
    onSurfaceVariant:     '#7C4A1E',
    outline:              '#FCD9B6',
    outlineVariant:       '#FCD9B6',
    error:                '#DC2626',
    onError:              '#FFFFFF',
    errorContainer:       '#FEE2E2',
    onErrorContainer:     '#7F1D1D',
    inverseSurface:       '#1A0800',
    inverseOnSurface:     '#FFF8F2',
    inversePrimary:       '#D97706',
    shadow:               '#000000',
    scrim:                '#1A0800',
    backdrop:             '#1A0800',
  },
};
