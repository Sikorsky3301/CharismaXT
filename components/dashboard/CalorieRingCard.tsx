import React from 'react';
import { View, Text } from 'react-native';
import { FontFamily, FontSize } from '../../constants/typography';
import { Radius, Spacing } from '../../constants/layout';
import { ProgressRing } from '../ui/ProgressRing';
import { MacroTargets, DailyLog } from '../../types';
import { useColors } from '../../context/ThemeContext';

interface Props {
  targets: MacroTargets;
  log: DailyLog;
}

export function CalorieRingCard({ targets, log }: Props) {
  const C = useColors();
  const remaining = Math.max(0, targets.calories - log.total_cal);
  const progress = Math.min(1, log.total_cal / (targets.calories || 1));

  return (
    <View style={{
      backgroundColor: C.cardBg,
      borderRadius: Radius.lg,
      padding: Spacing.base,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderWidth: 1,
      borderColor: C.border,
    }}>
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: C.accent, marginBottom: Spacing.xs }}>
          Calories Burned
        </Text>
        <Text style={{ fontFamily: FontFamily.bold, fontSize: FontSize['4xl'], color: C.text }}>
          {log.total_cal.toLocaleString()}
        </Text>
        <Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: C.textMuted }}>
          of {targets.calories.toLocaleString()} kcal
        </Text>
        <Text style={{ fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: C.accentDim, marginTop: 4 }}>
          {remaining.toLocaleString()} kcal remaining
        </Text>
      </View>
      <ProgressRing size={110} strokeWidth={10} progress={progress} color={C.accent} bg={C.border}>
        <View style={{ alignItems: 'center' }}>
          <Text style={{ fontFamily: FontFamily.bold, fontSize: FontSize.base, color: C.text }}>
            {Math.round(progress * 100)}%
          </Text>
        </View>
      </ProgressRing>
    </View>
  );
}
