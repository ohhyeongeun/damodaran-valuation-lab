import * as XLSX from 'xlsx';
import { Language } from '../i18n/translations';

export type AppTabLink = 'fcff' | 'wacc' | 'rd' | 'lease' | 'options' | 'ddm';

export interface OfficialSpreadsheet {
  id: string;
  filename: string;
  url: string;
  category: 'dcf' | 'wacc' | 'converters' | 'options' | 'ddm' | 'corpfin';
  appTab?: AppTabLink;
  title: Record<Language, string>;
  description: Record<Language, string>;
}

export const OFFICIAL_SPREADSHEETS: OfficialSpreadsheet[] = [
  {
    id: 'fcffginzu',
    filename: 'fcffginzu.xlsx',
    url: 'https://pages.stern.nyu.edu/~adamodar/pc/fcffginzu.xlsx',
    category: 'dcf',
    appTab: 'fcff',
    title: {
      en: 'FCFF Ginzu (All-in-One DCF)',
      ko: 'FCFF Ginzu (올인원 DCF)',
      zh: 'FCFF Ginzu (全能 DCF 估值表)',
    },
    description: {
      en: 'Comprehensive 10-year FCFF valuation model combining ratings, R&D/lease converters, and bottom-up beta.',
      ko: '합성 신용등급, R&D·리스 변환기, 상향식 베타를 통합한 10년 FCFF 종합 가치평가 모델.',
      zh: '集成合成评级、研发/租赁转换器与自下而上 Beta 的 10 年期 FCFF 综合估值模型。',
    },
  },
  {
    id: 'fcffsimpleginzu',
    filename: 'fcffsimpleginzu.xlsx',
    url: 'https://pages.stern.nyu.edu/~adamodar/pc/fcffsimpleginzu.xlsx',
    category: 'dcf',
    appTab: 'fcff',
    title: {
      en: 'FCFF Simple Ginzu',
      ko: 'FCFF 심플 Ginzu',
      zh: 'FCFF 简化版 Ginzu',
    },
    description: {
      en: 'Streamlined version of the FCFF Ginzu valuation model for quick intrinsic value estimation.',
      ko: '빠른 내재가치 추정을 위한 경량 버전 FCFF Ginzu 밸류에이션 모델.',
      zh: '用于快速估算内在价值的简化版 FCFF Ginzu 估值模型。',
    },
  },
  {
    id: 'wacccalc',
    filename: 'wacccalc.xls',
    url: 'https://pages.stern.nyu.edu/~adamodar/pc/wacccalc.xls',
    category: 'wacc',
    appTab: 'wacc',
    title: {
      en: 'WACC / Cost of Capital Calculator',
      ko: 'WACC / 자본비용 계산기',
      zh: 'WACC / 资本成本计算表',
    },
    description: {
      en: 'Estimates cost of equity, market value of debt, and weighted average cost of capital.',
      ko: '자기자본비용, 부채 시장가치, 가중평균자본비용(WACC)을 추정합니다.',
      zh: '估算股权资本成本、债务市场价值与加权平均资本成本。',
    },
  },
  {
    id: 'ratings',
    filename: 'ratings.xls',
    url: 'https://pages.stern.nyu.edu/~adamodar/pc/ratings.xls',
    category: 'wacc',
    appTab: 'wacc',
    title: {
      en: 'Synthetic Credit Rating Estimator',
      ko: '합성 신용등급 추정기',
      zh: '合成信用评级估算表',
    },
    description: {
      en: 'Maps interest coverage ratio to synthetic bond ratings and default spreads.',
      ko: '이자보상배율을 기반으로 합성 신용등급과 부도 스프레드를 산출합니다.',
      zh: '基于利息覆盖倍数映射合成信用评级与违约利差。',
    },
  },
  {
    id: 'levbeta',
    filename: 'levbeta.xls',
    url: 'https://pages.stern.nyu.edu/~adamodar/pc/levbeta.xls',
    category: 'wacc',
    appTab: 'wacc',
    title: {
      en: 'Bottom-Up Levered Beta',
      ko: '상향식 레버드 베타',
      zh: '自下而上杠杆 Beta',
    },
    description: {
      en: 'Computes levered beta from industry unlevered beta, tax rate, and debt-to-equity ratio.',
      ko: '업종 언레버드 베타, 법인세율, 부채비율로 기업 레버드 베타를 산출합니다.',
      zh: '根据行业无杠杆 Beta、税率及负债权益比计算杠杆 Beta。',
    },
  },
  {
    id: 'rdconv',
    filename: 'R&DConv.xls',
    url: 'https://pages.stern.nyu.edu/~adamodar/pc/R&DConv.xls',
    category: 'converters',
    appTab: 'rd',
    title: {
      en: 'R&D Expense Capitalization Converter',
      ko: 'R&D 비용 자산화 변환기',
      zh: '研发费用资本化转换表',
    },
    description: {
      en: 'Capitalizes historical R&D expenses to compute research asset value and adjusted EBIT.',
      ko: '과거 R&D 비용을 자산화하여 연구자산 가치와 조정 영업이익을 산출합니다.',
      zh: '将历史研发支出资本化，计算研发资产价值与调整后营业利润。',
    },
  },
  {
    id: 'oplease',
    filename: 'oplease.xls',
    url: 'https://pages.stern.nyu.edu/~adamodar/pc/oplease.xls',
    category: 'converters',
    appTab: 'lease',
    title: {
      en: 'Operating Lease Converter',
      ko: '운용리스 부채화 변환기',
      zh: '经营租赁转债务转换表',
    },
    description: {
      en: 'Converts operating lease commitments into debt value and restates operating income.',
      ko: '미래 운용리스 약정을 부채가치로 할인하고 영업이익을 재산정합니다.',
      zh: '将未来经营租赁承诺折现为债务价值并重述营业利润。',
    },
  },
  {
    id: 'employeeoption',
    filename: 'employeeoption.xls',
    url: 'https://pages.stern.nyu.edu/~adamodar/pc/employeeoption.xls',
    category: 'options',
    appTab: 'options',
    title: {
      en: 'Employee Stock Option Valuation',
      ko: '임직원 스톡옵션 가치평가',
      zh: '员工股票期权估值表',
    },
    description: {
      en: 'Black-Scholes-Merton model with dilution adjustment for employee stock options.',
      ko: '희석 효과를 반영한 블랙-숄즈-머튼 기반 임직원 스톡옵션 평가 모델.',
      zh: '含稀释效应调整的 Black-Scholes-Merton 员工期权估值模型。',
    },
  },
  {
    id: 'distress',
    filename: 'distress.xls',
    url: 'https://pages.stern.nyu.edu/~adamodar/pc/distress.xls',
    category: 'options',
    appTab: 'options',
    title: {
      en: 'Distressed Firm Equity as Call Option',
      ko: '부실기업 자본 콜옵션 평가',
      zh: '困境企业股权看涨期权模型',
    },
    description: {
      en: 'Values equity in distressed firms as a call option on total firm assets.',
      ko: '재무적 곤경 기업의 자기자본을 기업 자산에 대한 콜옵션으로 평가합니다.',
      zh: '将财务困境企业的股权视为对公司总资产的看涨期权进行估值。',
    },
  },
  {
    id: 'divginzu',
    filename: 'divginzu.xls',
    url: 'https://pages.stern.nyu.edu/~adamodar/pc/divginzu.xls',
    category: 'ddm',
    appTab: 'ddm',
    title: {
      en: 'Dividend Discount Ginzu (DDM)',
      ko: '배당할인모형 Ginzu (DDM)',
      zh: '股利贴现 Ginzu 模型 (DDM)',
    },
    description: {
      en: 'Multi-stage dividend discount model tailored for financial service and mature firms.',
      ko: '금융사 및 성숙 배당기업에 적합한 다단계 배당할인모형.',
      zh: '适用于金融服务及成熟派息企业的多阶段股利贴现模型。',
    },
  },
  {
    id: 'fcfeginzu',
    filename: 'fcfeginzu.xls',
    url: 'https://pages.stern.nyu.edu/~adamodar/pc/fcfeginzu.xls',
    category: 'ddm',
    appTab: 'ddm',
    title: {
      en: 'FCFE Ginzu Model',
      ko: 'FCFE Ginzu 주주현금흐름 모델',
      zh: 'FCFE Ginzu 股权自由现金流模型',
    },
    description: {
      en: 'Comprehensive Free Cash Flow to Equity valuation model.',
      ko: '주주잉여현금흐름(FCFE) 기반 종합 주식가치평가 모델.',
      zh: '综合股权自由现金流 (FCFE) 估值模型。',
    },
  },
  {
    id: 'implprem',
    filename: 'implprem.xls',
    url: 'https://pages.stern.nyu.edu/~adamodar/pc/implprem.xls',
    category: 'corpfin',
    title: {
      en: 'Implied Equity Risk Premium',
      ko: '내재 주식위험프리미엄 (Implied ERP)',
      zh: '隐含股权风险溢价 (Implied ERP)',
    },
    description: {
      en: 'Back-solves the forward-looking equity risk premium from index level and cash flows.',
      ko: '시장 지수 수준과 기대 현금흐름으로부터 선행 주식위험프리미엄을 역산합니다.',
      zh: '从市场指数水平与预期现金流反推前瞻性股权风险溢价。',
    },
  },
  {
    id: 'capstru',
    filename: 'capstru.xlsx',
    url: 'https://pages.stern.nyu.edu/~adamodar/pc/capstru.xlsx',
    category: 'corpfin',
    title: {
      en: 'Optimal Capital Structure',
      ko: '최적 자본구조 분석',
      zh: '最优资本结构分析表',
    },
    description: {
      en: 'Finds the debt ratio that minimizes WACC and maximizes firm value.',
      ko: 'WACC를 최소화하고 기업가치를 극대화하는 최적 부채비율을 탐색합니다.',
      zh: '寻找使 WACC 最小化、企业价值最大化的最优负债比率。',
    },
  },
  {
    id: 'synergy',
    filename: 'synergyvaluation.xls',
    url: 'https://pages.stern.nyu.edu/~adamodar/pc/synergyvaluation.xls',
    category: 'corpfin',
    title: {
      en: 'M&A Synergy Valuation',
      ko: 'M&A 시너지 가치평가',
      zh: '并购协同效应估值表',
    },
    description: {
      en: 'Values operating and financial synergy in mergers and acquisitions.',
      ko: '인수합병(M&A)에서의 영업·재무 시너지 가치를 정량적으로 평가합니다.',
      zh: '定量评估企业并购中的经营协同与财务协同价值。',
    },
  },
  {
    id: 'guide',
    filename: 'SpreadsheetGuide.xls',
    url: 'https://pages.stern.nyu.edu/~adamodar/pc/SpreadsheetGuide.xls',
    category: 'corpfin',
    title: {
      en: 'Damodaran Spreadsheet Guide',
      ko: '다모다란 스프레드시트 선택 가이드',
      zh: '达摩达兰电子表格选用指南',
    },
    description: {
      en: 'Official index and decision tree for choosing the right Damodaran spreadsheet.',
      ko: '기업 특성에 맞는 최적의 다모다란 스프레드시트를 선택하는 공식 가이드.',
      zh: '根据企业特征选择合适达摩达兰估值表的官方指南。',
    },
  },
];

