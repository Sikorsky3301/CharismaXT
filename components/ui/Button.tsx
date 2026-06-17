import React from 'react';
import { TouchableOpacity, Text, ViewStyle, TextStyle, ActivityIndicator } from 'react-native';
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

  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: Radius.full,
    gap: Spacing.sm,
    opacity: disabled || loading ? 0.5 : 1,
    ...(variant === 'primary' && { backgroundColor: C.accent }),
    ...(variant === 'ghost' && { backgroundColor: C.cardBg }),
    ...(variant === 'outline' && { backgroundColor: 'transparent', borderWidth: 1, borderColor: C.border }),
    ...(variant === 'danger' && { backgroundColor: C.error }),
    ...style,
  };

  const labelColor =
    variant === 'primary' ? C.background :
    variant === 'danger'  ? C.white :
    C.text;

  return (
    <TouchableOpacity style={containerStyle} onPress={handlePress} disabled={disabled || loading} activeOpacity={0.8}>
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? C.background : C.accent} />
      ) : (
        <>
          {icon}
          <Text style={[{ fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: labelColor }, textStyle]}>
            {label}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}
