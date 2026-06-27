import React from 'react';
import {
  View, Text, SafeAreaView, ScrollView,
  TouchableOpacity, Dimensions, Image,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, {
  FadeIn, FadeInDown, FadeInUp,
  useSharedValue, withTiming, withDelay,
  useAnimatedReaction, runOnJS, Easing,
} from 'react-native-reanimated';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { SubScoreBar } from '../../components/scan/SubScoreBar';
import { RadarChart } from '../../components/ui/RadarChart';
import { Sparkline } from '../../components/ui/Sparkline';
import { Card } from '../../components/ui/Card';
import { useScanStore } from '../../store/scanStore';
import { scoreTier } from '../../lib/charismaScore';
import { useColors } from '../../context/ThemeContext';
import { useScreenAnimation } from '../../hooks/useScreenAnimation';

const { width } = Dimensions.get('window');

export default function CharismaScoreTab() {
  const C = useColors();
  const screenStyle = useScreenAnimation();
  const { scans, getLatestScore, getScoreHistory } = useScanStore();
  const latestScore = getLatestScore();
  const history = getScoreHistory();
  const latest = scans[0] ?? null;
  const tier = scoreTier(latestScore);
  const historyValues = history.map((s) => s.score);

  // Animated score counter
  const [displayScore, setDisplayScore] = React.useState(0);
  const animScore = useSharedValue(0);

  useFocusEffect(
    React.useCallback(() => {
      if (latestScore > 0) {
        animScore.value = 0;
        animScore.value = withDelay(500, withTiming(latestScore, {
          duration: 1400, easing: Easing.out(Easing.cubic),
        }));
      } else {
        setDisplayScore(0);
      }
    }, [latestScore])
  );

  useAnimatedReaction(
    () => Math.floor(animScore.value),
    (curr, prev) => { if (curr !== prev) runOnJS(setDisplayScore)(curr); }
  );

  const SUB_LABELS = [
    { key: 'jawline'  as const, label: 'Jawline',  color: C.jawline,  desc: 'Definition & sharpness of your jaw structure' },
    { key: 'leanness' as const, label: 'Leanness', color: C.leanness, desc: 'Body composition & facial fat distribution' },
    { key: 'symmetry' as const, label: 'Symmetry', color: C.symmetry, desc: 'Facial balance & proportional harmony' },
    { key: 'vibe'     as const, label: 'Vibe',     color: C.vibe,     desc: 'Overall presence, energy & charisma aura' },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.background }}>
      <Animated.View style={[{ flex: 1 }, screenStyle]}>
      <ScrollView
        contentContainerStyle={{ padding: Spacing.base, gap: Spacing.xl, paddingBottom: Spacing['3xl'] }}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <Animated.View entering={FadeIn.duration(400)} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: Spacing.sm }}>
          <View>
            <Text style={{ fontFamily: FontFamily.medium, fontSize: FontSize.xs, color: C.textMuted, letterSpacing: 2 }}>YOUR</Text>
            <Text style={{ fontFamily: FontFamily.black, fontSize: FontSize['3xl'], color: C.text, letterSpacing: -0.5 }}>
              CharismaXT Score
            </Text>
          </View>
          <TouchableOpacity
            style={{ width: 44, height: 44, borderRadius: Radius.full, backgroundColor: C.vivid5, alignItems: 'center', justifyContent: 'center', shadowColor: C.vivid5, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.5, shadowRadius: 12, elevation: 8 }}
            onPress={() => router.push('/scan')}
            activeOpacity={0.8}
          >
            <Ionicons name="camera" size={20} color={C.onVivid} />
          </TouchableOpacity>
        </Animated.View>

        {/* ── Score Hero ── */}
        <Animated.View entering={FadeInUp.delay(100).duration(500)}>
          <View style={{ backgroundColor: C.cardBg, borderRadius: Radius.xl, padding: Spacing.base, borderWidth: 1, borderColor: C.border, gap: Spacing.lg }}>

            {latestScore > 0 ? (
              <View style={{ alignItems: 'center', gap: Spacing.md }}>
                {/* Concentric aura rings */}
                <View style={{ width: 200, height: 200, borderRadius: 100, backgroundColor: C.cardBg2, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.border }}>
                  <View style={{ width: 168, height: 168, borderRadius: 84, backgroundColor: C.cardBg, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.vivid5 }}>
                    <View style={{ width: 138, height: 138, borderRadius: 69, backgroundColor: C.vivid5, alignItems: 'center', justifyContent: 'center' }}>
                      <View style={{ width: 126, height: 126, borderRadius: 63, backgroundColor: C.cardBg, alignItems: 'center', justifyContent: 'center' }}>
                        <Text style={{ fontFamily: FontFamily.black, fontSize: 48, color: C.vivid5, lineHeight: 52, letterSpacing: -2 }}>
                          {displayScore}
                        </Text>
                        <Text style={{ fontFamily: FontFamily.medium, fontSize: FontSize.xs, color: C.textMuted, marginTop: -4 }}>/1000</Text>
                      </View>
                    </View>
                  </View>
                </View>

                {/* Tier + brand row */}
                <View style={{ flexDirection: 'row', gap: Spacing.sm, alignItems: 'center' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: C.accentFaint, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radius.full, borderWidth: 1, borderColor: C.border }}>
                    <MaterialCommunityIcons name="lightning-bolt" size={12} color={C.accent} />
                    <Text style={{ fontFamily: FontFamily.bold, fontSize: 9, color: C.accent, letterSpacing: 1.5 }}>CHARISMAXT</Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radius.full, borderWidth: 1, borderColor: tier.color, backgroundColor: C.cardBg2 }}>
                    <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: tier.color }} />
                    <Text style={{ fontFamily: FontFamily.bold, fontSize: 9, color: tier.color, letterSpacing: 1.5 }}>{tier.label.toUpperCase()}</Text>
                  </View>
                </View>

                {/* Sparkline */}
                {historyValues.length > 1 && (
                  <View style={{ width: '100%', gap: 4 }}>
                    <Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textDim }}>Score trend</Text>
                    <Sparkline data={historyValues} width={width - 80} height={36} color={C.vivid5} />
                  </View>
                )}

                {latest && (
                  <Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textDim }}>
                    Last scan: {new Date(latest.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </Text>
                )}
              </View>
            ) : (
              <View style={{ alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.xl }}>
                <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: C.cardBg2, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.border }}>
                  <Ionicons name="camera-outline" size={40} color={C.textMuted} />
                </View>
                <Text style={{ fontFamily: FontFamily.bold, fontSize: FontSize.xl, color: C.text }}>No Score Yet</Text>
                <Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: C.textMuted, textAlign: 'center', lineHeight: 20 }}>
                  Take your first face scan to unlock your CharismaXT score and track your progress.
                </Text>
              </View>
            )}

            {/* CTA — vivid5 solid */}
            <TouchableOpacity onPress={() => router.push('/scan')} activeOpacity={0.88} style={{ borderRadius: Radius.lg, overflow: 'hidden' }}>
              <View style={{ backgroundColor: C.vivid5, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.sm, paddingVertical: 14, paddingHorizontal: Spacing.base }}>
                <Ionicons name="camera" size={18} color={C.onVivid} />
                <Text style={{ fontFamily: FontFamily.bold, fontSize: FontSize.base, color: C.onVivid, flex: 1, textAlign: 'center' }}>
                  {latestScore > 0 ? 'Rescan & Track Progress' : 'Get My CharismaXT Score'}
                </Text>
                <Ionicons name="arrow-forward" size={16} color={C.onVivid} />
              </View>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* ── Sub-score breakdown ── */}
        {latest && (
          <Animated.View entering={FadeInDown.delay(200).duration(500)} style={{ gap: Spacing.sm }}>
            <SectionHeader icon="bar-chart-outline" title="Score Breakdown" />
            <Card style={{ gap: Spacing.md }}>
              <SubScoreBar label="Jawline"  value={latest.jawline}  color={C.jawline}  delay={0} />
              <SubScoreBar label="Leanness" value={latest.leanness} color={C.leanness} delay={120} />
              <SubScoreBar label="Symmetry" value={latest.symmetry} color={C.symmetry} delay={240} />
              <SubScoreBar label="Vibe"     value={latest.vibe}     color={C.vibe}     delay={360} />
            </Card>
          </Animated.View>
        )}

        {/* ── Radar chart ── */}
        {latest && (
          <Animated.View entering={FadeInDown.delay(300).duration(500)} style={{ gap: Spacing.sm }}>
            <SectionHeader icon="radio-button-on-outline" title="Radar Analysis" />
            <Card style={{ alignItems: 'center', gap: Spacing.lg }}>
              <RadarChart
                scores={[
                  { label: 'Jawline',  value: latest.jawline,  max: 250, color: C.jawline },
                  { label: 'Leanness', value: latest.leanness, max: 250, color: C.leanness },
                  { label: 'Symmetry', value: latest.symmetry, max: 250, color: C.symmetry },
                  { label: 'Vibe',     value: latest.vibe,     max: 250, color: C.vibe },
                ]}
                size={220}
              />
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md, justifyContent: 'center', width: '100%' }}>
                {SUB_LABELS.map((s) => (
                  <View key={s.key} style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, width: '44%' }}>
                    <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: s.color }} />
                    <View>
                      <Text style={{ fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: C.text }}>{s.label}</Text>
                      <Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textMuted }} numberOfLines={1}>
                        {latest[s.key]}/250
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </Card>
          </Animated.View>
        )}

        {/* ── What each score means ── */}
        <Animated.View entering={FadeInDown.delay(400).duration(500)} style={{ gap: Spacing.sm }}>
          <SectionHeader icon="information-circle-outline" title="What We Measure" />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm }}>
            {SUB_LABELS.map((s) => (
              <View
                key={s.key}
                style={{ width: (width - Spacing.base * 2 - Spacing.sm) / 2, backgroundColor: C.cardBg, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: s.color, gap: Spacing.xs }}
              >
                <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: s.color }} />
                <Text style={{ fontFamily: FontFamily.bold, fontSize: FontSize.base, color: s.color }}>{s.label}</Text>
                <Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textMuted, lineHeight: 16 }}>{s.desc}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* ── AI Tips ── */}
        {latest && latest.tips.length > 0 && (
          <Animated.View entering={FadeInDown.delay(500).duration(500)} style={{ gap: Spacing.sm }}>
            <SectionHeader icon="bulb-outline" title="AI Coach Tips" />
            <View style={{ gap: Spacing.sm }}>
              {latest.tips.map((tip, i) => (
                <View key={i} style={{ flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md, backgroundColor: C.cardBg, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: C.border }}>
                  <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: C.vivid3, alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Text style={{ fontFamily: FontFamily.black, fontSize: FontSize.sm, color: C.onVivid }}>{i + 1}</Text>
                  </View>
                  <Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: C.text, flex: 1, lineHeight: 20 }}>{tip}</Text>
                </View>
              ))}
            </View>
          </Animated.View>
        )}

        {/* ── Scan history ── */}
        {scans.length > 0 && (
          <Animated.View entering={FadeInDown.delay(600).duration(500)} style={{ gap: Spacing.sm }}>
            <SectionHeader icon="time-outline" title="Scan History" />
            <Card style={{ gap: 0, padding: 0 }}>
              {scans.slice(0, 8).map((scan, i) => {
                const t = scoreTier(scan.total_score);
                return (
                  <HistoryRow key={scan.id} scan={scan} tier={t} isFirst={i === 0} />
                );
              })}
            </Card>
          </Animated.View>
        )}

        <View style={{ height: Spacing.xl }} />
      </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
}

