import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { Radius, Spacing } from '../../constants/layout';
import { Badge } from '../ui/Badge';
import { WorkoutDay } from '../../types';

interface Props {
  workout: WorkoutDay | null;
  onStart: () => void;
}

export function TodayWorkoutCard({ workout, onStart }: Props) {
  if (!workout || !workout.exercises.length) {
    return (
      <View style={styles.card}>
        <View style={styles.restRow}>
          <MaterialCommunityIcons name="meditation" size={32} color={Colors.textMuted} />
          <View style={{ flex: 1 }}>
            <Text style={styles.restTitle}>Rest Day</Text>
            <Text style={styles.restSub}>Recovery is where growth happens. Stretch, walk, hydrate.</Text>
          </View>
        </View>
      </View>
    );
  }

  const totalSets = workout.exercises.reduce((a, e) => a + e.sets, 0);
  const estMin = workout.exercises.reduce((a, e) => a + (e.sets * (e.rest_sec + 45)) / 60, 0);

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.info}>
          <Badge label="Today" color={Colors.accent} bgColor={Colors.accentFaint} />
          <Text style={styles.title}>{workout.focus}</Text>
          <View style={styles.meta}>
            <View style={styles.metaChip}>
              <Ionicons name="time-outline" size={13} color={Colors.textMuted} />
              <Text style={styles.metaText}>{Math.round(estMin)} min</Text>
            </View>
            <View style={styles.metaChip}>
              <MaterialCommunityIcons name="dumbbell" size={13} color={Colors.textMuted} />
              <Text style={styles.metaText}>{workout.exercises.length} exercises</Text>
            </View>
            <View style={styles.metaChip}>
              <Ionicons name="list-outline" size={13} color={Colors.textMuted} />
              <Text style={styles.metaText}>{totalSets} sets</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.playBtn} onPress={onStart} activeOpacity={0.85}>
          <Ionicons name="play" size={18} color={Colors.background} style={{ marginLeft: 2 }} />
        </TouchableOpacity>
      </View>
      <View style={styles.divider} />
      <View style={styles.exerciseList}>
        {workout.exercises.slice(0, 3).map((ex, i) => (
          <View key={i} style={styles.exerciseRow}>
            <View style={styles.exerciseDot} />
            <Text style={styles.exerciseName}>{ex.name}</Text>
            <Text style={styles.exerciseDetail}>{ex.sets}×{ex.reps}</Text>
          </View>
        ))}
        {workout.exercises.length > 3 && (
          <Text style={styles.more}>+{workout.exercises.length - 3} more exercises</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.cardBg,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  info: { flex: 1, gap: 6 },
  title: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.text },
  meta: { flexDirection: 'row', gap: Spacing.sm, flexWrap: 'wrap' },
  metaChip: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textMuted },
  playBtn: {
    width: 46,
    height: 46,
    borderRadius: Radius.full,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: Spacing.md },
  exerciseList: { gap: 8 },
  exerciseRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  exerciseDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: Colors.accent, opacity: 0.6 },
  exerciseName: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMuted, flex: 1 },
  exerciseDetail: { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, color: Colors.text },
  more: { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: Colors.accent, marginTop: 2 },
  restRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  restTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.base, color: Colors.text, marginBottom: 2 },
  restSub: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMuted, lineHeight: 20 },
});
