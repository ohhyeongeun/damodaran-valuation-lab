export type OptionMode = 'employee' | 'patent' | 'distressed';

export interface OptionInput {
  mode: OptionMode;
  underlyingValue: number; // S (Stock price, PV of cash flows, or Firm Value)
  strikePrice: number; // K (Exercise price, Development cost, or Face value of debt)
  timeToExpiration: number; // T in years
  riskFreeRate: number; // r (annualized)
  volatility: number; // sigma (annualized std dev)
  dividendYield: number; // y (dividend yield or cost of delay)
  // Employee options specific
  sharesOutstanding: number; // Millions
  optionsOutstanding: number; // Millions
  applyDilutionAdjustment: boolean;
}

export interface OptionOutput {
  d1: number;
  d2: number;
  nd1: number;
  nd2: number;
  callValue: number;
  putValue: number;
  intrinsicCall: number;
  timeValueCall: number;
  deltaCall: number;
  gamma: number;
  vega: number; // per 1% change in volatility
  thetaCall: number; // per year
  rhoCall: number; // per 1% change in rate
  // Employee option outputs
  dilutedCallValue: number;
  totalOptionValue: number; // ($M)
  // Distressed equity outputs
  impliedDebtValue: number;
  impliedYieldToMaturity: number;
}

export const DEFAULT_OPTION_INPUTS: Record<OptionMode, OptionInput> = {
  employee: {
    mode: 'employee',
    underlyingValue: 50,
    strikePrice: 45,
    timeToExpiration: 5,
    riskFreeRate: 0.042,
    volatility: 0.35,
    dividendYield: 0.01,
    sharesOutstanding: 200,
    optionsOutstanding: 15,
    applyDilutionAdjustment: true,
  },
  patent: {
    mode: 'patent',
    underlyingValue: 250, // PV of expected cash flows ($M)
    strikePrice: 300, // Development cost ($M)
    timeToExpiration: 12, // Patent life (years)
    riskFreeRate: 0.042,
    volatility: 0.45,
    dividendYield: 1 / 12, // Cost of delay = 1 / patent life
    sharesOutstanding: 1,
    optionsOutstanding: 1,
    applyDilutionAdjustment: false,
  },
  distressed: {
    mode: 'distressed',
    underlyingValue: 800, // Firm Value ($M)
    strikePrice: 1000, // Face Value of Debt ($M)
    timeToExpiration: 4, // Weighted average debt duration (years)
    riskFreeRate: 0.042,
    volatility: 0.40,
    dividendYield: 0.0,
    sharesOutstanding: 50,
    optionsOutstanding: 0,
    applyDilutionAdjustment: false,
  },
};

// Standard Normal PDF
export function normPdf(x: number): number {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

// Standard Normal CDF (Abramowitz & Stegun 7.1.26, max error < 1.5e-7)
export function normCdf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const absX = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * absX);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const erf = 1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-absX * absX);
  return 0.5 * (1 + sign * erf);
}

function blackScholesCore(
  S: number,
  K: number,
  T: number,
  r: number,
  sigma: number,
  y: number
) {
  const safeS = Math.max(1e-9, S);
  const safeK = Math.max(1e-9, K);
  const safeT = Math.max(1e-6, T);
  const safeSigma = Math.max(1e-6, sigma);

  const sqrtT = Math.sqrt(safeT);
  const d1 =
    (Math.log(safeS / safeK) + (r - y + 0.5 * safeSigma * safeSigma) * safeT) /
    (safeSigma * sqrtT);
  const d2 = d1 - safeSigma * sqrtT;

  const nd1 = normCdf(d1);
  const nd2 = normCdf(d2);
  const nNegD1 = normCdf(-d1);
  const nNegD2 = normCdf(-d2);
  const pdfD1 = normPdf(d1);

  const expNegYT = Math.exp(-y * safeT);
  const expNegRT = Math.exp(-r * safeT);

  const callValue = Math.max(0, safeS * expNegYT * nd1 - safeK * expNegRT * nd2);
  const putValue = Math.max(0, safeK * expNegRT * nNegD2 - safeS * expNegYT * nNegD1);

  const deltaCall = expNegYT * nd1;
  const gamma = (expNegYT * pdfD1) / (safeS * safeSigma * sqrtT);
  const vega = (safeS * expNegYT * pdfD1 * sqrtT) / 100;
  const thetaCall =
    -(safeS * expNegYT * pdfD1 * safeSigma) / (2 * sqrtT) -
    r * safeK * expNegRT * nd2 +
    y * safeS * expNegYT * nd1;
  const rhoCall = (safeK * safeT * expNegRT * nd2) / 100;

  return { d1, d2, nd1, nd2, callValue, putValue, deltaCall, gamma, vega, thetaCall, rhoCall };
}

export function calculateOptionValuation(input: OptionInput): OptionOutput {
  const base = blackScholesCore(
    input.underlyingValue,
    input.strikePrice,
    input.timeToExpiration,
    input.riskFreeRate,
    input.volatility,
    input.dividendYield
  );

  // Damodaran's warrant/employee-option dilution adjustment (fixed-point iteration)
  let dilutedCallValue = base.callValue;
  if (
    input.mode === 'employee' &&
    input.applyDilutionAdjustment &&
    input.sharesOutstanding > 0 &&
    input.optionsOutstanding > 0
  ) {
    const N = input.sharesOutstanding;
    const M = input.optionsOutstanding;
    let w = base.callValue;
    for (let iter = 0; iter < 30; iter++) {
      const adjustedS = (input.underlyingValue * N + w * M) / (N + M);
      const next = blackScholesCore(
        adjustedS,
        input.strikePrice,
        input.timeToExpiration,
        input.riskFreeRate,
        input.volatility,
        input.dividendYield
      );
      if (Math.abs(next.callValue - w) < 1e-6) {
        w = next.callValue;
        break;
      }
      w = next.callValue;
    }
    dilutedCallValue = w;
  }

  const totalOptionValue =
    input.mode === 'employee'
      ? (input.applyDilutionAdjustment ? dilutedCallValue : base.callValue) *
        input.optionsOutstanding
      : base.callValue;

  const intrinsicCall = Math.max(0, input.underlyingValue - input.strikePrice);
  const timeValueCall = Math.max(0, base.callValue - intrinsicCall);

  // Distressed firm: Debt Value = Firm Value - Equity (Call) Value
  const impliedDebtValue = Math.max(0, input.underlyingValue - base.callValue);
  const impliedYieldToMaturity =
    impliedDebtValue > 0 && input.timeToExpiration > 0
      ? Math.pow(input.strikePrice / impliedDebtValue, 1 / input.timeToExpiration) - 1
      : 0;

  return {
    ...base,
    intrinsicCall,
    timeValueCall,
    dilutedCallValue,
    totalOptionValue,
    impliedDebtValue,
    impliedYieldToMaturity,
  };
}
