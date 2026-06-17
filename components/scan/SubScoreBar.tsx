import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay } from 'react-native-reanimated';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { Radius, Spacing } from '../../constants/layout';

interface Props {
  label: string;
  value: number;
  max?: number;
  color: string;
  delay?: number;
}

export function SubScoreBar({ label, value, max = 250, color, delay = 0 }: Props) {
  const width = useSharedValue(0);

  useEffect(() => {
    width.value = withDelay(delay, withTiming(value / max, { duration: 800 }));
  }, [value]);

  const barStyle = useAnimatedStyle(() => ({
    width: `${width.value * 100}%`,
    backgroundColor: color,
    height: '100%',
    borderRadius: Radius.full,
  }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={[styles.value, { color }]}>{value}<Text style={styles.max}>/{max}</Text></Text>
      </View>
      <View style={styles.track}>
        <Animated.View style={barStyle} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 8 },
  header: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { fontFamily: FontFamily.medium, fontSize: FontSize.base, color: Colors.text },
  value: { fontFamily: FontFamily.bold, fontSize: FontSize.base },
  max: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMuted },
  track: { height: 8, backgroundColor: Colors.border, borderRadius: Radius.full, overflow: 'hidden' },
});
