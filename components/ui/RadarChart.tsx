import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Polygon, Circle, Line, Text as SvgText } from 'react-native-svg';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';

interface SubScore {
  label: string;
  value: number;
  max: number;
  color: string;
}

interface Props {
  scores: SubScore[];
  size?: number;
}

export function RadarChart({ scores, size = 200 }: Props) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.35;
  const n = scores.length;

  const angle = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2;

  const gridPoints = (frac: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = angle(i);
      return `${cx + r * frac * Math.cos(a)},${cy + r * frac * Math.sin(a)}`;
    }).join(' ');

  const valuePoints = scores
    .map((s, i) => {
      const frac = s.value / s.max;
      const a = angle(i);
      return `${cx + r * frac * Math.cos(a)},${cy + r * frac * Math.sin(a)}`;
    })
    .join(' ');

  return (
    <View>
      <Svg width={size} height={size}>
        {[0.25, 0.5, 0.75, 1].map((frac) => (
          <Polygon key={frac} points={gridPoints(frac)} fill="none" stroke={Colors.border} strokeWidth={1} />
        ))}
        {Array.from({ length: n }, (_, i) => {
          const a = angle(i);
          return (
            <Line key={i} x1={cx} y1={cy} x2={cx + r * Math.cos(a)} y2={cy + r * Math.sin(a)} stroke={Colors.border} strokeWidth={1} />
          );
        })}
        <Polygon points={valuePoints} fill={`${Colors.accent}22`} stroke={Colors.accent} strokeWidth={2} />
        {scores.map((s, i) => {
          const frac = s.value / s.max;
          const a = angle(i);
          return <Circle key={i} cx={cx + r * frac * Math.cos(a)} cy={cy + r * frac * Math.sin(a)} r={4} fill={s.color} />;
        })}
        {scores.map((s, i) => {
          const a = angle(i);
          const labelR = r + 22;
          const x = cx + labelR * Math.cos(a);
          const y = cy + labelR * Math.sin(a);
          return (
            <SvgText key={i} x={x} y={y + 4} textAnchor="middle" fill={Colors.textMuted} fontSize={10} fontFamily={FontFamily.medium}>
              {s.label}
            </SvgText>
          );
        })}
      </Svg>
    </View>
  );
}
