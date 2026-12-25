import React, { useState } from 'react';
import { Heart, Phone, Home as HomeIcon, CheckCircle2, Clock } from 'lucide-react';
import { Voter } from '../types/voter';
import { useApp } from '../context/AppContext';

interface VoterCardProps {
  voter: Voter;
  onClick?: () => void;
  showVisitTime?: boolean;
}

export const VoterCard: React.FC<VoterCardProps> = ({ voter, onClick, showVisitTime }) => {
  const { toggleFavourite, toggleVisitStatus } = useApp();
  const [popping, setPopping] = useState(false);

  const initials = voter.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('');

  const isVisited = voter.visitStatus === 'Visited';

  const handleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPopping(true);
    setTimeout(() => setPopping(false), 320);
    toggleFavourite(voter.id);
  };

  const handleQuickVisit = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleVisitStatus(voter.id);
  };

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm transition-all duration-200 hover:border-[var(--vd-primary)]/40 hover:shadow-md active:scale-[0.99]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-sm font-bold text-white shadow-sm ${
              isVisited
                ? 'bg-gradient-to-br from-[#16A36A] to-[#00BFA6]'
                : 'bg-gradient-to-br from-[#315CF5] to-[#8B5CF6]'
            }`}
          >
            {initials || 'V'}
          </div>
          <div className="min-w-0">
            <h3 className="truncate font-display text-base font-bold text-[var(--vd-text)]">
              {voter.fullName}
            </h3>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--vd-text-secondary)]">
              <span className="font-mono font-semibold text-[var(--vd-primary)]">{voter.voterId}</span>
              <span>•</span>
              <span>{voter.age} yrs, {voter.gender}</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleFav}
          aria-label="Toggle Favourite"
          className={`rounded-xl p-2 transition-colors ${
            voter.isFavourite
              ? 'bg-rose-500/10 text-rose-500'
              : 'text-[var(--vd-text-secondary)] hover:bg-[var(--vd-bg-secondary)]'
          } ${popping ? 'animate-heart-pop' : ''}`}
        >
          <Heart className={`h-5 w-5 ${voter.isFavourite ? 'fill-rose-500' : ''}`} />
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--vd-border)]/70 pt-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--vd-text-secondary)]">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--vd-bg-secondary)] px-2 py-1 font-medium text-[var(--vd-text)]">
            <HomeIcon className="h-3.5 w-3.5 text-[var(--vd-primary)]" />
            H.No {voter.houseNumber}
          </span>
          <span className="inline-flex items-center rounded-lg bg-[var(--vd-accent)]/10 px-2 py-1 font-semibold text-[var(--vd-accent)]">
            Ward {String(voter.wardNumber).padStart(2, '0')}
          </span>
          {voter.phoneNumber && (
            <span className="inline-flex items-center gap-1 text-[var(--vd-text-secondary)]">
              <Phone className="h-3 w-3" />
              {voter.phoneNumber}
            </span>
          )}
        </div>

        <button
          onClick={handleQuickVisit}
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
            isVisited
              ? 'bg-[var(--vd-success)]/15 text-[var(--vd-success)]'
              : 'bg-[var(--vd-warning)]/15 text-[var(--vd-warning)]'
          }`}
        >
          {isVisited ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
          {voter.visitStatus}
        </button>
      </div>

      {showVisitTime && voter.visitedAt && (
        <div className="mt-2 text-[11px] text-[var(--vd-text-secondary)]">
          Visited: {new Date(voter.visitedAt).toLocaleString()}
        </div>
      )}
    </div>
  );
};
