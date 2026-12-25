import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  FileDown,
  Eye,
  Share2,
  Printer,
  History,
  CheckSquare,
  Square,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PdfCategory, PdfFieldKey } from '../types/voter';
import { generateAndHandlePdf } from '../utils/pdfGenerator';

const ALL_FIELDS: { key: PdfFieldKey; label: string }[] = [
  { key: 'fullName', label: 'Voter Name' },
  { key: 'voterId', label: 'Voter ID' },
  { key: 'age', label: 'Age' },
  { key: 'gender', label: 'Gender' },
  { key: 'houseNumber', label: 'House No' },
  { key: 'wardNumber', label: 'Ward No' },
  { key: 'address', label: 'Address' },
  { key: 'phoneNumber', label: 'Phone' },
  { key: 'visitStatus', label: 'Visit Status' },
];

export const PdfExportCenter: React.FC = () => {
  const { voters, wards, settings, goBack, navigate, addExportRecord, showToast } = useApp();
  const [category, setCategory] = useState<PdfCategory>('All Voters');
  const [selectedWards, setSelectedWards] = useState<number[]>([1]);
  const [customVoterIds, setCustomVoterIds] = useState<string[]>([]);
  const [fields, setFields] = useState<PdfFieldKey[]>([
    'fullName',
    'voterId',
    'age',
    'gender',
    'houseNumber',
    'wardNumber',
    'visitStatus',
  ]);
  const [maskInfo, setMaskInfo] = useState(
    settings.maskPersonalInfoByDefault && !settings.authorizedForFullExport
  );
  const [previewUri, setPreviewUri] = useState<string | null>(null);

  const targetVoters = useMemo(() => {
    if (category === 'All Voters') return voters;
    if (category === 'Visited Voters') return voters.filter((v) => v.visitStatus === 'Visited');
    if (category === 'Not Visited Voters') return voters.filter((v) => v.visitStatus === 'Not Visited');
    if (category === 'Favourite Voters') return voters.filter((v) => v.isFavourite);
    if (category === 'Individual Ward') {
      return voters.filter((v) => v.wardNumber === (selectedWards[0] ?? 1));
    }
    if (category === 'Ward-wise Voters') {
      return selectedWards.length === 0
        ? voters
        : voters.filter((v) => selectedWards.includes(v.wardNumber));
    }
    return voters.filter((v) => customVoterIds.includes(v.id));
  }, [voters, category, selectedWards, customVoterIds]);

  const fileName = useMemo(() => {
    if (category === 'All Voters') return 'Voter_Directory_All_Voters.pdf';
    if (category === 'Visited Voters') return 'Visited_Voters_Report.pdf';
    if (category === 'Not Visited Voters') return 'Not_Visited_Voters_Report.pdf';
    if (category === 'Favourite Voters') return 'Favourite_Voters_Report.pdf';
    if (category === 'Individual Ward') {
      return `Ward_${String(selectedWards[0] ?? 1).padStart(2, '0')}_Voters.pdf`;
    }
    if (category === 'Ward-wise Voters') return 'Ward_Wise_Voters_Report.pdf';
    return 'Custom_Selected_Voters.pdf';
  }, [category, selectedWards]);

  const toggleField = (key: PdfFieldKey) => {
    setFields((prev) =>
      prev.includes(key) ? (prev.length > 1 ? prev.filter((f) => f !== key) : prev) : [...prev, key]
    );
  };

  const toggleWard = (wNum: number) => {
    setSelectedWards((prev) =>
      prev.includes(wNum) ? prev.filter((w) => w !== wNum) : [...prev, wNum]
    );
  };

  const handleRun = async (action: 'download' | 'preview' | 'share' | 'print') => {
    if (targetVoters.length === 0) {
      showToast('No voters match this export selection', 'error');
      return;
    }
    const rec = await generateAndHandlePdf({
      voters: targetVoters,
      category,
      wardLabel:
        category === 'Individual Ward'
          ? `Ward ${String(selectedWards[0] ?? 1).padStart(2, '0')}`
          : category === 'Ward-wise Voters'
          ? `${selectedWards.length || wards.length} Wards`
          : undefined,
      fileName,
      fields,
      maskPersonalInfo: maskInfo,
      action,
    });
    await addExportRecord(rec);
    if (action === 'preview' && rec.dataUri) {
      setPreviewUri(rec.dataUri);
    } else {
      showToast(`${fileName} ready (${targetVoters.length} voters)`);
    }
  };

  return (
    <div className="space-y-5 pb-24">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={goBack}
            className="rounded-xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-2 text-[var(--vd-text)]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="font-display text-xl font-bold text-[var(--vd-text)]">PDF Export Center</h1>
            <p className="text-xs text-[var(--vd-text-secondary)]">7 A4-printable report categories</p>
          </div>
        </div>
        <button
          onClick={() => navigate('export-history')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--vd-border)] bg-[var(--vd-card)] px-3 py-2 text-xs font-semibold text-[var(--vd-text)]"
        >
          <History className="h-4 w-4" />
          History
        </button>
      </div>

      {/* 7 Export Categories */}
      <div className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm">
        <p className="mb-2.5 text-xs font-semibold text-[var(--vd-text-secondary)]">
          1. Select Export Category
        </p>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              'All Voters',
              'Visited Voters',
              'Not Visited Voters',
              'Favourite Voters',
              'Ward-wise Voters',
              'Individual Ward',
              'Custom Selected',
            ] as PdfCategory[]
          ).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                category === cat
                  ? 'border-[var(--vd-primary)] bg-[var(--vd-primary)]/10 text-[var(--vd-primary)]'
                  : 'border-[var(--vd-border)] bg-[var(--vd-bg)] text-[var(--vd-text)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Ward Selector */}
      {(category === 'Individual Ward' || category === 'Ward-wise Voters') && (
        <div className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm">
          <p className="mb-2 text-xs font-semibold text-[var(--vd-text-secondary)]">
            {category === 'Individual Ward' ? 'Select Ward' : 'Select Wards (empty = all)'}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {wards.map((w) => {
              const active = selectedWards.includes(w.wardNumber);
              return (
                <button
                  key={w.wardNumber}
                  onClick={() =>
                    category === 'Individual Ward'
                      ? setSelectedWards([w.wardNumber])
                      : toggleWard(w.wardNumber)
                  }
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                    active
                      ? 'bg-[var(--vd-primary)] text-white'
                      : 'bg-[var(--vd-bg-secondary)] text-[var(--vd-text-secondary)]'
                  }`}
                >
                  Ward {String(w.wardNumber).padStart(2, '0')}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Custom Voter Checkboxes */}
      {category === 'Custom Selected' && (
        <div className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm">
          <p className="mb-2 text-xs font-semibold text-[var(--vd-text-secondary)]">
            Select Voters ({customVoterIds.length} selected)
          </p>
          <div className="max-h-48 space-y-1.5 overflow-y-auto pr-1">
            {voters.map((v) => {
              const checked = customVoterIds.includes(v.id);
              return (
                <button
                  key={v.id}
                  onClick={() =>
                    setCustomVoterIds((prev) =>
                      checked ? prev.filter((id) => id !== v.id) : [...prev, v.id]
                    )
                  }
                  className="flex w-full items-center justify-between rounded-xl bg-[var(--vd-bg)] px-3 py-2 text-left text-xs"
                >
                  <span className="font-medium text-[var(--vd-text)]">
                    {v.fullName} (W{v.wardNumber})
                  </span>
                  {checked ? (
                    <CheckSquare className="h-4 w-4 text-[var(--vd-primary)]" />
                  ) : (
                    <Square className="h-4 w-4 text-[var(--vd-text-secondary)]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Fields & Privacy */}
      <div className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm">
        <p className="mb-2.5 text-xs font-semibold text-[var(--vd-text-secondary)]">
          2. Included Columns
        </p>
        <div className="flex flex-wrap gap-1.5">
          {ALL_FIELDS.map((f) => {
            const active = fields.includes(f.key);
            return (
              <button
                key={f.key}
                onClick={() => toggleField(f.key)}
                className={`rounded-xl px-2.5 py-1.5 text-xs font-semibold ${
                  active
                    ? 'bg-[var(--vd-secondary)]/15 text-[var(--vd-secondary)]'
                    : 'bg-[var(--vd-bg-secondary)] text-[var(--vd-text-secondary)]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <label className="mt-4 flex items-center justify-between border-t border-[var(--vd-border)] pt-3 text-xs">
          <span className="font-medium text-[var(--vd-text)]">Mask Voter ID & Phone Number</span>
          <input
            type="checkbox"
            checked={maskInfo}
            onChange={(e) => setMaskInfo(e.target.checked)}
            className="h-4 w-4 accent-[#315CF5]"
          />
        </label>
      </div>

      {/* Summary & Action Buttons */}
      <div className="rounded-2xl border border-[var(--vd-border)] bg-[var(--vd-card)] p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between text-xs">
          <span className="font-mono text-[var(--vd-text-secondary)]">{fileName}</span>
          <span className="font-bold text-[var(--vd-primary)]">{targetVoters.length} voters</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={() => handleRun('download')}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#315CF5] py-3 text-xs font-bold text-white shadow-sm"
          >
            <FileDown className="h-4 w-4" /> Download PDF
          </button>
          <button
            onClick={() => handleRun('preview')}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--vd-border)] py-3 text-xs font-bold text-[var(--vd-text)]"
          >
            <Eye className="h-4 w-4" /> Preview
          </button>
          <button
            onClick={() => handleRun('share')}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#00BFA6]/15 py-2.5 text-xs font-bold text-[#00BFA6]"
          >
            <Share2 className="h-4 w-4" /> Share PDF
          </button>
          <button
            onClick={() => handleRun('print')}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#8B5CF6]/15 py-2.5 text-xs font-bold text-[#8B5CF6]"
          >
            <Printer className="h-4 w-4" /> Print PDF
          </button>
        </div>
      </div>

      {/* Preview Modal */}
      {previewUri && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/80 p-3">
          <div className="mb-2 flex items-center justify-between text-white">
            <span className="text-xs font-semibold">{fileName}</span>
            <button
              onClick={() => setPreviewUri(null)}
              className="rounded-lg bg-white/20 px-3 py-1 text-xs font-bold"
            >
              Close
            </button>
          </div>
          <iframe src={previewUri} title="PDF Preview" className="h-full w-full rounded-2xl bg-white" />
        </div>
      )}
    </div>
  );
};
