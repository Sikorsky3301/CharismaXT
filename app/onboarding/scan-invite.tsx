import React, { useMemo } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useColors } from '../../context/ThemeContext';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { Button } from '../../components/ui/Button';
import { OnboardingProgress } from '../../components/onboarding/OnboardingProgress';

export default function ScanInvite() {
  const C = useColors();
  const s = useMemo(() => makeStyles(C), [C]);

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <OnboardingProgress total={6} current={5} />
        <Text style={s.skip} onPress={() => router.push('/onboarding/generating')}>
          Skip for now
        </Text>
      </View>

      <Animated.View entering={FadeInDown.duration(500)} style={s.content}>
        <Text style={s.emoji}>📷</Text>
        <Text style={s.title}>Get your{'\n'}CharismaXT Score</Text>
        <Text style={s.sub}>
          Our AI analyzes your facial features for symmetry, jaw definition, and overall charisma vibe
          — giving you a fun score to track as you get fitter.
        </Text>

        <View style={s.features}>
          {[
            '🎯 Jawline, Leanness, Symmetry & Vibe',
            '📈 Watch your score rise as you train',
            '💡 Personalized tips to improve each metric',
            '🔒 Your photos stay private, always',
          ].map((f) => (
            <View key={f} style={s.featureRow}>
              <Text style={s.featureText}>{f}</Text>
            </View>
          ))}
        </View>

        <View style={s.disclaimer}>
          <Text style={s.disclaimerText}>
            ✨ This score is purely for fun and motivation — not a scientific measurement. You are more
            than a number.
          </Text>
        </View>
      </Animated.View>

      <View style={s.footer}>
        <Button label="Do a Face Scan" onPress={() => router.push('/onboarding/generating')} />
        <Button
          label="Skip for Now"
          onPress={() => router.push('/onboarding/generating')}
          variant="ghost"
        />
      </View>
    </SafeAreaView>
  );
}

function makeStyles(C: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: C.background },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: Spacing.base,
    },
    skip: { fontFamily: FontFamily.medium, fontSize: FontSize.base, color: C.textMuted },
    content: { flex: 1, paddingHorizontal: Spacing.base, gap: Spacing.xl, paddingTop: Spacing.xl },
    emoji: { fontSize: 64, textAlign: 'center' },
    title: {
      fontFamily: FontFamily.black,
      fontSize: FontSize['3xl'],
      color: C.text,
      textAlign: 'center',
      lineHeight: 40,
    },
    sub: {
      fontFamily: FontFamily.regular,
      fontSize: FontSize.base,
      color: C.textMuted,
      textAlign: 'center',
      lineHeight: 24,
    },
    features: { gap: Spacing.sm },
    featureRow: {
      backgroundColor: C.cardBg,
      borderRadius: Radius.md,
      padding: Spacing.md,
      borderWidth: 1,
      borderColor: C.border,
    },
    featureText: { fontFamily: FontFamily.medium, fontSize: FontSize.base, color: C.text },
    disclaimer: {
      borderRadius: Radius.lg,
      padding: Spacing.md,
      backgroundColor: C.vivid5 + '18',
      borderWidth: 1,
      borderColor: C.vivid5 + '40',
    },
    disclaimerText: {
      fontFamily: FontFamily.regular,
      fontSize: FontSize.sm,
      color: C.textMuted,
      textAlign: 'center',
      lineHeight: 20,
    },
    footer: { gap: Spacing.sm, padding: Spacing.base, paddingBottom: Spacing.xl },
  });
}
