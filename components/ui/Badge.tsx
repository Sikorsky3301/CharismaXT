import React from 'react';
import { View, Text, ViewStyle } from 'react-native';
import { FontFamily, FontSize } from '../../constants/typography';
import { Radius, Spacing } from '../../constants/layout';
import { useColors } from '../../context/ThemeContext';

interface Props {
  label: string;
  color?: string;
  bgColor?: string;
  style?: ViewStyle;
}

export function Badge({ label, color, bgColor, style }: Props) {
  const C = useColors();
  return (
    <View style={[{
      paddingHorizontal: Spacing.sm,
      paddingVertical: Spacing.xs,
      borderRadius: Radius.full,
      alignSelf: 'flex-start',
      backgroundColor: bgColor ?? C.accentFaint,
    }, style]}>
      <Text style={{
        fontFamily: FontFamily.medium,
        fontSize: FontSize.xs,
        textTransform: 'uppercase',
        letterSpacing: 0.8,
        color: color ?? C.accent,
      }}>
        {label}
      </Text>
    </View>
  );
}
