import { create } from 'zustand';
import { Session, User } from '@supabase/supabase-js';

interface AuthState {
  session: Session | null;
  user: User | null;
  loading: boolean;
  setSession: (session: Session | null) => void;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => {
  // Safety net: if nothing resolves loading within 5s, unblock the app
  const timeout = setTimeout(() => {
    set((s) => s.loading ? { loading: false } : s);
  }, 5000);

  return {
    session: null,
    user: null,
    loading: true,
    setSession: (session) => {
      clearTimeout(timeout);
      set({ session, user: session?.user ?? null, loading: false });
    },
    signOut: async () => {
      const { supabase } = await import('../lib/supabase');
      await supabase.auth.signOut();
      set({ session: null, user: null });
    },
  };
});
