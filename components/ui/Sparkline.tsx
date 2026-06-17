import React from 'react';
import Svg, { Polyline, Circle } from 'react-native-svg';
import { Colors } from '../../constants/colors';

interface Props {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
}

export function Sparkline({ data, width = 80, height = 32, color = Colors.accent }: Props) {
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pad = 4;

  const points = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (width - pad * 2);
    const y = pad + ((1 - (v - min) / range) * (height - pad * 2));
    return `${x},${y}`;
  }).join(' ');

  const [lastX, lastY] = points.split(' ').pop()!.split(',').map(Number);

  return (
    <Svg width={width} height={height}>
      <Polyline points={points} fill="none" stroke={color} strokeWidth={1.5} strokeOpacity={0.8} />
      <Circle cx={lastX} cy={lastY} r={3} fill={color} />
    </Svg>
  );
}
