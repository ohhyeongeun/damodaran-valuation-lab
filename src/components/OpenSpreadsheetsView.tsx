import React, { useRef, useState } from 'react';
import {
  AppTabLink,
  OFFICIAL_DATASETS,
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
  Database,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Search,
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
  const [rowSearch, setRowSearch] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [appliedBanner, setAppliedBanner] = useState(false);

  const copy = {
    en: {
      title: 'Open Spreadsheets Hub & Local Importer',
      subtitle:
        'Direct links to Prof. Damodaran’s official NYU Stern spreadsheets + 100% local browser reader for .xlsx, .xls, .ods, and .csv files.',
      uploadTitle: 'Local Open Spreadsheet Reader & Auto-Mapper',
      uploadSub:
        'Drop any .xlsx, .xls, .ods (LibreOffice), or .csv file — including Damodaran’s official spreadsheets. Processed 100% locally in your browser.',
      dropCta: 'Click to select or drop a spreadsheet (.xlsx, .xls, .ods, .csv)',
      detectedTitle: 'Auto-Detected Valuation Inputs',
      applyBtn: 'Apply Detected Inputs to FCFF Ginzu',
      appliedMsg: 'Applied to FCFF Ginzu!',
      noMetrics:
        'No standard Damodaran input labels auto-detected in the first 80 rows — you can still inspect all sheets below.',
      showingRows: 'Showing up to 60 rows × 14 columns',
      catalogTitle: 'Official Damodaran Open Spreadsheets (NYU Stern)',
      catalogSub:
        'Direct links to pages.stern.nyu.edu/~adamodar/pc/. Download from NYU Stern, open in Excel / LibreOffice / Google Sheets, or drop above.',
      downloadOfficial: 'Download Official',
      openInApp: 'Open Web Model',
      allPageLink: 'Full Official Index',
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
      allPageLink: '공식 전체 목록',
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
      allPageLink: '官方完整索引',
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
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#191F28] dark:text-white">
            {copy.title}
          </h2>
          <p className="mt-1 text-[13px] text-[#6B7684] dark:text-[#9EA6B2]">{copy.subtitle}</p>
        </div>
        <a
          href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/spreadsh.htm"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#E8F3FF] px-3.5 py-2 text-[12px] font-bold text-[#1B64DA] transition active:scale-[0.98] hover:bg-[#D4E7FF] dark:bg-[#3182F6]/20 dark:text-[#64A8FF]"
        >
          {copy.allPageLink} <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Section A: Local Spreadsheet Reader */}
      <SectionCard title={copy.uploadTitle} subtitle={copy.uploadSub}>
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const f = e.dataTransfer.files?.[0];
            if (f) handleFile(f);
          }}
          onClick={() => fileInputRef.current?.click()}
          className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D1D6DB] bg-[#F9FAFB] px-6 py-9 text-center transition hover:border-[#3182F6] hover:bg-[#E8F3FF]/40 dark:border-white/15 dark:bg-[#25272C]/70 dark:hover:border-[#3182F6]"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F3FF] text-[#3182F6] dark:bg-[#3182F6]/20">
            <Upload className="h-6 w-6" />
          </div>
          <p className="mt-3 text-[14px] font-bold text-[#191F28] dark:text-white">{copy.dropCta}</p>
          <p className="mt-1 text-[12px] text-[#8B95A1]">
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
          <div className="mt-4 rounded-2xl bg-[#FFECEE] p-3.5 text-[12px] font-semibold text-[#D92B3A]">
            {error}
          </div>
        )}

        {parsed && (
          <div className="mt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F2F4F6] p-4 dark:bg-[#25272C]">
              <div className="flex items-center gap-2.5">
                <FileSpreadsheet className="h-5 w-5 text-[#00B87C]" />
                <span className="text-[14px] font-bold text-[#191F28] dark:text-white">
                  {parsed.fileName}
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#6B7684] dark:bg-white/10 dark:text-[#9EA6B2]">
                  {parsed.sheetNames.length} sheets
                </span>
              </div>

              {parsed.detectedMetrics.length > 0 && (
                <button
                  onClick={handleApplyDetected}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#3182F6] px-4 py-2 text-[12px] font-bold text-white shadow-sm transition active:scale-[0.98] hover:bg-[#1B64DA]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {appliedBanner ? copy.appliedMsg : copy.applyBtn}
                </button>
              )}
            </div>

            {parsed.detectedMetrics.length > 0 ? (
              <div className="rounded-2xl bg-[#E8F3FF]/60 p-4 dark:bg-[#3182F6]/15">
                <div className="mb-2.5 text-[12px] font-bold text-[#1B64DA] dark:text-[#64A8FF]">
                  {copy.detectedTitle} ({parsed.detectedMetrics.length})
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
                  {parsed.detectedMetrics.map((m) => (
                    <div
                      key={m.key}
                      className="rounded-xl bg-white p-3 shadow-sm dark:bg-[#1B1D21]"
                    >
                      <div className="truncate text-[11px] font-medium text-[#6B7684] dark:text-[#9EA6B2]">
                        {m.label}
                      </div>
                      <div className="mt-0.5 text-[14px] font-extrabold tabular-nums text-[#191F28] dark:text-white">
                        {Number.isInteger(m.value) ? m.value.toLocaleString() : m.value.toFixed(4)}
                      </div>
                      <div className="truncate text-[10px] text-[#8B95A1]">{m.sheet}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-[12px] text-[#6B7684]">{copy.noMetrics}</p>
            )}

            <div className="flex flex-wrap gap-1.5">
              {parsed.sheets.map((s, idx) => (
                <button
                  key={s.name}
                  onClick={() => setActiveSheetIdx(idx)}
                  className={`rounded-xl px-3 py-1.5 text-[12px] font-bold transition ${
                    activeSheetIdx === idx
                      ? 'bg-[#3182F6] text-white'
                      : 'bg-[#F2F4F6] text-[#4E5968] hover:text-[#191F28] dark:bg-[#25272C] dark:text-[#9EA6B2]'
                  }`}
                >
                  {s.name}{' '}
                  <span className="text-[10px] opacity-75">
                    ({s.totalRows}×{s.totalCols})
                  </span>
                </button>
              ))}
            </div>

            {activeSheet && (
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] font-medium text-[#8B95A1]">{copy.showingRows}</div>
                  <div className="relative flex items-center">
                    <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#8B95A1]" />
                    <input
                      type="text"
                      value={rowSearch}
                      onChange={(e) => setRowSearch(e.target.value)}
                      placeholder="Filter rows (e.g. Korea, Tech...)"
                      className="rounded-xl bg-[#F2F4F6] py-1.5 pl-8 pr-3 text-[12px] text-[#191F28] outline-none focus:ring-2 focus:ring-[#3182F6]/30 dark:bg-[#25272C] dark:text-white"
                    />
                  </div>
                </div>
                <div className="max-h-96 overflow-auto rounded-2xl border border-[#E5E8EB] bg-white dark:border-white/10 dark:bg-[#17171C]">
                  <table className="w-full text-left text-[12px] tabular-nums">
                    <tbody className="divide-y divide-[#F2F4F6] dark:divide-white/5">
                      {activeSheet.rows
                        .map((row, origIdx) => ({ row, origIdx }))
                        .filter(({ row }) =>
                          !rowSearch.trim()
                            ? true
                            : row.some((cell) =>
                                String(cell).toLowerCase().includes(rowSearch.trim().toLowerCase())
                              )
                        )
                        .map(({ row, origIdx }) => (
                          <tr key={origIdx} className="hover:bg-[#F9FAFB] dark:hover:bg-white/5">
                            <td className="border-r border-[#E5E8EB] bg-[#F2F4F6] px-2.5 py-1.5 text-[10px] font-semibold text-[#8B95A1] dark:border-white/10 dark:bg-[#25272C]">
                              {origIdx + 1}
                            </td>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="max-w-[200px] truncate border-r border-[#F2F4F6] px-2.5 py-1.5 text-[#333D4B] dark:border-white/5 dark:text-[#D1D6DB]"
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

      {/* Section B: Official Damodaran Catalog */}
      <SectionCard title={copy.catalogTitle} subtitle={copy.catalogSub}>
        <div className="mb-5 flex flex-wrap gap-1.5">
          {(Object.keys(copy.cats) as CategoryFilter[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition active:scale-[0.97] ${
                category === cat
                  ? 'bg-[#3182F6] text-white shadow-sm'
                  : 'bg-[#F2F4F6] text-[#4E5968] hover:text-[#191F28] dark:bg-[#25272C] dark:text-[#9EA6B2]'
              }`}
            >
              {copy.cats[cat]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
          {filteredCatalog.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl bg-[#F9FAFB] p-4 transition hover:bg-[#F2F4F6] dark:bg-[#25272C]/70 dark:hover:bg-[#25272C]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-[14px] font-bold text-[#191F28] dark:text-white">
                    {item.title[lang]}
                  </h4>
                  <span className="shrink-0 rounded-lg bg-[#E8F3FF] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1B64DA] dark:bg-[#3182F6]/20 dark:text-[#64A8FF]">
                    {item.filename}
                  </span>
                </div>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[#6B7684] dark:text-[#9EA6B2]">
                  {item.description[lang]}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl bg-[#E6F9F2] px-3 py-1.5 text-[12px] font-bold text-[#008C5F] transition active:scale-[0.98] hover:bg-[#CEF3E6] dark:bg-[#00B87C]/20 dark:text-[#3EE0A8]"
                >
                  <Download className="h-3.5 w-3.5" /> {copy.downloadOfficial}
                </a>
                {item.appTab && (
                  <button
                    onClick={() => onNavigateTab(item.appTab!)}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#E8F3FF] px-3 py-1.5 text-[12px] font-bold text-[#1B64DA] transition active:scale-[0.98] hover:bg-[#D4E7FF] dark:bg-[#3182F6]/20 dark:text-[#64A8FF]"
                  >
                    {copy.openInApp} <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
      {/* Section C: Official Datasets & Korea Public Raw Data Portals */}
      <SectionCard
        title={
          lang === 'ko'
            ? '공식 오픈 데이터셋 & 한국 원시 금융데이터 포털'
            : lang === 'zh'
            ? '官方开放数据集与韩国公开原始金融数据门户'
            : 'Official Open Datasets & Korea Public Raw Data Portals'
        }
        subtitle={
          lang === 'ko'
            ? 'Damodaran 연간 산업/국가 데이터셋(.xlsx/.xls)과 한국 상장사·KRX 옵션·금리 원시 데이터를 직접 내려받아 위 로컬 뷰어에 드롭할 수 있습니다.'
            : lang === 'zh'
            ? '直连 Damodaran 年度行业/国家数据集及韩国官方公开数据（Open DART、KRX、韩国央行 ECOS），下载后可直接拖入上方查看器。'
            : 'Direct links to Damodaran annual datasets (.xlsx/.xls) and official Korean public raw data portals (Open DART, KRX, BOK ECOS, KOFIA).'
        }
      >
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
          {OFFICIAL_DATASETS.map((ds) => (
            <div
              key={ds.id}
              className="flex flex-col justify-between rounded-2xl bg-[#F9FAFB] p-4 transition hover:bg-[#F2F4F6] dark:bg-[#25272C]/70 dark:hover:bg-[#25272C]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Database
                      className={`h-4 w-4 shrink-0 ${
                        ds.source === 'korea_public' ? 'text-[#00B87C]' : 'text-[#3182F6]'
                      }`}
                    />
                    <h4 className="text-[13px] font-bold text-[#191F28] dark:text-white">
                      {ds.title[lang]}
                    </h4>
                  </div>
                  <span
                    className={`shrink-0 rounded-lg px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      ds.source === 'korea_public'
                        ? 'bg-[#E6F9F2] text-[#008C5F] dark:bg-[#00B87C]/20 dark:text-[#3EE0A8]'
                        : 'bg-[#E8F3FF] text-[#1B64DA] dark:bg-[#3182F6]/20 dark:text-[#64A8FF]'
                    }`}
                  >
                    {ds.filenameOrPortal}
                  </span>
                </div>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[#6B7684] dark:text-[#9EA6B2]">
                  {ds.description[lang]}
                </p>
              </div>
              <div className="mt-3.5">
                <a
                  href={ds.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-[12px] font-bold text-[#1B64DA] shadow-sm transition active:scale-[0.98] hover:bg-[#E8F3FF] dark:bg-[#1B1D21] dark:text-[#64A8FF]"
                >
                  {ds.source === 'damodaran' ? (
                    <>
                      <Download className="h-3.5 w-3.5" /> {copy.downloadOfficial}
                    </>
                  ) : (
                    <>
                      {ds.filenameOrPortal} <ExternalLink className="h-3.5 w-3.5" />
                    </>
                  )}
                </a>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
};
