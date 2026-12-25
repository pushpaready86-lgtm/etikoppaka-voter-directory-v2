import React, { useMemo, useState } from 'react';
import { Search, Plus, SlidersHorizontal, X, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VoterCard } from '../components/VoterCard';

type FilterType = 'All' | 'Visited' | 'Not Visited' | 'Favourite' | 'Male' | 'Female' | 'Other';
type SortType = 'name-asc' | 'name-desc' | 'ward-asc' | 'newest';

const PAGE_SIZE = 10;

export const VoterDirectory: React.FC = () => {
  const { voters, wards, navigate } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterType>('All');
  const [wardFilter, setWardFilter] = useState<number | 'All'>('All');
  const [sort, setSort] = useState<SortType>('name-asc');
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return voters
      .filter((v) => {
        if (q) {
          const match =
            v.fullName.toLowerCase().includes(q) ||
            v.voterId.toLowerCase().includes(q) ||
            v.houseNumber.toLowerCase().includes(q) ||
            String(v.wardNumber).includes(q);
          if (!match) return false;
        }
        if (wardFilter !== 'All' && v.wardNumber !== wardFilter) return false;
        if (filter === 'Visited' && v.visitStatus !== 'Visited') return false;
        if (filter === 'Not Visited' && v.visitStatus !== 'Not Visited') return false;
        if (filter === 'Favourite' && !v.isFavourite) return false;
        if (filter === 'Male' && v.gender !== 'Male') return false;
        if (filter === 'Female' && v.gender !== 'Female') return false;
        if (filter === 'Other' && v.gender !== 'Other') return false;
        return true;
      })
      .sort((a, b) => {
        if (sort === 'name-asc') return a.fullName.localeCompare(b.fullName);
        if (sort === 'name-desc') return b.fullName.localeCompare(a.fullName);
        if (sort === 'ward-asc') return a.wardNumber - b.wardNumber;
        return b.createdAt.localeCompare(a.createdAt);
      });
  }, [voters, search, filter, wardFilter, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice(0, page * PAGE_SIZE);

  return (
    <div className="space-y-4 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-[var(--vd-text)]">Voter Directory</h1>
          <p className="text-xs text-[var(--vd-text-secondary)]">
            {filtered.length} of {voters.length} voters
          </p>
        </div>
        <button
          onClick={() => setShowFilters((p) => !p)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
            showFilters
              ? 'border-[var(--vd-primary)] bg-[var(--vd-primary)]/10 text-[var(--vd-primary)]'
              : 'border-[var(--vd-border)] bg-[var(--vd-card)] text-[var(--vd-text)]'
          }`}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filter & Sort
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--vd-text-secondary)]" />
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search by Name, Voter ID, House No, or Ward..."
          className="w-full rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] py-3 pl-10 pr-9 text-sm text-[var(--vd-text)] placeholder:text-[var(--vd-text-secondary)] focus:border-[var(--vd-primary)] focus:outline-none"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--vd-text-secondary)]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Filter & Sort Panel */}
      {showFilters && (
        <div className="space-y-3 rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm">
          <div>
            <p className="mb-2 text-xs font-semibold text-[var(--vd-text-secondary)]">Category</p>
            <div className="flex flex-wrap gap-1.5">
              {(['All', 'Visited', 'Not Visited', 'Favourite', 'Male', 'Female', 'Other'] as FilterType[]).map(
                (f) => (
                  <button
                    key={f}
                    onClick={() => {
                      setFilter(f);
                      setPage(1);
                    }}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      filter === f
                        ? 'bg-[var(--vd-primary)] text-white'
                        : 'bg-[var(--vd-bg-secondary)] text-[var(--vd-text-secondary)]'
                    }`}
                  >
                    {f}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--vd-text-secondary)]">
                Ward
              </label>
              <select
                value={wardFilter}
                onChange={(e) => {
                  setWardFilter(e.target.value === 'All' ? 'All' : Number(e.target.value));
                  setPage(1);
                }}
                className="w-full rounded-xl border border-[var(--vd-border)] bg-[var(--vd-bg)] px-3 py-2 text-xs text-[var(--vd-text)]"
              >
                <option value="All">All Wards</option>
                {wards.map((w) => (
                  <option key={w.wardNumber} value={w.wardNumber}>
                    Ward {String(w.wardNumber).padStart(2, '0')}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--vd-text-secondary)]">
                Sort By
              </label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortType)}
                className="w-full rounded-xl border border-[var(--vd-border)] bg-[var(--vd-bg)] px-3 py-2 text-xs text-[var(--vd-text)]"
              >
                <option value="name-asc">Name (A–Z)</option>
                <option value="name-desc">Name (Z–A)</option>
                <option value="ward-asc">Ward Number</option>
                <option value="newest">Recently Added</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* List */}
      {paginated.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--vd-border)] bg-[var(--vd-card)] py-12 text-center">
          <Users className="h-10 w-10 text-[var(--vd-text-secondary)]/50" />
          <p className="mt-3 font-display text-sm font-bold text-[var(--vd-text)]">No voters found</p>
          <p className="mt-1 text-xs text-[var(--vd-text-secondary)]">
            Try adjusting your search or filter criteria
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {paginated.map((v) => (
            <VoterCard
              key={v.id}
              voter={v}
              onClick={() => navigate('voter-detail', { voterId: v.id })}
            />
          ))}
        </div>
      )}

      {page < totalPages && (
        <button
          onClick={() => setPage((p) => p + 1)}
          className="w-full rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] py-3 text-xs font-semibold text-[var(--vd-primary)] shadow-sm"
        >
          Load More ({filtered.length - paginated.length} remaining)
        </button>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => navigate('voter-form')}
        aria-label="Add Voter"
        className="fixed bottom-20 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#315CF5] to-[#8B5CF6] text-white shadow-lg shadow-[#315CF5]/30 transition hover:scale-105 active:scale-95"
      >
        <Plus className="h-6 w-6" />
      </button>
    </div>
  );
};