export interface SheetExportSpec {
  sheetName: string;
  rows: (string | number | boolean | null)[][];
}

export function exportWorkbook(
  filenameBase: string,
  sheets: SheetExportSpec[],
  format: 'xlsx' | 'ods' | 'csv'
): void {
  const wb = XLSX.utils.book_new();
  for (const s of sheets) {
    const ws = XLSX.utils.aoa_to_sheet(s.rows);
    const safeName = s.sheetName.slice(0, 31).replace(/[\\/?*[\]:]/g, '_');
    XLSX.utils.book_append_sheet(wb, ws, safeName);
  }
  const bookType: XLSX.BookType = format === 'ods' ? 'ods' : format === 'csv' ? 'csv' : 'xlsx';
  XLSX.writeFile(wb, `${filenameBase}.${format}`, { bookType });
}

export function buildTsvFromRows(rows: (string | number | boolean | null)[][]): string {
  return rows
    .map((r) =>
      r
        .map((cell) => {
          if (cell === null || cell === undefined) return '';
          return String(cell).replace(/\t/g, ' ').replace(/\r?\n/g, ' ');
        })
        .join('\t')
    )
    .join('\n');
}

export interface ParsedSheetPreview {
  name: string;
  totalRows: number;
  totalCols: number;
  rows: (string | number)[][];
}

