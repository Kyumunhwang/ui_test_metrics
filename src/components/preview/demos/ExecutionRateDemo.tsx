import { useState } from 'react';
import {
  CalculatorPanel,
  MetricCardShell,
  RangeControl,
  SemiCircleGauge,
} from './MetricDemoPrimitives';

export interface DemoProps {
  compact?: boolean;
}

export function ExecutionRateDemo({ compact = false }: DemoProps) {
  const [executed, setExecuted] = useState(490);
  const [planned, setPlanned] = useState(500);

  const safePlanned = Math.max(1, planned);
  const clampedExecuted = Math.min(executed, safePlanned);
  const percent = Math.round((clampedExecuted / safePlanned) * 100);

  const card = (
    <MetricCardShell
      titleKo="수행률"
      titleEn="Execution Rate"
      footerLabel="실행 / 계획"
      compact={compact}
    >
      <SemiCircleGauge
        numerator={clampedExecuted}
        denominator={safePlanned}
        accentColor="#1D64EC"
        subText={`${clampedExecuted.toLocaleString()} / ${safePlanned.toLocaleString()}`}
      />
    </MetricCardShell>
  );

  if (compact) return card;

  return (
    <div className="space-y-5">
      {card}
      <CalculatorPanel
        formulaText={`계산식: (${clampedExecuted} ÷ ${safePlanned}) × 100 = ${percent}% (미실행 ${(safePlanned - clampedExecuted).toLocaleString()}건)`}
        onReset={() => {
          setExecuted(490);
          setPlanned(500);
        }}
      >
        <RangeControl
          label="실행 케이스 (분자)"
          value={clampedExecuted}
          min={0}
          max={safePlanned}
          onChange={setExecuted}
        />
        <RangeControl
          label="계획 케이스 (분모)"
          value={planned}
          min={10}
          max={1000}
          step={10}
          accent="charcoal"
          onChange={(next) => {
            setPlanned(next);
            if (executed > next) setExecuted(next);
          }}
        />
      </CalculatorPanel>
    </div>
  );
}
