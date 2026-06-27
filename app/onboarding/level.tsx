import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useColors } from '../../context/ThemeContext';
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
  const C = useColors();
  const s = useMemo(() => makeStyles(C), [C]);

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
      <View style={s.section}>
        <Text style={s.sectionLabel}>Training Experience</Text>
        <View style={s.chips}>
          {LEVELS.map((l) => (
            <TouchableOpacity
              key={l.value}
              style={[s.chip, level === l.value && s.chipSelected]}
              onPress={() => {
                Haptics.selectionAsync();
                setLevel(l.value);
              }}
            >
              <Text style={s.chipEmoji}>{l.emoji}</Text>
              <Text style={[s.chipLabel, level === l.value && s.chipLabelSelected]}>{l.label}</Text>
              <Text style={s.chipDesc}>{l.desc}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={s.section}>
        <Text style={s.sectionLabel}>Daily Activity Level</Text>
        <View style={s.activityList}>
          {ACTIVITY.map((a) => (
            <TouchableOpacity
              key={a.value}
              style={[s.activityRow, activity === a.value && s.activitySelected]}
              onPress={() => {
                Haptics.selectionAsync();
                setActivity(a.value);
              }}
            >
              <View style={s.activityInfo}>
                <Text style={[s.activityLabel, activity === a.value && s.activityLabelSelected]}>
                  {a.label}
                </Text>
                <Text style={s.activityDesc}>{a.desc}</Text>
              </View>
              <View style={[s.radio, activity === a.value && s.radioFilled]}>
                {activity === a.value && <View style={s.radioDot} />}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </StepWrapper>
  );
}

function makeStyles(C: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    section: { marginBottom: Spacing.xl },
    sectionLabel: {
      fontFamily: FontFamily.semiBold,
      fontSize: FontSize.base,
      color: C.textMuted,
      marginBottom: Spacing.md,
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    chips: { flexDirection: 'row', gap: Spacing.sm },
    chip: {
      flex: 1,
      backgroundColor: C.cardBg,
      borderRadius: Radius.lg,
      padding: Spacing.md,
      borderWidth: 2,
      borderColor: C.border,
      alignItems: 'center',
      gap: 4,
    },
    chipSelected: { borderColor: C.vivid5, backgroundColor: C.vivid5 + '18' },
    chipEmoji: { fontSize: 24 },
    chipLabel: { fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: C.text, textAlign: 'center' },
    chipLabelSelected: { color: C.vivid5 },
    chipDesc: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textMuted, textAlign: 'center' },
    activityList: { gap: Spacing.sm },
    activityRow: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: C.cardBg,
      borderRadius: Radius.md,
      padding: Spacing.md,
      borderWidth: 1,
      borderColor: C.border,
    },
    activitySelected: { borderColor: C.vivid5 },
    activityInfo: { flex: 1 },
    activityLabel: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: C.text },
    activityLabelSelected: { color: C.vivid5 },
    activityDesc: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: C.textMuted },
    radio: {
      width: 22,
      height: 22,
      borderRadius: Radius.full,
      borderWidth: 2,
      borderColor: C.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioFilled: { borderColor: C.vivid5 },
    radioDot: { width: 10, height: 10, borderRadius: Radius.full, backgroundColor: C.vivid5 },
  });
}
