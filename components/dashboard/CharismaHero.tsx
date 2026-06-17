import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { Radius, Spacing } from '../../constants/layout';
import { Sparkline } from '../ui/Sparkline';
import { scoreTier } from '../../lib/charismaScore';

const { width } = Dimensions.get('window');

const SUB_SCORE_COLORS = {
  Jawline: Colors.jawline,
  Leanness: Colors.leanness,
  Symmetry: Colors.symmetry,
  Vibe: Colors.vibe,
};

interface Props {
  score: number;
  history: number[];
  onScan: () => void;
}

export function CharismaHero({ score, history, onScan }: Props) {
  const tier = scoreTier(score);
  const hasScore = score > 0;

  return (
    <Animated.View entering={FadeIn.duration(600)} style={styles.wrapper}>
      {/* Section label */}
      <View style={styles.labelRow}>
        <View style={styles.labelLine} />
        <Text style={styles.sectionLabel}>CharismaXT</Text>
        <View style={styles.labelLine} />
      </View>

      <LinearGradient
        colors={['#0D1117', '#0A0F1E', '#111827']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        {/* Decorative corner glow */}
        <View style={styles.glowTopRight} />
        <View style={styles.glowBottomLeft} />

        {/* Header row */}
        <View style={styles.cardHeader}>
          <View style={styles.brandChip}>
            <MaterialCommunityIcons name="lightning-bolt" size={14} color={Colors.accent} />
            <Text style={styles.brandText}>CHARISMAXT SCORE</Text>
          </View>
          {tier.label ? (
            <View style={[styles.tierBadge, { borderColor: tier.color + '60', backgroundColor: tier.color + '15' }]}>
              <Text style={[styles.tierText, { color: tier.color }]}>{tier.label.toUpperCase()}</Text>
            </View>
          ) : null}
        </View>

        {/* Score aura + number */}
        <View style={styles.scoreCenter}>
          {/* Outer glow ring */}
          <View style={styles.auraOuter}>
            <View style={styles.auraMiddle}>
              <LinearGradient
                colors={[Colors.accent + 'CC', Colors.accent + '44', 'transparent']}
                style={styles.auraInner}
              >
                <View style={styles.scoreCircle}>
                  {hasScore ? (
                    <>
                      <Text style={styles.scoreNum}>{score}</Text>
                      <Text style={styles.scoreLabel}>/ 1000</Text>
                    </>
                  ) : (
                    <View style={styles.noScoreInner}>
                      <Ionicons name="camera-outline" size={32} color={Colors.textMuted} />
                      <Text style={styles.noScoreText}>No scan yet</Text>
                    </View>
                  )}
                </View>
              </LinearGradient>
            </View>
          </View>
        </View>

        {/* Sub-score chips */}
        {hasScore && (
          <Animated.View entering={FadeInDown.delay(200).duration(400)} style={styles.subScores}>
            {Object.entries(SUB_SCORE_COLORS).map(([label, color]) => (
              <View key={label} style={[styles.subChip, { borderColor: color + '50' }]}>
                <View style={[styles.subDot, { backgroundColor: color }]} />
                <Text style={styles.subLabel}>{label}</Text>
              </View>
            ))}
          </Animated.View>
        )}

        {/* Sparkline */}
        {history.length > 1 && (
          <View style={styles.sparkRow}>
            <Text style={styles.sparkLabel}>Score trend</Text>
            <Sparkline data={history} width={120} height={30} color={Colors.accent} />
          </View>
        )}

        {/* Scan CTA */}
        <TouchableOpacity onPress={onScan} activeOpacity={0.85} style={styles.scanBtn}>
          <LinearGradient
            colors={[Colors.accent, Colors.accentDim]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.scanBtnInner}
          >
            <Ionicons name="camera" size={18} color={Colors.background} />
            <Text style={styles.scanBtnText}>{hasScore ? 'Rescan & Track Progress' : 'Get Your CharismaXT Score'}</Text>
            <Ionicons name="arrow-forward" size={16} color={Colors.background} />
          </LinearGradient>
        </TouchableOpacity>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: Spacing.sm },

  labelRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  labelLine: { flex: 1, height: 1, backgroundColor: Colors.border },
  sectionLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.xs,
    color: Colors.accent,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },

  card: {
    borderRadius: Radius.xl,
    padding: Spacing.base,
    borderWidth: 1,
    borderColor: '#1E2A1A',
    overflow: 'hidden',
    gap: Spacing.base,
  },

  // Decorative blobs
  glowTopRight: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: Colors.accent,
    opacity: 0.04,
  },
  glowBottomLeft: {
    position: 'absolute',
    bottom: -40,
    left: -40,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#7C3AED',
    opacity: 0.06,
  },

  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brandChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.accentFaint,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.accent + '40',
  },
  brandText: { fontFamily: FontFamily.bold, fontSize: 9, color: Colors.accent, letterSpacing: 1.5 },
  tierBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
  tierText: { fontFamily: FontFamily.bold, fontSize: 9, letterSpacing: 1.5 },

  // Score aura
  scoreCenter: { alignItems: 'center', paddingVertical: Spacing.sm },
  auraOuter: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: Colors.accent + '08',
    alignItems: 'center',
    justifyContent: 'center',
  },
  auraMiddle: {
    width: 155,
    height: 155,
    borderRadius: 78,
    backgroundColor: Colors.accent + '12',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.accent + '20',
  },
  auraInner: {
    width: 130,
    height: 130,
    borderRadius: 65,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.accent + '60',
  },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#0A0F1E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreNum: {
    fontFamily: FontFamily.black,
    fontSize: 44,
    color: Colors.accent,
    lineHeight: 48,
    letterSpacing: -2,
  },
  scoreLabel: { fontFamily: FontFamily.medium, fontSize: FontSize.xs, color: Colors.textMuted },
  noScoreInner: { alignItems: 'center', gap: 4 },
  noScoreText: { fontFamily: FontFamily.medium, fontSize: FontSize.xs, color: Colors.textMuted },

  // Sub-scores
  subScores: { flexDirection: 'row', justifyContent: 'center', gap: Spacing.sm, flexWrap: 'wrap' },
  subChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 5,
    backgroundColor: '#ffffff08',
  },
  subDot: { width: 7, height: 7, borderRadius: 4 },
  subLabel: { fontFamily: FontFamily.medium, fontSize: FontSize.xs, color: Colors.textMuted },

  // Sparkline row
  sparkRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.xs },
  sparkLabel: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textDim },

  // Scan button
  scanBtn: { borderRadius: Radius.lg, overflow: 'hidden' },
  scanBtnInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.base,
  },
  scanBtnText: { fontFamily: FontFamily.bold, fontSize: FontSize.base, color: Colors.background, flex: 1, textAlign: 'center' },
});
