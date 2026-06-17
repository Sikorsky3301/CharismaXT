import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { Radius, Spacing } from '../../constants/layout';

interface Action {
  icon: string;
  label: string;
  onPress: () => void;
  accent?: boolean;
}

interface Props {
  actions: Action[];
}

export function QuickActions({ actions }: Props) {
  return (
    <View style={styles.row}>
      {actions.map((a, i) => (
        <TouchableOpacity
          key={i}
          style={[styles.btn, a.accent && styles.btnAccent]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            a.onPress();
          }}
          activeOpacity={0.75}
        >
          <Text style={styles.icon}>{a.icon}</Text>
          <Text style={[styles.label, a.accent && styles.labelAccent]}>{a.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: Spacing.sm },
  btn: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.cardBg,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  btnAccent: { backgroundColor: Colors.accentFaint, borderColor: Colors.accent },
  icon: { fontSize: 24 },
  label: { fontFamily: FontFamily.medium, fontSize: FontSize.xs, color: Colors.textMuted, textAlign: 'center' },
  labelAccent: { color: Colors.accent },
});
