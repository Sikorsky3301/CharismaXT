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
import { Gender } from '../../types';

const OPTIONS: { value: Gender; label: string; emoji: string }[] = [
  { value: 'man', label: 'Man', emoji: '👨' },
  { value: 'woman', label: 'Woman', emoji: '👩' },
  { value: 'prefer_not_to_say', label: 'Prefer not to say', emoji: '🧑' },
];

export default function GenderScreen() {
  const updateOnboarding = useProfileStore((s) => s.updateOnboarding);
  const stored = useProfileStore((s) => s.onboarding.gender);
  const [selected, setSelected] = useState<Gender | undefined>(stored);
  const C = useColors();
  const s = useMemo(() => makeStyles(C), [C]);

  const handleSelect = (g: Gender) => {
    Haptics.selectionAsync();
    setSelected(g);
  };

  const handleNext = () => {
    if (!selected) return;
    updateOnboarding({ gender: selected });
    router.push('/onboarding/goals');
  };

  return (
    <StepWrapper
      step={1}
      total={6}
      title="How do you identify?"
      subtitle="This helps us tailor your starting plan and avatar."
      onSkip={() => router.push('/onboarding/goals')}
      footer={<Button label="Continue" onPress={handleNext} disabled={!selected} />}
    >
      <View style={s.options}>
        {OPTIONS.map((o) => (
          <TouchableOpacity
            key={o.value}
            style={[s.option, selected === o.value && s.optionSelected]}
            onPress={() => handleSelect(o.value)}
            activeOpacity={0.8}
          >
            <Text style={s.emoji}>{o.emoji}</Text>
            <Text style={[s.label, selected === o.value && s.labelSelected]}>{o.label}</Text>
            {selected === o.value && (
              <View style={s.check}>
                <Text style={s.checkMark}>✓</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </StepWrapper>
  );
}

function makeStyles(C: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    options: { flex: 1, gap: Spacing.md, paddingTop: Spacing.sm },
    option: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: C.cardBg,
      borderRadius: Radius.lg,
      padding: Spacing.base,
      borderWidth: 2,
      borderColor: C.border,
      gap: Spacing.md,
    },
    optionSelected: { borderColor: C.vivid5, backgroundColor: C.vivid5 + '18' },
    emoji: { fontSize: 32 },
    label: { fontFamily: FontFamily.semiBold, fontSize: FontSize.lg, color: C.text, flex: 1 },
    labelSelected: { color: C.vivid5 },
    check: {
      width: 28,
      height: 28,
      borderRadius: Radius.full,
      backgroundColor: C.vivid5,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkMark: { fontFamily: FontFamily.bold, fontSize: 16, color: C.onVivid },
  });
}
