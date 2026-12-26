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
import { useI18n } from '../i18n/I18nContext';
import { SpreadsheetToolbar } from './SpreadsheetToolbar';
import { RotateCcw } from 'lucide-react';

export const WaccView: React.FC = () => {
  const { t } = useI18n();
  const [input, setInput] = useState<WaccInput>(DEFAULT_WACC_INPUT);
  const output = useMemo(() => calculateWacc(input), [input]);

  const setField = <K extends keyof WaccInput>(key: K, val: WaccInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: val }));

  const activeTable = input.firmSize === 'large' ? LARGE_CAP_RATINGS : SMALL_CAP_RATINGS;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">{t.wacc.title}</h2>
          <p className="text-xs text-slate-400">
            {t.wacc.subtitlePrefix}
            <code className="text-indigo-300">wacccalc.xls</code> &amp;{' '}
            <code className="text-indigo-300">ratings.xls</code>
            {t.wacc.subtitleSuffix}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SpreadsheetToolbar
            filenameBase="damodaran-wacc-rating"
            getSheets={() => [
              {
                sheetName: 'WACC_Summary',
                rows: [
                  ['Metric', 'Value'],
                  ['Risk-Free Rate', input.riskFreeRate],
                  ['Total ERP', output.totalErp],
                  ['Unlevered Beta', input.unleveredBeta],
                  ['Levered Beta', output.leveredBeta],
                  ['Cost of Equity', output.costOfEquity],
                  ['Interest Coverage', output.interestCoverageRatio],
                  ['Synthetic Rating', output.syntheticRating],
                  ['Pre-Tax Cost of Debt', output.preTaxCostOfDebt],
                  ['After-Tax Cost of Debt', output.afterTaxCostOfDebt],
                  ['Market Value of Debt ($M)', output.marketValueDebt],
                  ['Equity Weight', output.equityWeight],
                  ['Debt Weight', output.debtWeight],
                  ['WACC', output.wacc],
                ],
              },
            ]}
            officialUrl="https://pages.stern.nyu.edu/~adamodar/pc/wacccalc.xls"
            officialLabel="wacccalc.xls"
          />
          <button
            onClick={() => setInput(DEFAULT_WACC_INPUT)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t.app.resetDefaults}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={t.wacc.kpiWacc}
          value={formatPercent(output.wacc, 2)}
          subtext={`${t.wacc.equityLabel} ${formatPercent(output.equityWeight, 1)} / ${t.wacc.debtLabel} ${formatPercent(output.debtWeight, 1)}`}
          accent="indigo"
        />
        <StatCard
          label={t.wacc.kpiKe}
          value={formatPercent(output.costOfEquity, 2)}
          subtext={`${t.wacc.kpiLeveredBeta}: ${formatNumber(output.leveredBeta, 2)}`}
          accent="emerald"
        />
        <StatCard
          label={t.wacc.kpiKdAfter}
          value={formatPercent(output.afterTaxCostOfDebt, 2)}
          subtext={`${t.wacc.kpiPreTax}: ${formatPercent(output.preTaxCostOfDebt, 2)} (${output.syntheticRating})`}
          accent="amber"
        />
        <StatCard
          label={t.wacc.kpiMvDebt}
          value={formatCurrency(output.marketValueDebt, 0) + 'M'}
          subtext={`${t.wacc.kpiCoverage}: ${formatNumber(output.interestCoverageRatio, 2)}x`}
          accent="slate"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-5">
          <SectionCard title={t.wacc.secKeTitle}>
            <div className="grid grid-cols-2 gap-3">
              <NumberField
                label={t.wacc.rf}
                value={input.riskFreeRate}
                onChange={(v) => setField('riskFreeRate', v)}
                isPercent
                step={0.1}
              />
              <NumberField
                label={t.wacc.matureErp}
                value={input.matureMarketErp}
                onChange={(v) => setField('matureMarketErp', v)}
                isPercent
                step={0.1}
              />
              <NumberField
                label={t.wacc.crp}
                value={input.countryRiskPremium}
                onChange={(v) => setField('countryRiskPremium', v)}
                isPercent
                step={0.1}
              />
              <NumberField
                label={t.wacc.unleveredBeta}
                value={input.unleveredBeta}
                onChange={(v) => setField('unleveredBeta', v)}
                step={0.05}
              />
              <NumberField
                label={t.wacc.margTax}
                value={input.marginalTaxRate}
                onChange={(v) => setField('marginalTaxRate', v)}
                isPercent
                step={0.5}
              />
              <NumberField
                label={t.wacc.mktCap}
                value={input.marketCapEquity}
                onChange={(v) => setField('marketCapEquity', v)}
                step={500}
                prefix="$"
              />
            </div>
          </SectionCard>

          <SectionCard title={t.wacc.secDebtTitle}>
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
                  {sz === 'large' ? t.wacc.largeCap : t.wacc.smallCap}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <NumberField
                label={t.wacc.bookDebt}
                value={input.bookValueDebt}
                onChange={(v) => setField('bookValueDebt', v)}
                step={100}
                prefix="$"
              />
              <NumberField
                label={t.wacc.intExp}
                value={input.interestExpense}
                onChange={(v) => setField('interestExpense', v)}
                step={10}
                prefix="$"
              />
              <NumberField
                label={t.wacc.ebit}
                value={input.ebit}
                onChange={(v) => setField('ebit', v)}
                step={100}
                prefix="$"
              />
              <NumberField
                label={t.wacc.avgMaturity}
                value={input.avgDebtMaturityYears}
                onChange={(v) => setField('avgDebtMaturityYears', v)}
                step={0.5}
                min={0.5}
                suffix={t.fcff.yrsSuffix}
              />
              <NumberField
                label={t.wacc.countrySpread}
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
                  {t.wacc.overrideSpread}
                </label>
                {input.useCustomSpread && (
                  <div className="mt-1.5">
                    <NumberField
                      label={t.wacc.customSpread}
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
          <SectionCard title={t.wacc.secCapStructTitle}>
            <div className="space-y-4">
              <div className="flex h-7 w-full overflow-hidden rounded-lg bg-slate-800">
                <div
                  className="flex items-center justify-center bg-indigo-500 text-xs font-semibold text-white transition-all"
                  style={{ width: `${output.equityWeight * 100}%` }}
                >
                  {t.wacc.equityLabel} {formatPercent(output.equityWeight, 1)}
                </div>
                <div
                  className="flex items-center justify-center bg-amber-500 text-xs font-semibold text-slate-950 transition-all"
                  style={{ width: `${output.debtWeight * 100}%` }}
                >
                  {output.debtWeight > 0.08
                    ? `${t.wacc.debtLabel} ${formatPercent(output.debtWeight, 1)}`
                    : ''}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                  <div className="text-slate-400">{t.wacc.deRatio}</div>
                  <div className="mt-1 font-mono text-base font-semibold text-slate-100">
                    {formatPercent(output.debtToEquityRatio, 2)}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                  <div className="text-slate-400">{t.wacc.companySpread}</div>
                  <div className="mt-1 font-mono text-base font-semibold text-amber-300">
                    {formatPercent(output.companyDefaultSpread, 2)} ({output.syntheticRating})
                  </div>
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard
            title={`${t.wacc.ratingTableTitle} (${input.firmSize === 'large' ? t.wacc.largeCap : t.wacc.smallCap})`}
            subtitle={t.wacc.ratingTableSub}
          >
            <div className="max-h-80 overflow-y-auto">
              <table className="w-full text-right text-xs font-mono tabular-nums">
                <thead className="sticky top-0 bg-slate-900">
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 text-left font-sans">{t.wacc.colRating}</th>
                    <th className="py-2 font-sans">{t.wacc.colMinCov}</th>
                    <th className="py-2 font-sans">{t.wacc.colMaxCov}</th>
                    <th className="py-2 font-sans">{t.wacc.colSpread}</th>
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
