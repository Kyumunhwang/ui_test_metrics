# 테스트 지표 12가지 (Test Metrics for Reports)

> **"테스트 지표 12가지, 보고서에 이렇게 써요"**  
> 숫자와 함께 **분모(기준)** 를 명확히 표기하는 12가지 핵심 QA 지표 시각화 컴포넌트 & 실시간 계산기 라이브러리입니다.  
> 외부 차트 패키지 없이 **순수 React Hooks + SVG + Tailwind CSS**로 구현되어 어떤 프로젝트에도 즉시 복사·적용할 수 있습니다.

---

## 포함된 12가지 QA 테스트 지표

| 번호 | 지표명 (한글) | 영문명 | 분모 기준 요약 | 시각화 형태 |
| :--- | :--- | :--- | :--- | :--- |
| 01 | 수행률 | Execution Rate | 실행 / 계획 | 반원 게이지 |
| 02 | 통과율 | Pass Rate | 통과 / 실행 | 반원 게이지 |
| 03 | 결함 밀도 | Defect Density | 결함 / 규모 | 모듈별 세로 막대 차트 |
| 04 | 재오픈율 | Reopen Rate | 다시 열린 비율 | 경고 레드 반원 게이지 |
| 05 | 결함 누출률 | Defect Leakage | 출시 후 발견 비율 | 출시 전/후 가로 비교 바 |
| 06 | 요구 커버리지 | Requirement Coverage | 확인한 요구 비율 | 2×5 체크 매트릭스 |
| 07 | 코드 커버리지 | Code Coverage | 실행한 코드 비율 | 라인/분기 가로 진행률 바 |
| 08 | 평균 수정 시간 | Mean Time To Repair (MTTR) | 등록 → 수정 | 시계 아이콘 + 평균 리드타임 |
| 09 | 심각도 분포 | Severity Distribution | 심각도별 건수 | 4단계 심각도 막대 분포 |
| 10 | 차단 이슈 | Blocker Issues | 진행을 막는 결함 | 단계 흐름 차단 다이어그램 |
| 11 | 자동화 비율 | Automation Rate | 자동으로 도는 비율 | 도넛 링 게이지 |
| 12 | 남은 결함 | Open Defects | 출시 시점 미해결 | 미해결 총합 + 등급별 배지 |

---

## 로컬 실행 방법

```bash
npm install
npm run dev:test-metrics-12
```

기본 포트 `3030` (`http://localhost:3030`)에서 실행됩니다.

### 프로덕션 빌드

```bash
npm run build
```

---

## Render Static Site 배포

루트에 포함된 `render.yaml`을 사용하여 Render에 Static Site로 즉시 배포할 수 있습니다.

- **Build Command**: `npm ci && npm run build`
- **Publish Directory**: `./dist`

---

## `ui_frontpage` 마스터 포털 연동 가이드

이 프로젝트는 [`Kyumunhwang/ui_frontpage`](https://github.com/Kyumunhwang/ui_frontpage.git) 의 `scripts/build-all.mjs` 규칙(`npx vite build --base=/apps/ui-test-metrics/ --outDir ...`)과 100% 호환되도록 구성되어 있습니다.

### 1) `ui_frontpage`에 서브 앱으로 추가
`ui_frontpage/apps/ui-test-metrics/` 경로에 본 저장소 소스를 복사(또는 submodule/subtree 추가)하면 `npm run build` 시 자동으로 `dist/apps/ui-test-metrics/`로 빌드됩니다.

### 2) `src/data/showcaseCatalog.ts` 추가용 항목 스니펫

```ts
  {
    id: 'ui-test-metrics',
    title: '테스트 지표 12가지',
    subtitle: 'Test Metrics for Reports',
    description:
      '숫자와 분모 기준을 함께 표기하는 12가지 핵심 QA 지표 시각화, 실시간 계산기, React/HTML 복사용 스니펫 모음입니다.',
    category: '데이터/커머스/리서치',
    liveUrl: '/apps/ui-test-metrics/',
    externalUrl: 'https://ui-test-metrics.onrender.com',
    githubUrl: 'https://github.com/Kyumunhwang/ui_test_metrics',
    patterns: [
      '수행률 (Execution Rate)',
      '통과율 (Pass Rate)',
      '결함 밀도 (Defect Density)',
      '재오픈율 (Reopen Rate)',
      '결함 누출률 (Defect Leakage)',
      '요구 커버리지 (Requirement Coverage)',
      '코드 커버리지 (Code Coverage)',
      '평균 수정 시간 (MTTR)',
      '차단 이슈 · 남은 결함',
    ],
    keywords: [
      'qa',
      'test',
      'metrics',
      'report',
      'coverage',
      'mttr',
      'defect',
      'pass rate',
      'blocker',
      '테스트',
      '품질',
      '지표',
      '보고서',
    ],
    previewTheme: 'chart',
    accentColor: '#3182F6',
    vibePrompt:
      '외부 차트 라이브러리 없이 순수 React + SVG + Tailwind CSS로 분모 기준이 명확한 QA 테스트 결과 보고서 12종 지표 카드와 실시간 계산기를 구현해줘.',
  },
```
