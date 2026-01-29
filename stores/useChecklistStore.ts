import { create } from 'zustand';
import { ChecklistItem } from '../lib/types';
import { INITIAL_CHECKLIST } from '../lib/constants';

interface ChecklistStore {
    items: ChecklistItem[];
    toggleItem: (id: string) => void;
    resetChecklist: () => void;
    // Future: fetchFromSupabase, etc.
}

export const useChecklistStore = create<ChecklistStore>((set) => ({
    items: INITIAL_CHECKLIST,

    toggleItem: (id) => set((state) => ({
        items: state.items.map((item) =>
            item.id === id ? { ...item, checked: !item.checked } : item
        )
    })),

    resetChecklist: () => set({ items: INITIAL_CHECKLIST })
}));
