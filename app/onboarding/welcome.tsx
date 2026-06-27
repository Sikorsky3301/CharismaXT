import React from 'react';
import { View, Text, ScrollView, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { useColors } from '../../context/ThemeContext';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { Button } from '../../components/ui/Button';

export default function Welcome() {
  const C = useColors();

  const mvps = [
    {
      emoji: '💪',
      title: 'AI Workout Plans',
      desc: 'Personalized training built for your body and goals.',
      bg: C.vivid2,
    },
    {
      emoji: '🥗',
      title: 'Smart Nutrition',
      desc: 'Hit your macros and fuel your transformation.',
      bg: C.vivid1,
    },
    {
      emoji: '⚡',
      title: 'CharismaXT Score',
      desc: 'AI face scan that tracks and improves your charisma.',
      bg: C.vivid5,
    },
    {
      emoji: '📈',
      title: 'Track Progress',
      desc: 'Watch yourself level up, day by day.',
      bg: C.vivid4,
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.background }}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: Spacing.base,
          paddingBottom: Spacing.xl,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <Animated.View
          entering={FadeIn.duration(500)}
          style={{ alignItems: 'center', paddingTop: Spacing['3xl'], paddingBottom: Spacing['2xl'], gap: Spacing.sm }}
        >
          <Text style={{ fontSize: 72, lineHeight: 80 }}>⚡</Text>
          <Text style={{ fontFamily: FontFamily.black, fontSize: 42, color: C.text, letterSpacing: -1.5 }}>
            CharismaXT
          </Text>
          <Text
            style={{
              fontFamily: FontFamily.regular,
              fontSize: FontSize.lg,
              color: C.textMuted,
              textAlign: 'center',
              lineHeight: 26,
              marginTop: 4,
            }}
          >
            Build your body.{'\n'}Elevate your charisma.
          </Text>
        </Animated.View>

        {/* MVP 2×2 grid */}
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: Spacing.sm,
            marginBottom: Spacing['2xl'],
          }}
        >
          {mvps.map((mvp, i) => (
            <Animated.View
              key={mvp.title}
              entering={FadeInDown.delay(200 + i * 90).duration(380)}
              style={{
                width: '47.7%',
                backgroundColor: C.cardBg,
                borderRadius: Radius.xl,
                overflow: 'hidden',
                borderWidth: 1,
                borderColor: C.border,
              }}
            >
              <View
                style={{
                  backgroundColor: mvp.bg,
                  paddingVertical: Spacing.base,
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: 72,
                }}
              >
                <Text style={{ fontSize: 32 }}>{mvp.emoji}</Text>
              </View>
              <View style={{ padding: Spacing.md, gap: 4 }}>
                <Text
                  style={{
                    fontFamily: FontFamily.bold,
                    fontSize: FontSize.sm,
                    color: C.text,
                  }}
                >
                  {mvp.title}
                </Text>
                <Text
                  style={{
                    fontFamily: FontFamily.regular,
                    fontSize: FontSize.xs,
                    color: C.textMuted,
                    lineHeight: 16,
                  }}
                >
                  {mvp.desc}
                </Text>
              </View>
            </Animated.View>
          ))}
        </View>

        {/* CTA */}
        <Animated.View entering={FadeInDown.delay(580).duration(400)} style={{ gap: Spacing.sm }}>
          <Button label="Begin My Journey →" onPress={() => router.push('/onboarding/gender')} />
          <Text
            style={{
              fontFamily: FontFamily.regular,
              fontSize: FontSize.sm,
              color: C.textDim,
              textAlign: 'center',
            }}
          >
            Free to use. No credit card required.
          </Text>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}
