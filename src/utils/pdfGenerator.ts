import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { ExportRecord, PdfCategory, PdfFieldKey, Voter } from '../types/voter';

const FIELD_LABELS: Record<PdfFieldKey, string> = {
  fullName: 'Full Name',
  voterId: 'Voter ID',
  age: 'Age',
  gender: 'Gender',
  houseNumber: 'House No',
  wardNumber: 'Ward',
  address: 'Address',
  phoneNumber: 'Phone',
  visitStatus: 'Status',
};

const CATEGORY_COLORS: Record<PdfCategory, [number, number, number]> = {
  'All Voters': [49, 92, 245],
  'Visited Voters': [22, 163, 106],
  'Not Visited Voters': [245, 166, 35],
  'Favourite Voters': [225, 29, 72],
  'Ward-wise Voters': [139, 92, 246],
  'Individual Ward': [0, 191, 166],
  'Custom Selected': [49, 92, 245],
};

function maskValue(val: string | undefined, keepEnd = 2): string {
  if (!val) return '-';
  if (val.length <= keepEnd + 2) return '****';
  return `${val.slice(0, 2)}${'*'.repeat(Math.max(4, val.length - 2 - keepEnd))}${val.slice(-keepEnd)}`;
}

export interface GeneratePdfOptions {
  voters: Voter[];
  category: PdfCategory;
  wardLabel?: string;
  fileName: string;
  fields: PdfFieldKey[];
  maskPersonalInfo: boolean;
  action: 'download' | 'preview' | 'share' | 'print';
}

export async function generateAndHandlePdf(opts: GeneratePdfOptions): Promise<ExportRecord> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const accent = CATEGORY_COLORS[opts.category] ?? [49, 92, 245];
  const generatedAt = new Date();
  const dateStr = generatedAt.toLocaleString();

  // Header Banner
  doc.setFillColor(accent[0], accent[1], accent[2]);
  doc.rect(0, 0, 210, 28, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('Voter Directory — Etikoppaka', 14, 12);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Report: ${opts.category}${opts.wardLabel ? ` (${opts.wardLabel})` : ''}`, 14, 19);
  doc.text(`Generated: ${dateStr}  |  Total Voters: ${opts.voters.length}`, 14, 24);

  const head = [['#', ...opts.fields.map((f) => FIELD_LABELS[f])]];
  const body = opts.voters.map((v, idx) => [
    String(idx + 1),
    ...opts.fields.map((f) => {
      if (f === 'voterId') return opts.maskPersonalInfo ? maskValue(v.voterId, 2) : v.voterId;
      if (f === 'phoneNumber') return opts.maskPersonalInfo ? maskValue(v.phoneNumber, 2) : (v.phoneNumber ?? '-');
      if (f === 'wardNumber') return `W${String(v.wardNumber).padStart(2, '0')}`;
      return String(v[f] ?? '-');
    }),
  ]);

  autoTable(doc, {
    startY: 34,
    head,
    body,
    theme: 'grid',
    showHead: 'everyPage',
    margin: { top: 34, bottom: 18, left: 12, right: 12 },
    styles: {
      fontSize: 8.5,
      cellPadding: 2.5,
      overflow: 'linebreak',
      textColor: [24, 34, 48],
    },
    headStyles: {
      fillColor: accent,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
    alternateRowStyles: {
      fillColor: [245, 247, 252],
    },
    didDrawPage: (data) => {
      const pageCount = doc.getNumberOfPages();
      doc.setFontSize(8);
      doc.setTextColor(113, 128, 150);
      doc.text(
        `Etikoppaka Voter Directory · Page ${data.pageNumber} of ${pageCount}`,
        14,
        289
      );
      if (opts.maskPersonalInfo) {
        doc.text('Personal IDs masked for privacy', 150, 289);
      }
    },
  });

  const dataUri = doc.output('datauristring');

  if (opts.action === 'download') {
    doc.save(opts.fileName);
  } else if (opts.action === 'print') {
    doc.autoPrint();
    const blobUrl = doc.output('bloburl');
    window.open(blobUrl, '_blank');
  } else if (opts.action === 'share') {
    const blob = doc.output('blob');
    const file = new File([blob], opts.fileName, { type: 'application/pdf' });
    if (navigator.share && navigator.canShare?.({ files: [file] })) {
      await navigator.share({
        title: opts.fileName,
        text: `Etikoppaka Voter Directory - ${opts.category}`,
        files: [file],
      });
    } else {
      doc.save(opts.fileName);
    }
  }

  return {
    id: `exp_${Date.now()}`,
    fileName: opts.fileName,
    category: opts.category,
    wardLabel: opts.wardLabel,
    voterCount: opts.voters.length,
    generatedAt: generatedAt.toISOString(),
    fields: opts.fields,
    maskPersonalInfo: opts.maskPersonalInfo,
    dataUri,
  };
}
