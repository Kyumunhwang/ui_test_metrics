import type { ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';

interface MetricCardShellProps {
  titleKo: string;
  titleEn: string;
  footerLabel: string;
  children: ReactNode;
  compact?: boolean;
  onClick?: () => void;
  active?: boolean;
}

export function MetricCardShell({
  titleKo,
  titleEn,
  footerLabel,
  children,
  compact = false,
  onClick,
  active = false,
}: MetricCardShellProps) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`group flex w-full flex-col items-center justify-between rounded-2xl border bg-white text-center transition-all ${
        compact
          ? 'min-h-[258px] p-5 hover:-translate-y-0.5 hover:border-[#3182F6]/50 hover:shadow-md'
          : 'mx-auto max-w-[300px] p-6 shadow-sm'
      } ${
        active
          ? 'border-[#3182F6] ring-2 ring-[#3182F6]/15'
          : 'border-[#E5E8EB] shadow-[0_2px_10px_rgba(25,31,40,0.03)]'
      }`}
    >
      <div className="w-full">
        <h3 className="text-[18px] font-extrabold tracking-tight text-[#191F28]">{titleKo}</h3>
        <p className="mt-0.5 text-[11.5px] font-medium tracking-tight text-[#4D8DF6]">{titleEn}</p>
      </div>

      <div className="my-auto flex w-full flex-col items-center justify-center py-3">
        {children}
      </div>

      <p className="w-full text-[12px] font-medium text-[#4E5968]">{footerLabel}</p>
    </Tag>
  );
}

interface SemiCircleGaugeProps {
  numerator: number;
  denominator: number;
  accentColor: string;
  subText: string;
}

export function SemiCircleGauge({
  numerator,
  denominator,
  accentColor,
  subText,
}: SemiCircleGaugeProps) {
  const safeDenom = Math.max(1, denominator);
  const ratio = Math.min(1, Math.max(0, numerator / safeDenom));
  const percent = Math.round(ratio * 100);
  const radius = 56;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference * (1 - ratio);

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[90px] w-[148px]">
        <svg viewBox="0 0 148 90" className="h-full w-full overflow-visible" aria-hidden="true">
          <path
            d="M 18 76 A 56 56 0 0 1 130 76"
            fill="none"
            stroke="#E5E8EB"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 18 76 A 56 56 0 0 1 130 76"
            fill="none"
            stroke={accentColor}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute inset-x-0 bottom-1.5 flex items-center justify-center">
          <span
            className="text-[28px] font-extrabold leading-none tracking-tight tabular-nums"
            style={{ color: accentColor }}
          >
            {percent}%
          </span>
        </div>
      </div>
      <span className="mt-1.5 text-[12.5px] font-medium text-[#6B7684] tabular-nums">
        {subText}
      </span>
    </div>
  );
}

interface CalculatorPanelProps {
  title?: string;
  formulaText: string;
  onReset: () => void;
  children: ReactNode;
}

export function CalculatorPanel({
  title = '분자 · 분모 실시간 계산기',
  formulaText,
  onReset,
  children,
}: CalculatorPanelProps) {
  return (
    <div className="rounded-2xl border border-[#E5E8EB] bg-[#F9FAFB] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-[13px] font-bold text-[#191F28]">{title}</h4>
          <p className="text-[11.5px] font-medium text-[#6B7684]">{formulaText}</p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-lg border border-[#E5E8EB] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#4E5968] transition hover:border-[#3182F6]/40 hover:text-[#3182F6]"
        >
          <RotateCcw className="h-3 w-3" />
          기본값
        </button>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

interface RangeControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  accent?: 'blue' | 'red' | 'charcoal';
  onChange: (next: number) => void;
}

export function RangeControl({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '건',
  accent = 'blue',
  onChange,
}: RangeControlProps) {
  const valueColor =
    accent === 'red'
      ? 'text-[#E53E3E]'
      : accent === 'charcoal'
        ? 'text-[#333D4B]'
        : 'text-[#3182F6]';

  return (
    <div className="flex flex-col gap-1.5 rounded-xl bg-white px-3.5 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-semibold text-[#333D4B]">{label}</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChange(Math.max(min, Number((value - step).toFixed(1))))}
            className="flex h-5 w-5 items-center justify-center rounded border border-[#E5E8EB] text-[12px] font-bold text-[#4E5968] hover:bg-[#F2F4F6]"
            aria-label={`${label} 감소`}
          >
            -
          </button>
          <span className={`min-w-[54px] text-right font-bold tabular-nums ${valueColor}`}>
            {value.toLocaleString()}
            {unit}
          </span>
          <button
            type="button"
            onClick={() => onChange(Math.min(max, Number((value + step).toFixed(1))))}
            className="flex h-5 w-5 items-center justify-center rounded border border-[#E5E8EB] text-[12px] font-bold text-[#4E5968] hover:bg-[#F2F4F6]"
            aria-label={`${label} 증가`}
          >
            +
          </button>
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer rounded-lg bg-[#E5E8EB]"
      />
    </div>
  );
}
