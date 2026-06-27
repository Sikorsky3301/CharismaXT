import React from 'react';
import { ScrollView, View, Text, SafeAreaView, RefreshControl, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { ProgressBar, Avatar, IconButton } from 'react-native-paper';
import { router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { ProgressRing } from '../../components/ui/ProgressRing';
import { TodayWorkoutCard } from '../../components/dashboard/TodayWorkoutCard';
import { useProfileStore } from '../../store/profileStore';
import { useAuthStore } from '../../store/authStore';
import { useWorkoutStore } from '../../store/workoutStore';
import { useNutritionStore } from '../../store/nutritionStore';
import { MOTIVATIONAL_NUDGES } from '../../constants/mockData';
import { useColors } from '../../context/ThemeContext';
import { useScreenAnimation } from '../../hooks/useScreenAnimation';

const PAD = Spacing.base;

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function Dashboard() {
  const C = useColors();
  const profile = useProfileStore((s) => s.profile);
  const onboardingName = useProfileStore((s) => s.onboarding.name);
  const user = useAuthStore((s) => s.user);
  const { getTodayWorkout, getStreak } = useWorkoutStore();
  const { targets, getTodayLog } = useNutritionStore();
  const [refreshing, setRefreshing] = React.useState(false);

  const todayWorkout = getTodayWorkout();
  const streak = getStreak();
  const todayLog = getTodayLog();
  const nudge = MOTIVATIONAL_NUDGES[new Date().getDay() % MOTIVATIONAL_NUDGES.length];
  const calorieProgress = Math.min(1, todayLog.total_cal / (targets.calories || 1));
  const remaining = Math.max(0, targets.calories - todayLog.total_cal);

  const displayName =
    profile?.name?.trim() || onboardingName?.trim() || user?.email?.split('@')[0] || 'You';

  const screenStyle = useScreenAnimation();

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.background }}>
      <Animated.View style={[{ flex: 1 }, screenStyle]}>
      <ScrollView
        contentContainerStyle={{ padding: PAD, gap: 12, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={C.vivid1} />}
      >

        {/* ── Header card ── */}
        <Animated.View entering={FadeIn.duration(400)}>
          <View style={{ backgroundColor: C.cardBg, borderRadius: 22, padding: 16, borderWidth: 1, borderColor: C.border, gap: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              {/* Violet avatar */}
              <Avatar.Text
                size={52}
                label={displayName[0]?.toUpperCase() ?? 'U'}
                style={{ backgroundColor: C.vivid5 }}
                labelStyle={{ fontFamily: FontFamily.bold, color: C.onVivid, fontSize: 22 }}
              />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FontFamily.regular, fontSize: 11, color: C.textMuted, textTransform: 'uppercase', letterSpacing: 1 }}>
                  {greeting()}
                </Text>
                <Text style={{ fontFamily: FontFamily.black, fontSize: 22, color: C.text, letterSpacing: -0.5 }}>
                  {displayName}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                {/* Solid amber streak badge */}
                {streak > 0 && (
                  <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.vivid3, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, gap: 4 }}>
                    <Ionicons name="flame" size={13} color={C.onVivid} />
                    <Text style={{ fontFamily: FontFamily.bold, fontSize: 13, color: C.onVivid }}>{streak}</Text>
                  </View>
                )}
                <IconButton icon="bell-outline" iconColor={C.textMuted} size={20} style={{ margin: 0 }} />
              </View>
            </View>
            {/* Nudge bar — vivid1 background */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.vivid1, borderRadius: 12, paddingVertical: 9, paddingHorizontal: 12 }}>
              <MaterialCommunityIcons name="lightning-bolt" size={13} color={C.onVivid} />
              <Text style={{ fontFamily: FontFamily.medium, fontSize: 12, color: C.onVivid, flex: 1, fontStyle: 'italic' }}>
                {nudge}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* ── Calories bento grid ── */}
        <Animated.View entering={FadeInDown.delay(80).duration(350)}>
          <View style={{ flexDirection: 'row', gap: 12, alignItems: 'stretch' }}>

            {/* Ring card — indigo ring */}
            <View style={{ flex: 1, backgroundColor: C.cardBg, borderRadius: 22, padding: 16, alignItems: 'center', justifyContent: 'center', gap: 10, borderWidth: 1, borderColor: C.border }}>
              <ProgressRing size={104} strokeWidth={9} progress={calorieProgress} color={C.vivid1} bg={C.border}>
                <View style={{ alignItems: 'center' }}>
                  <Text style={{ fontFamily: FontFamily.black, fontSize: 26, color: C.vivid1, lineHeight: 28 }}>
                    {Math.round(calorieProgress * 100)}
                  </Text>
                  <Text style={{ fontFamily: FontFamily.regular, fontSize: 10, color: C.textMuted }}>%</Text>
                </View>
              </ProgressRing>
              <Text style={{ fontFamily: FontFamily.semiBold, fontSize: 11, color: C.vivid1, textTransform: 'uppercase', letterSpacing: 0.8, textAlign: 'center' }}>
                Daily Goal
              </Text>
            </View>

            {/* Stats column */}
            <View style={{ flex: 1, gap: 12 }}>
              {/* Vivid1 hero: calories burned */}
              <View style={{ flex: 1, backgroundColor: C.vivid1, borderRadius: 22, padding: 14, justifyContent: 'flex-end' }}>
                <Text style={{ fontFamily: FontFamily.regular, fontSize: 10, color: C.onVivid, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 2 }}>
                  Burned
                </Text>
                <Text style={{ fontFamily: FontFamily.black, fontSize: 30, color: C.onVivid, letterSpacing: -1, lineHeight: 32 }}>
                  {todayLog.total_cal.toLocaleString()}
                </Text>
                <Text style={{ fontFamily: FontFamily.medium, fontSize: 11, color: C.onVivid }}>kcal today</Text>
              </View>

              {/* Remaining */}
              <View style={{ flex: 1, backgroundColor: C.cardBg2, borderRadius: 22, padding: 14, justifyContent: 'flex-end', borderWidth: 1, borderColor: C.border }}>
                <Text style={{ fontFamily: FontFamily.regular, fontSize: 10, color: C.textMuted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 2 }}>
                  Left
                </Text>
                <Text style={{ fontFamily: FontFamily.black, fontSize: 24, color: C.text, letterSpacing: -0.5, lineHeight: 26 }}>
                  {remaining.toLocaleString()}
                </Text>
                <Text style={{ fontFamily: FontFamily.medium, fontSize: 11, color: C.textMuted }}>kcal remaining</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* ── Macro pills — protein/carbs/fat colors ── */}
        <Animated.View entering={FadeInDown.delay(160).duration(350)}>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            {[
              { label: 'Protein', value: todayLog.protein_g, target: targets.protein_g, color: C.protein },
              { label: 'Carbs',   value: todayLog.carbs_g,   target: targets.carbs_g,   color: C.carbs },
              { label: 'Fat',     value: todayLog.fat_g,     target: targets.fat_g,     color: C.fat },
            ].map(({ label, value, target, color }) => (
              <View key={label} style={{ flex: 1, backgroundColor: C.cardBg, borderRadius: 16, padding: 12, gap: 3, borderWidth: 1, borderColor: C.border }}>
                <Text style={{ fontFamily: FontFamily.black, fontSize: 22, color, letterSpacing: -0.5 }}>
                  {Math.round(value)}
                  <Text style={{ fontFamily: FontFamily.regular, fontSize: 10, color: C.textMuted }}>g</Text>
                </Text>
                <Text style={{ fontFamily: FontFamily.semiBold, fontSize: 10, color: C.textMuted, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  {label}
                </Text>
                <ProgressBar
                  progress={Math.min(1, value / (target || 1))}
                  color={color}
                  style={{ height: 4, borderRadius: 2, backgroundColor: C.border, marginTop: 2 }}
                />
                <Text style={{ fontFamily: FontFamily.regular, fontSize: 9, color: C.textDim }}>of {target}g</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* ── Today's workout — vivid2 (rose) header ── */}
        <Animated.View entering={FadeInDown.delay(240).duration(350)}>
          <View style={{ backgroundColor: C.cardBg, borderRadius: 22, overflow: 'hidden', borderWidth: 1, borderColor: C.border }}>
            <View style={{ backgroundColor: C.vivid2, paddingHorizontal: 16, paddingVertical: 11, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <MaterialCommunityIcons name="dumbbell" size={15} color={C.onVivid} />
              <Text style={{ fontFamily: FontFamily.bold, fontSize: 12, color: C.onVivid, textTransform: 'uppercase', letterSpacing: 1, flex: 1 }}>
                Today's Workout
              </Text>
            </View>
            <View style={{ padding: 14 }}>
              <TodayWorkoutCard workout={todayWorkout} onStart={() => router.push('/workout-session')} />
            </View>
          </View>
        </Animated.View>

        {/* ── Hydration — vivid6 (sky) header ── */}
        <Animated.View entering={FadeInDown.delay(320).duration(350)}>
          <WaterCard />
        </Animated.View>

      </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
}

function WaterCard() {
  const C = useColors();
  const { getTodayLog, addWater } = useNutritionStore();
  const log = getTodayLog();
  const target = 2500;
  const current = log.water_ml ?? 0;
  const pct = Math.min(1, current / target);
  const liters = (current / 1000).toFixed(1);

  return (
    <View style={{ backgroundColor: C.cardBg, borderRadius: 22, overflow: 'hidden', borderWidth: 1, borderColor: C.border }}>
      {/* Sky-blue vivid6 header */}
      <View style={{ backgroundColor: C.vivid6, paddingHorizontal: 16, paddingVertical: 11, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Ionicons name="water" size={15} color={C.onVivid} />
        <Text style={{ fontFamily: FontFamily.bold, fontSize: 12, color: C.onVivid, textTransform: 'uppercase', letterSpacing: 1, flex: 1 }}>
          Hydration
        </Text>
      </View>
      <View style={{ padding: 16, gap: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ fontFamily: FontFamily.black, fontSize: 42, color: C.vivid6, letterSpacing: -2, lineHeight: 44 }}>
              {liters}
              <Text style={{ fontFamily: FontFamily.medium, fontSize: 16, color: C.textMuted, letterSpacing: 0 }}> L</Text>
            </Text>
            <Text style={{ fontFamily: FontFamily.regular, fontSize: 12, color: C.textMuted }}>
              of {(target / 1000).toFixed(1)}L daily goal · {Math.round(pct * 100)}%
            </Text>
          </View>
          <View style={{ gap: 8 }}>
            {[250, 500].map((ml) => (
              <TouchableOpacity
                key={ml}
                onPress={() => addWater(ml)}
                activeOpacity={0.75}
                style={{ backgroundColor: C.vivid6, borderRadius: 12, paddingVertical: 8, paddingHorizontal: 14, alignItems: 'center' }}
              >
                <Text style={{ fontFamily: FontFamily.bold, fontSize: 13, color: C.onVivid }}>
                  +{ml >= 1000 ? `${ml / 1000}L` : `${ml}ml`}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <ProgressBar
          progress={pct}
          color={C.vivid6}
          style={{ height: 8, borderRadius: 4, backgroundColor: C.border }}
        />
      </View>
    </View>
  );
}
