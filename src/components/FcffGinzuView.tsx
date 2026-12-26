import React, { useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_FCFF_INPUT,
  FcffGinzuInput,
  buildFcffSensitivity,
  calculateFcffGinzu,
} from '../engine/fcffGinzu';
import {
  HeroBanner,
  NumberField,
  SectionCard,
  formatCurrency,
  formatNumber,
  formatPercent,
} from './FormControls';
import { SpreadsheetToolbar } from './SpreadsheetToolbar';
import { SheetExportSpec } from '../engine/spreadsheetBridge';
import { useI18n } from '../i18n/I18nContext';
import { RotateCcw } from 'lucide-react';

const FCFF_PRESETS: {
  id: string;
  label: { en: string; ko: string; zh: string };
  patch: Partial<FcffGinzuInput>;
}[] = [
  {
    id: 'balanced',
    label: { en: 'Balanced Tech', ko: '기본 테크 우량주', zh: '均衡科技股' },
    patch: DEFAULT_FCFF_INPUT,
  },
  {
    id: 'highgrowth',
    label: { en: 'High-Growth SaaS', ko: '고성장 SaaS', zh: '高增长 SaaS' },
    patch: {
      ...DEFAULT_FCFF_INPUT,
      baseRevenues: 2500,
      currentOperatingMargin: 0.05,
      targetOperatingMargin: 0.28,
      yearsToTargetMargin: 7,
      revenueGrowthYr1To5: 0.25,
      salesToCapitalRatio: 2.4,
      initialWacc: 0.105,
      terminalWacc: 0.085,
      cash: 800,
      totalDebt: 300,
      sharesOutstanding: 100,
      currentSharePrice: 95,
    },
  },
  {
    id: 'mature',
    label: { en: 'Mature Blue Chip', ko: '성숙 배당 우량주', zh: '成熟蓝筹股' },
    patch: {
      ...DEFAULT_FCFF_INPUT,
      baseRevenues: 45000,
      currentOperatingMargin: 0.18,
      targetOperatingMargin: 0.19,
      yearsToTargetMargin: 3,
      revenueGrowthYr1To5: 0.055,
      terminalGrowthRate: 0.035,
      salesToCapitalRatio: 1.6,
      initialWacc: 0.078,
      terminalWacc: 0.075,
      cash: 5000,
      totalDebt: 12000,
      sharesOutstanding: 600,
      currentSharePrice: 110,
    },
  },
];

