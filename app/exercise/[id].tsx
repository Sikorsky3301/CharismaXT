import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Exercise } from '../../types';

export default function ExerciseDetail() {
  const params = useLocalSearchParams<{ id: string; data: string }>();
  const exercise: Exercise | null = params.data ? JSON.parse(params.data) : null;

  if (!exercise) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.error}>Exercise not found.</Text>
      </SafeAreaView>
    );
  }

  const STEPS = [
    'Set up your equipment and find your position.',
    exercise.description,
    `Complete ${exercise.sets} sets of ${exercise.reps} reps.`,
    `Rest ${exercise.rest_sec} seconds between sets.`,
    'Focus on controlled movement over heavy weight.',
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.placeholder}>
          <Text style={styles.placeholderIcon}>💪</Text>
          <Text style={styles.placeholderText}>Animation Coming Soon</Text>
        </View>

        <Animated.View entering={FadeInDown.duration(400)} style={styles.info}>
          <Text style={styles.name}>{exercise.name}</Text>
          <Text style={styles.category}>{exercise.category}</Text>

          <View style={styles.muscles}>
            {exercise.muscle_groups.map((m, i) => (
              <Badge key={i} label={m} color={Colors.accent} bgColor={Colors.accentFaint} />
            ))}
          </View>

          <View style={styles.statsRow}>
            <Card style={styles.statCard}>
              <Text style={styles.statVal}>{exercise.sets}</Text>
              <Text style={styles.statLabel}>Sets</Text>
            </Card>
            <Card style={styles.statCard}>
              <Text style={styles.statVal}>{exercise.reps}</Text>
              <Text style={styles.statLabel}>Reps</Text>
            </Card>
            <Card style={styles.statCard}>
              <Text style={styles.statVal}>{exercise.rest_sec}s</Text>
              <Text style={styles.statLabel}>Rest</Text>
            </Card>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(400)} style={styles.instructions}>
          <Text style={styles.sectionTitle}>How To Perform</Text>
          {STEPS.map((step, i) => (
            <View key={i} style={styles.step}>
              <View style={styles.stepNum}>
                <Text style={styles.stepNumText}>{i + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(400).duration(400)}>
          <Card style={styles.tipsCard}>
            <Text style={styles.sectionTitle}>💡 Pro Tips</Text>
            <Text style={styles.tipText}>• Keep your core braced throughout the movement.</Text>
            <Text style={styles.tipText}>• Focus on the mind-muscle connection — feel the target muscle working.</Text>
            <Text style={styles.tipText}>• Control the eccentric (lowering) phase for maximum growth stimulus.</Text>
            <Text style={styles.tipText}>• Never sacrifice form for weight.</Text>
          </Card>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  backBtn: { padding: Spacing.base },
  backText: { fontFamily: FontFamily.medium, fontSize: FontSize.base, color: Colors.accent },
  error: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: Colors.textMuted, padding: Spacing.base },
  content: { gap: Spacing.lg, paddingBottom: Spacing['3xl'] },
  placeholder: { height: 220, backgroundColor: Colors.cardBg, margin: Spacing.base, borderRadius: Radius.xl, alignItems: 'center', justifyContent: 'center', gap: Spacing.sm, borderWidth: 1, borderColor: Colors.border },
  placeholderIcon: { fontSize: 64 },
  placeholderText: { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: Colors.textMuted },
  info: { paddingHorizontal: Spacing.base, gap: Spacing.md },
  name: { fontFamily: FontFamily.black, fontSize: FontSize['3xl'], color: Colors.text },
  category: { fontFamily: FontFamily.medium, fontSize: FontSize.base, color: Colors.accent, textTransform: 'uppercase', letterSpacing: 1 },
  muscles: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
  statsRow: { flexDirection: 'row', gap: Spacing.sm },
  statCard: { flex: 1, alignItems: 'center', padding: Spacing.md, gap: 4 },
  statVal: { fontFamily: FontFamily.black, fontSize: FontSize['2xl'], color: Colors.accent },
  statLabel: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textMuted },
  instructions: { paddingHorizontal: Spacing.base, gap: Spacing.md },
  sectionTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.text, marginBottom: Spacing.xs },
  step: { flexDirection: 'row', gap: Spacing.md, alignItems: 'flex-start' },
  stepNum: { width: 28, height: 28, borderRadius: Radius.full, backgroundColor: Colors.accent, alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 },
  stepNumText: { fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.background },
  stepText: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: Colors.text, flex: 1, lineHeight: 22 },
  tipsCard: { marginHorizontal: Spacing.base, gap: Spacing.sm },
  tipText: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: Colors.textMuted, lineHeight: 22 },
});
