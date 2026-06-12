import { usePortfolioStore } from '../usePortfolioStore';

describe('usePortfolioStore', () => {
  beforeEach(() => {
    // Reset state before each test
    usePortfolioStore.setState({
      activeProjectFilter: 'All',
      hasDownloadedResume: false,
      bookmarkedProjects: [],
      theme: 'dark',
    });
  });

  it('should initialize with default state', () => {
    const state = usePortfolioStore.getState();
    expect(state.activeProjectFilter).toBe('All');
    expect(state.hasDownloadedResume).toBe(false);
    expect(state.theme).toBe('dark');
    expect(state.bookmarkedProjects).toEqual([]);
  });

  it('should toggle theme from dark to light', () => {
    const { toggleTheme } = usePortfolioStore.getState();
    toggleTheme();
    expect(usePortfolioStore.getState().theme).toBe('light');
    toggleTheme();
    expect(usePortfolioStore.getState().theme).toBe('dark');
  });

  it('should set active project filter', () => {
    const { setFilter } = usePortfolioStore.getState();
    setFilter('Mobile');
    expect(usePortfolioStore.getState().activeProjectFilter).toBe('Mobile');
  });

  it('should mark resume as downloaded', () => {
    const { markResumeAsDownloaded } = usePortfolioStore.getState();
    markResumeAsDownloaded();
    expect(usePortfolioStore.getState().hasDownloadedResume).toBe(true);
  });
});
