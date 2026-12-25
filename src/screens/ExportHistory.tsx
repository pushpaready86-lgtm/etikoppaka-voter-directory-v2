import React from 'react';
import { ArrowLeft, FileText, Download, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ExportHistory: React.FC = () => {
  const { exportHistory, removeExportRecord, goBack, showToast } = useApp();

  const handleDownload = (dataUri?: string, fileName?: string) => {
    if (!dataUri || !fileName) {
      showToast('PDF data not cached', 'error');
      return;
    }
    const a = document.createElement('a');
    a.href = dataUri;
    a.download = fileName;
    a.click();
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
        <div>
          <h1 className="font-display text-xl font-bold text-[var(--vd-text)]">Export History</h1>
          <p className="text-xs text-[var(--vd-text-secondary)]">
            {exportHistory.length} generated reports
          </p>
        </div>
      </div>

      {exportHistory.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[var(--vd-border)] bg-[var(--vd-card)] py-12 text-center">
          <FileText className="mx-auto h-10 w-10 text-[var(--vd-text-secondary)]/40" />
          <p className="mt-2 font-display text-sm font-bold text-[var(--vd-text)]">
            No exported PDFs yet
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {exportHistory.map((rec) => (
            <div
              key={rec.id}
              className="flex items-center justify-between rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm"
            >
              <div className="min-w-0 pr-3">
                <p className="truncate font-display text-sm font-bold text-[var(--vd-text)]">
                  {rec.fileName}
                </p>
                <p className="mt-0.5 text-xs text-[var(--vd-text-secondary)]">
                  {rec.category} · {rec.voterCount} voters
                </p>
                <p className="mt-0.5 text-[10px] text-[var(--vd-text-secondary)]">
                  {new Date(rec.generatedAt).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownload(rec.dataUri, rec.fileName)}
                  className="rounded-xl bg-[#315CF5]/10 p-2 text-[#315CF5]"
                >
                  <Download className="h-4 w-4" />
                </button>
                <button
                  onClick={() => removeExportRecord(rec.id)}
                  className="rounded-xl bg-rose-500/10 p-2 text-rose-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
