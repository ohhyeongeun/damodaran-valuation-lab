import React, { useMemo, useState } from 'react';
import {
  DEFAULT_RD_INPUT,
  RdConverterInput,
  calculateRdCapitalization,
} from '../engine/rdConverter';
import {
  NumberField,
  SectionCard,
  StatCard,
  formatCurrency,
  formatPercent,
} from './FormControls';
import { RotateCcw } from 'lucide-react';

export const RdConverterView: React.FC = () => {
  const [input, setInput] = useState<RdConverterInput>(DEFAULT_RD_INPUT);
  const output = useMemo(() => calculateRdCapitalization(input), [input]);

  const setHistorical = (idx: number, val: number) => {
    setInput((prev) => {
      const copy = [...prev.historicalRd];
      copy[idx] = val;
      return { ...prev, historicalRd: copy };
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">R&amp;D Expense Capitalization Converter</h2>
          <p className="text-xs text-slate-400">
            Inspired by Damodaran&apos;s <code className="text-indigo-300">R&amp;DConv.xls</code> —
            reclassifies R&amp;D from an operating expense into a capital asset to restate EBIT &amp; Book Equity.
          </p>
        </div>
        <button
          onClick={() => setInput(DEFAULT_RD_INPUT)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset Defaults
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Value of Research Asset"
          value={formatCurrency(output.valueOfResearchAsset, 1) + 'M'}
          subtext="Added to Book Equity & Invested Capital"
          accent="indigo"
        />
        <StatCard
          label="Current Year Amortization"
          value={formatCurrency(output.currentYearAmortization, 1) + 'M'}
          subtext={`Over ${input.amortizableLifeYears}-year amortizable life`}
          accent="slate"
        />
        <StatCard
          label="Adjusted Operating Income"
          value={formatCurrency(output.adjustedOperatingIncome, 1) + 'M'}
          subtext={`Delta: ${output.adjustmentToOperatingIncome >= 0 ? '+' : ''}${formatCurrency(output.adjustmentToOperatingIncome, 1)}M`}
          accent="emerald"
        />
        <StatCard
          label="Adjusted Book Equity"
          value={formatCurrency(output.adjustedBookEquity, 1) + 'M'}
          subtext={`Tax Effect: ${formatCurrency(output.taxEffectOfRd, 1)}M`}
          accent="amber"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-5">
          <SectionCard title="Company Financials & R&D Life">
            <div className="grid grid-cols-2 gap-3">
              <NumberField
                label="Amortizable Life (Years)"
                value={input.amortizableLifeYears}
                onChange={(v) =>
                  setInput((p) => ({ ...p, amortizableLifeYears: Math.max(1, Math.min(10, Math.round(v))) }))
                }
                step={1}
                min={1}
                max={10}
                suffix="yrs"
              />
              <NumberField
                label="Current Year R&D ($M)"
                value={input.currentYearRd}
                onChange={(v) => setInput((p) => ({ ...p, currentYearRd: v }))}
                step={50}
                prefix="$"
              />
              <NumberField
                label="Reported EBIT ($M)"
                value={input.reportedOperatingIncome}
                onChange={(v) => setInput((p) => ({ ...p, reportedOperatingIncome: v }))}
                step={100}
                prefix="$"
              />
              <NumberField
                label="Reported Book Equity ($M)"
                value={input.reportedBookEquity}
                onChange={(v) => setInput((p) => ({ ...p, reportedBookEquity: v }))}
                step={200}
                prefix="$"
              />
              <NumberField
                label="Marginal Tax Rate"
                value={input.marginalTaxRate}
                onChange={(v) => setInput((p) => ({ ...p, marginalTaxRate: v }))}
                isPercent
                step={0.5}
              />
            </div>
          </SectionCard>

          <SectionCard title="Historical R&D Expenses ($M)">
            <div className="grid grid-cols-2 gap-3">
              {Array.from({ length: input.amortizableLifeYears }).map((_, idx) => (
                <NumberField
                  key={idx}
                  label={`Year -${idx + 1} R&D`}
                  value={input.historicalRd[idx] ?? 0}
                  onChange={(v) => setHistorical(idx, v)}
                  step={50}
                  prefix="$"
                />
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="xl:col-span-7">
          <SectionCard
            title="R&D Capitalization & Amortization Schedule ($M)"
            subtitle="Straight-line amortization over the chosen research life"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 text-left font-sans">Period</th>
                    <th className="px-2 py-2">R&amp;D Expense</th>
                    <th className="px-2 py-2">Unamortized %</th>
                    <th className="px-2 py-2 text-indigo-300">Unamortized Value</th>
                    <th className="pl-2 py-2 text-amber-300">Amortization (This Yr)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {output.schedule.map((row) => (
                    <tr key={row.yearLabel} className="hover:bg-slate-800/30">
                      <td className="py-2 text-left font-sans text-slate-300">{row.yearLabel}</td>
                      <td className="px-2 py-2">{formatCurrency(row.rdExpense, 1)}</td>
                      <td className="px-2 py-2 text-slate-400">
                        {formatPercent(row.unamortizedPercent, 1)}
                      </td>
                      <td className="px-2 py-2 text-indigo-300">
                        {formatCurrency(row.unamortizedValue, 1)}
                      </td>
                      <td className="pl-2 py-2 text-amber-300">
                        {formatCurrency(row.currentYearAmortization, 1)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-indigo-950/30 font-semibold">
                    <td className="py-2 text-left font-sans text-indigo-200">Total</td>
                    <td className="px-2 py-2">—</td>
                    <td className="px-2 py-2">—</td>
                    <td className="px-2 py-2 text-indigo-200">
                      {formatCurrency(output.valueOfResearchAsset, 1)}
                    </td>
                    <td className="pl-2 py-2 text-amber-200">
                      {formatCurrency(output.currentYearAmortization, 1)}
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
