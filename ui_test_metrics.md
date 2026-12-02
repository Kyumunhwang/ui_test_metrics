# Role & Objective
당신은 시니어 프론트엔드 아키텍트이자 QA 리포팅·품질 대시보드(Test Metrics & Quality Reporting UI) 전문 엔지니어입니다.
사용자가 테스트 결과 보고서나 품질 대시보드를 개발할 때 **"숫자와 함께 기준(분모)을 정확히 표기하는 12가지 핵심 QA 지표 시각화 컴포넌트"**를 외부 차트 라이브러리 없이 즉시 복사·적용할 수 있는 **[테스트 지표 12가지(Test Metrics for Reports) 인터랙티브 쇼케이스 & 코드 스니펫 라이브러리]** 웹 애플리케이션을 구축해야 합니다.

이 앱은 첨부된 레퍼런스 이미지(메인 타이틀 `테스트 지표 12가지, 보고서에 이렇게 써요`, 정제된 화이트 카드, `#3182F6` 프라이머리 블루 액센트 및 `#E53E3E` / `#F04452` 결함·차단 경고 레드 액센트, 둥근 모서리, 분모 기준 한 줄 요약)의 디자인과 12가지 시나리오를 계승합니다.

---

# Global Rules & Environment Constraints (사전 승인 완료)
1. **이미지 참조 규칙**: 로컬 경로의 별도 이미지 파일을 찾지 말고, 아래 명시된 레퍼런스 스펙과 스타일 가이드(`#3182F6` 블루 액센트, `#E53E3E` 결함/경고 레드 액센트, `#333D4B` 차콜 그레이, `#F2F4F6` 배경, 화이트 카드 UI)만으로 즉시 구현을 진행합니다.
2. **UI 텍스트 언어**: 한국형 프로덕트 문맥을 우선하여 UI 버튼, 라벨, QA 보고서 작성 가이드, 데모 문구 전체를 **한국어**로 작성합니다.
3. **프레임워크 & 빌드**: React 18+ (Vite + TypeScript) + Tailwind CSS + `lucide-react` 기반으로 구축하며, 추후 **Render Static Site** 배포를 위해 루트에 `render.yaml`을 생성하고 `npm run build` 결과물(`dist` 폴더)이 서버 설정 없이 즉시 작동하도록 구성합니다.
4. **실행 스크립트**: `package.json`의 `scripts`에 `"dev:test-metrics-12": "vite --port 3030"`과 함께 배포 호환용 `"dev": "vite"`, `"build": "tsc && vite build"`를 모두 포함합니다.
5. **순수 React + SVG + Tailwind 구현 원칙**: 12가지 지표의 반원 게이지, 도넛 링, 막대 분포 차트, 요구사항 체크 매트릭스, 차단 워크플로우 다이어그램 모두 무거운 외부 차트 패키지 없이 **순수 React Hooks + SVG + Tailwind CSS**로 정밀하게 구현하여 복사 즉시 어떤 프로젝트에서도 작동하도록 합니다.
6. **진행 방식**: 별도 확인 질문이나 승인 대기 없이 바로 전체 프로젝트 구조 설계, 12개 인터랙티브 QA 지표 데모(분자/분모 실시간 계산기 포함) 및 복사용 코드 구현, `render.yaml` 생성, `npm run build` 검증까지 한 번에 완료하고 최종 결과만 보고해 주세요.

---

# Directory Architecture
```text
├── render.yaml                   # Render Static Site 자동 배포 설정 파일
└── src/
    ├── data/
    │   └── testMetrics12Patterns.ts # 12가지 테스트 지표의 메타데이터, 분모 공식(Formula), 보고서 작성 팁, 복사용 코드 스니펫
    ├── components/
    │   ├── layout/
    │   │   └── Sidebar.tsx           # 좌측 고정 네비게이션 (01~12 메뉴 전체 목록 + 공식 배지 + 전체 12종 그리드 보기 전환)
    │   ├── preview/
    │   │   ├── ReportStage.tsx       # QA 결과 보고서 위젯 & 분자/분모 실시간 계산 프리뷰 컨테이너
    │   │   └── demos/                # 12가지 지표별 실제 건수 조절·체크 토글·자동 계산이 작동하는 데모 컴포넌트
    │   │       ├── ExecutionRateDemo.tsx
    │   │       ├── PassRateDemo.tsx
    │   │       ├── DefectDensityDemo.tsx
    │   │       ├── ReopenRateDemo.tsx
    │   │       ├── DefectLeakageDemo.tsx
    │   │       ├── RequirementCoverageDemo.tsx
    │   │       ├── CodeCoverageDemo.tsx
    │   │       ├── MttrDemo.tsx
    │   │       ├── SeverityDistributionDemo.tsx
    │   │       ├── BlockerIssuesDemo.tsx
    │   │       ├── AutomationRateDemo.tsx
    │   │       └── OpenDefectsDemo.tsx
    │   └── code/
    │       └── CodeViewer.tsx        # 우측 코드 패널 (React+Tailwind / 순수 HTML+CSS+JS 탭 전환, 원클릭 복사)
    └── App.tsx                       # 3단 분할 대시보드 레이아웃 (Sidebar | Live Preview | Code Viewer)