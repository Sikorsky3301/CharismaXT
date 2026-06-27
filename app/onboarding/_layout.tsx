import { Stack } from 'expo-router';
import { useColors } from '../../context/ThemeContext';

export default function OnboardingLayout() {
  const C = useColors();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: C.background },
        gestureEnabled: false,
        animation: 'slide_from_right',
      }}
    />
  );
}
