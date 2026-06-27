import React, { useState, useMemo } from 'react';
import { ScrollView, View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Pressable } from 'react-native';
import Animated, {
  FadeInDown, FadeInLeft, FadeIn,
  useSharedValue, useAnimatedStyle, withSpring,
} from 'react-native-reanimated';
import { router } from 'expo-router';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { CalendarStrip } from '../../components/workout/CalendarStrip';
import { ExerciseRow } from '../../components/workout/ExerciseRow';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { useWorkoutStore } from '../../store/workoutStore';
import { todayISO, getDayName } from '../../utils/dateUtils';
import { useColors } from '../../context/ThemeContext';
import { useScreenAnimation } from '../../hooks/useScreenAnimation';

export default function WorkoutsScreen() {
  const C = useColors();
  const s = useMemo(() => makeStyles(C), [C]);
  const screenStyle = useScreenAnimation();
  const { plan, logs, getStreak } = useWorkoutStore();
  const [selectedDate, setSelectedDate] = useState(todayISO());
  const streak = getStreak();

  const logDates = logs.map((l) => l.date);
  const dayName = getDayName(selectedDate);
  const dayWorkout = plan?.schedule.find((d) => d.day === dayName) ?? plan?.schedule[0];

  return (
    <SafeAreaView style={s.safe}>
      <Animated.View style={[{ flex: 1 }, screenStyle]}>
        <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>

          <Animated.View entering={FadeIn.duration(320)} style={s.header}>
            <Text style={s.title}>Workouts</Text>
            {streak > 0 && <Badge label={`🔥 ${streak} day streak`} color={C.onVivid} bgColor={C.vivid3} />}
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(60).duration(300)}>
            <CalendarStrip selectedDate={selectedDate} onSelect={setSelectedDate} workoutDates={logDates} />
          </Animated.View>

          {dayWorkout && (
            <Animated.View entering={FadeInDown.delay(120).duration(300)}>
              <Card style={s.dayCard}>
                <View style={s.dayHeader}>
                  <View>
                    <Text style={s.dayName}>{dayWorkout.day}</Text>
                    <Text style={s.dayFocus}>{dayWorkout.focus}</Text>
                  </View>
                  {dayWorkout.exercises.length > 0 && (
                    <StartButton onPress={() => router.push('/workout-session')} />
                  )}
                </View>

                {dayWorkout.exercises.length === 0 ? (
                  <View style={s.restDay}>
                    <Text style={s.restEmoji}>🧘</Text>
                    <Text style={s.restText}>Rest & Recovery Day</Text>
                  </View>
                ) : (
                  <View style={s.exerciseList}>
                    {dayWorkout.exercises.map((ex, i) => (
                      <Animated.View
                        key={ex.id ?? i}
                        entering={FadeInLeft.delay(i * 65).duration(280)}
                      >
                        <ExerciseRow
                          exercise={ex}
                          onPress={() => router.push({ pathname: '/exercise/[id]', params: { id: ex.id, name: ex.name, data: JSON.stringify(ex) } })}
                        />
                      </Animated.View>
                    ))}
                  </View>
                )}
              </Card>
            </Animated.View>
          )}

          <Animated.View entering={FadeInDown.delay(200).duration(300)} style={s.section}>
            <Text style={s.sectionTitle}>Recent Activity</Text>
            {logs.length === 0 ? (
              <Card>
                <Text style={s.emptyText}>No workouts logged yet. Tap "Start" to begin!</Text>
              </Card>
            ) : (
              logs.slice(0, 5).map((log, i) => (
                <Animated.View key={log.id} entering={FadeInDown.delay(i * 50).duration(260)}>
                  <Card style={{ padding: Spacing.md }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                      <View>
                        <Text style={s.logDate}>{log.date}</Text>
                        <Text style={s.logDetail}>{log.exercises_completed.length} exercises · {log.duration_min} min</Text>
                      </View>
                      <Badge label="Completed" color={C.onVivid} bgColor={C.vivid4} />
                    </View>
                  </Card>
                </Animated.View>
              ))
            )}
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(280).duration(300)} style={s.section}>
            <Text style={s.sectionTitle}>Full Weekly Plan</Text>
            {plan?.schedule.map((day, i) => (
              <Animated.View key={day.day} entering={FadeInDown.delay(i * 45).duration(260)}>
                <WeekRow day={day} onPress={() => setSelectedDate(todayISO())} />
              </Animated.View>
            ))}
          </Animated.View>

        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
}

