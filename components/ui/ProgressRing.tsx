import React, { useEffect } from 'react';
import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, {
  useSharedValue, withTiming, withDelay, useAnimatedProps, Easing,
} from 'react-native-reanimated';
import { Colors } from '../../constants/colors';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface Props {
  size: number;
  strokeWidth: number;
  progress: number; // 0–1
  color?: string;
  bg?: string;
  children?: React.ReactNode;
}

export function ProgressRing({
  size, strokeWidth, progress,
  color = Colors.accent, bg = Colors.border, children,
}: Props) {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const targetOffset = circ * (1 - clampedProgress);

  const dashOffset = useSharedValue(circ); // start fully hidden

  useEffect(() => {
    dashOffset.value = withDelay(
      120,
      withTiming(targetOffset, { duration: 950, easing: Easing.out(Easing.cubic) })
    );
  }, [targetOffset]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: dashOffset.value,
  }));

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        {/* Track */}
        <Circle
          cx={size / 2} cy={size / 2} r={r}
          stroke={bg} strokeWidth={strokeWidth} fill="none"
        />
        {/* Animated progress arc */}
        <AnimatedCircle
          cx={size / 2} cy={size / 2} r={r}
          stroke={color} strokeWidth={strokeWidth} fill="none"
          strokeDasharray={circ}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          animatedProps={animatedProps}
        />
      </Svg>
      {children}
    </View>
  );
}
