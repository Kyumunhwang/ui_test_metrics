import { useState } from 'react';
import { CalculatorPanel, MetricCardShell, RangeControl } from './MetricDemoPrimitives';
import type { DemoProps } from './ExecutionRateDemo';

export function DefectLeakageDemo({ compact = false }: DemoProps) {
  const [preRelease, setPreRelease] = useState(46);
  const [postRelease, setPostRelease] = useState(4);

  const total = Math.max(1, preRelease + postRelease);
  const prePercent = Math.round((preRelease / total) * 100);
  const postPercent = postRelease === 0 ? 0 : Math.max(6, Math.round((postRelease / total) * 100));
  const leakageRate = Math.round((postRelease / total) * 100);

  const card = (
    <MetricCardShell
      titleKo="결함 누출률"
      titleEn="Defect Leakage"
      footerLabel="출시 후 발견 비율"
      compact={compact}
    >
      <div className="w-full max-w-[214px]">
        <div className="space-y-3 text-left">
          <div className="flex items-center gap-2">
            <span className="w-11 shrink-0 text-[11.5px] font-semibold text-[#191F28]">출시 전</span>
            <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-[#F2F4F6]">
              <div
                className="h-full rounded-full bg-[#3B4A5A] transition-all duration-300"
                style={{ width: `${prePercent}%` }}
              />
            </div>
            <span className="w-9 text-right text-[11.5px] font-bold text-[#4E5968] tabular-nums">
              {preRelease}건
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-11 shrink-0 text-[11.5px] font-semibold text-[#191F28]">출시 후</span>
            <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-[#F2F4F6]">
              <div
                className="h-full rounded-full bg-[#E53E3E] transition-all duration-300"
                style={{ width: `${postPercent}%` }}
              />
            </div>
            <span className="w-9 text-right text-[11.5px] font-bold text-[#E53E3E] tabular-nums">
              {postRelease}건
            </span>
          </div>
        </div>

        <p className="mt-6 text-[12.5px] font-bold text-[#E53E3E] tabular-nums">
          누출률 {postRelease}/{total} = {leakageRate}%
        </p>
      </div>
    </MetricCardShell>
  );

  if (compact) return card;

  return (
    <div className="space-y-5">
      {card}
      <CalculatorPanel
        formulaText={`계산식: ${postRelease} ÷ (${preRelease} + ${postRelease}) = ${leakageRate}%`}
        onReset={() => {
          setPreRelease(46);
          setPostRelease(4);
        }}
      >
        <RangeControl
          label="출시 전 QA 발견 결함"
          value={preRelease}
          min={0}
          max={200}
          accent="charcoal"
          onChange={setPreRelease}
        />
        <RangeControl
          label="출시 후 운영 누출 결함 (분자)"
          value={postRelease}
          min={0}
          max={50}
          accent="red"
          onChange={setPostRelease}
        />
      </CalculatorPanel>
    </div>
  );
}
