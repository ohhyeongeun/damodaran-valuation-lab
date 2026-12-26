import React, { useMemo, useState } from 'react';
import {
  DEFAULT_RD_INPUT,
  RdConverterInput,
  calculateRdCapitalization,
} from '../engine/rdConverter';
import {
  HeroBanner,
  NumberField,
  SectionCard,
  formatCurrency,
  formatPercent,
} from './FormControls';
import { useI18n } from '../i18n/I18nContext';
import { SpreadsheetToolbar } from './SpreadsheetToolbar';
import { RotateCcw } from 'lucide-react';

export const RdConverterView: React.FC = () => {
  const { t } = useI18n();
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
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#191F28] dark:text-white">
            {t.rd.title}
          </h2>
          <p className="mt-1 text-[13px] text-[#6B7684] dark:text-[#9EA6B2]">
            {t.rd.subtitlePrefix}
            <code className="rounded-md bg-[#E8F3FF] px-1.5 py-0.5 text-[12px] font-semibold text-[#1B64DA] dark:bg-[#3182F6]/20 dark:text-[#64A8FF]">
              R&amp;DConv.xls
            </code>
            {t.rd.subtitleSuffix}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SpreadsheetToolbar
            filenameBase="damodaran-rd-converter"
            getSheets={() => [
              {
                sheetName: 'RD_Schedule',
                rows: [
                  ['Period', 'R&D Expense', 'Unamortized %', 'Unamortized Value', 'Amortization'],
                  ...output.schedule.map((r) => [
                    r.yearLabel,
                    r.rdExpense,
                    r.unamortizedPercent,
                    r.unamortizedValue,
                    r.currentYearAmortization,
                  ]),
                  ['Total', null, null, output.valueOfResearchAsset, output.currentYearAmortization],
                ],
              },
            ]}
            officialUrl="https://pages.stern.nyu.edu/~adamodar/pc/R&DConv.xls"
            officialLabel="R&DConv.xls"
          />
          <button
            onClick={() => setInput(DEFAULT_RD_INPUT)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[12px] font-semibold text-[#4E5968] shadow-toss transition active:scale-[0.98] hover:bg-[#F9FAFB] dark:bg-[#25272C] dark:text-[#D1D6DB]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t.app.resetDefaults}
          </button>
        </div>
      </div>

      <HeroBanner
        eyebrow={t.rd.kpiAsset}
        primaryValue={formatCurrency(output.valueOfResearchAsset, 1) + 'M'}
        badgeText={`${t.rd.kpiDelta} ${output.adjustmentToOperatingIncome >= 0 ? '+' : ''}${formatCurrency(output.adjustmentToOperatingIncome, 1)}M`}
        badgeTone={output.adjustmentToOperatingIncome >= 0 ? 'green' : 'red'}
        description={t.rd.kpiAssetSub}
        secondaryMetrics={[
          {
            label: t.rd.kpiAmort,
            value: formatCurrency(output.currentYearAmortization, 1) + 'M',
            subtext: `${input.amortizableLifeYears}${t.fcff.yrsSuffix} ${t.rd.kpiAmortSub}`,
          },
          {
            label: t.rd.kpiAdjEbit,
            value: formatCurrency(output.adjustedOperatingIncome, 1) + 'M',
            subtext: `${t.rd.repEbit}: ${formatCurrency(input.reportedOperatingIncome, 0)}M`,
          },
          {
            label: t.rd.kpiAdjEquity,
            value: formatCurrency(output.adjustedBookEquity, 1) + 'M',
            subtext: `${t.rd.kpiTaxEffect}: ${formatCurrency(output.taxEffectOfRd, 1)}M`,
          },
        ]}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-5">
          <SectionCard title={t.rd.secInputsTitle}>
            <div className="grid grid-cols-2 gap-3.5">
              <NumberField
                label={t.rd.amortLife}
                value={input.amortizableLifeYears}
                onChange={(v) =>
                  setInput((p) => ({
                    ...p,
                    amortizableLifeYears: Math.max(1, Math.min(10, Math.round(v))),
                  }))
                }
                step={1}
                min={1}
                max={10}
                suffix={t.fcff.yrsSuffix}
              />
              <NumberField
                label={t.rd.curRd}
                value={input.currentYearRd}
                onChange={(v) => setInput((p) => ({ ...p, currentYearRd: v }))}
                step={50}
                prefix="$"
              />
              <NumberField
                label={t.rd.repEbit}
                value={input.reportedOperatingIncome}
                onChange={(v) => setInput((p) => ({ ...p, reportedOperatingIncome: v }))}
                step={100}
                prefix="$"
              />
              <NumberField
                label={t.rd.repEquity}
                value={input.reportedBookEquity}
                onChange={(v) => setInput((p) => ({ ...p, reportedBookEquity: v }))}
                step={200}
                prefix="$"
              />
              <NumberField
                label={t.rd.margTax}
                value={input.marginalTaxRate}
                onChange={(v) => setInput((p) => ({ ...p, marginalTaxRate: v }))}
                isPercent
                step={0.5}
              />
            </div>
          </SectionCard>

          <SectionCard title={t.rd.secHistTitle}>
            <div className="grid grid-cols-2 gap-3.5">
              {Array.from({ length: input.amortizableLifeYears }).map((_, idx) => (
                <NumberField
                  key={idx}
                  label={t.rd.histLabel.replace('{n}', String(idx + 1))}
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
          <SectionCard title={t.rd.tableTitle} subtitle={t.rd.tableSub}>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-[12px] tabular-nums">
                <thead>
                  <tr className="border-b border-[#E5E8EB] text-[#8B95A1] dark:border-white/10">
                    <th className="py-2.5 text-left font-semibold">{t.rd.colPeriod}</th>
                    <th className="px-2 py-2.5 font-semibold">{t.rd.colRdExp}</th>
                    <th className="px-2 py-2.5 font-semibold">{t.rd.colUnamortPct}</th>
                    <th className="px-2 py-2.5 font-semibold text-[#3182F6]">{t.rd.colUnamortVal}</th>
                    <th className="pl-2 py-2.5 font-semibold text-[#008C5F] dark:text-[#3EE0A8]">
                      {t.rd.colAmortThisYr}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2F4F6] dark:divide-white/5">
                  {output.schedule.map((row) => (
                    <tr
                      key={row.yearLabel}
                      className="transition-colors hover:bg-[#F9FAFB] dark:hover:bg-white/5"
                    >
                      <td className="py-2.5 text-left font-semibold text-[#4E5968] dark:text-[#D1D6DB]">
                        {row.yearsAgo === 0
                          ? t.rd.currentRow
                          : t.rd.yearAgoRow.replace('{n}', String(row.yearsAgo))}
                      </td>
                      <td className="px-2 py-2.5">{formatCurrency(row.rdExpense, 1)}</td>
                      <td className="px-2 py-2.5 text-[#6B7684]">
                        {formatPercent(row.unamortizedPercent, 1)}
                      </td>
                      <td className="px-2 py-2.5 font-bold text-[#1B64DA] dark:text-[#64A8FF]">
                        {formatCurrency(row.unamortizedValue, 1)}
                      </td>
                      <td className="pl-2 py-2.5 font-bold text-[#008C5F] dark:text-[#3EE0A8]">
                        {formatCurrency(row.currentYearAmortization, 1)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#E8F3FF]/60 font-bold dark:bg-[#3182F6]/15">
                    <td className="rounded-l-xl py-2.5 pl-2 text-left text-[#1B64DA] dark:text-[#64A8FF]">
                      {t.rd.totalRow}
                    </td>
                    <td className="px-2 py-2.5">—</td>
                    <td className="px-2 py-2.5">—</td>
                    <td className="px-2 py-2.5 text-[#1B64DA] dark:text-[#64A8FF]">
                      {formatCurrency(output.valueOfResearchAsset, 1)}
                    </td>
                    <td className="rounded-r-xl pl-2 pr-2 py-2.5 text-[#008C5F] dark:text-[#3EE0A8]">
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
