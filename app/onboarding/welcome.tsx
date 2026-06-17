import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Image } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { Button } from '../../components/ui/Button';

export default function Welcome() {
  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={['#0A1A00', Colors.background]} style={styles.bg} />

      <View style={styles.content}>
        <Animated.View entering={FadeInUp.delay(100).duration(600)} style={styles.heroArea}>
          <Text style={styles.logoEmoji}>⚡</Text>
          <Text style={styles.logoText}>CharismaXT</Text>
          <Text style={styles.heroTitle}>Build Your{'\n'}Charisma</Text>
          <Text style={styles.heroSub}>
            Workout smarter, eat better, and track your transformation — one daily habit at a time.
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(400).duration(600)} style={styles.features}>
          {[
            ['💪', 'AI Workout Plans'],
            ['🥗', 'Calorie & Macro Tracking'],
            ['📷', 'CharismaXT Face Score'],
          ].map(([icon, label]) => (
            <View key={label} style={styles.featureRow}>
              <Text style={styles.featureIcon}>{icon}</Text>
              <Text style={styles.featureLabel}>{label}</Text>
            </View>
          ))}
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(600).duration(500)} style={styles.btnArea}>
          <Button label="Get Started →" onPress={() => router.push('/onboarding/gender')} style={styles.btn} />
          <Text style={styles.terms}>Free to use. No credit card required.</Text>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  bg: { ...StyleSheet.absoluteFill },
  content: { flex: 1, paddingHorizontal: Spacing.base, justifyContent: 'space-between', paddingTop: Spacing['3xl'], paddingBottom: Spacing.xl },
  heroArea: { gap: Spacing.md },
  logoEmoji: { fontSize: 48 },
  logoText: { fontFamily: FontFamily.bold, fontSize: FontSize.base, color: Colors.accent, letterSpacing: 4, textTransform: 'uppercase' },
  heroTitle: { fontFamily: FontFamily.black, fontSize: 56, color: Colors.text, lineHeight: 58, marginTop: Spacing.md },
  heroSub: { fontFamily: FontFamily.regular, fontSize: FontSize.lg, color: Colors.textMuted, lineHeight: 26, marginTop: Spacing.sm },
  features: { gap: Spacing.md },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, backgroundColor: Colors.cardBg, padding: Spacing.md, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border },
  featureIcon: { fontSize: 28 },
  featureLabel: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: Colors.text },
  btnArea: { gap: Spacing.sm },
  btn: { width: '100%' },
  terms: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textDim, textAlign: 'center' },
});
