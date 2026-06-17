import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { Radius, Spacing } from '../../constants/layout';
import { Meal } from '../../types';

interface Props {
  meal: Meal;
  onDelete?: () => void;
}

export function MealCard({ meal, onDelete }: Props) {
  const time = new Date(meal.logged_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    <View style={styles.card}>
      <View style={styles.icon}>
        <Text style={styles.iconText}>🍽</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{meal.name}</Text>
        <Text style={styles.macros}>
          P: {meal.protein_g}g · C: {meal.carbs_g}g · F: {meal.fat_g}g
        </Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.cals}>{meal.calories}</Text>
        <Text style={styles.kcal}>kcal</Text>
        <Text style={styles.time}>{time}</Text>
      </View>
      {onDelete && (
        <TouchableOpacity onPress={onDelete} style={styles.del}>
          <Text style={styles.delIcon}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBg,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    backgroundColor: Colors.cardBg2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: { fontSize: 20 },
  info: { flex: 1 },
  name: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: Colors.text },
  macros: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textMuted, marginTop: 2 },
  right: { alignItems: 'flex-end' },
  cals: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.accent },
  kcal: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textMuted },
  time: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textDim },
  del: { padding: 4 },
  delIcon: { fontSize: 12, color: Colors.textMuted },
});
