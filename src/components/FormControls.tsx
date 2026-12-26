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
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <label className="text-[12px] font-semibold text-[#4E5968] dark:text-[#B0B8C1]">
          {label}
        </label>
        {hint && <span className="text-[11px] text-[#8B95A1]">{hint}</span>}
      </div>
      <div className="relative flex items-center">
        {prefix && (
          <span className="pointer-events-none absolute left-3.5 text-[13px] font-semibold text-[#8B95A1]">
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
          className={`w-full rounded-2xl border border-transparent bg-[#F2F4F6] py-2.5 text-[14px] font-semibold tabular-nums text-[#191F28] outline-none transition-all hover:bg-[#E8ECEF] focus:border-[#3182F6] focus:bg-white focus:ring-4 focus:ring-[#3182F6]/15 dark:bg-[#25272C] dark:text-[#F2F4F6] dark:hover:bg-[#2C2F36] dark:focus:bg-[#1B1D21] ${
            prefix ? 'pl-8' : 'pl-3.5'
          } ${suffix || isPercent ? 'pr-9' : 'pr-3.5'}`}
        />
        {(suffix || isPercent) && (
          <span className="pointer-events-none absolute right-3.5 text-[12px] font-semibold text-[#8B95A1]">
            {suffix ?? '%'}
          </span>
        )}
      </div>
    </div>
  );
};

export interface HeroMetricItem {
  label: string;
  value: string;
  subtext?: string;
}

interface HeroBannerProps {
  eyebrow: string;
  primaryValue: string;
  badgeText?: string;
  badgeTone?: 'blue' | 'green' | 'red' | 'neutral';
  description?: string;
  secondaryMetrics: HeroMetricItem[];
}

const BADGE_STYLES = {
  blue: 'bg-[#E8F3FF] text-[#1B64DA] dark:bg-[#3182F6]/20 dark:text-[#64A8FF]',
  green: 'bg-[#E6F9F2] text-[#008C5F] dark:bg-[#00B87C]/20 dark:text-[#3EE0A8]',
  red: 'bg-[#FFECEE] text-[#D92B3A] dark:bg-[#F04452]/20 dark:text-[#FF7882]',
  neutral: 'bg-[#F2F4F6] text-[#4E5968] dark:bg-white/10 dark:text-[#B0B8C1]',
};

export const HeroBanner: React.FC<HeroBannerProps> = ({
  eyebrow,
  primaryValue,
  badgeText,
  badgeTone = 'blue',
  description,
  secondaryMetrics,
}) => (
  <div className="rounded-[28px] bg-white p-6 shadow-toss transition-colors dark:bg-[#1B1D21] sm:p-7">
    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-1.5">
        <div className="text-[13px] font-semibold text-[#6B7684] dark:text-[#9EA6B2]">
          {eyebrow}
        </div>
        <div className="flex flex-wrap items-baseline gap-3">
          <div className="text-3xl font-extrabold tracking-tight tabular-nums text-[#191F28] dark:text-white sm:text-4xl">
            {primaryValue}
          </div>
          {badgeText && (
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-[13px] font-bold tabular-nums ${BADGE_STYLES[badgeTone]}`}
            >
              {badgeText}
            </span>
          )}
        </div>
        {description && (
          <p className="text-[13px] text-[#8B95A1] dark:text-[#8B95A1]">{description}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 border-t border-[#F2F4F6] pt-4 dark:border-white/10 sm:grid-cols-3 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
        {secondaryMetrics.map((m) => (
          <div key={m.label} className="min-w-[130px]">
            <div className="text-[12px] font-medium text-[#8B95A1]">{m.label}</div>
            <div className="mt-1 text-[19px] font-bold tracking-tight tabular-nums text-[#191F28] dark:text-[#F2F4F6]">
              {m.value}
            </div>
            {m.subtext && (
              <div className="mt-0.5 text-[11px] text-[#6B7684] dark:text-[#8B95A1]">
                {m.subtext}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </div>
);

interface StatCardProps {
  label: string;
  value: string;
  subtext?: string;
  accent?: 'indigo' | 'emerald' | 'amber' | 'rose' | 'slate';
}

const DOT_MAP = {
  indigo: 'bg-[#3182F6]',
  emerald: 'bg-[#00B87C]',
  amber: 'bg-[#F59E0B]',
  rose: 'bg-[#F04452]',
  slate: 'bg-[#8B95A1]',
};

const VALUE_MAP = {
  indigo: 'text-[#1B64DA] dark:text-[#64A8FF]',
  emerald: 'text-[#008C5F] dark:text-[#3EE0A8]',
  amber: 'text-[#D97706] dark:text-[#FBBF24]',
  rose: 'text-[#D92B3A] dark:text-[#FF7882]',
  slate: 'text-[#191F28] dark:text-white',
};

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  subtext,
  accent = 'slate',
}) => (
  <div className="rounded-[22px] bg-white p-5 shadow-toss transition-all hover:shadow-toss-hover dark:bg-[#1B1D21]">
    <div className="flex items-center gap-2 text-[12px] font-semibold text-[#6B7684] dark:text-[#9EA6B2]">
      <span className={`h-2 w-2 rounded-full ${DOT_MAP[accent]}`} />
      {label}
    </div>
    <div
      className={`mt-2 text-2xl font-extrabold tracking-tight tabular-nums ${VALUE_MAP[accent]}`}
    >
      {value}
    </div>
    {subtext && (
      <div className="mt-1 text-[12px] text-[#8B95A1] dark:text-[#8B95A1]">{subtext}</div>
    )}
  </div>
);

export const SectionCard: React.FC<{
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}> = ({ title, subtitle, action, children, className = '' }) => (
  <div
    className={`rounded-[24px] bg-white p-6 shadow-toss transition-colors dark:bg-[#1B1D21] ${className}`}
  >
    <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 className="text-[16px] font-bold tracking-tight text-[#191F28] dark:text-white">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-0.5 text-[12px] text-[#6B7684] dark:text-[#8B95A1]">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
    {children}
  </div>
);
