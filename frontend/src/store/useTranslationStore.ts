import { create } from "zustand";
import type { Translation } from "../types/translations";

interface TranslationState {
  list: Translation[];
  addTranslationRequest: (original: string) => string;
  updateTranslation: (id: string, translation: string) => void;
  clearAll: () => void;
}

export const useTranslationStore = create<TranslationState>()((set) => ({
  list: [],
  addTranslationRequest: (original: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;

    set((state) => ({
      list: [{ id, original }, ...state.list],
    }));
    return id;
  },
  updateTranslation: (id: string, translation: string) =>
    set((state) => ({
      list: state.list.map((item) =>
        item.id === id ? { ...item, translation } : item,
      ),
    })),
  clearAll: () => set({ list: [] }),
}));
