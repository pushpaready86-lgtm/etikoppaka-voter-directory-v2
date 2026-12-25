import React, { useMemo } from 'react';
import { ArrowLeft, Users, CheckCircle2, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AnalyticsScreen: React.FC = () => {
  const { voters, wards, stats, goBack } = useApp();

  const genderCounts = useMemo(() => {
    const male = voters.filter((v) => v.gender === 'Male').length;
    const female = voters.filter((v) => v.gender === 'Female').length;
    const other = voters.filter((v) => v.gender === 'Other').length;
    return { male, female, other };
  }, [voters]);

  const wardBars = useMemo(() => {
    return wards.map((w) => {
      const list = voters.filter((v) => v.wardNumber === w.wardNumber);
      const visited = list.filter((v) => v.visitStatus === 'Visited').length;
      return { wardNumber: w.wardNumber, total: list.length, visited };
    });
  }, [wards, voters]);

  const maxBar = Math.max(1, ...wardBars.map((b) => b.total));

  return (
    <div className="space-y-5 pb-24">
      <div className="flex items-center gap-3">
        <button
          onClick={goBack}
          className="rounded-xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-2 text-[var(--vd-text)]"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <h1 className="font-display text-xl font-bold text-[var(--vd-text)]">Analytics & Reports</h1>
          <p className="text-xs text-[var(--vd-text-secondary)]">Live database insights</p>
        </div>
      </div>

      {/* Top KPI Row */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-3 text-center">
          <Users className="mx-auto h-4 w-4 text-[#315CF5]" />
          <p className="mt-1 font-display text-lg font-bold text-[var(--vd-text)]">{stats.totalVoters}</p>
          <p className="text-[10px] text-[var(--vd-text-secondary)]">Total</p>
        </div>
        <div className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-3 text-center">
          <CheckCircle2 className="mx-auto h-4 w-4 text-[#16A36A]" />
          <p className="mt-1 font-display text-lg font-bold text-[#16A36A]">{stats.visitPercentage}%</p>
          <p className="text-[10px] text-[var(--vd-text-secondary)]">Visited</p>
        </div>
        <div className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-3 text-center">
          <Heart className="mx-auto h-4 w-4 text-rose-500" />
          <p className="mt-1 font-display text-lg font-bold text-rose-500">{stats.favouriteCount}</p>
          <p className="text-[10px] text-[var(--vd-text-secondary)]">Favourites</p>
        </div>
      </div>

      {/* Gender Distribution */}
      <div className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm">
        <h2 className="font-display text-sm font-bold text-[var(--vd-text)]">Gender Distribution</h2>
        <div className="mt-3 space-y-2.5 text-xs">
          {[
            { label: 'Male', count: genderCounts.male, color: 'bg-[#315CF5]' },
            { label: 'Female', count: genderCounts.female, color: 'bg-[#00BFA6]' },
            { label: 'Other', count: genderCounts.other, color: 'bg-[#8B5CF6]' },
          ].map((g) => {
            const pct = stats.totalVoters > 0 ? Math.round((g.count / stats.totalVoters) * 100) : 0;
            return (
              <div key={g.label} className="space-y-1">
                <div className="flex justify-between">
                  <span className="font-medium text-[var(--vd-text)]">{g.label}</span>
                  <span className="font-semibold text-[var(--vd-text-secondary)]">
                    {g.count} ({pct}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--vd-bg-secondary)]">
                  <div className={`h-full rounded-full ${g.color}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Ward Distribution Bar Chart */}
      <div className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm">
        <h2 className="font-display text-sm font-bold text-[var(--vd-text)]">
          Ward-wise Distribution
        </h2>
        <div className="mt-4 flex h-36 items-end justify-between gap-2">
          {wardBars.map((b) => (
            <div key={b.wardNumber} className="flex flex-1 flex-col items-center gap-1">
              <span className="text-[10px] font-bold text-[var(--vd-text)]">{b.total}</span>
              <div className="flex w-full flex-1 items-end justify-center rounded-t-lg bg-[var(--vd-bg-secondary)] p-0.5">
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-[#315CF5] to-[#00BFA6]"
                  style={{ height: `${Math.max(8, (b.total / maxBar) * 100)}%` }}
                />
              </div>
              <span className="text-[10px] font-semibold text-[var(--vd-text-secondary)]">
                W{b.wardNumber}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
