import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing } from '../../constants/layout';
import { OnboardingProgress } from './OnboardingProgress';

interface Props {
  step: number;
  total: number;
  title: string;
  subtitle?: string;
  onSkip?: () => void;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

export function StepWrapper({ step, total, title, subtitle, onSkip, footer, children }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <Animated.View entering={FadeIn.duration(300)} style={styles.container}>
        <View style={styles.header}>
          <OnboardingProgress total={total} current={step} />
          {onSkip && (
            <TouchableOpacity onPress={onSkip}>
              <Text style={styles.skip}>Skip</Text>
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>

        {footer && <View style={styles.footer}>{footer}</View>}
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  container: { flex: 1, paddingHorizontal: Spacing.base, paddingTop: Spacing.base },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing['2xl'] },
  skip: { fontFamily: FontFamily.medium, fontSize: FontSize.base, color: Colors.textMuted },
  titleBlock: { marginBottom: Spacing['2xl'] },
  title: { fontFamily: FontFamily.bold, fontSize: FontSize['3xl'], color: Colors.text, lineHeight: 38 },
  subtitle: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: Colors.textMuted, marginTop: Spacing.sm, lineHeight: 22 },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: Spacing.lg },
  footer: { paddingVertical: Spacing.lg },
});
