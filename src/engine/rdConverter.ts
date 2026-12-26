export interface RdConverterInput {
  amortizableLifeYears: number; // e.g., 5 (integer 2..10)
  currentYearRd: number; // ($M)
  historicalRd: number[]; // index 0 = Year -1, index 1 = Year -2, ...
  reportedOperatingIncome: number; // ($M)
  reportedBookEquity: number; // ($M)
  marginalTaxRate: number; // e.g., 0.25
}

export interface RdScheduleRow {
  yearLabel: string;
  yearsAgo: number;
  rdExpense: number;
  unamortizedPercent: number;
  unamortizedValue: number;
  currentYearAmortization: number;
}

export interface RdConverterOutput {
  schedule: RdScheduleRow[];
  valueOfResearchAsset: number;
  currentYearAmortization: number;
  adjustmentToOperatingIncome: number;
  adjustedOperatingIncome: number;
  adjustedBookEquity: number;
  taxEffectOfRd: number;
}

export const DEFAULT_RD_INPUT: RdConverterInput = {
  amortizableLifeYears: 5,
  currentYearRd: 1200,
  historicalRd: [1050, 920, 810, 720, 640, 550, 480, 410, 360, 300],
  reportedOperatingIncome: 2500,
  reportedBookEquity: 8000,
  marginalTaxRate: 0.25,
};

export function calculateRdCapitalization(input: RdConverterInput): RdConverterOutput {
  const n = Math.max(1, Math.min(10, Math.round(input.amortizableLifeYears)));
  const schedule: RdScheduleRow[] = [];

  // Current year (Year 0): 100% unamortized, 0 amortized this year
  schedule.push({
    yearLabel: 'Current (t = 0)',
    yearsAgo: 0,
    rdExpense: input.currentYearRd,
    unamortizedPercent: 1,
    unamortizedValue: input.currentYearRd,
    currentYearAmortization: 0,
  });

  let valueOfResearchAsset = input.currentYearRd;
  let currentYearAmortization = 0;

  for (let k = 1; k <= n; k++) {
    const rdExp = input.historicalRd[k - 1] ?? 0;
    const unamortizedPercent = Math.max(0, (n - k) / n);
    const unamortizedValue = rdExp * unamortizedPercent;
    const amortization = rdExp / n;

    valueOfResearchAsset += unamortizedValue;
    currentYearAmortization += amortization;

    schedule.push({
      yearLabel: `Year -${k}`,
      yearsAgo: k,
      rdExpense: rdExp,
      unamortizedPercent,
      unamortizedValue,
      currentYearAmortization: amortization,
    });
  }

  const adjustmentToOperatingIncome = input.currentYearRd - currentYearAmortization;
  const adjustedOperatingIncome = input.reportedOperatingIncome + adjustmentToOperatingIncome;
  const adjustedBookEquity = input.reportedBookEquity + valueOfResearchAsset;
  const taxEffectOfRd = adjustmentToOperatingIncome * input.marginalTaxRate;

  return {
    schedule,
    valueOfResearchAsset,
    currentYearAmortization,
    adjustmentToOperatingIncome,
    adjustedOperatingIncome,
    adjustedBookEquity,
    taxEffectOfRd,
  };
}
