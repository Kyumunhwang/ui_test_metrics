import { useState } from 'react';
import {
  CalculatorPanel,
  MetricCardShell,
  RangeControl,
  SemiCircleGauge,
} from './MetricDemoPrimitives';
import type { DemoProps } from './ExecutionRateDemo';

export function PassRateDemo({ compact = false }: DemoProps) {
  const [passed, setPassed] = useState(451);
  const [executed, setExecuted] = useState(490);

  const safeExecuted = Math.max(1, executed);
  const clampedPassed = Math.min(passed, safeExecuted);
  const percent = Math.round((clampedPassed / safeExecuted) * 100);
  const failed = safeExecuted - clampedPassed;

  const card = (
    <MetricCardShell
      titleKo="통과율"
      titleEn="Pass Rate"
      footerLabel="통과 / 실행"
      compact={compact}
    >
      <SemiCircleGauge
        numerator={clampedPassed}
        denominator={safeExecuted}
        accentColor="#1D64EC"
        subText={`${clampedPassed.toLocaleString()} / ${safeExecuted.toLocaleString()}`}
      />
    </MetricCardShell>
  );

  if (compact) return card;

  return (
    <div className="space-y-5">
      {card}
      <CalculatorPanel
        formulaText={`계산식: (${clampedPassed} ÷ ${safeExecuted}) × 100 = ${percent}% (실패 ${failed.toLocaleString()}건)`}
        onReset={() => {
          setPassed(451);
          setExecuted(490);
        }}
      >
        <RangeControl
          label="통과 케이스 (분자)"
          value={clampedPassed}
          min={0}
          max={safeExecuted}
          onChange={setPassed}
        />
        <RangeControl
          label="실제 실행 케이스 (분모)"
          value={executed}
          min={10}
          max={1000}
          step={10}
          accent="charcoal"
          onChange={(next) => {
            setExecuted(next);
            if (passed > next) setPassed(next);
          }}
        />
      </CalculatorPanel>
    </div>
  );
}
