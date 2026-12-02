import { useState } from 'react';
import { CalculatorPanel, MetricCardShell, RangeControl } from './MetricDemoPrimitives';
import type { DemoProps } from './ExecutionRateDemo';

export function AutomationRateDemo({ compact = false }: DemoProps) {
  const [automated, setAutomated] = useState(200);
  const [totalCases, setTotalCases] = useState(500);

  const safeTotal = Math.max(1, totalCases);
  const clampedAuto = Math.min(automated, safeTotal);
  const ratio = clampedAuto / safeTotal;
  const percent = Math.round(ratio * 100);

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - ratio);

  const card = (
    <MetricCardShell
      titleKo="자동화 비율"
      titleEn="Automation Rate"
      footerLabel="자동으로 도는 비율"
      compact={compact}
    >
      <div className="flex flex-col items-center">
        <div className="relative h-[104px] w-[104px]">
          <svg viewBox="0 0 104 104" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="52" cy="52" r={radius} fill="none" stroke="#E5E8EB" strokeWidth="14" />
            <circle
              cx="52"
              cy="52"
              r={radius}
              fill="none"
              stroke="#1D64EC"
              strokeWidth="14"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-500 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[19px] font-extrabold text-[#1D64EC] tabular-nums">
              {percent}%
            </span>
          </div>
        </div>
        <span className="mt-2 text-[12px] font-medium text-[#6B7684] tabular-nums">
          {clampedAuto.toLocaleString()} / {safeTotal.toLocaleString()} 케이스
        </span>
      </div>
    </MetricCardShell>
  );

  if (compact) return card;

  return (
    <div className="space-y-5">
      {card}
      <CalculatorPanel
        formulaText={`계산식: (${clampedAuto} ÷ ${safeTotal}) × 100 = ${percent}% (수동 ${(safeTotal - clampedAuto).toLocaleString()} 케이스)`}
        onReset={() => {
          setAutomated(200);
          setTotalCases(500);
        }}
      >
        <RangeControl
          label="자동화 케이스 수 (분자)"
          value={clampedAuto}
          min={0}
          max={safeTotal}
          step={10}
          unit="건"
          onChange={setAutomated}
        />
        <RangeControl
          label="전체 테스트 케이스 수 (분모)"
          value={totalCases}
          min={50}
          max={1000}
          step={50}
          unit="건"
          accent="charcoal"
          onChange={(next) => {
            setTotalCases(next);
            if (automated > next) setAutomated(next);
          }}
        />
      </CalculatorPanel>
    </div>
  );
}
