import React, { useState, useMemo } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView, Alert,
} from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { router } from 'expo-router';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { Button } from '../../components/ui/Button';
import { supabase } from '../../lib/supabase';
import { useAuthStore } from '../../store/authStore';
import { useProfileStore } from '../../store/profileStore';
import { useColors } from '../../context/ThemeContext';

type Mode = 'signin' | 'signup' | 'confirm_email';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<Mode>('signin');
  const setSession = useAuthStore((s) => s.setSession);
  const C = useColors();
  const s = useMemo(() => makeStyles(C), [C]);

  const handleSignIn = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing fields', 'Please enter your email and password.');
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (error) {
        const msg = error.message.toLowerCase();
        if (msg.includes('email not confirmed') || msg.includes('not confirmed')) {
          setMode('confirm_email');
          return;
        }
        if (msg.includes('invalid login') || msg.includes('invalid credentials') || msg.includes('wrong password')) {
          Alert.alert('Incorrect credentials', 'Double-check your email and password, then try again.');
          return;
        }
        throw error;
      }

      if (data.session) setSession(data.session);
      // If a profile already exists locally, skip the root index redirect and go straight to tabs.
      // This prevents existing users from being bounced to onboarding after sign-in.
      const savedProfile = useProfileStore.getState().profile;
      router.replace(savedProfile?.onboarding_done ? '/(tabs)' : '/');
    } catch (e: any) {
      Alert.alert('Sign in failed', e.message ?? 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing fields', 'Please enter your email and password.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Password too short', 'Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
      });

      if (error) throw error;

      if (data.session) {
        setSession(data.session);
        const savedProfile = useProfileStore.getState().profile;
        router.replace(savedProfile?.onboarding_done ? '/(tabs)' : '/');
      } else {
        setMode('confirm_email');
      }
    } catch (e: any) {
      Alert.alert('Sign up failed', e.message ?? 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resendConfirmation = async () => {
    if (!email.trim()) {
      Alert.alert('Email required', 'Enter your email address first.');
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.resend({ type: 'signup', email: email.trim().toLowerCase() });
      if (error) throw error;
      Alert.alert('Email sent!', 'Check your inbox for a new confirmation link.');
    } catch (e: any) {
      Alert.alert('Error', e.message ?? 'Could not resend email.');
    } finally {
      setLoading(false);
    }
  };

  if (mode === 'confirm_email') {
    return (
      <KeyboardAvoidingView style={s.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Animated.View entering={FadeIn.duration(400)} style={s.confirmScreen}>
          <Text style={s.confirmEmoji}>📬</Text>
          <Text style={s.confirmTitle}>Check your email</Text>
          <Text style={s.confirmSub}>
            We sent a confirmation link to{'\n'}
            <Text style={s.confirmEmail}>{email || 'your email address'}</Text>
          </Text>
          <Text style={s.confirmInstructions}>
            Open the link to activate your account, then come back and sign in.
          </Text>
          <Button label="I've confirmed — Sign In" onPress={() => setMode('signin')} style={s.confirmBtn} />
          <Button label="Resend confirmation email" onPress={resendConfirmation} loading={loading} variant="ghost" style={s.confirmBtn} />
          <TouchableOpacity onPress={() => setMode('signup')} style={s.switchRow}>
            <Text style={s.switchText}>Wrong email? <Text style={s.switchLink}>Change it</Text></Text>
          </TouchableOpacity>
          <View style={s.tipBox}>
            <Text style={s.tipText}>
              💡 <Text style={s.tipBold}>Skip email confirmation</Text> — go to your Supabase Dashboard → Authentication → Providers → Email → disable "Confirm email".
            </Text>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    );
  }

  return (
    <KeyboardAvoidingView style={s.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled">
        <Animated.View entering={FadeIn.duration(400)} style={s.hero}>
          <Text style={s.logo}>⚡</Text>
          <Text style={s.appName}>CharismaXT</Text>
          <Text style={s.tagline}>Build your charisma.</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(400)} style={s.form}>
          <Text style={s.formTitle}>
            {mode === 'signin' ? 'Welcome back' : 'Create your account'}
          </Text>

          <View style={s.inputWrapper}>
            <Text style={s.inputLabel}>Email</Text>
            <TextInput
              style={s.input}
              value={email}
              onChangeText={setEmail}
              placeholder="you@email.com"
              placeholderTextColor={C.textDim}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="emailAddress"
            />
          </View>

          <View style={s.inputWrapper}>
            <Text style={s.inputLabel}>Password</Text>
            <TextInput
              style={s.input}
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              placeholderTextColor={C.textDim}
              secureTextEntry
              textContentType={mode === 'signup' ? 'newPassword' : 'password'}
            />
            {mode === 'signup' && <Text style={s.hint}>At least 6 characters</Text>}
          </View>

          <Button
            label={mode === 'signin' ? 'Sign In' : 'Create Account'}
            onPress={mode === 'signin' ? handleSignIn : handleSignUp}
            loading={loading}
            style={s.authBtn}
          />

          <TouchableOpacity onPress={() => setMode(mode === 'signin' ? 'signup' : 'signin')} style={s.switchRow}>
            <Text style={s.switchText}>
              {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
              <Text style={s.switchLink}>{mode === 'signin' ? 'Sign Up' : 'Sign In'}</Text>
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function makeStyles(C: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    flex: { flex: 1, backgroundColor: C.background },
    scroll: { flexGrow: 1, paddingHorizontal: Spacing.base },

    hero: { alignItems: 'center', paddingTop: 80, paddingBottom: Spacing['3xl'] },
    logo: { fontSize: 56, marginBottom: Spacing.md },
    appName: { fontFamily: FontFamily.black, fontSize: FontSize['4xl'], color: C.text, letterSpacing: -1 },
    tagline: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: C.textMuted, marginTop: Spacing.xs },

    form: { gap: Spacing.base },
    formTitle: { fontFamily: FontFamily.bold, fontSize: FontSize['2xl'], color: C.text, marginBottom: Spacing.xs },
    inputWrapper: { gap: Spacing.xs },
    inputLabel: { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: C.textMuted },
    input: {
      backgroundColor: C.cardBg,
      borderRadius: Radius.md,
      borderWidth: 1,
      borderColor: C.border,
      padding: Spacing.md,
      fontFamily: FontFamily.regular,
      fontSize: FontSize.base,
      color: C.text,
    },
    hint: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textDim },
    authBtn: { marginTop: Spacing.xs },
    switchRow: { alignItems: 'center', paddingVertical: Spacing.sm },
    switchText: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: C.textMuted },
    switchLink: { color: C.accent, fontFamily: FontFamily.semiBold },

    confirmScreen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing['2xl'], gap: Spacing.lg },
    confirmEmoji: { fontSize: 72 },
    confirmTitle: { fontFamily: FontFamily.black, fontSize: FontSize['3xl'], color: C.text, textAlign: 'center' },
    confirmSub: { fontFamily: FontFamily.regular, fontSize: FontSize.lg, color: C.textMuted, textAlign: 'center', lineHeight: 26 },
    confirmEmail: { fontFamily: FontFamily.semiBold, color: C.accent },
    confirmInstructions: { fontFamily: FontFamily.regular, fontSize: FontSize.base, color: C.textMuted, textAlign: 'center', lineHeight: 24 },
    confirmBtn: { width: '100%' },
    tipBox: { backgroundColor: C.accentFaint, borderRadius: Radius.md, padding: Spacing.md, borderWidth: 1, borderColor: C.accent + '40' },
    tipText: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: C.textMuted, lineHeight: 18, textAlign: 'center' },
    tipBold: { fontFamily: FontFamily.semiBold, color: C.accent },
  });
}
