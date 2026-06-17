import React, { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import { View } from 'react-native';
import { useAuthStore } from '../store/authStore';
import { useProfileStore } from '../store/profileStore';

export default function Index() {
  const { session, loading: authLoading } = useAuthStore();
  const profile = useProfileStore((s) => s.profile);
  const hasHydrated = useProfileStore((s) => s._hasHydrated);
  const setProfile = useProfileStore((s) => s.setProfile);
  const [fetchingSupabase, setFetchingSupabase] = useState(false);

  // If hydrated + signed in + still no profile → try fetching from Supabase
  // (covers reinstall / cleared storage scenario)
  useEffect(() => {
    if (!hasHydrated || !session?.user?.id || profile?.onboarding_done) return;
    setFetchingSupabase(true);
    import('../lib/supabase')
      .then(({ supabase }) =>
        supabase
          .from('profiles')
          .select('*')
          .eq('user_id', session.user!.id)
          .single()
      )
      .then(({ data }) => {
        if (data?.onboarding_done) {
          setProfile({ ...data, created_at: data.created_at ?? new Date().toISOString() });
        }
      })
      .catch(() => {})
      .finally(() => setFetchingSupabase(false));
  }, [hasHydrated, session?.user?.id]);

  // Show blank screen until auth resolves AND AsyncStorage finishes hydrating
  if (authLoading || !hasHydrated || fetchingSupabase) {
    return <View style={{ flex: 1, backgroundColor: '#101010' }} />;
  }

  if (!session) return <Redirect href="/(auth)/sign-in" />;
  if (!profile?.onboarding_done) return <Redirect href="/onboarding/welcome" />;
  return <Redirect href="/(tabs)" />;
}
