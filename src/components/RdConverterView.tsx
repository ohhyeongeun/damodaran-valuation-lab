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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">{t.rd.title}</h2>
          <p className="text-xs text-slate-400">
            {t.rd.subtitlePrefix}
            <code className="text-indigo-300">R&amp;DConv.xls</code>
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
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t.app.resetDefaults}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={t.rd.kpiAsset}
          value={formatCurrency(output.valueOfResearchAsset, 1) + 'M'}
          subtext={t.rd.kpiAssetSub}
          accent="indigo"
        />
        <StatCard
          label={t.rd.kpiAmort}
          value={formatCurrency(output.currentYearAmortization, 1) + 'M'}
          subtext={`${input.amortizableLifeYears}${t.fcff.yrsSuffix} ${t.rd.kpiAmortSub}`}
          accent="slate"
        />
        <StatCard
          label={t.rd.kpiAdjEbit}
          value={formatCurrency(output.adjustedOperatingIncome, 1) + 'M'}
          subtext={`${t.rd.kpiDelta}: ${output.adjustmentToOperatingIncome >= 0 ? '+' : ''}${formatCurrency(output.adjustmentToOperatingIncome, 1)}M`}
          accent="emerald"
        />
        <StatCard
          label={t.rd.kpiAdjEquity}
          value={formatCurrency(output.adjustedBookEquity, 1) + 'M'}
          subtext={`${t.rd.kpiTaxEffect}: ${formatCurrency(output.taxEffectOfRd, 1)}M`}
          accent="amber"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-5">
          <SectionCard title={t.rd.secInputsTitle}>
            <div className="grid grid-cols-2 gap-3">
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
            <div className="grid grid-cols-2 gap-3">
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
              <table className="w-full text-right text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 text-left font-sans">{t.rd.colPeriod}</th>
                    <th className="px-2 py-2 font-sans">{t.rd.colRdExp}</th>
                    <th className="px-2 py-2 font-sans">{t.rd.colUnamortPct}</th>
                    <th className="px-2 py-2 font-sans text-indigo-300">{t.rd.colUnamortVal}</th>
                    <th className="pl-2 py-2 font-sans text-amber-300">{t.rd.colAmortThisYr}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {output.schedule.map((row) => (
                    <tr key={row.yearLabel} className="hover:bg-slate-800/30">
                      <td className="py-2 text-left font-sans text-slate-300">
                        {row.yearsAgo === 0
                          ? t.rd.currentRow
                          : t.rd.yearAgoRow.replace('{n}', String(row.yearsAgo))}
                      </td>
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
                    <td className="py-2 text-left font-sans text-indigo-200">{t.rd.totalRow}</td>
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
