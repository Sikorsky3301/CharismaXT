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
      <View style={styles.options}>
        {OPTIONS.map((o) => (
          <TouchableOpacity
            key={o.value}
            style={[styles.option, selected === o.value && styles.optionSelected]}
            onPress={() => handleSelect(o.value)}
            activeOpacity={0.8}
          >
            <Text style={styles.emoji}>{o.emoji}</Text>
            <Text style={[styles.label, selected === o.value && styles.labelSelected]}>{o.label}</Text>
            {selected === o.value && <View style={styles.check}><Text style={styles.checkMark}>✓</Text></View>}
          </TouchableOpacity>
        ))}
      </View>
    </StepWrapper>
  );
}

const styles = StyleSheet.create({
  options: { flex: 1, gap: Spacing.md, paddingTop: Spacing.sm },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBg,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    borderWidth: 2,
    borderColor: Colors.border,
    gap: Spacing.md,
  },
  optionSelected: { borderColor: Colors.accent, backgroundColor: Colors.accentFaint },
  emoji: { fontSize: 32 },
  label: { fontFamily: FontFamily.semiBold, fontSize: FontSize.lg, color: Colors.text, flex: 1 },
  labelSelected: { color: Colors.accent },
  check: { width: 28, height: 28, borderRadius: Radius.full, backgroundColor: Colors.accent, alignItems: 'center', justifyContent: 'center' },
  checkMark: { fontFamily: FontFamily.bold, fontSize: 16, color: Colors.background },
});
