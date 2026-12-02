import { useState } from 'react';
import { CalculatorPanel, MetricCardShell, RangeControl } from './MetricDemoPrimitives';
import type { DemoProps } from './ExecutionRateDemo';

export function CodeCoverageDemo({ compact = false }: DemoProps) {
  const [lineCovered, setLineCovered] = useState(820);
  const [lineTotal, setLineTotal] = useState(1000);
  const [branchCovered, setBranchCovered] = useState(320);
  const [branchTotal, setBranchTotal] = useState(500);

  const safeLineTotal = Math.max(1, lineTotal);
  const safeBranchTotal = Math.max(1, branchTotal);
  const clampedLine = Math.min(lineCovered, safeLineTotal);
  const clampedBranch = Math.min(branchCovered, safeBranchTotal);
  const linePercent = Math.round((clampedLine / safeLineTotal) * 100);
  const branchPercent = Math.round((clampedBranch / safeBranchTotal) * 100);

  const card = (
    <MetricCardShell
      titleKo="코드 커버리지"
      titleEn="Code Coverage"
      footerLabel="실행한 코드 비율"
      compact={compact}
    >
      <div className="w-full max-w-[214px] space-y-4 text-left">
        <div className="flex items-center gap-2.5">
          <span className="w-7 shrink-0 text-[12px] font-bold text-[#191F28]">라인</span>
          <div className="h-4 flex-1 overflow-hidden rounded-[4px] bg-[#EEF1F4]">
            <div
              className="h-full rounded-[4px] bg-[#1D64EC] transition-all duration-300"
              style={{ width: `${linePercent}%` }}
            />
          </div>
          <span className="w-9 text-right text-[11.5px] font-bold text-[#1D64EC] tabular-nums">
            {linePercent}%
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="w-7 shrink-0 text-[12px] font-bold text-[#191F28]">분기</span>
          <div className="h-4 flex-1 overflow-hidden rounded-[4px] bg-[#EEF1F4]">
            <div
              className="h-full rounded-[4px] bg-[#3B4A5A] transition-all duration-300"
              style={{ width: `${branchPercent}%` }}
            />
          </div>
          <span className="w-9 text-right text-[11.5px] font-bold text-[#4E5968] tabular-nums">
            {branchPercent}%
          </span>
        </div>
      </div>
    </MetricCardShell>
  );

  if (compact) return card;

  return (
    <div className="space-y-5">
      {card}
      <CalculatorPanel
        formulaText={`라인 ${clampedLine}/${safeLineTotal} (${linePercent}%) · 분기 ${clampedBranch}/${safeBranchTotal} (${branchPercent}%)`}
        onReset={() => {
          setLineCovered(820);
          setLineTotal(1000);
          setBranchCovered(320);
          setBranchTotal(500);
        }}
      >
        <RangeControl
          label="실행된 라인 수"
          value={clampedLine}
          min={0}
          max={safeLineTotal}
          step={10}
          unit="줄"
          onChange={setLineCovered}
        />
        <RangeControl
          label="전체 라인 수 (분모)"
          value={lineTotal}
          min={100}
          max={2000}
          step={50}
          unit="줄"
          accent="charcoal"
          onChange={(next) => {
            setLineTotal(next);
            if (lineCovered > next) setLineCovered(next);
          }}
        />
        <RangeControl
          label="실행된 조건 분기 수"
          value={clampedBranch}
          min={0}
          max={safeBranchTotal}
          step={5}
          unit="분기"
          onChange={setBranchCovered}
        />
        <RangeControl
          label="전체 분기 수 (분모)"
          value={branchTotal}
          min={50}
          max={1000}
          step={25}
          unit="분기"
          accent="charcoal"
          onChange={(next) => {
            setBranchTotal(next);
            if (branchCovered > next) setBranchCovered(next);
          }}
        />
      </CalculatorPanel>
    </div>
  );
}
