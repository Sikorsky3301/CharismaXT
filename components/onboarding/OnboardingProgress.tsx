import React from 'react';
import { View } from 'react-native';
import { useColors } from '../../context/ThemeContext';
import { Radius } from '../../constants/layout';

interface Props {
  total: number;
  current: number;
}

export function OnboardingProgress({ total, current }: Props) {
  const C = useColors();
  return (
    <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
      {Array.from({ length: total }, (_, i) => (
        <View
          key={i}
          style={{
            width: i === current ? 24 : i < current ? 16 : 8,
            height: 8,
            borderRadius: Radius.full,
            backgroundColor:
              i === current ? C.vivid5 : i < current ? C.vivid5 + 'AA' : C.border,
          }}
        />
      ))}
    </View>
  );
}
