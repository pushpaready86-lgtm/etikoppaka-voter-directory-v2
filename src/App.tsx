import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { BottomNav } from './components/BottomNav';
import { HomeDashboard } from './screens/HomeDashboard';
import { VoterDirectory } from './screens/VoterDirectory';
import { VisitedVoters } from './screens/VisitedVoters';
import { NotVisitedVoters } from './screens/NotVisitedVoters';
import { FavouriteVoters } from './screens/FavouriteVoters';
import { WardManagement } from './screens/WardManagement';
import { WardDetail } from './screens/WardDetail';
import { VoterDetail } from './screens/VoterDetail';
import { VoterForm } from './screens/VoterForm';
import { AnalyticsScreen } from './screens/AnalyticsScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { PdfExportCenter } from './screens/PdfExportCenter';
import { ExportHistory } from './screens/ExportHistory';

const MainShell: React.FC = () => {
  const { loading, nav, toast } = useApp();

  if (loading) {
    return (
      <div className="mx-auto max-w-lg space-y-4 p-4">
        <div className="h-40 animate-pulse rounded-3xl bg-[var(--vd-card)]" />
        <div className="grid grid-cols-2 gap-3">
          <div className="h-28 animate-pulse rounded-2xl bg-[var(--vd-card)]" />
          <div className="h-28 animate-pulse rounded-2xl bg-[var(--vd-card)]" />
        </div>
        <div className="h-48 animate-pulse rounded-2xl bg-[var(--vd-card)]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--vd-bg)] text-[var(--vd-text)]">
      <main className="mx-auto max-w-lg px-4 pt-4">
        {nav.route === 'home' && <HomeDashboard />}
        {nav.route === 'voters' && <VoterDirectory />}
        {nav.route === 'visited' && <VisitedVoters />}
        {nav.route === 'not-visited' && <NotVisitedVoters />}
        {nav.route === 'favourites' && <FavouriteVoters />}
        {nav.route === 'wards' && <WardManagement />}
        {nav.route === 'ward-detail' && nav.wardNumber !== undefined && (
          <WardDetail wardNumber={nav.wardNumber} />
        )}
        {nav.route === 'voter-detail' && nav.voterId && <VoterDetail voterId={nav.voterId} />}
        {nav.route === 'voter-form' && <VoterForm editVoterId={nav.editVoterId} />}
        {nav.route === 'analytics' && <AnalyticsScreen />}
        {nav.route === 'settings' && <SettingsScreen />}
        {nav.route === 'pdf-export' && <PdfExportCenter />}
        {nav.route === 'export-history' && <ExportHistory />}
      </main>

      <BottomNav />

      {toast && (
        <div
          className={`fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-2xl px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-all ${
            toast.type === 'error'
              ? 'bg-rose-500'
              : toast.type === 'info'
              ? 'bg-slate-800'
              : 'bg-[#16A36A]'
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainShell />
    </AppProvider>
  );
}

export default App;
