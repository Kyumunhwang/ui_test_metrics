import { useState } from 'react';
import {
  CalculatorPanel,
  MetricCardShell,
  RangeControl,
  SemiCircleGauge,
} from './MetricDemoPrimitives';
import type { DemoProps } from './ExecutionRateDemo';

export function ReopenRateDemo({ compact = false }: DemoProps) {
  const [reopened, setReopened] = useState(4);
  const [fixed, setFixed] = useState(50);

  const safeFixed = Math.max(1, fixed);
  const clampedReopened = Math.min(reopened, safeFixed);
  const percent = Math.round((clampedReopened / safeFixed) * 100);

  const card = (
    <MetricCardShell
      titleKo="재오픈율"
      titleEn="Reopen Rate"
      footerLabel="다시 열린 비율"
      compact={compact}
    >
      <SemiCircleGauge
        numerator={clampedReopened}
        denominator={safeFixed}
        accentColor="#E53E3E"
        subText={`재오픈 ${clampedReopened} / 수정 ${safeFixed}`}
      />
    </MetricCardShell>
  );

  if (compact) return card;

  return (
    <div className="space-y-5">
      {card}
      <CalculatorPanel
        formulaText={`계산식: (${clampedReopened} ÷ ${safeFixed}) × 100 = ${percent}%`}
        onReset={() => {
          setReopened(4);
          setFixed(50);
        }}
      >
        <RangeControl
          label="재오픈 결함 수 (분자)"
          value={clampedReopened}
          min={0}
          max={safeFixed}
          accent="red"
          onChange={setReopened}
        />
        <RangeControl
          label="수정 완료 결함 수 (분모)"
          value={fixed}
          min={1}
          max={200}
          accent="charcoal"
          onChange={(next) => {
            setFixed(next);
            if (reopened > next) setReopened(next);
          }}
        />
      </CalculatorPanel>
    </div>
  );
}
