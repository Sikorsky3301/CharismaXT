import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '../../constants/colors';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { CalendarStrip } from '../../components/workout/CalendarStrip';
import { ExerciseRow } from '../../components/workout/ExerciseRow';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { useWorkoutStore } from '../../store/workoutStore';
import { todayISO, getDayName, getWeekDays } from '../../utils/dateUtils';

export default function ScheduleScreen() {
  const { plan, logs } = useWorkoutStore();
  const [selectedDate, setSelectedDate] = useState(todayISO());
  const logDates = logs.map((l) => l.date);
  const dayName = getDayName(selectedDate);
  const dayWorkout = plan?.schedule.find((d) => d.day === dayName);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Schedule</Text>
          <TouchableOpacity style={styles.addBtn}>
            <Text style={styles.addBtnText}>+ Add</Text>
          </TouchableOpacity>
        </View>

        <CalendarStrip selectedDate={selectedDate} onSelect={setSelectedDate} workoutDates={logDates} />

        <Card style={styles.dayCard}>
          <View style={styles.dayMeta}>
            <Text style={styles.dayDate}>{new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</Text>
            <Badge
              label={logDates.includes(selectedDate) ? '✓ Done' : 'Upcoming'}
              color={logDates.includes(selectedDate) ? Colors.success : Colors.textMuted}
              bgColor={logDates.includes(selectedDate) ? `${Colors.success}22` : Colors.cardBg2}
            />
          </View>

          {!dayWorkout || dayWorkout.exercises.length === 0 ? (
            <View style={styles.restBlock}>
              <Text style={styles.restEmoji}>😴</Text>
              <Text style={styles.restTitle}>Rest Day</Text>
              <Text style={styles.restSub}>Active recovery: walk, stretch, or mobility work.</Text>
            </View>
          ) : (
            <>
              <Text style={styles.workoutFocus}>{dayWorkout.focus}</Text>
              <View style={styles.exerciseList}>
                {dayWorkout.exercises.map((ex, i) => (
                  <ExerciseRow
                    key={i}
                    exercise={ex}
                    showCheck
                    checked={logDates.includes(selectedDate)}
                    onPress={() => router.push({ pathname: '/exercise/[id]', params: { id: ex.id, data: JSON.stringify(ex) } })}
                  />
                ))}
              </View>
              {!logDates.includes(selectedDate) && selectedDate === todayISO() && (
                <TouchableOpacity style={styles.startBtn} onPress={() => router.push('/workout-session')}>
                  <Text style={styles.startBtnText}>▶ Start Workout</Text>
                </TouchableOpacity>
              )}
            </>
          )}
        </Card>

        <View style={styles.weekOverview}>
          <Text style={styles.sectionTitle}>This Week</Text>
          {getWeekDays().map((d) => {
            const dName = getDayName(d.iso);
            const dWorkout = plan?.schedule.find((p) => p.day === dName);
            const done = logDates.includes(d.iso);
            const isToday = d.iso === todayISO();

            return (
              <TouchableOpacity key={d.iso} style={[styles.weekRow, isToday && styles.weekRowToday]} onPress={() => setSelectedDate(d.iso)}>
                <View style={[styles.weekDot, done && styles.weekDotDone]} />
                <View style={styles.weekInfo}>
                  <Text style={[styles.weekDayLabel, isToday && styles.weekDayToday]}>{d.label} {d.dayNum}</Text>
                  <Text style={styles.weekFocus}>{dWorkout?.focus ?? 'Rest'}</Text>
                </View>
                <View style={styles.weekRight}>
                  {dWorkout && dWorkout.exercises.length > 0 && (
                    <Badge label={`${dWorkout.exercises.length} ex`} color={done ? Colors.success : Colors.textMuted} bgColor={done ? `${Colors.success}22` : Colors.cardBg2} />
                  )}
                  {done && <Text style={styles.doneCheck}>✓</Text>}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { gap: Spacing.base, paddingBottom: Spacing['3xl'] },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.base, paddingTop: Spacing.base },
  title: { fontFamily: FontFamily.bold, fontSize: FontSize['2xl'], color: Colors.text },
  addBtn: { backgroundColor: Colors.accentFaint, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs, borderRadius: Radius.full, borderWidth: 1, borderColor: Colors.accent },
  addBtnText: { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.accent },
  dayCard: { marginHorizontal: Spacing.base, gap: Spacing.md },
  dayMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dayDate: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: Colors.text },
  restBlock: { alignItems: 'center', gap: Spacing.sm, paddingVertical: Spacing.xl },
  restEmoji: { fontSize: 48 },
  restTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.xl, color: Colors.text },
  restSub: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: Colors.textMuted, textAlign: 'center' },
  workoutFocus: { fontFamily: FontFamily.bold, fontSize: FontSize.xl, color: Colors.text },
  exerciseList: { gap: Spacing.sm },
  startBtn: { backgroundColor: Colors.accent, borderRadius: Radius.full, padding: Spacing.md, alignItems: 'center', marginTop: Spacing.sm },
  startBtnText: { fontFamily: FontFamily.bold, fontSize: FontSize.base, color: Colors.background },
  weekOverview: { paddingHorizontal: Spacing.base, gap: Spacing.sm },
  sectionTitle: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: Colors.text },
  weekRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.cardBg, borderRadius: Radius.md, padding: Spacing.md, gap: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  weekRowToday: { borderColor: Colors.accent },
  weekDot: { width: 10, height: 10, borderRadius: 99, borderWidth: 2, borderColor: Colors.border },
  weekDotDone: { backgroundColor: Colors.success, borderColor: Colors.success },
  weekInfo: { flex: 1 },
  weekDayLabel: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: Colors.text },
  weekDayToday: { color: Colors.accent },
  weekFocus: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMuted },
  weekRight: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  doneCheck: { fontSize: 16, color: Colors.success },
});
