import React, { useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Gender, VisitStatus } from '../types/voter';

export const VoterForm: React.FC<{ editVoterId?: string }> = ({ editVoterId }) => {
  const { voters, wards, addVoter, updateVoter, goBack } = useApp();
  const existing = editVoterId ? voters.find((v) => v.id === editVoterId) : undefined;

  const [fullName, setFullName] = useState(existing?.fullName ?? '');
  const [voterId, setVoterId] = useState(existing?.voterId ?? '');
  const [age, setAge] = useState(existing ? String(existing.age) : '');
  const [gender, setGender] = useState<Gender>(existing?.gender ?? 'Male');
  const [houseNumber, setHouseNumber] = useState(existing?.houseNumber ?? '');
  const [wardNumber, setWardNumber] = useState<number>(existing?.wardNumber ?? 1);
  const [address, setAddress] = useState(existing?.address ?? '');
  const [phoneNumber, setPhoneNumber] = useState(existing?.phoneNumber ?? '');
  const [visitStatus, setVisitStatus] = useState<VisitStatus>(existing?.visitStatus ?? 'Not Visited');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim() || !voterId.trim() || !age.trim() || !houseNumber.trim() || !address.trim()) {
      setError('Please fill in all required fields.');
      return;
    }
    const ageNum = Number(age);
    if (isNaN(ageNum) || ageNum < 18 || ageNum > 120) {
      setError('Age must be between 18 and 120.');
      return;
    }

    if (existing) {
      const res = await updateVoter(existing.id, {
        fullName: fullName.trim(),
        voterId: voterId.trim(),
        age: ageNum,
        gender,
        houseNumber: houseNumber.trim(),
        wardNumber,
        address: address.trim(),
        phoneNumber: phoneNumber.trim() || undefined,
        visitStatus,
      });
      if (!res.ok) {
        setError(res.error ?? 'Failed to update voter.');
        return;
      }
    } else {
      const res = await addVoter({
        fullName: fullName.trim(),
        voterId: voterId.trim(),
        age: ageNum,
        gender,
        houseNumber: houseNumber.trim(),
        wardNumber,
        address: address.trim(),
        phoneNumber: phoneNumber.trim() || undefined,
        visitStatus,
        isFavourite: false,
      });
      if (!res.ok) {
        setError(res.error ?? 'Failed to add voter.');
        return;
      }
    }
    goBack();
  };

  return (
    <div className="space-y-4 pb-24">
      <div className="flex items-center gap-3">
        <button
          onClick={goBack}
          className="rounded-xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-2 text-[var(--vd-text)]"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <h1 className="font-display text-xl font-bold text-[var(--vd-text)]">
          {existing ? 'Edit Voter' : 'Add New Voter'}
        </h1>
      </div>

      {error && (
        <div className="rounded-2xl bg-rose-500/10 p-3 text-xs font-semibold text-rose-500">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5 rounded-3xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-5 shadow-sm">
        <div>
          <label className="mb-1 block text-xs font-semibold text-[var(--vd-text-secondary)]">
            Full Name *
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Ramesh Babu Naidu"
            className="w-full rounded-xl border border-[var(--vd-border)] bg-[var(--vd-bg)] px-3.5 py-2.5 text-sm text-[var(--vd-text)] focus:border-[var(--vd-primary)] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--vd-text-secondary)]">
              Voter ID / EPIC *
            </label>
            <input
              type="text"
              value={voterId}
              onChange={(e) => setVoterId(e.target.value.toUpperCase())}
              placeholder="AP18492099"
              className="w-full rounded-xl border border-[var(--vd-border)] bg-[var(--vd-bg)] px-3.5 py-2.5 font-mono text-sm text-[var(--vd-text)] focus:border-[var(--vd-primary)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--vd-text-secondary)]">
              Age *
            </label>
            <input
              type="number"
              min={18}
              max={120}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="35"
              className="w-full rounded-xl border border-[var(--vd-border)] bg-[var(--vd-bg)] px-3.5 py-2.5 text-sm text-[var(--vd-text)] focus:border-[var(--vd-primary)] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--vd-text-secondary)]">
              Gender *
            </label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value as Gender)}
              className="w-full rounded-xl border border-[var(--vd-border)] bg-[var(--vd-bg)] px-3 py-2.5 text-sm text-[var(--vd-text)]"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--vd-text-secondary)]">
              Ward Number *
            </label>
            <select
              value={wardNumber}
              onChange={(e) => setWardNumber(Number(e.target.value))}
              className="w-full rounded-xl border border-[var(--vd-border)] bg-[var(--vd-bg)] px-3 py-2.5 text-sm text-[var(--vd-text)]"
            >
              {wards.map((w) => (
                <option key={w.wardNumber} value={w.wardNumber}>
                  Ward {String(w.wardNumber).padStart(2, '0')}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--vd-text-secondary)]">
              House Number *
            </label>
            <input
              type="text"
              value={houseNumber}
              onChange={(e) => setHouseNumber(e.target.value)}
              placeholder="1-14"
              className="w-full rounded-xl border border-[var(--vd-border)] bg-[var(--vd-bg)] px-3.5 py-2.5 text-sm text-[var(--vd-text)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--vd-text-secondary)]">
              Phone Number
            </label>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="9848011223"
              className="w-full rounded-xl border border-[var(--vd-border)] bg-[var(--vd-bg)] px-3.5 py-2.5 text-sm text-[var(--vd-text)] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[var(--vd-text-secondary)]">
            Address *
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Main Bazaar, Etikoppaka"
            className="w-full rounded-xl border border-[var(--vd-border)] bg-[var(--vd-bg)] px-3.5 py-2.5 text-sm text-[var(--vd-text)] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[var(--vd-text-secondary)]">
            Visit Status
          </label>
          <select
            value={visitStatus}
            onChange={(e) => setVisitStatus(e.target.value as VisitStatus)}
            className="w-full rounded-xl border border-[var(--vd-border)] bg-[var(--vd-bg)] px-3 py-2.5 text-sm text-[var(--vd-text)]"
          >
            <option value="Not Visited">Not Visited</option>
            <option value="Visited">Visited</option>
          </select>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={goBack}
            className="flex-1 rounded-2xl border border-[var(--vd-border)] py-3 text-xs font-bold text-[var(--vd-text)]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-[#315CF5] py-3 text-xs font-bold text-white shadow-md"
          >
            <Save className="h-4 w-4" />
            {existing ? 'Update Voter' : 'Save Voter'}
          </button>
        </div>
      </form>
    </div>
  );
};
