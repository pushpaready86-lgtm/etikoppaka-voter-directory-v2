import React, { useMemo, useState } from 'react';
import { ArrowLeft, Search, FileDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VoterCard } from '../components/VoterCard';
import { generateAndHandlePdf } from '../utils/pdfGenerator';

export const WardDetail: React.FC<{ wardNumber: number }> = ({ wardNumber }) => {
  const { wards, voters, settings, goBack, navigate, addExportRecord, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'All' | 'Visited' | 'Not Visited' | 'Favourite'>('All');

  const ward = wards.find((w) => w.wardNumber === wardNumber);
  const wardVoters = useMemo(
    () => voters.filter((v) => v.wardNumber === wardNumber),
    [voters, wardNumber]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return wardVoters.filter((v) => {
      if (q) {
        const m =
          v.fullName.toLowerCase().includes(q) ||
          v.voterId.toLowerCase().includes(q) ||
          v.houseNumber.toLowerCase().includes(q);
        if (!m) return false;
      }
      if (filter === 'Visited') return v.visitStatus === 'Visited';
      if (filter === 'Not Visited') return v.visitStatus === 'Not Visited';
      if (filter === 'Favourite') return v.isFavourite;
      return true;
    });
  }, [wardVoters, search, filter]);

  const visitedCount = wardVoters.filter((v) => v.visitStatus === 'Visited').length;

  const handleExportWardPdf = async () => {
    const rec = await generateAndHandlePdf({
      voters: wardVoters,
      category: 'Individual Ward',
      wardLabel: `Ward ${String(wardNumber).padStart(2, '0')}`,
      fileName: `Ward_${String(wardNumber).padStart(2, '0')}_Voters.pdf`,
      fields: ['fullName', 'voterId', 'age', 'gender', 'houseNumber', 'wardNumber', 'visitStatus'],
      maskPersonalInfo: settings.maskPersonalInfoByDefault && !settings.authorizedForFullExport,
      action: 'download',
    });
    await addExportRecord(rec);
    showToast(`Exported Ward_${String(wardNumber).padStart(2, '0')}_Voters.pdf`);
  };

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
            <h1 className="font-display text-lg font-bold text-[var(--vd-text)]">
              Ward {String(wardNumber).padStart(2, '0')}
            </h1>
            <p className="text-xs text-[var(--vd-text-secondary)]">
              {ward?.wardName} · {visitedCount}/{wardVoters.length} visited
            </p>
          </div>
        </div>
        <button
          onClick={handleExportWardPdf}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#315CF5] px-3 py-2 text-xs font-semibold text-white shadow-sm"
        >
          <FileDown className="h-4 w-4" />
          Export PDF
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--vd-text-secondary)]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search within ward..."
          className="w-full rounded-xl border border-[var(--vd-border)] bg-[var(--vd-card)] py-2.5 pl-9 pr-3 text-xs text-[var(--vd-text)] focus:outline-none"
        />
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {(['All', 'Visited', 'Not Visited', 'Favourite'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold ${
              filter === f
                ? 'bg-[var(--vd-primary)] text-white'
                : 'bg-[var(--vd-card)] text-[var(--vd-text-secondary)] border border-[var(--vd-border)]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((v) => (
          <VoterCard
            key={v.id}
            voter={v}
            onClick={() => navigate('voter-detail', { voterId: v.id })}
          />
        ))}
      </div>
    </div>
  );
};
