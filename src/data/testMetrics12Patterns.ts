export type MetricId =
  | 'execution-rate'
  | 'pass-rate'
  | 'defect-density'
  | 'reopen-rate'
  | 'defect-leakage'
  | 'requirement-coverage'
  | 'code-coverage'
  | 'mttr'
  | 'severity-distribution'
  | 'blocker-issues'
  | 'automation-rate'
  | 'open-defects';

export type MetricCategory = '진행·성공률' | '결함·품질' | '커버리지' | '속도·차단';

export interface MetricPattern {
  id: MetricId;
  index: string;
  titleKo: string;
  titleEn: string;
  shortFormula: string;
  formulaExpression: string;
  denominatorDesc: string;
  category: MetricCategory;
  accentTone: 'blue' | 'red' | 'charcoal';
  summary: string;
  reportGuide: {
    badExample: string;
    goodExample: string;
    tip: string;
  };
  reactSnippet: string;
  htmlSnippet: string;
}

export const METRIC_CATEGORIES: Array<'전체' | MetricCategory> = [
  '전체',
  '진행·성공률',
  '결함·품질',
  '커버리지',
  '속도·차단',
];

export const TEST_METRICS_12_PATTERNS: MetricPattern[] = [
  {
    id: 'execution-rate',
    index: '01',
    titleKo: '수행률',
    titleEn: 'Execution Rate',
    shortFormula: '실행 / 계획',
    formulaExpression: '(실행 케이스 수 ÷ 계획 케이스 수) × 100',
    denominatorDesc: '계획된 전체 테스트 케이스 수',
    category: '진행·성공률',
    accentTone: 'blue',
    summary: '전체 계획된 테스트 중 실제로 실행까지 마친 비율을 보여줍니다.',
    reportGuide: {
      badExample: '테스트 490건 수행 완료',
      goodExample: '수행률 98% (490 / 500 케이스 · 실행 / 계획 기준)',
      tip: '미실행(Blocked/Skipped) 사유를 함께 적어야 일정 리스크를 판단할 수 있습니다.',
    },
    reactSnippet: `import React from 'react';

interface ExecutionRateCardProps {
  executed?: number;
  planned?: number;
}

export function ExecutionRateCard({ executed = 490, planned = 500 }: ExecutionRateCardProps) {
  const safePlanned = Math.max(1, planned);
  const ratio = Math.min(1, Math.max(0, executed / safePlanned));
  const percent = Math.round(ratio * 100);

  const radius = 56;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference * (1 - ratio);

  return (
    <div className="w-full max-w-[260px] rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center shadow-sm">
      <h3 className="text-[18px] font-bold text-[#191F28]">수행률</h3>
      <p className="mt-0.5 text-[12px] font-medium text-[#3182F6]">Execution Rate</p>

      <div className="relative mx-auto mt-4 h-[92px] w-[148px]">
        <svg viewBox="0 0 148 92" className="h-full w-full overflow-visible">
          <path
            d="M 18 76 A 56 56 0 0 1 130 76"
            fill="none"
            stroke="#E5E8EB"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 18 76 A 56 56 0 0 1 130 76"
            fill="none"
            stroke="#1D64EC"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute inset-x-0 bottom-2 flex flex-col items-center">
          <span className="text-[28px] font-extrabold leading-none tracking-tight text-[#1D64EC]">
            {percent}%
          </span>
        </div>
      </div>

      <p className="mt-1 text-[13px] font-medium text-[#6B7684]">
        {executed.toLocaleString()} / {planned.toLocaleString()}
      </p>
      <p className="mt-4 text-[12px] font-medium text-[#4E5968]">실행 / 계획</p>
    </div>
  );
}`,
    htmlSnippet: `<div class="metric-card">
  <h3 class="metric-title">수행률</h3>
  <p class="metric-sub">Execution Rate</p>
  <div class="gauge-wrap">
    <svg viewBox="0 0 148 92" width="148" height="92">
      <path d="M 18 76 A 56 56 0 0 1 130 76" fill="none" stroke="#E5E8EB" stroke-width="12" stroke-linecap="round"/>
      <path id="exec-arc" d="M 18 76 A 56 56 0 0 1 130 76" fill="none" stroke="#1D64EC" stroke-width="12" stroke-linecap="round"/>
    </svg>
    <div id="exec-percent" class="gauge-value">98%</div>
  </div>
  <p id="exec-fraction" class="metric-fraction">490 / 500</p>
  <p class="metric-footer">실행 / 계획</p>
</div>
<style>
  .metric-card { width: 240px; padding: 20px; border-radius: 16px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: sans-serif; }
  .metric-title { margin: 0; font-size: 18px; color: #191F28; }
  .metric-sub { margin: 2px 0 0; font-size: 12px; color: #3182F6; }
  .gauge-wrap { position: relative; width: 148px; height: 92px; margin: 14px auto 0; }
  .gauge-value { position: absolute; left: 0; right: 0; bottom: 8px; font-size: 28px; font-weight: 800; color: #1D64EC; }
  .metric-fraction { margin: 4px 0 0; font-size: 13px; color: #6B7684; }
  .metric-footer { margin: 14px 0 0; font-size: 12px; color: #4E5968; }
</style>
<script>
  (function renderExecutionRate(executed = 490, planned = 500) {
    const ratio = Math.min(1, Math.max(0, executed / Math.max(1, planned)));
    const arc = document.getElementById('exec-arc');
    const len = Math.PI * 56;
    arc.style.strokeDasharray = len;
    arc.style.strokeDashoffset = len * (1 - ratio);
    document.getElementById('exec-percent').textContent = Math.round(ratio * 100) + '%';
    document.getElementById('exec-fraction').textContent = executed + ' / ' + planned;
  })();
</script>`,
  },
  {
    id: 'pass-rate',
    index: '02',
    titleKo: '통과율',
    titleEn: 'Pass Rate',
    shortFormula: '통과 / 실행',
    formulaExpression: '(통과 케이스 수 ÷ 실제 실행 케이스 수) × 100',
    denominatorDesc: '계획 전체가 아닌 실제 실행(Executed)된 케이스 수',
    category: '진행·성공률',
    accentTone: 'blue',
    summary: '실제로 실행한 테스트 케이스 가운데 정상 통과한 비율입니다.',
    reportGuide: {
      badExample: '전체 500건 중 451건 통과 (90.2%)',
      goodExample: '통과율 92% (451 / 490 · 통과 / 실행 기준, 미실행 10건 별도)',
      tip: '분모를 "계획 수"로 잡으면 미실행 이슈가 통과율 하락으로 착시됩니다. 반드시 실행 수를 분모로 쓰세요.',
    },
    reactSnippet: `import React from 'react';

interface PassRateCardProps {
  passed?: number;
  executed?: number;
}

export function PassRateCard({ passed = 451, executed = 490 }: PassRateCardProps) {
  const safeExecuted = Math.max(1, executed);
  const ratio = Math.min(1, Math.max(0, passed / safeExecuted));
  const percent = Math.round(ratio * 100);

  const radius = 56;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference * (1 - ratio);

  return (
    <div className="w-full max-w-[260px] rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center shadow-sm">
      <h3 className="text-[18px] font-bold text-[#191F28]">통과율</h3>
      <p className="mt-0.5 text-[12px] font-medium text-[#3182F6]">Pass Rate</p>

      <div className="relative mx-auto mt-4 h-[92px] w-[148px]">
        <svg viewBox="0 0 148 92" className="h-full w-full overflow-visible">
          <path
            d="M 18 76 A 56 56 0 0 1 130 76"
            fill="none"
            stroke="#E5E8EB"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 18 76 A 56 56 0 0 1 130 76"
            fill="none"
            stroke="#1D64EC"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute inset-x-0 bottom-2 flex flex-col items-center">
          <span className="text-[28px] font-extrabold leading-none tracking-tight text-[#1D64EC]">
            {percent}%
          </span>
        </div>
      </div>

      <p className="mt-1 text-[13px] font-medium text-[#6B7684]">
        {passed.toLocaleString()} / {executed.toLocaleString()}
      </p>
      <p className="mt-4 text-[12px] font-medium text-[#4E5968]">통과 / 실행</p>
    </div>
  );
}`,
    htmlSnippet: `<div class="metric-card">
  <h3 class="metric-title">통과율</h3>
  <p class="metric-sub">Pass Rate</p>
  <div class="gauge-wrap">
    <svg viewBox="0 0 148 92" width="148" height="92">
      <path d="M 18 76 A 56 56 0 0 1 130 76" fill="none" stroke="#E5E8EB" stroke-width="12" stroke-linecap="round"/>
      <path id="pass-arc" d="M 18 76 A 56 56 0 0 1 130 76" fill="none" stroke="#1D64EC" stroke-width="12" stroke-linecap="round"/>
    </svg>
    <div id="pass-percent" class="gauge-value">92%</div>
  </div>
  <p id="pass-fraction" class="metric-fraction">451 / 490</p>
  <p class="metric-footer">통과 / 실행</p>
</div>
<style>
  .metric-card { width: 240px; padding: 20px; border-radius: 16px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: sans-serif; }
  .metric-title { margin: 0; font-size: 18px; color: #191F28; }
  .metric-sub { margin: 2px 0 0; font-size: 12px; color: #3182F6; }
  .gauge-wrap { position: relative; width: 148px; height: 92px; margin: 14px auto 0; }
  .gauge-value { position: absolute; left: 0; right: 0; bottom: 8px; font-size: 28px; font-weight: 800; color: #1D64EC; }
  .metric-fraction { margin: 4px 0 0; font-size: 13px; color: #6B7684; }
  .metric-footer { margin: 14px 0 0; font-size: 12px; color: #4E5968; }
</style>
<script>
  (function renderPassRate(passed = 451, executed = 490) {
    const ratio = Math.min(1, Math.max(0, passed / Math.max(1, executed)));
    const arc = document.getElementById('pass-arc');
    const len = Math.PI * 56;
    arc.style.strokeDasharray = len;
    arc.style.strokeDashoffset = len * (1 - ratio);
    document.getElementById('pass-percent').textContent = Math.round(ratio * 100) + '%';
    document.getElementById('pass-fraction').textContent = passed + ' / ' + executed;
  })();
</script>`,
  },
  {
    id: 'defect-density',
    index: '03',
    titleKo: '결함 밀도',
    titleEn: 'Defect Density',
    shortFormula: '결함 / 규모',
    formulaExpression: '모듈별 결함 건수 ÷ 모듈 규모(KLOC / 기능 수 / 스토리 포인트)',
    denominatorDesc: '기능 모듈 단위 또는 코드 규모(KLOC/FP)',
    category: '결함·품질',
    accentTone: 'red',
    summary: '어느 화면·기능 영역에 결함이 집중되어 있는지 핫스팟을 비교합니다.',
    reportGuide: {
      badExample: '총 결함 23건 발생',
      goodExample: '결함 밀도: 결제 모듈 14건 집중 (로그인 3 · 상품 4 · 결제 14 · 마이 2)',
      tip: '가장 높은 막대에 레드 액센트를 부여해 리팩토링·집중 QA 대상을 한눈에 드러내세요.',
    },
    reactSnippet: `import React from 'react';

interface ModuleDefect {
  name: string;
  count: number;
}

const DEFAULT_MODULES: ModuleDefect[] = [
  { name: '로그인', count: 3 },
  { name: '상품', count: 4 },
  { name: '결제', count: 14 },
  { name: '마이', count: 2 },
];

export function DefectDensityCard({ items = DEFAULT_MODULES }: { items?: ModuleDefect[] }) {
  const max = Math.max(1, ...items.map((item) => item.count));

  return (
    <div className="w-full max-w-[260px] rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center shadow-sm">
      <h3 className="text-[18px] font-bold text-[#191F28]">결함 밀도</h3>
      <p className="mt-0.5 text-[12px] font-medium text-[#3182F6]">Defect Density</p>

      <div className="mt-5 flex h-[112px] items-end justify-around border-b border-[#D1D6DB] px-2 pb-0">
        {items.map((item) => {
          const isHotspot = item.count === max && item.count > 0;
          const heightPx = Math.max(10, Math.round((item.count / max) * 80));
          return (
            <div key={item.name} className="flex flex-col items-center gap-1">
              <span
                className={\`text-[12px] font-bold \${
                  isHotspot ? 'text-[#E53E3E]' : 'text-[#4E5968]'
                }\`}
              >
                {item.count}
              </span>
              <div
                style={{ height: \`\${heightPx}px\` }}
                className={\`w-7 rounded-t-[3px] transition-all duration-300 \${
                  isHotspot ? 'bg-[#E53E3E]' : 'bg-[#3B4A5A]'
                }\`}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-1.5 flex justify-around px-2 text-[11px] font-semibold text-[#191F28]">
        {items.map((item) => (
          <span key={item.name}>{item.name}</span>
        ))}
      </div>
      <p className="mt-4 text-[12px] font-medium text-[#4E5968]">결함 / 규모</p>
    </div>
  );
}`,
    htmlSnippet: `<div class="density-card">
  <h3 class="metric-title">결함 밀도</h3>
  <p class="metric-sub">Defect Density</p>
  <div id="density-bars" class="bar-stage"></div>
  <div id="density-labels" class="bar-labels"></div>
  <p class="metric-footer">결함 / 규모</p>
</div>
<style>
  .density-card { width: 240px; padding: 20px; border-radius: 16px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: sans-serif; }
  .metric-title { margin: 0; font-size: 18px; color: #191F28; }
  .metric-sub { margin: 2px 0 0; font-size: 12px; color: #3182F6; }
  .bar-stage { display: flex; align-items: flex-end; justify-content: space-around; height: 112px; margin-top: 18px; border-bottom: 1px solid #D1D6DB; }
  .bar-col { display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .bar-val { font-size: 12px; font-weight: 700; color: #4E5968; }
  .bar-val.hot { color: #E53E3E; }
  .bar-rect { width: 28px; border-radius: 3px 3px 0 0; background: #3B4A5A; }
  .bar-rect.hot { background: #E53E3E; }
  .bar-labels { display: flex; justify-content: space-around; margin-top: 6px; font-size: 11px; font-weight: 600; color: #191F28; }
  .metric-footer { margin: 14px 0 0; font-size: 12px; color: #4E5968; }
</style>
<script>
  (function renderDensity(data = [{name:'로그인',count:3},{name:'상품',count:4},{name:'결제',count:14},{name:'마이',count:2}]) {
    const max = Math.max(1, ...data.map(d => d.count));
    const barsEl = document.getElementById('density-bars');
    const labelsEl = document.getElementById('density-labels');
    barsEl.innerHTML = data.map(d => {
      const hot = d.count === max ? 'hot' : '';
      const h = Math.max(10, Math.round((d.count / max) * 80));
      return '<div class="bar-col"><span class="bar-val ' + hot + '">' + d.count + '</span><div class="bar-rect ' + hot + '" style="height:' + h + 'px"></div></div>';
    }).join('');
    labelsEl.innerHTML = data.map(d => '<span>' + d.name + '</span>').join('');
  })();
</script>`,
  },
  {
    id: 'reopen-rate',
    index: '04',
    titleKo: '재오픈율',
    titleEn: 'Reopen Rate',
    shortFormula: '다시 열린 비율',
    formulaExpression: '(재오픈(Reopened) 결함 수 ÷ 수정 완료(Resolved/Fixed) 결함 수) × 100',
    denominatorDesc: '개발팀이 수정 완료 처리한 결함 건수',
    category: '결함·품질',
    accentTone: 'red',
    summary: '수정 완료로 넘어온 결함 중 검증 과정에서 다시 반려된 비율입니다.',
    reportGuide: {
      badExample: '결함 4건 재오픈됨',
      goodExample: '재오픈율 8% (재오픈 4 / 수정 50건 · 5% 초과 시 회귀 테스트 강화 권고)',
      tip: '재오픈율이 10%를 넘으면 개발자 로컬 검증 누락이나 요구사항 오해 신호로 해석합니다.',
    },
    reactSnippet: `import React from 'react';

interface ReopenRateCardProps {
  reopened?: number;
  fixed?: number;
}

export function ReopenRateCard({ reopened = 4, fixed = 50 }: ReopenRateCardProps) {
  const safeFixed = Math.max(1, fixed);
  const ratio = Math.min(1, Math.max(0, reopened / safeFixed));
  const percent = Math.round(ratio * 100);

  const radius = 56;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference * (1 - ratio);

  return (
    <div className="w-full max-w-[260px] rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center shadow-sm">
      <h3 className="text-[18px] font-bold text-[#191F28]">재오픈율</h3>
      <p className="mt-0.5 text-[12px] font-medium text-[#3182F6]">Reopen Rate</p>

      <div className="relative mx-auto mt-4 h-[92px] w-[148px]">
        <svg viewBox="0 0 148 92" className="h-full w-full overflow-visible">
          <path
            d="M 18 76 A 56 56 0 0 1 130 76"
            fill="none"
            stroke="#E5E8EB"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 18 76 A 56 56 0 0 1 130 76"
            fill="none"
            stroke="#E53E3E"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute inset-x-0 bottom-2 flex flex-col items-center">
          <span className="text-[28px] font-extrabold leading-none tracking-tight text-[#E53E3E]">
            {percent}%
          </span>
        </div>
      </div>

      <p className="mt-1 text-[13px] font-medium text-[#6B7684]">
        재오픈 {reopened} / 수정 {fixed}
      </p>
      <p className="mt-4 text-[12px] font-medium text-[#4E5968]">다시 열린 비율</p>
    </div>
  );
}`,
    htmlSnippet: `<div class="metric-card">
  <h3 class="metric-title">재오픈율</h3>
  <p class="metric-sub">Reopen Rate</p>
  <div class="gauge-wrap">
    <svg viewBox="0 0 148 92" width="148" height="92">
      <path d="M 18 76 A 56 56 0 0 1 130 76" fill="none" stroke="#E5E8EB" stroke-width="12" stroke-linecap="round"/>
      <path id="reopen-arc" d="M 18 76 A 56 56 0 0 1 130 76" fill="none" stroke="#E53E3E" stroke-width="12" stroke-linecap="round"/>
    </svg>
    <div id="reopen-percent" class="gauge-value red">8%</div>
  </div>
  <p id="reopen-fraction" class="metric-fraction">재오픈 4 / 수정 50</p>
  <p class="metric-footer">다시 열린 비율</p>
</div>
<style>
  .metric-card { width: 240px; padding: 20px; border-radius: 16px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: sans-serif; }
  .metric-title { margin: 0; font-size: 18px; color: #191F28; }
  .metric-sub { margin: 2px 0 0; font-size: 12px; color: #3182F6; }
  .gauge-wrap { position: relative; width: 148px; height: 92px; margin: 14px auto 0; }
  .gauge-value.red { position: absolute; left: 0; right: 0; bottom: 8px; font-size: 28px; font-weight: 800; color: #E53E3E; }
  .metric-fraction { margin: 4px 0 0; font-size: 13px; color: #6B7684; }
  .metric-footer { margin: 14px 0 0; font-size: 12px; color: #4E5968; }
</style>
<script>
  (function renderReopenRate(reopened = 4, fixed = 50) {
    const ratio = Math.min(1, Math.max(0, reopened / Math.max(1, fixed)));
    const arc = document.getElementById('reopen-arc');
    const len = Math.PI * 56;
    arc.style.strokeDasharray = len;
    arc.style.strokeDashoffset = len * (1 - ratio);
    document.getElementById('reopen-percent').textContent = Math.round(ratio * 100) + '%';
    document.getElementById('reopen-fraction').textContent = '재오픈 ' + reopened + ' / 수정 ' + fixed;
  })();
</script>`,
  },
  {
    id: 'defect-leakage',
    index: '05',
    titleKo: '결함 누출률',
    titleEn: 'Defect Leakage',
    shortFormula: '출시 후 발견 비율',
    formulaExpression: '(운영/출시 후 결함 수 ÷ (출시 전 QA 결함 + 출시 후 결함)) × 100',
    denominatorDesc: '출시 전후 발견된 전체 유효 결함 합계',
    category: '결함·품질',
    accentTone: 'red',
    summary: 'QA 단계에서 걸러내지 못하고 실제 운영 환경으로 유출된 결함 비율입니다.',
    reportGuide: {
      badExample: '운영 배포 후 버그 4건 리포트',
      goodExample: '결함 누출률 8% (출시 후 4건 / 전체 50건 · 출시 전 46 + 출시 후 4)',
      tip: '누출 결함의 원인(테스트 케이스 부재, 환경 차이, 데이터 누락)을 회고 항목에 연결하세요.',
    },
    reactSnippet: `import React from 'react';

interface DefectLeakageCardProps {
  preRelease?: number;
  postRelease?: number;
}

export function DefectLeakageCard({ preRelease = 46, postRelease = 4 }: DefectLeakageCardProps) {
  const total = Math.max(1, preRelease + postRelease);
  const preWidth = Math.round((preRelease / total) * 100);
  const postWidth = Math.max(6, Math.round((postRelease / total) * 100));
  const leakagePercent = Math.round((postRelease / total) * 100);

  return (
    <div className="w-full max-w-[260px] rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center shadow-sm">
      <h3 className="text-[18px] font-bold text-[#191F28]">결함 누출률</h3>
      <p className="mt-0.5 text-[12px] font-medium text-[#3182F6]">Defect Leakage</p>

      <div className="mt-6 space-y-3 text-left">
        <div className="flex items-center gap-2">
          <span className="w-11 shrink-0 text-[12px] font-semibold text-[#191F28]">출시 전</span>
          <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-[#F2F4F6]">
            <div
              className="h-full rounded-full bg-[#3B4A5A] transition-all duration-300"
              style={{ width: \`\${preWidth}%\` }}
            />
          </div>
          <span className="w-9 text-right text-[12px] font-bold text-[#4E5968]">{preRelease}건</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-11 shrink-0 text-[12px] font-semibold text-[#191F28]">출시 후</span>
          <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-[#F2F4F6]">
            <div
              className="h-full rounded-full bg-[#E53E3E] transition-all duration-300"
              style={{ width: \`\${postRelease === 0 ? 0 : postWidth}%\` }}
            />
          </div>
          <span className="w-9 text-right text-[12px] font-bold text-[#E53E3E]">{postRelease}건</span>
        </div>
      </div>

      <p className="mt-6 text-[13px] font-bold text-[#E53E3E]">
        누출률 {postRelease}/{total} = {leakagePercent}%
      </p>
      <p className="mt-3 text-[12px] font-medium text-[#4E5968]">출시 후 발견 비율</p>
    </div>
  );
}`,
    htmlSnippet: `<div class="leak-card">
  <h3 class="metric-title">결함 누출률</h3>
  <p class="metric-sub">Defect Leakage</p>
  <div class="leak-rows">
    <div class="leak-row">
      <span class="leak-lbl">출시 전</span>
      <div class="leak-track"><div id="leak-pre-bar" class="leak-bar pre"></div></div>
      <span id="leak-pre-val" class="leak-num">46건</span>
    </div>
    <div class="leak-row">
      <span class="leak-lbl">출시 후</span>
      <div class="leak-track"><div id="leak-post-bar" class="leak-bar post"></div></div>
      <span id="leak-post-val" class="leak-num red">4건</span>
    </div>
  </div>
  <p id="leak-summary" class="leak-summary">누출률 4/50 = 8%</p>
  <p class="metric-footer">출시 후 발견 비율</p>
</div>
<style>
  .leak-card { width: 240px; padding: 20px; border-radius: 16px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: sans-serif; }
  .metric-title { margin: 0; font-size: 18px; color: #191F28; }
  .metric-sub { margin: 2px 0 0; font-size: 12px; color: #3182F6; }
  .leak-rows { margin-top: 22px; display: flex; flex-direction: column; gap: 12px; }
  .leak-row { display: flex; align-items: center; gap: 8px; }
  .leak-lbl { width: 44px; font-size: 12px; font-weight: 600; text-align: left; }
  .leak-track { flex: 1; height: 14px; border-radius: 999px; background: #F2F4F6; overflow: hidden; }
  .leak-bar { height: 100%; border-radius: 999px; }
  .leak-bar.pre { background: #3B4A5A; }
  .leak-bar.post { background: #E53E3E; }
  .leak-num { width: 34px; font-size: 12px; font-weight: 700; text-align: right; color: #4E5968; }
  .leak-num.red { color: #E53E3E; }
  .leak-summary { margin: 22px 0 0; font-size: 13px; font-weight: 700; color: #E53E3E; }
  .metric-footer { margin: 12px 0 0; font-size: 12px; color: #4E5968; }
</style>
<script>
  (function renderLeakage(pre = 46, post = 4) {
    const total = Math.max(1, pre + post);
    document.getElementById('leak-pre-bar').style.width = Math.round((pre / total) * 100) + '%';
    document.getElementById('leak-post-bar').style.width = (post === 0 ? 0 : Math.max(6, Math.round((post / total) * 100))) + '%';
    document.getElementById('leak-pre-val').textContent = pre + '건';
    document.getElementById('leak-post-val').textContent = post + '건';
    document.getElementById('leak-summary').textContent = '누출률 ' + post + '/' + total + ' = ' + Math.round((post / total) * 100) + '%';
  })();
</script>`,
  },
  {
    id: 'requirement-coverage',
    index: '06',
    titleKo: '요구 커버리지',
    titleEn: 'Requirement Coverage',
    shortFormula: '확인한 요구 비율',
    formulaExpression: '(테스트로 검증된 요구사항 수 ÷ 전체 요구사항 수) × 100',
    denominatorDesc: '이번 릴리스 스코프에 포함된 전체 요구사항(PRD/스토리)',
    category: '커버리지',
    accentTone: 'blue',
    summary: '기획된 핵심 요구사항 중 실제 테스트로 검증된 항목을 매트릭스로 보여줍니다.',
    reportGuide: {
      badExample: '주요 기능 대부분 테스트 완료',
      goodExample: '요구 커버리지 90% (요구 9 / 10 확인 · 미검증 REQ-08 별도 추적)',
      tip: '체크박스 매트릭스로 빠진 요구사항 1건의 존재를 시각적으로 드러내면 의사결정이 빨라집니다.',
    },
    reactSnippet: `import React from 'react';

interface RequirementItem {
  id: string;
  verified: boolean;
}

const DEFAULT_REQS: RequirementItem[] = Array.from({ length: 10 }, (_, idx) => ({
  id: \`REQ-\${String(idx + 1).padStart(2, '0')}\`,
  verified: idx !== 7,
}));

export function RequirementCoverageCard({ items = DEFAULT_REQS }: { items?: RequirementItem[] }) {
  const verifiedCount = items.filter((item) => item.verified).length;

  return (
    <div className="w-full max-w-[260px] rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center shadow-sm">
      <h3 className="text-[18px] font-bold text-[#191F28]">요구 커버리지</h3>
      <p className="mt-0.5 text-[12px] font-medium text-[#3182F6]">Requirement Coverage</p>

      <div className="mx-auto mt-5 grid w-fit grid-cols-5 gap-2">
        {items.map((item) => (
          <div
            key={item.id}
            title={item.id}
            className={\`flex h-8 w-8 items-center justify-center rounded-md border \${
              item.verified
                ? 'border-[#89B4FA] bg-[#EAF2FF] text-[#1D64EC]'
                : 'border-[#F29B9B] bg-[#FDECEC] text-[#E53E3E]'
            }\`}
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

      <p className="mt-4 text-[13px] font-bold text-[#1D64EC]">
        요구 {verifiedCount} / {items.length} 확인
      </p>
      <p className="mt-3 text-[12px] font-medium text-[#4E5968]">확인한 요구 비율</p>
    </div>
  );
}`,
    htmlSnippet: `<div class="req-card">
  <h3 class="metric-title">요구 커버리지</h3>
  <p class="metric-sub">Requirement Coverage</p>
  <div id="req-grid" class="req-grid"></div>
  <p id="req-count" class="req-count">요구 9 / 10 확인</p>
  <p class="metric-footer">확인한 요구 비율</p>
</div>
<style>
  .req-card { width: 240px; padding: 20px; border-radius: 16px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: sans-serif; }
  .metric-title { margin: 0; font-size: 18px; color: #191F28; }
  .metric-sub { margin: 2px 0 0; font-size: 12px; color: #3182F6; }
  .req-grid { display: grid; grid-template-columns: repeat(5, 32px); gap: 8px; justify-content: center; margin-top: 18px; }
  .req-cell { width: 32px; height: 32px; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 800; }
  .req-cell.ok { border: 1px solid #89B4FA; background: #EAF2FF; color: #1D64EC; }
  .req-cell.miss { border: 1px solid #F29B9B; background: #FDECEC; color: #E53E3E; }
  .req-count { margin: 14px 0 0; font-size: 13px; font-weight: 700; color: #1D64EC; }
  .metric-footer { margin: 12px 0 0; font-size: 12px; color: #4E5968; }
</style>
<script>
  (function renderReqs(states = [true,true,true,true,true,true,true,false,true,true]) {
    const grid = document.getElementById('req-grid');
    grid.innerHTML = states.map(ok => '<div class="req-cell ' + (ok ? 'ok' : 'miss') + '">' + (ok ? '✓' : '✕') + '</div>').join('');
    const verified = states.filter(Boolean).length;
    document.getElementById('req-count').textContent = '요구 ' + verified + ' / ' + states.length + ' 확인';
  })();
</script>`,
  },
  {
    id: 'code-coverage',
    index: '07',
    titleKo: '코드 커버리지',
    titleEn: 'Code Coverage',
    shortFormula: '실행한 코드 비율',
    formulaExpression: '실행된 라인·분기 수 ÷ 전체 실행 가능 라인·분기 수',
    denominatorDesc: '테스트 대상 소스코드의 전체 라인(Line) 및 분기(Branch) 수',
    category: '커버리지',
    accentTone: 'blue',
    summary: '자동화·단위 테스트가 실제 소스코드 라인과 조건 분기를 얼마나 밟았는지 나타냅니다.',
    reportGuide: {
      badExample: '테스트 커버리지 82% 달성',
      goodExample: '코드 커버리지: 라인 82% / 분기 64% (조건 분기 미검증 36% 잔여)',
      tip: '라인 커버리지가 높아도 분기(if/else) 커버리지가 낮으면 예외 처리 버그가 숨어 있을 수 있습니다.',
    },
    reactSnippet: `import React from 'react';

interface CodeCoverageCardProps {
  linePercent?: number;
  branchPercent?: number;
}

export function CodeCoverageCard({ linePercent = 82, branchPercent = 64 }: CodeCoverageCardProps) {
  return (
    <div className="w-full max-w-[260px] rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center shadow-sm">
      <h3 className="text-[18px] font-bold text-[#191F28]">코드 커버리지</h3>
      <p className="mt-0.5 text-[12px] font-medium text-[#3182F6]">Code Coverage</p>

      <div className="mt-7 space-y-4 text-left">
        <div className="flex items-center gap-2.5">
          <span className="w-8 shrink-0 text-[12px] font-bold text-[#191F28]">라인</span>
          <div className="h-4 flex-1 overflow-hidden rounded-[4px] bg-[#EEF1F4]">
            <div
              className="h-full rounded-[4px] bg-[#1D64EC] transition-all duration-300"
              style={{ width: \`\${linePercent}%\` }}
            />
          </div>
          <span className="w-9 text-right text-[12px] font-bold text-[#1D64EC]">{linePercent}%</span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="w-8 shrink-0 text-[12px] font-bold text-[#191F28]">분기</span>
          <div className="h-4 flex-1 overflow-hidden rounded-[4px] bg-[#EEF1F4]">
            <div
              className="h-full rounded-[4px] bg-[#3B4A5A] transition-all duration-300"
              style={{ width: \`\${branchPercent}%\` }}
            />
          </div>
          <span className="w-9 text-right text-[12px] font-bold text-[#4E5968]">{branchPercent}%</span>
        </div>
      </div>

      <p className="mt-10 text-[12px] font-medium text-[#4E5968]">실행한 코드 비율</p>
    </div>
  );
}`,
    htmlSnippet: `<div class="cov-card">
  <h3 class="metric-title">코드 커버리지</h3>
  <p class="metric-sub">Code Coverage</p>
  <div class="cov-rows">
    <div class="cov-row">
      <span class="cov-lbl">라인</span>
      <div class="cov-track"><div id="cov-line" class="cov-bar blue" style="width:82%"></div></div>
      <span id="cov-line-val" class="cov-val blue">82%</span>
    </div>
    <div class="cov-row">
      <span class="cov-lbl">분기</span>
      <div class="cov-track"><div id="cov-branch" class="cov-bar dark" style="width:64%"></div></div>
      <span id="cov-branch-val" class="cov-val">64%</span>
    </div>
  </div>
  <p class="metric-footer">실행한 코드 비율</p>
</div>
<style>
  .cov-card { width: 240px; padding: 20px; border-radius: 16px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: sans-serif; }
  .metric-title { margin: 0; font-size: 18px; color: #191F28; }
  .metric-sub { margin: 2px 0 0; font-size: 12px; color: #3182F6; }
  .cov-rows { margin-top: 28px; display: flex; flex-direction: column; gap: 16px; }
  .cov-row { display: flex; align-items: center; gap: 10px; }
  .cov-lbl { width: 28px; font-size: 12px; font-weight: 700; text-align: left; }
  .cov-track { flex: 1; height: 16px; border-radius: 4px; background: #EEF1F4; overflow: hidden; }
  .cov-bar { height: 100%; border-radius: 4px; }
  .cov-bar.blue { background: #1D64EC; }
  .cov-bar.dark { background: #3B4A5A; }
  .cov-val { width: 34px; font-size: 12px; font-weight: 700; text-align: right; color: #4E5968; }
  .cov-val.blue { color: #1D64EC; }
  .metric-footer { margin: 36px 0 0; font-size: 12px; color: #4E5968; }
</style>`,
  },
  {
    id: 'mttr',
    index: '08',
    titleKo: '평균 수정 시간',
    titleEn: 'Mean Time To Repair (MTTR)',
    shortFormula: '등록 -> 수정',
    formulaExpression: '해결된 결함들의 (수정 완료 시각 - 최초 등록 시각) 총합 ÷ 수정 건수',
    denominatorDesc: '수정 완료된 총 결함 건수 (총 소요 시간 ÷ 수정 건수)',
    category: '속도·차단',
    accentTone: 'blue',
    summary: '결함이 리포트된 시점부터 수정·재배포되기까지 걸리는 평균 리드타임입니다.',
    reportGuide: {
      badExample: '버그 수정 속도 양호함',
      goodExample: 'MTTR 2.5일 (최근 수정 20건 총 50일 소요 · 등록 -> 수정 기준)',
      tip: '치명(Critical) 등급과 일반(Normal) 등급의 MTTR을 분리 보고하면 SLA 준수 여부를 증명할 수 있습니다.',
    },
    reactSnippet: `import React from 'react';

interface MttrCardProps {
  totalDays?: number;
  resolvedCount?: number;
}

export function MttrCard({ totalDays = 50, resolvedCount = 20 }: MttrCardProps) {
  const mttr = (totalDays / Math.max(1, resolvedCount)).toFixed(1);

  return (
    <div className="w-full max-w-[260px] rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center shadow-sm">
      <h3 className="text-[18px] font-bold text-[#191F28]">평균 수정 시간</h3>
      <p className="mt-0.5 text-[11px] font-medium text-[#3182F6]">Mean Time To Repair (MTTR)</p>

      <div className="mt-6 flex items-center justify-center gap-4">
        <svg viewBox="0 0 64 64" className="h-14 w-14 text-[#191F28]" fill="none">
          <circle cx="32" cy="32" r="27" stroke="currentColor" strokeWidth="2.5" />
          <path d="M32 16V32L42 40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="text-left">
          <p className="text-[28px] font-extrabold leading-none tracking-tight text-[#1D64EC]">
            {mttr}일
          </p>
          <p className="mt-1.5 text-[11px] font-medium text-[#6B7684]">등록 → 수정</p>
        </div>
      </div>

      <p className="mt-8 text-[12px] font-medium text-[#4E5968]">등록 → 수정</p>
    </div>
  );
}`,
    htmlSnippet: `<div class="mttr-card">
  <h3 class="metric-title">평균 수정 시간</h3>
  <p class="metric-sub">Mean Time To Repair (MTTR)</p>
  <div class="mttr-body">
    <svg viewBox="0 0 64 64" width="56" height="56" fill="none" stroke="#191F28">
      <circle cx="32" cy="32" r="27" stroke-width="2.5"/>
      <path d="M32 16V32L42 40" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <div class="mttr-stat">
      <div id="mttr-value" class="mttr-num">2.5일</div>
      <div class="mttr-caption">등록 → 수정</div>
    </div>
  </div>
  <p class="metric-footer">등록 → 수정</p>
</div>
<style>
  .mttr-card { width: 240px; padding: 20px; border-radius: 16px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: sans-serif; }
  .metric-title { margin: 0; font-size: 18px; color: #191F28; }
  .metric-sub { margin: 2px 0 0; font-size: 11px; color: #3182F6; }
  .mttr-body { display: flex; align-items: center; justify-content: center; gap: 16px; margin-top: 26px; }
  .mttr-stat { text-align: left; }
  .mttr-num { font-size: 28px; font-weight: 800; color: #1D64EC; line-height: 1; }
  .mttr-caption { margin-top: 6px; font-size: 11px; color: #6B7684; }
  .metric-footer { margin: 34px 0 0; font-size: 12px; color: #4E5968; }
</style>`,
  },
  {
    id: 'severity-distribution',
    index: '09',
    titleKo: '심각도 분포',
    titleEn: 'Severity Distribution',
    shortFormula: '심각도별 건수',
    formulaExpression: '치명(Critical) · 높음(High) · 보통(Medium) · 낮음(Low) 등급별 결함 건수',
    denominatorDesc: '전체 유효 결함 총합 대비 각 심각도 등급 비중',
    category: '결함·품질',
    accentTone: 'red',
    summary: '단순 결함 총량이 아니라 비즈니스 영향도가 큰 고심각도 비중을 구분합니다.',
    reportGuide: {
      badExample: '발견된 결함 총 22건',
      goodExample: '심각도 분포 총 22건 (치명 2 · 높음 5 · 보통 9 · 낮음 6)',
      tip: '치명/높음 결함이 1건이라도 남아 있으면 전체 건수가 적어도 출시 보류 기준에 해당할 수 있습니다.',
    },
    reactSnippet: `import React from 'react';

interface SeverityItem {
  label: string;
  count: number;
  color: string;
  textColor: string;
}

const DEFAULT_SEVERITIES: SeverityItem[] = [
  { label: '치명', count: 2, color: '#E53E3E', textColor: '#E53E3E' },
  { label: '높음', count: 5, color: '#D96B52', textColor: '#D96B52' },
  { label: '보통', count: 9, color: '#3B4A5A', textColor: '#3B4A5A' },
  { label: '낮음', count: 6, color: '#8B95A1', textColor: '#6B7684' },
];

export function SeverityDistributionCard({ items = DEFAULT_SEVERITIES }: { items?: SeverityItem[] }) {
  const max = Math.max(1, ...items.map((item) => item.count));

  return (
    <div className="w-full max-w-[260px] rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center shadow-sm">
      <h3 className="text-[18px] font-bold text-[#191F28]">심각도 분포</h3>
      <p className="mt-0.5 text-[12px] font-medium text-[#3182F6]">Severity Distribution</p>

      <div className="mt-5 flex h-[112px] items-end justify-around border-b border-[#D1D6DB] px-2">
        {items.map((item) => {
          const heightPx = item.count === 0 ? 4 : Math.max(12, Math.round((item.count / max) * 76));
          return (
            <div key={item.label} className="flex flex-col items-center gap-1">
              <span className="text-[12px] font-bold" style={{ color: item.textColor }}>
                {item.count}
              </span>
              <div
                className="w-7 rounded-t-[3px] transition-all duration-300"
                style={{ height: \`\${heightPx}px\`, backgroundColor: item.color }}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-1.5 flex justify-around px-2 text-[11px] font-semibold text-[#191F28]">
        {items.map((item) => (
          <span key={item.label}>{item.label}</span>
        ))}
      </div>
      <p className="mt-4 text-[12px] font-medium text-[#4E5968]">심각도별 건수</p>
    </div>
  );
}`,
    htmlSnippet: `<div class="sev-card">
  <h3 class="metric-title">심각도 분포</h3>
  <p class="metric-sub">Severity Distribution</p>
  <div id="sev-bars" class="bar-stage"></div>
  <div class="bar-labels"><span>치명</span><span>높음</span><span>보통</span><span>낮음</span></div>
  <p class="metric-footer">심각도별 건수</p>
</div>
<style>
  .sev-card { width: 240px; padding: 20px; border-radius: 16px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: sans-serif; }
  .metric-title { margin: 0; font-size: 18px; color: #191F28; }
  .metric-sub { margin: 2px 0 0; font-size: 12px; color: #3182F6; }
  .bar-stage { display: flex; align-items: flex-end; justify-content: space-around; height: 112px; margin-top: 18px; border-bottom: 1px solid #D1D6DB; }
  .bar-col { display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .bar-val { font-size: 12px; font-weight: 700; }
  .bar-rect { width: 28px; border-radius: 3px 3px 0 0; }
  .bar-labels { display: flex; justify-content: space-around; margin-top: 6px; font-size: 11px; font-weight: 600; color: #191F28; }
  .metric-footer { margin: 14px 0 0; font-size: 12px; color: #4E5968; }
</style>
<script>
  (function renderSeverity(counts = [2, 5, 9, 6]) {
    const colors = ['#E53E3E', '#D96B52', '#3B4A5A', '#8B95A1'];
    const max = Math.max(1, ...counts);
    document.getElementById('sev-bars').innerHTML = counts.map((c, i) => {
      const h = c === 0 ? 4 : Math.max(12, Math.round((c / max) * 76));
      return '<div class="bar-col"><span class="bar-val" style="color:' + colors[i] + '">' + c + '</span><div class="bar-rect" style="height:' + h + 'px;background:' + colors[i] + '"></div></div>';
    }).join('');
  })();
</script>`,
  },
  {
    id: 'blocker-issues',
    index: '10',
    titleKo: '차단 이슈',
    titleEn: 'Blocker Issues',
    shortFormula: '진행을 막는 결함',
    formulaExpression: '후속 테스트 단계 진입을 물리적으로 막는 Blocker 결함 건수 및 병목 구간',
    denominatorDesc: '전체 핵심 사용자 여정 단계 중 차단된 단계 및 이슈 수',
    category: '속도·차단',
    accentTone: 'red',
    summary: '단순 실패가 아니라 다음 테스트 단계 자체를 진행할 수 없게 막는 병목을 표시합니다.',
    reportGuide: {
      badExample: '주문 화면에 버그 있음',
      goodExample: '차단 이슈 2건 (로그인 → [주문 차단] → 결제 · 다음 단계 진입 불가)',
      tip: '워크플로우 다이어그램으로 어느 단계에서 테스트가 멈췄는지 보여주면 즉시 에스컬레이션이 가능합니다.',
    },
    reactSnippet: `import React from 'react';

interface BlockerIssuesCardProps {
  blockerCount?: number;
  blockedStep?: '로그인' | '주문' | '결제';
}

export function BlockerIssuesCard({
  blockerCount = 2,
  blockedStep = '주문',
}: BlockerIssuesCardProps) {
  const steps: Array<'로그인' | '주문' | '결제'> = ['로그인', '주문', '결제'];

  return (
    <div className="w-full max-w-[260px] rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center shadow-sm">
      <h3 className="text-[18px] font-bold text-[#191F28]">차단 이슈</h3>
      <p className="mt-0.5 text-[12px] font-medium text-[#3182F6]">Blocker Issues</p>

      <div className="mt-7 flex items-center justify-center gap-1.5">
        {steps.map((step, idx) => {
          const isBlocked = step === blockedStep && blockerCount > 0;
          return (
            <React.Fragment key={step}>
              <div className="relative">
                {isBlocked && (
                  <div className="absolute -top-2.5 left-1/2 h-2 w-12 -translate-x-1/2 rounded-sm bg-[#E53E3E]" />
                )}
                <div
                  className={\`rounded-md border px-3 py-1.5 text-[11px] font-bold \${
                    isBlocked
                      ? 'border-[#E53E3E] bg-[#FDECEC] text-[#191F28]'
                      : 'border-[#333D4B] bg-white text-[#191F28]'
                  }\`}
                >
                  {step}
                </div>
              </div>
              {idx < steps.length - 1 && (
                <span className="text-[12px] font-bold text-[#333D4B]">→</span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <p className="mt-5 text-[11px] font-bold text-[#E53E3E]">
        {blockerCount > 0
          ? \`차단 \${blockerCount}건 · 다음 단계 진행 불가\`
          : '차단 이슈 없음 · 전체 흐름 정상'}
      </p>
      <p className="mt-6 text-[12px] font-medium text-[#4E5968]">진행을 막는 결함</p>
    </div>
  );
}`,
    htmlSnippet: `<div class="blocker-card">
  <h3 class="metric-title">차단 이슈</h3>
  <p class="metric-sub">Blocker Issues</p>
  <div class="flow-row">
    <div class="flow-box">로그인</div>
    <span class="flow-arrow">→</span>
    <div class="flow-box blocked"><span class="block-cap"></span>주문</div>
    <span class="flow-arrow">→</span>
    <div class="flow-box">결제</div>
  </div>
  <p class="blocker-msg">차단 2건 · 다음 단계 진행 불가</p>
  <p class="metric-footer">진행을 막는 결함</p>
</div>
<style>
  .blocker-card { width: 240px; padding: 20px; border-radius: 16px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: sans-serif; }
  .metric-title { margin: 0; font-size: 18px; color: #191F28; }
  .metric-sub { margin: 2px 0 0; font-size: 12px; color: #3182F6; }
  .flow-row { display: flex; align-items: center; justify-content: center; gap: 6px; margin-top: 28px; }
  .flow-box { position: relative; padding: 6px 10px; border: 1.5px solid #333D4B; border-radius: 6px; font-size: 11px; font-weight: 700; }
  .flow-box.blocked { border-color: #E53E3E; background: #FDECEC; }
  .block-cap { position: absolute; top: -10px; left: 50%; transform: translateX(-50%); width: 42px; height: 7px; border-radius: 2px; background: #E53E3E; }
  .flow-arrow { font-size: 12px; font-weight: 700; color: #333D4B; }
  .blocker-msg { margin: 18px 0 0; font-size: 11px; font-weight: 700; color: #E53E3E; }
  .metric-footer { margin: 22px 0 0; font-size: 12px; color: #4E5968; }
</style>`,
  },
  {
    id: 'automation-rate',
    index: '11',
    titleKo: '자동화 비율',
    titleEn: 'Automation Rate',
    shortFormula: '자동으로 도는 비율',
    formulaExpression: '(자동화 스크립트 실행 케이스 수 ÷ 전체 테스트 케이스 수) × 100',
    denominatorDesc: '수동+자동화를 합한 전체 회귀 테스트 케이스 수(500 케이스)',
    category: '커버리지',
    accentTone: 'blue',
    summary: '전체 테스트 케이스 중 CI/CD 파이프라인에서 자동으로 반복 실행되는 비중입니다.',
    reportGuide: {
      badExample: '자동화 테스트 200개 작성 완료',
      goodExample: '자동화 비율 40% (200 / 500 케이스 · 자동으로 도는 비율)',
      tip: '전체 케이스 수가 함께 늘어나면 자동화 건수가 증가해도 비율은 유지될 수 있으므로 분모를 꼭 명시하세요.',
    },
    reactSnippet: `import React from 'react';

interface AutomationRateCardProps {
  automated?: number;
  totalCases?: number;
}

export function AutomationRateCard({ automated = 200, totalCases = 500 }: AutomationRateCardProps) {
  const safeTotal = Math.max(1, totalCases);
  const ratio = Math.min(1, Math.max(0, automated / safeTotal));
  const percent = Math.round(ratio * 100);

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - ratio);

  return (
    <div className="w-full max-w-[260px] rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center shadow-sm">
      <h3 className="text-[18px] font-bold text-[#191F28]">자동화 비율</h3>
      <p className="mt-0.5 text-[12px] font-medium text-[#3182F6]">Automation Rate</p>

      <div className="relative mx-auto mt-4 h-[104px] w-[104px]">
        <svg viewBox="0 0 104 104" className="h-full w-full -rotate-90">
          <circle cx="52" cy="52" r={radius} fill="none" stroke="#E5E8EB" strokeWidth="14" />
          <circle
            cx="52"
            cy="52"
            r={radius}
            fill="none"
            stroke="#1D64EC"
            strokeWidth="14"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[18px] font-extrabold text-[#1D64EC]">{percent}%</span>
        </div>
      </div>

      <p className="mt-2 text-[12px] font-medium text-[#6B7684]">
        {automated.toLocaleString()} / {totalCases.toLocaleString()} 케이스
      </p>
      <p className="mt-3 text-[12px] font-medium text-[#4E5968]">자동으로 도는 비율</p>
    </div>
  );
}`,
    htmlSnippet: `<div class="auto-card">
  <h3 class="metric-title">자동화 비율</h3>
  <p class="metric-sub">Automation Rate</p>
  <div class="donut-wrap">
    <svg viewBox="0 0 104 104" width="104" height="104" style="transform:rotate(-90deg)">
      <circle cx="52" cy="52" r="38" fill="none" stroke="#E5E8EB" stroke-width="14"/>
      <circle id="auto-ring" cx="52" cy="52" r="38" fill="none" stroke="#1D64EC" stroke-width="14"/>
    </svg>
    <div id="auto-pct" class="donut-val">40%</div>
  </div>
  <p id="auto-frac" class="metric-fraction">200 / 500 케이스</p>
  <p class="metric-footer">자동으로 도는 비율</p>
</div>
<style>
  .auto-card { width: 240px; padding: 20px; border-radius: 16px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: sans-serif; }
  .metric-title { margin: 0; font-size: 18px; color: #191F28; }
  .metric-sub { margin: 2px 0 0; font-size: 12px; color: #3182F6; }
  .donut-wrap { position: relative; width: 104px; height: 104px; margin: 14px auto 0; }
  .donut-val { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 800; color: #1D64EC; }
  .metric-fraction { margin: 8px 0 0; font-size: 12px; color: #6B7684; }
  .metric-footer { margin: 12px 0 0; font-size: 12px; color: #4E5968; }
</style>
<script>
  (function renderAutomation(autoCount = 200, total = 500) {
    const ratio = Math.min(1, Math.max(0, autoCount / Math.max(1, total)));
    const len = 2 * Math.PI * 38;
    const ring = document.getElementById('auto-ring');
    ring.style.strokeDasharray = len;
    ring.style.strokeDashoffset = len * (1 - ratio);
    document.getElementById('auto-pct').textContent = Math.round(ratio * 100) + '%';
    document.getElementById('auto-frac').textContent = autoCount + ' / ' + total + ' 케이스';
  })();
</script>`,
  },
  {
    id: 'open-defects',
    index: '12',
    titleKo: '남은 결함',
    titleEn: 'Open Defects',
    shortFormula: '출시 시점 미해결',
    formulaExpression: '치명(0) + 높음(1) + 보통(4) 등 출시 승인 시점 기준 미해결 결함 합계',
    denominatorDesc: '출시 게이트 기준 심각도별 허용 잔여 한도 대비 미해결 건수',
    category: '속도·차단',
    accentTone: 'red',
    summary: '릴리스 Go/No-Go 회의에서 최종 확인하는 미해결 잔여 결함 현황입니다.',
    reportGuide: {
      badExample: '미해결 이슈 5개 남음',
      goodExample: '남은 결함 5 Open (치명 0 · 높음 1 · 보통 4 · 출시 시점 미해결)',
      tip: '치명(0건) 여부와 높음 등급 결함의 우회 방안(Workaround) 존재 여부를 함께 보고하세요.',
    },
    reactSnippet: `import React from 'react';

interface OpenDefectsCardProps {
  critical?: number;
  high?: number;
  medium?: number;
}

export function OpenDefectsCard({ critical = 0, high = 1, medium = 4 }: OpenDefectsCardProps) {
  const totalOpen = critical + high + medium;

  return (
    <div className="w-full max-w-[260px] rounded-2xl border border-[#E5E8EB] bg-white p-5 text-center shadow-sm">
      <h3 className="text-[18px] font-bold text-[#191F28]">남은 결함</h3>
      <p className="mt-0.5 text-[12px] font-medium text-[#3182F6]">Open Defects</p>

      <div className="mt-6 flex items-center justify-center gap-4">
        <div className="min-w-[54px] text-center">
          <div className="text-[40px] font-extrabold leading-none text-[#E53E3E]">{totalOpen}</div>
          <div className="mt-1 text-[12px] font-medium text-[#6B7684]">Open</div>
        </div>

        <div className="flex-1 space-y-2 text-left text-[12px]">
          <div className="flex items-center justify-between rounded-md bg-[#FDF2F2] px-2.5 py-1">
            <span className="font-semibold text-[#C53030]">치명</span>
            <span className="font-bold text-[#C53030]">{critical}</span>
          </div>
          <div className="flex items-center justify-between rounded-md bg-[#F9F2F2] px-2.5 py-1">
            <span className="font-semibold text-[#4E5968]">높음</span>
            <span className="font-bold text-[#191F28]">{high}</span>
          </div>
          <div className="flex items-center justify-between rounded-md bg-[#F2F4F6] px-2.5 py-1">
            <span className="font-semibold text-[#4E5968]">보통</span>
            <span className="font-bold text-[#191F28]">{medium}</span>
          </div>
        </div>
      </div>

      <p className="mt-7 text-[12px] font-medium text-[#4E5968]">출시 시점 미해결</p>
    </div>
  );
}`,
    htmlSnippet: `<div class="open-card">
  <h3 class="metric-title">남은 결함</h3>
  <p class="metric-sub">Open Defects</p>
  <div class="open-body">
    <div class="open-left">
      <div id="open-total" class="open-num">5</div>
      <div class="open-lbl">Open</div>
    </div>
    <div class="open-list">
      <div class="open-pill crit"><span>치명</span><strong id="open-crit">0</strong></div>
      <div class="open-pill high"><span>높음</span><strong id="open-high">1</strong></div>
      <div class="open-pill med"><span>보통</span><strong id="open-med">4</strong></div>
    </div>
  </div>
  <p class="metric-footer">출시 시점 미해결</p>
</div>
<style>
  .open-card { width: 240px; padding: 20px; border-radius: 16px; border: 1px solid #E5E8EB; background: #fff; text-align: center; font-family: sans-serif; }
  .metric-title { margin: 0; font-size: 18px; color: #191F28; }
  .metric-sub { margin: 2px 0 0; font-size: 12px; color: #3182F6; }
  .open-body { display: flex; align-items: center; gap: 14px; margin-top: 22px; }
  .open-left { min-width: 52px; }
  .open-num { font-size: 40px; font-weight: 800; line-height: 1; color: #E53E3E; }
  .open-lbl { margin-top: 4px; font-size: 12px; color: #6B7684; }
  .open-list { flex: 1; display: flex; flex-direction: column; gap: 6px; }
  .open-pill { display: flex; justify-content: space-between; padding: 5px 10px; border-radius: 6px; font-size: 12px; }
  .open-pill.crit { background: #FDF2F2; color: #C53030; }
  .open-pill.high { background: #F9F2F2; color: #333D4B; }
  .open-pill.med { background: #F2F4F6; color: #333D4B; }
  .metric-footer { margin: 26px 0 0; font-size: 12px; color: #4E5968; }
</style>`,
  },
];
