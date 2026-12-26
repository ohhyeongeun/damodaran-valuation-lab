export type FirmSizeCategory = 'large' | 'small';

export interface RatingBand {
  minCoverage: number;
  maxCoverage: number;
  rating: string;
  spread: number; // e.g., 0.0069 for 0.69%
}

// Damodaran's classic Synthetic Rating lookup tables (illustrative baseline spreads; user-overridable)
export const LARGE_CAP_RATINGS: RatingBand[] = [
  { minCoverage: 8.5, maxCoverage: Infinity, rating: 'AAA', spread: 0.0059 },
  { minCoverage: 6.5, maxCoverage: 8.5, rating: 'AA', spread: 0.0070 },
  { minCoverage: 5.5, maxCoverage: 6.5, rating: 'A+', spread: 0.0092 },
  { minCoverage: 4.25, maxCoverage: 5.5, rating: 'A', spread: 0.0107 },
  { minCoverage: 3.0, maxCoverage: 4.25, rating: 'A-', spread: 0.0121 },
  { minCoverage: 2.5, maxCoverage: 3.0, rating: 'BBB', spread: 0.0147 },
  { minCoverage: 2.25, maxCoverage: 2.5, rating: 'BB+', spread: 0.0174 },
  { minCoverage: 2.0, maxCoverage: 2.25, rating: 'BB', spread: 0.0221 },
  { minCoverage: 1.75, maxCoverage: 2.0, rating: 'B+', spread: 0.0314 },
  { minCoverage: 1.5, maxCoverage: 1.75, rating: 'B', spread: 0.0361 },
  { minCoverage: 1.25, maxCoverage: 1.5, rating: 'B-', spread: 0.0524 },
  { minCoverage: 0.8, maxCoverage: 1.25, rating: 'CCC', spread: 0.0851 },
  { minCoverage: 0.65, maxCoverage: 0.8, rating: 'CC', spread: 0.1178 },
  { minCoverage: 0.2, maxCoverage: 0.65, rating: 'C', spread: 0.1700 },
  { minCoverage: -Infinity, maxCoverage: 0.2, rating: 'D', spread: 0.2000 },
];

export const SMALL_CAP_RATINGS: RatingBand[] = [
  { minCoverage: 12.5, maxCoverage: Infinity, rating: 'AAA', spread: 0.0059 },
  { minCoverage: 9.5, maxCoverage: 12.5, rating: 'AA', spread: 0.0070 },
  { minCoverage: 7.5, maxCoverage: 9.5, rating: 'A+', spread: 0.0092 },
  { minCoverage: 6.0, maxCoverage: 7.5, rating: 'A', spread: 0.0107 },
  { minCoverage: 4.5, maxCoverage: 6.0, rating: 'A-', spread: 0.0121 },
  { minCoverage: 4.0, maxCoverage: 4.5, rating: 'BBB', spread: 0.0147 },
  { minCoverage: 3.5, maxCoverage: 4.0, rating: 'BB+', spread: 0.0174 },
  { minCoverage: 3.0, maxCoverage: 3.5, rating: 'BB', spread: 0.0221 },
  { minCoverage: 2.5, maxCoverage: 3.0, rating: 'B+', spread: 0.0314 },
  { minCoverage: 2.0, maxCoverage: 2.5, rating: 'B', spread: 0.0361 },
  { minCoverage: 1.5, maxCoverage: 2.0, rating: 'B-', spread: 0.0524 },
  { minCoverage: 1.25, maxCoverage: 1.5, rating: 'CCC', spread: 0.0851 },
  { minCoverage: 0.8, maxCoverage: 1.25, rating: 'CC', spread: 0.1178 },
  { minCoverage: 0.5, maxCoverage: 0.8, rating: 'C', spread: 0.1700 },
  { minCoverage: -Infinity, maxCoverage: 0.5, rating: 'D', spread: 0.2000 },
];

export interface WaccInput {
  riskFreeRate: number;
  matureMarketErp: number;
  countryRiskPremium: number;
  unleveredBeta: number;
  marginalTaxRate: number;
  marketCapEquity: number; // ($M)
  bookValueDebt: number; // ($M)
  interestExpense: number; // ($M)
  ebit: number; // ($M)
  avgDebtMaturityYears: number;
  firmSize: FirmSizeCategory;
  countryDefaultSpread: number;
  useCustomSpread: boolean;
  customDefaultSpread: number;
}

