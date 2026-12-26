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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">{t.ddm.title}</h2>
          <p className="text-xs text-slate-400">
            {t.ddm.subtitlePrefix}
            <code className="text-indigo-300">divginzu.xls</code> &amp;{' '}
            <code className="text-indigo-300">fcfeginzu.xls</code>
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
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t.app.resetDefaults}
          </button>
        </div>
      </div>

      {output.error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 p-4 text-sm text-rose-200">
          {t.ddm.errorKeGrowth}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={t.ddm.kpiIntrinsic}
          value={formatCurrency(output.intrinsicValuePerShare, 2)}
          subtext={`${t.ddm.kpiMarketPrice}: ${formatCurrency(input.currentSharePrice, 2)}`}
          accent="indigo"
        />
        <StatCard
          label={t.ddm.kpiUpside}
          value={`${output.upsidePercent >= 0 ? '+' : ''}${formatPercent(output.upsidePercent, 1)}`}
          subtext={`${t.ddm.kpiImpliedPe}: ${formatNumber(output.impliedTrailingPe, 1)}x`}
          accent={output.upsidePercent >= 0 ? 'emerald' : 'rose'}
        />
        <StatCard
          label={t.ddm.kpiJustPe}
          value={`${formatNumber(output.justifiedLeadingPe, 1)}x`}
          subtext={t.ddm.kpiJustPeSub}
          accent="amber"
        />
        <StatCard
          label={t.ddm.kpiJustPbPs}
          value={`${formatNumber(output.justifiedPb, 2)}x | ${formatNumber(output.justifiedPs, 2)}x`}
          subtext={`ROE ${formatPercent(input.roe, 1)} / ${formatPercent(input.netMargin, 1)}`}
          accent="slate"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <SectionCard title={t.ddm.secInputsTitle}>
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
                  {m === 'two-stage' ? t.ddm.twoStage : t.ddm.hModel}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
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
            subtitle={`${t.ddm.tableSub}: ${formatCurrency(output.pvHighGrowth, 2)} | ${formatCurrency(output.pvTerminalValue, 2)}`}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 text-left font-sans">{t.ddm.colYear}</th>
                    <th className="px-2 py-2 font-sans">{t.ddm.colEps}</th>
                    <th className="px-2 py-2 font-sans text-indigo-300">{t.ddm.colCf}</th>
                    <th className="pl-2 py-2 font-sans text-emerald-300">{t.ddm.colPv}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {output.rows.map((r) => (
                    <tr key={r.year} className="hover:bg-slate-800/30">
                      <td className="py-2 text-left font-sans text-slate-300">
                        {formatYearLabel(r.year)}
                      </td>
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
                    <td className="py-2 text-left font-sans text-indigo-200">{t.ddm.termValue}</td>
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
