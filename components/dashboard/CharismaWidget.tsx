import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { Radius, Spacing } from '../../constants/layout';
import { Sparkline } from '../ui/Sparkline';
import { scoreTier } from '../../lib/charismaScore';

interface Props {
  score: number;
  history: number[];
  onScan: () => void;
}

export function CharismaWidget({ score, history, onScan }: Props) {
  const tier = scoreTier(score);

  return (
    <LinearGradient colors={['#1A1A2E', '#1D1D1D']} style={styles.card}>
      <View style={styles.left}>
        <Text style={styles.label}>CharismaXT Score</Text>
        <Text style={[styles.score, { color: tier.color }]}>{score}</Text>
        <View style={[styles.tierBadge, { backgroundColor: `${tier.color}22` }]}>
          <Text style={[styles.tierLabel, { color: tier.color }]}>{tier.label}</Text>
        </View>
        {history.length > 1 && <Sparkline data={history} width={80} height={28} color={tier.color} />}
      </View>
      <TouchableOpacity style={styles.scanBtn} onPress={onScan}>
        <Text style={styles.scanIcon}>📷</Text>
        <Text style={styles.scanLabel}>New Scan</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.lg,
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  left: { flex: 1, gap: Spacing.xs },
  label: { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: Colors.textMuted },
  score: { fontFamily: FontFamily.black, fontSize: FontSize['4xl'] },
  tierBadge: { alignSelf: 'flex-start', paddingHorizontal: Spacing.sm, paddingVertical: 2, borderRadius: Radius.full },
  tierLabel: { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, textTransform: 'uppercase', letterSpacing: 0.8 },
  scanBtn: {
    alignItems: 'center',
    backgroundColor: Colors.accentFaint,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    gap: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.accent,
  },
  scanIcon: { fontSize: 28 },
  scanLabel: { fontFamily: FontFamily.medium, fontSize: FontSize.xs, color: Colors.accent },
});
