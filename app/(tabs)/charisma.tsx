import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView,
  TouchableOpacity, Dimensions, Image,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { SubScoreBar } from '../../components/scan/SubScoreBar';
import { RadarChart } from '../../components/ui/RadarChart';
import { Sparkline } from '../../components/ui/Sparkline';
import { Card } from '../../components/ui/Card';
import { useScanStore } from '../../store/scanStore';
import { scoreTier } from '../../lib/charismaScore';

const { width } = Dimensions.get('window');

const SUB_LABELS: { key: 'jawline' | 'leanness' | 'symmetry' | 'vibe'; label: string; color: string; desc: string }[] = [
  { key: 'jawline', label: 'Jawline', color: Colors.jawline, desc: 'Definition & sharpness of your jaw structure' },
  { key: 'leanness', label: 'Leanness', color: Colors.leanness, desc: 'Body composition & facial fat distribution' },
  { key: 'symmetry', label: 'Symmetry', color: Colors.symmetry, desc: 'Facial balance & proportional harmony' },
  { key: 'vibe', label: 'Vibe', color: Colors.vibe, desc: 'Overall presence, energy & charisma aura' },
];

export default function CharismaScoreTab() {
  const { scans, getLatestScore, getScoreHistory } = useScanStore();
  const latestScore = getLatestScore();
  const history = getScoreHistory();
  const latest = scans[0] ?? null;
  const tier = scoreTier(latestScore);
  const historyValues = history.map((s) => s.score);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ─────────────────────────────── */}
        <Animated.View entering={FadeIn.duration(400)} style={styles.header}>
          <View>
            <Text style={styles.headerSub}>YOUR</Text>
            <Text style={styles.headerTitle}>CharismaXT Score</Text>
          </View>
          <TouchableOpacity style={styles.scanIconBtn} onPress={() => router.push('/scan')} activeOpacity={0.8}>
            <Ionicons name="camera" size={20} color={Colors.background} />
          </TouchableOpacity>
        </Animated.View>

        {/* ── Score Hero ─────────────────────────── */}
        <Animated.View entering={FadeInUp.delay(100).duration(500)}>
          <LinearGradient
            colors={['#0A0F1E', '#0D1117', '#0F1A0A']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
          >
            {/* Glow blobs */}
            <View style={styles.blobTopRight} />
            <View style={styles.blobBottomLeft} />

            {latestScore > 0 ? (
              <View style={styles.heroContent}>
                {/* Aura rings */}
                <View style={styles.aura3}>
                  <View style={styles.aura2}>
                    <View style={styles.aura1}>
                      <LinearGradient
                        colors={[Colors.accent + 'DD', Colors.accent + '55', 'transparent']}
                        style={styles.auraGrad}
                      >
                        <View style={styles.scorePill}>
                          <Text style={styles.scoreNum}>{latestScore}</Text>
                          <Text style={styles.scoreOf}>/1000</Text>
                        </View>
                      </LinearGradient>
                    </View>
                  </View>
                </View>

                {/* Tier + brand row */}
                <View style={styles.heroMeta}>
                  <View style={styles.brandBadge}>
                    <MaterialCommunityIcons name="lightning-bolt" size={12} color={Colors.accent} />
                    <Text style={styles.brandText}>CHARISMAXT</Text>
                  </View>
                  <View style={[styles.tierPill, { borderColor: tier.color + '60', backgroundColor: tier.color + '18' }]}>
                    <View style={[styles.tierDot, { backgroundColor: tier.color }]} />
                    <Text style={[styles.tierLabel, { color: tier.color }]}>{tier.label.toUpperCase()}</Text>
                  </View>
                </View>

                {/* Sparkline */}
                {historyValues.length > 1 && (
                  <View style={styles.sparkWrap}>
                    <Text style={styles.sparkCaption}>Score trend</Text>
                    <Sparkline data={historyValues} width={width - 80} height={36} color={Colors.accent} />
                  </View>
                )}

                {/* Last scan date */}
                {latest && (
                  <Text style={styles.lastScanDate}>
                    Last scan: {new Date(latest.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </Text>
                )}
              </View>
            ) : (
              /* No scan yet */
              <View style={styles.noScanContent}>
                <View style={styles.noScanIcon}>
                  <Ionicons name="camera-outline" size={40} color={Colors.textMuted} />
                </View>
                <Text style={styles.noScanTitle}>No Score Yet</Text>
                <Text style={styles.noScanSub}>Take your first face scan to unlock your CharismaXT score and track your progress.</Text>
              </View>
            )}

            {/* CTA button */}
            <TouchableOpacity onPress={() => router.push('/scan')} activeOpacity={0.88} style={styles.ctaWrap}>
              <LinearGradient
                colors={[Colors.accent, Colors.accentDim]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.ctaBtn}
              >
                <Ionicons name="camera" size={18} color={Colors.background} />
                <Text style={styles.ctaText}>
                  {latestScore > 0 ? 'Rescan & Track Progress' : 'Get My CharismaXT Score'}
                </Text>
                <Ionicons name="arrow-forward" size={16} color={Colors.background} />
              </LinearGradient>
            </TouchableOpacity>
          </LinearGradient>
        </Animated.View>

        {/* ── Sub-score breakdown ─────────────────── */}
        {latest && (
          <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.section}>
            <SectionHeader icon="bar-chart-outline" title="Score Breakdown" />
            <Card style={styles.breakdownCard}>
              <SubScoreBar label="Jawline" value={latest.jawline} color={Colors.jawline} delay={0} />
              <SubScoreBar label="Leanness" value={latest.leanness} color={Colors.leanness} delay={120} />
              <SubScoreBar label="Symmetry" value={latest.symmetry} color={Colors.symmetry} delay={240} />
              <SubScoreBar label="Vibe" value={latest.vibe} color={Colors.vibe} delay={360} />
            </Card>
          </Animated.View>
        )}

        {/* ── Radar chart ────────────────────────── */}
        {latest && (
          <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.section}>
            <SectionHeader icon="radio-button-on-outline" title="Radar Analysis" />
            <Card style={styles.radarCard}>
              <RadarChart
                scores={[
                  { label: 'Jawline', value: latest.jawline, max: 250, color: Colors.jawline },
                  { label: 'Leanness', value: latest.leanness, max: 250, color: Colors.leanness },
                  { label: 'Symmetry', value: latest.symmetry, max: 250, color: Colors.symmetry },
                  { label: 'Vibe', value: latest.vibe, max: 250, color: Colors.vibe },
                ]}
                size={220}
              />
              {/* Legend */}
              <View style={styles.radarLegend}>
                {SUB_LABELS.map((s) => (
                  <View key={s.key} style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: s.color }]} />
                    <View>
                      <Text style={styles.legendLabel}>{s.label}</Text>
                      <Text style={styles.legendScore} numberOfLines={1}>{latest[s.key]}/250</Text>
                    </View>
                  </View>
                ))}
              </View>
            </Card>
          </Animated.View>
        )}

        {/* ── What each score means ───────────────── */}
        <Animated.View entering={FadeInDown.delay(400).duration(500)} style={styles.section}>
          <SectionHeader icon="information-circle-outline" title="What We Measure" />
          <View style={styles.metricsGrid}>
            {SUB_LABELS.map((s) => (
              <View key={s.key} style={[styles.metricCard, { borderColor: s.color + '40' }]}>
                <View style={[styles.metricDot, { backgroundColor: s.color }]} />
                <Text style={[styles.metricLabel, { color: s.color }]}>{s.label}</Text>
                <Text style={styles.metricDesc}>{s.desc}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* ── AI Tips ────────────────────────────── */}
        {latest && latest.tips.length > 0 && (
          <Animated.View entering={FadeInDown.delay(500).duration(500)} style={styles.section}>
            <SectionHeader icon="bulb-outline" title="AI Coach Tips" />
            <View style={styles.tipsList}>
              {latest.tips.map((tip, i) => (
                <View key={i} style={styles.tipRow}>
                  <LinearGradient
                    colors={[Colors.accent, Colors.accentDim]}
                    style={styles.tipNumBadge}
                  >
                    <Text style={styles.tipNum}>{i + 1}</Text>
                  </LinearGradient>
                  <Text style={styles.tipText}>{tip}</Text>
                </View>
              ))}
            </View>
          </Animated.View>
        )}

        {/* ── Scan history ───────────────────────── */}
        {scans.length > 0 && (
          <Animated.View entering={FadeInDown.delay(600).duration(500)} style={styles.section}>
            <SectionHeader icon="time-outline" title="Scan History" />
            <Card style={styles.historyCard}>
              {scans.slice(0, 8).map((scan, i) => {
                const t = scoreTier(scan.total_score);
                const isFirst = i === 0;
                return (
                  <View key={scan.id} style={[styles.historyRow, !isFirst && styles.historyRowBorder]}>
                    <View style={styles.historyLeft}>
                      {scan.photo_url ? (
                        <Image source={{ uri: scan.photo_url }} style={styles.historyThumb} />
                      ) : (
                        <View style={[styles.historyThumb, styles.historyThumbFallback]}>
                          <Ionicons name="person" size={16} color={Colors.textMuted} />
                        </View>
                      )}
                      <View>
                        <Text style={styles.historyDate}>
                          {new Date(scan.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </Text>
                        <Text style={styles.historyTime}>
                          {new Date(scan.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.historyRight}>
                      <Text style={[styles.historyScore, { color: t.color }]}>{scan.total_score}</Text>
                      <View style={[styles.historyTier, { backgroundColor: t.color + '18', borderColor: t.color + '40' }]}>
                        <Text style={[styles.historyTierText, { color: t.color }]}>{t.label}</Text>
                      </View>
                    </View>
                  </View>
                );
              })}
            </Card>
          </Animated.View>
        )}

        {/* Bottom padding */}
        <View style={{ height: Spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function SectionHeader({ icon, title }: { icon: string; title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Ionicons name={icon as any} size={16} color={Colors.textMuted} />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.base, gap: Spacing.xl, paddingBottom: Spacing['3xl'] },

  // Header
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: Spacing.sm },
  headerSub: { fontFamily: FontFamily.medium, fontSize: FontSize.xs, color: Colors.textMuted, letterSpacing: 2 },
  headerTitle: { fontFamily: FontFamily.black, fontSize: FontSize['3xl'], color: Colors.text, letterSpacing: -0.5 },
  scanIconBtn: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },

  // Hero card
  heroCard: {
    borderRadius: Radius.xl,
    padding: Spacing.base,
    borderWidth: 1,
    borderColor: '#1A2A1A',
    overflow: 'hidden',
    gap: Spacing.lg,
  },
  blobTopRight: { position: 'absolute', top: -50, right: -50, width: 180, height: 180, borderRadius: 90, backgroundColor: Colors.accent, opacity: 0.05 },
  blobBottomLeft: { position: 'absolute', bottom: -40, left: -40, width: 140, height: 140, borderRadius: 70, backgroundColor: '#7C3AED', opacity: 0.07 },

  heroContent: { alignItems: 'center', gap: Spacing.md },

  // Aura
  aura3: { width: 200, height: 200, borderRadius: 100, backgroundColor: Colors.accent + '08', alignItems: 'center', justifyContent: 'center' },
  aura2: { width: 168, height: 168, borderRadius: 84, backgroundColor: Colors.accent + '12', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.accent + '25' },
  aura1: { width: 138, height: 138, borderRadius: 69, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: Colors.accent + '55' },
  auraGrad: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  scorePill: { width: 126, height: 126, borderRadius: 63, backgroundColor: '#0A0F1E', alignItems: 'center', justifyContent: 'center' },
  scoreNum: { fontFamily: FontFamily.black, fontSize: 48, color: Colors.accent, lineHeight: 52, letterSpacing: -2 },
  scoreOf: { fontFamily: FontFamily.medium, fontSize: FontSize.xs, color: Colors.textMuted, marginTop: -4 },

  heroMeta: { flexDirection: 'row', gap: Spacing.sm, alignItems: 'center' },
  brandBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: Colors.accentFaint, paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: Radius.full, borderWidth: 1, borderColor: Colors.accent + '40',
  },
  brandText: { fontFamily: FontFamily.bold, fontSize: 9, color: Colors.accent, letterSpacing: 1.5 },
  tierPill: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radius.full, borderWidth: 1 },
  tierDot: { width: 6, height: 6, borderRadius: 3 },
  tierLabel: { fontFamily: FontFamily.bold, fontSize: 9, letterSpacing: 1.5 },

  sparkWrap: { width: '100%', gap: 4 },
  sparkCaption: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textDim },
  lastScanDate: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textDim },

  // No scan
  noScanContent: { alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.xl },
  noScanIcon: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.cardBg2, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.border },
  noScanTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.xl, color: Colors.text },
  noScanSub: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMuted, textAlign: 'center', lineHeight: 20 },

  // CTA
  ctaWrap: { borderRadius: Radius.lg, overflow: 'hidden' },
  ctaBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.sm, paddingVertical: 14, paddingHorizontal: Spacing.base },
  ctaText: { fontFamily: FontFamily.bold, fontSize: FontSize.base, color: Colors.background, flex: 1, textAlign: 'center' },

  // Sections
  section: { gap: Spacing.sm },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  sectionTitle: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: Colors.text },

  // Breakdown
  breakdownCard: { gap: Spacing.md },

  // Radar
  radarCard: { alignItems: 'center', gap: Spacing.lg },
  radarLegend: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md, justifyContent: 'center', width: '100%' },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, width: '44%' },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendLabel: { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.text },
  legendScore: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textMuted },

  // Metrics grid
  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  metricCard: {
    width: (width - Spacing.base * 2 - Spacing.sm) / 2,
    backgroundColor: Colors.cardBg,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  metricDot: { width: 10, height: 10, borderRadius: 5 },
  metricLabel: { fontFamily: FontFamily.bold, fontSize: FontSize.base },
  metricDesc: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textMuted, lineHeight: 16 },

  // Tips
  tipsList: { gap: Spacing.sm },
  tipRow: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md, backgroundColor: Colors.cardBg, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  tipNumBadge: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  tipNum: { fontFamily: FontFamily.black, fontSize: FontSize.sm, color: Colors.background },
  tipText: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.text, flex: 1, lineHeight: 20 },

  // History
  historyCard: { gap: 0, padding: 0 },
  historyRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: Spacing.md },
  historyRowBorder: { borderTopWidth: 1, borderTopColor: Colors.border },
  historyLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  historyThumb: { width: 42, height: 42, borderRadius: 21, borderWidth: 1.5, borderColor: Colors.border },
  historyThumbFallback: { backgroundColor: Colors.cardBg2, alignItems: 'center', justifyContent: 'center' },
  historyDate: { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.text },
  historyTime: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textMuted },
  historyRight: { alignItems: 'flex-end', gap: 4 },
  historyScore: { fontFamily: FontFamily.black, fontSize: FontSize.xl },
  historyTier: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: Radius.full, borderWidth: 1 },
  historyTierText: { fontFamily: FontFamily.bold, fontSize: 9, letterSpacing: 1 },
});
