import React, { useMemo, useState } from 'react';
import {
  DEFAULT_WACC_INPUT,
  LARGE_CAP_RATINGS,
  SMALL_CAP_RATINGS,
  WaccInput,
  calculateWacc,
} from '../engine/wacc';
import {
  NumberField,
  SectionCard,
  StatCard,
  formatCurrency,
  formatNumber,
  formatPercent,
} from './FormControls';
import { RotateCcw } from 'lucide-react';

export const WaccView: React.FC = () => {
  const [input, setInput] = useState<WaccInput>(DEFAULT_WACC_INPUT);
  const output = useMemo(() => calculateWacc(input), [input]);

  const setField = <K extends keyof WaccInput>(key: K, val: WaccInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: val }));

  const activeTable = input.firmSize === 'large' ? LARGE_CAP_RATINGS : SMALL_CAP_RATINGS;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">
            WACC, Bottom-Up Beta &amp; Synthetic Credit Rating
          </h2>
          <p className="text-xs text-slate-400">
            Inspired by Damodaran&apos;s <code className="text-indigo-300">wacccalc.xls</code> &amp;{' '}
            <code className="text-indigo-300">ratings.xls</code> — CAPM, Hamada levered beta,
            interest-coverage synthetic rating, and market value of debt.
          </p>
        </div>
        <button
          onClick={() => setInput(DEFAULT_WACC_INPUT)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset Defaults
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Weighted Avg. Cost of Capital"
          value={formatPercent(output.wacc, 2)}
          subtext={`Equity ${formatPercent(output.equityWeight, 1)} / Debt ${formatPercent(output.debtWeight, 1)}`}
          accent="indigo"
        />
        <StatCard
          label="Cost of Equity (CAPM)"
          value={formatPercent(output.costOfEquity, 2)}
          subtext={`Levered Beta: ${formatNumber(output.leveredBeta, 2)}`}
          accent="emerald"
        />
        <StatCard
          label="After-Tax Cost of Debt"
          value={formatPercent(output.afterTaxCostOfDebt, 2)}
          subtext={`Pre-tax: ${formatPercent(output.preTaxCostOfDebt, 2)} (${output.syntheticRating})`}
          accent="amber"
        />
        <StatCard
          label="Est. Market Value of Debt"
          value={formatCurrency(output.marketValueDebt, 0) + 'M'}
          subtext={`Interest Coverage: ${formatNumber(output.interestCoverageRatio, 2)}x`}
          accent="slate"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-5">
          <SectionCard title="Cost of Equity & Capital Structure">
            <div className="grid grid-cols-2 gap-3">
              <NumberField
                label="Risk-Free Rate (Rf)"
                value={input.riskFreeRate}
                onChange={(v) => setField('riskFreeRate', v)}
                isPercent
                step={0.1}
              />
              <NumberField
                label="Mature Market ERP"
                value={input.matureMarketErp}
                onChange={(v) => setField('matureMarketErp', v)}
                isPercent
                step={0.1}
              />
              <NumberField
                label="Country Risk Premium"
                value={input.countryRiskPremium}
                onChange={(v) => setField('countryRiskPremium', v)}
                isPercent
                step={0.1}
              />
              <NumberField
                label="Unlevered Beta (βu)"
                value={input.unleveredBeta}
                onChange={(v) => setField('unleveredBeta', v)}
                step={0.05}
              />
              <NumberField
                label="Marginal Tax Rate"
                value={input.marginalTaxRate}
                onChange={(v) => setField('marginalTaxRate', v)}
                isPercent
                step={0.5}
              />
              <NumberField
                label="Market Cap Equity ($M)"
                value={input.marketCapEquity}
                onChange={(v) => setField('marketCapEquity', v)}
                step={500}
                prefix="$"
              />
            </div>
          </SectionCard>

          <SectionCard title="Synthetic Rating & Debt Inputs">
            <div className="mb-3 flex gap-2">
              {(['large', 'small'] as const).map((sz) => (
                <button
                  key={sz}
                  onClick={() => setField('firmSize', sz)}
                  className={`flex-1 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    input.firmSize === sz
                      ? 'border-indigo-500 bg-indigo-500/20 text-indigo-200'
                      : 'border-slate-700 bg-slate-800/50 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {sz === 'large' ? 'Large Cap (> $5B)' : 'Small / Risky (≤ $5B)'}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <NumberField
                label="Book Value of Debt ($M)"
                value={input.bookValueDebt}
                onChange={(v) => setField('bookValueDebt', v)}
                step={100}
                prefix="$"
              />
              <NumberField
                label="Interest Expense ($M)"
                value={input.interestExpense}
                onChange={(v) => setField('interestExpense', v)}
                step={10}
                prefix="$"
              />
              <NumberField
                label="Operating Income EBIT ($M)"
                value={input.ebit}
                onChange={(v) => setField('ebit', v)}
                step={100}
                prefix="$"
              />
              <NumberField
                label="Avg. Debt Maturity"
                value={input.avgDebtMaturityYears}
                onChange={(v) => setField('avgDebtMaturityYears', v)}
                step={0.5}
                min={0.5}
                suffix="yrs"
              />
              <NumberField
                label="Country Default Spread"
                value={input.countryDefaultSpread}
                onChange={(v) => setField('countryDefaultSpread', v)}
                isPercent
                step={0.1}
              />
              <div className="flex flex-col justify-end">
                <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={input.useCustomSpread}
                    onChange={(e) => setField('useCustomSpread', e.target.checked)}
                    className="rounded border-slate-600 bg-slate-900 text-indigo-500"
                  />
                  Override default spread
                </label>
                {input.useCustomSpread && (
                  <div className="mt-1.5">
                    <NumberField
                      label="Custom Spread"
                      value={input.customDefaultSpread}
                      onChange={(v) => setField('customDefaultSpread', v)}
                      isPercent
                      step={0.1}
                    />
                  </div>
                )}
              </div>
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6 xl:col-span-7">
          {/* Capital Structure Visual Bar */}
          <SectionCard title="Capital Structure & WACC Contribution">
            <div className="space-y-4">
              <div className="flex h-7 w-full overflow-hidden rounded-lg bg-slate-800">
                <div
                  className="flex items-center justify-center bg-indigo-500 text-xs font-semibold text-white transition-all"
                  style={{ width: `${output.equityWeight * 100}%` }}
                >
                  Equity {formatPercent(output.equityWeight, 1)}
                </div>
                <div
                  className="flex items-center justify-center bg-amber-500 text-xs font-semibold text-slate-950 transition-all"
                  style={{ width: `${output.debtWeight * 100}%` }}
                >
                  {output.debtWeight > 0.08 ? `Debt ${formatPercent(output.debtWeight, 1)}` : ''}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                  <div className="text-slate-400">D / E Ratio (Market Value)</div>
                  <div className="mt-1 font-mono text-base font-semibold text-slate-100">
                    {formatPercent(output.debtToEquityRatio, 2)}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                  <div className="text-slate-400">Company Default Spread</div>
                  <div className="mt-1 font-mono text-base font-semibold text-amber-300">
                    {formatPercent(output.companyDefaultSpread, 2)} ({output.syntheticRating})
                  </div>
                </div>
              </div>
            </div>
          </SectionCard>

          {/* Synthetic Rating Lookup Table */}
          <SectionCard
            title={`Synthetic Rating Table (${input.firmSize === 'large' ? 'Large Cap' : 'Small Cap'})`}
            subtitle="Illustrative baseline spreads. Highlighted row matches current Interest Coverage Ratio."
          >
            <div className="max-h-80 overflow-y-auto">
              <table className="w-full text-right text-xs font-mono tabular-nums">
                <thead className="sticky top-0 bg-slate-900">
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 text-left font-sans">Rating</th>
                    <th className="py-2">Min Coverage</th>
                    <th className="py-2">Max Coverage</th>
                    <th className="py-2">Default Spread</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {activeTable.map((band) => {
                    const isMatch = band.rating === output.syntheticRating;
                    return (
                      <tr
                        key={band.rating}
                        className={
                          isMatch
                            ? 'bg-indigo-600/25 font-semibold text-indigo-200'
                            : 'text-slate-300 hover:bg-slate-800/30'
                        }
                      >
                        <td className="py-1.5 text-left font-sans">{band.rating}</td>
                        <td className="py-1.5">
                          {Number.isFinite(band.minCoverage) ? `${band.minCoverage.toFixed(2)}x` : '−∞'}
                        </td>
                        <td className="py-1.5">
                          {Number.isFinite(band.maxCoverage) ? `${band.maxCoverage.toFixed(2)}x` : '+∞'}
                        </td>
                        <td className="py-1.5">{formatPercent(band.spread, 2)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
};
