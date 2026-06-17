import React from 'react';
import { View, ViewStyle, StyleProp } from 'react-native';
import { Radius, Spacing } from '../../constants/layout';
import { useColors } from '../../context/ThemeContext';

interface Props {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padding?: number;
}

export function Card({ children, style, padding = Spacing.base }: Props) {
  const C = useColors();
  return (
    <View style={[{
      backgroundColor: C.cardBg,
      borderRadius: Radius.lg,
      borderWidth: 1,
      borderColor: C.border,
      padding,
    }, style]}>
      {children}
    </View>
  );
}
