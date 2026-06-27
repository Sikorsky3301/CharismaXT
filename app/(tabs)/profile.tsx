import React, { useState, useMemo } from 'react';
import { ScrollView, View, Text, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, Alert } from 'react-native';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { Avatar, ProgressBar, List, Divider, SegmentedButtons, Chip } from 'react-native-paper';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { useAuthStore } from '../../store/authStore';
import { useProfileStore } from '../../store/profileStore';
import { useScanStore } from '../../store/scanStore';
import { useWorkoutStore } from '../../store/workoutStore';
import { useSettingsStore, ThemeChoice } from '../../store/settingsStore';
import { useColors } from '../../context/ThemeContext';
import { Button } from '../../components/ui/Button';
import { useScreenAnimation } from '../../hooks/useScreenAnimation';

const GOAL_LABELS: Record<string, string> = {
  build_muscle: 'Build Muscle',
  lose_fat: 'Lose Fat',
  get_lean: 'Get Lean',
  improve_charisma: 'Improve Charisma',
  general_fitness: 'General Fitness',
};

export default function ProfileScreen() {
  const { signOut } = useAuthStore();
  const { profile, setProfile } = useProfileStore();
  const { scans } = useScanStore();
  const { getStreak } = useWorkoutStore();
  const { theme, setTheme } = useSettingsStore();
  const C = useColors();

  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(profile?.name ?? '');
  const streak = getStreak();
  const screenStyle = useScreenAnimation();
  const s = useMemo(() => makeStyles(C), [C]);

  const saveName = () => {
    if (profile && name.trim()) setProfile({ ...profile, name: name.trim() });
    setEditMode(false);
  };

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: async () => { await signOut(); router.replace('/(auth)/sign-in'); } },
    ]);
  };

  const bodyStats = [
    { label: 'Age',    value: `${profile?.age ?? '--'} yrs`,             color: C.vivid3 },
    { label: 'Height', value: `${profile?.height_cm ?? '--'} cm`,        color: C.vivid6 },
    { label: 'Weight', value: `${profile?.weight_kg ?? '--'} kg`,        color: C.vivid2 },
    { label: 'Target', value: `${profile?.target_weight_kg ?? '--'} kg`, color: C.vivid4 },
  ];

  const statItems = [
    { val: streak,                  lbl: 'Streak', color: C.vivid3 },
    { val: scans.length,            lbl: 'Scans',  color: C.vivid6 },
    { val: scans[0]?.total_score ?? 0, lbl: 'Score', color: C.vivid5 },
  ];

  const settingsItems = [
    { icon: 'notifications-outline',  label: 'Notifications',   color: C.vivid3 },
    { icon: 'lock-closed-outline',    label: 'Privacy & Data',  color: C.vivid2 },
    { icon: 'help-circle-outline',    label: 'Help & FAQ',      color: C.vivid6 },
    { icon: 'star-outline',           label: 'Rate CharismaXT', color: C.vivid4 },
  ];

  const goalColors = [C.vivid1, C.vivid2, C.vivid4, C.vivid5, C.vivid3];

  return (
    <SafeAreaView style={s.safe}>
      <Animated.View style={[{ flex: 1 }, screenStyle]}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>

        {/* ── Hero section ── */}
        <Animated.View entering={FadeIn.duration(400)} style={s.hero}>
          {/* Violet avatar */}
          <Avatar.Text
            size={88}
            label={(profile?.name || 'U')[0].toUpperCase()}
            style={{ backgroundColor: C.vivid5 }}
            labelStyle={{ fontFamily: FontFamily.bold, color: C.onVivid, fontSize: 36 }}
          />
          <View style={{ alignItems: 'center', gap: 2, marginTop: 10 }}>
            {editMode ? (
              <TextInput
                style={[s.nameInput, { textAlign: 'center' }]}
                value={name}
                onChangeText={setName}
                autoFocus
                onBlur={saveName}
                returnKeyType="done"
                onSubmitEditing={saveName}
                placeholderTextColor={C.textDim}
              />
            ) : (
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }} onPress={() => setEditMode(true)}>
                <Text style={s.heroName}>{profile?.name || 'Athlete'}</Text>
                <Ionicons name="pencil-outline" size={14} color={C.textMuted} />
              </TouchableOpacity>
            )}
            <Text style={s.heroSub}>
              {profile?.experience?.replace('_', ' ')} · {profile?.activity_level?.replace(/_/g, ' ')}
            </Text>
          </View>

          {/* Stats row — each value in its own vivid color */}
          <View style={s.statsCard}>
            {statItems.map((item, i) => (
              <React.Fragment key={item.lbl}>
                {i > 0 && <View style={s.statDivider} />}
                <View style={s.statItem}>
                  <Text style={[s.statVal, { color: item.color }]}>{item.val}</Text>
                  <Text style={s.statLbl}>{item.lbl}</Text>
                </View>
              </React.Fragment>
            ))}
          </View>

          {/* Goal chips — each chip uses a different vivid color */}
          {(profile?.goals ?? []).length > 0 && (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
              {profile!.goals.map((g, i) => (
                <Chip
                  key={g}
                  style={{ backgroundColor: goalColors[i % goalColors.length] }}
                  textStyle={{ fontFamily: FontFamily.medium, fontSize: 12, color: C.onVivid }}
                  compact
                >
                  {GOAL_LABELS[g] ?? g}
                </Chip>
              ))}
            </View>
          )}
        </Animated.View>

        {/* ── Body stats 2×2 grid ── */}
        <Animated.View entering={FadeInDown.delay(80).duration(350)}>
          <View style={s.card}>
            <Text style={s.sectionTitle}>Body Stats</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {bodyStats.map(({ label, value, color }) => (
                <View key={label} style={s.statTile}>
                  <Text style={[s.tileValue, { color }]}>{value}</Text>
                  <Text style={s.tileLabel}>{label}</Text>
                </View>
              ))}
            </View>
          </View>
        </Animated.View>

        {/* ── Appearance ── */}
        <Animated.View entering={FadeInDown.delay(140).duration(350)}>
          <View style={s.card}>
            <Text style={s.sectionTitle}>Appearance</Text>
            <SegmentedButtons
              value={theme}
              onValueChange={(v) => setTheme(v as ThemeChoice)}
              buttons={[
                { value: 'dark', label: 'Dark', icon: 'weather-night' },
                { value: 'light', label: 'Light', icon: 'weather-sunny' },
                { value: 'system', label: 'Auto', icon: 'cellphone' },
              ]}
              style={{ borderRadius: 12 }}
              theme={{
                colors: {
                  secondaryContainer: C.vivid5,
                  onSecondaryContainer: C.onVivid,
                  outline: C.border,
                  onSurface: C.textMuted,
                  surfaceVariant: C.cardBg2,
                },
                fonts: { labelLarge: { fontFamily: FontFamily.semiBold, fontSize: 13, fontWeight: '600', letterSpacing: 0 } as any },
              }}
            />
          </View>
        </Animated.View>

        {/* ── Settings list — colorful icon wraps ── */}
        <Animated.View entering={FadeInDown.delay(200).duration(350)}>
          <View style={[s.card, { padding: 0, overflow: 'hidden' }]}>
            {settingsItems.map((item, i) => (
              <React.Fragment key={item.label}>
                {i > 0 && <Divider style={{ backgroundColor: C.border }} />}
                <List.Item
                  title={item.label}
                  titleStyle={{ fontFamily: FontFamily.medium, fontSize: FontSize.base, color: C.text }}
                  left={() => (
                    <View style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: item.color, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginLeft: 8 }}>
                      <Ionicons name={item.icon as any} size={17} color={C.onVivid} />
                    </View>
                  )}
                  right={() => <Ionicons name="chevron-forward" size={16} color={C.textDim} style={{ alignSelf: 'center', marginRight: 12 }} />}
                  style={{ paddingVertical: 4, paddingHorizontal: 12 }}
                />
              </React.Fragment>
            ))}
          </View>
        </Animated.View>

        {/* ── Sign out ── */}
        <Animated.View entering={FadeInDown.delay(260).duration(350)}>
          <Button label="Sign Out" variant="danger" onPress={handleSignOut} />
        </Animated.View>

        <Text style={s.version}>CharismaXT v1.0.0</Text>
      </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
}

