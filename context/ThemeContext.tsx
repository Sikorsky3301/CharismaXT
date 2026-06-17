import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { DarkColors, LightColors, AppColors } from '../constants/theme';
import { useSettingsStore } from '../store/settingsStore';

const ThemeContext = createContext<AppColors>(DarkColors);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const preference = useSettingsStore((s) => s.theme);
  const systemScheme = useColorScheme(); // reacts to Appearance.setColorScheme()

  const colors = useMemo<AppColors>(() => {
    const effective =
      preference === 'system'
        ? (systemScheme ?? 'dark')
        : preference;
    return effective === 'light' ? LightColors : DarkColors;
  }, [preference, systemScheme]);

  return (
    <ThemeContext.Provider value={colors}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useColors(): AppColors {
  return useContext(ThemeContext);
}
