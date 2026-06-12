import { create } from 'zustand';

interface AppState {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isDarkMode: true, // Default to dark mode based on plan
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  activeCategory: 'All',
  setActiveCategory: (category) => set({ activeCategory: category }),
}));
