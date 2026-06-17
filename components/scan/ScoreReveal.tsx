import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withDelay,
  runOnJS,
} from 'react-native-reanimated';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { scoreTier } from '../../lib/charismaScore';

interface Props {
  score: number;
  onRevealComplete?: () => void;
}

export function ScoreReveal({ score, onRevealComplete }: Props) {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const tier = scoreTier(score);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 400 });
    scale.value = withDelay(200, withSpring(1, { damping: 12, stiffness: 120 }, (finished) => {
      if (finished && onRevealComplete) runOnJS(onRevealComplete)();
    }));
  }, []);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <Text style={styles.label}>CharismaXT Score</Text>
      <Text style={[styles.score, { color: tier.color }]}>{score}</Text>
      <View style={[styles.tierPill, { backgroundColor: `${tier.color}22` }]}>
        <Text style={[styles.tierText, { color: tier.color }]}>{tier.label}</Text>
      </View>
      <Text style={styles.disclaimer}>
        ✨ This is a fun, motivational score — not a scientific measure.{'\n'}
        Your worth is not a number. Keep building.
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 12 },
  label: { fontFamily: FontFamily.medium, fontSize: FontSize.base, color: Colors.textMuted, letterSpacing: 1, textTransform: 'uppercase' },
  score: { fontFamily: FontFamily.black, fontSize: 96, lineHeight: 100 },
  tierPill: { paddingHorizontal: 20, paddingVertical: 6, borderRadius: 99 },
  tierText: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, textTransform: 'uppercase', letterSpacing: 2 },
  disclaimer: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textMuted, textAlign: 'center', lineHeight: 18, marginTop: 8, maxWidth: 280 },
});
