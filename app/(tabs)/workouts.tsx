import React, { useState, useMemo } from 'react';
import { ScrollView, View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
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

export default function WorkoutsScreen() {
  const C = useColors();
  const s = useMemo(() => makeStyles(C), [C]);
  const { plan, logs, getStreak } = useWorkoutStore();
  const [selectedDate, setSelectedDate] = useState(todayISO());
  const streak = getStreak();

  const logDates = logs.map((l) => l.date);
  const dayName = getDayName(selectedDate);
  const dayWorkout = plan?.schedule.find((d) => d.day === dayName) ?? plan?.schedule[0];

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <View style={s.header}>
          <Text style={s.title}>Workouts</Text>
          {streak > 0 && <Badge label={`🔥 ${streak} day streak`} color={C.accent} bgColor={C.accentFaint} />}
        </View>

        <CalendarStrip selectedDate={selectedDate} onSelect={setSelectedDate} workoutDates={logDates} />

        {dayWorkout && (
          <Card style={s.dayCard}>
            <View style={s.dayHeader}>
              <View>
                <Text style={s.dayName}>{dayWorkout.day}</Text>
                <Text style={s.dayFocus}>{dayWorkout.focus}</Text>
              </View>
              {dayWorkout.exercises.length > 0 && (
                <TouchableOpacity style={s.startBtn} onPress={() => router.push('/workout-session')}>
                  <Text style={s.startBtnText}>Start</Text>
                </TouchableOpacity>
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
                  <ExerciseRow key={i} exercise={ex} onPress={() => router.push({ pathname: '/exercise/[id]', params: { id: ex.id, name: ex.name, data: JSON.stringify(ex) } })} />
                ))}
              </View>
            )}
          </Card>
        )}

        <View style={s.section}>
          <Text style={s.sectionTitle}>Recent Activity</Text>
          {logs.length === 0 ? (
            <Card>
              <Text style={s.emptyText}>No workouts logged yet. Tap "Start" to begin!</Text>
            </Card>
          ) : (
            logs.slice(0, 5).map((log) => (
              <Card key={log.id} style={{ padding: Spacing.md }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <View>
                    <Text style={s.logDate}>{log.date}</Text>
                    <Text style={s.logDetail}>{log.exercises_completed.length} exercises · {log.duration_min} min</Text>
                  </View>
                  <Badge label="Completed" color={C.success} bgColor={`${C.success}22`} />
                </View>
              </Card>
            ))
          )}
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>Full Weekly Plan</Text>
          {plan?.schedule.map((day, i) => (
            <TouchableOpacity
              key={i}
              style={[s.weekRow, day.exercises.length === 0 && { opacity: 0.6 }]}
              onPress={() => setSelectedDate(todayISO())}
            >
              <Text style={s.weekDay}>{day.day.slice(0, 3)}</Text>
              <Text style={s.weekFocus}>{day.focus}</Text>
              <Badge
                label={day.exercises.length === 0 ? 'Rest' : `${day.exercises.length} ex`}
                color={day.exercises.length === 0 ? C.textMuted : C.accent}
                bgColor={day.exercises.length === 0 ? C.cardBg2 : C.accentFaint}
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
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
    startBtn: { backgroundColor: C.accent, paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm, borderRadius: Radius.full },
    startBtnText: { fontFamily: FontFamily.bold, fontSize: FontSize.base, color: C.background },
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
    weekDay: { fontFamily: FontFamily.bold, fontSize: FontSize.base, color: C.accent, width: 36 },
    weekFocus: { fontFamily: FontFamily.medium, fontSize: FontSize.base, color: C.text, flex: 1 },
  });
}
