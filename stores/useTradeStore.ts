import { create } from 'zustand';
import { supabase } from '../lib/supabaseClient';
import { Trade } from '../lib/types';

interface TradeStore {
  trades: Trade[];
  loading: boolean;
  error: string | null;
  fetchTrades: () => Promise<void>;
  addTrade: (trade: Omit<Trade, 'id' | 'time'>) => Promise<void>;
}

export const useTradeStore = create<TradeStore>((set, get) => ({
  trades: [],
  loading: false,
  error: null,

  fetchTrades: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('trades')
        .select('*')
        .order('time', { ascending: false });

      if (error) throw error;
      
      set({ trades: data as Trade[] });
    } catch (err: any) {
      set({ error: err.message });
    } finally {
      set({ loading: false });
    }
  },

  addTrade: async (newTrade) => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('trades')
        .insert([newTrade])
        .select()
        .single();
        
      if (error) throw error;

      // Optimistic update or refetch
      const currentTrades = get().trades;
      set({ trades: [data as Trade, ...currentTrades] });
    } catch (err: any) {
      set({ error: err.message });
      throw err; 
    } finally {
      set({ loading: false });
    }
  }
}));
