import React, { useMemo, useState } from 'react';
import {
  DEFAULT_OPTION_INPUTS,
  OptionInput,
  OptionMode,
  calculateOptionValuation,
} from '../engine/options';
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

export const OptionsView: React.FC = () => {
  const { t } = useI18n();
  const [input, setInput] = useState<OptionInput>(DEFAULT_OPTION_INPUTS.employee);
  const output = useMemo(() => calculateOptionValuation(input), [input]);
  const meta = t.options.modes[input.mode];
  const unitSuffix = input.mode === 'employee' ? '' : 'M';

  const switchMode = (mode: OptionMode) => setInput(DEFAULT_OPTION_INPUTS[mode]);

  const primaryVal =
    input.mode === 'employee' && input.applyDilutionAdjustment
      ? output.dilutedCallValue
      : output.callValue;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#191F28] dark:text-white">
            {t.options.title}
          </h2>
          <p className="mt-1 text-[13px] text-[#6B7684] dark:text-[#9EA6B2]">{meta.desc}</p>
        </div>
        <SpreadsheetToolbar
          filenameBase={`damodaran-options-${input.mode}`}
          getSheets={() => [
            {
              sheetName: 'Option_Valuation',
              rows: [
                ['Metric', 'Value'],
                ['Mode', input.mode],
                ['Underlying (S)', input.underlyingValue],
                ['Strike (K)', input.strikePrice],
                ['Time (T)', input.timeToExpiration],
                ['Risk-Free Rate (r)', input.riskFreeRate],
                ['Volatility (sigma)', input.volatility],
                ['Dividend Yield (y)', input.dividendYield],
                ['d1', output.d1],
                ['d2', output.d2],
                ['Call Value', output.callValue],
                ['Put Value', output.putValue],
                ['Diluted Call Value', output.dilutedCallValue],
                ['Delta', output.deltaCall],
                ['Gamma', output.gamma],
                ['Vega', output.vega],
                ['Theta', output.thetaCall],
                ['Rho', output.rhoCall],
              ],
            },
          ]}
          officialUrl={
            input.mode === 'distressed'
              ? 'https://pages.stern.nyu.edu/~adamodar/pc/distress.xls'
              : 'https://pages.stern.nyu.edu/~adamodar/pc/employeeoption.xls'
          }
          officialLabel={input.mode === 'distressed' ? 'distress.xls' : 'employeeoption.xls'}
        />
      </div>

      {/* Toss Mode Pill Switcher */}
      <div className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-white p-1.5 shadow-toss dark:bg-[#1B1D21]">
        {(['employee', 'patent', 'distressed'] as OptionMode[]).map((m) => (
          <button
            key={m}
            onClick={() => switchMode(m)}
            className={`rounded-xl px-4 py-2 text-[12px] font-bold transition active:scale-[0.98] ${
              input.mode === m
                ? 'bg-[#3182F6] text-white shadow-sm'
                : 'text-[#6B7684] hover:text-[#191F28] dark:text-[#9EA6B2] dark:hover:text-white'
            }`}
          >
            {t.options.modes[m].title}
          </button>
        ))}
      </div>

      <HeroBanner
        eyebrow={
          input.mode === 'distressed'
            ? t.options.kpiEquityCall
            : input.mode === 'patent'
            ? t.options.kpiPatentVal
            : t.options.kpiCallPerOpt
        }
        primaryValue={formatCurrency(primaryVal, 2) + unitSuffix}
        badgeText={`Δ ${formatNumber(output.deltaCall, 3)}`}
        badgeTone="blue"
        description={`${t.options.kpiIntrinsic}: ${formatCurrency(output.intrinsicCall, 2)}${unitSuffix} · ${t.options.kpiTimeVal}: ${formatCurrency(output.timeValueCall, 2)}${unitSuffix}`}
        secondaryMetrics={[
          input.mode === 'employee'
            ? {
                label: t.options.kpiTotalOptVal,
                value: formatCurrency(output.totalOptionValue, 1) + 'M',
                subtext: `${t.options.kpiTotalOptSub} (${input.optionsOutstanding}M)`,
              }
            : input.mode === 'distressed'
            ? {
                label: t.options.kpiImpliedDebt,
                value: formatCurrency(output.impliedDebtValue, 1) + 'M',
                subtext: `${t.options.kpiImpliedYtm}: ${formatPercent(output.impliedYieldToMaturity, 2)}`,
              }
            : {
                label: t.options.kpiStaticNpv,
                value: formatCurrency(input.underlyingValue - input.strikePrice, 1) + 'M',
                subtext: t.options.kpiStaticNpvSub,
              },
          {
            label: t.options.kpiPutVal,
            value: formatCurrency(output.putValue, 2) + unitSuffix,
            subtext: `d1=${formatNumber(output.d1, 2)} · d2=${formatNumber(output.d2, 2)}`,
          },
          {
            label: 'N(d1) / N(d2)',
            value: formatPercent(output.nd1, 1),
            subtext: `N(d2): ${formatPercent(output.nd2, 1)}`,
          },
        ]}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <SectionCard title={t.options.secParamsTitle}>
            <div className="grid grid-cols-2 gap-3.5">
              <NumberField
                label={meta.sLabel}
                value={input.underlyingValue}
                onChange={(v) => setInput((p) => ({ ...p, underlyingValue: v }))}
                step={input.mode === 'employee' ? 1 : 10}
                prefix="$"
              />
              <NumberField
                label={meta.kLabel}
                value={input.strikePrice}
                onChange={(v) => setInput((p) => ({ ...p, strikePrice: v }))}
                step={input.mode === 'employee' ? 1 : 10}
                prefix="$"
              />
              <NumberField
                label={meta.tLabel}
                value={input.timeToExpiration}
                onChange={(v) => setInput((p) => ({ ...p, timeToExpiration: Math.max(0.05, v) }))}
                step={0.5}
                min={0.05}
                suffix={t.fcff.yrsSuffix}
              />
              <NumberField
                label={t.options.rf}
                value={input.riskFreeRate}
                onChange={(v) => setInput((p) => ({ ...p, riskFreeRate: v }))}
                isPercent
                step={0.1}
              />
              <NumberField
                label={t.options.vol}
                value={input.volatility}
                onChange={(v) => setInput((p) => ({ ...p, volatility: Math.max(0.01, v) }))}
                isPercent
                step={1}
              />
              <NumberField
                label={meta.yLabel}
                value={input.dividendYield}
                onChange={(v) => setInput((p) => ({ ...p, dividendYield: v }))}
                isPercent
                step={0.25}
              />
              {input.mode === 'employee' && (
                <>
                  <NumberField
                    label={t.options.sharesOut}
                    value={input.sharesOutstanding}
                    onChange={(v) => setInput((p) => ({ ...p, sharesOutstanding: v }))}
                    step={5}
                  />
                  <NumberField
                    label={t.options.optsOut}
                    value={input.optionsOutstanding}
                    onChange={(v) => setInput((p) => ({ ...p, optionsOutstanding: v }))}
                    step={1}
                  />
                  <label className="col-span-2 mt-1 flex cursor-pointer items-center gap-2 text-[12px] font-semibold text-[#4E5968] dark:text-[#B0B8C1]">
                    <input
                      type="checkbox"
                      checked={input.applyDilutionAdjustment}
                      onChange={(e) =>
                        setInput((p) => ({ ...p, applyDilutionAdjustment: e.target.checked }))
                      }
                      className="h-4 w-4 rounded accent-[#3182F6]"
                    />
                    {t.options.applyDilution}
                  </label>
                </>
              )}
            </div>
          </SectionCard>
        </div>

        <div className="xl:col-span-7">
          <SectionCard title={t.options.secGreeksTitle}>
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
              {[
                { name: 'Delta (Δ)', val: formatNumber(output.deltaCall, 4), desc: t.options.greeks.delta },
                { name: 'Gamma (Γ)', val: formatNumber(output.gamma, 5), desc: t.options.greeks.gamma },
                { name: 'Vega (ν)', val: formatNumber(output.vega, 4), desc: t.options.greeks.vega },
                { name: 'Theta (Θ)', val: formatNumber(output.thetaCall, 4), desc: t.options.greeks.theta },
                { name: 'Rho (ρ)', val: formatNumber(output.rhoCall, 4), desc: t.options.greeks.rho },
                { name: 'N(d2)', val: formatPercent(output.nd2, 2), desc: t.options.greeks.nd2 },
              ].map((g) => (
                <div
                  key={g.name}
                  className="rounded-2xl bg-[#F2F4F6] p-4 dark:bg-[#25272C]"
                >
                  <div className="text-[12px] font-semibold text-[#6B7684] dark:text-[#9EA6B2]">
                    {g.name}
                  </div>
                  <div className="mt-1.5 text-xl font-extrabold tabular-nums text-[#191F28] dark:text-white">
                    {g.val}
                  </div>
                  <div className="mt-1 text-[11px] text-[#8B95A1]">{g.desc}</div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
};