export interface DetectedMetric {
  key: string;
  label: string;
  sheet: string;
  value: number;
}

export interface ParsedWorkbookResult {
  fileName: string;
  sheetNames: string[];
  sheets: ParsedSheetPreview[];
  detectedMetrics: DetectedMetric[];
}

const METRIC_PATTERNS: { key: string; label: string; regex: RegExp }[] = [
  { key: 'baseRevenues', label: 'Revenues', regex: /\brevenues?\b|sales\s*\(base|매출/i },
  { key: 'ebit', label: 'Operating Income (EBIT)', regex: /operating\s+income|ebit\b|영업이익/i },
  { key: 'effectiveTaxRate', label: 'Effective Tax Rate', regex: /effective\s+tax\s+rate|유효.*세율/i },
  { key: 'marginalTaxRate', label: 'Marginal Tax Rate', regex: /marginal\s+tax\s+rate|한계.*세율/i },
  { key: 'initialWacc', label: 'Cost of Capital (WACC)', regex: /cost\s+of\s+capital|initial\s+wacc|가중평균자본비용/i },
  { key: 'riskFreeRate', label: 'Risk-Free Rate', regex: /riskfree\s+rate|risk-free\s+rate|무위험/i },
  { key: 'cash', label: 'Cash & Marketable Sec.', regex: /\bcash\b.*marketable|^cash$|현금/i },
  { key: 'totalDebt', label: 'Total Debt', regex: /book\s+value\s+of\s+debt|total\s+debt|총부채/i },
  { key: 'sharesOutstanding', label: 'Shares Outstanding', regex: /number\s+of\s+shares|shares\s+outstanding|발행주식/i },
  { key: 'currentSharePrice', label: 'Current Share Price', regex: /current\s+stock\s+price|share\s+price|현재\s*주가/i },
];

export function parseSpreadsheetBuffer(
  buffer: ArrayBuffer,
  fileName: string
): ParsedWorkbookResult {
  const wb = XLSX.read(buffer, { type: 'array' });
  const sheets: ParsedSheetPreview[] = [];
  const detectedMetrics: DetectedMetric[] = [];
  const seenKeys = new Set<string>();

  for (const name of wb.SheetNames) {
    const ws = wb.Sheets[name];
    const aoa = XLSX.utils.sheet_to_json<(string | number | boolean | null)[]>(ws, {
      header: 1,
      defval: '',
    });

    const totalRows = aoa.length;
    const totalCols = aoa.reduce((m, r) => Math.max(m, r.length), 0);

    // Preview up to 60 rows x 14 cols
    const previewRows = aoa.slice(0, 60).map((row) =>
      row.slice(0, 14).map((cell) => {
        if (typeof cell === 'number') {
          return Number.isInteger(cell) ? cell : Number(cell.toFixed(4));
        }
        return cell === null || cell === undefined ? '' : String(cell);
      })
    );

    sheets.push({ name, totalRows, totalCols, rows: previewRows });

    // Scan first 80 rows for known Damodaran input labels + adjacent numeric cell
    for (let r = 0; r < Math.min(80, aoa.length); r++) {
      const row = aoa[r];
      if (!row) continue;
      for (let c = 0; c < Math.min(6, row.length); c++) {
        const rawCell = row[c];
        const text = typeof rawCell === 'string' ? rawCell.trim() : '';
        if (!text || text.length > 60) continue;

        for (const pat of METRIC_PATTERNS) {
          if (seenKeys.has(pat.key)) continue;
          if (pat.regex.test(text)) {
            // Find first finite numeric cell to the right in the same row
            for (let k = c + 1; k < Math.min(c + 5, row.length); k++) {
              const candidate = row[k];
              if (typeof candidate === 'number' && Number.isFinite(candidate)) {
                seenKeys.add(pat.key);
                detectedMetrics.push({
                  key: pat.key,
                  label: pat.label,
                  sheet: name,
                  value: candidate,
                });
                break;
              }
            }
          }
        }
      }
    }
  }

  return {
    fileName,
    sheetNames: wb.SheetNames,
    sheets,
    detectedMetrics,
  };
}
