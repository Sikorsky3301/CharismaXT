import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { StepWrapper } from '../../components/onboarding/StepWrapper';
import { Button } from '../../components/ui/Button';
import { useProfileStore } from '../../store/profileStore';
import { ExperienceLevel, ActivityLevel } from '../../types';

const LEVELS: { value: ExperienceLevel; label: string; emoji: string; desc: string }[] = [
  { value: 'beginner', label: 'Beginner', emoji: '🌱', desc: 'Less than 1 year of training' },
  { value: 'intermediate', label: 'Intermediate', emoji: '🏃', desc: '1–3 years, know the basics' },
  { value: 'advanced', label: 'Advanced', emoji: '🦁', desc: '3+ years, train consistently' },
];

const ACTIVITY: { value: ActivityLevel; label: string; desc: string }[] = [
  { value: 'sedentary', label: 'Sedentary', desc: 'Desk job, little movement' },
  { value: 'lightly_active', label: 'Lightly Active', desc: '1–2 workouts/week' },
  { value: 'moderately_active', label: 'Moderately Active', desc: '3–4 workouts/week' },
  { value: 'very_active', label: 'Very Active', desc: '5–6 workouts/week' },
  { value: 'extremely_active', label: 'Athlete', desc: 'Training 2× daily' },
];

export default function LevelScreen() {
  const { updateOnboarding, onboarding } = useProfileStore();
  const [level, setLevel] = useState<ExperienceLevel>(onboarding.experience ?? 'beginner');
  const [activity, setActivity] = useState<ActivityLevel>(onboarding.activity_level ?? 'moderately_active');

  const handleNext = () => {
    updateOnboarding({ experience: level, activity_level: activity });
    router.push('/onboarding/scan-invite');
  };

  return (
    <StepWrapper
      step={4}
      total={6}
      title="Your experience level"
      subtitle="We'll use this to set workout intensity and calorie needs."
      footer={<Button label="Continue" onPress={handleNext} />}
    >
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Training Experience</Text>
        <View style={styles.chips}>
          {LEVELS.map((l) => (
            <TouchableOpacity
              key={l.value}
              style={[styles.chip, level === l.value && styles.chipSelected]}
              onPress={() => { Haptics.selectionAsync(); setLevel(l.value); }}
            >
              <Text style={styles.chipEmoji}>{l.emoji}</Text>
              <Text style={[styles.chipLabel, level === l.value && styles.chipLabelSelected]}>{l.label}</Text>
              <Text style={styles.chipDesc}>{l.desc}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Daily Activity Level</Text>
        <View style={styles.activityList}>
          {ACTIVITY.map((a) => (
            <TouchableOpacity
              key={a.value}
              style={[styles.activityRow, activity === a.value && styles.activitySelected]}
              onPress={() => { Haptics.selectionAsync(); setActivity(a.value); }}
            >
              <View style={styles.activityInfo}>
                <Text style={[styles.activityLabel, activity === a.value && styles.activityLabelSelected]}>{a.label}</Text>
                <Text style={styles.activityDesc}>{a.desc}</Text>
              </View>
              <View style={[styles.radio, activity === a.value && styles.radioFilled]}>
                {activity === a.value && <View style={styles.radioDot} />}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </StepWrapper>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: Spacing.xl },
  sectionLabel: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: Colors.textMuted, marginBottom: Spacing.md, textTransform: 'uppercase', letterSpacing: 1 },
  chips: { flexDirection: 'row', gap: Spacing.sm },
  chip: { flex: 1, backgroundColor: Colors.cardBg, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 2, borderColor: Colors.border, alignItems: 'center', gap: 4 },
  chipSelected: { borderColor: Colors.accent, backgroundColor: Colors.accentFaint },
  chipEmoji: { fontSize: 24 },
  chipLabel: { fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.text, textAlign: 'center' },
  chipLabelSelected: { color: Colors.accent },
  chipDesc: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textMuted, textAlign: 'center' },
  activityList: { gap: Spacing.sm },
  activityRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.cardBg, borderRadius: Radius.md, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  activitySelected: { borderColor: Colors.accent },
  activityInfo: { flex: 1 },
  activityLabel: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: Colors.text },
  activityLabelSelected: { color: Colors.accent },
  activityDesc: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMuted },
  radio: { width: 22, height: 22, borderRadius: Radius.full, borderWidth: 2, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  radioFilled: { borderColor: Colors.accent },
  radioDot: { width: 10, height: 10, borderRadius: Radius.full, backgroundColor: Colors.accent },
});
