import React, { useMemo, useState } from 'react';
import {
  DEFAULT_OPTION_INPUTS,
  OptionInput,
  OptionMode,
  calculateOptionValuation,
} from '../engine/options';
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

export const OptionsView: React.FC = () => {
  const { t } = useI18n();
  const [input, setInput] = useState<OptionInput>(DEFAULT_OPTION_INPUTS.employee);
  const output = useMemo(() => calculateOptionValuation(input), [input]);
  const meta = t.options.modes[input.mode];
  const unitSuffix = input.mode === 'employee' ? '' : 'M';

  const switchMode = (mode: OptionMode) => setInput(DEFAULT_OPTION_INPUTS[mode]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">{t.options.title}</h2>
          <p className="text-xs text-slate-400">{meta.desc}</p>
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

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-2">
        {(['employee', 'patent', 'distressed'] as OptionMode[]).map((m) => (
          <button
            key={m}
            onClick={() => switchMode(m)}
            className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition ${
              input.mode === m
                ? 'border-indigo-500 bg-indigo-500/20 text-indigo-200'
                : 'border-slate-700 bg-slate-900/70 text-slate-400 hover:text-slate-200'
            }`}
          >
            {t.options.modes[m].title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={
            input.mode === 'distressed'
              ? t.options.kpiEquityCall
              : input.mode === 'patent'
              ? t.options.kpiPatentVal
              : t.options.kpiCallPerOpt
          }
          value={
            formatCurrency(
              input.mode === 'employee' && input.applyDilutionAdjustment
                ? output.dilutedCallValue
                : output.callValue,
              2
            ) + unitSuffix
          }
          subtext={`${t.options.kpiIntrinsic}: ${formatCurrency(output.intrinsicCall, 2)}${unitSuffix} | ${t.options.kpiTimeVal}: ${formatCurrency(output.timeValueCall, 2)}${unitSuffix}`}
          accent="indigo"
        />
        {input.mode === 'employee' ? (
          <StatCard
            label={t.options.kpiTotalOptVal}
            value={formatCurrency(output.totalOptionValue, 1) + 'M'}
            subtext={`${t.options.kpiTotalOptSub} (${input.optionsOutstanding}M)`}
            accent="amber"
          />
        ) : input.mode === 'distressed' ? (
          <StatCard
            label={t.options.kpiImpliedDebt}
            value={formatCurrency(output.impliedDebtValue, 1) + 'M'}
            subtext={`${t.options.kpiImpliedYtm}: ${formatPercent(output.impliedYieldToMaturity, 2)}`}
            accent="amber"
          />
        ) : (
          <StatCard
            label={t.options.kpiStaticNpv}
            value={formatCurrency(input.underlyingValue - input.strikePrice, 1) + 'M'}
            subtext={t.options.kpiStaticNpvSub}
            accent="amber"
          />
        )}
        <StatCard
          label={t.options.kpiPutVal}
          value={formatCurrency(output.putValue, 2) + unitSuffix}
          subtext={`d1 = ${formatNumber(output.d1, 3)} | d2 = ${formatNumber(output.d2, 3)}`}
          accent="slate"
        />
        <StatCard
          label={t.options.kpiDelta}
          value={formatNumber(output.deltaCall, 4)}
          subtext={`N(d1)=${formatNumber(output.nd1, 3)} | N(d2)=${formatNumber(output.nd2, 3)}`}
          accent="emerald"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <SectionCard title={t.options.secParamsTitle}>
            <div className="grid grid-cols-2 gap-3">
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
                  <label className="col-span-2 mt-1 flex cursor-pointer items-center gap-2 text-xs text-slate-300">
                    <input
                      type="checkbox"
                      checked={input.applyDilutionAdjustment}
                      onChange={(e) =>
                        setInput((p) => ({ ...p, applyDilutionAdjustment: e.target.checked }))
                      }
                      className="rounded border-slate-600 bg-slate-900 text-indigo-500"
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
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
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
                  className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5"
                >
                  <div className="text-xs text-slate-400">{g.name}</div>
                  <div className="mt-1 font-mono text-lg font-semibold text-slate-100">
                    {g.val}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">{g.desc}</div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
};
