import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info,
  LayoutGrid,
} from 'lucide-react';
import {
  TEST_METRICS_12_PATTERNS,
  type MetricId,
  type MetricPattern,
} from '../../data/testMetrics12Patterns';
import { METRIC_DEMO_COMPONENTS } from './demos';

interface ReportStageProps {
  metric: MetricPattern;
  onSelectMetric: (id: MetricId) => void;
  onOpenGrid: () => void;
}

export function ReportStage({ metric, onSelectMetric, onOpenGrid }: ReportStageProps) {
  const DemoComponent = METRIC_DEMO_COMPONENTS[metric.id];
  const currentIdx = TEST_METRICS_12_PATTERNS.findIndex((m) => m.id === metric.id);
  const prevMetric =
    TEST_METRICS_12_PATTERNS[
      (currentIdx - 1 + TEST_METRICS_12_PATTERNS.length) % TEST_METRICS_12_PATTERNS.length
    ];
  const nextMetric =
    TEST_METRICS_12_PATTERNS[(currentIdx + 1) % TEST_METRICS_12_PATTERNS.length];

  return (
    <main className="flex-1 overflow-y-auto bg-[#F2F4F6] px-5 py-6 sm:px-7">
      <div className="mx-auto max-w-[660px] space-y-5">
        {/* Top stage bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-[#191F28] px-2.5 py-1 text-[11px] font-bold text-white tabular-nums">
              {metric.index} / 12
            </span>
            <span className="rounded-lg bg-white px-2.5 py-1 text-[11.5px] font-bold text-[#4E5968] shadow-sm">
              {metric.category}
            </span>
            <span
              className={`rounded-lg px-2.5 py-1 text-[11.5px] font-bold ${
                metric.accentTone === 'red'
                  ? 'bg-[#FDECEC] text-[#E53E3E]'
                  : 'bg-[#EAF2FF] text-[#1D64EC]'
              }`}
            >
              기준: {metric.shortFormula}
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenGrid}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E8EB] bg-white px-3 py-1.5 text-[12px] font-bold text-[#333D4B] shadow-sm transition hover:border-[#3182F6]/40 hover:text-[#3182F6]"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            12종 전체 보기
          </button>
        </div>

        {/* Metric summary card */}
        <div className="rounded-2xl border border-[#E5E8EB] bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="text-[22px] font-extrabold tracking-tight text-[#191F28]">
                {metric.titleKo}
              </h2>
              <p className="text-[13px] font-semibold text-[#3182F6]">{metric.titleEn}</p>
            </div>
            <div className="rounded-xl bg-[#F2F4F6] px-3 py-1.5 text-right">
              <div className="text-[10.5px] font-semibold text-[#6B7684]">산출 공식</div>
              <div className="text-[12px] font-bold text-[#191F28]">{metric.formulaExpression}</div>
            </div>
          </div>

          <p className="mt-3 text-[13.5px] leading-relaxed text-[#4E5968]">{metric.summary}</p>
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#F9FAFB] px-3.5 py-2 text-[12px] text-[#333D4B]">
            <Info className="h-4 w-4 shrink-0 text-[#3182F6]" />
            <span>
              <strong className="font-bold">분모 기준:</strong> {metric.denominatorDesc}
            </span>
          </div>
        </div>

        {/* Interactive Demo & Real-time Calculator */}
        <section aria-label="인터랙티브 미리보기 및 계산기" className="rounded-2xl border border-[#E5E8EB] bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-[13.5px] font-bold text-[#191F28]">
              실시간 보고서 위젯 프리뷰
            </h3>
            <span className="text-[11px] font-medium text-[#8B95A1]">
              슬라이더나 토글로 수치를 바꿔보세요
            </span>
          </div>
          <DemoComponent />
        </section>

        {/* Report Writing Guide */}
        <section className="rounded-2xl border border-[#E5E8EB] bg-white p-5 shadow-sm">
          <h3 className="text-[13.5px] font-bold text-[#191F28]">
            QA 보고서 문장 작성 가이드
          </h3>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#FADBD8] bg-[#FFF8F8] p-3.5">
              <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-[#E53E3E]">
                <AlertCircle className="h-3.5 w-3.5" />
                피해야 할 표기 (분모 누락)
              </div>
              <p className="mt-1.5 text-[12.5px] font-medium leading-snug text-[#4E5968]">
                “{metric.reportGuide.badExample}”
              </p>
            </div>

            <div className="rounded-xl border border-[#D2E3FC] bg-[#F5F9FF] p-3.5">
              <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-[#1D64EC]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                권장 표기 (기준 명시)
              </div>
              <p className="mt-1.5 text-[12.5px] font-bold leading-snug text-[#191F28]">
                “{metric.reportGuide.goodExample}”
              </p>
            </div>
          </div>

          <p className="mt-3 rounded-xl bg-[#F2F4F6] px-3.5 py-2.5 text-[12px] leading-relaxed text-[#333D4B]">
            <strong className="font-bold text-[#191F28]">리포팅 팁:</strong> {metric.reportGuide.tip}
          </p>
        </section>

        {/* Prev / Next Navigation */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => onSelectMetric(prevMetric.id)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5E8EB] bg-white px-3.5 py-2 text-[12.5px] font-bold text-[#333D4B] shadow-sm transition hover:border-[#3182F6]/40 hover:text-[#3182F6]"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>
              {prevMetric.index} {prevMetric.titleKo}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectMetric(nextMetric.id)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5E8EB] bg-white px-3.5 py-2 text-[12.5px] font-bold text-[#333D4B] shadow-sm transition hover:border-[#3182F6]/40 hover:text-[#3182F6]"
          >
            <span>
              {nextMetric.index} {nextMetric.titleKo}
            </span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </main>
  );
}