function SectionHeader({ icon, title }: { icon: string; title: string }) {
  const C = useColors();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.xs }}>
      <Ionicons name={icon as any} size={16} color={C.textMuted} />
      <Text style={{ fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: C.text }}>{title}</Text>
    </View>
  );
}

function HistoryRow({ scan, tier, isFirst }: { scan: any; tier: any; isFirst: boolean }) {
  const C = useColors();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: Spacing.md, borderTopWidth: isFirst ? 0 : 1, borderTopColor: C.border }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
        {scan.photo_url ? (
          <Image source={{ uri: scan.photo_url }} style={{ width: 42, height: 42, borderRadius: 21, borderWidth: 1.5, borderColor: C.border }} />
        ) : (
          <View style={{ width: 42, height: 42, borderRadius: 21, borderWidth: 1.5, borderColor: C.border, backgroundColor: C.cardBg2, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="person" size={16} color={C.textMuted} />
          </View>
        )}
        <View>
          <Text style={{ fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: C.text }}>
            {new Date(scan.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </Text>
          <Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textMuted }}>
            {new Date(scan.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
      </View>
      <View style={{ alignItems: 'flex-end', gap: 4 }}>
        <Text style={{ fontFamily: FontFamily.black, fontSize: FontSize.xl, color: tier.color }}>{scan.total_score}</Text>
        <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: Radius.full, borderWidth: 1, borderColor: tier.color, backgroundColor: C.cardBg2 }}>
          <Text style={{ fontFamily: FontFamily.bold, fontSize: 9, color: tier.color, letterSpacing: 1 }}>{tier.label}</Text>
        </View>
      </View>
    </View>
  );
}