function StartButton({ onPress }: { onPress: () => void }) {
  const C = useColors();
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Pressable
      onPressIn={() => { scale.value = withSpring(0.93, { damping: 12, stiffness: 300 }); }}
      onPressOut={() => { scale.value = withSpring(1, { damping: 12, stiffness: 300 }); }}
      onPress={onPress}
    >
      <Animated.View style={[{ backgroundColor: C.vivid2, paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm, borderRadius: Radius.full }, animStyle]}>
        <Text style={{ fontFamily: FontFamily.bold, fontSize: FontSize.base, color: C.onVivid }}>Start</Text>
      </Animated.View>
    </Pressable>
  );
}

function WeekRow({ day, onPress }: { day: { day: string; focus: string; exercises: any[] }; onPress: () => void }) {
  const C = useColors();
  const s = useMemo(() => makeStyles(C), [C]);
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Pressable
      onPressIn={() => { scale.value = withSpring(0.97, { damping: 15, stiffness: 300 }); }}
      onPressOut={() => { scale.value = withSpring(1, { damping: 15, stiffness: 300 }); }}
      onPress={onPress}
      style={{ opacity: day.exercises.length === 0 ? 0.6 : 1 }}
    >
      <Animated.View style={[s.weekRow, animStyle]}>
        <Text style={[s.weekDay, { color: day.exercises.length === 0 ? C.textMuted : C.vivid2 }]}>
          {day.day.slice(0, 3)}
        </Text>
        <Text style={s.weekFocus}>{day.focus}</Text>
        <Badge
          label={day.exercises.length === 0 ? 'Rest' : `${day.exercises.length} ex`}
          color={day.exercises.length === 0 ? C.textMuted : C.onVivid}
          bgColor={day.exercises.length === 0 ? C.cardBg2 : C.vivid2}
        />
      </Animated.View>
    </Pressable>
  );
}

function makeStyles(C: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: C.background },
    content: { gap: Spacing.base, paddingBottom: Spacing['3xl'] },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.base, paddingTop: Spacing.base },
    title: { fontFamily: FontFamily.bold, fontSize: FontSize['2xl'], color: C.text },
    dayCard: { marginHorizontal: Spacing.base, gap: Spacing.md },
    dayHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
    dayName: { fontFamily: FontFamily.bold, fontSize: FontSize.xl, color: C.text },
    dayFocus: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: C.textMuted },
    restDay: { alignItems: 'center', gap: Spacing.sm, paddingVertical: Spacing.xl },
    restEmoji: { fontSize: 48 },
    restText: { fontFamily: FontFamily.medium, fontSize: FontSize.base, color: C.textMuted },
    exerciseList: { gap: Spacing.sm },
    section: { paddingHorizontal: Spacing.base, gap: Spacing.sm },
    sectionTitle: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: C.text },
    emptyText: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: C.textMuted, textAlign: 'center', padding: Spacing.md },
    logDate: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: C.text },
    logDetail: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: C.textMuted },
    weekRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.cardBg, borderRadius: Radius.md, padding: Spacing.md, borderWidth: 1, borderColor: C.border, gap: Spacing.md },
    weekDay: { fontFamily: FontFamily.bold, fontSize: FontSize.base, width: 36 },
    weekFocus: { fontFamily: FontFamily.medium, fontSize: FontSize.base, color: C.text, flex: 1 },
  });
}
