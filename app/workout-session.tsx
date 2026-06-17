import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Colors } from '../constants/colors';
import { FontFamily, FontSize } from '../constants/typography';
import { Spacing, Radius } from '../constants/layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useWorkoutStore } from '../store/workoutStore';
import { ExerciseLog, SetLog } from '../types';

export default function WorkoutSession() {
  const { getTodayWorkout, endSession, cancelSession } = useWorkoutStore();
  const todayWorkout = getTodayWorkout();
  const [elapsed, setElapsed] = useState(0);
  const [exerciseLogs, setExerciseLogs] = useState<ExerciseLog[]>(() =>
    (todayWorkout?.exercises ?? []).map((ex) => ({
      exercise_id: ex.id,
      name: ex.name,
      sets_completed: Array.from({ length: ex.sets }, (_, i) => ({ set_number: i + 1, reps: ex.reps, completed: false })),
    }))
  );

  useEffect(() => {
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  const toggleSet = (exIdx: number, setIdx: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setExerciseLogs((prev) => {
      const next = [...prev];
      next[exIdx] = {
        ...next[exIdx],
        sets_completed: next[exIdx].sets_completed.map((s, i) =>
          i === setIdx ? { ...s, completed: !s.completed } : s
        ),
      };
      return next;
    });
  };

  const completedSets = exerciseLogs.flatMap((l) => l.sets_completed.filter((s) => s.completed)).length;
  const totalSets = exerciseLogs.flatMap((l) => l.sets_completed).length;

  const finishWorkout = () => {
    if (completedSets === 0) {
      Alert.alert('No sets completed', 'Complete at least one set to log this workout.');
      return;
    }
    endSession(exerciseLogs.filter((l) => l.sets_completed.some((s) => s.completed)));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.back();
  };

  const exitWorkout = () => {
    Alert.alert('End Workout?', 'Your progress will not be saved.', [
      { text: 'Keep Going', style: 'cancel' },
      { text: 'Exit', style: 'destructive', onPress: () => { cancelSession(); router.back(); } },
    ]);
  };

  if (!todayWorkout || todayWorkout.exercises.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>🧘</Text>
          <Text style={styles.emptyText}>Today is a rest day. Enjoy your recovery!</Text>
          <Button label="Close" onPress={() => router.back()} style={{ marginTop: Spacing.xl }} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={exitWorkout}>
          <Text style={styles.exitText}>✕ Exit</Text>
        </TouchableOpacity>
        <View style={styles.timerBadge}>
          <Text style={styles.timerText}>⏱ {formatTime(elapsed)}</Text>
        </View>
        <View style={styles.progressBadge}>
          <Text style={styles.progressText}>{completedSets}/{totalSets} sets</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.workoutTitle}>{todayWorkout.focus}</Text>

        {exerciseLogs.map((exLog, exIdx) => {
          const exercise = todayWorkout.exercises[exIdx];
          const allDone = exLog.sets_completed.every((s) => s.completed);

          return (
            <Animated.View key={exIdx} entering={FadeIn.delay(exIdx * 100).duration(400)}>
              <Card style={[styles.exerciseCard, allDone ? styles.exerciseCardDone : null]}>
                <View style={styles.exerciseHeader}>
                  <Text style={styles.exerciseName}>{exLog.name}</Text>
                  {allDone && <Badge label="Done ✓" color={Colors.success} bgColor={`${Colors.success}22`} />}
                </View>
                <Text style={styles.exerciseMeta}>{exercise.reps} reps · {exercise.rest_sec}s rest</Text>

                <View style={styles.setsGrid}>
                  {exLog.sets_completed.map((set, setIdx) => (
                    <TouchableOpacity
                      key={setIdx}
                      style={[styles.setChip, set.completed && styles.setChipDone]}
                      onPress={() => toggleSet(exIdx, setIdx)}
                    >
                      <Text style={[styles.setNum, set.completed && styles.setNumDone]}>
                        {set.completed ? '✓' : `Set ${set.set_number}`}
                      </Text>
                      <Text style={[styles.setReps, set.completed && styles.setRepsDone]}>{set.reps} reps</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </Card>
            </Animated.View>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${(completedSets / totalSets) * 100}%` }]} />
        </View>
        <Button
          label={completedSets === totalSets ? '🎉 Complete Workout!' : `Finish (${completedSets}/${totalSets} sets)`}
          onPress={finishWorkout}
          style={styles.finishBtn}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  topBar: { flexDirection: 'row', alignItems: 'center', padding: Spacing.base, gap: Spacing.sm },
  exitText: { fontFamily: FontFamily.medium, fontSize: FontSize.base, color: Colors.textMuted },
  timerBadge: { flex: 1, alignItems: 'center' },
  timerText: { fontFamily: FontFamily.bold, fontSize: FontSize.xl, color: Colors.accent },
  progressBadge: { backgroundColor: Colors.cardBg, paddingHorizontal: Spacing.md, paddingVertical: 4, borderRadius: Radius.full },
  progressText: { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: Colors.text },
  content: { padding: Spacing.base, gap: Spacing.md, paddingBottom: Spacing['4xl'] },
  workoutTitle: { fontFamily: FontFamily.bold, fontSize: FontSize['2xl'], color: Colors.text, marginBottom: Spacing.sm },
  exerciseCard: { gap: Spacing.md },
  exerciseCardDone: { borderColor: Colors.success },
  exerciseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  exerciseName: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.text, flex: 1 },
  exerciseMeta: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMuted },
  setsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  setChip: {
    backgroundColor: Colors.cardBg2,
    borderRadius: Radius.md,
    padding: Spacing.sm,
    alignItems: 'center',
    minWidth: 72,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  setChipDone: { backgroundColor: Colors.accentFaint, borderColor: Colors.accent },
  setNum: { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.text },
  setNumDone: { color: Colors.accent },
  setReps: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textMuted },
  setRepsDone: { color: Colors.accentDim },
  footer: { padding: Spacing.base, gap: Spacing.sm, borderTopWidth: 1, borderTopColor: Colors.border },
  progressBar: { height: 4, backgroundColor: Colors.border, borderRadius: Radius.full, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: Colors.accent, borderRadius: Radius.full },
  finishBtn: {},
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing['2xl'] },
  emptyEmoji: { fontSize: 64 },
  emptyText: { fontFamily: FontFamily.medium, fontSize: FontSize.lg, color: Colors.textMuted, textAlign: 'center', marginTop: Spacing.md },
});
