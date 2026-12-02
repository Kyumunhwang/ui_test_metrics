import { useState } from 'react';
import { CalculatorPanel, MetricCardShell } from './MetricDemoPrimitives';
import type { DemoProps } from './ExecutionRateDemo';

interface ReqStatus {
  id: string;
  label: string;
  verified: boolean;
}

const INITIAL_REQS: ReqStatus[] = [
  { id: 'REQ-01', label: '회원가입/로그인', verified: true },
  { id: 'REQ-02', label: '비밀번호 재설정', verified: true },
  { id: 'REQ-03', label: '상품 검색/필터', verified: true },
  { id: 'REQ-04', label: '장바구니 담기', verified: true },
  { id: 'REQ-05', label: '쿠폰 할인 계산', verified: true },
  { id: 'REQ-06', label: '배송지 주소 검증', verified: true },
  { id: 'REQ-07', label: '간편결제 승인', verified: true },
  { id: 'REQ-08', label: '부분 취소/환불', verified: false },
  { id: 'REQ-09', label: '주문 알림톡 발송', verified: true },
  { id: 'REQ-10', label: '영수증 PDF 출력', verified: true },
];

export function RequirementCoverageDemo({ compact = false }: DemoProps) {
  const [reqs, setReqs] = useState<ReqStatus[]>(INITIAL_REQS);
  const verifiedCount = reqs.filter((r) => r.verified).length;
  const percent = Math.round((verifiedCount / reqs.length) * 100);

  const toggleReq = (id: string) => {
    if (compact) return;
    setReqs((prev) =>
      prev.map((item) => (item.id === id ? { ...item, verified: !item.verified } : item))
    );
  };

  const card = (
    <MetricCardShell
      titleKo="요구 커버리지"
      titleEn="Requirement Coverage"
      footerLabel="확인한 요구 비율"
      compact={compact}
    >
      <div>
        <div className="mx-auto grid w-fit grid-cols-5 gap-2">
          {reqs.map((item) => (
            <div
              key={item.id}
              onClick={compact ? undefined : () => toggleReq(item.id)}
              title={`${item.id} · ${item.label}`}
              className={`flex h-7 w-7 items-center justify-center rounded-md border transition ${
                compact ? '' : 'cursor-pointer hover:scale-105'
              } ${
                item.verified
                  ? 'border-[#89B4FA] bg-[#EAF2FF] text-[#1D64EC]'
                  : 'border-[#F29B9B] bg-[#FDECEC] text-[#E53E3E]'
              }`}
            >
              {item.verified ? (
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor">
                  <circle cx="8" cy="8" r="6" />
                  <path
                    d="M5.5 8.2L7.2 9.9L10.7 6.3"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor">
                  <circle cx="8" cy="8" r="6" />
                  <path
                    d="M5.8 5.8L10.2 10.2M10.2 5.8L5.8 10.2"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </div>
          ))}
        </div>
        <p className="mt-4 text-[12.5px] font-bold text-[#1D64EC] tabular-nums">
          요구 {verifiedCount} / {reqs.length} 확인
        </p>
      </div>
    </MetricCardShell>
  );

  if (compact) return card;

  return (
    <div className="space-y-5">
      {card}
      <CalculatorPanel
        title="요구사항 체크 매트릭스 토글"
        formulaText={`요구 커버리지: (${verifiedCount} ÷ ${reqs.length}) × 100 = ${percent}% · 항목을 클릭해 검증 상태를 전환하세요`}
        onReset={() => setReqs(INITIAL_REQS)}
      >
        <div className="grid grid-cols-2 gap-2">
          {reqs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleReq(item.id)}
              className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-[11.5px] font-semibold transition ${
                item.verified
                  ? 'border-[#D2E3FC] bg-white text-[#191F28]'
                  : 'border-[#F7C6C6] bg-[#FFF5F5] text-[#C53030]'
              }`}
            >
              <span className="truncate pr-1">
                <strong className="mr-1 font-bold">{item.id}</strong>
                {item.label}
              </span>
              <span
                className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                  item.verified
                    ? 'bg-[#EAF2FF] text-[#1D64EC]'
                    : 'bg-[#FDECEC] text-[#E53E3E]'
                }`}
              >
                {item.verified ? '확인' : '누락'}
              </span>
            </button>
          ))}
        </div>
      </CalculatorPanel>
    </div>
  );
}