export interface WaccOutput {
  interestCoverageRatio: number;
  syntheticRating: string;
  companyDefaultSpread: number;
  preTaxCostOfDebt: number;
  afterTaxCostOfDebt: number;
  marketValueDebt: number;
  debtToEquityRatio: number;
  leveredBeta: number;
  totalErp: number;
  costOfEquity: number;
  equityWeight: number;
  debtWeight: number;
  wacc: number;
}

export const DEFAULT_WACC_INPUT: WaccInput = {
  riskFreeRate: 0.042,
  matureMarketErp: 0.046,
  countryRiskPremium: 0.0,
  unleveredBeta: 1.05,
  marginalTaxRate: 0.25,
  marketCapEquity: 24000,
  bookValueDebt: 4000,
  interestExpense: 180,
  ebit: 1800,
  avgDebtMaturityYears: 5,
  firmSize: 'large',
  countryDefaultSpread: 0.0,
  useCustomSpread: false,
  customDefaultSpread: 0.015,
};

export function lookupSyntheticRating(
  interestCoverage: number,
  firmSize: FirmSizeCategory
): RatingBand {
  const table = firmSize === 'large' ? LARGE_CAP_RATINGS : SMALL_CAP_RATINGS;
  for (const band of table) {
    if (interestCoverage >= band.minCoverage && interestCoverage < band.maxCoverage) {
      return band;
    }
  }
  return table[table.length - 1];
}

export function estimateMarketValueOfDebt(
  bookDebt: number,
  interestExpense: number,
  avgMaturityYears: number,
  preTaxCostOfDebt: number
): number {
  if (bookDebt <= 0) return 0;
  const n = Math.max(0.5, avgMaturityYears);
  const kd = Math.max(0.0001, preTaxCostOfDebt);
  const pvCoupons = interestExpense * ((1 - Math.pow(1 + kd, -n)) / kd);
  const pvPrincipal = bookDebt / Math.pow(1 + kd, n);
  return pvCoupons + pvPrincipal;
}

export function calculateWacc(input: WaccInput): WaccOutput {
  const interestCoverageRatio =
    input.interestExpense > 0
      ? input.ebit / input.interestExpense
      : input.ebit >= 0
      ? 100
      : -100;

  const ratingBand = lookupSyntheticRating(interestCoverageRatio, input.firmSize);
  const companyDefaultSpread = input.useCustomSpread
    ? input.customDefaultSpread
    : ratingBand.spread;

  const preTaxCostOfDebt =
    input.riskFreeRate + input.countryDefaultSpread + companyDefaultSpread;
  const afterTaxCostOfDebt = preTaxCostOfDebt * (1 - input.marginalTaxRate);

  const marketValueDebt = estimateMarketValueOfDebt(
    input.bookValueDebt,
    input.interestExpense,
    input.avgDebtMaturityYears,
    preTaxCostOfDebt
  );

  const safeEquity = Math.max(0.0001, input.marketCapEquity);
  const debtToEquityRatio = marketValueDebt / safeEquity;

  // Hamada / Damodaran bottom-up levered beta
  const leveredBeta =
    input.unleveredBeta * (1 + (1 - input.marginalTaxRate) * debtToEquityRatio);

  const totalErp = input.matureMarketErp + input.countryRiskPremium;
  const costOfEquity = input.riskFreeRate + leveredBeta * totalErp;

  const totalCapital = safeEquity + marketValueDebt;
  const equityWeight = safeEquity / totalCapital;
  const debtWeight = marketValueDebt / totalCapital;

  const wacc = costOfEquity * equityWeight + afterTaxCostOfDebt * debtWeight;

  return {
    interestCoverageRatio,
    syntheticRating: ratingBand.rating,
    companyDefaultSpread,
    preTaxCostOfDebt,
    afterTaxCostOfDebt,
    marketValueDebt,
    debtToEquityRatio,
    leveredBeta,
    totalErp,
    costOfEquity,
    equityWeight,
    debtWeight,
    wacc,
  };
}
