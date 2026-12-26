import React, { useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_FCFF_INPUT,
  FcffGinzuInput,
  buildFcffSensitivity,
  calculateFcffGinzu,
} from '../engine/fcffGinzu';
import {
  NumberField,
  SectionCard,
  StatCard,
  formatCurrency,
  formatNumber,
  formatPercent,
} from './FormControls';
import { SpreadsheetToolbar } from './SpreadsheetToolbar';
import { SheetExportSpec } from '../engine/spreadsheetBridge';
import { useI18n } from '../i18n/I18nContext';
import { RotateCcw } from 'lucide-react';

export const FcffGinzuView: React.FC<{ importedPatch?: Partial<FcffGinzuInput> | null }> = ({
  importedPatch,
}) => {
  const { t, lang } = useI18n();
  const [input, setInput] = useState<FcffGinzuInput>(DEFAULT_FCFF_INPUT);

  useEffect(() => {
    if (importedPatch && Object.keys(importedPatch).length > 0) {
      setInput((prev) => ({ ...prev, ...importedPatch }));
    }
  }, [importedPatch]);

  const output = useMemo(() => calculateFcffGinzu(input), [input]);
  const sensitivity = useMemo(() => buildFcffSensitivity(input), [input]);

  const setField = <K extends keyof FcffGinzuInput>(key: K, val: FcffGinzuInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: val }));

  const maxFcff = Math.max(
    1,
    ...output.rows.map((r) => Math.max(Math.abs(r.fcff), Math.abs(r.pvFcff)))
  );

  const formatYearLabel = (yr: number) =>
    lang === 'zh' ? `第 ${yr} 年` : `${t.fcff.yearPrefix} ${yr}`;

  const getExportSheets = (): SheetExportSpec[] => [
    {
      sheetName: 'FCFF_Projection',
      rows: [
        ['Year', 'Growth', 'Revenue', 'Margin', 'EBIT', 'TaxRate', 'EBIT(1-t)', 'Reinvestment', 'FCFF', 'WACC', 'DiscountFactor', 'PV(FCFF)'],
        ...output.rows.map((r) => [
          `Year ${r.year}`,
          r.revenueGrowth,
          r.revenue,
          r.operatingMargin,
          r.ebit,
          r.taxRate,
          r.ebitAfterTax,
          r.reinvestment,
          r.fcff,
          r.wacc,
          r.discountFactor,
          r.pvFcff,
        ]),
        [
          'Terminal',
          output.terminalRow.revenueGrowth,
          output.terminalRow.revenue,
          output.terminalRow.operatingMargin,
          output.terminalRow.ebit,
          output.terminalRow.taxRate,
          output.terminalRow.ebitAfterTax,
          output.terminalRow.reinvestment,
          output.terminalRow.fcff,
          output.terminalRow.wacc,
          output.terminalRow.discountFactor,
          output.pvTerminalValue,
        ],
      ],
    },
    {
      sheetName: 'Valuation_Summary',
      rows: [
        ['Metric', 'Value'],
        ['Base Revenues ($M)', input.baseRevenues],
        ['Current Operating Margin', input.currentOperatingMargin],
        ['Target Operating Margin', input.targetOperatingMargin],
        ['Revenue Growth Y1-Y5', input.revenueGrowthYr1To5],
        ['Terminal Growth Rate', input.terminalGrowthRate],
        ['Initial WACC', input.initialWacc],
        ['Terminal WACC', input.terminalWacc],
        ['PV of Explicit FCFF ($M)', output.pvExplicitFcff],
        ['PV of Terminal Value ($M)', output.pvTerminalValue],
        ['Value of Operating Assets ($M)', output.adjustedOperatingAssets],
        ['Equity Value in Common Stock ($M)', output.equityValueInCommonStock],
        ['Estimated Value per Share ($)', output.valuePerShare],
        ['Current Share Price ($)', input.currentSharePrice],
        ['Implied Upside / Downside', output.upsidePercent],
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">{t.fcff.title}</h2>
          <p className="text-xs text-slate-400">
            {t.fcff.subtitlePrefix}
            <code className="text-indigo-300">fcffginzu.xls</code>
            {t.fcff.subtitleSuffix}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SpreadsheetToolbar
            filenameBase="damodaran-fcff-ginzu"
            getSheets={getExportSheets}
            officialUrl="https://pages.stern.nyu.edu/~adamodar/pc/fcffginzu.xlsx"
            officialLabel="fcffginzu.xlsx"
          />
          <button
            onClick={() => setInput(DEFAULT_FCFF_INPUT)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t.app.resetDefaults}
          </button>
        </div>
      </div>

      {output.error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 p-4 text-sm text-rose-200">
          {t.fcff.errorWaccGrowth}
        </div>
      )}

      {/* Headline KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={t.fcff.kpiValuePerShare}
          value={formatCurrency(output.valuePerShare, 2)}
          subtext={`${t.fcff.kpiMarketPrice}: ${formatCurrency(input.currentSharePrice, 2)}`}
          accent="indigo"
        />
        <StatCard
          label={t.fcff.kpiUpside}
          value={`${output.upsidePercent >= 0 ? '+' : ''}${formatPercent(output.upsidePercent, 1)}`}
          subtext={output.upsidePercent >= 0 ? t.fcff.kpiUndervalued : t.fcff.kpiOvervalued}
          accent={output.upsidePercent >= 0 ? 'emerald' : 'rose'}
        />
        <StatCard
          label={t.fcff.kpiEv}
          value={formatCurrency(output.adjustedOperatingAssets, 0) + 'M'}
          subtext={`${t.fcff.kpiPvTvShare}: ${formatPercent(output.terminalValueShareOfEv, 1)}`}
          accent="slate"
        />
        <StatCard
          label={t.fcff.kpiEquityCommon}
          value={formatCurrency(output.equityValueInCommonStock, 0) + 'M'}
          subtext={`${t.fcff.kpiTermReinv}: ${formatPercent(output.impliedTerminalReinvestmentRate, 1)}`}
          accent="amber"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Inputs */}
        <div className="space-y-5 xl:col-span-4">
          <SectionCard title={t.fcff.secOperatingTitle} subtitle={t.fcff.secOperatingSub}>
            <div className="grid grid-cols-2 gap-3">
              <NumberField
                label={t.fcff.baseRevenues}
                value={input.baseRevenues}
                onChange={(v) => setField('baseRevenues', v)}
                step={500}
                prefix="$"
              />
              <NumberField
                label={t.fcff.salesToCap}
                value={input.salesToCapitalRatio}
                onChange={(v) => setField('salesToCapitalRatio', v)}
                step={0.1}
                min={0.1}
              />
              <NumberField
                label={t.fcff.revGrowth1To5}
                value={input.revenueGrowthYr1To5}
                onChange={(v) => setField('revenueGrowthYr1To5', v)}
                isPercent
                step={0.5}
              />
              <NumberField
                label={t.fcff.termGrowth}
                value={input.terminalGrowthRate}
                onChange={(v) => setField('terminalGrowthRate', v)}
                isPercent
                step={0.25}
              />
              <NumberField
                label={t.fcff.curMargin}
                value={input.currentOperatingMargin}
                onChange={(v) => setField('currentOperatingMargin', v)}
                isPercent
                step={0.5}
              />
              <NumberField
                label={t.fcff.targetMargin}
                value={input.targetOperatingMargin}
                onChange={(v) => setField('targetOperatingMargin', v)}
                isPercent
                step={0.5}
              />
              <NumberField
                label={t.fcff.yrsToMargin}
                value={input.yearsToTargetMargin}
                onChange={(v) => setField('yearsToTargetMargin', v)}
                step={1}
                min={1}
                max={10}
                suffix={t.fcff.yrsSuffix}
              />
              <NumberField
                label={t.fcff.termRoic}
                value={input.terminalRoic}
                onChange={(v) => setField('terminalRoic', v)}
                isPercent
                step={0.5}
              />
              <NumberField
                label={t.fcff.effTax}
                value={input.effectiveTaxRate}
                onChange={(v) => setField('effectiveTaxRate', v)}
                isPercent
                step={0.5}
              />
              <NumberField
                label={t.fcff.margTax}
                value={input.marginalTaxRate}
                onChange={(v) => setField('marginalTaxRate', v)}
                isPercent
                step={0.5}
              />
              <NumberField
                label={t.fcff.initWacc}
                value={input.initialWacc}
                onChange={(v) => setField('initialWacc', v)}
                isPercent
                step={0.25}
              />
              <NumberField
                label={t.fcff.termWacc}
                value={input.terminalWacc}
                onChange={(v) => setField('terminalWacc', v)}
                isPercent
                step={0.25}
              />
            </div>
          </SectionCard>

          <SectionCard title={t.fcff.secBridgeTitle}>
            <div className="grid grid-cols-2 gap-3">
              <NumberField
                label={t.fcff.cash}
                value={input.cash}
                onChange={(v) => setField('cash', v)}
                step={100}
                prefix="$"
              />
              <NumberField
                label={t.fcff.totalDebt}
                value={input.totalDebt}
                onChange={(v) => setField('totalDebt', v)}
                step={100}
                prefix="$"
              />
              <NumberField
                label={t.fcff.minority}
                value={input.minorityInterests}
                onChange={(v) => setField('minorityInterests', v)}
                step={50}
                prefix="$"
              />
              <NumberField
                label={t.fcff.nonOpAssets}
                value={input.nonOperatingAssets}
                onChange={(v) => setField('nonOperatingAssets', v)}
                step={50}
                prefix="$"
              />
              <NumberField
                label={t.fcff.empOptions}
                value={input.valueOfOptions}
                onChange={(v) => setField('valueOfOptions', v)}
                step={10}
                prefix="$"
              />
              <NumberField
                label={t.fcff.sharesOut}
                value={input.sharesOutstanding}
                onChange={(v) => setField('sharesOutstanding', v)}
                step={5}
                min={0.1}
              />
              <NumberField
                label={t.fcff.curPrice}
                value={input.currentSharePrice}
                onChange={(v) => setField('currentSharePrice', v)}
                step={1}
                prefix="$"
              />
              <NumberField
                label={t.fcff.probFailure}
                value={input.probabilityOfFailure}
                onChange={(v) => setField('probabilityOfFailure', v)}
                isPercent
                step={1}
                min={0}
                max={100}
              />
            </div>
          </SectionCard>
        </div>

        {/* Outputs & Charts */}
        <div className="space-y-6 xl:col-span-8">
          <SectionCard title={t.fcff.chartTitle} subtitle={t.fcff.chartSub}>
            <div className="flex h-48 items-end gap-2 pt-4">
              {output.rows.map((r) => {
                const fcffPct = Math.min(100, (Math.max(0, r.fcff) / maxFcff) * 100);
                const pvPct = Math.min(100, (Math.max(0, r.pvFcff) / maxFcff) * 100);
                return (
                  <div key={r.year} className="flex flex-1 flex-col items-center gap-1.5">
                    <div className="flex h-36 w-full items-end justify-center gap-1">
                      <div
                        title={`Y${r.year} FCFF: ${formatCurrency(r.fcff, 1)}M`}
                        className="w-2/5 rounded-t bg-indigo-500/80 transition-all"
                        style={{ height: `${Math.max(2, fcffPct)}%` }}
                      />
                      <div
                        title={`Y${r.year} PV(FCFF): ${formatCurrency(r.pvFcff, 1)}M`}
                        className="w-2/5 rounded-t bg-emerald-400/85 transition-all"
                        style={{ height: `${Math.max(2, pvPct)}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">Y{r.year}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-indigo-500/80" /> {t.fcff.nominalFcff}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-emerald-400/85" /> {t.fcff.pvFcff}
              </span>
              <span className="ml-auto font-mono text-slate-300">
                PV(Y1–10): {formatCurrency(output.pvExplicitFcff, 1)}M | PV(TV):{' '}
                {formatCurrency(output.pvTerminalValue, 1)}M
              </span>
            </div>
          </SectionCard>

          <SectionCard title={t.fcff.tableTitle}>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 pr-3 text-left font-sans">{t.fcff.colYear}</th>
                    <th className="px-2 py-2 font-sans">{t.fcff.colGrowth}</th>
                    <th className="px-2 py-2 font-sans">{t.fcff.colRevenue}</th>
                    <th className="px-2 py-2 font-sans">{t.fcff.colMargin}</th>
                    <th className="px-2 py-2 font-sans">{t.fcff.colEbitAfterTax}</th>
                    <th className="px-2 py-2 font-sans">{t.fcff.colReinv}</th>
                    <th className="px-2 py-2 font-sans text-indigo-300">{t.fcff.colFcff}</th>
                    <th className="px-2 py-2 font-sans">{t.fcff.colWacc}</th>
                    <th className="pl-2 py-2 font-sans text-emerald-300">{t.fcff.colPv}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {output.rows.map((r) => (
                    <tr key={r.year} className="hover:bg-slate-800/30">
                      <td className="py-1.5 pr-3 text-left font-sans font-medium text-slate-300">
                        {typeof r.year === 'number' ? formatYearLabel(r.year) : t.fcff.terminal}
                      </td>
                      <td className="px-2 py-1.5 text-slate-400">{formatPercent(r.revenueGrowth, 1)}</td>
                      <td className="px-2 py-1.5">{formatNumber(r.revenue, 0)}</td>
                      <td className="px-2 py-1.5 text-slate-400">{formatPercent(r.operatingMargin, 1)}</td>
                      <td className="px-2 py-1.5">{formatNumber(r.ebitAfterTax, 0)}</td>
                      <td className="px-2 py-1.5 text-slate-400">{formatNumber(r.reinvestment, 0)}</td>
                      <td className="px-2 py-1.5 text-indigo-300">{formatNumber(r.fcff, 0)}</td>
                      <td className="px-2 py-1.5 text-slate-400">{formatPercent(r.wacc, 2)}</td>
                      <td className="pl-2 py-1.5 text-emerald-300">{formatNumber(r.pvFcff, 0)}</td>
                    </tr>
                  ))}
                  <tr className="bg-indigo-950/30 font-semibold">
                    <td className="py-2 pr-3 text-left font-sans text-indigo-200">{t.fcff.terminal}</td>
                    <td className="px-2 py-2">{formatPercent(output.terminalRow.revenueGrowth, 1)}</td>
                    <td className="px-2 py-2">{formatNumber(output.terminalRow.revenue, 0)}</td>
                    <td className="px-2 py-2">{formatPercent(output.terminalRow.operatingMargin, 1)}</td>
                    <td className="px-2 py-2">{formatNumber(output.terminalRow.ebitAfterTax, 0)}</td>
                    <td className="px-2 py-2">{formatNumber(output.terminalRow.reinvestment, 0)}</td>
                    <td className="px-2 py-2 text-indigo-300">{formatNumber(output.terminalRow.fcff, 0)}</td>
                    <td className="px-2 py-2">{formatPercent(output.terminalRow.wacc, 2)}</td>
                    <td className="pl-2 py-2 text-emerald-300">
                      {formatNumber(output.pvTerminalValue, 0)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </SectionCard>

          <SectionCard title={t.fcff.sensTitle} subtitle={t.fcff.sensSub}>
            <div className="overflow-x-auto">
              <table className="w-full text-center text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 text-left font-sans">{t.fcff.sensCorner}</th>
                    {sensitivity.growths.map((g, i) => (
                      <th key={i} className="px-2 py-2">
                        {formatPercent(g, 2)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {sensitivity.waccs.map((w, rIdx) => (
                    <tr key={rIdx}>
                      <td className="py-2 text-left font-semibold text-slate-300">
                        {formatPercent(w, 2)}
                      </td>
                      {sensitivity.matrix[rIdx].map((val, cIdx) => {
                        const isCenter = rIdx === 2 && cIdx === 2;
                        const isUndervalued = val !== null && val >= input.currentSharePrice;
                        return (
                          <td
                            key={cIdx}
                            className={`rounded px-2 py-2 ${
                              isCenter
                                ? 'bg-indigo-600/30 font-bold text-indigo-200 ring-1 ring-indigo-400/60'
                                : isUndervalued
                                ? 'text-emerald-300'
                                : 'text-rose-300'
                            }`}
                          >
                            {val === null ? 'N/A' : formatCurrency(val, 2)}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
};
