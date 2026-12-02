import { useState } from 'react';
import { CalculatorPanel, MetricCardShell, RangeControl } from './MetricDemoPrimitives';
import type { DemoProps } from './ExecutionRateDemo';

interface SeverityBucket {
  key: 'critical' | 'high' | 'medium' | 'low';
  label: string;
  count: number;
  barColor: string;
  textColor: string;
  accent: 'red' | 'charcoal';
}

const INITIAL_BUCKETS: SeverityBucket[] = [
  { key: 'critical', label: '치명', count: 2, barColor: '#E53E3E', textColor: '#E53E3E', accent: 'red' },
  { key: 'high', label: '높음', count: 5, barColor: '#D96B52', textColor: '#D96B52', accent: 'red' },
  { key: 'medium', label: '보통', count: 9, barColor: '#3B4A5A', textColor: '#3B4A5A', accent: 'charcoal' },
  { key: 'low', label: '낮음', count: 6, barColor: '#8B95A1', textColor: '#6B7684', accent: 'charcoal' },
];

export function SeverityDistributionDemo({ compact = false }: DemoProps) {
  const [buckets, setBuckets] = useState<SeverityBucket[]>(INITIAL_BUCKETS);

  const maxCount = Math.max(1, ...buckets.map((b) => b.count));
  const totalCount = buckets.reduce((acc, b) => acc + b.count, 0);
  const highRiskCount = buckets[0].count + buckets[1].count;
  const highRiskRatio = totalCount > 0 ? Math.round((highRiskCount / totalCount) * 100) : 0;

  const card = (
    <MetricCardShell
      titleKo="심각도 분포"
      titleEn="Severity Distribution"
      footerLabel="심각도별 건수"
      compact={compact}
    >
      <div className="w-full max-w-[210px]">
        <div className="flex h-[104px] items-end justify-around border-b border-[#D1D6DB] px-2">
          {buckets.map((bucket) => {
            const heightPx =
              bucket.count === 0 ? 4 : Math.max(12, Math.round((bucket.count / maxCount) * 74));
            return (
              <div key={bucket.key} className="flex flex-col items-center gap-1">
                <span
                  className="text-[12px] font-bold tabular-nums"
                  style={{ color: bucket.textColor }}
                >
                  {bucket.count}
                </span>
                <div
                  style={{ height: `${heightPx}px`, backgroundColor: bucket.barColor }}
                  className="w-7 rounded-t-[3px] transition-all duration-300"
                />
              </div>
            );
          })}
        </div>
        <div className="mt-1.5 flex justify-around px-2 text-[11px] font-semibold text-[#191F28]">
          {buckets.map((bucket) => (
            <span key={bucket.key}>{bucket.label}</span>
          ))}
        </div>
      </div>
    </MetricCardShell>
  );

  if (compact) return card;

  return (
    <div className="space-y-5">
      {card}
      <CalculatorPanel
        formulaText={`총 ${totalCount}건 중 고심각도(치명+높음) ${highRiskCount}건 (${highRiskRatio}%)`}
        onReset={() => setBuckets(INITIAL_BUCKETS)}
      >
        {buckets.map((bucket, idx) => (
          <RangeControl
            key={bucket.key}
            label={`${bucket.label} 등급 건수`}
            value={bucket.count}
            min={0}
            max={25}
            accent={bucket.accent}
            onChange={(next) =>
              setBuckets((prev) =>
                prev.map((item, i) => (i === idx ? { ...item, count: next } : item))
              )
            }
          />
        ))}
      </CalculatorPanel>
    </div>
  );
}
