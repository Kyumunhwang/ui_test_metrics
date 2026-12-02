import { useState } from 'react';
import { CalculatorPanel, MetricCardShell, RangeControl } from './MetricDemoPrimitives';
import type { DemoProps } from './ExecutionRateDemo';

type FlowStep = '로그인' | '주문' | '결제';
const FLOW_STEPS: FlowStep[] = ['로그인', '주문', '결제'];

export function BlockerIssuesDemo({ compact = false }: DemoProps) {
  const [blockerCount, setBlockerCount] = useState(2);
  const [blockedStep, setBlockedStep] = useState<FlowStep>('주문');

  const card = (
    <MetricCardShell
      titleKo="차단 이슈"
      titleEn="Blocker Issues"
      footerLabel="진행을 막는 결함"
      compact={compact}
    >
      <div className="w-full">
        <div className="flex items-center justify-center gap-1.5 pt-2">
          {FLOW_STEPS.map((step, idx) => {
            const isBlocked = blockerCount > 0 && step === blockedStep;
            return (
              <div key={step} className="flex items-center gap-1.5">
                <div className="relative">
                  {isBlocked && (
                    <span className="absolute -top-2.5 left-1/2 h-2 w-12 -translate-x-1/2 rounded-[2px] bg-[#E53E3E]" />
                  )}
                  <div
                    className={`rounded-md border px-2.5 py-1.5 text-[11px] font-bold transition ${
                      isBlocked
                        ? 'border-[#E53E3E] bg-[#FDECEC] text-[#191F28]'
                        : 'border-[#333D4B] bg-white text-[#191F28]'
                    }`}
                  >
                    {step}
                  </div>
                </div>
                {idx < FLOW_STEPS.length - 1 && (
                  <span className="text-[12px] font-bold text-[#333D4B]">→</span>
                )}
              </div>
            );
          })}
        </div>
        <p
          className={`mt-5 text-[11px] font-bold ${
            blockerCount > 0 ? 'text-[#E53E3E]' : 'text-[#1D64EC]'
          }`}
        >
          {blockerCount > 0
            ? `차단 ${blockerCount}건 · 다음 단계 진행 불가`
            : '차단 0건 · 전체 단계 정상 진행 가능'}
        </p>
      </div>
    </MetricCardShell>
  );

  if (compact) return card;

  return (
    <div className="space-y-5">
      {card}
      <CalculatorPanel
        title="차단 단계 & 블로커 건수 시뮬레이터"
        formulaText={
          blockerCount > 0
            ? `'${blockedStep}' 단계에서 차단 ${blockerCount}건 발생 중`
            : '블로커 해소 완료 (Release Gate 통과 가능)'
        }
        onReset={() => {
          setBlockerCount(2);
          setBlockedStep('주문');
        }}
      >
        <RangeControl
          label="차단(Blocker) 결함 수"
          value={blockerCount}
          min={0}
          max={10}
          accent="red"
          onChange={setBlockerCount}
        />
        <div className="rounded-xl bg-white px-3.5 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="mb-2 text-[12px] font-semibold text-[#333D4B]">차단 발생 단계 선택</div>
          <div className="grid grid-cols-3 gap-2">
            {FLOW_STEPS.map((step) => (
              <button
                key={step}
                type="button"
                onClick={() => setBlockedStep(step)}
                className={`rounded-lg border py-1.5 text-[12px] font-bold transition ${
                  blockedStep === step
                    ? 'border-[#E53E3E] bg-[#FDECEC] text-[#E53E3E]'
                    : 'border-[#E5E8EB] bg-[#F9FAFB] text-[#4E5968] hover:bg-[#F2F4F6]'
                }`}
              >
                {step}
              </button>
            ))}
          </div>
        </div>
      </CalculatorPanel>
    </div>
  );
}
