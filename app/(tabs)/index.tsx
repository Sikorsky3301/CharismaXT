import React, { useMemo } from 'react';
import {
  ScrollView, View, Text, StyleSheet, SafeAreaView,
  RefreshControl, TouchableOpacity, Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { GreetingHeader } from '../../components/dashboard/GreetingHeader';
import { CalorieRingCard } from '../../components/dashboard/CalorieRingCard';
import { TodayWorkoutCard } from '../../components/dashboard/TodayWorkoutCard';
import { useProfileStore } from '../../store/profileStore';
import { useAuthStore } from '../../store/authStore';
import { useWorkoutStore } from '../../store/workoutStore';
import { useNutritionStore } from '../../store/nutritionStore';
import { MOTIVATIONAL_NUDGES } from '../../constants/mockData';
import { useColors } from '../../context/ThemeContext';

const { width } = Dimensions.get('window');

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

  const displayName =
    profile?.name?.trim() ||
    onboardingName?.trim() ||
    user?.email?.split('@')[0] ||
    'You';

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.background }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: Spacing.base, gap: Spacing.lg, paddingBottom: Spacing['3xl'] }}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={C.accent} />}
      >
        <GreetingHeader name={displayName} streak={streak} />

        {/* Nudge banner */}
        <View style={{
          flexDirection: 'row', alignItems: 'center', gap: 6,
          backgroundColor: C.accentFaint, borderRadius: Radius.md,
          paddingVertical: 10, paddingHorizontal: Spacing.md,
          borderWidth: 1, borderColor: C.accent + '28',
        }}>
          <MaterialCommunityIcons name="lightning-bolt" size={13} color={C.accent} />
          <Text style={{ fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: C.accent, flex: 1, fontStyle: 'italic' }}>
            {nudge}
          </Text>
        </View>

        <CalorieRingCard targets={targets} log={todayLog} />

        {/* Macro pills */}
        <View style={{ flexDirection: 'row', gap: Spacing.sm }}>
          <MacroPill label="Protein" value={Math.round(todayLog.protein_g)} target={targets.protein_g} color="#60A5FA" bgColor="rgba(96,165,250,0.10)" />
          <MacroPill label="Carbs"   value={Math.round(todayLog.carbs_g)}   target={targets.carbs_g}   color="#F472B6" bgColor="rgba(244,114,182,0.10)" />
          <MacroPill label="Fat"     value={Math.round(todayLog.fat_g)}     target={targets.fat_g}     color="#FBBF24" bgColor="rgba(251,191,36,0.10)" />
        </View>

        {/* Today's workout */}
        <View style={{ gap: Spacing.sm }}>
          <SectionLabel icon="dumbbell" lib="mci" title="Today's Workout" />
          <TodayWorkoutCard workout={todayWorkout} onStart={() => router.push('/workout-session')} />
        </View>

        {/* Water */}
        <View style={{ gap: Spacing.sm }}>
          <SectionLabel icon="water-outline" title="Hydration" />
          <WaterCard />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function MacroPill({ label, value, target, color, bgColor }: {
  label: string; value: number; target: number; color: string; bgColor: string;
}) {
  const pct = Math.min(1, target > 0 ? value / target : 0);
  return (
    <View style={{ flex: 1, borderRadius: 16, padding: Spacing.md, gap: 4, overflow: 'hidden', backgroundColor: bgColor }}>
      <Text style={{ fontFamily: FontFamily.bold, fontSize: FontSize.xl, lineHeight: 24, color }}>
        {value}<Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.xs }}> g</Text>
      </Text>
      <Text style={{ fontFamily: FontFamily.medium, fontSize: FontSize.xs, color: '#8A8A8A' }}>{label}</Text>
      <View style={{ height: 3, backgroundColor: 'rgba(128,128,128,0.15)', borderRadius: 2, overflow: 'hidden', marginTop: 4 }}>
        <View style={{ height: '100%', width: `${Math.round(pct * 100)}%` as any, borderRadius: 2, backgroundColor: color }} />
      </View>
      <Text style={{ fontFamily: FontFamily.regular, fontSize: 10, color: '#5A5A5A' }}>of {target}g</Text>
    </View>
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
  const segments = 8;
  const filledSegs = Math.round(pct * segments);

  return (
    <View style={{
      backgroundColor: 'rgba(96,165,250,0.07)',
      borderRadius: 20, padding: Spacing.md, gap: Spacing.md,
      borderWidth: 1, borderColor: 'rgba(96,165,250,0.15)',
    }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 5 }}>
            <Ionicons name="water" size={20} color="#60A5FA" />
            <Text style={{ fontFamily: FontFamily.black, fontSize: 34, color: '#93C5FD', lineHeight: 38 }}>
              {liters}<Text style={{ fontFamily: FontFamily.medium, fontSize: FontSize.base }}> L</Text>
            </Text>
          </View>
          <Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: 'rgba(147,197,253,0.7)', marginTop: 2 }}>
            of {(target / 1000).toFixed(1)}L daily goal
          </Text>
        </View>
        <View style={{ gap: Spacing.xs }}>
          {[250, 500].map((ml) => (
            <TouchableOpacity key={ml} onPress={() => addWater(ml)} activeOpacity={0.75} style={{
              backgroundColor: 'rgba(96,165,250,0.18)', borderRadius: 10,
              paddingVertical: 7, paddingHorizontal: 14, alignItems: 'center',
              borderWidth: 1, borderColor: 'rgba(96,165,250,0.3)',
            }}>
              <Text style={{ fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: '#93C5FD' }}>
                +{ml >= 1000 ? `${ml / 1000}L` : `${ml}ml`}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <View style={{ flexDirection: 'row', gap: 5 }}>
        {Array.from({ length: segments }, (_, i) => (
          <View key={i} style={{
            height: 6, borderRadius: 3,
            width: (width - Spacing.base * 2 - Spacing.md * 2 - (segments - 1) * 5) / segments,
            backgroundColor: i < filledSegs ? '#60A5FA' : 'rgba(96,165,250,0.15)',
          }} />
        ))}
      </View>
      <Text style={{ fontFamily: FontFamily.medium, fontSize: FontSize.xs, color: 'rgba(147,197,253,0.6)', textAlign: 'right' }}>
        {Math.round(pct * 100)}% of daily goal
      </Text>
    </View>
  );
}

function SectionLabel({ icon, lib = 'ion', title }: { icon: string; lib?: 'ion' | 'mci'; title: string }) {
  const C = useColors();
  const IconComp = lib === 'mci' ? MaterialCommunityIcons : Ionicons;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <IconComp name={icon as any} size={15} color={C.textMuted} />
      <Text style={{ fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: C.text }}>{title}</Text>
    </View>
  );
}
