export interface DdmFcfeInput {
  modelType: 'two-stage' | 'h-model';
  currentEps: number; // ($)
  currentPayoutRatio: number; // e.g., 0.35 (or FCFE/EPS ratio)
  highGrowthRate: number; // e.g., 0.12
  highGrowthYears: number; // e.g., 5
  stableGrowthRate: number; // e.g., 0.04
  stablePayoutRatio: number; // e.g., 0.65
  costOfEquity: number; // e.g., 0.09
  currentSharePrice: number; // ($)
  // For fundamental multiples justification
  roe: number; // e.g., 0.16
  netMargin: number; // e.g., 0.14
}

export interface DdmYearRow {
  year: number;
  eps: number;
  cashFlowPerShare: number;
  pvCashFlow: number;
}

export interface DdmFcfeOutput {
  rows: DdmYearRow[];
  currentCashFlowPerShare: number;
  pvHighGrowth: number;
  terminalValue: number;
  pvTerminalValue: number;
  intrinsicValuePerShare: number;
  upsidePercent: number;
  impliedTrailingPe: number;
  justifiedLeadingPe: number;
  justifiedPb: number;
  justifiedPs: number;
  error?: string;
}

export const DEFAULT_DDM_INPUT: DdmFcfeInput = {
  modelType: 'two-stage',
  currentEps: 6.5,
  currentPayoutRatio: 0.40,
  highGrowthRate: 0.11,
  highGrowthYears: 5,
  stableGrowthRate: 0.04,
  stablePayoutRatio: 0.65,
  costOfEquity: 0.088,
  currentSharePrice: 95,
  roe: 0.15,
  netMargin: 0.14,
};

export function calculateDdmFcfe(input: DdmFcfeInput): DdmFcfeOutput {
  if (input.costOfEquity <= input.stableGrowthRate) {
    return {
      rows: [],
      currentCashFlowPerShare: 0,
      pvHighGrowth: 0,
      terminalValue: 0,
      pvTerminalValue: 0,
      intrinsicValuePerShare: 0,
      upsidePercent: 0,
      impliedTrailingPe: 0,
      justifiedLeadingPe: 0,
      justifiedPb: 0,
      justifiedPs: 0,
      error: 'Cost of Equity must be strictly greater than Stable Growth Rate.',
    };
  }

  const n = Math.max(1, Math.min(20, Math.round(input.highGrowthYears)));
  const currentCashFlowPerShare = input.currentEps * input.currentPayoutRatio;
  const ke = input.costOfEquity;
  const gStable = input.stableGrowthRate;

  let pvHighGrowth = 0;
  let terminalValue = 0;
  let pvTerminalValue = 0;
  let intrinsicValuePerShare = 0;
  const rows: DdmYearRow[] = [];

  if (input.modelType === 'two-stage') {
    let eps = input.currentEps;
    for (let yr = 1; yr <= n; yr++) {
      eps = eps * (1 + input.highGrowthRate);
      const cf = eps * input.currentPayoutRatio;
      const pv = cf / Math.pow(1 + ke, yr);
      pvHighGrowth += pv;
      rows.push({ year: yr, eps, cashFlowPerShare: cf, pvCashFlow: pv });
    }
    const epsTerminal = eps * (1 + gStable);
    const cfTerminal = epsTerminal * input.stablePayoutRatio;
    terminalValue = cfTerminal / (ke - gStable);
    pvTerminalValue = terminalValue / Math.pow(1 + ke, n);
    intrinsicValuePerShare = pvHighGrowth + pvTerminalValue;
  } else {
    // H-Model (linear growth fade over 2H = n years)
    const H = n / 2;
    const d0 = currentCashFlowPerShare;
    const stableComponent = (d0 * (1 + gStable)) / (ke - gStable);
    const highGrowthComponent = (d0 * H * (input.highGrowthRate - gStable)) / (ke - gStable);
    pvTerminalValue = stableComponent;
    pvHighGrowth = highGrowthComponent;
    terminalValue = stableComponent;
    intrinsicValuePerShare = stableComponent + highGrowthComponent;

    // Illustrative year-by-year linear fade path
    let cf = d0;
    let eps = input.currentEps;
    for (let yr = 1; yr <= n; yr++) {
      const gYr =
        input.highGrowthRate - ((input.highGrowthRate - gStable) * (yr - 1)) / Math.max(1, n - 1);
      cf = cf * (1 + gYr);
      eps = eps * (1 + gYr);
      rows.push({
        year: yr,
        eps,
        cashFlowPerShare: cf,
        pvCashFlow: cf / Math.pow(1 + ke, yr),
      });
    }
  }

  const upsidePercent =
    input.currentSharePrice > 0
      ? (intrinsicValuePerShare - input.currentSharePrice) / input.currentSharePrice
      : 0;
  const impliedTrailingPe =
    input.currentEps > 0 ? intrinsicValuePerShare / input.currentEps : 0;

  // Damodaran's Fundamental Multiples (stable-state Gordon growth justification)
  const justifiedLeadingPe = input.stablePayoutRatio / (ke - gStable);
  const justifiedPb = (input.roe - gStable) / (ke - gStable);
  const justifiedPs = (input.netMargin * input.stablePayoutRatio * (1 + gStable)) / (ke - gStable);

  return {
    rows,
    currentCashFlowPerShare,
    pvHighGrowth,
    terminalValue,
    pvTerminalValue,
    intrinsicValuePerShare,
    upsidePercent,
    impliedTrailingPe,
    justifiedLeadingPe,
    justifiedPb,
    justifiedPs,
  };
}
