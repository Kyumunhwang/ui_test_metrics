import { LayoutGrid, SlidersHorizontal } from 'lucide-react';
import {
  METRIC_CATEGORIES,
  TEST_METRICS_12_PATTERNS,
  type MetricCategory,
  type MetricId,
} from '../../data/testMetrics12Patterns';

interface SidebarProps {
  selectedId: MetricId;
  viewMode: 'detail' | 'grid';
  activeCategory: '전체' | MetricCategory;
  onSelectMetric: (id: MetricId) => void;
  onToggleViewMode: (mode: 'detail' | 'grid') => void;
  onSelectCategory: (category: '전체' | MetricCategory) => void;
}

export function Sidebar({
  selectedId,
  viewMode,
  activeCategory,
  onSelectMetric,
  onToggleViewMode,
  onSelectCategory,
}: SidebarProps) {
  const filteredMetrics =
    activeCategory === '전체'
      ? TEST_METRICS_12_PATTERNS
      : TEST_METRICS_12_PATTERNS.filter((item) => item.category === activeCategory);

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-[#E5E8EB] bg-white lg:h-screen lg:w-[292px] lg:border-b-0 lg:border-r">
      {/* Brand header */}
      <div className="border-b border-[#E5E8EB] px-5 py-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF2FF] px-2.5 py-1 text-[11px] font-bold text-[#1D64EC]">
            QA Reporting UI · 12 Patterns
          </span>
          <span className="text-[11px] font-semibold text-[#8B95A1]">Zero Chart Lib</span>
        </div>
        <h1 className="mt-2.5 text-[16px] font-extrabold leading-snug tracking-tight text-[#191F28]">
          테스트 지표 12가지,
          <br />
          보고서에 이렇게 써요
        </h1>

        {/* View switcher */}
        <div className="mt-3.5 grid grid-cols-2 gap-1.5 rounded-xl bg-[#F2F4F6] p-1">
          <button
            type="button"
            onClick={() => onToggleViewMode('detail')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[12px] font-bold transition ${
              viewMode === 'detail'
                ? 'bg-white text-[#191F28] shadow-sm'
                : 'text-[#6B7684] hover:text-[#191F28]'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            지표 상세 · 계산
          </button>
          <button
            type="button"
            onClick={() => onToggleViewMode('grid')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[12px] font-bold transition ${
              viewMode === 'grid'
                ? 'bg-white text-[#191F28] shadow-sm'
                : 'text-[#6B7684] hover:text-[#191F28]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            전체 12종 보기
          </button>
        </div>
      </div>

      {/* Category filter pills */}
      <div className="border-b border-[#E5E8EB] px-4 py-2.5">
        <div className="flex flex-wrap gap-1.5">
          {METRIC_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                  isActive
                    ? 'bg-[#191F28] text-white'
                    : 'bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation list 01~12 */}
      <nav
        aria-label="테스트 지표 12가지 목록"
        className="flex-1 overflow-y-auto px-3 py-2.5 lg:space-y-1"
      >
        <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-1 lg:gap-1">
          {filteredMetrics.map((metric) => {
            const isSelected = viewMode === 'detail' && selectedId === metric.id;
            const badgeTone =
              metric.accentTone === 'red'
                ? 'bg-[#FDECEC] text-[#E53E3E]'
                : 'bg-[#EAF2FF] text-[#1D64EC]';

            return (
              <button
                key={metric.id}
                type="button"
                onClick={() => onSelectMetric(metric.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition ${
                  isSelected
                    ? 'bg-[#EAF2FF]/75 ring-1 ring-[#3182F6]/35'
                    : 'hover:bg-[#F2F4F6]/80'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-bold text-[#8B95A1] tabular-nums">
                      {metric.index}
                    </span>
                    <span
                      className={`truncate text-[13px] font-bold ${
                        isSelected ? 'text-[#1D64EC]' : 'text-[#191F28]'
                      }`}
                    >
                      {metric.titleKo}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] font-medium text-[#6B7684]">
                    {metric.titleEn}
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold ${badgeTone}`}
                >
                  {metric.shortFormula}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Footer note */}
      <div className="hidden border-t border-[#E5E8EB] bg-[#F9FAFB] px-4 py-3 text-[11px] leading-relaxed text-[#6B7684] lg:block">
        숫자만 적으면 오해가 생깁니다. <strong className="text-[#333D4B]">분모 기준</strong>과 함께
        시각화해 보고서 설득력을 높이세요.
      </div>
    </aside>
  );
}
