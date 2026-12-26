import React, { useState } from 'react';
import {
  SheetExportSpec,
  buildTsvFromRows,
  exportWorkbook,
} from '../engine/spreadsheetBridge';
import { useI18n } from '../i18n/I18nContext';
import { Check, Copy, Download, ExternalLink } from 'lucide-react';

interface SpreadsheetToolbarProps {
  filenameBase: string;
  getSheets: () => SheetExportSpec[];
  officialUrl?: string;
  officialLabel?: string;
}

export const SpreadsheetToolbar: React.FC<SpreadsheetToolbarProps> = ({
  filenameBase,
  getSheets,
  officialUrl,
  officialLabel,
}) => {
  const { lang } = useI18n();
  const [copied, setCopied] = useState(false);

  const labels = {
    en: {
      xlsx: 'Export .xlsx',
      ods: 'Export .ods',
      copy: 'Copy for Google Sheets',
      copied: 'Copied TSV!',
      official: officialLabel || 'Official .xls',
    },
    ko: {
      xlsx: '.xlsx 내보내기',
      ods: '.ods 내보내기',
      copy: '구글 시트용 복사',
      copied: '복사됨!',
      official: officialLabel || '공식 원본 시트',
    },
    zh: {
      xlsx: '导出 .xlsx',
      ods: '导出 .ods',
      copy: '复制(粘贴至表格)',
      copied: '已复制!',
      official: officialLabel || '官方原版表格',
    },
  }[lang];

  const handleCopy = async () => {
    const sheets = getSheets();
    const first = sheets[0];
    if (!first) return;
    const tsv = buildTsvFromRows(first.rows);
    try {
      await navigator.clipboard.writeText(tsv);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <button
        onClick={() => exportWorkbook(filenameBase, getSheets(), 'xlsx')}
        className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-2.5 py-1.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-900/50"
        title="Excel / Google Sheets (.xlsx)"
      >
        <Download className="h-3.5 w-3.5" /> {labels.xlsx}
      </button>
      <button
        onClick={() => exportWorkbook(filenameBase, getSheets(), 'ods')}
        className="inline-flex items-center gap-1 rounded-lg border border-sky-500/40 bg-sky-950/40 px-2.5 py-1.5 text-xs font-medium text-sky-300 transition hover:bg-sky-900/50"
        title="OpenDocument Spreadsheet / LibreOffice Calc (.ods)"
      >
        <Download className="h-3.5 w-3.5" /> {labels.ods}
      </button>
      <button
        onClick={handleCopy}
        className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? labels.copied : labels.copy}
      </button>
      {officialUrl && (
        <a
          href={officialUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-lg border border-indigo-500/40 bg-indigo-950/40 px-2.5 py-1.5 text-xs font-medium text-indigo-300 transition hover:bg-indigo-900/50"
        >
          {labels.official} <ExternalLink className="h-3 w-3" />
        </a>
      )}
    </div>
  );
};
