import React, { useMemo } from 'react';
import { ScrollView, View, Text, StyleSheet, SafeAreaView } from 'react-native';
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

export default function ProgressScreen() {
  const C = useColors();
  const s = useMemo(() => makeStyles(C), [C]);
  const { logs, getStreak } = useWorkoutStore();
  const { targets, getTodayLog, dailyLogs } = useNutritionStore();
  const { scans, getScoreHistory } = useScanStore();
  const profile = useProfileStore((s) => s.profile);

  const streak = getStreak();
  const todayLog = getTodayLog();
  const latestScan = scans[0];
  const scoreHistory = getScoreHistory();
  const weeklyVolume = logs.slice(0, 7).reduce((a, l) => a + l.exercises_completed.length, 0);
  const calHistory = dailyLogs.slice(0, 7).reverse().map((l) => l.total_cal);

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <Text style={s.title}>Progress</Text>

        <View style={s.statsGrid}>
          {[
            { emoji: '🔥', val: streak, label: 'Day Streak' },
            { emoji: '💪', val: logs.length, label: 'Workouts Done' },
            { emoji: '🏋️', val: weeklyVolume, label: 'Sets This Week' },
            { emoji: '⚡', val: latestScan?.total_score ?? 0, label: 'Charisma Score' },
          ].map((item) => (
            <Card key={item.label} style={s.statTile}>
              <Text style={s.tileEmoji}>{item.emoji}</Text>
              <Text style={s.tileValue}>{item.val}</Text>
              <Text style={s.tileLabel}>{item.label}</Text>
            </Card>
          ))}
        </View>

        <Card style={s.section}>
          <Text style={s.sectionTitle}>Today's Nutrition</Text>
          <View style={s.ringRow}>
            <ProgressRing size={100} strokeWidth={10} progress={todayLog.total_cal / (targets.calories || 1)}>
              <View style={{ alignItems: 'center' }}>
                <Text style={s.ringNum}>{Math.round((todayLog.total_cal / (targets.calories || 1)) * 100)}%</Text>
                <Text style={s.ringLabel}>kcal</Text>
              </View>
            </ProgressRing>
            <View style={s.macros}>
              <MacroBar label="Protein" value={todayLog.protein_g} target={targets.protein_g} color={C.protein} />
              <MacroBar label="Carbs" value={todayLog.carbs_g} target={targets.carbs_g} color={C.carbs} />
              <MacroBar label="Fat" value={todayLog.fat_g} target={targets.fat_g} color={C.fat} />
            </View>
          </View>
        </Card>

        {calHistory.length > 1 && (
          <Card style={s.section}>
            <Text style={s.sectionTitle}>Calorie Trend (7 days)</Text>
            <Sparkline data={calHistory} width={280} height={60} color={C.accent} />
          </Card>
        )}

        {latestScan && (
          <Card style={s.section}>
            <Text style={s.sectionTitle}>CharismaXT Breakdown</Text>
            <View style={{ gap: Spacing.md }}>
              <SubScoreBar label="Jawline"  value={latestScan.jawline}   color={C.jawline}  delay={0} />
              <SubScoreBar label="Leanness" value={latestScan.leanness}  color={C.leanness} delay={150} />
              <SubScoreBar label="Symmetry" value={latestScan.symmetry}  color={C.symmetry} delay={300} />
              <SubScoreBar label="Vibe"     value={latestScan.vibe}      color={C.vibe}     delay={450} />
            </View>
            {scoreHistory.length > 1 && (
              <View style={{ marginTop: Spacing.md }}>
                <Text style={s.trendLabel}>Score Trend</Text>
                <Sparkline data={scoreHistory.map((s) => s.score)} width={280} height={50} color={C.accent} />
              </View>
            )}
          </Card>
        )}

        <Card style={s.section}>
          <Text style={s.sectionTitle}>Body Stats</Text>
          <View style={{ gap: Spacing.sm }}>
            {[
              ['Current Weight', `${profile?.weight_kg ?? '--'} kg`],
              ['Target Weight', `${profile?.target_weight_kg ?? '--'} kg`],
              ['Height', `${profile?.height_cm ?? '--'} cm`],
              ['Age', `${profile?.age ?? '--'} yrs`],
            ].map(([label, value]) => (
              <View key={label} style={s.bodyRow}>
                <Text style={s.bodyLabel}>{label}</Text>
                <Text style={s.bodyValue}>{value}</Text>
              </View>
            ))}
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function makeStyles(C: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: C.background },
    content: { padding: Spacing.base, gap: Spacing.base, paddingBottom: Spacing['3xl'] },
    title: { fontFamily: FontFamily.bold, fontSize: FontSize['2xl'], color: C.text },
    statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
    statTile: { width: '47%', alignItems: 'center', padding: Spacing.md, gap: 4 },
    tileEmoji: { fontSize: 28 },
    tileValue: { fontFamily: FontFamily.black, fontSize: FontSize['3xl'], color: C.accent },
    tileLabel: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textMuted, textAlign: 'center' },
    section: { gap: Spacing.md },
    sectionTitle: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: C.text },
    ringRow: { flexDirection: 'row', gap: Spacing.base, alignItems: 'center' },
    ringNum: { fontFamily: FontFamily.bold, fontSize: FontSize.base, color: C.text },
    ringLabel: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textMuted },
    macros: { flex: 1, gap: Spacing.sm },
    trendLabel: { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: C.textMuted, marginBottom: Spacing.xs },
    bodyRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: Spacing.xs, borderBottomWidth: 1, borderBottomColor: C.border },
    bodyLabel: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: C.textMuted },
    bodyValue: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: C.text },
  });
}
