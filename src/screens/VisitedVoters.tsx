import React, { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Search, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VoterCard } from '../components/VoterCard';

export const VisitedVoters: React.FC = () => {
  const { voters, wards, goBack, navigate } = useApp();
  const [search, setSearch] = useState('');
  const [wardFilter, setWardFilter] = useState<number | 'All'>('All');
  const [groupByWard, setGroupByWard] = useState(false);

  const visited = useMemo(() => {
    const q = search.trim().toLowerCase();
    return voters
      .filter((v) => v.visitStatus === 'Visited')
      .filter((v) => (wardFilter === 'All' ? true : v.wardNumber === wardFilter))
      .filter((v) =>
        q
          ? v.fullName.toLowerCase().includes(q) ||
            v.voterId.toLowerCase().includes(q) ||
            v.houseNumber.toLowerCase().includes(q)
          : true
      )
      .sort((a, b) => (b.visitedAt ?? '').localeCompare(a.visitedAt ?? ''));
  }, [voters, search, wardFilter]);

  return (
    <div className="space-y-4 pb-24">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={goBack}
            className="rounded-xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-2 text-[var(--vd-text)]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="font-display text-xl font-bold text-[var(--vd-text)]">Visited Voters</h1>
            <p className="text-xs text-[var(--vd-success)] font-semibold">
              {visited.length} completed visits
            </p>
          </div>
        </div>
        <button
          onClick={() => setGroupByWard((p) => !p)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold ${
            groupByWard
              ? 'border-[var(--vd-success)] bg-[var(--vd-success)]/10 text-[var(--vd-success)]'
              : 'border-[var(--vd-border)] bg-[var(--vd-card)] text-[var(--vd-text)]'
          }`}
        >
          <Layers className="h-3.5 w-3.5" />
          Group Ward
        </button>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--vd-text-secondary)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search visited voters..."
            className="w-full rounded-xl border border-[var(--vd-border)] bg-[var(--vd-card)] py-2.5 pl-9 pr-3 text-xs text-[var(--vd-text)] focus:outline-none"
          />
        </div>
        <select
          value={wardFilter}
          onChange={(e) => setWardFilter(e.target.value === 'All' ? 'All' : Number(e.target.value))}
          className="rounded-xl border border-[var(--vd-border)] bg-[var(--vd-card)] px-3 py-2 text-xs text-[var(--vd-text)]"
        >
          <option value="All">All Wards</option>
          {wards.map((w) => (
            <option key={w.wardNumber} value={w.wardNumber}>
              Ward {String(w.wardNumber).padStart(2, '0')}
            </option>
          ))}
        </select>
      </div>

      {visited.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[var(--vd-border)] bg-[var(--vd-card)] py-12 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--vd-success)]/40" />
          <p className="mt-2 font-display text-sm font-bold text-[var(--vd-text)]">No visited voters</p>
        </div>
      ) : groupByWard ? (
        <div className="space-y-5">
          {wards.map((w) => {
            const list = visited.filter((v) => v.wardNumber === w.wardNumber);
            if (list.length === 0) return null;
            return (
              <div key={w.wardNumber} className="space-y-2.5">
                <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[var(--vd-success)]">
                  Ward {String(w.wardNumber).padStart(2, '0')} · {w.wardName} ({list.length})
                </h2>
                {list.map((v) => (
                  <VoterCard
                    key={v.id}
                    voter={v}
                    showVisitTime
                    onClick={() => navigate('voter-detail', { voterId: v.id })}
                  />
                ))}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          {visited.map((v) => (
            <VoterCard
              key={v.id}
              voter={v}
              showVisitTime
              onClick={() => navigate('voter-detail', { voterId: v.id })}
            />
          ))}
        </div>
      )}
    </div>
  );
};
