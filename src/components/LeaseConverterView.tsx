import React, { useMemo, useState } from 'react';
import {
  DEFAULT_LEASE_INPUT,
  LeaseConverterInput,
  calculateLeaseConversion,
} from '../engine/leaseConverter';
import {
  NumberField,
  SectionCard,
  StatCard,
  formatCurrency,
  formatNumber,
} from './FormControls';
import { RotateCcw } from 'lucide-react';

export const LeaseConverterView: React.FC = () => {
  const [input, setInput] = useState<LeaseConverterInput>(DEFAULT_LEASE_INPUT);
  const output = useMemo(() => calculateLeaseConversion(input), [input]);

  const setCommitment = (idx: number, val: number) => {
    setInput((prev) => {
      const next = [...prev.commitmentsYr1To5] as [number, number, number, number, number];
      next[idx] = val;
      return { ...prev, commitmentsYr1To5: next };
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Operating Lease to Debt Converter</h2>
          <p className="text-xs text-slate-400">
            Inspired by Damodaran&apos;s <code className="text-indigo-300">oplease.xls</code> —
            discounts future operating lease commitments at pre-tax cost of debt to compute Debt
            Value of Leases and Adjusted EBIT.
          </p>
        </div>
        <button
          onClick={() => setInput(DEFAULT_LEASE_INPUT)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset Defaults
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Debt Value of Leases"
          value={formatCurrency(output.debtValueOfLeases, 1) + 'M'}
          subtext={`Total implied lease life: ${output.totalLeaseLifeYears} yrs`}
          accent="indigo"
        />
        <StatCard
          label="Adjusted Total Debt"
          value={formatCurrency(output.adjustedTotalDebt, 1) + 'M'}
          subtext={`Book Debt (${formatCurrency(input.reportedBookDebt, 0)}M) + Leases`}
          accent="amber"
        />
        <StatCard
          label="Adjusted EBIT (Dep. Method)"
          value={formatCurrency(output.adjustedOperatingIncomeDepMethod, 1) + 'M'}
          subtext={`Imputed Dep: ${formatCurrency(output.imputedDepreciation, 1)}M`}
          accent="emerald"
        />
        <StatCard
          label="Adjusted EBIT (Int. Approx.)"
          value={formatCurrency(output.adjustedOperatingIncomeIntMethod, 1) + 'M'}
          subtext={`Imputed Interest: ${formatCurrency(output.imputedInterestExpense, 1)}M`}
          accent="slate"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-5">
          <SectionCard title="Lease Discount Rate & Financials">
            <div className="grid grid-cols-2 gap-3">
              <NumberField
                label="Pre-Tax Cost of Debt"
                value={input.preTaxCostOfDebt}
                onChange={(v) => setInput((p) => ({ ...p, preTaxCostOfDebt: v }))}
                isPercent
                step={0.1}
              />
              <NumberField
                label="Current Lease Expense"
                value={input.currentYearLeaseExpense}
                onChange={(v) => setInput((p) => ({ ...p, currentYearLeaseExpense: v }))}
                step={10}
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
                label="Reported Book Debt ($M)"
                value={input.reportedBookDebt}
                onChange={(v) => setInput((p) => ({ ...p, reportedBookDebt: v }))}
                step={100}
                prefix="$"
              />
            </div>
          </SectionCard>

          <SectionCard title="Future Operating Lease Commitments ($M)">
            <div className="grid grid-cols-2 gap-3">
              {input.commitmentsYr1To5.map((val, idx) => (
                <NumberField
                  key={idx}
                  label={`Year ${idx + 1} Commitment`}
                  value={val}
                  onChange={(v) => setCommitment(idx, v)}
                  step={10}
                  prefix="$"
                />
              ))}
              <NumberField
                label="Beyond Year 5 (Lump Sum)"
                value={input.commitmentsBeyondYr5}
                onChange={(v) => setInput((p) => ({ ...p, commitmentsBeyondYr5: v }))}
                step={50}
                prefix="$"
              />
            </div>
          </SectionCard>
        </div>

        <div className="xl:col-span-7">
          <SectionCard
            title="Present Value Breakdown of Lease Commitments ($M)"
            subtitle="Commitments beyond Year 5 are converted into an annuity over embedded years"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 text-left font-sans">Period</th>
                    <th className="px-2 py-2">Commitment</th>
                    <th className="px-2 py-2">Discount Factor</th>
                    <th className="pl-2 py-2 text-indigo-300">Present Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {output.rows.map((row) => (
                    <tr key={row.period} className="hover:bg-slate-800/30">
                      <td className="py-2 text-left font-sans text-slate-300">{row.period}</td>
                      <td className="px-2 py-2">{formatCurrency(row.commitment, 1)}</td>
                      <td className="px-2 py-2 text-slate-400">{formatNumber(row.pvFactor, 4)}</td>
                      <td className="pl-2 py-2 text-indigo-300">
                        {formatCurrency(row.pvCommitment, 1)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-indigo-950/30 font-semibold">
                    <td className="py-2 text-left font-sans text-indigo-200">Total Debt Value</td>
                    <td className="px-2 py-2">—</td>
                    <td className="px-2 py-2">—</td>
                    <td className="pl-2 py-2 text-indigo-200">
                      {formatCurrency(output.debtValueOfLeases, 1)}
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
