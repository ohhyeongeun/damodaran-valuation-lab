import React from 'react';

export function formatCurrency(val: number, decimals = 1, prefix = '$'): string {
  if (!Number.isFinite(val)) return '—';
  const abs = Math.abs(val);
  const formatted = abs.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return val < 0 ? `-${prefix}${formatted}` : `${prefix}${formatted}`;
}

export function formatPercent(val: number, decimals = 2): string {
  if (!Number.isFinite(val)) return '—';
  return `${(val * 100).toFixed(decimals)}%`;
}

export function formatNumber(val: number, decimals = 2): string {
  if (!Number.isFinite(val)) return '—';
  return val.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

interface NumberFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  step?: number;
  min?: number;
  max?: number;
  suffix?: string;
  prefix?: string;
  isPercent?: boolean;
  hint?: string;
}

export const NumberField: React.FC<NumberFieldProps> = ({
  label,
  value,
  onChange,
  step = 0.5,
  min,
  max,
  suffix,
  prefix,
  isPercent = false,
  hint,
}) => {
  const displayValue = isPercent ? Number((value * 100).toFixed(4)) : value;

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-medium text-slate-300">{label}</label>
        {hint && <span className="text-[11px] text-slate-500">{hint}</span>}
      </div>
      <div className="relative flex items-center">
        {prefix && (
          <span className="pointer-events-none absolute left-3 text-xs font-mono text-slate-400">
            {prefix}
          </span>
        )}
        <input
          type="number"
          value={Number.isFinite(displayValue) ? displayValue : ''}
          step={step}
          min={min}
          max={max}
          onChange={(e) => {
            const parsed = parseFloat(e.target.value);
            if (!Number.isNaN(parsed)) {
              onChange(isPercent ? parsed / 100 : parsed);
            }
          }}
          className={`w-full rounded-lg border border-slate-700/80 bg-slate-900/90 py-1.5 text-sm font-mono tabular-nums text-slate-100 outline-none transition focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40 ${
            prefix ? 'pl-7' : 'pl-3'
          } ${suffix || isPercent ? 'pr-8' : 'pr-3'}`}
        />
        {(suffix || isPercent) && (
          <span className="pointer-events-none absolute right-3 text-xs font-mono text-slate-400">
            {suffix ?? '%'}
          </span>
        )}
      </div>
    </div>
  );
};

interface StatCardProps {
  label: string;
  value: string;
  subtext?: string;
  accent?: 'indigo' | 'emerald' | 'amber' | 'rose' | 'slate';
}

const ACCENT_MAP = {
  indigo: 'border-indigo-500/40 bg-indigo-950/30 text-indigo-300',
  emerald: 'border-emerald-500/40 bg-emerald-950/30 text-emerald-300',
  amber: 'border-amber-500/40 bg-amber-950/30 text-amber-300',
  rose: 'border-rose-500/40 bg-rose-950/30 text-rose-300',
  slate: 'border-slate-800 bg-slate-900/70 text-slate-100',
};

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  subtext,
  accent = 'slate',
}) => (
  <div className={`rounded-xl border p-4 ${ACCENT_MAP[accent]}`}>
    <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
      {label}
    </div>
    <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums tracking-tight">
      {value}
    </div>
    {subtext && <div className="mt-1 text-xs text-slate-400">{subtext}</div>}
  </div>
);

export const SectionCard: React.FC<{
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}> = ({ title, subtitle, children, className = '' }) => (
  <div
    className={`rounded-2xl border border-slate-800/90 bg-slate-900/60 p-5 shadow-lg shadow-black/20 ${className}`}
  >
    <div className="mb-4">
      <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
      {subtitle && <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p>}
    </div>
    {children}
  </div>
);
