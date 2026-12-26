export interface FcffGinzuInput {
  companyName: string;
  baseRevenues: number; // Base year revenue ($M)
  currentOperatingMargin: number; // e.g., 0.22 for 22%
  targetOperatingMargin: number; // e.g., 0.25 for 25%
  yearsToTargetMargin: number; // 1 to 10
  revenueGrowthYr1To5: number; // e.g., 0.12 for 12%
  terminalGrowthRate: number; // e.g., 0.04 for 4% (typically <= risk-free rate)
  effectiveTaxRate: number; // e.g., 0.18
  marginalTaxRate: number; // e.g., 0.25
  salesToCapitalRatio: number; // e.g., 2.0
  initialWacc: number; // e.g., 0.09
  terminalWacc: number; // e.g., 0.08
  terminalRoic: number; // e.g., 0.12 (or = terminalWacc)
  cash: number; // ($M)
  totalDebt: number; // ($M)
  minorityInterests: number; // ($M)
  nonOperatingAssets: number; // ($M)
  valueOfOptions: number; // ($M)
  sharesOutstanding: number; // Millions
  currentSharePrice: number; // ($)
  probabilityOfFailure: number; // 0 to 1
  distressProceedsPercent: number; // % of operating value recovered in distress
}

export interface FcffYearRow {
  year: number | 'Terminal';
  revenueGrowth: number;
  revenue: number;
  operatingMargin: number;
  ebit: number;
  taxRate: number;
  ebitAfterTax: number;
  reinvestment: number;
  fcff: number;
  wacc: number;
  discountFactor: number;
  pvFcff: number;
}

export interface FcffGinzuOutput {
  rows: FcffYearRow[];
  terminalRow: FcffYearRow;
  pvExplicitFcff: number;
  terminalValue: number;
  pvTerminalValue: number;
  valueOfOperatingAssets: number;
  adjustedOperatingAssets: number;
  equityValue: number;
  equityValueInCommonStock: number;
  valuePerShare: number;
  upsidePercent: number;
  impliedTerminalReinvestmentRate: number;
  terminalValueShareOfEv: number;
  error?: string;
}

export const DEFAULT_FCFF_INPUT: FcffGinzuInput = {
  companyName: 'Sample Tech Corp',
  baseRevenues: 10000,
  currentOperatingMargin: 0.20,
  targetOperatingMargin: 0.24,
  yearsToTargetMargin: 5,
  revenueGrowthYr1To5: 0.12,
  terminalGrowthRate: 0.04,
  effectiveTaxRate: 0.18,
  marginalTaxRate: 0.25,
  salesToCapitalRatio: 2.0,
  initialWacc: 0.09,
  terminalWacc: 0.08,
  terminalRoic: 0.10,
  cash: 1500,
  totalDebt: 2000,
  minorityInterests: 0,
  nonOperatingAssets: 0,
  valueOfOptions: 150,
  sharesOutstanding: 200,
  currentSharePrice: 120,
  probabilityOfFailure: 0,
  distressProceedsPercent: 0.5,
};

