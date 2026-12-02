import { useState } from 'react';
import { CalculatorPanel, MetricCardShell, RangeControl } from './MetricDemoPrimitives';
import type { DemoProps } from './ExecutionRateDemo';

export function OpenDefectsDemo({ compact = false }: DemoProps) {
  const [critical, setCritical] = useState(0);
  const [high, setHigh] = useState(1);
  const [medium, setMedium] = useState(4);

  const totalOpen = critical + high + medium;
  const releaseBlocked = critical > 0;

  const card = (
    <MetricCardShell
      titleKo="남은 결함"
      titleEn="Open Defects"
      footerLabel="출시 시점 미해결"
      compact={compact}
    >
      <div className="flex w-full max-w-[214px] items-center justify-center gap-4">
        <div className="min-w-[54px] text-center">
          <div className="text-[40px] font-extrabold leading-none text-[#E53E3E] tabular-nums">
            {totalOpen}
          </div>
          <div className="mt-1 text-[11.5px] font-medium text-[#6B7684]">Open</div>
        </div>

        <div className="flex-1 space-y-2 text-left text-[11.5px]">
          <div className="flex items-center justify-between rounded-md bg-[#FDF2F2] px-2.5 py-1">
            <span className="font-semibold text-[#C53030]">치명</span>
            <span className="font-bold text-[#C53030] tabular-nums">{critical}</span>
          </div>
          <div className="flex items-center justify-between rounded-md bg-[#F9F2F2] px-2.5 py-1">
            <span className="font-semibold text-[#4E5968]">높음</span>
            <span className="font-bold text-[#191F28] tabular-nums">{high}</span>
          </div>
          <div className="flex items-center justify-between rounded-md bg-[#F2F4F6] px-2.5 py-1">
            <span className="font-semibold text-[#4E5968]">보통</span>
            <span className="font-bold text-[#191F28] tabular-nums">{medium}</span>
          </div>
        </div>
      </div>
    </MetricCardShell>
  );

  if (compact) return card;

  return (
    <div className="space-y-5">
      {card}
      <CalculatorPanel
        formulaText={
          releaseBlocked
            ? `치명 결함 ${critical}건 잔여 → 출시 보류(No-Go) 권고`
            : `치명 0건 · 높음 ${high}건 · 보통 ${medium}건 (조건부 출시 검토 가능)`
        }
        onReset={() => {
          setCritical(0);
          setHigh(1);
          setMedium(4);
        }}
      >
        <RangeControl
          label="치명 (Critical) 미해결"
          value={critical}
          min={0}
          max={10}
          accent="red"
          onChange={setCritical}
        />
        <RangeControl
          label="높음 (High) 미해결"
          value={high}
          min={0}
          max={20}
          accent="red"
          onChange={setHigh}
        />
        <RangeControl
          label="보통 (Medium) 미해결"
          value={medium}
          min={0}
          max={30}
          accent="charcoal"
          onChange={setMedium}
        />
      </CalculatorPanel>
    </div>
  );
}
