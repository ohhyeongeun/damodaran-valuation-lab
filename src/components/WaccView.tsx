import React, { useMemo, useState } from 'react';
import {
  DEFAULT_WACC_INPUT,
  LARGE_CAP_RATINGS,
  SMALL_CAP_RATINGS,
  WaccInput,
  calculateWacc,
} from '../engine/wacc';
import {
  HeroBanner,
  NumberField,
  SectionCard,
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
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#191F28] dark:text-white">
            {t.wacc.title}
          </h2>
          <p className="mt-1 text-[13px] text-[#6B7684] dark:text-[#9EA6B2]">
            {t.wacc.subtitlePrefix}
            <code className="rounded-md bg-[#E8F3FF] px-1.5 py-0.5 text-[12px] font-semibold text-[#1B64DA] dark:bg-[#3182F6]/20 dark:text-[#64A8FF]">
              wacccalc.xls
            </code>{' '}
            &amp;{' '}
            <code className="rounded-md bg-[#E8F3FF] px-1.5 py-0.5 text-[12px] font-semibold text-[#1B64DA] dark:bg-[#3182F6]/20 dark:text-[#64A8FF]">
              ratings.xls
            </code>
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
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[12px] font-semibold text-[#4E5968] shadow-toss transition active:scale-[0.98] hover:bg-[#F9FAFB] dark:bg-[#25272C] dark:text-[#D1D6DB]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t.app.resetDefaults}
          </button>
        </div>
      </div>

      <HeroBanner
        eyebrow={t.wacc.kpiWacc}
        primaryValue={formatPercent(output.wacc, 2)}
        badgeText={`Rating ${output.syntheticRating}`}
        badgeTone="blue"
        description={`${t.wacc.equityLabel} ${formatPercent(output.equityWeight, 1)} · ${t.wacc.debtLabel} ${formatPercent(output.debtWeight, 1)}`}
        secondaryMetrics={[
          {
            label: t.wacc.kpiKe,
            value: formatPercent(output.costOfEquity, 2),
            subtext: `${t.wacc.kpiLeveredBeta}: ${formatNumber(output.leveredBeta, 2)}`,
          },
          {
            label: t.wacc.kpiKdAfter,
            value: formatPercent(output.afterTaxCostOfDebt, 2),
            subtext: `${t.wacc.kpiPreTax}: ${formatPercent(output.preTaxCostOfDebt, 2)}`,
          },
          {
            label: t.wacc.kpiMvDebt,
            value: formatCurrency(output.marketValueDebt, 0) + 'M',
            subtext: `${t.wacc.kpiCoverage}: ${formatNumber(output.interestCoverageRatio, 2)}x`,
          },
        ]}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-5">
          <SectionCard title={t.wacc.secKeTitle}>
            <div className="grid grid-cols-2 gap-3.5">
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
            <div className="mb-4 flex gap-1.5 rounded-2xl bg-[#F2F4F6] p-1 dark:bg-[#25272C]">
              {(['large', 'small'] as const).map((sz) => (
                <button
                  key={sz}
                  onClick={() => setField('firmSize', sz)}
                  className={`flex-1 rounded-xl px-3 py-2 text-[12px] font-bold transition ${
                    input.firmSize === sz
                      ? 'bg-white text-[#3182F6] shadow-sm dark:bg-[#3182F6] dark:text-white'
                      : 'text-[#6B7684] hover:text-[#191F28] dark:text-[#9EA6B2]'
                  }`}
                >
                  {sz === 'large' ? t.wacc.largeCap : t.wacc.smallCap}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3.5">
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
                <label className="flex cursor-pointer items-center gap-2 text-[12px] font-semibold text-[#4E5968] dark:text-[#B0B8C1]">
                  <input
                    type="checkbox"
                    checked={input.useCustomSpread}
                    onChange={(e) => setField('useCustomSpread', e.target.checked)}
                    className="h-4 w-4 rounded accent-[#3182F6]"
                  />
                  {t.wacc.overrideSpread}
                </label>
                {input.useCustomSpread && (
                  <div className="mt-2">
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
              <div className="flex h-9 w-full overflow-hidden rounded-2xl bg-[#F2F4F6] dark:bg-[#25272C]">
                <div
                  className="flex items-center justify-center bg-[#3182F6] text-[12px] font-bold text-white transition-all duration-300"
                  style={{ width: `${output.equityWeight * 100}%` }}
                >
                  {t.wacc.equityLabel} {formatPercent(output.equityWeight, 1)}
                </div>
                <div
                  className="flex items-center justify-center bg-[#00B87C] text-[12px] font-bold text-white transition-all duration-300"
                  style={{ width: `${output.debtWeight * 100}%` }}
                >
                  {output.debtWeight > 0.08
                    ? `${t.wacc.debtLabel} ${formatPercent(output.debtWeight, 1)}`
                    : ''}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#F2F4F6] p-4 dark:bg-[#25272C]">
                  <div className="text-[12px] font-medium text-[#6B7684] dark:text-[#9EA6B2]">
                    {t.wacc.deRatio}
                  </div>
                  <div className="mt-1 text-lg font-extrabold tabular-nums text-[#191F28] dark:text-white">
                    {formatPercent(output.debtToEquityRatio, 2)}
                  </div>
                </div>
                <div className="rounded-2xl bg-[#F2F4F6] p-4 dark:bg-[#25272C]">
                  <div className="text-[12px] font-medium text-[#6B7684] dark:text-[#9EA6B2]">
                    {t.wacc.companySpread}
                  </div>
                  <div className="mt-1 text-lg font-extrabold tabular-nums text-[#1B64DA] dark:text-[#64A8FF]">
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
              <table className="w-full text-right text-[12px] tabular-nums">
                <thead className="sticky top-0 bg-white dark:bg-[#1B1D21]">
                  <tr className="border-b border-[#E5E8EB] text-[#8B95A1] dark:border-white/10">
                    <th className="py-2.5 text-left font-semibold">{t.wacc.colRating}</th>
                    <th className="py-2.5 font-semibold">{t.wacc.colMinCov}</th>
                    <th className="py-2.5 font-semibold">{t.wacc.colMaxCov}</th>
                    <th className="py-2.5 font-semibold">{t.wacc.colSpread}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2F4F6] dark:divide-white/5">
                  {activeTable.map((band) => {
                    const isMatch = band.rating === output.syntheticRating;
                    return (
                      <tr
                        key={band.rating}
                        className={
                          isMatch
                            ? 'bg-[#E8F3FF] font-bold text-[#1B64DA] dark:bg-[#3182F6]/20 dark:text-[#64A8FF]'
                            : 'text-[#4E5968] hover:bg-[#F9FAFB] dark:text-[#D1D6DB] dark:hover:bg-white/5'
                        }
                      >
                        <td className="py-2 pl-2 text-left">{band.rating}</td>
                        <td className="py-2">
                          {Number.isFinite(band.minCoverage) ? `${band.minCoverage.toFixed(2)}x` : '−∞'}
                        </td>
                        <td className="py-2">
                          {Number.isFinite(band.maxCoverage) ? `${band.maxCoverage.toFixed(2)}x` : '+∞'}
                        </td>
                        <td className="py-2 pr-2">{formatPercent(band.spread, 2)}</td>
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
