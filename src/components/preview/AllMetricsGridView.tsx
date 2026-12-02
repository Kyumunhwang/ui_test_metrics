import { ArrowUpRight } from 'lucide-react';
import {
  TEST_METRICS_12_PATTERNS,
  type MetricCategory,
  type MetricId,
} from '../../data/testMetrics12Patterns';
import { METRIC_DEMO_COMPONENTS } from './demos';

interface AllMetricsGridViewProps {
  activeCategory: '전체' | MetricCategory;
  selectedId: MetricId;
  onSelectMetric: (id: MetricId) => void;
}

export function AllMetricsGridView({
  activeCategory,
  selectedId,
  onSelectMetric,
}: AllMetricsGridViewProps) {
  const items =
    activeCategory === '전체'
      ? TEST_METRICS_12_PATTERNS
      : TEST_METRICS_12_PATTERNS.filter((item) => item.category === activeCategory);

  return (
    <section className="flex-1 overflow-y-auto bg-[#F2F4F6] px-5 py-7 sm:px-8">
      <div className="mx-auto max-w-[1040px]">
        <header className="mb-7 text-center">
          <p className="text-[12px] font-bold tracking-wide text-[#3182F6]">
            QA REPORT METRICS CHEATSHEET
          </p>
          <h2 className="mt-1 text-[26px] font-extrabold tracking-tight text-[#191F28] sm:text-[30px]">
            테스트 지표 12가지, 보고서에 이렇게 써요
          </h2>
          <p className="mt-2 text-[13.5px] font-medium text-[#6B7684]">
            카드를 클릭하면 분자·분모 실시간 계산기와 복사용 React / HTML 코드를 바로 확인할 수 있습니다.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((metric) => {
            const DemoComponent = METRIC_DEMO_COMPONENTS[metric.id];
            const isSelected = metric.id === selectedId;
            return (
              <div
                key={metric.id}
                onClick={() => onSelectMetric(metric.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectMetric(metric.id);
                  }
                }}
                className={`group relative cursor-pointer rounded-2xl transition ${
                  isSelected ? 'ring-2 ring-[#3182F6]' : ''
                }`}
              >
                <span className="pointer-events-none absolute left-3.5 top-3.5 z-10 text-[11px] font-bold text-[#8B95A1] tabular-nums">
                  {metric.index}
                </span>
                <span className="pointer-events-none absolute right-3.5 top-3.5 z-10 inline-flex items-center gap-0.5 rounded-md bg-[#F2F4F6] px-1.5 py-0.5 text-[10px] font-bold text-[#4E5968] opacity-0 transition group-hover:opacity-100">
                  계산 · 코드
                  <ArrowUpRight className="h-3 w-3" />
                </span>
                <DemoComponent compact />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