export const FcffGinzuView: React.FC<{ importedPatch?: Partial<FcffGinzuInput> | null }> = ({
  importedPatch,
}) => {
  const { t, lang } = useI18n();
  const [input, setInput] = useState<FcffGinzuInput>(DEFAULT_FCFF_INPUT);
  const [activePreset, setActivePreset] = useState<string>('balanced');

  useEffect(() => {
    if (importedPatch && Object.keys(importedPatch).length > 0) {
      setInput((prev) => ({ ...prev, ...importedPatch }));
      setActivePreset('custom');
    }
  }, [importedPatch]);

  const output = useMemo(() => calculateFcffGinzu(input), [input]);
  const sensitivity = useMemo(() => buildFcffSensitivity(input), [input]);

  const setField = <K extends keyof FcffGinzuInput>(key: K, val: FcffGinzuInput[K]) => {
    setActivePreset('custom');
    setInput((prev) => ({ ...prev, [key]: val }));
  };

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
        [
          'Year',
          'Growth',
          'Revenue',
          'Margin',
          'EBIT',
          'TaxRate',
          'EBIT(1-t)',
          'Reinvestment',
          'FCFF',
          'WACC',
          'DiscountFactor',
          'PV(FCFF)',
        ],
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
      {/* Page Title & Action Bar */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#191F28] dark:text-white">
            {t.fcff.title}
          </h2>
          <p className="mt-1 text-[13px] text-[#6B7684] dark:text-[#9EA6B2]">
            {t.fcff.subtitlePrefix}
            <code className="rounded-md bg-[#E8F3FF] px-1.5 py-0.5 text-[12px] font-semibold text-[#1B64DA] dark:bg-[#3182F6]/20 dark:text-[#64A8FF]">
              fcffginzu.xlsx
            </code>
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
            onClick={() => {
              setInput(DEFAULT_FCFF_INPUT);
              setActivePreset('balanced');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[12px] font-semibold text-[#4E5968] shadow-toss transition active:scale-[0.98] hover:bg-[#F9FAFB] dark:bg-[#25272C] dark:text-[#D1D6DB]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t.app.resetDefaults}
          </button>
        </div>
      </div>

      {/* Toss-Style Quick Preset Chips */}
      <div className="flex flex-wrap items-center gap-2">
        {FCFF_PRESETS.map((p) => (
          <button
            key={p.id}
            onClick={() => {
              setInput((prev) => ({ ...prev, ...p.patch }));
              setActivePreset(p.id);
            }}
            className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition active:scale-[0.97] ${
              activePreset === p.id
                ? 'bg-[#3182F6] text-white shadow-sm shadow-[#3182F6]/30'
                : 'bg-white text-[#4E5968] shadow-toss hover:text-[#191F28] dark:bg-[#1B1D21] dark:text-[#9EA6B2] dark:hover:text-white'
            }`}
          >
            {p.label[lang]}
          </button>
        ))}
      </div>

      {output.error && (
        <div className="rounded-2xl bg-[#FFECEE] p-4 text-[13px] font-semibold text-[#D92B3A] dark:bg-[#F04452]/20 dark:text-[#FF7882]">
          {t.fcff.errorWaccGrowth}
        </div>
      )}

      {/* Toss Hero Summary Banner */}
      <HeroBanner
        eyebrow={t.fcff.kpiValuePerShare}
        primaryValue={formatCurrency(output.valuePerShare, 2)}
        badgeText={`${output.upsidePercent >= 0 ? '+' : ''}${formatPercent(output.upsidePercent, 1)} · ${
          output.upsidePercent >= 0 ? t.fcff.kpiUndervalued : t.fcff.kpiOvervalued
        }`}
        badgeTone={output.upsidePercent >= 0 ? 'green' : 'red'}
        description={`${t.fcff.kpiMarketPrice}: ${formatCurrency(input.currentSharePrice, 2)}`}
        secondaryMetrics={[
          {
            label: t.fcff.kpiEv,
            value: formatCurrency(output.adjustedOperatingAssets, 0) + 'M',
            subtext: `${t.fcff.kpiPvTvShare}: ${formatPercent(output.terminalValueShareOfEv, 1)}`,
          },
          {
            label: t.fcff.kpiEquityCommon,
            value: formatCurrency(output.equityValueInCommonStock, 0) + 'M',
            subtext: `${t.fcff.kpiTermReinv}: ${formatPercent(output.impliedTerminalReinvestmentRate, 1)}`,
          },
          {
            label: 'PV(Y1–10) / PV(TV)',
            value: `${formatCurrency(output.pvExplicitFcff, 0)}M`,
            subtext: `TV PV: ${formatCurrency(output.pvTerminalValue, 0)}M`,
          },
        ]}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Inputs */}
        <div className="space-y-5 xl:col-span-4">
          <SectionCard title={t.fcff.secOperatingTitle} subtitle={t.fcff.secOperatingSub}>
            <div className="grid grid-cols-2 gap-3.5">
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
            <div className="grid grid-cols-2 gap-3.5">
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
            <div className="flex h-48 items-end gap-2.5 pt-4">
              {output.rows.map((r) => {
                const fcffPct = Math.min(100, (Math.max(0, r.fcff) / maxFcff) * 100);
                const pvPct = Math.min(100, (Math.max(0, r.pvFcff) / maxFcff) * 100);
                return (
                  <div key={r.year} className="flex flex-1 flex-col items-center gap-2">
                    <div className="flex h-36 w-full items-end justify-center gap-1">
                      <div
                        title={`Y${r.year} FCFF: ${formatCurrency(r.fcff, 1)}M`}
                        className="w-2/5 rounded-t-lg bg-[#3182F6] transition-all duration-300"
                        style={{ height: `${Math.max(4, fcffPct)}%` }}
                      />
                      <div
                        title={`Y${r.year} PV(FCFF): ${formatCurrency(r.pvFcff, 1)}M`}
                        className="w-2/5 rounded-t-lg bg-[#00B87C] transition-all duration-300"
                        style={{ height: `${Math.max(4, pvPct)}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-[#8B95A1]">Y{r.year}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#F2F4F6] pt-3 text-[12px] text-[#6B7684] dark:border-white/10 dark:text-[#9EA6B2]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <span className="h-2.5 w-2.5 rounded-full bg-[#3182F6]" /> {t.fcff.nominalFcff}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <span className="h-2.5 w-2.5 rounded-full bg-[#00B87C]" /> {t.fcff.pvFcff}
              </span>
              <span className="ml-auto font-semibold tabular-nums text-[#191F28] dark:text-[#F2F4F6]">
                PV(Y1–10): {formatCurrency(output.pvExplicitFcff, 1)}M · PV(TV):{' '}
                {formatCurrency(output.pvTerminalValue, 1)}M
              </span>
            </div>
          </SectionCard>

          <SectionCard title={t.fcff.tableTitle}>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-[12px] tabular-nums">
                <thead>
                  <tr className="border-b border-[#E5E8EB] text-[#8B95A1] dark:border-white/10">
                    <th className="py-2.5 pr-3 text-left font-semibold">{t.fcff.colYear}</th>
                    <th className="px-2 py-2.5 font-semibold">{t.fcff.colGrowth}</th>
                    <th className="px-2 py-2.5 font-semibold">{t.fcff.colRevenue}</th>
                    <th className="px-2 py-2.5 font-semibold">{t.fcff.colMargin}</th>
                    <th className="px-2 py-2.5 font-semibold">{t.fcff.colEbitAfterTax}</th>
                    <th className="px-2 py-2.5 font-semibold">{t.fcff.colReinv}</th>
                    <th className="px-2 py-2.5 font-semibold text-[#3182F6]">{t.fcff.colFcff}</th>
                    <th className="px-2 py-2.5 font-semibold">{t.fcff.colWacc}</th>
                    <th className="pl-2 py-2.5 font-semibold text-[#008C5F] dark:text-[#3EE0A8]">
                      {t.fcff.colPv}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2F4F6] dark:divide-white/5">
                  {output.rows.map((r) => (
                    <tr
                      key={r.year}
                      className="transition-colors hover:bg-[#F9FAFB] dark:hover:bg-white/5"
                    >
                      <td className="py-2 pr-3 text-left font-semibold text-[#4E5968] dark:text-[#D1D6DB]">
                        {typeof r.year === 'number' ? formatYearLabel(r.year) : t.fcff.terminal}
                      </td>
                      <td className="px-2 py-2 text-[#6B7684]">{formatPercent(r.revenueGrowth, 1)}</td>
                      <td className="px-2 py-2 font-medium text-[#191F28] dark:text-[#F2F4F6]">
                        {formatNumber(r.revenue, 0)}
                      </td>
                      <td className="px-2 py-2 text-[#6B7684]">{formatPercent(r.operatingMargin, 1)}</td>
                      <td className="px-2 py-2">{formatNumber(r.ebitAfterTax, 0)}</td>
                      <td className="px-2 py-2 text-[#6B7684]">{formatNumber(r.reinvestment, 0)}</td>
                      <td className="px-2 py-2 font-bold text-[#1B64DA] dark:text-[#64A8FF]">
                        {formatNumber(r.fcff, 0)}
                      </td>
                      <td className="px-2 py-2 text-[#6B7684]">{formatPercent(r.wacc, 2)}</td>
                      <td className="pl-2 py-2 font-bold text-[#008C5F] dark:text-[#3EE0A8]">
                        {formatNumber(r.pvFcff, 0)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#E8F3FF]/60 font-bold dark:bg-[#3182F6]/15">
                    <td className="rounded-l-xl py-2.5 pl-2 pr-3 text-left text-[#1B64DA] dark:text-[#64A8FF]">
                      {t.fcff.terminal}
                    </td>
                    <td className="px-2 py-2.5">{formatPercent(output.terminalRow.revenueGrowth, 1)}</td>
                    <td className="px-2 py-2.5">{formatNumber(output.terminalRow.revenue, 0)}</td>
                    <td className="px-2 py-2.5">{formatPercent(output.terminalRow.operatingMargin, 1)}</td>
                    <td className="px-2 py-2.5">{formatNumber(output.terminalRow.ebitAfterTax, 0)}</td>
                    <td className="px-2 py-2.5">{formatNumber(output.terminalRow.reinvestment, 0)}</td>
                    <td className="px-2 py-2.5 text-[#1B64DA] dark:text-[#64A8FF]">
                      {formatNumber(output.terminalRow.fcff, 0)}
                    </td>
                    <td className="px-2 py-2.5">{formatPercent(output.terminalRow.wacc, 2)}</td>
                    <td className="rounded-r-xl pl-2 pr-2 py-2.5 text-[#008C5F] dark:text-[#3EE0A8]">
                      {formatNumber(output.pvTerminalValue, 0)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </SectionCard>

          <SectionCard title={t.fcff.sensTitle} subtitle={t.fcff.sensSub}>
            <div className="overflow-x-auto">
              <table className="w-full text-center text-[12px] tabular-nums">
                <thead>
                  <tr className="border-b border-[#E5E8EB] text-[#8B95A1] dark:border-white/10">
                    <th className="py-2.5 text-left font-semibold">{t.fcff.sensCorner}</th>
                    {sensitivity.growths.map((g, i) => (
                      <th key={i} className="px-2 py-2.5 font-semibold">
                        {formatPercent(g, 2)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2F4F6] dark:divide-white/5">
                  {sensitivity.waccs.map((w, rIdx) => (
                    <tr key={rIdx}>
                      <td className="py-2.5 text-left font-bold text-[#4E5968] dark:text-[#D1D6DB]">
                        {formatPercent(w, 2)}
                      </td>
                      {sensitivity.matrix[rIdx].map((val, cIdx) => {
                        const isCenter = rIdx === 2 && cIdx === 2;
                        const isUndervalued = val !== null && val >= input.currentSharePrice;
                        return (
                          <td key={cIdx} className="p-1">
                            <div
                              className={`rounded-xl py-1.5 font-bold ${
                                isCenter
                                  ? 'bg-[#3182F6] text-white shadow-sm'
                                  : isUndervalued
                                  ? 'bg-[#E6F9F2] text-[#008C5F] dark:bg-[#00B87C]/15 dark:text-[#3EE0A8]'
                                  : 'bg-[#FFECEE] text-[#D92B3A] dark:bg-[#F04452]/15 dark:text-[#FF7882]'
                              }`}
                            >
                              {val === null ? 'N/A' : formatCurrency(val, 2)}
                            </div>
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
