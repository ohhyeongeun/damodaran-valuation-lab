import { Language } from '../i18n/translations';

export interface PortfolioAsset {
  id: string;
  name: string;
  weight: number; // e.g., 0.30 for 30%
  expectedReturn: number; // annual e.g., 0.11
  volatility: number; // annual std dev e.g., 0.24
  beta: number; // market beta e.g., 1.15
}

export interface PortfolioInput {
  presetId: string;
  currency: 'KRW' | 'USD';
  totalCapital: number; // KRW in 만원 (e.g. 10000 = 1억원) or USD in $
  riskFreeRate: number; // e.g. 0.032
  benchmarkReturn: number; // e.g. 0.085
  avgCorrelation: number; // -0.5 to 0.99
  assets: PortfolioAsset[];
}

export interface FrontierPoint {
  volatility: number;
  expectedReturn: number;
  sharpe: number;
}

export interface PortfolioOutput {
  totalWeight: number;
  expectedReturn: number;
  volatility: number;
  weightedAvgVolatility: number;
  diversificationBenefit: number;
  portfolioBeta: number;
  sharpeRatio: number;
  treynorRatio: number;
  jensensAlpha: number;
  var95AnnualPct: number;
  var99AnnualPct: number;
  var95MonthlyPct: number;
  var95AnnualAmount: number;
  var99AnnualAmount: number;
  expectedAnnualProfit: number;
  frontierCurve: FrontierPoint[];
  normalizedAssets: (PortfolioAsset & { normalizedWeight: number; riskContributionPct: number })[];
}

export interface PortfolioPreset {
  id: string;
  name: Record<Language, string>;
  input: PortfolioInput;
}

export const PORTFOLIO_PRESETS: PortfolioPreset[] = [
  {
    id: 'kr_us_balanced',
    name: {
      en: 'KR + US Balanced',
      ko: '한국·미국 균형 포트폴리오',
      zh: '韩美均衡配置',
    },
    input: {
      presetId: 'kr_us_balanced',
      currency: 'KRW',
      totalCapital: 10000, // 1억원 (단위: 만원)
      riskFreeRate: 0.032,
      benchmarkReturn: 0.085,
      avgCorrelation: 0.35,
      assets: [
        { id: '1', name: 'KOSPI 200 ETF', weight: 0.25, expectedReturn: 0.085, volatility: 0.19, beta: 1.0 },
        { id: '2', name: 'S&P 500 ETF', weight: 0.30, expectedReturn: 0.095, volatility: 0.16, beta: 1.0 },
        { id: '3', name: 'NASDAQ 100 Tech', weight: 0.20, expectedReturn: 0.13, volatility: 0.24, beta: 1.25 },
        { id: '4', name: '국고채 10년 (KTB 10Y)', weight: 0.15, expectedReturn: 0.035, volatility: 0.065, beta: 0.1 },
        { id: '5', name: 'Gold / Cash Hedge', weight: 0.10, expectedReturn: 0.045, volatility: 0.12, beta: 0.05 },
      ],
    },
  },
  {
    id: 'us_tech',
    name: {
      en: 'US Growth & AI',
      ko: '미국 테크·AI 성장형',
      zh: '美股科技成长型',
    },
    input: {
      presetId: 'us_tech',
      currency: 'USD',
      totalCapital: 100000, // $100,000
      riskFreeRate: 0.042,
      benchmarkReturn: 0.09,
      avgCorrelation: 0.52,
      assets: [
        { id: '1', name: 'AI Semiconductors', weight: 0.30, expectedReturn: 0.16, volatility: 0.36, beta: 1.55 },
        { id: '2', name: 'Cloud & Software', weight: 0.30, expectedReturn: 0.135, volatility: 0.28, beta: 1.25 },
        { id: '3', name: 'Big Tech Platform', weight: 0.25, expectedReturn: 0.115, volatility: 0.22, beta: 1.12 },
        { id: '4', name: 'US Treasury Bills', weight: 0.15, expectedReturn: 0.042, volatility: 0.02, beta: 0.0 },
      ],
    },
  },
  {
    id: 'kr_valueup',
    name: {
      en: 'Korea Value-Up Dividend',
      ko: '코리아 밸류업·고배당형',
      zh: '韩国 Value-Up 高股息',
    },
    input: {
      presetId: 'kr_valueup',
      currency: 'KRW',
      totalCapital: 10000,
      riskFreeRate: 0.032,
      benchmarkReturn: 0.08,
      avgCorrelation: 0.42,
      assets: [
        { id: '1', name: '국내 금융지주 (은행)', weight: 0.30, expectedReturn: 0.105, volatility: 0.21, beta: 0.92 },
        { id: '2', name: '자동차 · 저PBR 우량주', weight: 0.25, expectedReturn: 0.11, volatility: 0.24, beta: 1.05 },
        { id: '3', name: '반도체 대형주', weight: 0.25, expectedReturn: 0.115, volatility: 0.26, beta: 1.15 },
        { id: '4', name: '국내 단기채 / MMF', weight: 0.20, expectedReturn: 0.034, volatility: 0.015, beta: 0.02 },
      ],
    },
  },
  {
    id: 'all_weather',
    name: {
      en: 'All-Weather Defensive',
      ko: '올웨더 분산 방어형',
      zh: '全天候防御配置',
    },
    input: {
      presetId: 'all_weather',
      currency: 'KRW',
      totalCapital: 10000,
      riskFreeRate: 0.032,
      benchmarkReturn: 0.085,
      avgCorrelation: 0.18,
      assets: [
        { id: '1', name: 'Global Equities', weight: 0.30, expectedReturn: 0.09, volatility: 0.16, beta: 1.0 },
        { id: '2', name: 'Long-Term Treasuries', weight: 0.40, expectedReturn: 0.042, volatility: 0.11, beta: 0.05 },
        { id: '3', name: 'Intermediate Bonds', weight: 0.15, expectedReturn: 0.036, volatility: 0.05, beta: 0.02 },
        { id: '4', name: 'Gold & Commodities', weight: 0.15, expectedReturn: 0.055, volatility: 0.15, beta: 0.1 },
      ],
    },
  },
];

