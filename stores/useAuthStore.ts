import { create } from 'zustand';
import { supabase } from '../lib/supabaseClient';
import { User, Session } from '@supabase/supabase-js';

interface AuthStore {
    user: User | null;
    session: Session | null;
    loading: boolean;
    initialize: () => Promise<void>;
    signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
    user: null,
    session: null,
    loading: true,

    initialize: async () => {
        // Check active session
        const { data: { session } } = await supabase.auth.getSession();
        set({ user: session?.user ?? null, session, loading: false });

        // Listen for changes
        supabase.auth.onAuthStateChange((_event, session) => {
            set({ user: session?.user ?? null, session, loading: false });
        });
    },

    signOut: async () => {
        await supabase.auth.signOut();
        set({ user: null, session: null });
    }
}));
