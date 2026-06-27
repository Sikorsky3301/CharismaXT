import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { useColors } from '../../context/ThemeContext';

interface Props {
  name: string;
  streak: number;
  onNotificationPress?: () => void;
}

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export function GreetingHeader({ name, streak, onNotificationPress }: Props) {
  const C = useColors();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
      <View style={{
        width: 46, height: 46, borderRadius: Radius.full,
        backgroundColor: C.vivid5,
        alignItems: 'center', justifyContent: 'center',
      }}>
        <Text style={{ fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: C.onVivid }}>
          {name?.[0]?.toUpperCase() ?? 'U'}
        </Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textMuted, textTransform: 'uppercase', letterSpacing: 0.5 }}>
          {greeting()}
        </Text>
        <Text style={{ fontFamily: FontFamily.bold, fontSize: FontSize.xl, color: C.text }}>
          {name || 'Athlete'}
        </Text>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
        {streak > 0 && (
          <View style={{
            flexDirection: 'row', alignItems: 'center',
            backgroundColor: C.vivid3,
            paddingHorizontal: Spacing.sm, paddingVertical: 5,
            borderRadius: Radius.full, gap: 4,
          }}>
            <Ionicons name="flame" size={15} color={C.onVivid} />
            <Text style={{ fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: C.onVivid }}>
              {streak}
            </Text>
          </View>
        )}
        <TouchableOpacity onPress={onNotificationPress} style={{ padding: 4 }}>
          <Ionicons name="notifications-outline" size={22} color={C.textMuted} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