function makeStyles(C: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: C.background },
    scroll: { padding: Spacing.base, gap: Spacing.md, paddingBottom: Spacing['3xl'] },

    hero: { alignItems: 'center', gap: 10, backgroundColor: C.cardBg, borderRadius: 22, padding: Spacing.xl, borderWidth: 1, borderColor: C.border },
    heroName: { fontFamily: FontFamily.black, fontSize: 26, color: C.text, letterSpacing: -0.5 },
    heroSub: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: C.textMuted, textTransform: 'capitalize', textAlign: 'center' },
    nameInput: { fontFamily: FontFamily.black, fontSize: 26, color: C.text, borderBottomWidth: 1, borderBottomColor: C.vivid5, paddingBottom: 2, width: 200 },

    statsCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.cardBg2, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 8, width: '100%', borderWidth: 1, borderColor: C.border },
    statItem: { flex: 1, alignItems: 'center', gap: 2 },
    statVal: { fontFamily: FontFamily.black, fontSize: FontSize['2xl'], color: C.text },
    statLbl: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textMuted },
    statDivider: { width: 1, height: 38, backgroundColor: C.border },

    card: { backgroundColor: C.cardBg, borderRadius: 22, padding: Spacing.base, gap: Spacing.md, borderWidth: 1, borderColor: C.border },
    sectionTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.base, color: C.text },

    statTile: { width: '47.5%', backgroundColor: C.cardBg2, borderRadius: 14, padding: 14, gap: 2, borderWidth: 1, borderColor: C.border },
    tileValue: { fontFamily: FontFamily.black, fontSize: FontSize['2xl'], color: C.text },
    tileLabel: { fontFamily: FontFamily.medium, fontSize: FontSize.xs, color: C.textMuted, textTransform: 'uppercase', letterSpacing: 0.5 },

    version: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textDim, textAlign: 'center' },
  });
}
