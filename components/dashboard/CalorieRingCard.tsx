import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { Radius, Spacing } from '../../constants/layout';
import { ProgressRing } from '../ui/ProgressRing';
import { MacroTargets, DailyLog } from '../../types';

interface Props {
  targets: MacroTargets;
  log: DailyLog;
}

export function CalorieRingCard({ targets, log }: Props) {
  const remaining = Math.max(0, targets.calories - log.total_cal);
  const progress = Math.min(1, log.total_cal / (targets.calories || 1));

  return (
    <LinearGradient colors={['#1D2A0A', '#1D1D1D']} style={styles.card}>
      <View style={styles.left}>
        <Text style={styles.label}>Calories Burned</Text>
        <Text style={styles.big}>{log.total_cal.toLocaleString()}</Text>
        <Text style={styles.sub}>of {targets.calories.toLocaleString()} kcal</Text>
        <Text style={styles.remaining}>{remaining.toLocaleString()} kcal remaining</Text>
      </View>
      <ProgressRing size={110} strokeWidth={10} progress={progress} color={Colors.accent} bg={Colors.border}>
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.pct}>{Math.round(progress * 100)}%</Text>
        </View>
      </ProgressRing>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.lg,
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  left: { flex: 1 },
  label: { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: Colors.accent, marginBottom: Spacing.xs },
  big: { fontFamily: FontFamily.bold, fontSize: FontSize['4xl'], color: Colors.text },
  sub: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMuted },
  remaining: { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: Colors.accentDim, marginTop: 4 },
  pct: { fontFamily: FontFamily.bold, fontSize: FontSize.base, color: Colors.text },
});
