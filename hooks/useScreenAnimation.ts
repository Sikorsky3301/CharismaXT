import React from 'react';
import { useFocusEffect } from 'expo-router';
import { useSharedValue, useAnimatedStyle, withTiming, Easing } from 'react-native-reanimated';

/**
 * Returns an animated style that fades + slides up each time the screen gains focus.
 * Wrap the screen's root Animated.View with this style.
 */
export function useScreenAnimation(duration = 260, distance = 14) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(distance);

  useFocusEffect(
    React.useCallback(() => {
      opacity.value = 0;
      translateY.value = distance;
      opacity.value = withTiming(1, { duration, easing: Easing.out(Easing.quad) });
      translateY.value = withTiming(0, { duration, easing: Easing.out(Easing.quad) });
    }, [])
  );

  return useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));
}
