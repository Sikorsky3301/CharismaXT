import React from 'react';
import { TouchableOpacity, Text, ViewStyle, TextStyle, ActivityIndicator } from 'react-native';
import { Button as PaperButton } from 'react-native-paper';
import * as Haptics from 'expo-haptics';
import { FontFamily, FontSize } from '../../constants/typography';
import { Radius, Spacing } from '../../constants/layout';
import { useColors } from '../../context/ThemeContext';

type Variant = 'primary' | 'ghost' | 'outline' | 'danger';

interface Props {
  label: string;
  onPress: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
}

export function Button({ label, onPress, variant = 'primary', loading, disabled, style, textStyle, icon }: Props) {
  const C = useColors();

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const labelStyle = [{ fontFamily: FontFamily.semiBold, fontSize: FontSize.base, letterSpacing: 0 }, textStyle];
  const contentStyle = { paddingVertical: 4 };
  const borderRadius = { borderRadius: 14 };

  if (variant === 'danger') {
    return (
      <TouchableOpacity
        style={[{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: Spacing.md, paddingHorizontal: Spacing.xl, borderRadius: Radius.full, gap: Spacing.sm, backgroundColor: C.error, opacity: disabled || loading ? 0.5 : 1 }, style]}
        onPress={handlePress}
        disabled={disabled || loading}
        activeOpacity={0.8}
      >
        {loading ? <ActivityIndicator color={C.white} /> : (
          <>
            {icon}
            <Text style={[{ fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: C.white }, textStyle]}>
              {label}
            </Text>
          </>
        )}
      </TouchableOpacity>
    );
  }

  if (variant === 'outline') {
    return (
      <PaperButton
        mode="contained-tonal"
        onPress={handlePress}
        loading={loading}
        disabled={disabled}
        buttonColor={C.accentFaint}
        textColor={C.accent}
        labelStyle={labelStyle}
        contentStyle={contentStyle}
        style={[borderRadius, style]}
      >
        {label}
      </PaperButton>
    );
  }

  if (variant === 'ghost') {
    return (
      <PaperButton
        mode="text"
        onPress={handlePress}
        loading={loading}
        disabled={disabled}
        textColor={C.accent}
        labelStyle={labelStyle}
        contentStyle={contentStyle}
        style={[borderRadius, style]}
      >
        {label}
      </PaperButton>
    );
  }

  return (
    <PaperButton
      mode="contained"
      onPress={handlePress}
      loading={loading}
      disabled={disabled}
      buttonColor={C.accent}
      textColor={C.background}
      labelStyle={labelStyle}
      contentStyle={contentStyle}
      style={[borderRadius, style]}
    >
      {label}
    </PaperButton>
  );
}
