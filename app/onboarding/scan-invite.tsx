import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { Button } from '../../components/ui/Button';
import { OnboardingProgress } from '../../components/onboarding/OnboardingProgress';

export default function ScanInvite() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <OnboardingProgress total={6} current={5} />
        <Text style={styles.skip} onPress={() => router.push('/onboarding/generating')}>Skip for now</Text>
      </View>

      <Animated.View entering={FadeInDown.duration(500)} style={styles.content}>
        <Text style={styles.emoji}>📷</Text>
        <Text style={styles.title}>Get your{'\n'}CharismaXT Score</Text>
        <Text style={styles.sub}>
          Our AI analyzes your facial features for symmetry, jaw definition, and overall charisma vibe — giving you a fun score to track as you get fitter.
        </Text>

        <View style={styles.features}>
          {[
            '🎯 Jawline, Leanness, Symmetry & Vibe',
            '📈 Watch your score rise as you train',
            '💡 Personalized tips to improve each metric',
            '🔒 Your photos stay private, always',
          ].map((f) => (
            <View key={f} style={styles.featureRow}>
              <Text style={styles.featureText}>{f}</Text>
            </View>
          ))}
        </View>

        <LinearGradient colors={[Colors.accentFaint, 'transparent']} style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            ✨ This score is purely for fun and motivation — not a scientific measurement. You are more than a number.
          </Text>
        </LinearGradient>
      </Animated.View>

      <View style={styles.footer}>
        <Button label="Do a Face Scan" onPress={() => router.push('/onboarding/generating')} />
        <Button label="Skip for Now" onPress={() => router.push('/onboarding/generating')} variant="ghost" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.base },
  skip: { fontFamily: FontFamily.medium, fontSize: FontSize.base, color: Colors.textMuted },
  content: { flex: 1, paddingHorizontal: Spacing.base, gap: Spacing.xl, paddingTop: Spacing.xl },
  emoji: { fontSize: 64, textAlign: 'center' },
  title: { fontFamily: FontFamily.black, fontSize: FontSize['3xl'], color: Colors.text, textAlign: 'center', lineHeight: 40 },
  sub: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: Colors.textMuted, textAlign: 'center', lineHeight: 24 },
  features: { gap: Spacing.sm },
  featureRow: { backgroundColor: Colors.cardBg, borderRadius: Radius.md, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  featureText: { fontFamily: FontFamily.medium, fontSize: FontSize.base, color: Colors.text },
  disclaimer: { borderRadius: Radius.lg, padding: Spacing.md },
  disclaimerText: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMuted, textAlign: 'center', lineHeight: 20 },
  footer: { gap: Spacing.sm, padding: Spacing.base, paddingBottom: Spacing.xl },
});
