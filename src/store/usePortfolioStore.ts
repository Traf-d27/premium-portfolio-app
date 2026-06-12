import { create } from 'zustand';

interface PortfolioState {
  hasDownloadedResume: boolean;
  activeProjectFilter: string;
  bookmarkedProjects: string[];
  setFilter: (filter: string) => void;
  markResumeAsDownloaded: () => void;
  toggleBookmark: (projectId: string) => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  hasDownloadedResume: false,
  activeProjectFilter: 'All',
  bookmarkedProjects: [],
  setFilter: (filter) => set({ activeProjectFilter: filter }),
  markResumeAsDownloaded: () => set({ hasDownloadedResume: true }),
  toggleBookmark: (projectId) =>
    set((state) => ({
      bookmarkedProjects: state.bookmarkedProjects.includes(projectId)
        ? state.bookmarkedProjects.filter((id) => id !== projectId)
        : [...state.bookmarkedProjects, projectId],
    })),
}));
