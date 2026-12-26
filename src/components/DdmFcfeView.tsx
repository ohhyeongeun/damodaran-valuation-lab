import React, { useMemo, useState } from 'react';
import {
  DEFAULT_DDM_INPUT,
  DdmFcfeInput,
  calculateDdmFcfe,
} from '../engine/ddmFcfe';
import {
  NumberField,
  SectionCard,
  StatCard,
  formatCurrency,
  formatNumber,
  formatPercent,
} from './FormControls';
import { RotateCcw } from 'lucide-react';

export const DdmFcfeView: React.FC = () => {
  const [input, setInput] = useState<DdmFcfeInput>(DEFAULT_DDM_INPUT);
  const output = useMemo(() => calculateDdmFcfe(input), [input]);

  const setField = <K extends keyof DdmFcfeInput>(key: K, val: DdmFcfeInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: val }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">
            DDM / FCFE Equity Valuation &amp; Fundamental Multiples
          </h2>
          <p className="text-xs text-slate-400">
            Inspired by Damodaran&apos;s <code className="text-indigo-300">divginzu.xls</code> &amp;{' '}
            <code className="text-indigo-300">fcfeginzu.xls</code> — 2-Stage &amp; H-Model equity
            valuation plus justified P/E, P/B, and P/S multiples.
          </p>
        </div>
        <button
          onClick={() => setInput(DEFAULT_DDM_INPUT)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset Defaults
        </button>
      </div>

      {output.error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 p-4 text-sm text-rose-200">
          {output.error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Intrinsic Value / Share"
          value={formatCurrency(output.intrinsicValuePerShare, 2)}
          subtext={`Market Price: ${formatCurrency(input.currentSharePrice, 2)}`}
          accent="indigo"
        />
        <StatCard
          label="Implied Upside / Downside"
          value={`${output.upsidePercent >= 0 ? '+' : ''}${formatPercent(output.upsidePercent, 1)}`}
          subtext={`Implied Trailing P/E: ${formatNumber(output.impliedTrailingPe, 1)}x`}
          accent={output.upsidePercent >= 0 ? 'emerald' : 'rose'}
        />
        <StatCard
          label="Justified Leading P/E"
          value={`${formatNumber(output.justifiedLeadingPe, 1)}x`}
          subtext="Stable Payout / (Ke − g)"
          accent="amber"
        />
        <StatCard
          label="Justified P/B | P/S"
          value={`${formatNumber(output.justifiedPb, 2)}x | ${formatNumber(output.justifiedPs, 2)}x`}
          subtext={`ROE ${formatPercent(input.roe, 1)} / Margin ${formatPercent(input.netMargin, 1)}`}
          accent="slate"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <SectionCard title="Equity Cash Flow & Growth Inputs">
            <div className="mb-4 flex gap-2">
              {(['two-stage', 'h-model'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setField('modelType', m)}
                  className={`flex-1 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    input.modelType === m
                      ? 'border-indigo-500 bg-indigo-500/20 text-indigo-200'
                      : 'border-slate-700 bg-slate-800/50 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {m === 'two-stage' ? '2-Stage Model' : 'H-Model (Linear Fade)'}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <NumberField
                label="Current EPS ($)"
                value={input.currentEps}
                onChange={(v) => setField('currentEps', v)}
                step={0.25}
                prefix="$"
              />
              <NumberField
                label="Current Share Price"
                value={input.currentSharePrice}
                onChange={(v) => setField('currentSharePrice', v)}
                step={1}
                prefix="$"
              />
              <NumberField
                label="Current Payout / FCFE %"
                value={input.currentPayoutRatio}
                onChange={(v) => setField('currentPayoutRatio', v)}
                isPercent
                step={1}
              />
              <NumberField
                label="Stable Payout / FCFE %"
                value={input.stablePayoutRatio}
                onChange={(v) => setField('stablePayoutRatio', v)}
                isPercent
                step={1}
              />
              <NumberField
                label="High Growth Rate"
                value={input.highGrowthRate}
                onChange={(v) => setField('highGrowthRate', v)}
                isPercent
                step={0.5}
              />
              <NumberField
                label="High Growth Years"
                value={input.highGrowthYears}
                onChange={(v) => setField('highGrowthYears', Math.max(1, Math.round(v)))}
                step={1}
                min={1}
                max={20}
                suffix="yrs"
              />
              <NumberField
                label="Stable Growth Rate"
                value={input.stableGrowthRate}
                onChange={(v) => setField('stableGrowthRate', v)}
                isPercent
                step={0.25}
              />
              <NumberField
                label="Cost of Equity (Ke)"
                value={input.costOfEquity}
                onChange={(v) => setField('costOfEquity', v)}
                isPercent
                step={0.25}
              />
              <NumberField
                label="Return on Equity (ROE)"
                value={input.roe}
                onChange={(v) => setField('roe', v)}
                isPercent
                step={0.5}
              />
              <NumberField
                label="Net Profit Margin"
                value={input.netMargin}
                onChange={(v) => setField('netMargin', v)}
                isPercent
                step={0.5}
              />
            </div>
          </SectionCard>
        </div>

        <div className="xl:col-span-7">
          <SectionCard
            title="Projected Dividends / FCFE per Share ($)"
            subtitle={`PV of High-Growth Stage: ${formatCurrency(output.pvHighGrowth, 2)} | PV of Terminal Value: ${formatCurrency(output.pvTerminalValue, 2)}`}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 text-left font-sans">Year</th>
                    <th className="px-2 py-2">EPS</th>
                    <th className="px-2 py-2 text-indigo-300">Div / FCFE</th>
                    <th className="pl-2 py-2 text-emerald-300">Present Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {output.rows.map((r) => (
                    <tr key={r.year} className="hover:bg-slate-800/30">
                      <td className="py-2 text-left font-sans text-slate-300">Year {r.year}</td>
                      <td className="px-2 py-2">{formatCurrency(r.eps, 2)}</td>
                      <td className="px-2 py-2 text-indigo-300">
                        {formatCurrency(r.cashFlowPerShare, 2)}
                      </td>
                      <td className="pl-2 py-2 text-emerald-300">
                        {formatCurrency(r.pvCashFlow, 2)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-indigo-950/30 font-semibold">
                    <td className="py-2 text-left font-sans text-indigo-200">Terminal Value</td>
                    <td className="px-2 py-2">—</td>
                    <td className="px-2 py-2 text-indigo-200">
                      {formatCurrency(output.terminalValue, 2)}
                    </td>
                    <td className="pl-2 py-2 text-emerald-200">
                      {formatCurrency(output.pvTerminalValue, 2)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
};
