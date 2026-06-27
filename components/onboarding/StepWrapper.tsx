import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useColors } from '../../context/ThemeContext';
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
  const C = useColors();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.background }}>
      <Animated.View
        entering={FadeIn.duration(300)}
        style={{ flex: 1, paddingHorizontal: Spacing.base, paddingTop: Spacing.base }}
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: Spacing['2xl'],
          }}
        >
          <OnboardingProgress total={total} current={step} />
          {onSkip && (
            <TouchableOpacity onPress={onSkip}>
              <Text style={{ fontFamily: FontFamily.medium, fontSize: FontSize.base, color: C.textMuted }}>
                Skip
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={{ marginBottom: Spacing['2xl'] }}>
          <Text style={{ fontFamily: FontFamily.bold, fontSize: FontSize['3xl'], color: C.text, lineHeight: 38 }}>
            {title}
          </Text>
          {subtitle ? (
            <Text
              style={{
                fontFamily: FontFamily.regular,
                fontSize: FontSize.base,
                color: C.textMuted,
                marginTop: Spacing.sm,
                lineHeight: 22,
              }}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: Spacing.lg }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>

        {footer && <View style={{ paddingVertical: Spacing.lg }}>{footer}</View>}
      </Animated.View>
    </SafeAreaView>
  );
}
