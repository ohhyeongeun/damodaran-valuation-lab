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
      xlsx: '.xlsx',
      ods: '.ods',
      copy: 'Copy TSV',
      copied: 'Copied!',
      official: officialLabel || 'Official .xls',
    },
    ko: {
      xlsx: '.xlsx 저장',
      ods: '.ods 저장',
      copy: '시트 복사',
      copied: '복사됨!',
      official: officialLabel || '공식 시트',
    },
    zh: {
      xlsx: '导出 .xlsx',
      ods: '导出 .ods',
      copy: '复制表格',
      copied: '已复制!',
      official: officialLabel || '官方表格',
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
        className="inline-flex items-center gap-1 rounded-xl bg-[#E8F3FF] px-3 py-2 text-[12px] font-semibold text-[#1B64DA] transition active:scale-[0.98] hover:bg-[#D4E7FF] dark:bg-[#3182F6]/20 dark:text-[#64A8FF] dark:hover:bg-[#3182F6]/30"
        title="Excel / Google Sheets (.xlsx)"
      >
        <Download className="h-3.5 w-3.5" /> {labels.xlsx}
      </button>
      <button
        onClick={() => exportWorkbook(filenameBase, getSheets(), 'ods')}
        className="inline-flex items-center gap-1 rounded-xl bg-[#E6F9F2] px-3 py-2 text-[12px] font-semibold text-[#008C5F] transition active:scale-[0.98] hover:bg-[#CEF3E6] dark:bg-[#00B87C]/20 dark:text-[#3EE0A8] dark:hover:bg-[#00B87C]/30"
        title="OpenDocument Spreadsheet / LibreOffice Calc (.ods)"
      >
        <Download className="h-3.5 w-3.5" /> {labels.ods}
      </button>
      <button
        onClick={handleCopy}
        className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-[12px] font-semibold text-[#4E5968] shadow-toss transition active:scale-[0.98] hover:bg-[#F9FAFB] dark:bg-[#25272C] dark:text-[#D1D6DB] dark:hover:bg-[#2E3138]"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-[#00B87C]" />
        ) : (
          <Copy className="h-3.5 w-3.5 text-[#8B95A1]" />
        )}
        {copied ? labels.copied : labels.copy}
      </button>
      {officialUrl && (
        <a
          href={officialUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-[12px] font-semibold text-[#4E5968] shadow-toss transition active:scale-[0.98] hover:text-[#3182F6] dark:bg-[#25272C] dark:text-[#D1D6DB] dark:hover:text-[#64A8FF]"
        >
          {labels.official} <ExternalLink className="h-3 w-3 opacity-70" />
        </a>
      )}
    </div>
  );
};
