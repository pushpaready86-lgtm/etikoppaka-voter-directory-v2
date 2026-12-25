import React, { useMemo, useState } from 'react';
import { MapPin, ArrowUpDown, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const WardManagement: React.FC = () => {
  const { wards, voters, navigate } = useApp();
  const [sortAsc, setSortAsc] = useState(true);

  const wardStats = useMemo(() => {
    const list = wards.map((w) => {
      const wVoters = voters.filter((v) => v.wardNumber === w.wardNumber);
      const visited = wVoters.filter((v) => v.visitStatus === 'Visited').length;
      const notVisited = wVoters.length - visited;
      const favs = wVoters.filter((v) => v.isFavourite).length;
      const pct = wVoters.length > 0 ? Math.round((visited / wVoters.length) * 100) : 0;
      return { ...w, total: wVoters.length, visited, notVisited, favs, pct };
    });
    return sortAsc ? list : [...list].reverse();
  }, [wards, voters, sortAsc]);

  return (
    <div className="space-y-4 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-[var(--vd-text)]">Ward Management</h1>
          <p className="text-xs text-[var(--vd-text-secondary)]">
            {wards.length} wards in Etikoppaka
          </p>
        </div>
        <button
          onClick={() => setSortAsc((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--vd-border)] bg-[var(--vd-card)] px-3 py-2 text-xs font-semibold text-[var(--vd-text)]"
        >
          <ArrowUpDown className="h-3.5 w-3.5" />
          {sortAsc ? 'Ward 1–8' : 'Ward 8–1'}
        </button>
      </div>

      <div className="space-y-3">
        {wardStats.map((w) => (
          <div
            key={w.wardNumber}
            onClick={() => navigate('ward-detail', { wardNumber: w.wardNumber })}
            className="cursor-pointer rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm transition hover:border-[var(--vd-primary)]/40 active:scale-[0.99]"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#315CF5] to-[#00BFA6] font-display text-sm font-bold text-white">
                  W{String(w.wardNumber).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--vd-text)]">
                    Ward {String(w.wardNumber).padStart(2, '0')}
                  </h3>
                  <p className="text-xs text-[var(--vd-text-secondary)]">{w.wardName}</p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-[var(--vd-text-secondary)]" />
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2 text-center">
              <div className="rounded-xl bg-[var(--vd-bg-secondary)] p-2">
                <p className="font-display text-sm font-bold text-[var(--vd-text)]">{w.total}</p>
                <p className="text-[10px] text-[var(--vd-text-secondary)]">Total</p>
              </div>
              <div className="rounded-xl bg-[#16A36A]/10 p-2">
                <p className="font-display text-sm font-bold text-[#16A36A]">{w.visited}</p>
                <p className="text-[10px] text-[#16A36A]">Visited</p>
              </div>
              <div className="rounded-xl bg-[#F5A623]/10 p-2">
                <p className="font-display text-sm font-bold text-[#F5A623]">{w.notVisited}</p>
                <p className="text-[10px] text-[#F5A623]">Pending</p>
              </div>
              <div className="rounded-xl bg-rose-500/10 p-2">
                <p className="font-display text-sm font-bold text-rose-500">{w.favs}</p>
                <p className="text-[10px] text-rose-500">Favs</p>
              </div>
            </div>

            <div className="mt-3">
              <div className="mb-1 flex justify-between text-[11px] font-semibold">
                <span className="flex items-center gap-1 text-[var(--vd-text-secondary)]">
                  <MapPin className="h-3 w-3" /> Visit Completion
                </span>
                <span className="text-[var(--vd-primary)]">{w.pct}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--vd-bg-secondary)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#315CF5] to-[#00BFA6] transition-all duration-300"
                  style={{ width: `${w.pct}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
