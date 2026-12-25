import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Heart,
  Edit3,
  Trash2,
  Phone,
  MapPin,
  Home as HomeIcon,
  Calendar,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const VoterDetail: React.FC<{ voterId: string }> = ({ voterId }) => {
  const { voters, visitHistory, goBack, navigate, toggleVisitStatus, toggleFavourite, deleteVoter } =
    useApp();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const voter = voters.find((v) => v.id === voterId);
  if (!voter) {
    return (
      <div className="py-12 text-center">
        <p className="text-sm text-[var(--vd-text-secondary)]">Voter not found.</p>
        <button onClick={goBack} className="mt-3 text-xs font-semibold text-[var(--vd-primary)]">
          Go Back
        </button>
      </div>
    );
  }

  const history = visitHistory.filter((h) => h.voterDocId === voter.id);
  const isVisited = voter.visitStatus === 'Visited';

  const handleDelete = async () => {
    await deleteVoter(voter.id);
    goBack();
  };

  return (
    <div className="space-y-5 pb-24">
      <div className="flex items-center justify-between">
        <button
          onClick={goBack}
          className="rounded-xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-2 text-[var(--vd-text)]"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('voter-form', { editVoterId: voter.id })}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--vd-border)] bg-[var(--vd-card)] px-3 py-2 text-xs font-semibold text-[var(--vd-text)]"
          >
            <Edit3 className="h-3.5 w-3.5" />
            Edit
          </button>
          <button
            onClick={() => setConfirmDelete(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-500"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </button>
        </div>
      </div>

      {/* Profile Header Card */}
      <div className="rounded-3xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-5 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                isVisited
                  ? 'bg-[#16A36A]/15 text-[#16A36A]'
                  : 'bg-[#F5A623]/15 text-[#F5A623]'
              }`}
            >
              {isVisited ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
              {voter.visitStatus}
            </span>
            <h1 className="mt-3 font-display text-2xl font-bold text-[var(--vd-text)]">
              {voter.fullName}
            </h1>
            <p className="mt-0.5 font-mono text-sm font-semibold text-[var(--vd-primary)]">
              EPIC: {voter.voterId}
            </p>
          </div>
          <button
            onClick={() => toggleFavourite(voter.id)}
            className={`rounded-2xl p-3 ${
              voter.isFavourite
                ? 'bg-rose-500/15 text-rose-500'
                : 'bg-[var(--vd-bg-secondary)] text-[var(--vd-text-secondary)]'
            }`}
          >
            <Heart className={`h-6 w-6 ${voter.isFavourite ? 'fill-rose-500' : ''}`} />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-[var(--vd-border)] pt-4 text-center">
          <div>
            <p className="text-[11px] text-[var(--vd-text-secondary)]">Age</p>
            <p className="font-display text-base font-bold text-[var(--vd-text)]">{voter.age}</p>
          </div>
          <div>
            <p className="text-[11px] text-[var(--vd-text-secondary)]">Gender</p>
            <p className="font-display text-base font-bold text-[var(--vd-text)]">{voter.gender}</p>
          </div>
          <div>
            <p className="text-[11px] text-[var(--vd-text-secondary)]">Ward</p>
            <p className="font-display text-base font-bold text-[var(--vd-accent)]">
              Ward {String(voter.wardNumber).padStart(2, '0')}
            </p>
          </div>
        </div>
      </div>

      {/* Details Card */}
      <div className="space-y-3 rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm text-sm">
        <div className="flex items-center gap-3">
          <HomeIcon className="h-4 w-4 text-[var(--vd-primary)]" />
          <div>
            <p className="text-[11px] text-[var(--vd-text-secondary)]">House Number</p>
            <p className="font-medium text-[var(--vd-text)]">{voter.houseNumber}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <MapPin className="h-4 w-4 text-[var(--vd-secondary)]" />
          <div>
            <p className="text-[11px] text-[var(--vd-text-secondary)]">Full Address</p>
            <p className="font-medium text-[var(--vd-text)]">{voter.address}</p>
          </div>
        </div>
        {voter.phoneNumber && (
          <div className="flex items-center gap-3">
            <Phone className="h-4 w-4 text-[var(--vd-accent)]" />
            <div>
              <p className="text-[11px] text-[var(--vd-text-secondary)]">Phone Number</p>
              <p className="font-medium text-[var(--vd-text)]">{voter.phoneNumber}</p>
            </div>
          </div>
        )}
        {voter.visitedAt && (
          <div className="flex items-center gap-3">
            <Calendar className="h-4 w-4 text-[var(--vd-success)]" />
            <div>
              <p className="text-[11px] text-[var(--vd-text-secondary)]">Last Visited</p>
              <p className="font-medium text-[var(--vd-text)]">
                {new Date(voter.visitedAt).toLocaleString()}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => toggleVisitStatus(voter.id, isVisited ? 'Not Visited' : 'Visited')}
          className={`rounded-2xl py-3.5 text-xs font-bold text-white shadow-sm transition active:scale-95 ${
            isVisited ? 'bg-[#F5A623]' : 'bg-[#16A36A]'
          }`}
        >
          {isVisited ? 'Mark as Not Visited' : 'Mark as Visited'}
        </button>
        <button
          onClick={() => toggleFavourite(voter.id)}
          className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] py-3.5 text-xs font-bold text-[var(--vd-text)] shadow-sm transition active:scale-95"
        >
          {voter.isFavourite ? 'Remove Favourite' : 'Add to Favourites'}
        </button>
      </div>

      {/* Visit History */}
      <div className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm">
        <h2 className="font-display text-sm font-bold text-[var(--vd-text)]">Visit History</h2>
        {history.length === 0 ? (
          <p className="mt-2 text-xs text-[var(--vd-text-secondary)]">No visit logs recorded yet.</p>
        ) : (
          <div className="mt-3 space-y-2.5">
            {history.map((h) => (
              <div
                key={h.id}
                className="flex items-center justify-between rounded-xl bg-[var(--vd-bg-secondary)] px-3 py-2 text-xs"
              >
                <div>
                  <p className="font-semibold text-[var(--vd-text)]">{h.status}</p>
                  <p className="text-[11px] text-[var(--vd-text-secondary)]">{h.note}</p>
                </div>
                <span className="text-[11px] text-[var(--vd-text-secondary)]">
                  {new Date(h.timestamp).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl bg-[var(--vd-card)] p-5 shadow-xl">
            <h3 className="font-display text-lg font-bold text-[var(--vd-text)]">Delete Voter?</h3>
            <p className="mt-1 text-xs text-[var(--vd-text-secondary)]">
              Are you sure you want to permanently remove {voter.fullName} ({voter.voterId})?
            </p>
            <div className="mt-5 flex gap-3">
              <button
                onClick={() => setConfirmDelete(false)}
                className="flex-1 rounded-xl border border-[var(--vd-border)] py-2.5 text-xs font-semibold text-[var(--vd-text)]"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 rounded-xl bg-rose-500 py-2.5 text-xs font-semibold text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
