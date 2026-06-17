import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Colors } from '../constants/colors';
import { FontFamily, FontSize } from '../constants/typography';
import { Spacing, Radius } from '../constants/layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { MacroBar } from '../components/nutrition/MacroBar';
import { useNutritionStore } from '../store/nutritionStore';
import { estimateMealCalories } from '../lib/groq';
import { MEAL_PRESETS } from '../constants/mockData';
import { MacroTargets } from '../types';

type Tab = 'ai' | 'manual' | 'quick';

export default function LogMeal() {
  const { addMeal, targets } = useNutritionStore();
  const [tab, setTab] = useState<Tab>('quick');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiResult, setAIResult] = useState<MacroTargets | null>(null);
  const [mealName, setMealName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fat, setFat] = useState('');

  const runAI = async () => {
    if (!description.trim()) return;
    setLoading(true);
    setAIResult(null);
    try {
      const result = await estimateMealCalories(description);
      setAIResult(result);
      setMealName(description);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {
      Alert.alert('AI Error', 'Could not estimate. Please try again or log manually.');
    } finally {
      setLoading(false);
    }
  };

  const logAIMeal = () => {
    if (!aiResult) return;
    addMeal({ name: mealName || description, calories: aiResult.calories, protein_g: aiResult.protein_g, carbs_g: aiResult.carbs_g, fat_g: aiResult.fat_g });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.back();
  };

  const logManual = () => {
    const cal = parseFloat(calories);
    if (!mealName || isNaN(cal)) { Alert.alert('Missing fields', 'Please enter a name and calories.'); return; }
    addMeal({ name: mealName, calories: cal, protein_g: parseFloat(protein) || 0, carbs_g: parseFloat(carbs) || 0, fat_g: parseFloat(fat) || 0 });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.back();
  };

  const logPreset = (preset: typeof MEAL_PRESETS[0]) => {
    addMeal({ name: preset.name, calories: preset.calories, protein_g: preset.protein_g, carbs_g: preset.carbs_g, fat_g: preset.fat_g });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.back();
  };

  const TABS: { key: Tab; label: string; icon: string }[] = [
    { key: 'quick', label: 'Quick Add', icon: '⚡' },
    { key: 'ai', label: 'AI Estimate', icon: '🤖' },
    { key: 'manual', label: 'Manual', icon: '✏️' },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Log Meal</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.close}>✕</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        {TABS.map((t) => (
          <TouchableOpacity key={t.key} style={[styles.tab, tab === t.key && styles.tabActive]} onPress={() => setTab(t.key)}>
            <Text style={styles.tabIcon}>{t.icon}</Text>
            <Text style={[styles.tabLabel, tab === t.key && styles.tabLabelActive]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {tab === 'quick' && (
          <View style={styles.presetGrid}>
            {MEAL_PRESETS.map((preset) => (
              <TouchableOpacity key={preset.name} style={styles.presetCard} onPress={() => logPreset(preset)}>
                <Text style={styles.presetName}>{preset.name}</Text>
                <Text style={styles.presetCal}>{preset.calories} kcal</Text>
                <Text style={styles.presetMacro}>P:{preset.protein_g} C:{preset.carbs_g} F:{preset.fat_g}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {tab === 'ai' && (
          <View style={styles.aiSection}>
            <Text style={styles.aiInstructions}>Describe your meal in plain English and our AI will estimate the calories and macros.</Text>
            <TextInput
              style={styles.descInput}
              value={description}
              onChangeText={setDescription}
              placeholder="e.g. Grilled chicken breast with brown rice and broccoli..."
              placeholderTextColor={Colors.textDim}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
            <Button label="🤖 Estimate with AI" onPress={runAI} loading={loading} />

            {loading && (
              <View style={styles.loadingRow}>
                <ActivityIndicator color={Colors.accent} />
                <Text style={styles.loadingText}>AI is analyzing your meal...</Text>
              </View>
            )}

            {aiResult && (
              <Card style={styles.aiResult}>
                <Text style={styles.aiResultTitle}>AI Estimate</Text>
                <Text style={styles.aiResultCal}>{aiResult.calories} <Text style={styles.aiResultKcal}>kcal</Text></Text>
                <View style={styles.macroBars}>
                  <MacroBar label="Protein" value={aiResult.protein_g} target={targets.protein_g} color={Colors.protein} />
                  <MacroBar label="Carbs" value={aiResult.carbs_g} target={targets.carbs_g} color={Colors.carbs} />
                  <MacroBar label="Fat" value={aiResult.fat_g} target={targets.fat_g} color={Colors.fat} />
                </View>
                <Button label="Log This Meal" onPress={logAIMeal} />
              </Card>
            )}
          </View>
        )}

        {tab === 'manual' && (
          <View style={styles.manualForm}>
            <InputField label="Meal Name" value={mealName} onChange={setMealName} placeholder="e.g. Chicken Salad" />
            <InputField label="Calories (kcal)" value={calories} onChange={setCalories} placeholder="350" keyboardType="numeric" />
            <InputField label="Protein (g)" value={protein} onChange={setProtein} placeholder="25" keyboardType="numeric" />
            <InputField label="Carbs (g)" value={carbs} onChange={setCarbs} placeholder="30" keyboardType="numeric" />
            <InputField label="Fat (g)" value={fat} onChange={setFat} placeholder="10" keyboardType="numeric" />
            <Button label="Log Meal" onPress={logManual} />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function InputField({ label, value, onChange, placeholder, keyboardType }: any) {
  return (
    <View style={styles.inputField}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={Colors.textDim}
        keyboardType={keyboardType ?? 'default'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.base, borderBottomWidth: 1, borderBottomColor: Colors.border },
  title: { fontFamily: FontFamily.bold, fontSize: FontSize.xl, color: Colors.text },
  close: { fontFamily: FontFamily.medium, fontSize: FontSize.xl, color: Colors.textMuted },
  tabs: { flexDirection: 'row', padding: Spacing.sm, gap: Spacing.xs },
  tab: { flex: 1, alignItems: 'center', paddingVertical: Spacing.sm, borderRadius: Radius.md, gap: 4, backgroundColor: Colors.cardBg },
  tabActive: { backgroundColor: Colors.accentFaint, borderWidth: 1, borderColor: Colors.accent },
  tabIcon: { fontSize: 18 },
  tabLabel: { fontFamily: FontFamily.medium, fontSize: FontSize.xs, color: Colors.textMuted },
  tabLabelActive: { color: Colors.accent },
  content: { padding: Spacing.base, gap: Spacing.md, paddingBottom: Spacing['3xl'] },
  presetGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  presetCard: { width: '47%', backgroundColor: Colors.cardBg, borderRadius: Radius.md, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border, gap: 4 },
  presetName: { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.text },
  presetCal: { fontFamily: FontFamily.bold, fontSize: FontSize.base, color: Colors.accent },
  presetMacro: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textMuted },
  aiSection: { gap: Spacing.md },
  aiInstructions: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: Colors.textMuted, lineHeight: 22 },
  descInput: { backgroundColor: Colors.cardBg, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: Spacing.md, fontFamily: FontFamily.regular, fontSize: FontSize.base, color: Colors.text, minHeight: 100 },
  loadingRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  loadingText: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMuted },
  aiResult: { gap: Spacing.md },
  aiResultTitle: { fontFamily: FontFamily.semiBold, fontSize: FontSize.base, color: Colors.text },
  aiResultCal: { fontFamily: FontFamily.black, fontSize: FontSize['3xl'], color: Colors.accent },
  aiResultKcal: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: Colors.textMuted },
  macroBars: { gap: Spacing.sm },
  manualForm: { gap: Spacing.md },
  inputField: { gap: Spacing.xs },
  inputLabel: { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: Colors.textMuted },
  input: { backgroundColor: Colors.cardBg, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: Spacing.md, fontFamily: FontFamily.regular, fontSize: FontSize.base, color: Colors.text },
});
