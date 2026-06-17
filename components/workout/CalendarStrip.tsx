import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { Radius, Spacing } from '../../constants/layout';
import { getWeekDays, todayISO } from '../../utils/dateUtils';

interface Props {
  selectedDate: string;
  onSelect: (date: string) => void;
  workoutDates?: string[];
}

export function CalendarStrip({ selectedDate, onSelect, workoutDates = [] }: Props) {
  const days = getWeekDays();
  const today = todayISO();

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.strip}>
      {days.map((d) => {
        const isSelected = d.iso === selectedDate;
        const isToday = d.iso === today;
        const hasWorkout = workoutDates.includes(d.iso);

        return (
          <TouchableOpacity key={d.iso} style={[styles.day, isSelected && styles.daySelected]} onPress={() => onSelect(d.iso)}>
            <Text style={[styles.dayLabel, isSelected && styles.textSelected, isToday && styles.textToday]}>{d.label}</Text>
            <Text style={[styles.dayNum, isSelected && styles.textSelected]}>{d.dayNum}</Text>
            {hasWorkout && <View style={[styles.dot, isSelected && styles.dotSelected]} />}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  strip: { paddingHorizontal: Spacing.base, gap: Spacing.sm },
  day: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.lg,
    minWidth: 48,
    backgroundColor: Colors.cardBg,
    gap: 4,
  },
  daySelected: { backgroundColor: Colors.accent },
  dayLabel: { fontFamily: FontFamily.medium, fontSize: FontSize.xs, color: Colors.textMuted },
  dayNum: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.text },
  textSelected: { color: Colors.background },
  textToday: { color: Colors.accent },
  dot: { width: 5, height: 5, borderRadius: Radius.full, backgroundColor: Colors.accent },
  dotSelected: { backgroundColor: Colors.background },
});
