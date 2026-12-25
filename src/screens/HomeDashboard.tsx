import React, { useMemo, useState } from 'react';
import {
  Bell,
  Sun,
  Moon,
  Users,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  Plus,
  FileText,
  BarChart3,
  History,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VoterCard } from '../components/VoterCard';

export const HomeDashboard: React.FC = () => {
  const { voters, wards, stats, settings, isDark, setTheme, navigate } = useApp();
  const [showNotif, setShowNotif] = useState(false);

  const recentlyAdded = useMemo(
    () => [...voters].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3),
    [voters]
  );

  const recentlyVisited = useMemo(
    () =>
      voters
        .filter((v) => v.visitStatus === 'Visited' && v.visitedAt)
        .sort((a, b) => (b.visitedAt ?? '').localeCompare(a.visitedAt ?? ''))
        .slice(0, 3),
    [voters]
  );

  const favouritePreview = useMemo(
    () => voters.filter((v) => v.isFavourite).slice(0, 3),
    [voters]
  );

  const wardDistribution = useMemo(() => {
    return wards.map((w) => {
      const wVoters = voters.filter((v) => v.wardNumber === w.wardNumber);
      const visited = wVoters.filter((v) => v.visitStatus === 'Visited').length;
      return {
        wardNumber: w.wardNumber,
        wardName: w.wardName,
        total: wVoters.length,
        visited,
      };
    });
  }, [wards, voters]);

  const maxWardTotal = Math.max(1, ...wardDistribution.map((w) => w.total));

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const visitedDash = (stats.visitPercentage / 100) * circumference;

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <header className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#315CF5] via-[#4F46E5] to-[#8B5CF6] p-5 text-white shadow-lg">
        <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-10 -left-6 h-32 w-32 rounded-full bg-[#00BFA6]/20 blur-2xl" />

        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md shadow-inner">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-xs font-medium text-white/80">Etikoppaka Voter Directory</p>
              <h1 className="font-display text-lg font-bold tracking-tight">
                Welcome Back, {settings.profile.name.split(' ')[0]}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              aria-label="Toggle Theme"
              className="rounded-xl bg-white/15 p-2.5 text-white backdrop-blur-md transition hover:bg-white/25"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setShowNotif((p) => !p)}
              aria-label="Notifications"
              className="relative rounded-xl bg-white/15 p-2.5 text-white backdrop-blur-md transition hover:bg-white/25"
            >
              <Bell className="h-4 w-4" />
              {stats.notVisitedCount > 0 && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#F5A623]" />
              )}
            </button>
            <button
              onClick={() => navigate('settings')}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-xs font-bold text-[#315CF5] shadow-sm"
            >
              {settings.profile.name
                .split(' ')
                .map((n) => n[0])
                .slice(0, 2)
                .join('')}
            </button>
          </div>
        </div>

        {showNotif && (
          <div className="relative mt-4 rounded-2xl bg-white/15 p-3 text-xs backdrop-blur-md">
            <p className="font-semibold">Booth Status Update</p>
            <p className="mt-0.5 text-white/85">
              {stats.notVisitedCount} voters are still pending visits across {stats.totalWards} wards.
            </p>
          </div>
        )}

        {/* Visit Completion Banner */}
        <div className="relative mt-5 rounded-2xl bg-white/12 p-3.5 backdrop-blur-md">
          <div className="flex items-center justify-between text-xs font-medium">
            <span>Overall Visit Completion</span>
            <span className="font-display text-sm font-bold">{stats.visitPercentage}%</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-[#00BFA6] transition-all duration-500"
              style={{ width: `${stats.visitPercentage}%` }}
            />
          </div>
        </div>
      </header>

      {/* 5 Statistics Cards */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-[var(--vd-text)]">
            Overall Voter Statistics
          </h2>
          <button
            onClick={() => navigate('analytics')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--vd-primary)]"
          >
            Analytics <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('voters')}
            className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 text-left shadow-sm transition hover:border-[var(--vd-primary)]/40"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-[#315CF5]/10 p-2 text-[#315CF5] dark:text-[#6685FF]">
                <Users className="h-5 w-5" />
              </div>
              <span className="text-[11px] font-medium text-[var(--vd-text-secondary)]">Directory</span>
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-[var(--vd-text)]">
              {stats.totalVoters}
            </p>
            <p className="text-xs text-[var(--vd-text-secondary)]">Total Voters</p>
          </button>

          <button
            onClick={() => navigate('visited')}
            className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 text-left shadow-sm transition hover:border-[var(--vd-success)]/40"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-[#16A36A]/10 p-2 text-[#16A36A]">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <span className="text-[11px] font-semibold text-[#16A36A]">{stats.visitPercentage}%</span>
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-[var(--vd-text)]">
              {stats.visitedCount}
            </p>
            <p className="text-xs text-[var(--vd-text-secondary)]">Visited Voters</p>
          </button>

          <button
            onClick={() => navigate('not-visited')}
            className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 text-left shadow-sm transition hover:border-[var(--vd-warning)]/40"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-[#F5A623]/10 p-2 text-[#F5A623]">
                <Clock className="h-5 w-5" />
              </div>
              <span className="text-[11px] font-semibold text-[#F5A623]">
                {100 - stats.visitPercentage}%
              </span>
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-[var(--vd-text)]">
              {stats.notVisitedCount}
            </p>
            <p className="text-xs text-[var(--vd-text-secondary)]">Not Visited</p>
          </button>

          <button
            onClick={() => navigate('favourites')}
            className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 text-left shadow-sm transition hover:border-rose-500/40"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-rose-500/10 p-2 text-rose-500">
                <Heart className="h-5 w-5" />
              </div>
              <span className="text-[11px] font-medium text-[var(--vd-text-secondary)]">Starred</span>
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-[var(--vd-text)]">
              {stats.favouriteCount}
            </p>
            <p className="text-xs text-[var(--vd-text-secondary)]">Favourite Voters</p>
          </button>
        </div>

        {/* Total Wards Card */}
        <button
          onClick={() => navigate('wards')}
          className="mt-3 flex w-full items-center justify-between rounded-2xl border border-[var(--vd-border)] bg-gradient-to-r from-[var(--vd-card)] to-[var(--vd-bg-secondary)] p-4 text-left shadow-sm transition hover:border-[var(--vd-accent)]/40"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#8B5CF6]/15 p-2.5 text-[#8B5CF6]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-lg font-bold text-[var(--vd-text)]">
                {stats.totalWards} Active Wards
              </p>
              <p className="text-xs text-[var(--vd-text-secondary)]">
                Etikoppaka Gram Panchayat Booths
              </p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-[var(--vd-text-secondary)]" />
        </button>
      </section>

      {/* Quick Actions */}
      <section>
        <h2 className="mb-3 font-display text-base font-bold text-[var(--vd-text)]">Quick Actions</h2>
        <div className="grid grid-cols-4 gap-2.5">
          {[
            { label: 'Add Voter', icon: Plus, color: 'bg-[#315CF5] text-white', route: 'voter-form' as const },
            { label: 'PDF Center', icon: FileText, color: 'bg-[#00BFA6]/15 text-[#00BFA6]', route: 'pdf-export' as const },
            { label: 'Analytics', icon: BarChart3, color: 'bg-[#8B5CF6]/15 text-[#8B5CF6]', route: 'analytics' as const },
            { label: 'Exports', icon: History, color: 'bg-[#F5A623]/15 text-[#F5A623]', route: 'export-history' as const },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={() => navigate(item.route)}
                className="flex flex-col items-center justify-center rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-3 shadow-sm transition active:scale-95"
              >
                <div className={`rounded-xl p-2.5 ${item.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mt-1.5 text-[11px] font-semibold text-[var(--vd-text)]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Visited vs Not Visited Chart + Ward Distribution */}
      <section className="grid grid-cols-1 gap-4">
        <div className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm">
          <h3 className="font-display text-sm font-bold text-[var(--vd-text)]">
            Visited vs Not Visited
          </h3>
          <div className="mt-4 flex items-center gap-6">
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
              <svg className="h-24 w-24 -rotate-90" viewBox="0 0 96 96">
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="10"
                  className="text-[var(--vd-bg-secondary)]"
                />
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  fill="none"
                  stroke="#16A36A"
                  strokeWidth="10"
                  strokeDasharray={`${visitedDash} ${circumference}`}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute font-display text-base font-extrabold text-[var(--vd-text)]">
                {stats.visitPercentage}%
              </span>
            </div>
            <div className="flex-1 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[var(--vd-text-secondary)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#16A36A]" /> Visited
                </span>
                <span className="font-bold text-[var(--vd-text)]">{stats.visitedCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[var(--vd-text-secondary)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F5A623]" /> Not Visited
                </span>
                <span className="font-bold text-[var(--vd-text)]">{stats.notVisitedCount}</span>
              </div>
              <div className="flex items-center justify-between border-t border-[var(--vd-border)] pt-2">
                <span className="text-[var(--vd-text-secondary)]">Total Registered</span>
                <span className="font-bold text-[var(--vd-primary)]">{stats.totalVoters}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Ward-wise Distribution */}
        <div className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-[var(--vd-text)]">
              Ward-wise Voter Distribution
            </h3>
            <button
              onClick={() => navigate('wards')}
              className="text-xs font-semibold text-[var(--vd-primary)]"
            >
              View All
            </button>
          </div>
          <div className="space-y-2.5">
            {wardDistribution.slice(0, 5).map((w) => (
              <div key={w.wardNumber} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[var(--vd-text)]">
                    Ward {String(w.wardNumber).padStart(2, '0')} · {w.wardName}
                  </span>
                  <span className="font-semibold text-[var(--vd-text-secondary)]">
                    {w.visited}/{w.total}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--vd-bg-secondary)]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#315CF5] to-[#00BFA6]"
                    style={{ width: `${(w.total / maxWardTotal) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Added Voters */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-[var(--vd-text)]">
            Recently Added Voters
          </h2>
          <button
            onClick={() => navigate('voters')}
            className="text-xs font-semibold text-[var(--vd-primary)]"
          >
            See All
          </button>
        </div>
        <div className="space-y-3">
          {recentlyAdded.map((v) => (
            <VoterCard
              key={v.id}
              voter={v}
              onClick={() => navigate('voter-detail', { voterId: v.id })}
            />
          ))}
        </div>
      </section>

      {/* Recently Visited Voters */}
      {recentlyVisited.length > 0 && (
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-[var(--vd-text)]">
              Recently Visited
            </h2>
            <button
              onClick={() => navigate('visited')}
              className="text-xs font-semibold text-[var(--vd-success)]"
            >
              See All
            </button>
          </div>
          <div className="space-y-3">
            {recentlyVisited.map((v) => (
              <VoterCard
                key={v.id}
                voter={v}
                showVisitTime
                onClick={() => navigate('voter-detail', { voterId: v.id })}
              />
            ))}
          </div>
        </section>
      )}

      {/* Favourite Voters */}
      {favouritePreview.length > 0 && (
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-[var(--vd-text)]">
              Favourite Voters
            </h2>
            <button
              onClick={() => navigate('favourites')}
              className="text-xs font-semibold text-rose-500"
            >
              See All
            </button>
          </div>
          <div className="space-y-3">
            {favouritePreview.map((v) => (
              <VoterCard
                key={v.id}
                voter={v}
                onClick={() => navigate('voter-detail', { voterId: v.id })}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
