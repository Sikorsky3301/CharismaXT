import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Alert, Image } from 'react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Colors } from '../constants/colors';
import { FontFamily, FontSize } from '../constants/typography';
import { Spacing, Radius } from '../constants/layout';
import { ScoreReveal } from '../components/scan/ScoreReveal';
import { SubScoreBar } from '../components/scan/SubScoreBar';
import { RadarChart } from '../components/ui/RadarChart';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { computeCharismaScore } from '../lib/charismaScore';
import { generateScanTips } from '../lib/groq';
import { useScanStore } from '../store/scanStore';
import { useProfileStore } from '../store/profileStore';
import { useWorkoutStore } from '../store/workoutStore';
import { ScanResult } from '../types';

type Stage = 'pick' | 'scanning' | 'result';

export default function ScanScreen() {
  const { addScan, scans } = useScanStore();
  const profile = useProfileStore((s) => s.profile);
  const { logs } = useWorkoutStore();
  const [stage, setStage] = useState<Stage>('pick');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [tips, setTips] = useState<string[]>([]);

  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) { Alert.alert('Permission required', 'Please allow photo access.'); return; }
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, allowsEditing: true, aspect: [1, 1], quality: 0.8 });
    if (!res.canceled && res.assets[0]) {
      setImageUri(res.assets[0].uri);
      runScan(res.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) { Alert.alert('Permission required', 'Please allow camera access.'); return; }
    const res = await ImagePicker.launchCameraAsync({ allowsEditing: true, aspect: [1, 1], quality: 0.8 });
    if (!res.canceled && res.assets[0]) {
      setImageUri(res.assets[0].uri);
      runScan(res.assets[0].uri);
    }
  };

  const runScan = async (uri: string) => {
    setStage('scanning');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await new Promise((r) => setTimeout(r, 2500));

    const recentWorkoutDays = logs.filter((l) => {
      const d = new Date(l.completed_at);
      const diff = (Date.now() - d.getTime()) / (1000 * 60 * 60 * 24);
      return diff <= 7;
    }).length;

    const scores = computeCharismaScore(uri, profile ?? {}, scans.length, recentWorkoutDays);
    let scanTips: string[] = [];

    try {
      scanTips = await generateScanTips(scores);
    } catch {
      scanTips = [
        'Lowering body fat through consistent training sharpens jaw definition naturally.',
        'Good posture and a genuine smile dramatically increase perceived charisma.',
        'Quality sleep and hydration improve skin texture and overall appearance.',
      ];
    }

    const scanResult: ScanResult = {
      id: Date.now().toString(),
      user_id: profile?.user_id ?? '',
      photo_url: uri,
      total_score: scores.total,
      jawline: scores.jawline,
      leanness: scores.leanness,
      symmetry: scores.symmetry,
      vibe: scores.vibe,
      tips: scanTips,
      created_at: new Date().toISOString(),
    };

    addScan(scanResult);
    setResult(scanResult);
    setTips(scanTips);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setStage('result');
  };

  if (stage === 'scanning') {
    return (
      <SafeAreaView style={styles.safe}>
        <Animated.View entering={FadeIn.duration(400)} style={styles.scanningScreen}>
          {imageUri && <Image source={{ uri: imageUri }} style={styles.scanPreview} />}
          <View style={styles.scanOverlay}>
            <Text style={styles.scanningEmoji}>🔍</Text>
            <Text style={styles.scanningTitle}>Analyzing...</Text>
            <Text style={styles.scanningSubtext}>Our AI is computing your CharismaXT score</Text>
          </View>
        </Animated.View>
      </SafeAreaView>
    );
  }

  if (stage === 'result' && result) {
    return (
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.resultScroll} showsVerticalScrollIndicator={false}>
          <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
            <Text style={styles.closeBtnText}>✕ Close</Text>
          </TouchableOpacity>

          {imageUri && (
            <Animated.Image entering={FadeIn.duration(300)} source={{ uri: imageUri }} style={styles.resultPhoto} />
          )}

          <ScoreReveal score={result.total_score} />

          <Animated.View entering={FadeInDown.delay(600).duration(500)} style={styles.subScores}>
            <Text style={styles.subTitle}>Score Breakdown</Text>
            <SubScoreBar label="Jawline" value={result.jawline} color={Colors.jawline} delay={0} />
            <SubScoreBar label="Leanness" value={result.leanness} color={Colors.leanness} delay={150} />
            <SubScoreBar label="Symmetry" value={result.symmetry} color={Colors.symmetry} delay={300} />
            <SubScoreBar label="Vibe" value={result.vibe} color={Colors.vibe} delay={450} />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(900).duration(500)}>
            <RadarChart
              scores={[
                { label: 'Jawline', value: result.jawline, max: 250, color: Colors.jawline },
                { label: 'Leanness', value: result.leanness, max: 250, color: Colors.leanness },
                { label: 'Symmetry', value: result.symmetry, max: 250, color: Colors.symmetry },
                { label: 'Vibe', value: result.vibe, max: 250, color: Colors.vibe },
              ]}
              size={220}
            />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(1100).duration(500)} style={styles.tipsSection}>
            <Text style={styles.subTitle}>💡 Your Personalized Tips</Text>
            {tips.map((tip, i) => (
              <Card key={i} style={styles.tipCard}>
                <Text style={styles.tipNum}>{i + 1}</Text>
                <Text style={styles.tipText}>{tip}</Text>
              </Card>
            ))}
          </Animated.View>

          {scans.length > 1 && (
            <Card style={styles.historyCard}>
              <Text style={styles.subTitle}>📈 Scan History</Text>
              {scans.slice(0, 5).map((s, i) => (
                <View key={i} style={styles.historyRow}>
                  <Text style={styles.historyDate}>{new Date(s.created_at).toLocaleDateString()}</Text>
                  <Text style={[styles.historyScore, { color: Colors.accent }]}>{s.total_score}</Text>
                </View>
              ))}
            </Card>
          )}

          <Button label="📷 Scan Again" onPress={() => setStage('pick')} style={styles.scanAgainBtn} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.pickScreen}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
          <Text style={styles.closeBtnText}>✕ Close</Text>
        </TouchableOpacity>

        <Animated.View entering={FadeIn.duration(400)} style={styles.pickContent}>
          <Text style={styles.pickEmoji}>📷</Text>
          <Text style={styles.pickTitle}>CharismaXT Face Scan</Text>
          <Text style={styles.pickSub}>
            Take or upload a front-facing photo to get your personalized CharismaXT score — tracking how your training and lifestyle improve your presence.
          </Text>

          <View style={styles.pickBtns}>
            <Button label="📷 Take Photo" onPress={takePhoto} style={styles.pickBtn} />
            <Button label="🖼 Upload Photo" onPress={pickImage} variant="ghost" style={styles.pickBtn} />
          </View>

          <View style={styles.disclaimer}>
            <Text style={styles.disclaimerText}>
              ✨ This score is for fun and motivation only. Not a scientific or medical assessment. Your value is immeasurable.
            </Text>
          </View>

          {scans.length > 0 && (
            <View style={styles.prevScoreRow}>
              <Text style={styles.prevLabel}>Last Score:</Text>
              <Text style={styles.prevScore}>{scans[0].total_score}</Text>
            </View>
          )}
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  pickScreen: { flex: 1, padding: Spacing.base },
  closeBtn: { alignSelf: 'flex-end', padding: Spacing.sm },
  closeBtnText: { fontFamily: FontFamily.medium, fontSize: FontSize.base, color: Colors.textMuted },
  pickContent: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spacing.xl, paddingHorizontal: Spacing.base },
  pickEmoji: { fontSize: 80 },
  pickTitle: { fontFamily: FontFamily.black, fontSize: FontSize['3xl'], color: Colors.text, textAlign: 'center' },
  pickSub: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: Colors.textMuted, textAlign: 'center', lineHeight: 24 },
  pickBtns: { width: '100%', gap: Spacing.sm },
  pickBtn: { width: '100%' },
  disclaimer: { backgroundColor: Colors.accentFaint, borderRadius: Radius.md, padding: Spacing.md },
  disclaimerText: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.accent, textAlign: 'center', lineHeight: 20 },
  prevScoreRow: { flexDirection: 'row', gap: Spacing.sm, alignItems: 'center' },
  prevLabel: { fontFamily: FontFamily.medium, fontSize: FontSize.base, color: Colors.textMuted },
  prevScore: { fontFamily: FontFamily.black, fontSize: FontSize['2xl'], color: Colors.accent },
  scanningScreen: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  scanPreview: { ...StyleSheet.absoluteFill, opacity: 0.3 },
  scanOverlay: { alignItems: 'center', gap: Spacing.md },
  scanningEmoji: { fontSize: 80 },
  scanningTitle: { fontFamily: FontFamily.black, fontSize: FontSize['3xl'], color: Colors.text },
  scanningSubtext: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: Colors.textMuted, textAlign: 'center' },
  resultScroll: { padding: Spacing.base, gap: Spacing.xl, paddingBottom: Spacing['4xl'], alignItems: 'center' },
  resultPhoto: { width: 160, height: 160, borderRadius: Radius.full, borderWidth: 3, borderColor: Colors.accent },
  subScores: { width: '100%', gap: Spacing.md },
  subTitle: { fontFamily: FontFamily.semiBold, fontSize: FontSize.lg, color: Colors.text, marginBottom: Spacing.xs },
  tipsSection: { width: '100%', gap: Spacing.md },
  tipCard: { flexDirection: 'row', gap: Spacing.md, alignItems: 'flex-start' },
  tipNum: { fontFamily: FontFamily.black, fontSize: FontSize['2xl'], color: Colors.accent, lineHeight: 28 },
  tipText: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: Colors.text, flex: 1, lineHeight: 22 },
  historyCard: { width: '100%', gap: Spacing.sm },
  historyRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: Spacing.xs, borderBottomWidth: 1, borderBottomColor: Colors.border },
  historyDate: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: Colors.textMuted },
  historyScore: { fontFamily: FontFamily.bold, fontSize: FontSize.base },
  scanAgainBtn: { width: '100%' },
});
