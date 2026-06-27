import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay } from 'react-native-reanimated';
import { FontFamily, FontSize } from '../../constants/typography';
import { Radius } from '../../constants/layout';
import { useColors } from '../../context/ThemeContext';

interface Props {
  label: string;
  value: number;
  max?: number;
  color: string;
  delay?: number;
}

export function SubScoreBar({ label, value, max = 250, color, delay = 0 }: Props) {
  const C = useColors();
  const width = useSharedValue(0);

  useEffect(() => {
    width.value = withDelay(delay, withTiming(value / max, { duration: 800 }));
  }, [value]);

  const barStyle = useAnimatedStyle(() => ({
    width: `${width.value * 100}%` as any,
    backgroundColor: color,
    height: '100%',
    borderRadius: Radius.full,
  }));

  return (
    <View style={{ gap: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ fontFamily: FontFamily.medium, fontSize: FontSize.base, color: C.text }}>{label}</Text>
        <Text style={{ fontFamily: FontFamily.bold, fontSize: FontSize.base, color }}>
          {value}<Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: C.textMuted }}>/{max}</Text>
        </Text>
      </View>
      <View style={{ height: 8, backgroundColor: C.border, borderRadius: Radius.full, overflow: 'hidden' }}>
        <Animated.View style={barStyle} />
      </View>
    </View>
  );
}
