# 프론트엔드 · 퍼블 규약

## 목표

- **웹 표준·접근성·성능** 문서와 충돌하지 않는 일관된 구현.
- Figma(또는 동등 스펙)와 **이름·구조가 대응**되게 유지한다.

## 규약 (프로젝트 시작 시 구체화)

- **원본 경로**: HTML/CSS/JS/이미지는 **`resources/html`**, **`resources/css`**, **`resources/js`**, **`resources/images`** ([`harness.layout.json`](../harness.layout.json)의 `project_template`).
- **클래스 네이밍**: **소문자 케밥케이스(하이픈만)** — `hero-panel-inner`, `btn-primary`. **BEM의 `__`, `--` 접두/구분은 사용하지 않는다.** 변형은 `btn-primary` / `btn-ghost`처럼 **독립 클래스 조합** 또는 단일 하이픈 이름으로 표현한다.
- **CSS**: 전역 오염 최소화; 변수(디자인 토큰) 우선. **단위**: `html { font-size: 10px; }` 를 진입 스타일 한 곳에 두고, 타이포·간격·레이아웃 치수는 **`rem`** 기본([STYLEGUIDE.md](./STYLEGUIDE.md) 「단위 (`html` · `rem`)」). **폭 축소 대응**: 페이지·섹션 **좌우 여백 래퍼**와 안쪽 **`max-width: 100%`** 원칙으로 미디어쿼리를 줄인다([STYLEGUIDE.md](./STYLEGUIDE.md) 「간격·그리드」— 레이아웃 단). 시안과 마크업 충돌 시 **섹션 반복 UI는 `fixed`(단일 DOM), 섹션 한정은 `absolute`** ([FIGMA_MCP.md](./FIGMA_MCP.md) 필터링 4항). 미디어쿼리·`1px` 선 등 예외는 스펙에 따름.
- **JS**: 프러그레시브 인핸스먼트; 필수 HTML은 스크립트 없이 의미 전달. 애니메이션·전환·마이크로 인터랙션은 [INTERACTIONS_AND_MOTION.md](./INTERACTIONS_AND_MOTION.md)(요청·스펙 기준·성능)을 따른다.
- **이미지**: 포맷·`loading`·반응형 소스(`srcset`)·대체 텍스트 규칙.

## 에이전트 가독성

- 섹션·컴포넌트 단위로 파일을 나눈다.
- “임시” 클래스명·magic number를 남기지 않는다; Figma/MCP 근거 또는 토큰명을 주석·문서에 연결한다.

## 연관 문서

- [WEB_STANDARDS.md](./WEB_STANDARDS.md)  
- [ACCESSIBILITY_KWCAG22.md](./ACCESSIBILITY_KWCAG22.md)  
- [FIGMA_MCP.md](./FIGMA_MCP.md)  
- [STYLEGUIDE.md](./STYLEGUIDE.md) (토큰·간격·대비 **원칙**)  
- [VERIFICATION_JS_CSS.md](./VERIFICATION_JS_CSS.md) (W3C CSS·JS 검토·유효성·기능, **Node/npm 없음**)  
- [INTERACTIONS_AND_MOTION.md](./INTERACTIONS_AND_MOTION.md) (인터랙션·모션 범위·성능·환경)  
- [DELIVERABLES.md](./DELIVERABLES.md) (경로·반출)
