import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { Radius, Spacing } from '../../constants/layout';
import { Exercise } from '../../types';
import { Badge } from '../ui/Badge';

interface Props {
  exercise: Exercise;
  onPress?: () => void;
  showCheck?: boolean;
  checked?: boolean;
}

export function ExerciseRow({ exercise, onPress, showCheck, checked }: Props) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.75}>
      <View style={[styles.iconBox, checked && styles.iconChecked]}>
        <Text style={styles.icon}>💪</Text>
      </View>
      <View style={styles.info}>
        <Text style={[styles.name, checked && styles.nameChecked]}>{exercise.name}</Text>
        <View style={styles.meta}>
          <Text style={styles.metaText}>{exercise.sets} sets × {exercise.reps} reps</Text>
          <Text style={styles.metaText}>· {exercise.rest_sec}s rest</Text>
        </View>
        <View style={styles.muscles}>
          {exercise.muscle_groups.slice(0, 2).map((m, i) => (
            <Badge key={i} label={m} color={Colors.textMuted} bgColor={Colors.cardBg2} style={{ marginRight: 4 }} />
          ))}
        </View>
      </View>
      {showCheck && (
        <View style={[styles.check, checked && styles.checkDone]}>
          {checked && <Text style={styles.checkMark}>✓</Text>}
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBg,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.cardBg2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconChecked: { backgroundColor: Colors.accentFaint },
  icon: { fontSize: 22 },
  info: { flex: 1, gap: 4 },
  name: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: Colors.text },
  nameChecked: { color: Colors.textMuted, textDecorationLine: 'line-through' },
  meta: { flexDirection: 'row', gap: 4 },
  metaText: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMuted },
  muscles: { flexDirection: 'row', marginTop: 2 },
  check: {
    width: 28,
    height: 28,
    borderRadius: Radius.full,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkDone: { backgroundColor: Colors.accent, borderColor: Colors.accent },
  checkMark: { fontFamily: FontFamily.bold, fontSize: 14, color: Colors.background },
});
