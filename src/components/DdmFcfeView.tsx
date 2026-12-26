import React, { useMemo, useState } from 'react';
import {
  DEFAULT_DDM_INPUT,
  DdmFcfeInput,
  calculateDdmFcfe,
} from '../engine/ddmFcfe';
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

export const DdmFcfeView: React.FC = () => {
  const { t, lang } = useI18n();
  const [input, setInput] = useState<DdmFcfeInput>(DEFAULT_DDM_INPUT);
  const output = useMemo(() => calculateDdmFcfe(input), [input]);

  const setField = <K extends keyof DdmFcfeInput>(key: K, val: DdmFcfeInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: val }));

  const formatYearLabel = (yr: number) =>
    lang === 'zh' ? `第 ${yr} 年` : `${t.fcff.yearPrefix} ${yr}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#191F28] dark:text-white">
            {t.ddm.title}
          </h2>
          <p className="mt-1 text-[13px] text-[#6B7684] dark:text-[#9EA6B2]">
            {t.ddm.subtitlePrefix}
            <code className="rounded-md bg-[#E8F3FF] px-1.5 py-0.5 text-[12px] font-semibold text-[#1B64DA] dark:bg-[#3182F6]/20 dark:text-[#64A8FF]">
              divginzu.xls
            </code>{' '}
            &amp;{' '}
            <code className="rounded-md bg-[#E8F3FF] px-1.5 py-0.5 text-[12px] font-semibold text-[#1B64DA] dark:bg-[#3182F6]/20 dark:text-[#64A8FF]">
              fcfeginzu.xls
            </code>
            {t.ddm.subtitleSuffix}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SpreadsheetToolbar
            filenameBase="damodaran-ddm-fcfe"
            getSheets={() => [
              {
                sheetName: 'DDM_FCFE',
                rows: [
                  ['Year', 'EPS', 'Div / FCFE', 'Present Value'],
                  ...output.rows.map((r) => [`Year ${r.year}`, r.eps, r.cashFlowPerShare, r.pvCashFlow]),
                  ['Terminal Value', null, output.terminalValue, output.pvTerminalValue],
                  ['Intrinsic Value / Share', null, null, output.intrinsicValuePerShare],
                  ['Justified Leading P/E', null, null, output.justifiedLeadingPe],
                  ['Justified P/B', null, null, output.justifiedPb],
                  ['Justified P/S', null, null, output.justifiedPs],
                ],
              },
            ]}
            officialUrl="https://pages.stern.nyu.edu/~adamodar/pc/divginzu.xls"
            officialLabel="divginzu.xls"
          />
          <button
            onClick={() => setInput(DEFAULT_DDM_INPUT)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[12px] font-semibold text-[#4E5968] shadow-toss transition active:scale-[0.98] hover:bg-[#F9FAFB] dark:bg-[#25272C] dark:text-[#D1D6DB]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t.app.resetDefaults}
          </button>
        </div>
      </div>

      {output.error && (
        <div className="rounded-2xl bg-[#FFECEE] p-4 text-[13px] font-semibold text-[#D92B3A] dark:bg-[#F04452]/20 dark:text-[#FF7882]">
          {t.ddm.errorKeGrowth}
        </div>
      )}

      <HeroBanner
        eyebrow={t.ddm.kpiIntrinsic}
        primaryValue={formatCurrency(output.intrinsicValuePerShare, 2)}
        badgeText={`${output.upsidePercent >= 0 ? '+' : ''}${formatPercent(output.upsidePercent, 1)}`}
        badgeTone={output.upsidePercent >= 0 ? 'green' : 'red'}
        description={`${t.ddm.kpiMarketPrice}: ${formatCurrency(input.currentSharePrice, 2)} · ${t.ddm.kpiImpliedPe}: ${formatNumber(output.impliedTrailingPe, 1)}x`}
        secondaryMetrics={[
          {
            label: t.ddm.kpiJustPe,
            value: `${formatNumber(output.justifiedLeadingPe, 1)}x`,
            subtext: t.ddm.kpiJustPeSub,
          },
          {
            label: 'Justified P/B',
            value: `${formatNumber(output.justifiedPb, 2)}x`,
            subtext: `ROE ${formatPercent(input.roe, 1)}`,
          },
          {
            label: 'Justified P/S',
            value: `${formatNumber(output.justifiedPs, 2)}x`,
            subtext: `${t.ddm.netMargin} ${formatPercent(input.netMargin, 1)}`,
          },
        ]}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <SectionCard title={t.ddm.secInputsTitle}>
            <div className="mb-4 flex gap-1.5 rounded-2xl bg-[#F2F4F6] p-1 dark:bg-[#25272C]">
              {(['two-stage', 'h-model'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setField('modelType', m)}
                  className={`flex-1 rounded-xl px-3 py-2 text-[12px] font-bold transition ${
                    input.modelType === m
                      ? 'bg-white text-[#3182F6] shadow-sm dark:bg-[#3182F6] dark:text-white'
                      : 'text-[#6B7684] hover:text-[#191F28] dark:text-[#9EA6B2]'
                  }`}
                >
                  {m === 'two-stage' ? t.ddm.twoStage : t.ddm.hModel}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3.5">
              <NumberField
                label={t.ddm.curEps}
                value={input.currentEps}
                onChange={(v) => setField('currentEps', v)}
                step={0.25}
                prefix="$"
              />
              <NumberField
                label={t.ddm.curPrice}
                value={input.currentSharePrice}
                onChange={(v) => setField('currentSharePrice', v)}
                step={1}
                prefix="$"
              />
              <NumberField
                label={t.ddm.curPayout}
                value={input.currentPayoutRatio}
                onChange={(v) => setField('currentPayoutRatio', v)}
                isPercent
                step={1}
              />
              <NumberField
                label={t.ddm.stablePayout}
                value={input.stablePayoutRatio}
                onChange={(v) => setField('stablePayoutRatio', v)}
                isPercent
                step={1}
              />
              <NumberField
                label={t.ddm.highGrowth}
                value={input.highGrowthRate}
                onChange={(v) => setField('highGrowthRate', v)}
                isPercent
                step={0.5}
              />
              <NumberField
                label={t.ddm.highGrowthYrs}
                value={input.highGrowthYears}
                onChange={(v) => setField('highGrowthYears', Math.max(1, Math.round(v)))}
                step={1}
                min={1}
                max={20}
                suffix={t.fcff.yrsSuffix}
              />
              <NumberField
                label={t.ddm.stableGrowth}
                value={input.stableGrowthRate}
                onChange={(v) => setField('stableGrowthRate', v)}
                isPercent
                step={0.25}
              />
              <NumberField
                label={t.ddm.ke}
                value={input.costOfEquity}
                onChange={(v) => setField('costOfEquity', v)}
                isPercent
                step={0.25}
              />
              <NumberField
                label={t.ddm.roe}
                value={input.roe}
                onChange={(v) => setField('roe', v)}
                isPercent
                step={0.5}
              />
              <NumberField
                label={t.ddm.netMargin}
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
            title={t.ddm.tableTitle}
            subtitle={`${t.ddm.tableSub}: ${formatCurrency(output.pvHighGrowth, 2)} · ${formatCurrency(output.pvTerminalValue, 2)}`}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-right text-[12px] tabular-nums">
                <thead>
                  <tr className="border-b border-[#E5E8EB] text-[#8B95A1] dark:border-white/10">
                    <th className="py-2.5 text-left font-semibold">{t.ddm.colYear}</th>
                    <th className="px-2 py-2.5 font-semibold">{t.ddm.colEps}</th>
                    <th className="px-2 py-2.5 font-semibold text-[#3182F6]">{t.ddm.colCf}</th>
                    <th className="pl-2 py-2.5 font-semibold text-[#008C5F] dark:text-[#3EE0A8]">
                      {t.ddm.colPv}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2F4F6] dark:divide-white/5">
                  {output.rows.map((r) => (
                    <tr
                      key={r.year}
                      className="transition-colors hover:bg-[#F9FAFB] dark:hover:bg-white/5"
                    >
                      <td className="py-2.5 text-left font-semibold text-[#4E5968] dark:text-[#D1D6DB]">
                        {formatYearLabel(r.year)}
                      </td>
                      <td className="px-2 py-2.5">{formatCurrency(r.eps, 2)}</td>
                      <td className="px-2 py-2.5 font-bold text-[#1B64DA] dark:text-[#64A8FF]">
                        {formatCurrency(r.cashFlowPerShare, 2)}
                      </td>
                      <td className="pl-2 py-2.5 font-bold text-[#008C5F] dark:text-[#3EE0A8]">
                        {formatCurrency(r.pvCashFlow, 2)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#E8F3FF]/60 font-bold dark:bg-[#3182F6]/15">
                    <td className="rounded-l-xl py-2.5 pl-2 text-left text-[#1B64DA] dark:text-[#64A8FF]">
                      {t.ddm.termValue}
                    </td>
                    <td className="px-2 py-2.5">—</td>
                    <td className="px-2 py-2.5 text-[#1B64DA] dark:text-[#64A8FF]">
                      {formatCurrency(output.terminalValue, 2)}
                    </td>
                    <td className="rounded-r-xl pl-2 pr-2 py-2.5 text-[#008C5F] dark:text-[#3EE0A8]">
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
