import { useState } from 'react';
import { CalculatorPanel, MetricCardShell, RangeControl } from './MetricDemoPrimitives';
import type { DemoProps } from './ExecutionRateDemo';

export function MttrDemo({ compact = false }: DemoProps) {
  const [totalDays, setTotalDays] = useState(50);
  const [resolvedCount, setResolvedCount] = useState(20);

  const safeResolved = Math.max(1, resolvedCount);
  const mttr = (totalDays / safeResolved).toFixed(1);

  const card = (
    <MetricCardShell
      titleKo="평균 수정 시간"
      titleEn="Mean Time To Repair (MTTR)"
      footerLabel="등록 → 수정"
      compact={compact}
    >
      <div className="flex items-center justify-center gap-4">
        <svg viewBox="0 0 64 64" className="h-14 w-14 text-[#191F28]" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="26" stroke="currentColor" strokeWidth="2.4" />
          <path
            d="M32 16V32L42 39"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="text-left">
          <div className="text-[28px] font-extrabold leading-none tracking-tight text-[#1D64EC] tabular-nums">
            {mttr}일
          </div>
          <div className="mt-1.5 text-[11px] font-medium text-[#6B7684]">등록 → 수정</div>
        </div>
      </div>
    </MetricCardShell>
  );

  if (compact) return card;

  return (
    <div className="space-y-5">
      {card}
      <CalculatorPanel
        formulaText={`계산식: 총 소요 ${totalDays}일 ÷ 수정 ${safeResolved}건 = 평균 ${mttr}일`}
        onReset={() => {
          setTotalDays(50);
          setResolvedCount(20);
        }}
      >
        <RangeControl
          label="총 수정 소요 일수 합계 (분자)"
          value={totalDays}
          min={1}
          max={300}
          unit="일"
          onChange={setTotalDays}
        />
        <RangeControl
          label="수정 완료 결함 건수 (분모)"
          value={resolvedCount}
          min={1}
          max={100}
          accent="charcoal"
          onChange={setResolvedCount}
        />
      </CalculatorPanel>
    </div>
  );
}
