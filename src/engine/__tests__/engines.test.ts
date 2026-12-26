import { describe, it, expect } from 'vitest';
import { calculateFcffGinzu, DEFAULT_FCFF_INPUT, buildFcffSensitivity } from '../fcffGinzu';
import { calculateWacc, DEFAULT_WACC_INPUT, lookupSyntheticRating } from '../wacc';
import { calculateRdCapitalization, DEFAULT_RD_INPUT } from '../rdConverter';
import { calculateLeaseConversion, DEFAULT_LEASE_INPUT } from '../leaseConverter';
import { calculateOptionValuation, DEFAULT_OPTION_INPUTS, normCdf } from '../options';
import { calculateDdmFcfe, DEFAULT_DDM_INPUT } from '../ddmFcfe';
import * as XLSX from 'xlsx';
import { buildTsvFromRows, parseSpreadsheetBuffer } from '../spreadsheetBridge';
import {
  calculateKoreaValueUp,
  calculateKrxOption,
  DEFAULT_KRX_OPTION_INPUT,
  KOREA_ARCHETYPES,
} from '../koreaLab';
import { calculatePortfolio, PORTFOLIO_PRESETS } from '../portfolio';

describe('Damodaran Valuation Engines', () => {
  it('FCFF Ginzu calculates 10 explicit years + terminal value accurately', () => {
    const out = calculateFcffGinzu(DEFAULT_FCFF_INPUT);
    expect(out.error).toBeUndefined();
    expect(out.rows).toHaveLength(10);
    expect(out.valueOfOperatingAssets).toBeGreaterThan(out.pvExplicitFcff);
    expect(out.pvTerminalValue).toBeGreaterThan(0);
    expect(out.valuePerShare).toBeGreaterThan(0);
    // Tax rate converges to marginal tax rate by year 10
    expect(out.rows[9].taxRate).toBeCloseTo(DEFAULT_FCFF_INPUT.marginalTaxRate, 6);
    // WACC converges to terminal WACC by year 10
    expect(out.rows[9].wacc).toBeCloseTo(DEFAULT_FCFF_INPUT.terminalWacc, 6);
    // Sensitivity matrix has 5x5 cells
    const sens = buildFcffSensitivity(DEFAULT_FCFF_INPUT);
    expect(sens.matrix).toHaveLength(5);
    expect(sens.matrix[0]).toHaveLength(5);
  });

  it('FCFF Ginzu guards against terminalWacc <= terminalGrowthRate', () => {
    const out = calculateFcffGinzu({
      ...DEFAULT_FCFF_INPUT,
      terminalWacc: 0.04,
      terminalGrowthRate: 0.04,
    });
    expect(out.error).toBeDefined();
  });

  it('WACC & Synthetic Rating computes levered beta, debt MV, and WACC', () => {
    const out = calculateWacc(DEFAULT_WACC_INPUT);
    expect(out.interestCoverageRatio).toBeCloseTo(10, 4);
    expect(out.syntheticRating).toBe('AAA');
    expect(out.leveredBeta).toBeGreaterThan(DEFAULT_WACC_INPUT.unleveredBeta);
    expect(out.equityWeight + out.debtWeight).toBeCloseTo(1, 6);
    expect(out.wacc).toBeGreaterThan(out.afterTaxCostOfDebt);
    expect(out.wacc).toBeLessThan(out.costOfEquity);

    expect(lookupSyntheticRating(1.8, 'large').rating).toBe('B+');
    expect(lookupSyntheticRating(1.8, 'small').rating).toBe('B-');
  });

  it('R&D Capitalization Converter computes research asset and adjusted EBIT', () => {
    const out = calculateRdCapitalization(DEFAULT_RD_INPUT);
    // 5-year life: current (100%) + Y-1 (80%) + Y-2 (60%) + Y-3 (40%) + Y-4 (20%) + Y-5 (0%)
    const expectedAsset = 1200 + 1050 * 0.8 + 920 * 0.6 + 810 * 0.4 + 720 * 0.2;
    const expectedAmort = (1050 + 920 + 810 + 720 + 640) / 5;
    expect(out.valueOfResearchAsset).toBeCloseTo(expectedAsset, 4);
    expect(out.currentYearAmortization).toBeCloseTo(expectedAmort, 4);
    expect(out.adjustedOperatingIncome).toBeCloseTo(
      DEFAULT_RD_INPUT.reportedOperatingIncome + 1200 - expectedAmort,
      4
    );
  });

  it('Operating Lease Converter discounts lease commitments and adjusts debt & EBIT', () => {
    const out = calculateLeaseConversion(DEFAULT_LEASE_INPUT);
    expect(out.debtValueOfLeases).toBeGreaterThan(0);
    expect(out.embeddedYearsBeyond5).toBe(4); // 1600 / avg(450,430,400,370,350)=400 => 4 yrs
    expect(out.totalLeaseLifeYears).toBe(9);
    expect(out.adjustedTotalDebt).toBeCloseTo(
      DEFAULT_LEASE_INPUT.reportedBookDebt + out.debtValueOfLeases,
      4
    );
  });

  it('Black-Scholes-Merton satisfies put-call parity and dilution adjustment', () => {
    expect(normCdf(0)).toBeCloseTo(0.5, 6);
    const input = DEFAULT_OPTION_INPUTS.employee;
    const out = calculateOptionValuation(input);
    // Put-Call Parity: C - P = S*e^(-yT) - K*e^(-rT)
    const lhs = out.callValue - out.putValue;
    const rhs =
      input.underlyingValue * Math.exp(-input.dividendYield * input.timeToExpiration) -
      input.strikePrice * Math.exp(-input.riskFreeRate * input.timeToExpiration);
    expect(lhs).toBeCloseTo(rhs, 5);
    expect(out.dilutedCallValue).toBeLessThan(out.callValue);
    expect(out.dilutedCallValue).toBeGreaterThan(0);
  });

  it('DDM / FCFE 2-Stage & H-Model compute intrinsic value and fundamental multiples', () => {
    const twoStage = calculateDdmFcfe(DEFAULT_DDM_INPUT);
    expect(twoStage.error).toBeUndefined();
    expect(twoStage.intrinsicValuePerShare).toBeGreaterThan(0);
    expect(twoStage.justifiedLeadingPe).toBeGreaterThan(0);

    const hModel = calculateDdmFcfe({ ...DEFAULT_DDM_INPUT, modelType: 'h-model' });
    expect(hModel.intrinsicValuePerShare).toBeGreaterThan(0);
  });

  it('Open Spreadsheet Bridge parses workbook and auto-detects Damodaran metrics', () => {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet([
      ['Inputs', 'Value'],
      ['Revenues', 15000],
      ['Operating income', 3000],
      ['Effective tax rate', 0.21],
      ['Cost of capital', 0.085],
    ]);
    XLSX.utils.book_append_sheet(wb, ws, 'Inputs');
    const arr = XLSX.write(wb, { type: 'array', bookType: 'xlsx' }) as ArrayBuffer;

    const parsed = parseSpreadsheetBuffer(arr, 'test-ginzu.xlsx');
    expect(parsed.sheetNames).toEqual(['Inputs']);
    expect(parsed.detectedMetrics.find((m) => m.key === 'baseRevenues')?.value).toBe(15000);
    expect(parsed.detectedMetrics.find((m) => m.key === 'initialWacc')?.value).toBe(0.085);

    const tsv = buildTsvFromRows([['A', 1], ['B', 2]]);
    expect(tsv).toBe('A\t1\nB\t2');
  });

  it('Korea Value-Up calculator computes KRW cost of equity, justified PBR, and upside', () => {
    const preset = KOREA_ARCHETYPES[1].input; // auto_valueup
    const out = calculateKoreaValueUp(preset);
    expect(out.error).toBeUndefined();
    expect(out.costOfEquity).toBeGreaterThan(preset.koreaRf);
    expect(out.justifiedPbrValueUp).toBeGreaterThan(out.justifiedPbrCurrent);
    expect(out.fairPriceValueUpKrw).toBeGreaterThan(out.fairPriceCurrentKrw);
    expect(out.postCancelEpsKrw).toBeGreaterThan(preset.epsKrw);
  });

  it('KRX KOSPI 200 Option Pricer computes KRW premium, breakeven, and 5x5 matrix', () => {
    const out = calculateKrxOption(DEFAULT_KRX_OPTION_INPUT);
    expect(out.multiplierKrw).toBe(250000);
    expect(out.theoreticalPricePt).toBeGreaterThan(0);
    expect(out.premiumPerContractKrw).toBeCloseTo(out.theoreticalPricePt * 250000, 2);
    expect(out.breakevenIndex).toBeCloseTo(
      DEFAULT_KRX_OPTION_INPUT.strikeIndex + out.theoreticalPricePt,
      4
    );
    expect(out.payoffCurve.length).toBeGreaterThan(10);
    expect(out.priceMatrixPt).toHaveLength(5);
    expect(out.priceMatrixPt[0]).toHaveLength(5);
  });

  it('Portfolio analytics computes return, diversified volatility, Sharpe ratio, and VaR', () => {
    const preset = PORTFOLIO_PRESETS[0].input;
    const out = calculatePortfolio(preset);
    expect(out.totalWeight).toBeCloseTo(1, 5);
    expect(out.expectedReturn).toBeGreaterThan(preset.riskFreeRate);
    expect(out.volatility).toBeLessThan(out.weightedAvgVolatility);
    expect(out.diversificationBenefit).toBeGreaterThan(0);
    expect(out.sharpeRatio).toBeGreaterThan(0);
    expect(out.var99AnnualPct).toBeGreaterThan(out.var95AnnualPct);
  });
});
