import { useState } from 'react';
import { CalculatorPanel, MetricCardShell, RangeControl } from './MetricDemoPrimitives';
import type { DemoProps } from './ExecutionRateDemo';

interface ModuleDefect {
  name: string;
  count: number;
}

const INITIAL_MODULES: ModuleDefect[] = [
  { name: '로그인', count: 3 },
  { name: '상품', count: 4 },
  { name: '결제', count: 14 },
  { name: '마이', count: 2 },
];

export function DefectDensityDemo({ compact = false }: DemoProps) {
  const [modules, setModules] = useState<ModuleDefect[]>(INITIAL_MODULES);

  const maxCount = Math.max(1, ...modules.map((m) => m.count));
  const totalCount = modules.reduce((acc, m) => acc + m.count, 0);
  const hotspot = modules.reduce((prev, curr) => (curr.count > prev.count ? curr : prev), modules[0]);

  const card = (
    <MetricCardShell
      titleKo="결함 밀도"
      titleEn="Defect Density"
      footerLabel="결함 / 규모"
      compact={compact}
    >
      <div className="w-full max-w-[210px]">
        <div className="flex h-[104px] items-end justify-around border-b border-[#D1D6DB] px-2">
          {modules.map((item) => {
            const isHotspot = item.count === maxCount && item.count > 0;
            const heightPx = item.count === 0 ? 4 : Math.max(10, Math.round((item.count / maxCount) * 76));
            return (
              <div key={item.name} className="flex flex-col items-center gap-1">
                <span
                  className={`text-[12px] font-bold tabular-nums ${
                    isHotspot ? 'text-[#E53E3E]' : 'text-[#4E5968]'
                  }`}
                >
                  {item.count}
                </span>
                <div
                  style={{ height: `${heightPx}px` }}
                  className={`w-7 rounded-t-[3px] transition-all duration-300 ${
                    isHotspot ? 'bg-[#E53E3E]' : 'bg-[#3B4A5A]'
                  }`}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-1.5 flex justify-around px-2 text-[11px] font-semibold text-[#191F28]">
          {modules.map((item) => (
            <span key={item.name}>{item.name}</span>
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
        formulaText={`총 ${totalCount}건 중 최다 집중 모듈: ${hotspot.name} (${hotspot.count}건 · ${
          totalCount > 0 ? Math.round((hotspot.count / totalCount) * 100) : 0
        }%)`}
        onReset={() => setModules(INITIAL_MODULES)}
      >
        {modules.map((mod, idx) => (
          <RangeControl
            key={mod.name}
            label={`${mod.name} 모듈 결함`}
            value={mod.count}
            min={0}
            max={30}
            accent={mod.count === maxCount && mod.count > 0 ? 'red' : 'charcoal'}
            onChange={(next) =>
              setModules((prev) =>
                prev.map((m, i) => (i === idx ? { ...m, count: next } : m))
              )
            }
          />
        ))}
      </CalculatorPanel>
    </div>
  );
}
