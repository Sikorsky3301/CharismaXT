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
import { Goal } from '../../types';

const GOALS: { value: Goal; label: string; emoji: string; desc: string }[] = [
  { value: 'build_muscle', label: 'Build Muscle', emoji: '🏋️', desc: 'Pack on size and strength' },
  { value: 'lose_fat', label: 'Lose Fat', emoji: '🔥', desc: 'Burn fat, reveal your physique' },
  { value: 'get_lean', label: 'Get Lean', emoji: '⚡', desc: 'Recompose — muscle up, fat down' },
  { value: 'improve_charisma', label: 'Improve Charisma', emoji: '✨', desc: 'Presence, confidence, energy' },
  { value: 'general_fitness', label: 'General Fitness', emoji: '🎯', desc: 'Health, longevity, feel great' },
];

export default function GoalsScreen() {
  const updateOnboarding = useProfileStore((s) => s.updateOnboarding);
  const stored = useProfileStore((s) => s.onboarding.goals) ?? [];
  const [selected, setSelected] = useState<Goal[]>(stored);
  const C = useColors();
  const s = useMemo(() => makeStyles(C), [C]);

  const toggle = (g: Goal) => {
    Haptics.selectionAsync();
    setSelected((prev) => (prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]));
  };

  const handleNext = () => {
    if (!selected.length) return;
    updateOnboarding({ goals: selected });
    router.push('/onboarding/stats');
  };

  return (
    <StepWrapper
      step={2}
      total={6}
      title="What are your goals?"
      subtitle="Select all that apply. We'll build your plan around these."
      footer={
        <Button
          label={selected.length ? `Continue (${selected.length} selected)` : 'Continue'}
          onPress={handleNext}
          disabled={!selected.length}
        />
      }
    >
      <View style={s.list}>
        {GOALS.map((g) => {
          const isSelected = selected.includes(g.value);
          return (
            <TouchableOpacity
              key={g.value}
              style={[s.card, isSelected && s.cardSelected]}
              onPress={() => toggle(g.value)}
              activeOpacity={0.8}
            >
              <Text style={s.emoji}>{g.emoji}</Text>
              <View style={s.info}>
                <Text style={[s.label, isSelected && s.labelSelected]}>{g.label}</Text>
                <Text style={s.desc}>{g.desc}</Text>
              </View>
              <View style={[s.check, isSelected && s.checkFilled]}>
                {isSelected && <Text style={s.checkMark}>✓</Text>}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </StepWrapper>
  );
}

function makeStyles(C: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    list: { gap: Spacing.md },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: C.cardBg,
      borderRadius: Radius.lg,
      padding: Spacing.base,
      borderWidth: 2,
      borderColor: C.border,
      gap: Spacing.md,
    },
    cardSelected: { borderColor: C.vivid1, backgroundColor: C.vivid1 + '18' },
    emoji: { fontSize: 32 },
    info: { flex: 1 },
    label: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: C.text },
    labelSelected: { color: C.vivid1 },
    desc: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: C.textMuted, marginTop: 2 },
    check: {
      width: 24,
      height: 24,
      borderRadius: Radius.full,
      borderWidth: 2,
      borderColor: C.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkFilled: { backgroundColor: C.vivid1, borderColor: C.vivid1 },
    checkMark: { fontFamily: FontFamily.bold, fontSize: 13, color: C.onVivid },
  });
}
