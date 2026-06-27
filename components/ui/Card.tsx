import React from 'react';
import { View, ViewStyle, StyleProp, Pressable } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Radius, Spacing } from '../../constants/layout';
import { useColors } from '../../context/ThemeContext';

interface Props {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padding?: number;
  onPress?: () => void;
}

export function Card({ children, style, padding = Spacing.base, onPress }: Props) {
  const C = useColors();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const baseStyle = {
    backgroundColor: C.cardBg,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: C.border,
    padding,
  };

  if (!onPress) {
    return (
      <View style={[baseStyle, style]}>
        {children}
      </View>
    );
  }

  return (
    <Pressable
      onPressIn={() => { scale.value = withSpring(0.97, { damping: 15, stiffness: 300 }); }}
      onPressOut={() => { scale.value = withSpring(1.0, { damping: 15, stiffness: 300 }); }}
      onPress={onPress}
    >
      <Animated.View style={[baseStyle, animStyle, style]}>
        {children}
      </Animated.View>
    </Pressable>
  );
}
