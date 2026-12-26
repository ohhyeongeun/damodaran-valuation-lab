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

const MODE_META: Record<
  OptionMode,
  {
    title: string;
    sLabel: string;
    kLabel: string;
    tLabel: string;
    yLabel: string;
    unitSuffix: string;
    desc: string;
  }
> = {
  employee: {
    title: 'Employee Stock Options',
    sLabel: 'Current Stock Price (S)',
    kLabel: 'Exercise / Strike Price (K)',
    tLabel: 'Avg. Maturity (T)',
    yLabel: 'Dividend Yield (y)',
    unitSuffix: '',
    desc: 'Black-Scholes-Merton with iterative warrant dilution adjustment (Damodaran fcfeginzu / empopt).',
  },
  patent: {
    title: 'Real Option: Patent / Delay',
    sLabel: 'PV of Expected Cash Flows ($M)',
    kLabel: 'Development Cost ($M)',
    tLabel: 'Patent Life (Years)',
    yLabel: 'Cost of Delay (1/Life)',
    unitSuffix: 'M',
    desc: 'Values a product patent or natural resource reserve as a call option to delay investment (optval.xls).',
  },
  distressed: {
    title: 'Equity as Call Option (Distressed)',
    sLabel: 'Value of Firm Assets ($M)',
    kLabel: 'Face Value of Debt ($M)',
    tLabel: 'Debt Duration (Years)',
    yLabel: 'Asset Payout / Leakage',
    unitSuffix: 'M',
    desc: 'Values equity in a deeply distressed firm as a call option on firm assets (optval.xls).',
  },
};

export const OptionsView: React.FC = () => {
  const [input, setInput] = useState<OptionInput>(DEFAULT_OPTION_INPUTS.employee);
  const output = useMemo(() => calculateOptionValuation(input), [input]);
  const meta = MODE_META[input.mode];

  const switchMode = (mode: OptionMode) => setInput(DEFAULT_OPTION_INPUTS[mode]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white">
          Black-Scholes-Merton &amp; Real Options Valuation
        </h2>
        <p className="text-xs text-slate-400">{meta.desc}</p>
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
            {MODE_META[m].title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={
            input.mode === 'distressed'
              ? 'Equity Value (Call)'
              : input.mode === 'patent'
              ? 'Value of Patent / Option'
              : 'Call Value / Option'
          }
          value={
            formatCurrency(
              input.mode === 'employee' && input.applyDilutionAdjustment
                ? output.dilutedCallValue
                : output.callValue,
              2
            ) + meta.unitSuffix
          }
          subtext={`Intrinsic: ${formatCurrency(output.intrinsicCall, 2)}${meta.unitSuffix} | Time Val: ${formatCurrency(output.timeValueCall, 2)}${meta.unitSuffix}`}
          accent="indigo"
        />
        {input.mode === 'employee' ? (
          <StatCard
            label="Total Value of Options"
            value={formatCurrency(output.totalOptionValue, 1) + 'M'}
            subtext={`Subtract from Equity Value (${input.optionsOutstanding}M opts)`}
            accent="amber"
          />
        ) : input.mode === 'distressed' ? (
          <StatCard
            label="Implied Market Value of Debt"
            value={formatCurrency(output.impliedDebtValue, 1) + 'M'}
            subtext={`Implied YTM: ${formatPercent(output.impliedYieldToMaturity, 2)}`}
            accent="amber"
          />
        ) : (
          <StatCard
            label="Static NPV (S − K)"
            value={formatCurrency(input.underlyingValue - input.strikePrice, 1) + 'M'}
            subtext="Option value captures upside flexibility"
            accent="amber"
          />
        )}
        <StatCard
          label="Put Value (BSM)"
          value={formatCurrency(output.putValue, 2) + meta.unitSuffix}
          subtext={`d1 = ${formatNumber(output.d1, 3)} | d2 = ${formatNumber(output.d2, 3)}`}
          accent="slate"
        />
        <StatCard
          label="Call Delta (Δ)"
          value={formatNumber(output.deltaCall, 4)}
          subtext={`N(d1)=${formatNumber(output.nd1, 3)} | N(d2)=${formatNumber(output.nd2, 3)}`}
          accent="emerald"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <SectionCard title="Option Parameters">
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
                suffix="yrs"
              />
              <NumberField
                label="Risk-Free Rate (r)"
                value={input.riskFreeRate}
                onChange={(v) => setInput((p) => ({ ...p, riskFreeRate: v }))}
                isPercent
                step={0.1}
              />
              <NumberField
                label="Volatility (σ)"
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
                    label="Shares Out. (M)"
                    value={input.sharesOutstanding}
                    onChange={(v) => setInput((p) => ({ ...p, sharesOutstanding: v }))}
                    step={5}
                  />
                  <NumberField
                    label="Options Out. (M)"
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
                    Apply iterative warrant dilution adjustment
                  </label>
                </>
              )}
            </div>
          </SectionCard>
        </div>

        <div className="xl:col-span-7">
          <SectionCard title="Option Greeks & Diagnostics">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                { name: 'Delta (Δ)', val: formatNumber(output.deltaCall, 4), desc: '∂C / ∂S' },
                { name: 'Gamma (Γ)', val: formatNumber(output.gamma, 5), desc: '∂²C / ∂S²' },
                { name: 'Vega (ν)', val: formatNumber(output.vega, 4), desc: 'Per +1% σ' },
                { name: 'Theta (Θ)', val: formatNumber(output.thetaCall, 4), desc: 'Annual decay' },
                { name: 'Rho (ρ)', val: formatNumber(output.rhoCall, 4), desc: 'Per +1% r' },
                { name: 'N(d2)', val: formatPercent(output.nd2, 2), desc: 'Risk-neutral ITM prob.' },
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