export function calculatePortfolio(input: PortfolioInput): PortfolioOutput {
  const validAssets = input.assets.filter((a) => a.weight > 0);
  const totalWeight = validAssets.reduce((sum, a) => sum + a.weight, 0);
  const safeTotal = totalWeight > 0 ? totalWeight : 1;
  const rho = Math.max(-0.5, Math.min(0.99, input.avgCorrelation));

  const weights = validAssets.map((a) => a.weight / safeTotal);

  const expectedReturn = validAssets.reduce(
    (sum, a, i) => sum + weights[i] * a.expectedReturn,
    0
  );
  const weightedAvgVolatility = validAssets.reduce(
    (sum, a, i) => sum + weights[i] * a.volatility,
    0
  );
  const portfolioBeta = validAssets.reduce((sum, a, i) => sum + weights[i] * a.beta, 0);

  // Portfolio variance with uniform pairwise correlation rho
  let variance = 0;
  const marginalRisk: number[] = new Array(validAssets.length).fill(0);

  for (let i = 0; i < validAssets.length; i++) {
    let covRow = 0;
    for (let j = 0; j < validAssets.length; j++) {
      const corr = i === j ? 1 : rho;
      const cov = corr * validAssets[i].volatility * validAssets[j].volatility;
      variance += weights[i] * weights[j] * cov;
      covRow += weights[j] * cov;
    }
    marginalRisk[i] = weights[i] * covRow;
  }

  const volatility = Math.sqrt(Math.max(0, variance));
  const diversificationBenefit = Math.max(0, weightedAvgVolatility - volatility);

  const sharpeRatio =
    volatility > 1e-6 ? (expectedReturn - input.riskFreeRate) / volatility : 0;
  const treynorRatio =
    Math.abs(portfolioBeta) > 1e-6
      ? (expectedReturn - input.riskFreeRate) / portfolioBeta
      : 0;
  const capmExpected =
    input.riskFreeRate + portfolioBeta * (input.benchmarkReturn - input.riskFreeRate);
  const jensensAlpha = expectedReturn - capmExpected;

  // Parametric Normal VaR (Loss as positive %)
  const var95AnnualPct = Math.max(0, 1.6449 * volatility - expectedReturn);
  const var99AnnualPct = Math.max(0, 2.3263 * volatility - expectedReturn);
  const var95MonthlyPct = Math.max(
    0,
    (1.6449 * volatility) / Math.sqrt(12) - expectedReturn / 12
  );

  const var95AnnualAmount = input.totalCapital * var95AnnualPct;
  const var99AnnualAmount = input.totalCapital * var99AnnualPct;
  const expectedAnnualProfit = input.totalCapital * expectedReturn;

  const normalizedAssets = validAssets.map((a, i) => ({
    ...a,
    normalizedWeight: weights[i],
    riskContributionPct: variance > 1e-9 ? marginalRisk[i] / variance : weights[i],
  }));

  // Illustrative Capital Allocation / Efficient Frontier curve (blend of Rf + risky portfolio & asset extremes)
  const frontierCurve: FrontierPoint[] = [];
  if (validAssets.length > 0) {
    const minVol = Math.min(...validAssets.map((a) => a.volatility), volatility) * 0.85;
    const maxVol = Math.max(...validAssets.map((a) => a.volatility), volatility) * 1.05;
    const steps = 16;
    for (let s = 0; s <= steps; s++) {
      const v = minVol + ((maxVol - minVol) * s) / steps;
      // Capital Market Line / concave frontier approximation anchored at current portfolio
      const r =
        input.riskFreeRate +
        Math.max(0.15, sharpeRatio) * Math.sqrt(Math.max(0.0001, v * Math.max(0.05, volatility)));
      frontierCurve.push({
        volatility: v,
        expectedReturn: r,
        sharpe: v > 1e-6 ? (r - input.riskFreeRate) / v : 0,
      });
    }
  }

  return {
    totalWeight,
    expectedReturn,
    volatility,
    weightedAvgVolatility,
    diversificationBenefit,
    portfolioBeta,
    sharpeRatio,
    treynorRatio,
    jensensAlpha,
    var95AnnualPct,
    var99AnnualPct,
    var95MonthlyPct,
    var95AnnualAmount,
    var99AnnualAmount,
    expectedAnnualProfit,
    frontierCurve,
    normalizedAssets,
  };
}
