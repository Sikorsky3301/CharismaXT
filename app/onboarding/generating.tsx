import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import Animated, {
  FadeIn,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
} from 'react-native-reanimated';
import { useColors } from '../../context/ThemeContext';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing } from '../../constants/layout';
import { useProfileStore } from '../../store/profileStore';
import { useAuthStore } from '../../store/authStore';
import { useNutritionStore } from '../../store/nutritionStore';
import { supabase } from '../../lib/supabase';
import {
  calculateBMR,
  calculateTDEE,
  calculateTargetCalories,
  calculateMacros,
} from '../../utils/bmr';

const STEPS = [
  'Analyzing your goals...',
  'Computing calorie targets...',
  'Building your workout plan...',
  'Personalizing your profile...',
  'Almost ready...',
];

export default function GeneratingScreen() {
  const { onboarding, setProfile } = useProfileStore();
  const { user } = useAuthStore();
  const setTargets = useNutritionStore((s) => s.setTargets);
  const [stepIdx, setStepIdx] = useState(0);
  const C = useColors();
  const s = useMemo(() => makeStyles(C), [C]);

  const pulse = useSharedValue(1);
  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    opacity: pulse.value,
  }));

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(withTiming(1.2, { duration: 600 }), withTiming(1, { duration: 600 })),
      -1,
      false
    );

    const interval = setInterval(() => {
      setStepIdx((i) => Math.min(i + 1, STEPS.length - 1));
    }, 900);

    setupProfile();
    return () => clearInterval(interval);
  }, []);

  const setupProfile = async () => {
    try {
      const gender = onboarding.gender ?? 'prefer_not_to_say';
      const bmr = calculateBMR(
        onboarding.weight_kg ?? 75,
        onboarding.height_cm ?? 175,
        onboarding.age ?? 25,
        gender
      );
      const tdee = calculateTDEE(bmr, onboarding.activity_level ?? 'moderately_active');
      const primaryGoal = onboarding.goals?.[0] ?? 'general_fitness';
      const targetCal = calculateTargetCalories(tdee, primaryGoal);
      const macros = calculateMacros(targetCal, primaryGoal);
      setTargets(macros);

      const profileData = {
        user_id: user?.id ?? '',
        name: onboarding.name || user?.email?.split('@')[0] || 'Athlete',
        gender,
        goals: onboarding.goals ?? [],
        age: onboarding.age ?? 25,
        height_cm: onboarding.height_cm ?? 175,
        weight_kg: onboarding.weight_kg ?? 75,
        target_weight_kg: onboarding.target_weight_kg ?? 70,
        activity_level: onboarding.activity_level ?? 'moderately_active',
        experience: onboarding.experience ?? 'beginner',
        charisma_score: 0,
        streak: 0,
        onboarding_done: true,
      };

      if (user?.id) {
        const { data } = await supabase
          .from('profiles')
          .upsert({ ...profileData })
          .select()
          .single();
        if (data) {
          setProfile({ ...data, onboarding_done: true, created_at: data.created_at ?? new Date().toISOString() });
        } else {
          setProfile({ ...profileData, id: 'local', created_at: new Date().toISOString() });
        }
      } else {
        setProfile({ ...profileData, id: 'local', created_at: new Date().toISOString() });
      }
    } catch (e) {
      console.warn('Setup error:', e);
      setProfile({
        id: 'local',
        user_id: '',
        name: onboarding.name || 'Athlete',
        gender: onboarding.gender ?? 'prefer_not_to_say',
        goals: onboarding.goals ?? [],
        age: onboarding.age ?? 25,
        height_cm: onboarding.height_cm ?? 175,
        weight_kg: onboarding.weight_kg ?? 75,
        target_weight_kg: onboarding.target_weight_kg ?? 70,
        activity_level: onboarding.activity_level ?? 'moderately_active',
        experience: onboarding.experience ?? 'beginner',
        charisma_score: 0,
        streak: 0,
        onboarding_done: true,
        created_at: new Date().toISOString(),
      });
    } finally {
      setTimeout(() => router.replace('/(tabs)'), 4800);
    }
  };

  return (
    <SafeAreaView style={s.safe}>
      <Animated.View entering={FadeIn.duration(400)} style={s.content}>
        <Animated.Text style={[s.emoji, pulseStyle]}>⚡</Animated.Text>
        <Text style={s.title}>Building Your Plan</Text>
        <Text style={s.step}>{STEPS[stepIdx]}</Text>
        <View style={s.dots}>
          {STEPS.map((_, i) => (
            <View key={i} style={[s.dot, i <= stepIdx && s.dotActive]} />
          ))}
        </View>
        <Text style={s.sub}>This only takes a few seconds.</Text>
      </Animated.View>
    </SafeAreaView>
  );
}

function makeStyles(C: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: C.background, alignItems: 'center', justifyContent: 'center' },
    content: { alignItems: 'center', gap: Spacing.lg, paddingHorizontal: Spacing['2xl'] },
    emoji: { fontSize: 80 },
    title: { fontFamily: FontFamily.black, fontSize: FontSize['3xl'], color: C.text, textAlign: 'center' },
    step: {
      fontFamily: FontFamily.medium,
      fontSize: FontSize.base,
      color: C.vivid5,
      textAlign: 'center',
      minHeight: 24,
    },
    dots: { flexDirection: 'row', gap: Spacing.sm },
    dot: { width: 8, height: 8, borderRadius: 99, backgroundColor: C.border },
    dotActive: { backgroundColor: C.vivid5 },
    sub: {
      fontFamily: FontFamily.regular,
      fontSize: FontSize.sm,
      color: C.textMuted,
      textAlign: 'center',
    },
  });
}
