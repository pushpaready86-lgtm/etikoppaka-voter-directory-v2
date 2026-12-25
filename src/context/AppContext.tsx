import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  AppSettings,
  ExportRecord,
  ScreenRoute,
  ThemeMode,
  VisitHistoryEntry,
  VisitStatus,
  Voter,
  Ward,
} from '../types/voter';
import {
  addVisitHistory,
  clearAllVoters,
  deleteExportRecord,
  deleteVoterById,
  getAllVoters,
  getAllWards,
  getAppSettings,
  getExportHistory,
  getVisitHistory,
  initializeDatabase,
  resetSampleData as dbResetSampleData,
  saveAppSettings,
  saveExportRecord,
  saveVoter,
} from '../db/database';

interface ToastState {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface NavState {
  route: ScreenRoute;
  voterId?: string;
  wardNumber?: number;
  editVoterId?: string;
}

interface AppContextValue {
  loading: boolean;
  voters: Voter[];
  wards: Ward[];
  visitHistory: VisitHistoryEntry[];
  exportHistory: ExportRecord[];
  settings: AppSettings;
  isDark: boolean;
  nav: NavState;
  navigate: (route: ScreenRoute, params?: Omit<NavState, 'route'>) => void;
  goBack: () => void;
  setTheme: (mode: ThemeMode) => Promise<void>;
  updateSettings: (partial: Partial<AppSettings>) => Promise<void>;
  addVoter: (data: Omit<Voter, 'id' | 'createdAt' | 'updatedAt'>) => Promise<{ ok: boolean; error?: string; voter?: Voter }>;
  updateVoter: (id: string, data: Partial<Voter>) => Promise<{ ok: boolean; error?: string }>;
  deleteVoter: (id: string) => Promise<void>;
  toggleVisitStatus: (id: string, newStatus?: VisitStatus) => Promise<void>;
  toggleFavourite: (id: string) => Promise<void>;
  addExportRecord: (record: ExportRecord) => Promise<void>;
  removeExportRecord: (id: string) => Promise<void>;
  resetSampleData: () => Promise<void>;
  clearAllData: () => Promise<void>;
  refreshAll: () => Promise<void>;
  toast: ToastState | null;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  stats: {
    totalVoters: number;
    visitedCount: number;
    notVisitedCount: number;
    favouriteCount: number;
    totalWards: number;
    visitPercentage: number;
  };
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [voters, setVoters] = useState<Voter[]>([]);
  const [wards, setWards] = useState<Ward[]>([]);
  const [visitHistory, setVisitHistory] = useState<VisitHistoryEntry[]>([]);
  const [exportHistory, setExportHistory] = useState<ExportRecord[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    theme: (localStorage.getItem('vd_theme') as ThemeMode) || 'system',
    maskPersonalInfoByDefault: true,
    authorizedForFullExport: false,
    profile: {
      name: 'Booth Officer',
      role: 'Etikoppaka Booth Coordinator',
      email: 'coordinator@etikoppaka.gov.in',
      wardAssigned: 'All Wards (1 - 8)',
    },
  });
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
  );
  const [navStack, setNavStack] = useState<NavState[]>([{ route: 'home' }]);
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now();
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3000);
  }, []);

  const refreshAll = useCallback(async () => {
    const [v, w, vh, eh, s] = await Promise.all([
      getAllVoters(),
      getAllWards(),
      getVisitHistory(),
      getExportHistory(),
      getAppSettings(),
    ]);
    setVoters(v);
    setWards(w);
    setVisitHistory(vh);
    setExportHistory(eh);
    setSettings(s);
    localStorage.setItem('vd_theme', s.theme);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        await initializeDatabase();
        await refreshAll();
      } finally {
        setLoading(false);
      }
    })();
  }, [refreshAll]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const isDark = settings.theme === 'dark' || (settings.theme === 'system' && systemDark);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#0B1020' : '#315CF5');
    }
  }, [isDark]);

  const nav = navStack[navStack.length - 1];

  const navigate = useCallback((route: ScreenRoute, params?: Omit<NavState, 'route'>) => {
    setNavStack((prev) => {
      const next: NavState = { route, ...params };
      const topTabs: ScreenRoute[] = ['home', 'voters', 'wards', 'favourites', 'settings'];
      if (topTabs.includes(route)) {
        return [next];
      }
      return [...prev, next];
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goBack = useCallback(() => {
    setNavStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : [{ route: 'home' }]));
  }, []);

  const setTheme = useCallback(
    async (mode: ThemeMode) => {
      localStorage.setItem('vd_theme', mode);
      const updated = { ...settings, theme: mode };
      setSettings(updated);
      await saveAppSettings(updated);
    },
    [settings]
  );

  const updateSettings = useCallback(
    async (partial: Partial<AppSettings>) => {
      const updated = { ...settings, ...partial };
      setSettings(updated);
      await saveAppSettings(updated);
      showToast('Settings saved');
    },
    [settings, showToast]
  );

  const addVoter = useCallback(
    async (data: Omit<Voter, 'id' | 'createdAt' | 'updatedAt'>) => {
      const duplicate = voters.find(
        (v) => v.voterId.trim().toUpperCase() === data.voterId.trim().toUpperCase()
      );
      if (duplicate) {
        return { ok: false, error: `Voter ID ${data.voterId} already exists (${duplicate.fullName}).` };
      }
      const now = new Date().toISOString();
      const newVoter: Voter = {
        ...data,
        voterId: data.voterId.trim().toUpperCase(),
        id: `voter_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        visitedAt: data.visitStatus === 'Visited' ? now : undefined,
        createdAt: now,
        updatedAt: now,
      };
      await saveVoter(newVoter);
      if (newVoter.visitStatus === 'Visited') {
        await addVisitHistory({
          id: `vh_${Date.now()}`,
          voterDocId: newVoter.id,
          voterName: newVoter.fullName,
          voterId: newVoter.voterId,
          wardNumber: newVoter.wardNumber,
          status: 'Visited',
          timestamp: now,
          note: 'Marked visited on creation',
        });
      }
      await refreshAll();
      showToast('Voter added successfully');
      return { ok: true, voter: newVoter };
    },
    [voters, refreshAll, showToast]
  );

  const updateVoter = useCallback(
    async (id: string, data: Partial<Voter>) => {
      const existing = voters.find((v) => v.id === id);
      if (!existing) return { ok: false, error: 'Voter not found' };
      if (data.voterId) {
        const dup = voters.find(
          (v) => v.id !== id && v.voterId.trim().toUpperCase() === data.voterId!.trim().toUpperCase()
        );
        if (dup) {
          return { ok: false, error: `Voter ID ${data.voterId} is already assigned to ${dup.fullName}.` };
        }
      }
      const now = new Date().toISOString();
      const updated: Voter = {
        ...existing,
        ...data,
        voterId: (data.voterId ?? existing.voterId).trim().toUpperCase(),
        updatedAt: now,
      };
      await saveVoter(updated);
      await refreshAll();
      showToast('Voter details updated');
      return { ok: true };
    },
    [voters, refreshAll, showToast]
  );

  const deleteVoter = useCallback(
    async (id: string) => {
      await deleteVoterById(id);
      await refreshAll();
      showToast('Voter deleted', 'info');
    },
    [refreshAll, showToast]
  );

  const toggleVisitStatus = useCallback(
    async (id: string, newStatus?: VisitStatus) => {
      const existing = voters.find((v) => v.id === id);
      if (!existing) return;
      const targetStatus: VisitStatus =
        newStatus ?? (existing.visitStatus === 'Visited' ? 'Not Visited' : 'Visited');
      const now = new Date().toISOString();
      const updated: Voter = {
        ...existing,
        visitStatus: targetStatus,
        visitedAt: targetStatus === 'Visited' ? now : existing.visitedAt,
        updatedAt: now,
      };
      await saveVoter(updated);
      await addVisitHistory({
        id: `vh_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        voterDocId: existing.id,
        voterName: existing.fullName,
        voterId: existing.voterId,
        wardNumber: existing.wardNumber,
        status: targetStatus,
        timestamp: now,
        note: targetStatus === 'Visited' ? 'Marked as Visited' : 'Reverted to Not Visited',
      });
      await refreshAll();
      showToast(`Marked as ${targetStatus}`);
    },
    [voters, refreshAll, showToast]
  );

  const toggleFavourite = useCallback(
    async (id: string) => {
      const existing = voters.find((v) => v.id === id);
      if (!existing) return;
      const updated: Voter = {
        ...existing,
        isFavourite: !existing.isFavourite,
        updatedAt: new Date().toISOString(),
      };
      await saveVoter(updated);
      await refreshAll();
      showToast(updated.isFavourite ? 'Added to Favourites' : 'Removed from Favourites', 'info');
    },
    [voters, refreshAll, showToast]
  );

  const addExportRecord = useCallback(
    async (record: ExportRecord) => {
      await saveExportRecord(record);
      await refreshAll();
    },
    [refreshAll]
  );

  const removeExportRecord = useCallback(
    async (id: string) => {
      await deleteExportRecord(id);
      await refreshAll();
      showToast('Report removed from history', 'info');
    },
    [refreshAll, showToast]
  );

  const resetSampleData = useCallback(async () => {
    await dbResetSampleData();
    await refreshAll();
    showToast('Sample Etikoppaka data restored');
  }, [refreshAll, showToast]);

  const clearAllData = useCallback(async () => {
    await clearAllVoters();
    await refreshAll();
    showToast('All voter records cleared', 'info');
  }, [refreshAll, showToast]);

  const stats = useMemo(() => {
    const totalVoters = voters.length;
    const visitedCount = voters.filter((v) => v.visitStatus === 'Visited').length;
    const notVisitedCount = totalVoters - visitedCount;
    const favouriteCount = voters.filter((v) => v.isFavourite).length;
    const totalWards = wards.length;
    const visitPercentage = totalVoters > 0 ? Math.round((visitedCount / totalVoters) * 100) : 0;
    return { totalVoters, visitedCount, notVisitedCount, favouriteCount, totalWards, visitPercentage };
  }, [voters, wards]);

  return (
    <AppContext.Provider
      value={{
        loading,
        voters,
        wards,
        visitHistory,
        exportHistory,
        settings,
        isDark,
        nav,
        navigate,
        goBack,
        setTheme,
        updateSettings,
        addVoter,
        updateVoter,
        deleteVoter,
        toggleVisitStatus,
        toggleFavourite,
        addExportRecord,
        removeExportRecord,
        resetSampleData,
        clearAllData,
        refreshAll,
        toast,
        showToast,
        stats,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
