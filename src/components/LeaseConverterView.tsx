import React, { useMemo, useState } from 'react';
import {
  DEFAULT_LEASE_INPUT,
  LeaseConverterInput,
  calculateLeaseConversion,
} from '../engine/leaseConverter';
import {
  HeroBanner,
  NumberField,
  SectionCard,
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
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#191F28] dark:text-white">
            {t.lease.title}
          </h2>
          <p className="mt-1 text-[13px] text-[#6B7684] dark:text-[#9EA6B2]">
            {t.lease.subtitlePrefix}
            <code className="rounded-md bg-[#E8F3FF] px-1.5 py-0.5 text-[12px] font-semibold text-[#1B64DA] dark:bg-[#3182F6]/20 dark:text-[#64A8FF]">
              oplease.xls
            </code>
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
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[12px] font-semibold text-[#4E5968] shadow-toss transition active:scale-[0.98] hover:bg-[#F9FAFB] dark:bg-[#25272C] dark:text-[#D1D6DB]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t.app.resetDefaults}
          </button>
        </div>
      </div>

      <HeroBanner
        eyebrow={t.lease.kpiDebtVal}
        primaryValue={formatCurrency(output.debtValueOfLeases, 1) + 'M'}
        badgeText={`${output.totalLeaseLifeYears} ${t.fcff.yrsSuffix}`}
        badgeTone="blue"
        description={t.lease.kpiLifeSub}
        secondaryMetrics={[
          {
            label: t.lease.kpiAdjDebt,
            value: formatCurrency(output.adjustedTotalDebt, 1) + 'M',
            subtext: `${t.lease.kpiBookDebtSub} (${formatCurrency(input.reportedBookDebt, 0)}M)`,
          },
          {
            label: t.lease.kpiAdjEbitDep,
            value: formatCurrency(output.adjustedOperatingIncomeDepMethod, 1) + 'M',
            subtext: `${t.lease.kpiImpDep}: ${formatCurrency(output.imputedDepreciation, 1)}M`,
          },
          {
            label: t.lease.kpiAdjEbitInt,
            value: formatCurrency(output.adjustedOperatingIncomeIntMethod, 1) + 'M',
            subtext: `${t.lease.kpiImpInt}: ${formatCurrency(output.imputedInterestExpense, 1)}M`,
          },
        ]}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-5">
          <SectionCard title={t.lease.secInputsTitle}>
            <div className="grid grid-cols-2 gap-3.5">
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
            <div className="grid grid-cols-2 gap-3.5">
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
              <table className="w-full text-right text-[12px] tabular-nums">
                <thead>
                  <tr className="border-b border-[#E5E8EB] text-[#8B95A1] dark:border-white/10">
                    <th className="py-2.5 text-left font-semibold">{t.lease.colPeriod}</th>
                    <th className="px-2 py-2.5 font-semibold">{t.lease.colCommit}</th>
                    <th className="px-2 py-2.5 font-semibold">{t.lease.colDf}</th>
                    <th className="pl-2 py-2.5 font-semibold text-[#3182F6]">{t.lease.colPv}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2F4F6] dark:divide-white/5">
                  {output.rows.map((row) => (
                    <tr
                      key={row.period}
                      className="transition-colors hover:bg-[#F9FAFB] dark:hover:bg-white/5"
                    >
                      <td className="py-2.5 text-left font-semibold text-[#4E5968] dark:text-[#D1D6DB]">
                        {row.period}
                      </td>
                      <td className="px-2 py-2.5">{formatCurrency(row.commitment, 1)}</td>
                      <td className="px-2 py-2.5 text-[#6B7684]">{formatNumber(row.pvFactor, 4)}</td>
                      <td className="pl-2 py-2.5 font-bold text-[#1B64DA] dark:text-[#64A8FF]">
                        {formatCurrency(row.pvCommitment, 1)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#E8F3FF]/60 font-bold dark:bg-[#3182F6]/15">
                    <td className="rounded-l-xl py-2.5 pl-2 text-left text-[#1B64DA] dark:text-[#64A8FF]">
                      {t.lease.totalDebtVal}
                    </td>
                    <td className="px-2 py-2.5">—</td>
                    <td className="px-2 py-2.5">—</td>
                    <td className="rounded-r-xl pl-2 pr-2 py-2.5 text-[#1B64DA] dark:text-[#64A8FF]">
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
