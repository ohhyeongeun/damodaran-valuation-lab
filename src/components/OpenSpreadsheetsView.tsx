import React, { useRef, useState } from 'react';
import {
  AppTabLink,
  OFFICIAL_SPREADSHEETS,
  OfficialSpreadsheet,
  ParsedWorkbookResult,
  parseSpreadsheetBuffer,
} from '../engine/spreadsheetBridge';
import { FcffGinzuInput } from '../engine/fcffGinzu';
import { SectionCard } from './FormControls';
import { useI18n } from '../i18n/I18nContext';
import {
  ArrowRight,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Sparkles,
  Upload,
} from 'lucide-react';

interface OpenSpreadsheetsViewProps {
  onNavigateTab: (tab: AppTabLink) => void;
  onApplyFcffPatch: (patch: Partial<FcffGinzuInput>) => void;
}

type CategoryFilter = 'all' | OfficialSpreadsheet['category'];

export const OpenSpreadsheetsView: React.FC<OpenSpreadsheetsViewProps> = ({
  onNavigateTab,
  onApplyFcffPatch,
}) => {
  const { lang } = useI18n();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [parsed, setParsed] = useState<ParsedWorkbookResult | null>(null);
  const [activeSheetIdx, setActiveSheetIdx] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [appliedBanner, setAppliedBanner] = useState(false);

  const copy = {
    en: {
      title: 'Open Spreadsheets Hub & Local Importer',
      subtitle:
        'Direct links to Prof. Damodaran’s official NYU Stern spreadsheets + 100% local browser reader for .xlsx, .xls, .ods, and .csv files.',
      uploadTitle: 'Local Open Spreadsheet Reader & Auto-Mapper',
      uploadSub:
        'Drop any .xlsx, .xls, .ods (LibreOffice), or .csv file — including Damodaran’s official spreadsheets. Processed 100% locally in your browser (zero server upload).',
      dropCta: 'Click to select or drop a spreadsheet (.xlsx, .xls, .ods, .csv)',
      detectedTitle: 'Auto-Detected Valuation Inputs',
      applyBtn: 'Apply Detected Inputs to FCFF Ginzu',
      appliedMsg: 'Applied to FCFF Ginzu! Switching tab...',
      noMetrics:
        'No standard Damodaran input labels auto-detected in the first 80 rows — you can still inspect all sheets below.',
      showingRows: 'Showing up to 60 rows × 14 columns',
      catalogTitle: 'Official Damodaran Open Spreadsheets (NYU Stern)',
      catalogSub:
        'Direct links to pages.stern.nyu.edu/~adamodar/pc/. Download directly from NYU Stern, then open in Excel, LibreOffice Calc, Google Sheets, or drop above.',
      downloadOfficial: 'Download Official',
      openInApp: 'Open Web Model',
      allPageLink: 'Browse Full Official Index (spreadsh.htm)',
      cats: {
        all: 'All',
        dcf: 'FCFF / DCF',
        wacc: 'WACC & Ratings',
        converters: 'R&D & Leases',
        options: 'Options & Distress',
        ddm: 'DDM / FCFE',
        corpfin: 'Corporate Finance',
      },
    },
    ko: {
      title: '오픈 스프레드시트 허브 & 로컬 임포터',
      subtitle:
        'Damodaran 교수의 NYU Stern 공식 스프레드시트 직접 연결 + 브라우저 내 100% 로컬 .xlsx / .xls / .ods / .csv 파서.',
      uploadTitle: '로컬 오픈 스프레드시트 뷰어 & 자동 매핑',
      uploadSub:
        'Damodaran 공식 엑셀(.xls/.xlsx), LibreOffice(.ods), CSV 파일을 끌어다 놓으세요. 서버 전송 없이 브라우저에서 100% 로컬로 처리됩니다.',
      dropCta: '클릭하거나 파일을 드롭하여 스프레드시트 열기 (.xlsx, .xls, .ods, .csv)',
      detectedTitle: '자동 감지된 밸류에이션 입력값',
      applyBtn: '감지된 값 FCFF Ginzu에 자동 반영',
      appliedMsg: 'FCFF Ginzu 모델에 반영되었습니다!',
      noMetrics:
        '상위 80행에서 표준 Damodaran 입력 라벨이 자동 감지되지 않았습니다. 아래 시트 미리보기에서 전체 데이터를 확인할 수 있습니다.',
      showingRows: '최대 60행 × 14열 미리보기',
      catalogTitle: 'Damodaran 공식 오픈 스프레드시트 디렉토리 (NYU Stern)',
      catalogSub:
        'pages.stern.nyu.edu/~adamodar/pc/ 원본 파일 직접 링크입니다. 공식 파일을 내려받아 Excel, LibreOffice Calc, Google Sheets에서 열거나 위 뷰어에 드롭해 확인하세요.',
      downloadOfficial: '공식 시트 다운로드',
      openInApp: '웹 모델 열기',
      allPageLink: 'NYU Stern 전체 공식 목록 보기 (spreadsh.htm)',
      cats: {
        all: '전체',
        dcf: 'FCFF / DCF',
        wacc: 'WACC · 등급',
        converters: 'R&D · 리스',
        options: '옵션 · 부실기업',
        ddm: 'DDM / FCFE',
        corpfin: '기업재무 기타',
      },
    },
    zh: {
      title: '开放电子表格中心与本地导入器',
      subtitle:
        '直连 Damodaran 教授 NYU Stern 官方电子表格 + 100% 浏览器本地解析 .xlsx / .xls / .ods / .csv 文件。',
      uploadTitle: '本地开放电子表格查看器与自动映射',
      uploadSub:
        '拖入任意 .xlsx、.xls、.ods (LibreOffice) 或 .csv 文件（含 Damodaran 官方表格）。完全在本地浏览器解析，不上传至任何服务器。',
      dropCta: '点击选择或拖放电子表格文件 (.xlsx, .xls, .ods, .csv)',
      detectedTitle: '自动识别的估值输入参数',
      applyBtn: '将识别参数应用至 FCFF Ginzu',
      appliedMsg: '已应用至 FCFF Ginzu 模型！',
      noMetrics: '前 80 行未自动检测到标准 Damodaran 输入标签，您仍可在下方浏览全部工作表内容。',
      showingRows: '最多预览前 60 行 × 14 列',
      catalogTitle: 'Damodaran 官方开放电子表格目录 (NYU Stern)',
      catalogSub:
        '直连 pages.stern.nyu.edu/~adamodar/pc/ 官方文件。下载后可在 Excel、LibreOffice Calc、Google Sheets 中打开，或拖入上方本地查看器。',
      downloadOfficial: '下载官方表格',
      openInApp: '打开网页模型',
      allPageLink: '浏览 NYU Stern 完整官方索引 (spreadsh.htm)',
      cats: {
        all: '全部',
        dcf: 'FCFF / DCF',
        wacc: 'WACC 与评级',
        converters: '研发与租赁',
        options: '期权与困境企业',
        ddm: 'DDM / FCFE',
        corpfin: '公司金融其他',
      },
    },
  }[lang];

  const handleFile = async (file: File) => {
    setError(null);
    setAppliedBanner(false);
    try {
      const buf = await file.arrayBuffer();
      const result = parseSpreadsheetBuffer(buf, file.name);
      setParsed(result);
      setActiveSheetIdx(0);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to parse spreadsheet file.');
    }
  };

  const handleApplyDetected = () => {
    if (!parsed) return;
    const patch: Partial<FcffGinzuInput> = {};
    const byKey = new Map(parsed.detectedMetrics.map((m) => [m.key, m.value]));

    const rev = byKey.get('baseRevenues');
    if (rev !== undefined && rev > 0) patch.baseRevenues = rev;

    const ebit = byKey.get('ebit');
    if (ebit !== undefined && rev !== undefined && rev > 0) {
      patch.currentOperatingMargin = ebit / rev;
    }

    const effTax = byKey.get('effectiveTaxRate');
    if (effTax !== undefined) patch.effectiveTaxRate = effTax > 1 ? effTax / 100 : effTax;

    const margTax = byKey.get('marginalTaxRate');
    if (margTax !== undefined) patch.marginalTaxRate = margTax > 1 ? margTax / 100 : margTax;

    const wacc = byKey.get('initialWacc');
    if (wacc !== undefined) patch.initialWacc = wacc > 1 ? wacc / 100 : wacc;

    const rf = byKey.get('riskFreeRate');
    if (rf !== undefined) patch.terminalGrowthRate = rf > 1 ? rf / 100 : rf;

    const cash = byKey.get('cash');
    if (cash !== undefined) patch.cash = cash;

    const debt = byKey.get('totalDebt');
    if (debt !== undefined) patch.totalDebt = debt;

    const shares = byKey.get('sharesOutstanding');
    if (shares !== undefined && shares > 0) patch.sharesOutstanding = shares;

    const price = byKey.get('currentSharePrice');
    if (price !== undefined && price > 0) patch.currentSharePrice = price;

    onApplyFcffPatch(patch);
    setAppliedBanner(true);
    setTimeout(() => onNavigateTab('fcff'), 600);
  };

  const filteredCatalog =
    category === 'all'
      ? OFFICIAL_SPREADSHEETS
      : OFFICIAL_SPREADSHEETS.filter((s) => s.category === category);

  const activeSheet = parsed?.sheets[activeSheetIdx];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">{copy.title}</h2>
          <p className="text-xs text-slate-400">{copy.subtitle}</p>
        </div>
        <a
          href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/spreadsh.htm"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-950/40 px-3 py-1.5 text-xs font-medium text-indigo-300 transition hover:bg-indigo-900/50"
        >
          {copy.allPageLink} <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Section A: Local Spreadsheet Reader & Auto-Mapper */}
      <SectionCard title={copy.uploadTitle} subtitle={copy.uploadSub}>
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const f = e.dataTransfer.files?.[0];
            if (f) handleFile(f);
          }}
          onClick={() => fileInputRef.current?.click()}
          className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-700 bg-slate-950/50 px-6 py-8 text-center transition hover:border-indigo-500/70 hover:bg-slate-900/70"
        >
          <Upload className="h-7 w-7 text-indigo-400" />
          <p className="mt-2 text-sm font-medium text-slate-200">{copy.dropCta}</p>
          <p className="mt-1 text-xs text-slate-500">
            SheetJS · Excel (.xlsx / .xls) · OpenDocument (.ods) · CSV
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls,.ods,.csv"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />
        </div>

        {error && (
          <div className="mt-4 rounded-lg border border-rose-500/40 bg-rose-950/40 p-3 text-xs text-rose-200">
            {error}
          </div>
        )}

        {parsed && (
          <div className="mt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="h-4 w-4 text-emerald-400" />
                <span className="text-sm font-semibold text-white">{parsed.fileName}</span>
                <span className="text-xs text-slate-400">
                  ({parsed.sheetNames.length} sheets)
                </span>
              </div>

              {parsed.detectedMetrics.length > 0 && (
                <button
                  onClick={handleApplyDetected}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-indigo-500"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {appliedBanner ? copy.appliedMsg : copy.applyBtn}
                </button>
              )}
            </div>

            {/* Auto-detected metrics */}
            {parsed.detectedMetrics.length > 0 ? (
              <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/20 p-3.5">
                <div className="mb-2 text-xs font-semibold text-indigo-300">
                  {copy.detectedTitle} ({parsed.detectedMetrics.length})
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                  {parsed.detectedMetrics.map((m) => (
                    <div
                      key={m.key}
                      className="rounded-lg border border-slate-800 bg-slate-950/70 p-2 text-xs"
                    >
                      <div className="truncate text-[11px] text-slate-400">{m.label}</div>
                      <div className="mt-0.5 font-mono font-semibold text-slate-100">
                        {Number.isInteger(m.value) ? m.value.toLocaleString() : m.value.toFixed(4)}
                      </div>
                      <div className="truncate text-[10px] text-slate-500">{m.sheet}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">{copy.noMetrics}</p>
            )}

            {/* Sheet Tabs */}
            <div className="flex flex-wrap gap-1.5">
              {parsed.sheets.map((s, idx) => (
                <button
                  key={s.name}
                  onClick={() => setActiveSheetIdx(idx)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                    activeSheetIdx === idx
                      ? 'border-indigo-500 bg-indigo-500/20 text-indigo-200'
                      : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {s.name} <span className="text-[10px] opacity-70">({s.totalRows}×{s.totalCols})</span>
                </button>
              ))}
            </div>

            {/* Preview Table */}
            {activeSheet && (
              <div>
                <div className="mb-1.5 text-[11px] text-slate-500">{copy.showingRows}</div>
                <div className="max-h-96 overflow-auto rounded-xl border border-slate-800 bg-slate-950/70">
                  <table className="w-full text-left text-xs font-mono tabular-nums">
                    <tbody className="divide-y divide-slate-800/60">
                      {activeSheet.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-800/30">
                          <td className="border-r border-slate-800 bg-slate-900/80 px-2 py-1 text-[10px] text-slate-500">
                            {rIdx + 1}
                          </td>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className="max-w-[200px] truncate border-r border-slate-800/50 px-2.5 py-1 text-slate-300"
                              title={String(cell)}
                            >
                              {cell === '' ? '' : String(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </SectionCard>

      {/* Section B: Verified Official Damodaran Spreadsheets Catalog */}
      <SectionCard title={copy.catalogTitle} subtitle={copy.catalogSub}>
        <div className="mb-4 flex flex-wrap gap-1.5">
          {(Object.keys(copy.cats) as CategoryFilter[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-lg border px-3 py-1 text-xs font-medium transition ${
                category === cat
                  ? 'border-indigo-500 bg-indigo-500/20 text-indigo-200'
                  : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:text-slate-200'
              }`}
            >
              {copy.cats[cat]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filteredCatalog.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition hover:border-slate-700"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-semibold text-slate-100">{item.title[lang]}</h4>
                  <span className="shrink-0 rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-indigo-300">
                    {item.filename}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {item.description[lang]}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-2.5 py-1.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-900/50"
                >
                  <Download className="h-3.5 w-3.5" /> {copy.downloadOfficial}
                </a>
                {item.appTab && (
                  <button
                    onClick={() => onNavigateTab(item.appTab!)}
                    className="inline-flex items-center gap-1 rounded-lg border border-indigo-500/40 bg-indigo-950/40 px-2.5 py-1.5 text-xs font-medium text-indigo-300 transition hover:bg-indigo-900/50"
                  >
                    {copy.openInApp} <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
};
