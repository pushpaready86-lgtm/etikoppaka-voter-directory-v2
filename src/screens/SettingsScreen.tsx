import React, { useState } from 'react';
import { Sun, Moon, Monitor, Shield, RotateCcw, Trash2, FileText, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ThemeMode } from '../types/voter';

export const SettingsScreen: React.FC = () => {
  const { settings, setTheme, updateSettings, resetSampleData, clearAllData, navigate } = useApp();
  const [confirmClear, setConfirmClear] = useState(false);

  return (
    <div className="space-y-5 pb-24">
      <div>
        <h1 className="font-display text-xl font-bold text-[var(--vd-text)]">Settings</h1>
        <p className="text-xs text-[var(--vd-text-secondary)]">
          Appearance, privacy, and data management
        </p>
      </div>

      {/* Theme Selector */}
      <div className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm">
        <h2 className="font-display text-sm font-bold text-[var(--vd-text)]">Appearance</h2>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {(
            [
              { mode: 'light', label: 'Light', icon: Sun },
              { mode: 'dark', label: 'Dark', icon: Moon },
              { mode: 'system', label: 'System', icon: Monitor },
            ] as { mode: ThemeMode; label: string; icon: React.FC<{ className?: string }> }[]
          ).map((t) => {
            const Icon = t.icon;
            const active = settings.theme === t.mode;
            return (
              <button
                key={t.mode}
                onClick={() => setTheme(t.mode)}
                className={`flex flex-col items-center justify-center rounded-xl border py-3 text-xs font-semibold transition ${
                  active
                    ? 'border-[var(--vd-primary)] bg-[var(--vd-primary)]/10 text-[var(--vd-primary)]'
                    : 'border-[var(--vd-border)] bg-[var(--vd-bg)] text-[var(--vd-text-secondary)]'
                }`}
              >
                <Icon className="mb-1 h-4 w-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Privacy & Export Settings */}
      <div className="space-y-3 rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-[var(--vd-primary)]" />
          <h2 className="font-display text-sm font-bold text-[var(--vd-text)]">
            Privacy & Export Controls
          </h2>
        </div>

        <label className="flex items-center justify-between text-xs">
          <span className="text-[var(--vd-text)]">Mask Voter ID & Phone in PDFs by default</span>
          <input
            type="checkbox"
            checked={settings.maskPersonalInfoByDefault}
            onChange={(e) => updateSettings({ maskPersonalInfoByDefault: e.target.checked })}
            className="h-4 w-4 accent-[#315CF5]"
          />
        </label>

        <label className="flex items-center justify-between text-xs">
          <span className="text-[var(--vd-text)]">Authorized for Full Unmasked Export</span>
          <input
            type="checkbox"
            checked={settings.authorizedForFullExport}
            onChange={(e) => updateSettings({ authorizedForFullExport: e.target.checked })}
            className="h-4 w-4 accent-[#315CF5]"
          />
        </label>

        <button
          onClick={() => navigate('pdf-export')}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--vd-primary)]/10 py-2.5 text-xs font-semibold text-[var(--vd-primary)]"
        >
          <FileText className="h-4 w-4" />
          Open PDF Export Center
        </button>
      </div>

      {/* Data Management */}
      <div className="space-y-2.5 rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm">
        <h2 className="font-display text-sm font-bold text-[var(--vd-text)]">Data Management</h2>
        <button
          onClick={resetSampleData}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--vd-border)] py-2.5 text-xs font-semibold text-[var(--vd-text)]"
        >
          <RotateCcw className="h-4 w-4" />
          Restore Sample Etikoppaka Data
        </button>
        <button
          onClick={() => setConfirmClear(true)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500/10 py-2.5 text-xs font-semibold text-rose-500"
        >
          <Trash2 className="h-4 w-4" />
          Clear All Voter Records
        </button>
      </div>

      {/* App Info */}
      <div className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 text-xs text-[var(--vd-text-secondary)]">
        <div className="flex items-center gap-2 font-display text-sm font-bold text-[var(--vd-text)]">
          <Info className="h-4 w-4 text-[var(--vd-secondary)]" />
          About Voter Directory
        </div>
        <p className="mt-1">Version 2.0.0 · Etikoppaka Voter Directory Management System</p>
        <p className="mt-0.5">Offline-first IndexedDB persistence with A4 PDF Export Engine.</p>
      </div>

      {confirmClear && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl bg-[var(--vd-card)] p-5 shadow-xl">
            <h3 className="font-display text-lg font-bold text-[var(--vd-text)]">Clear All Data?</h3>
            <p className="mt-1 text-xs text-[var(--vd-text-secondary)]">
              This will delete all voter records and visit history from local storage.
            </p>
            <div className="mt-5 flex gap-3">
              <button
                onClick={() => setConfirmClear(false)}
                className="flex-1 rounded-xl border border-[var(--vd-border)] py-2.5 text-xs font-semibold text-[var(--vd-text)]"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  await clearAllData();
                  setConfirmClear(false);
                }}
                className="flex-1 rounded-xl bg-rose-500 py-2.5 text-xs font-semibold text-white"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
