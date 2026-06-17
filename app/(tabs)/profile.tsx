import React, { useState, useMemo } from 'react';
import {
  ScrollView, View, Text, StyleSheet, SafeAreaView,
  TouchableOpacity, TextInput, Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { Badge } from '../../components/ui/Badge';
import { useAuthStore } from '../../store/authStore';
import { useProfileStore } from '../../store/profileStore';
import { useScanStore } from '../../store/scanStore';
import { useWorkoutStore } from '../../store/workoutStore';
import { useSettingsStore, ThemeChoice } from '../../store/settingsStore';
import { useColors } from '../../context/ThemeContext';

const THEME_OPTIONS: { value: ThemeChoice; label: string; icon: string }[] = [
  { value: 'dark',   label: 'Dark',   icon: 'moon' },
  { value: 'light',  label: 'Light',  icon: 'sunny' },
  { value: 'system', label: 'System', icon: 'phone-portrait-outline' },
];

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
  const [showAppearance, setShowAppearance] = useState(false);
  const streak = getStreak();

  // Build styles dynamically from current theme colors
  const s = useMemo(() => makeStyles(C), [C]);

  const saveName = () => {
    if (profile && name.trim()) setProfile({ ...profile, name: name.trim() });
    setEditMode(false);
  };

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out', style: 'destructive',
        onPress: async () => { await signOut(); router.replace('/(auth)/sign-in'); },
      },
    ]);
  };

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <Text style={s.title}>Profile</Text>

        {/* ── Profile card ─── */}
        <View style={s.card}>
          <View style={s.avatarRow}>
            <View style={s.avatar}>
              <Text style={s.avatarText}>{(profile?.name || 'U')[0].toUpperCase()}</Text>
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              {editMode ? (
                <TextInput
                  style={s.nameInput}
                  value={name}
                  onChangeText={setName}
                  autoFocus
                  onBlur={saveName}
                  returnKeyType="done"
                  onSubmitEditing={saveName}
                  placeholder="Your name"
                  placeholderTextColor={C.textDim}
                />
              ) : (
                <TouchableOpacity style={s.nameRow} onPress={() => setEditMode(true)}>
                  <Text style={s.profileName}>{profile?.name || 'Athlete'}</Text>
                  <Ionicons name="pencil-outline" size={14} color={C.textMuted} />
                </TouchableOpacity>
              )}
              <Text style={s.profileSub}>
                {profile?.experience?.replace('_', ' ')} · {profile?.activity_level?.replace(/_/g, ' ')}
              </Text>
            </View>
          </View>

          <View style={s.statsRow}>
            {[
              { val: streak, lbl: 'Streak' },
              { val: scans.length, lbl: 'Scans' },
              { val: scans[0]?.total_score ?? 0, lbl: 'Charisma', accent: true },
            ].map((item, i) => (
              <React.Fragment key={item.lbl}>
                {i > 0 && <View style={s.statDivider} />}
                <View style={s.statItem}>
                  <Text style={[s.statVal, item.accent && { color: C.accent }]}>{item.val}</Text>
                  <Text style={s.statLbl}>{item.lbl}</Text>
                </View>
              </React.Fragment>
            ))}
          </View>

          {(profile?.goals ?? []).length > 0 && (
            <View style={s.goalsRow}>
              {profile!.goals.map((g) => (
                <Badge key={g} label={GOAL_LABELS[g] ?? g} color={C.accent} bgColor={C.accentFaint} />
              ))}
            </View>
          )}
        </View>

        {/* ── Body stats ─── */}
        <View style={s.card}>
          <Text style={s.sectionTitle}>Body Stats</Text>
          {[
            ['Age', `${profile?.age ?? '--'} yrs`],
            ['Height', `${profile?.height_cm ?? '--'} cm`],
            ['Weight', `${profile?.weight_kg ?? '--'} kg`],
            ['Target Weight', `${profile?.target_weight_kg ?? '--'} kg`],
          ].map(([label, value]) => (
            <View key={label} style={s.statRow}>
              <Text style={s.statRowLabel}>{label}</Text>
              <Text style={s.statRowValue}>{value}</Text>
            </View>
          ))}
        </View>

        {/* ── Settings menu ─── */}
        <View style={[s.card, { padding: 0, overflow: 'hidden' }]}>
          {/* Appearance row */}
          <TouchableOpacity style={s.menuRow} onPress={() => setShowAppearance(!showAppearance)} activeOpacity={0.7}>
            <View style={s.menuIconWrap}>
              <Ionicons name="color-palette-outline" size={18} color={C.textMuted} />
            </View>
            <Text style={s.menuLabel}>Appearance</Text>
            <Ionicons name={showAppearance ? 'chevron-up' : 'chevron-down'} size={16} color={C.textDim} />
          </TouchableOpacity>

          {showAppearance && (
            <View style={s.themePanel}>
              <Text style={s.themeHint}>Choose your preferred theme</Text>
              <View style={s.themeOptions}>
                {THEME_OPTIONS.map((t) => {
                  const active = theme === t.value;
                  return (
                    <TouchableOpacity
                      key={t.value}
                      style={[s.themeCard, active && { borderColor: C.accent, backgroundColor: C.accentFaint }]}
                      onPress={() => setTheme(t.value)}
                      activeOpacity={0.75}
                    >
                      <Ionicons name={t.icon as any} size={22} color={active ? C.accent : C.textMuted} />
                      <Text style={[s.themeLabel, active && { color: C.accent }]}>{t.label}</Text>
                      {active && (
                        <View style={[s.themeCheck, { backgroundColor: C.accent }]}>
                          <Ionicons name="checkmark" size={11} color={C.background} />
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}

          <View style={s.divider} />

          {[
            { icon: 'notifications-outline', label: 'Notifications' },
            { icon: 'lock-closed-outline', label: 'Privacy & Data' },
            { icon: 'help-circle-outline', label: 'Help & FAQ' },
            { icon: 'star-outline', label: 'Rate CharismaXT' },
          ].map((item) => (
            <TouchableOpacity key={item.label} style={s.menuRow} activeOpacity={0.7}>
              <View style={s.menuIconWrap}>
                <Ionicons name={item.icon as any} size={18} color={C.textMuted} />
              </View>
              <Text style={s.menuLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={16} color={C.textDim} />
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Sign Out ─── */}
        <TouchableOpacity style={s.signOutBtn} onPress={handleSignOut} activeOpacity={0.8}>
          <Ionicons name="log-out-outline" size={18} color={C.error} />
          <Text style={s.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={s.version}>CharismaXT v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function makeStyles(C: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: C.background },
    content: { padding: Spacing.base, gap: Spacing.md, paddingBottom: Spacing['3xl'] },
    title: { fontFamily: FontFamily.bold, fontSize: FontSize['2xl'], color: C.text },

    card: {
      backgroundColor: C.cardBg,
      borderRadius: Radius.lg,
      padding: Spacing.base,
      gap: Spacing.md,
      borderWidth: 1,
      borderColor: C.border,
    },
    avatarRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
    avatar: {
      width: 64, height: 64, borderRadius: Radius.full,
      backgroundColor: C.accentFaint, borderWidth: 2, borderColor: C.accent,
      alignItems: 'center', justifyContent: 'center',
    },
    avatarText: { fontFamily: FontFamily.bold, fontSize: FontSize['2xl'], color: C.accent },
    nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    profileName: { fontFamily: FontFamily.bold, fontSize: FontSize.xl, color: C.text },
    profileSub: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: C.textMuted, textTransform: 'capitalize' },
    nameInput: {
      fontFamily: FontFamily.bold, fontSize: FontSize.xl, color: C.text,
      borderBottomWidth: 1, borderBottomColor: C.accent, paddingBottom: 2,
    },

    statsRow: { flexDirection: 'row', alignItems: 'center' },
    statItem: { flex: 1, alignItems: 'center', gap: 2 },
    statVal: { fontFamily: FontFamily.black, fontSize: FontSize['2xl'], color: C.text },
    statLbl: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textMuted },
    statDivider: { width: 1, height: 40, backgroundColor: C.border },
    goalsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },

    sectionTitle: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: C.text },
    statRow: {
      flexDirection: 'row', justifyContent: 'space-between',
      paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.border,
    },
    statRowLabel: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: C.textMuted },
    statRowValue: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: C.text },

    menuRow: {
      flexDirection: 'row', alignItems: 'center',
      paddingVertical: 14, paddingHorizontal: Spacing.md, gap: Spacing.md,
    },
    menuIconWrap: {
      width: 32, height: 32, borderRadius: 8,
      backgroundColor: C.cardBg2, alignItems: 'center', justifyContent: 'center',
    },
    menuLabel: { flex: 1, fontFamily: FontFamily.medium, fontSize: FontSize.base, color: C.text },
    divider: { height: 1, backgroundColor: C.border, marginHorizontal: Spacing.md },

    themePanel: { paddingHorizontal: Spacing.md, paddingBottom: Spacing.md, gap: Spacing.sm },
    themeHint: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: C.textMuted },
    themeOptions: { flexDirection: 'row', gap: Spacing.sm },
    themeCard: {
      flex: 1, alignItems: 'center', paddingVertical: Spacing.md, gap: 6,
      backgroundColor: C.cardBg2, borderRadius: 12,
      borderWidth: 1, borderColor: C.border,
    },
    themeLabel: { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: C.textMuted },
    themeCheck: {
      position: 'absolute', top: 6, right: 6,
      width: 16, height: 16, borderRadius: 8,
      alignItems: 'center', justifyContent: 'center',
    },

    signOutBtn: {
      flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
      gap: Spacing.sm, padding: Spacing.md, borderRadius: Radius.lg,
      borderWidth: 1, borderColor: C.error + '50', backgroundColor: C.error + '10',
    },
    signOutText: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: C.error },
    version: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textDim, textAlign: 'center' },
  });
}
