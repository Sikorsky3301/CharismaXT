import React, { useMemo } from 'react';
import { ScrollView, View, Text, StyleSheet, SafeAreaView } from 'react-native';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing } from '../../constants/layout';
import { Card } from '../../components/ui/Card';
import { Sparkline } from '../../components/ui/Sparkline';
import { ProgressRing } from '../../components/ui/ProgressRing';
import { MacroBar } from '../../components/nutrition/MacroBar';
import { SubScoreBar } from '../../components/scan/SubScoreBar';
import { useWorkoutStore } from '../../store/workoutStore';
import { useNutritionStore } from '../../store/nutritionStore';
import { useScanStore } from '../../store/scanStore';
import { useProfileStore } from '../../store/profileStore';
import { useColors } from '../../context/ThemeContext';
import { useScreenAnimation } from '../../hooks/useScreenAnimation';

export default function ProgressScreen() {
  const C = useColors();
  const s = useMemo(() => makeStyles(C), [C]);
  const screenStyle = useScreenAnimation();

  const { logs, getStreak } = useWorkoutStore();
  const { targets, getTodayLog, dailyLogs } = useNutritionStore();
  const { scans, getScoreHistory } = useScanStore();
  const profile = useProfileStore((p) => p.profile);

  const streak = getStreak();
  const todayLog = getTodayLog();
  const latestScan = scans[0];
  const scoreHistory = getScoreHistory();
  const weeklyVolume = logs.slice(0, 7).reduce((a, l) => a + l.exercises_completed.length, 0);
  const calHistory = dailyLogs.slice(0, 7).reverse().map((l) => l.total_cal);

  const statTiles = [
    { emoji: '🔥', val: streak,                         label: 'Day Streak',     color: C.vivid3 },
    { emoji: '💪', val: logs.length,                    label: 'Workouts Done',  color: C.vivid2 },
    { emoji: '🏋️', val: weeklyVolume,                  label: 'Sets This Week', color: C.vivid1 },
    { emoji: '⚡', val: latestScan?.total_score ?? 0,  label: 'Charisma Score', color: C.vivid5 },
  ];

  const bodyRows = [
    ['Current Weight', `${profile?.weight_kg ?? '--'} kg`],
    ['Target Weight',  `${profile?.target_weight_kg ?? '--'} kg`],
    ['Height',         `${profile?.height_cm ?? '--'} cm`],
    ['Age',            `${profile?.age ?? '--'} yrs`],
  ] as const;

  return (
    <SafeAreaView style={s.safe}>
      <Animated.View style={[{ flex: 1 }, screenStyle]}>
        <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>

          <Animated.View entering={FadeIn.duration(320)}>
            <Text style={s.title}>Progress</Text>
          </Animated.View>

          {/* Stat tiles */}
          <Animated.View entering={FadeInDown.delay(60).duration(300)} style={s.statsGrid}>
            {statTiles.map((item, i) => (
              <Animated.View key={item.label} entering={FadeInDown.delay(i * 55).duration(280)} style={{ width: '47%' }}>
                <Card style={s.statTile}>
                  <Text style={s.tileEmoji}>{item.emoji}</Text>
                  <Text style={[s.tileValue, { color: item.color }]}>{item.val}</Text>
                  <Text style={s.tileLabel}>{item.label}</Text>
                </Card>
              </Animated.View>
            ))}
          </Animated.View>

          {/* Today's nutrition */}
          <Animated.View entering={FadeInDown.delay(180).duration(300)}>
            <Card style={s.section}>
              <Text style={s.sectionTitle}>Today's Nutrition</Text>
              <View style={s.ringRow}>
                <ProgressRing
                  size={100} strokeWidth={10}
                  progress={todayLog.total_cal / (targets.calories || 1)}
                  color={C.vivid1}
                  bg={C.border}
                >
                  <View style={{ alignItems: 'center' }}>
                    <Text style={[s.ringNum, { color: C.vivid1 }]}>
                      {Math.round((todayLog.total_cal / (targets.calories || 1)) * 100)}%
                    </Text>
                    <Text style={s.ringLabel}>kcal</Text>
                  </View>
                </ProgressRing>
                <View style={s.macros}>
                  <MacroBar label="Protein" value={todayLog.protein_g} target={targets.protein_g} color={C.protein} />
                  <MacroBar label="Carbs"   value={todayLog.carbs_g}   target={targets.carbs_g}   color={C.carbs} />
                  <MacroBar label="Fat"     value={todayLog.fat_g}     target={targets.fat_g}     color={C.fat} />
                </View>
              </View>
            </Card>
          </Animated.View>

          {/* Calorie trend */}
          {calHistory.length > 1 && (
            <Animated.View entering={FadeInDown.delay(240).duration(300)}>
              <Card style={s.section}>
                <Text style={s.sectionTitle}>Calorie Trend (7 days)</Text>
                <Sparkline data={calHistory} width={280} height={60} color={C.vivid1} />
              </Card>
            </Animated.View>
          )}

          {/* Charisma breakdown */}
          {latestScan && (
            <Animated.View entering={FadeInDown.delay(300).duration(300)}>
              <Card style={s.section}>
                <Text style={s.sectionTitle}>CharismaXT Breakdown</Text>
                <View style={{ gap: Spacing.md }}>
                  <SubScoreBar label="Jawline"  value={latestScan.jawline}  color={C.jawline}  delay={0} />
                  <SubScoreBar label="Leanness" value={latestScan.leanness} color={C.leanness} delay={150} />
                  <SubScoreBar label="Symmetry" value={latestScan.symmetry} color={C.symmetry} delay={300} />
                  <SubScoreBar label="Vibe"     value={latestScan.vibe}     color={C.vibe}     delay={450} />
                </View>
                {scoreHistory.length > 1 && (
                  <View style={{ marginTop: Spacing.md }}>
                    <Text style={s.trendLabel}>Score Trend</Text>
                    <Sparkline data={scoreHistory.map((s) => s.score)} width={280} height={50} color={C.vivid5} />
                  </View>
                )}
              </Card>
            </Animated.View>
          )}

          {/* Body stats */}
          <Animated.View entering={FadeInDown.delay(360).duration(300)}>
            <Card style={s.section}>
              <Text style={s.sectionTitle}>Body Stats</Text>
              <View style={{ gap: Spacing.sm }}>
                {bodyRows.map(([label, value], i) => (
                  <Animated.View key={label} entering={FadeInDown.delay(i * 40).duration(240)}>
                    <View style={s.bodyRow}>
                      <Text style={s.bodyLabel}>{label}</Text>
                      <Text style={s.bodyValue}>{value}</Text>
                    </View>
                  </Animated.View>
                ))}
              </View>
            </Card>
          </Animated.View>

        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
}

function makeStyles(C: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: C.background },
    content: { padding: Spacing.base, gap: Spacing.base, paddingBottom: Spacing['3xl'] },
    title: { fontFamily: FontFamily.bold, fontSize: FontSize['2xl'], color: C.text },
    statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
    statTile: { alignItems: 'center', padding: Spacing.md, gap: 4 },
    tileEmoji: { fontSize: 28 },
    tileValue: { fontFamily: FontFamily.black, fontSize: FontSize['3xl'] },
    tileLabel: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textMuted, textAlign: 'center' },
    section: { gap: Spacing.md },
    sectionTitle: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: C.text },
    ringRow: { flexDirection: 'row', gap: Spacing.base, alignItems: 'center' },
    ringNum: { fontFamily: FontFamily.bold, fontSize: FontSize.base },
    ringLabel: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textMuted },
    macros: { flex: 1, gap: Spacing.sm },
    trendLabel: { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: C.textMuted, marginBottom: Spacing.xs },
    bodyRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: Spacing.xs, borderBottomWidth: 1, borderBottomColor: C.border },
    bodyLabel: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: C.textMuted },
    bodyValue: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: C.text },
  });
}