export function calculateFcffGinzu(input: FcffGinzuInput): FcffGinzuOutput {
  const safeSalesToCap = Math.max(0.05, input.salesToCapitalRatio);
  const safeTerminalRoic = Math.max(0.001, input.terminalRoic);
  const safeShares = Math.max(0.0001, input.sharesOutstanding);
  const marginSteps = Math.max(1, Math.min(10, Math.round(input.yearsToTargetMargin)));

  if (input.terminalWacc <= input.terminalGrowthRate) {
    return {
      rows: [],
      terminalRow: {
        year: 'Terminal',
        revenueGrowth: input.terminalGrowthRate,
        revenue: 0,
        operatingMargin: input.targetOperatingMargin,
        ebit: 0,
        taxRate: input.marginalTaxRate,
        ebitAfterTax: 0,
        reinvestment: 0,
        fcff: 0,
        wacc: input.terminalWacc,
        discountFactor: 0,
        pvFcff: 0,
      },
      pvExplicitFcff: 0,
      terminalValue: 0,
      pvTerminalValue: 0,
      valueOfOperatingAssets: 0,
      adjustedOperatingAssets: 0,
      equityValue: 0,
      equityValueInCommonStock: 0,
      valuePerShare: 0,
      upsidePercent: 0,
      impliedTerminalReinvestmentRate: 0,
      terminalValueShareOfEv: 0,
      error: 'Terminal WACC must be strictly greater than Terminal Growth Rate.',
    };
  }

  const rows: FcffYearRow[] = [];
  let prevRevenue = input.baseRevenues;
  let cumDiscountFactor = 1;
  let pvExplicitFcff = 0;

  for (let yr = 1; yr <= 10; yr++) {
    // Growth rate: constant Y1-Y5, linear fade Y6-Y10 to terminalGrowthRate
    const revenueGrowth =
      yr <= 5
        ? input.revenueGrowthYr1To5
        : input.revenueGrowthYr1To5 -
          ((input.revenueGrowthYr1To5 - input.terminalGrowthRate) * (yr - 5)) / 5;

    const revenue = prevRevenue * (1 + revenueGrowth);

    // Operating margin: linear convergence over yearsToTargetMargin
    const operatingMargin =
      yr <= marginSteps
        ? input.currentOperatingMargin +
          ((input.targetOperatingMargin - input.currentOperatingMargin) * yr) / marginSteps
        : input.targetOperatingMargin;

    const ebit = revenue * operatingMargin;

    // Tax rate: effectiveTaxRate Y1-Y5, linear fade Y6-Y10 to marginalTaxRate
    const taxRate =
      yr <= 5
        ? input.effectiveTaxRate
        : input.effectiveTaxRate +
          ((input.marginalTaxRate - input.effectiveTaxRate) * (yr - 5)) / 5;

    const ebitAfterTax = ebit > 0 ? ebit * (1 - taxRate) : ebit;

    // Reinvestment driven by revenue change / Sales-to-Capital ratio
    const revenueChange = revenue - prevRevenue;
    const reinvestment = revenueChange > 0 ? revenueChange / safeSalesToCap : 0;

    const fcff = ebitAfterTax - reinvestment;

    // WACC: initialWacc Y1-Y5, linear fade Y6-Y10 to terminalWacc
    const wacc =
      yr <= 5
        ? input.initialWacc
        : input.initialWacc + ((input.terminalWacc - input.initialWacc) * (yr - 5)) / 5;

    cumDiscountFactor = cumDiscountFactor / (1 + wacc);
    const pvFcff = fcff * cumDiscountFactor;
    pvExplicitFcff += pvFcff;

    rows.push({
      year: yr,
      revenueGrowth,
      revenue,
      operatingMargin,
      ebit,
      taxRate,
      ebitAfterTax,
      reinvestment,
      fcff,
      wacc,
      discountFactor: cumDiscountFactor,
      pvFcff,
    });

    prevRevenue = revenue;
  }

  // Terminal Year (Year 11)
  const termRevenue = prevRevenue * (1 + input.terminalGrowthRate);
  const termEbit = termRevenue * input.targetOperatingMargin;
  const termEbitAfterTax = termEbit * (1 - input.marginalTaxRate);
  const impliedTerminalReinvestmentRate =
    input.terminalGrowthRate > 0 ? input.terminalGrowthRate / safeTerminalRoic : 0;
  const termReinvestment = termEbitAfterTax * impliedTerminalReinvestmentRate;
  const termFcff = termEbitAfterTax - termReinvestment;

  const terminalValue = termFcff / (input.terminalWacc - input.terminalGrowthRate);
  const pvTerminalValue = terminalValue * cumDiscountFactor;

  const terminalRow: FcffYearRow = {
    year: 'Terminal',
    revenueGrowth: input.terminalGrowthRate,
    revenue: termRevenue,
    operatingMargin: input.targetOperatingMargin,
    ebit: termEbit,
    taxRate: input.marginalTaxRate,
    ebitAfterTax: termEbitAfterTax,
    reinvestment: termReinvestment,
    fcff: termFcff,
    wacc: input.terminalWacc,
    discountFactor: cumDiscountFactor,
    pvFcff: pvTerminalValue,
  };

  const valueOfOperatingAssets = pvExplicitFcff + pvTerminalValue;
  const pFail = Math.max(0, Math.min(1, input.probabilityOfFailure));
  const distressValue = valueOfOperatingAssets * Math.max(0, Math.min(1, input.distressProceedsPercent));
  const adjustedOperatingAssets =
    valueOfOperatingAssets * (1 - pFail) + distressValue * pFail;

  const equityValue =
    adjustedOperatingAssets -
    input.totalDebt -
    input.minorityInterests +
    input.cash +
    input.nonOperatingAssets;

  const equityValueInCommonStock = equityValue - input.valueOfOptions;
  const valuePerShare = equityValueInCommonStock / safeShares;
  const upsidePercent =
    input.currentSharePrice > 0
      ? (valuePerShare - input.currentSharePrice) / input.currentSharePrice
      : 0;

  const terminalValueShareOfEv =
    valueOfOperatingAssets !== 0 ? pvTerminalValue / valueOfOperatingAssets : 0;

  return {
    rows,
    terminalRow,
    pvExplicitFcff,
    terminalValue,
    pvTerminalValue,
    valueOfOperatingAssets,
    adjustedOperatingAssets,
    equityValue,
    equityValueInCommonStock,
    valuePerShare,
    upsidePercent,
    impliedTerminalReinvestmentRate,
    terminalValueShareOfEv,
  };
}

export interface SensitivityCell {
  wacc: number;
  growth: number;
  valuePerShare: number;
}

export function buildFcffSensitivity(
  input: FcffGinzuInput,
  waccOffsets = [-0.01, -0.005, 0, 0.005, 0.01],
  growthOffsets = [-0.01, -0.005, 0, 0.005, 0.01]
): { waccs: number[]; growths: number[]; matrix: (number | null)[][] } {
  const waccs = waccOffsets.map((d) => Math.max(0.01, input.terminalWacc + d));
  const growths = growthOffsets.map((d) => input.terminalGrowthRate + d);

  const matrix = waccs.map((w) =>
    growths.map((g) => {
      if (w <= g) return null;
      const res = calculateFcffGinzu({
        ...input,
        terminalWacc: w,
        initialWacc: Math.max(0.01, input.initialWacc + (w - input.terminalWacc)),
        terminalGrowthRate: g,
      });
      return res.error ? null : res.valuePerShare;
    })
  );

  return { waccs, growths, matrix };
}
