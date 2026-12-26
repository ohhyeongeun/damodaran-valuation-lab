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
import { useI18n } from '../i18n/I18nContext';
import { SpreadsheetToolbar } from './SpreadsheetToolbar';
import { RotateCcw } from 'lucide-react';

export const LeaseConverterView: React.FC = () => {
  const { t } = useI18n();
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
          <h2 className="text-xl font-bold text-white">{t.lease.title}</h2>
          <p className="text-xs text-slate-400">
            {t.lease.subtitlePrefix}
            <code className="text-indigo-300">oplease.xls</code>
            {t.lease.subtitleSuffix}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SpreadsheetToolbar
            filenameBase="damodaran-lease-converter"
            getSheets={() => [
              {
                sheetName: 'Lease_PV',
                rows: [
                  ['Period', 'Commitment', 'Discount Factor', 'Present Value'],
                  ...output.rows.map((r) => [r.period, r.commitment, r.pvFactor, r.pvCommitment]),
                  ['Total Debt Value of Leases', null, null, output.debtValueOfLeases],
                  ['Adjusted Total Debt', null, null, output.adjustedTotalDebt],
                  ['Adjusted EBIT (Dep. Method)', null, null, output.adjustedOperatingIncomeDepMethod],
                ],
              },
            ]}
            officialUrl="https://pages.stern.nyu.edu/~adamodar/pc/oplease.xls"
            officialLabel="oplease.xls"
          />
          <button
            onClick={() => setInput(DEFAULT_LEASE_INPUT)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t.app.resetDefaults}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={t.lease.kpiDebtVal}
          value={formatCurrency(output.debtValueOfLeases, 1) + 'M'}
          subtext={`${t.lease.kpiLifeSub}: ${output.totalLeaseLifeYears} ${t.fcff.yrsSuffix}`}
          accent="indigo"
        />
        <StatCard
          label={t.lease.kpiAdjDebt}
          value={formatCurrency(output.adjustedTotalDebt, 1) + 'M'}
          subtext={`${t.lease.kpiBookDebtSub} (${formatCurrency(input.reportedBookDebt, 0)}M)`}
          accent="amber"
        />
        <StatCard
          label={t.lease.kpiAdjEbitDep}
          value={formatCurrency(output.adjustedOperatingIncomeDepMethod, 1) + 'M'}
          subtext={`${t.lease.kpiImpDep}: ${formatCurrency(output.imputedDepreciation, 1)}M`}
          accent="emerald"
        />
        <StatCard
          label={t.lease.kpiAdjEbitInt}
          value={formatCurrency(output.adjustedOperatingIncomeIntMethod, 1) + 'M'}
          subtext={`${t.lease.kpiImpInt}: ${formatCurrency(output.imputedInterestExpense, 1)}M`}
          accent="slate"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-5">
          <SectionCard title={t.lease.secInputsTitle}>
            <div className="grid grid-cols-2 gap-3">
              <NumberField
                label={t.lease.preTaxKd}
                value={input.preTaxCostOfDebt}
                onChange={(v) => setInput((p) => ({ ...p, preTaxCostOfDebt: v }))}
                isPercent
                step={0.1}
              />
              <NumberField
                label={t.lease.curLeaseExp}
                value={input.currentYearLeaseExpense}
                onChange={(v) => setInput((p) => ({ ...p, currentYearLeaseExpense: v }))}
                step={10}
                prefix="$"
              />
              <NumberField
                label={t.lease.repEbit}
                value={input.reportedOperatingIncome}
                onChange={(v) => setInput((p) => ({ ...p, reportedOperatingIncome: v }))}
                step={100}
                prefix="$"
              />
              <NumberField
                label={t.lease.repBookDebt}
                value={input.reportedBookDebt}
                onChange={(v) => setInput((p) => ({ ...p, reportedBookDebt: v }))}
                step={100}
                prefix="$"
              />
            </div>
          </SectionCard>

          <SectionCard title={t.lease.secCommitTitle}>
            <div className="grid grid-cols-2 gap-3">
              {input.commitmentsYr1To5.map((val, idx) => (
                <NumberField
                  key={idx}
                  label={t.lease.yrCommit.replace('{n}', String(idx + 1))}
                  value={val}
                  onChange={(v) => setCommitment(idx, v)}
                  step={10}
                  prefix="$"
                />
              ))}
              <NumberField
                label={t.lease.beyondYr5}
                value={input.commitmentsBeyondYr5}
                onChange={(v) => setInput((p) => ({ ...p, commitmentsBeyondYr5: v }))}
                step={50}
                prefix="$"
              />
            </div>
          </SectionCard>
        </div>

        <div className="xl:col-span-7">
          <SectionCard title={t.lease.tableTitle} subtitle={t.lease.tableSub}>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 text-left font-sans">{t.lease.colPeriod}</th>
                    <th className="px-2 py-2 font-sans">{t.lease.colCommit}</th>
                    <th className="px-2 py-2 font-sans">{t.lease.colDf}</th>
                    <th className="pl-2 py-2 font-sans text-indigo-300">{t.lease.colPv}</th>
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
                    <td className="py-2 text-left font-sans text-indigo-200">
                      {t.lease.totalDebtVal}
                    </td>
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
