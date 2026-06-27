import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { FontFamily, FontSize } from '../../constants/typography';
import { Radius, Spacing } from '../../constants/layout';
import { Badge } from '../ui/Badge';
import { WorkoutDay } from '../../types';
import { useColors } from '../../context/ThemeContext';

interface Props {
  workout: WorkoutDay | null;
  onStart: () => void;
}

export function TodayWorkoutCard({ workout, onStart }: Props) {
  const C = useColors();

  if (!workout || !workout.exercises.length) {
    return (
      <View style={{ backgroundColor: C.cardBg, borderRadius: Radius.lg, padding: Spacing.base, borderWidth: 1, borderColor: C.border }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
          <MaterialCommunityIcons name="meditation" size={32} color={C.textMuted} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: FontFamily.bold, fontSize: FontSize.base, color: C.text, marginBottom: 2 }}>
              Rest Day
            </Text>
            <Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: C.textMuted, lineHeight: 20 }}>
              Recovery is where growth happens. Stretch, walk, hydrate.
            </Text>
          </View>
        </View>
      </View>
    );
  }

  const totalSets = workout.exercises.reduce((a, e) => a + e.sets, 0);
  const estMin = workout.exercises.reduce((a, e) => a + (e.sets * (e.rest_sec + 45)) / 60, 0);

  return (
    <View style={{ backgroundColor: C.cardBg, borderRadius: Radius.lg, padding: Spacing.base, borderWidth: 1, borderColor: C.border }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View style={{ flex: 1, gap: 6 }}>
          <Badge label="Today" color={C.onVivid} bgColor={C.vivid2} />
          <Text style={{ fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: C.text }}>
            {workout.focus}
          </Text>
          <View style={{ flexDirection: 'row', gap: Spacing.sm, flexWrap: 'wrap' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons name="time-outline" size={13} color={C.textMuted} />
              <Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textMuted }}>
                {Math.round(estMin)} min
              </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <MaterialCommunityIcons name="dumbbell" size={13} color={C.textMuted} />
              <Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textMuted }}>
                {workout.exercises.length} exercises
              </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons name="list-outline" size={13} color={C.textMuted} />
              <Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textMuted }}>
                {totalSets} sets
              </Text>
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={{
            width: 46, height: 46, borderRadius: Radius.full,
            backgroundColor: C.vivid2, alignItems: 'center', justifyContent: 'center',
            shadowColor: C.vivid2, shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.5, shadowRadius: 12, elevation: 8,
          }}
          onPress={onStart}
          activeOpacity={0.85}
        >
          <Ionicons name="play" size={18} color={C.onVivid} style={{ marginLeft: 2 }} />
        </TouchableOpacity>
      </View>

      <View style={{ height: 1, backgroundColor: C.border, marginVertical: Spacing.md }} />

      <View style={{ gap: 8 }}>
        {workout.exercises.slice(0, 3).map((ex, i) => (
          <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
            <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: C.vivid2 }} />
            <Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: C.textMuted, flex: 1 }}>
              {ex.name}
            </Text>
            <Text style={{ fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, color: C.text }}>
              {ex.sets}×{ex.reps}
            </Text>
          </View>
        ))}
        {workout.exercises.length > 3 && (
          <Text style={{ fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: C.vivid2, marginTop: 2 }}>
            +{workout.exercises.length - 3} more exercises
          </Text>
        )}
      </View>
    </View>
  );
}
